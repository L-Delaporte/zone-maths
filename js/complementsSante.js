/**
 * Exercices générés supplémentaires de la prépa santé (sante-01 à sante-11) : README, « Aides à l'apprentissage dans l'entraînement ».
 * Chaque méthode ['complement_' + id](palier) renvoie un exercice, ou null si le palier n'est pas prévu ; generateForChapter
 * (js/generatorsCore.js) en tire une grande partie des questions (COMPLEMENT_RATE_SUP).
 * Les doses inventées portent sur un « médicament A » : ce sont des exercices de calcul, pas des repères de prescription.
 * Recalcul indépendant de chaque famille : scripts/tests/sup_verify_sante.js, lancé par test_complements_sup.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const r = String.raw;
  const rnd = (a, b, not = []) => G.randInt(a, b, not);
  const pick = (list) => G.randChoice(list);
  const melange = (list) => G.shuffle(list);
  /** Arrondi usuel (moitié vers le haut), à d décimales */
  const arr = (x, d = 0) => G.roundNum(Math.sign(x) * Math.round(Math.abs(x) * 10 ** d + 1e-7) / 10 ** d, 8);
  /** Nombre en LaTeX : milliers séparés, virgule décimale */
  const nb = (v) => { const x = G.roundNum(v, 8), [e, f] = String(Math.abs(x)).split('.'); return (x < 0 ? '-' : '') + e.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') + (f ? `{,}${f}` : ''); };
  /** Nombre en texte brut, pour la réponse attendue */
  const txt = (x) => String(G.roundNum(x, 8)).replace('.', ',');
  /** « = 2,5 » si la valeur est exacte à d décimales, sinon « ≈ 2,33 » */
  const eg = (x, d = 2) => (Math.abs(arr(x, d) - x) < 1e-9 ? '= ' : r`\approx `) + nb(arr(x, d));
  const ARR = ['à l\'unité', 'au dixième', 'au centième', 'au millième'];
  const arrondi = (d) => `\n\n*Arrondir ${ARR[d]}.*`;
  /** Écriture scientifique : [mantisse, exposant] */
  const scie = (x) => { const [m, e] = x.toExponential(6).split('e'); return [+m, +e]; };
  const sci = (x) => { const [m, e] = scie(x); return r`${nb(m)} \times 10^{${e}}`; };
  const sciTxt = (x) => { const [m, e] = scie(x); return `${txt(m)}*10^${e}`; };
  const s = (n) => (n >= 2 ? 's' : '');

  /** Exercice à réponse saisie ; une réponse numérique est convertie en texte */
  const ex = (title, skill, statement, answer, hint1, hint2, solution, plus) => Object.assign({ type: 'exact', title, skill, statement, answer: typeof answer === 'number' ? txt(answer) : answer, placeholder: 'Un nombre', hint1, hint2, solution }, plus);
  /** Une des familles prévues au palier demandé, ou null */
  const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);

  /** Proposition : texte, valeur de vérité, justification */
  const P = (t, v, p) => ({ t, v, p });
  /** Proposition contenant une valeur : la bonne une fois sur deux, sinon le résultat d'une erreur classique */
  const Ct = (dire, juste, faux, p) => { const f = faux.filter((x) => x !== juste), v = !f.length || Math.random() < 0.5; return { t: dire(v ? juste : pick(f)), v, p }; };
  const C = (dire, juste, faux, p) => Ct(dire, nb(juste), faux.filter(Number.isFinite).map(nb), p);
  /** QCM à plusieurs bonnes réponses : faire() renvoie la réserve de propositions, dont n sont gardées (au moins une juste, au moins une fausse) */
  const juger = (titre, competence, sujet, faire, indice, indice2, n = 5) => {
    let l, i = 0;
    do l = melange(faire()).slice(0, n); while (++i < 60 && (!l.some((x) => x.v) || l.every((x) => x.v)));
    return G._multiQuestion({ titre, competence, sujet, propositions: l, indice, indice2 });
  };

  /**
   * Calcul en chaîne contenant une erreur. etapes : [{ juste, faux?, dire(v, faux), pourquoi? }], où v est la liste des résultats déjà obtenus ;
   * les lignes qui suivent l'erreur sont calculées à partir du résultat faux. corriger : demander le bon résultat final au lieu du rang de la ligne.
   */
  const travail = (o) => {
    const calc = (err) => o.etapes.reduce((v, e, i) => v.concat(i === err ? e.faux(v) : e.juste(v)), []), fin = (err) => calc(err).pop();
    const ks = o.etapes.map((e, i) => (e.faux ? i : -1)).filter((i) => i >= 0), utiles = ks.filter((i) => txt(fin(i)) !== txt(fin(-1)));
    if (!utiles.length) o.corriger = false; // l'erreur ne se voit pas sur le résultat final arrondi
    const k = pick(o.corriger ? utiles : ks);
    const dits = calc(k), bons = calc(-1), der = bons[bons.length - 1];
    return Object.assign({
      type: 'exact', title: `${o.corriger ? 'Corriger' : 'Trouver'} l'erreur : ${o.sujet}`, skill: 'Repérer et corriger une erreur',
      statement: `${o.intro}\n\n${o.etapes.map((e, i) => `**Ligne ${i + 1}** : ${e.dire(dits, i === k)}`).join('\n\n')}\n\n${o.corriger ? `Une des lignes est fausse. ${o.corriger}` : 'Une des lignes est fausse, et les suivantes utilisent son résultat. Quelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*'}`,
      hint1: o.indice, hint2: o.indice2,
      solution: `La première ligne fausse est la **ligne ${k + 1}**. ${o.etapes[k].pourquoi}\n\n**Calcul corrigé.**\n\n${o.etapes.map((e, i) => `• ${e.dire(bons, false)}`).join('\n\n')}${o.controle ? `\n\n**Contrôle.** ${o.controle}` : ''}`
    }, o.corriger ? { answer: txt(der), placeholder: 'Le résultat juste' } : { answer: String(k + 1), acceptedAnswers: [`ligne ${k + 1}`], placeholder: 'Numéro de la ligne' });
  };

  // ------------------------------------------------------------------ Figures (aria-label complet : lecteurs d'écran et recalcul)
  const R1 = (v) => Math.round(v * 10) / 10;
  const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)';
  const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
  const T = (x, y, t, o = {}) => `<text x="${R1(x)}" y="${R1(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 13}" fill="${o.c || INK}">${t}</text>`;
  const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R1(x1)}" y1="${R1(y1)}" x2="${R1(x2)}" y2="${R1(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 1.5}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
  const dot = (x, y, c = BLEU) => `<circle cx="${R1(x)}" cy="${R1(y)}" r="4" fill="${c}"/>`;
  const dec = (v) => String(G.roundNum(v, 6)).replace('.', ',');
  /** Repère quadrillé : x de 0 à xm (pas px), y de 0 à ym (pas py) */
  const repere = (xm, px, ym, py, nomX, nomY) => {
    const w = 440, h = 270, X = (x) => 50 + x / xm * 370, Y = (y) => 225 - y / ym * 195;
    let b = '';
    for (let i = 0; i <= Math.round(xm / px); i++) b += L(X(i * px), Y(0), X(i * px), Y(ym), { c: SOFT, w: 0.5 }) + T(X(i * px), Y(0) + 17, dec(i * px), { c: SOFT });
    for (let i = 0; i <= Math.round(ym / py); i++) b += L(X(0), Y(i * py), X(xm), Y(i * py), { c: SOFT, w: 0.5 }) + T(X(0) - 6, Y(i * py) + 4.5, dec(i * py), { a: 'end', c: SOFT });
    b += L(X(0), Y(0), X(xm), Y(0)) + L(X(0), Y(0), X(0), Y(ym)) + T(X(xm), Y(0) + 36, nomX, { a: 'end' }) + T(X(0) - 40, 16, nomY, { a: 'start' });
    return { X, Y, b, w, h };
  };
  const courbe = (g, f, a, b, c = BLEU) => { const p = []; for (let i = 0; i <= 80; i++) { const x = a + (b - a) * i / 80; p.push(`${i ? 'L' : 'M'}${R1(g.X(x))},${R1(g.Y(f(x)))}`); } return `<path d="${p.join(' ')}" fill="none" stroke="${c}" stroke-width="2.4"/>`; };

  // ===================================================================== sante-01 : puissances de 10, unités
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

  // ===================================================================== sante-02 : concentrations, dilutions, doses, débits
  const pourcentMV = () => {
    const p = pick([0.1, 0.5, 0.9, 1, 2, 5, 10, 20, 30]);
    return ex('Solution en pourcentage : mg par mL', 'Traduire une concentration en % (masse/volume)',
      `Une ampoule de médicament A porte la mention « solution à $${nb(p)}$ % (masse/volume) ».\n\n**Combien de milligrammes contient $1$ mL de cette solution ?**`, 10 * p,
      'Que signifie $1$ % pour une solution ? Écris une masse et un volume.', '$1$ % (masse/volume) signifie $1$ g pour $100$ mL.',
      `$${nb(p)}$ g pour $100$ mL, c'est $${nb(p * 1000)}$ mg pour $100$ mL.\n\nPour $1$ mL, on divise par $100$ : $\\dfrac{${nb(p * 1000)}}{100} = ${nb(10 * p)}$ mg.\n\n**À retenir.** $1$ % correspond à $10$ mg/mL, et non à $1$ mg/mL.`);
  };
  const debitPompe = () => {
    const [V, t] = pick([[250, 2], [500, 4], [500, 5], [500, 8], [1000, 8], [1000, 10], [1000, 12], [100, 0.5], [250, 1.25], [50, 0.25]]), min = t < 2, res = arr(V / t, 1), d = Number.isInteger(res) ? 0 : 1;
    return ex('Régler une pompe en mL/h', 'Calculer un débit horaire',
      `Une pompe doit faire passer $${nb(V)}$ mL de solution en $${min ? t * 60 : t}$ ${min ? 'minutes' : 'heures'}, à débit constant.\n\n**Quel débit faut-il régler, en mL/h ?**${d ? arrondi(d) : ''}`, res,
      'Le débit en mL/h est le volume qui passe en une heure.', min ? `Convertis d'abord $${t * 60}$ minutes en heures.` : 'Divise le volume par la durée.',
      `${min ? `$${t * 60}$ min $= ${nb(t)}$ h.\n\n` : ''}Débit : $\\dfrac{${nb(V)}}{${nb(t)}} ${eg(V / t, d)}$ mL/h.\n\n**Contrôle.** $${nb(res)} \\times ${nb(t)} ${eg(res * t, 0)}$ mL : on retrouve le volume.`);
  };
  const dureePerf = () => {
    const D = pick([25, 40, 50, 60, 80, 100, 125]), t = pick([2, 2.5, 3, 4, 5, 6, 8]), V = D * t; if (V % 10) return dureePerf();
    return ex('Durée d\'une perfusion', 'Calculer une durée à partir d\'un débit',
      `Une poche contient $${nb(V)}$ mL de solution. La pompe est réglée à $${D}$ mL/h.\n\n**Combien d'heures dure la perfusion ?**\n\n*Écrire un nombre décimal si nécessaire.*`, t,
      `En une heure, il passe $${D}$ mL.`, 'La durée est le volume divisé par le débit.',
      `Durée : $\\dfrac{${nb(V)}}{${D}} = ${nb(t)}$ h${t % 1 ? `, soit $${Math.floor(t)}$ h $30$ min` : ''}.\n\n**Contrôle.** $${nb(t)} \\times ${D} = ${nb(V)}$ mL.`);
  };
  const ampoules = () => {
    let c, V, dose; do { c = pick([40, 50, 80, 100, 250, 500]); V = pick([1, 2, 5, 10]); dose = arr(c * pick([1.2, 1.5, 1.6, 2.4, 2.5, 3.2, 3.5]), 6); } while (dose % 1 || c / V < 5);
    const n = Math.ceil(dose / c - 1e-9);
    return ex('Nombre d\'ampoules à ouvrir', 'Arrondir au nombre entier utile',
      `On doit préparer une dose de $${nb(dose)}$ mg de médicament A. Chaque ampoule contient $${c}$ mg dans $${V}$ mL.\n\n**Combien d'ampoules faut-il ouvrir ?**`, n,
      'Combien de fois le contenu d\'une ampoule faut-il pour atteindre la dose ?', 'On ne peut pas ouvrir une fraction d\'ampoule : il faut le nombre entier suffisant.',
      `$\\dfrac{${nb(dose)}}{${c}} = ${nb(dose / c)}$ : $${n - 1}$ ampoule${s(n - 1)} ne suffi${n > 2 ? 'sen' : ''}t pas. Il faut en ouvrir $${n}$.\n\nOn n'utilise pas tout : on prélève en tout $${nb(dose / c)} \\times ${V} = ${nb(dose / c * V)}$ mL sur les $${n * V}$ mL disponibles.`, { placeholder: 'Un entier' });
  };
  const dureeGouttes = () => {
    let g, d, V; do { g = pick([20, 60]); d = pick([20, 25, 30, 40, 50]); V = pick([50, 100, 125, 250, 500]); } while ((V * g) % d || V * g / d > 480 || V * g / d < 30);
    const t = V * g / d;
    return ex('Durée à partir du nombre de gouttes', 'Passer des gouttes aux millilitres',
      `Une poche de $${V}$ mL s'écoule par un perfuseur dont $1$ mL correspond à $${g}$ gouttes. On compte $${d}$ gouttes par minute.\n\n**Au bout de combien de minutes la poche est-elle vide ?**`, t,
      'Combien de gouttes la poche contient-elle en tout ?', `Nombre de gouttes : $${V} \\times ${g}$. Divise-le par le nombre de gouttes par minute.`,
      `La poche contient $${V} \\times ${g} = ${nb(V * g)}$ gouttes.\n\nDurée : $\\dfrac{${nb(V * g)}}{${d}} = ${nb(t)}$ minutes${t > 60 ? `, soit environ $${nb(arr(t / 60, 1))}$ h` : ''}.`, { placeholder: 'Un entier' });
  };
  const doseMax = () => {
    let p, m, M, n; do { p = pick([20, 30, 40, 50, 60, 75]); m = pick([12, 18, 24, 30, 45, 54, 60, 72, 80]); M = pick([1000, 1500, 2000, 3000, 4000]); n = pick([2, 3, 4]); } while (p * m === M || Math.min(p * m, M) % n || p * m > 3 * M || p * m < M / 3);
    const j = Math.min(p * m, M);
    return ex('Respecter la dose maximale', 'Comparer une dose calculée à une dose maximale',
      `Médicament A : $${p}$ mg/kg/jour, à répartir en $${n}$ prises égales, **sans dépasser $${nb(M)}$ mg par jour**. Le patient pèse $${m}$ kg.\n\n**Quelle est la dose d'une prise, en mg ?**`, j / n,
      'Calcule la dose de la journée, puis compare-la au maximum avant de diviser.', 'Si la dose calculée dépasse le maximum, c\'est le maximum que l\'on répartit.',
      `Dose calculée pour la journée : $${p} \\times ${m} = ${nb(p * m)}$ mg.\n\nElle est ${p * m > M ? 'supérieure' : 'inférieure'} au maximum de $${nb(M)}$ mg : on retient $${nb(j)}$ mg par jour.\n\nDose par prise : $\\dfrac{${nb(j)}}{${n}} = ${nb(j / n)}$ mg.`);
  };
  const unitesInt = () => {
    let p, m, c; do { p = pick([10, 12, 15, 18, 20]); m = pick([50, 55, 60, 65, 70, 75, 80, 90]); c = pick([100, 200, 500]); } while (Math.abs(arr(p * m / c, 1) - p * m / c) > 1e-9);
    const D = arr(p * m / c, 1);
    return ex('Seringue en unités internationales', 'Régler un débit pour une dose en UI/kg/h',
      `Une seringue de $50$ mL contient $${nb(50 * c)}$ unités internationales (UI) de médicament A. La prescription est de $${p}$ UI/kg/h pour un patient de $${m}$ kg.\n\n**Quel débit faut-il régler, en mL/h ?**`, D,
      'Une UI se traite comme une masse : cherche combien le patient doit en recevoir par heure.', 'Il faut ensuite la concentration de la seringue, en UI par mL.',
      `Dose par heure : $${p} \\times ${m} = ${nb(p * m)}$ UI/h.\n\nConcentration : $\\dfrac{${nb(50 * c)}}{50} = ${c}$ UI/mL.\n\nDébit : $\\dfrac{${nb(p * m)}}{${c}} = ${nb(D)}$ mL/h.\n\n**Contrôle.** La seringue dure environ $${nb(arr(50 / D, 0))}$ h : c'est vraisemblable.`);
  };
  const poudre = () => {
    let m, a, Vf, dose; do { m = pick([500, 1000, 2000]); Vf = pick([5, 10, 20]); a = arr(Vf - pick([0.3, 0.4, 0.5, 0.6, 0.8]), 1); dose = pick([100, 150, 200, 250, 300, 350, 400, 600, 750]); } while (dose >= m || dose * Vf / m < 1);
    const V = dose * Vf / m;
    return ex('Reconstituer une poudre', 'Utiliser le volume final d\'une solution reconstituée',
      `Un flacon contient $${nb(m)}$ mg de médicament A en poudre. On ajoute $${nb(a)}$ mL de solvant : la poudre occupe elle-même de la place, et le volume final est de $${Vf}$ mL.\n\n**Quel volume faut-il prélever pour administrer $${dose}$ mg, en mL ?**`, V,
      `Quel volume contient les $${nb(m)}$ mg : celui du solvant ou celui de la solution finale ?`, `La concentration se calcule avec le volume **final** : $${Vf}$ mL.`,
      `Concentration : $\\dfrac{${nb(m)}}{${Vf}} = ${nb(m / Vf)}$ mg/mL.\n\nVolume à prélever : $\\dfrac{${dose}}{${nb(m / Vf)}} = ${nb(V)}$ mL.\n\nCalculer la concentration avec $${nb(a)}$ mL, le volume de solvant ajouté, la surestimerait : la dose prélevée serait trop faible.`);
  };
  const chaineDose = (tier) => {
    let p, m, n, c, v; do { p = pick([30, 40, 50, 60, 80]); m = pick([6, 8, 9, 10, 12, 15, 18]); n = pick([2, 3, 4]); c = pick([100, 125, 200, 250]); v = p * m / n / (c / 5); } while ((p * m) % n || Math.abs(arr(v, 1) - v) > 1e-9 || v > 15);
    return travail({
      sujet: 'dose d\'un sirop', corriger: tier === 3 && Math.random() < 0.6 && '**Quel volume faut-il donner à chaque prise, en mL ?**',
      intro: `Prescription : $${p}$ mg/kg/jour en $${n}$ prises égales, pour un enfant de $${m}$ kg. Le sirop contient $${c}$ mg de médicament A pour $5$ mL. On calcule le volume d'une prise.`,
      etapes: [
        { juste: () => p * m, dire: (w) => `dose de la journée : $${p} \\times ${m} = ${nb(w[0])}$ mg` },
        { juste: (w) => w[0] / n, faux: (w) => w[0], dire: (w, f) => (f ? `dose d'une prise : on garde $${nb(w[1])}$ mg` : `dose d'une prise : $${nb(w[0])} \\div ${n} = ${nb(w[1])}$ mg`), pourquoi: `La dose est donnée **par jour** : il faut la répartir en $${n}$ prises. Sans cette division, l'enfant recevrait $${n}$ fois la dose prévue.` },
        { juste: () => c / 5, faux: () => c, dire: (w, f) => (f ? `concentration du sirop : $${nb(w[2])}$ mg/mL` : `concentration du sirop : $${c} \\div 5 = ${nb(w[2])}$ mg/mL`), pourquoi: `$${c}$ mg sont contenus dans $5$ mL, pas dans $1$ mL.` },
        { juste: (w) => arr(w[1] / w[2], 3), faux: (w) => arr(w[1] * w[2], 3), dire: (w, f) => `volume d'une prise : $${nb(w[1])} ${f ? r`\times` : r`\div`} ${nb(w[2])} = ${nb(w[3])}$ mL`, pourquoi: 'Le volume est la dose **divisée** par la concentration.' }
      ],
      indice: 'Relis la prescription : la dose est-elle donnée par prise ou par jour ? Le sirop est-il dosé pour $1$ mL ?', indice2: 'Dose du jour, puis dose d\'une prise, puis concentration en mg/mL, puis volume.',
      controle: `Une prise de $${nb(v)}$ mL de sirop apporte $${nb(v)} \\times ${nb(c / 5)} = ${nb(p * m / n)}$ mg. Ce volume est réaliste pour un enfant.`
    });
  };
  const changerDebit = () => {
    let V, D1, t1, D2; do { V = pick([500, 1000]); D1 = pick([50, 60, 75, 80, 100]); t1 = pick([2, 3, 4, 5]); D2 = pick([40, 50, 100, 120, 125, 150]); } while (D1 === D2 || V - D1 * t1 <= 0 || ((V - D1 * t1) / D2 * 2) % 1 || (V - D1 * t1) / D2 < 1);
    const res = t1 + (V - D1 * t1) / D2;
    return ex('Changer le débit en cours de perfusion', 'Résoudre un problème de débit en deux temps',
      `Une perfusion de $${nb(V)}$ mL commence à $${D1}$ mL/h. Au bout de $${t1}$ heures, on règle la pompe sur $${D2}$ mL/h.\n\n**Combien d'heures dure la perfusion en tout ?**\n\n*Écrire un nombre décimal si nécessaire.*`, res,
      'Quel volume est déjà passé au moment du changement ?', 'Calcule le volume restant, puis la durée nécessaire avec le nouveau débit. N\'oublie pas la première partie.',
      `Volume déjà passé : $${D1} \\times ${t1} = ${D1 * t1}$ mL.\n\nVolume restant : $${nb(V)} - ${D1 * t1} = ${nb(V - D1 * t1)}$ mL, qui passe en $\\dfrac{${nb(V - D1 * t1)}}{${D2}} = ${nb(res - t1)}$ h.\n\nDurée totale : $${t1} + ${nb(res - t1)} = ${nb(res)}$ h.`);
  };
  const debitVersDose = () => {
    let Q, m, k, D; do { Q = pick([4, 8, 10, 20, 50, 100, 200]); m = pick([50, 60, 70, 75, 80, 100]); k = pick([0.1, 0.2, 0.3, 0.5, 1, 2, 4, 5]); D = k * m * 60 / (1000 * Q / 50); } while (Math.abs(arr(D, 1) - D) > 1e-7 || D < 1 || D > 25);
    D = arr(D, 1);
    return ex('Retrouver la dose reçue en µg/kg/min', 'Remonter d\'un débit à la dose reçue',
      `Une seringue électrique contient $${Q}$ mg de médicament A dans $50$ mL. Elle est réglée à $${nb(D)}$ mL/h. Le patient pèse $${m}$ kg.\n\n**Quelle dose reçoit-il, en µg/kg/min ?**`, k,
      'Cherche d\'abord combien de milligrammes passent en une heure.', 'Convertis en µg, puis divise par $60$ pour une minute et par la masse du patient.',
      `Concentration : $\\dfrac{${Q}}{50} = ${nb(Q / 50)}$ mg/mL.\n\nEn une heure : $${nb(D)} \\times ${nb(Q / 50)} = ${nb(D * Q / 50)}$ mg, soit $${nb(D * Q * 20)}$ µg.\n\nEn une minute : $\\dfrac{${nb(D * Q * 20)}}{60} = ${nb(D * Q / 3)}$ µg.\n\nPar kilogramme : $\\dfrac{${nb(D * Q / 3)}}{${m}} = ${nb(k)}$ µg/kg/min.`);
  };
  const deuxDilutions = () => {
    let C0, F, c, V2, v; do { C0 = pick([1, 2, 5, 10, 20]); F = pick([10, 20, 50, 100]); c = pick([1, 2, 4, 5, 10, 20]); V2 = pick([20, 50, 100, 200]); v = c * V2 / (C0 * 1000 / F); } while (v < 1 || v > V2 / 2 || Math.abs(v * 2 % 1) > 1e-9);
    return ex('Dilution en deux étapes', 'Enchaîner deux dilutions',
      `Une solution mère de médicament A est à $${C0}$ mg/mL.\n\n**Étape 1.** On prélève $1$ mL de solution mère et on complète à $${F}$ mL.\n\n**Étape 2.** On veut $${V2}$ mL de solution à $${c}$ µg/mL, à partir de la solution de l'étape 1.\n\n**Quel volume de la solution de l'étape 1 faut-il prélever, en mL ?**`, v,
      'Quelle est la concentration après l\'étape 1, en µg/mL ?', 'Pour l\'étape 2, la masse de produit ne change pas : $C_1V_1 = C_2V_2$.',
      `Solution mère : $${C0}$ mg/mL $= ${nb(C0 * 1000)}$ µg/mL.\n\nAprès l'étape 1 : $\\dfrac{${nb(C0 * 1000)}}{${F}} = ${nb(C0 * 1000 / F)}$ µg/mL.\n\nÉtape 2 : il faut $${c} \\times ${V2} = ${nb(c * V2)}$ µg, donc $V = \\dfrac{${nb(c * V2)}}{${nb(C0 * 1000 / F)}} = ${nb(v)}$ mL.\n\n**Intérêt.** En une seule étape, il faudrait prélever $${nb(v / F)}$ mL de solution mère : un volume bien plus petit, donc moins précis.`);
  };
  const cumulMax = () => {
    let M, d, x, n; do { M = pick([300, 400, 450, 500, 550]); d = pick([40, 50, 60, 75]); x = d * rnd(1, 3); n = Math.floor((M - x) / d); } while ((M - x) % d === 0 || n < 2);
    return ex('Dose cumulée maximale', 'Tenir compte d\'une dose cumulée',
      `Médicament A : la dose cumulée, additionnée sur toute la vie du patient, ne doit pas dépasser $${M}$ mg/m². Une cure apporte $${d}$ mg/m². Le patient a déjà reçu $${x}$ mg/m².\n\n**Combien de cures supplémentaires peut-il recevoir au maximum ?**`, n,
      'Combien de mg/m² reste-t-il avant le maximum ?', 'Il ne faut jamais dépasser : on arrondit à l\'entier inférieur.',
      `Il reste $${M} - ${x} = ${M - x}$ mg/m².\n\n$\\dfrac{${M - x}}{${d}} ${eg((M - x) / d, 2)}$ : on peut faire $${n}$ cures complètes.\n\n**Contrôle.** $${x} + ${n} \\times ${d} = ${x + n * d}$ ne dépasse pas $${M}$, mais avec une cure de plus on atteindrait $${x + (n + 1) * d}$.`, { placeholder: 'Un entier' });
  };
  const ficheSoins = () => {
    let p, m, n, c, F; const net = (x) => Math.abs(arr(x, 1) - x) < 1e-9;
    do { p = pick([20, 30, 40, 50, 60]); m = pick([10, 12, 15, 16, 20, 24]); n = pick([2, 3, 4]); c = pick([20, 25, 40, 50]); F = pick([60, 100, 125, 150]); } while ((p * m) % n || !net(p * m / c) || !net(p * m / n / c) || p * m / n / c > 15 || F * c / (p * m) < 3 || (F * c) % (p * m) === 0);
    const j = p * m, v = j / n / c, nj = Math.floor(F * c / j);
    return juger('Fiche de soins d\'un enfant : juger des calculs', 'Contrôler une fiche de soins',
      `Prescription : $${p}$ mg/kg/jour de médicament A, en $${n}$ prises égales, pour un enfant de $${m}$ kg. Le sirop contient $${c}$ mg/mL. Le flacon contient $${F}$ mL.`,
      () => [
        C((y) => `L'enfant reçoit $${y}$ mg par jour.`, j, [p + m, j / n, j * n], `$${p} \\times ${m} = ${nb(j)}$ mg par jour.`),
        C((y) => `Une prise contient $${y}$ mg de médicament A.`, j / n, [j, j * n], `$\\dfrac{${nb(j)}}{${n}} = ${nb(j / n)}$ mg.`),
        C((y) => `Le volume d'une prise est de $${y}$ mL.`, v, [arr(v * n, 2), arr(v * 10, 2), arr(v / 10, 3)], `$\\dfrac{${nb(j / n)}}{${c}} = ${nb(v)}$ mL.`),
        C((y) => `L'enfant prend $${y}$ mL de sirop par jour.`, j / c, [arr(j / c / n, 2), arr(j / c * n, 2)], `$\\dfrac{${nb(j)}}{${c}} = ${nb(j / c)}$ mL.`),
        C((y) => `Un flacon suffit pour $${y}$ jours complets de traitement, mais pas pour un jour de plus.`, nj, [nj + 1, nj * n, nj - 1], `Le flacon contient $${F} \\times ${c} = ${nb(F * c)}$ mg et $\\dfrac{${nb(F * c)}}{${nb(j)}} ${eg(F * c / j, 2)}$ : on garde l'entier inférieur, $${nj}$.`),
        C((y) => `Pour un enfant de $${2 * m}$ kg, avec la même prescription, la dose par jour serait de $${y}$ mg.`, 2 * j, [j, 4 * j], `La dose est proportionnelle à la masse : elle double, $2 \\times ${nb(j)} = ${nb(2 * j)}$ mg.`)
      ], 'Calcule d\'abord la dose de la journée ; tout le reste en découle.', 'Par prise : on divise par le nombre de prises. En volume : on divise par la concentration.');
  };
  const jugerSeringue = () => {
    let Q, D, m, k0; do { Q = pick([25, 50, 100, 200, 250]); D = pick([1.5, 3, 6, 7.5, 9, 12]); m = pick([50, 60, 80, 100]); k0 = D * Q / 50 * 1000 / 60 / m; } while (Math.abs(arr(k0, 2) - k0) > 1e-7);
    const c = Q / 50, h = arr(D * c, 4), k = arr(k0, 2);
    return juger('Seringue électrique : juger des calculs', 'Contrôler le réglage d\'une seringue électrique',
      `Une seringue électrique contient $${Q}$ mg de médicament A dans $50$ mL. Elle est réglée à $${nb(D)}$ mL/h, pour un patient de $${m}$ kg.`,
      () => [
        C((y) => `La concentration de la seringue est de $${y}$ mg/mL.`, c, [c * 10, 50 / Q, c / 10], `$\\dfrac{${Q}}{50} = ${nb(c)}$ mg/mL.`),
        C((y) => `Le patient reçoit $${y}$ mg par heure.`, h, [arr(D / c, 2), D, h * 10], `$${nb(D)} \\times ${nb(c)} = ${nb(h)}$ mg/h.`),
        C((y) => `Le patient reçoit $${y}$ µg/kg/min.`, k, [arr(k * 60, 2), arr(k / 10, 3), arr(k * m, 2)], `$${nb(h)}$ mg/h $= ${nb(h * 1000)}$ µg/h ; on divise par $60$, puis par $${m}$ : $${nb(k)}$ µg/kg/min.`),
        C((y) => `La seringue sera vide au bout de $${y}$ h environ.`, arr(50 / D, 1), [Q / D, 100 / D, 25 / D].map((x) => arr(x, 1)), `$\\dfrac{50}{${nb(D)}} ${eg(50 / D, 1)}$ h.`),
        P('Doubler la quantité de médicament dans la seringue, sans changer le volume ni le réglage, double la dose reçue.', true, 'La concentration double, le débit en mL/h ne change pas : la dose par heure double.'),
        P('Si le patient était deux fois plus lourd, le même réglage lui apporterait deux fois plus de µg/kg/min.', false, 'La même quantité serait répartie sur une masse double : la dose par kilogramme serait divisée par $2$.')
      ], 'Commence par la concentration, puis par la quantité délivrée en une heure.', 'De mg/h à µg/kg/min : multiplie par $1\\,000$, divise par $60$, puis par la masse.');
  };

  // ===================================================================== sante-03 : pourcentages, évolutions, indices
  const effectifTotal = () => {
    let p, N; do { p = pick([4, 5, 8, 12, 15, 20, 24, 35, 45, 60]); N = 20 * rnd(5, 60); } while ((N * p) % 100);
    const [quoi, tot] = pick([['patients d\'un service sont diabétiques', 'patients ce service compte-t-il'], ['soignants d\'un hôpital travaillent de nuit', 'soignants cet hôpital compte-t-il'], ['habitants d\'une commune ont reçu un rappel de vaccin', 'habitants cette commune compte-t-elle'], ['participants d\'une étude ont abandonné', 'participants l\'étude comptait-elle']]);
    return ex('Retrouver l\'effectif total', 'Remonter d\'une partie au tout', `$${nb(N * p / 100)}$ ${quoi}. Ils représentent $${p}$ % du total.\n\n**Combien de ${tot} en tout ?**`, N,
      `$${nb(N * p / 100)}$ est la partie, pas le total.`, 'Partie $=$ proportion $\\times$ total, donc total $=$ partie $\\div$ proportion.',
      `$${nb(N * p / 100)} = ${nb(p / 100)} \\times N$, donc $N = \\dfrac{${nb(N * p / 100)}}{${nb(p / 100)}} = ${nb(N)}$.\n\n**Contrôle.** $${nb(p / 100)} \\times ${nb(N)} = ${nb(N * p / 100)}$.`, { placeholder: 'Un entier' });
  };
  const pointsPct = () => {
    let a, t, b; do { a = pick([2, 4, 5, 8, 10, 12, 16, 20, 25, 40]); t = pick([25, 50, 10, 20, 75, 100, -25, -50, -20, -10]); b = G.roundNum(a * (1 + t / 100), 6); } while (arr(b, 1) !== b);
    // Contexte choisi d'après les valeurs : une prévalence ne double pas en un an de 20 % à 40 %
    const M = Math.max(a, b), q = pick([['La proportion de consultations faites à distance', true], ['La prévalence d\'une maladie', M <= 20 && Math.abs(t) <= 50], ['La proportion de fumeurs d\'une région', a >= 16 && M <= 40 && Math.abs(t) <= 20], ['Le taux d\'infections après une opération', M <= 12], ['La couverture d\'un nouveau vaccin', t > 0]].filter((x) => x[1]))[0];
    return ex('Points de pourcentage et évolution relative', 'Distinguer une différence en points et un taux d\'évolution', `${q} passe de $${nb(a)}$ % à $${nb(b)}$ % en un an.\n\n**Quel est son taux d'évolution relatif, en pourcentage ?**\n\n*Écrire un nombre négatif pour une baisse.*`, t,
      `La différence, $${nb(Math.abs(b - a))}$, est un nombre de **points**. Ce n'est pas le taux demandé.`, 'Le taux d\'évolution est $\\dfrac{V_1 - V_0}{V_0}$.',
      `$\\dfrac{${nb(b)} - ${nb(a)}}{${nb(a)}} = \\dfrac{${nb(b - a)}}{${nb(a)}} = ${nb(t / 100)}$, soit une ${t > 0 ? 'hausse' : 'baisse'} de $${Math.abs(t)}$ %.\n\nEn points : ${t > 0 ? 'une hausse' : 'une baisse'} de $${nb(Math.abs(b - a))}$ point${s(Math.abs(b - a))}. Les deux phrases sont justes, mais elles ne disent pas la même chose.`);
  };
  const valeurIndice = () => {
    const V = 100 * rnd(5, 90), I = pick([84, 88, 92, 95, 104, 108, 112, 115, 120, 135]);
    const [q, u] = pick([['Le nombre annuel d\'admissions', 'd\'admissions'], ['Le nombre de consultations d\'un centre', 'de consultations'], ['Le nombre de doses distribuées', 'de doses']]);
    return ex('Retrouver une valeur avec un indice', 'Utiliser un indice de base 100', `${q} était de $${nb(V)}$ en 2020, année choisie comme base $100$. En 2025, l'indice vaut $${I}$.\n\n**Combien compte-t-on ${u} en 2025 ?**`, V * I / 100,
      'L\'indice $100$ correspond à la valeur de 2020.', `L'indice $${I}$ signifie : multiplié par $${nb(I / 100)}$ depuis 2020.`,
      `$V = ${nb(V)} \\times \\dfrac{${I}}{100} = ${nb(V * I / 100)}$.\n\nL'indice $${I}$ traduit une ${I > 100 ? 'hausse' : 'baisse'} de $${Math.abs(I - 100)}$ % depuis 2020.`, { placeholder: 'Un entier' });
  };
  const barres = () => {
    let v, i, j, t; do { v = [0, 1, 2, 3].map(() => 100 * rnd(2, 10)); i = rnd(0, 2); j = rnd(i + 1, 3); t = (v[j] - v[i]) / v[i] * 100; } while (!t || t % 5 || new Set(v).size < 3);
    const Y = (y) => 215 - y / 1000 * 190; let b = '';
    for (let y = 0; y <= 1000; y += 100) b += L(52, Y(y), 400, Y(y), { c: SOFT, w: 0.5 }) + T(46, Y(y) + 4.5, y === 1000 ? '1 000' : y, { a: 'end', s: 12, c: SOFT });
    v.forEach((y, k) => { b += `<rect x="${78 + 84 * k}" y="${R1(Y(y))}" width="44" height="${R1(Y(0) - Y(y))}" fill="${BLEU}" fill-opacity="0.75"/>` + T(100 + 84 * k, 233, 2021 + k); });
    b += L(52, Y(0), 400, Y(0));
    return ex('Taux d\'évolution lu sur un diagramme', 'Lire un diagramme et calculer un taux d\'évolution', `Le diagramme donne le nombre de consultations d'un centre de santé.${svg(410, 242, `Diagramme en barres du nombre de consultations. ${v.map((y, k) => `${2021 + k} : ${y}`).join(' ; ')}.`, b)}**Quel est le taux d'évolution entre ${2021 + i} et ${2021 + j}, en pourcentage ?**\n\n*Écrire un nombre négatif pour une baisse.*`, t,
      `Lis la hauteur des barres de ${2021 + i} et de ${2021 + j} seulement.`, 'Divise la différence par la valeur de **départ**.',
      `En ${2021 + i} : $${nb(v[i])}$ consultations. En ${2021 + j} : $${nb(v[j])}$.\n\n$\\dfrac{${nb(v[j])} - ${nb(v[i])}}{${nb(v[i])}} = \\dfrac{${nb(v[j] - v[i])}}{${nb(v[i])}} = ${nb(t / 100)}$, soit $${nb(t)}$ %.`);
  };
  const jugerEvol = () => {
    const N = 100 * pick([10, 20, 40, 50, 80]), a = pick([10, 20, 25, 50]), b = pick([-10, -20, -25, -40, 10, 20]), N2 = arr(N * (1 + a / 100), 4), N3 = arr(N2 * (1 + b / 100), 4), g = arr((N3 / N - 1) * 100, 4);
    if (!Number.isInteger(N2) || !Number.isInteger(N3)) return jugerEvol();
    const mot = (x) => (x > 0 ? `une hausse de $${nb(x)}$ %` : x < 0 ? `une baisse de $${nb(-x)}$ %` : 'un retour à la valeur de départ');
    return juger('Activité d\'un service : juger des évolutions', 'Enchaîner et comparer des évolutions',
      `Un service accueille $${nb(N)}$ patients la première année, $${nb(N2)}$ la deuxième et $${nb(N3)}$ la troisième.`,
      () => [
        Ct((y) => `Entre la première et la deuxième année, il y a ${y}.`, mot(a), [mot(arr(a / (1 + a / 100), 1)), mot(a / 10)], `$\\dfrac{${nb(N2)} - ${nb(N)}}{${nb(N)}} = ${nb(a / 100)}$ : c'est ${mot(a)}.`),
        Ct((y) => `Entre la deuxième et la troisième année, il y a ${y}.`, mot(b), [mot(-b), mot(arr(b * (1 + a / 100), 1))], `$\\dfrac{${nb(N3)} - ${nb(N2)}}{${nb(N2)}} = ${nb(b / 100)}$ : c'est ${mot(b)}. On divise par la valeur de la deuxième année.`),
        Ct((y) => `Entre la première et la troisième année, il y a ${y}.`, mot(g), [mot(a + b), mot(a - b)], `$\\dfrac{${nb(N3)}}{${nb(N)}} = ${nb(N3 / N)}$ : c'est ${mot(g)}. Les taux ne s'additionnent pas.`),
        C((y) => `En base $100$ la première année, l'indice de la troisième année vaut $${y}$.`, 100 + g, [100 + a + b, 100 + b], `$100 \\times \\dfrac{${nb(N3)}}{${nb(N)}} = ${nb(100 + g)}$.`),
        C((y) => `Le nombre de patients a été multiplié par $${y}$ entre la première et la deuxième année.`, 1 + a / 100, [a / 100, 10 + a / 10], `$\\dfrac{${nb(N2)}}{${nb(N)}} = ${nb(1 + a / 100)}$.`),
        P('Le taux d\'évolution global est la somme des deux taux annuels.', false, `$${nb(1 + a / 100)} \\times ${nb(1 + b / 100)} = ${nb(N3 / N)}$ : ce sont les coefficients multiplicateurs qui se multiplient.`)
      ], 'Pour chaque proposition, repère l\'année de départ : c\'est elle qui va au dénominateur.', 'Taux $= \\dfrac{V_1 - V_0}{V_0}$ ; coefficient multiplicateur $= \\dfrac{V_1}{V_0}$.');
  };
  const melangePop = () => {
    let n1, n2, p1, p2, t; do { n1 = 100 * rnd(1, 9); n2 = 100 * rnd(1, 9); p1 = 5 * rnd(1, 10); p2 = 5 * rnd(1, 10); t = (n1 * p1 + n2 * p2) / (n1 + n2); } while (n1 === n2 || Math.abs(p1 - p2) < 10 || Math.abs(arr(t, 1) - t) > 1e-9);
    t = arr(t, 1);
    return ex('Réunir deux populations', 'Calculer une proportion sur deux groupes réunis', `Dans un hôpital, $${n1}$ patients sont suivis en médecine et $${n2}$ en chirurgie. On compte $${p1}$ % de diabétiques en médecine et $${p2}$ % en chirurgie.\n\n**Quel est le pourcentage de diabétiques parmi l'ensemble de ces patients ?**`, t,
      'Les deux services n\'ont pas le même effectif : on ne fait pas la moyenne des deux pourcentages.', 'Calcule le nombre de diabétiques de chaque service, additionne, puis divise par l\'effectif total.',
      `En médecine : $${nb(p1 / 100)} \\times ${n1} = ${nb(n1 * p1 / 100)}$. En chirurgie : $${nb(p2 / 100)} \\times ${n2} = ${nb(n2 * p2 / 100)}$.\n\n$\\dfrac{${nb(n1 * p1 / 100)} + ${nb(n2 * p2 / 100)}}{${nb(n1 + n2)}} = ${nb(t / 100)}$, soit $${nb(t)}$ %.\n\n**Contrôle.** Le résultat est entre $${Math.min(p1, p2)}$ % et $${Math.max(p1, p2)}$ %, plus près du pourcentage du plus grand service.`);
  };
  const chaineEvol = (tier) => {
    const a = pick([10, 20, 25, 30, 40, 50]), b = pick([10, 20, 30, 40, 60]);
    return travail({
      sujet: 'évolutions successives', corriger: tier === 3 && Math.random() < 0.5 && '**Quel est le bon taux d\'évolution global, en pourcentage ?**\n\n*Écrire un nombre négatif pour une baisse.*',
      intro: `Le nombre de cas d'une infection augmente de $${a}$ %, puis diminue de $${b}$ %. On cherche le taux d'évolution global.`,
      etapes: [
        { juste: () => 1 + a / 100, faux: () => a / 100, dire: (v) => `la hausse a pour coefficient $${nb(v[0])}$`, pourquoi: `Augmenter de $${a}$ %, c'est garder la valeur et lui ajouter $${a}$ % : le coefficient est $1 + ${nb(a / 100)}$.` },
        { juste: () => 1 - b / 100, faux: () => b / 100, dire: (v) => `la baisse a pour coefficient $${nb(v[1])}$`, pourquoi: `Après une baisse de $${b}$ %, il **reste** $${100 - b}$ % : le coefficient est $1 - ${nb(b / 100)}$.` },
        { juste: (v) => arr(v[0] * v[1], 6), faux: (v) => arr(v[0] + v[1] - 1, 6), dire: (v, f) => (f ? `coefficient global : $${nb(v[0])} + ${nb(v[1])} - 1 = ${nb(v[2])}$` : `coefficient global : $${nb(v[0])} \\times ${nb(v[1])} = ${nb(v[2])}$`), pourquoi: 'Les coefficients se multiplient : la baisse porte sur la valeur déjà augmentée.' },
        { juste: (v) => arr((v[2] - 1) * 100, 6), dire: (v) => `taux global, en pourcentage : $(${nb(v[2])} - 1) \\times 100 = ${nb(v[3])}$` }
      ],
      indice: 'Contrôle d\'abord les deux coefficients multiplicateurs.', indice2: 'Une hausse de taux $t$ donne le coefficient $1 + t$, une baisse donne $1 - t$, et les coefficients se multiplient.',
      controle: `En partant de $100$ cas : $${nb(100 + a)}$ après la hausse, puis $${nb((100 + a) * (1 - b / 100))}$ après la baisse.`
    });
  };
  const changerBase = () => {
    let I1, I2; do { I1 = pick([105, 110, 120, 125, 140, 150, 160, 80, 90]); I2 = arr(I1 * pick([1.1, 1.2, 0.9, 1.25, 1.05, 0.8, 1.5]), 6); } while (arr(I2, 1) !== I2);
    const x = arr(I2 / I1 * 100, 4);
    return ex('Changer d\'année de base', 'Convertir un indice dans une nouvelle base', `En base $100$ en 2015, l'indice des dépenses d'un hôpital vaut $${I1}$ en 2020 et $${nb(I2)}$ en 2025. On choisit maintenant **2020** comme nouvelle base $100$.\n\n**Quel est le nouvel indice de 2025 ?**`, x,
      'De 2020 à 2025, par combien les dépenses ont-elles été multipliées ?', 'Le rapport de deux indices est le coefficient multiplicateur entre les deux dates.',
      `Coefficient de 2020 à 2025 : $\\dfrac{${nb(I2)}}{${I1}} = ${nb(x / 100)}$.\n\nNouvel indice : $100 \\times ${nb(x / 100)} = ${nb(x)}$.\n\nSoustraire les indices ($${nb(I2)} - ${I1}$) donnerait des points de l'ancienne base, pas une évolution depuis 2020.`);
  };
  const reference = () => {
    let f, p, q, x; do { f = pick([20, 25, 30, 40]); p = pick([10, 12, 15, 16, 18, 20, 24, 30]); q = pick([3, 4, 5, 6, 8, 9, 10, 12]); x = f * p / q; } while (x % 5 || x >= 95 || x <= f + 5);
    return ex('Changer de population de référence', 'Inverser une proportion', `Dans une population, $${f}$ % des adultes fument. Parmi les fumeurs, $${p}$ % ont une bronchite chronique. Dans l'ensemble de la population, $${q}$ % ont une bronchite chronique.\n\n**Parmi les personnes atteintes de bronchite chronique, quel est le pourcentage de fumeurs ?**`, x,
      'Imagine une population de $10\\,000$ adultes et compte les personnes.', 'Il faut le nombre de fumeurs atteints, divisé par le nombre total de personnes atteintes.',
      `Sur $10\\,000$ adultes : $${nb(100 * f)}$ fumeurs, dont $${nb(p / 100)} \\times ${nb(100 * f)} = ${nb(f * p)}$ atteints.\n\nPersonnes atteintes en tout : $${nb(100 * q)}$.\n\n$\\dfrac{${nb(f * p)}}{${nb(100 * q)}} = ${nb(x / 100)}$, soit $${x}$ %.\n\nCe n'est pas $${p}$ % : la population de référence a changé.`);
  };
  const tauxMoyen = () => {
    let n, t, V, W; do { n = pick([2, 3, 4, 5]); V = 100 * rnd(5, 40); W = 10 * rnd(30, 600); t = ((W / V) ** (1 / n) - 1) * 100; } while (Math.abs(t) < 1.5 || Math.abs(t) > 25 || Math.abs(Math.abs(t * 10 % 1) - 0.5) < 0.05);
    const q = pick(['Le nombre de patients suivis à domicile', 'Le nombre de séances de rééducation', 'Le nombre de donneurs réguliers']), e = n === 2 ? '1/2' : `1/${n}`;
    return ex('Taux moyen sur plusieurs années', 'Calculer un taux d\'évolution moyen', `${q} passe de $${nb(V)}$ à $${nb(W)}$ en $${n}$ ans.\n\n**Quel est le taux annuel moyen, en pourcentage ?**\n\n*Calculatrice utile. Arrondir au dixième ; écrire un nombre négatif pour une baisse.*`, arr(t, 1),
      `Cherche le taux qui, répété $${n}$ fois, fait passer de $${nb(V)}$ à $${nb(W)}$.`, `Le coefficient annuel moyen est $CM^{${e}}$, où $CM$ est le coefficient global.`,
      `Coefficient global : $\\dfrac{${nb(W)}}{${nb(V)}} ${eg(W / V, 4)}$.\n\nCoefficient annuel moyen : $\\left(\\dfrac{${nb(W)}}{${nb(V)}}\\right)^{${e}} \\approx ${nb(arr((W / V) ** (1 / n), 4))}$.\n\nLe taux annuel moyen est d'environ $${nb(arr(t, 1))}$ %. Diviser le taux global par $${n}$ ne donnerait pas ce résultat.`);
  };
  const anneesSeuil = () => {
    let V, t, S, n, f, ok; do { V = 100 * rnd(10, 60); t = pick([-12, -10, -8, -5, 4, 5, 6, 8, 12, 15]); f = 1 + t / 100; n = Math.floor(Math.log(t > 0 ? pick([1.5, 2]) : pick([0.5, 0.6])) / Math.log(f)); S = 100 * Math.round(V * f ** (n - 0.5) / 100); ok = t > 0 ? V * f ** n > S * 1.001 && V * f ** (n - 1) < S * 0.999 : V * f ** n < S * 0.999 && V * f ** (n - 1) > S * 1.001; } while (!ok || n < 3);
    f = G.roundNum(f, 2);
    return ex('Nombre d\'années pour atteindre un seuil', 'Chercher un rang par essais à la calculatrice', `Le nombre annuel de nouveaux cas d'une maladie est de $${nb(V)}$. Il ${t > 0 ? 'augmente' : 'baisse'} de $${Math.abs(t)}$ % par an.\n\n**Au bout de combien d'années passera-t-il pour la première fois ${t > 0 ? 'au-dessus' : 'au-dessous'} de $${nb(S)}$ ?**\n\n*Calculatrice utile. Répondre par un nombre entier d'années.*`, n,
      `Chaque année, le nombre de cas est multiplié par $${nb(f)}$.`, `Calcule $${nb(V)} \\times ${nb(f)}^{n}$ pour plusieurs entiers $n$, jusqu'à franchir le seuil.`,
      `Après $n$ années : $${nb(V)} \\times ${nb(f)}^{n}$.\n\nPour $n = ${n - 1}$ : environ $${nb(arr(V * f ** (n - 1)))}$. Pour $n = ${n}$ : environ $${nb(arr(V * f ** n))}$.\n\nLe seuil de $${nb(S)}$ est franchi au bout de $${n}$ ans.`, { placeholder: 'Un entier' });
  };
  const compenser = () => {
    const a = pick([5, 10, 15, 20, 25, 30]), b = pick([5, 10, 12, 20, 25]), cm = arr((1 + a / 100) * (1 + b / 100), 6), t = (1 - 1 / cm) * 100;
    return ex('Compenser deux hausses', 'Déterminer une évolution réciproque', `Le prix d'un dispositif médical augmente de $${a}$ %, puis de $${b}$ %. L'hôpital négocie une baisse unique qui ramène au prix de départ.\n\n**Quel est ce pourcentage de baisse ?**\n\n*Calculatrice utile. Écrire un nombre positif, arrondi au dixième.*`, arr(t, 1),
      'Calcule d\'abord le coefficient des deux hausses réunies.', 'Pour défaire une multiplication par $CM$, on multiplie par $\\dfrac{1}{CM}$.',
      `Coefficient des deux hausses : $${nb(1 + a / 100)} \\times ${nb(1 + b / 100)} = ${nb(cm)}$.\n\nCoefficient réciproque : $\\dfrac{1}{${nb(cm)}} ${eg(1 / cm, 4)}$.\n\n$1 - ${nb(arr(1 / cm, 4))} = ${nb(1 - arr(1 / cm, 4))}$ : la baisse est d'environ $${nb(arr(t, 1))}$ %, et non de $${a + b}$ %.`);
  };

  /** x est-il loin d'une moitié (arrondi à d décimales sans ambiguïté) ? */
  const clair = (x, d) => Math.abs(Math.abs(x) * 10 ** d % 1 - 0.5) > 0.03;
  const calc = (d) => `\n\n*Calculatrice utile. Arrondir ${ARR[d]}.*`;

  // ===================================================================== sante-04 : exponentielle et modèles d'élimination
  const equaDiff = () => {
    const c = pick([4, 6, 8, 12, 15, 20, 35, 40, 60]), k = pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.6]), haut = Math.random() < 0.4;
    const [nom, u, f] = haut ? ['Le nombre $N(t)$ de bactéries d\'une culture, en milliers,', 'N', '+'] : ['La concentration $C(t)$ d\'un médicament, en mg/L,', 'C', '-'], sg = haut ? '' : '-';
    return ex('Du taux de variation à la formule', 'Traduire une équation différentielle par une exponentielle',
      `${nom} vérifie $${u}'(t) = ${sg}${nb(k)}\\,${u}(t)$ ($t$ en heures) et $${u}(0) = ${c}$.\n\nOn écrit $${u}(t) = A\\,e^{kt}$. **Donne le couple $(A ; k)$.**`, `(${c} ; ${txt(haut ? k : -k)})`,
      'Quelle fonction est proportionnelle à sa propre dérivée ?', `La dérivée de $A\\,e^{kt}$ est $k \\times A\\,e^{kt}$, et $e^{0} = 1$.`,
      `Si $${u}(t) = A\\,e^{kt}$, alors $${u}'(t) = k\\,${u}(t)$. Donc $k = ${sg}${nb(k)}$.\n\nEn $t = 0$ : $${u}(0) = A\\,e^{0} = A$, donc $A = ${c}$.\n\nAinsi $${u}(t) = ${c}\\,e^{${sg}${nb(k)}t}$, ${haut ? 'croissante, car $k > 0$' : 'décroissante, car $k < 0$'}.`, { placeholder: '(A ; k)' });
  };
  const facteurDuree = () => {
    let k, a, b; do { k = pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]); a = rnd(1, 6); b = a + rnd(2, 10); } while (Math.abs(arr(k * (b - a), 1) - k * (b - a)) > 1e-9);
    const A = pick([8, 12, 20, 50, 90]);
    return ex('Facteur entre deux instants', 'Écrire un rapport d\'exponentielles', `La concentration d'un médicament est $C(t) = ${A}\\,e^{-${nb(k)}t}$ ($t$ en heures).\n\nEntre $t = ${a}$ et $t = ${b}$, elle est multipliée par $e^{n}$. **Combien vaut $n$ ?**`, -k * (b - a),
      `Écris le quotient $\\dfrac{C(${b})}{C(${a})}$.`, '$\\dfrac{e^{x}}{e^{y}} = e^{x - y}$.',
      `$\\dfrac{C(${b})}{C(${a})} = \\dfrac{${A}\\,e^{-${nb(k * b)}}}{${A}\\,e^{-${nb(k * a)}}} = e^{-${nb(k * b)} + ${nb(k * a)}} = e^{-${nb(k * (b - a))}}$.\n\nDonc $n = -${nb(k * (b - a))}$. Le facteur ne dépend que de la durée écoulée, $${b - a}$ h, et non de la valeur $${A}$.`);
  };
  const lireSeuil = () => {
    const T0 = pick([1, 2, 3]), C0 = pick([8, 16, 40, 80]), n = rnd(1, 3), pas = C0 / 8, g = repere(12, 1, C0, pas, 't (h)', 'C (mg/L)'), f = (t) => C0 * 2 ** (-t / T0);
    return ex('Lire un instant sur une courbe d\'élimination', 'Lire un antécédent sur une courbe', `La courbe donne la concentration d'un médicament dans le sang en fonction du temps.${svg(g.w, g.h, `Courbe décroissante de concentration : ${[0, 1, 2, 3].map((i) => `C(${i * T0}) = ${dec(C0 / 2 ** i)}`).join(' ; ')}. Le temps est en heures, la concentration en mg/L.`, g.b + courbe(g, f, 0, 12))}**Au bout de combien d'heures la concentration est-elle égale à $${nb(C0 / 2 ** n)}$ mg/L ?**`, n * T0,
      `Place-toi à la hauteur $${nb(C0 / 2 ** n)}$ sur l'axe vertical.`, 'Rejoins la courbe horizontalement, puis descends lire le temps.',
      `La droite horizontale de hauteur $${nb(C0 / 2 ** n)}$ coupe la courbe au point d'abscisse $${n * T0}$ : la concentration vaut $${nb(C0 / 2 ** n)}$ mg/L au bout de $${n * T0}$ h.\n\nComme la fonction est strictement décroissante, il n'y a qu'un seul instant possible.`);
  };
  const jugerModele = (tier) => {
    let C0, k, t; do { C0 = pick([5, 10, 20, 25, 40, 50, 80]); k = pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]); t = rnd(2, 6); } while (!clair(C0 * Math.exp(-k * t), 1) || !clair((1 - Math.exp(-k)) * 100, 0));
    const f = arr(C0 * Math.exp(-k * t), 1), b = arr((1 - Math.exp(-k)) * 100);
    return juger('Modèle d\'élimination : juger des affirmations', 'Exploiter un modèle exponentiel', `La concentration d'un médicament est $C(t) = ${C0}\\,e^{-${nb(k)}t}$, en mg/L, avec $t$ en heures. Calculatrice utile.`,
      () => [
        C((y) => `$C(${t}) \\approx ${y}$ mg/L`, f, [arr(C0 * Math.exp(-k), 1), arr(C0 * (1 - k * t), 1) > 0 ? arr(C0 * (1 - k * t), 1) : arr(C0 * Math.exp(-k * t) / 2, 1)], `$${C0}\\,e^{-${nb(k * t)}} \\approx ${nb(f)}$.`),
        C((y) => `La concentration baisse d'environ $${y}$ % chaque heure (arrondi à l'unité).`, b, [k * 100, arr(Math.exp(-k) * 100)], `Le facteur horaire est $e^{-${nb(k)}} \\approx ${nb(arr(Math.exp(-k), 3))}$ : la baisse est d'environ $${b}$ %.`),
        C((y) => `La vitesse de variation à l'instant $0$ est $C'(0) = ${y}$ mg/L par heure.`, -k * C0, [-C0, k * C0, -k], `$C'(t) = -${nb(k)}\\,C(t)$, donc $C'(0) = -${nb(k)} \\times ${C0} = ${nb(-k * C0)}$.`),
        P(`La concentration baisse du même nombre de mg/L chaque heure.`, false, 'Elle baisse du même **pourcentage** : la baisse en mg/L diminue avec le temps.'),
        P(`Pour tout $t \\geq 0$, $C'(t) = -${nb(k)}\\,C(t)$.`, true, `La dérivée de $e^{-${nb(k)}t}$ est $-${nb(k)}\\,e^{-${nb(k)}t}$.`),
        P(`Au bout d'un temps assez long, la concentration devient négative.`, false, 'Une exponentielle est toujours strictement positive : la concentration tend vers $0$ sans l\'atteindre.'),
        C((y) => `La concentration est divisée par $e$ toutes les $${y}$ heures.`, 1 / k, [k * 10, arr(2 / k, 1)], `$e^{-${nb(k)}t} = e^{-1}$ pour $t = \\dfrac{1}{${nb(k)}} ${eg(1 / k, 1)}$.`)
      ].filter((p) => !/toutes les/.test(p.t) || [0.1, 0.2, 0.25, 0.4, 0.5].includes(k)), 'Vérifie chaque affirmation par le calcul ; ne confonds pas $k$ et le pourcentage de baisse.', 'Facteur horaire : $e^{-k}$. Vitesse : $C\'(t) = -k\\,C(t)$.', tier === 2 ? 4 : 5);
  };
  const prolonger = () => {
    let a, d, n, q, A; do { q = pick([[1, 2], [3, 4], [4, 5], [9, 10], [2, 5], [3, 5], [1, 4]]); A = pick([16, 25, 32, 40, 50, 64, 80, 100]); n = rnd(2, 3); a = A * q[0] / q[1]; d = pick([2, 3, 4, 6]); } while (arr(a, 1) !== a || arr(A * (q[0] / q[1]) ** n, 2) !== G.roundNum(A * (q[0] / q[1]) ** n, 8));
    const res = arr(A * (q[0] / q[1]) ** n, 2);
    return ex('Prolonger un modèle sans calculer $k$', 'Utiliser un facteur constant sur des durées égales', `Une concentration suit un modèle $C(t) = C_0\\,e^{-kt}$. Elle vaut $${A}$ mg/L à l'instant $0$ et $${nb(a)}$ mg/L au bout de $${d}$ h.\n\n**Quelle est la concentration au bout de $${n * d}$ h, en mg/L ?**\n\n*Donner la valeur exacte.*`, res,
      `De $0$ à $${d}$ h, par combien la concentration a-t-elle été multipliée ?`, `Sur des durées égales, le facteur est le même. Ici, il y a $${n}$ périodes de $${d}$ h.`,
      `Facteur sur $${d}$ h : $\\dfrac{${nb(a)}}{${A}} = ${nb(q[0] / q[1])}$.\n\n$${n * d}$ h contiennent $${n}$ périodes de $${d}$ h : $${A} \\times ${nb(q[0] / q[1])}^{${n}} = ${nb(res)}$ mg/L.\n\nIl n'est pas nécessaire de calculer $k$. Retirer chaque fois $${nb(A - a)}$ mg/L serait faux : la baisse n'est pas constante.`);
  };
  const chaineInjection = (tier) => {
    let C0, k, t, D, e, c; do { C0 = pick([10, 20, 30, 40, 50, 60]); k = pick([0.1, 0.2, 0.3, 0.4, 0.5]); t = rnd(2, 6); D = C0; e = Math.exp(-k * t); c = arr(e, 3) * C0; } while (!clair(e, 3) || !clair(e, 1));
    return travail({
      sujet: 'seconde injection', corriger: tier === 3 && Math.random() < 0.6 && '**Quelle est la bonne concentration juste après la seconde injection, en mg/L ?**\n\n*Garder l\'exponentielle arrondie au millième, comme dans le calcul.*',
      intro: `Une injection crée une concentration de $${C0}$ mg/L, qui évolue selon $C(t) = ${C0}\\,e^{-${nb(k)}t}$ ($t$ en heures). Au bout de $${t}$ h, on fait une seconde injection identique, qui ajoute $${D}$ mg/L. On calcule la concentration juste après.`,
      etapes: [
        { juste: () => -arr(k * t, 4), faux: () => -arr(k + t, 4), dire: (v, f) => (f ? `exposant : $-(${nb(k)} + ${t}) = ${nb(v[0])}$` : `exposant : $-${nb(k)} \\times ${t} = ${nb(v[0])}$`), pourquoi: `Dans $e^{-${nb(k)}t}$, on **multiplie** $${nb(k)}$ par le temps.` },
        { juste: (v) => arr(Math.exp(v[0]), 3), dire: (v) => `$e^{${nb(v[0])}} \\approx ${nb(v[1])}$` },
        { juste: (v) => arr(C0 * v[1], 3), faux: (v) => arr(C0 * (1 - v[1]), 3), dire: (v, f) => (f ? `concentration restante : $${C0} \\times (1 - ${nb(v[1])}) = ${nb(v[2])}$` : `concentration restante : $${C0} \\times ${nb(v[1])} = ${nb(v[2])}$`), pourquoi: '$1 - e^{-kt}$ est la part **éliminée**. La part restante est $e^{-kt}$.' },
        { juste: (v) => arr(v[2] + D, 3), faux: (v) => arr(v[2] * 2, 3), dire: (v, f) => (f ? `après la seconde injection : $${nb(v[2])} \\times 2 = ${nb(v[3])}$` : `après la seconde injection : $${nb(v[2])} + ${D} = ${nb(v[3])}$`), pourquoi: `L'injection **ajoute** $${D}$ mg/L à ce qui reste ; elle ne double pas la concentration du moment.` }
      ],
      indice: 'Suis le médicament : que reste-t-il de la première injection, et qu\'apporte la seconde ?', indice2: 'Concentration restante : $C_0 \\times e^{-kt}$. Puis on ajoute l\'apport de la seconde injection.',
      controle: `Le résultat doit être compris entre $${D}$ mg/L (rien ne reste de la première) et $${C0 + D}$ mg/L (rien n'a été éliminé).`
    });
  };
  const ordreEquaDiff = () => {
    const y = pick(['y', 'C', 'N', 'f']), k = pick([0.1, 0.2, 0.3, 0.4, 0.5]);
    if (Math.random() < 0.5) return G._orderQuestion({
      titre: 'Démontrer la formule du modèle exponentiel', competence: 'Ordonner une démonstration', sujet: `La fonction $${y}$ est dérivable et vérifie $${y}'(t) = -${nb(k)}\\,${y}(t)$ pour tout $t \\geq 0$. On veut démontrer que $${y}(t) = ${y}(0)\\,e^{-${nb(k)}t}$.`,
      etapes: [`On pose $g(t) = ${y}(t)\\,e^{${nb(k)}t}$, pour tout $t \\geq 0$.`, `On dérive ce produit : $g'(t) = ${y}'(t)\\,e^{${nb(k)}t} + ${nb(k)}\\,${y}(t)\\,e^{${nb(k)}t}$.`, `On remplace $${y}'(t)$ par $-${nb(k)}\\,${y}(t)$ : les deux termes se compensent, donc $g'(t) = 0$.`, `La dérivée de $g$ est nulle sur un intervalle, donc $g$ est constante, égale à $g(0) = ${y}(0)$.`, `On a donc $${y}(t)\\,e^{${nb(k)}t} = ${y}(0)$ ; en multipliant par $e^{-${nb(k)}t}$, on obtient la formule.`],
      retenir: 'Multiplier par l\'exponentielle opposée transforme l\'équation en « dérivée nulle ».', indice: 'Commence par la fonction auxiliaire, puis étudie sa dérivée.'
    });
    const A = pick([12, 20, 40, 60]), q = pick([2, 4, 5, 10]);
    return G._orderQuestion({
      titre: 'Rédiger la recherche d\'un seuil', competence: 'Ordonner une résolution', sujet: `La concentration d'un médicament est $C(t) = ${A}\\,e^{-${nb(k)}t}$ ($t$ en heures). On cherche quand elle devient inférieure à $${nb(A / q)}$ mg/L.`,
      etapes: [`On traduit la question par une inéquation : $${A}\\,e^{-${nb(k)}t} < ${nb(A / q)}$.`, `On divise par $${A}$, qui est positif : $e^{-${nb(k)}t} < ${nb(1 / q)}$.`, `La fonction $\\ln$ est strictement croissante : $-${nb(k)}t < \\ln(${nb(1 / q)})$.`, `On divise par $-${nb(k)}$, qui est négatif : le sens change et $t > \\dfrac{\\ln(${nb(1 / q)})}{-${nb(k)}}$.`, `On calcule : $t > ${nb(arr(Math.log(q) / k, 1))}$ environ ; c'est la durée cherchée, en heures.`],
      retenir: 'On isole l\'exponentielle avant de prendre le logarithme, et diviser par un nombre négatif change le sens.', indice: 'La question devient d\'abord une inéquation ; la conclusion en heures vient en dernier.'
    });
  };
  const remonterC0 = () => {
    let k, t, C0, m; do { k = pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35]); t = rnd(2, 8); C0 = rnd(12, 90); m = arr(C0 * Math.exp(-k * t), 1); } while (m < 2 || !clair(m * Math.exp(k * t), 1));
    return ex('Remonter à la concentration initiale', 'Isoler $C_0$ dans un modèle exponentiel', `Un médicament est éliminé selon $C(t) = C_0\\,e^{-${nb(k)}t}$ ($t$ en heures). Une prise de sang faite $${t}$ h après l'injection donne $${nb(m)}$ mg/L.\n\n**Quelle était la concentration initiale $C_0$, en mg/L ?**${calc(1)}`, arr(m * Math.exp(k * t), 1),
      `Écris l'égalité $C(${t}) = ${nb(m)}$.`, 'Diviser par $e^{-a}$ revient à multiplier par $e^{a}$.',
      `$C_0\\,e^{-${nb(k * t)}} = ${nb(m)}$, donc $C_0 = \\dfrac{${nb(m)}}{e^{-${nb(k * t)}}} = ${nb(m)}\\,e^{${nb(k * t)}} \\approx ${nb(arr(m * Math.exp(k * t), 1))}$ mg/L.\n\n**Contrôle.** $C_0$ est bien plus grand que $${nb(m)}$ : la concentration diminue avec le temps.`);
  };
  const plateauMesure = () => {
    let k, t, S, m; do { k = pick([0.1, 0.15, 0.2, 0.3, 0.4]); t = rnd(2, 8); S = rnd(8, 60); m = arr(S * (1 - Math.exp(-k * t)), 1); } while (!clair(m / (1 - Math.exp(-k * t)), 1) || k * t > 2.2);
    const v = m / (1 - Math.exp(-k * t));
    return ex('Prévoir le plateau d\'une perfusion', 'Déterminer un paramètre d\'un modèle', `Pendant une perfusion à débit constant, la concentration est $C(t) = P\\left(1 - e^{-${nb(k)}t}\\right)$, où $P$ est la valeur du plateau ($t$ en heures). Au bout de $${t}$ h, on mesure $${nb(m)}$ mg/L.\n\n**Quelle valeur du plateau $P$ peut-on prévoir, en mg/L ?**${calc(1)}`, arr(v, 1),
      `Remplace $t$ par $${t}$ : quelle fraction du plateau est atteinte ?`, `$P$ est la mesure divisée par $1 - e^{-${nb(k * t)}}$.`,
      `$1 - e^{-${nb(k * t)}} \\approx ${nb(arr(1 - Math.exp(-k * t), 4))}$ : au bout de $${t}$ h, on a atteint environ $${nb(arr((1 - Math.exp(-k * t)) * 100))}$ % du plateau.\n\n$P = \\dfrac{${nb(m)}}{1 - e^{-${nb(k * t)}}} \\approx ${nb(arr(v, 1))}$ mg/L.\n\nQuand $t$ tend vers $+\\infty$, $e^{-${nb(k)}t}$ tend vers $0$ : la concentration se rapproche de $P$.`);
  };
  const doseEntretien = () => {
    let A, k, t; do { A = pick([100, 200, 250, 300, 400, 500, 600, 800]); k = pick([0.05, 0.08, 0.1, 0.12, 0.15, 0.2]); t = pick([4, 6, 8, 12]); } while (!clair(A * (1 - Math.exp(-k * t)), 0));
    const v = A * (1 - Math.exp(-k * t));
    return ex('Dose d\'entretien', 'Calculer une quantité éliminée', `Une première dose met $${A}$ mg de médicament A dans l'organisme. La quantité présente évolue ensuite selon $Q(t) = ${A}\\,e^{-${nb(k)}t}$ ($t$ en heures). Toutes les $${t}$ heures, on veut revenir exactement à $${A}$ mg.\n\n**Quelle dose faut-il redonner toutes les $${t}$ heures, en mg ?**${calc(0)}`, arr(v),
      'La nouvelle dose doit remplacer ce qui a été éliminé.', `Quantité éliminée : $${A} - Q(${t})$.`,
      `Quantité restante au bout de $${t}$ h : $${A}\\,e^{-${nb(k * t)}} \\approx ${nb(arr(A - v, 1))}$ mg.\n\nQuantité éliminée : $${A} - ${nb(arr(A - v, 1))} = ${nb(A - arr(A - v, 1))}$ mg, soit environ $${nb(arr(v))}$ mg à redonner.\n\nRedonner $${A}$ mg à chaque fois ferait monter la quantité au-dessus de $${A}$ mg.`);
  };
  const troisDoses = () => {
    let A, k, t, v; do { A = pick([10, 20, 30, 40, 50, 80]); k = pick([0.05, 0.1, 0.12, 0.15, 0.2]); t = pick([4, 6, 8, 12]); const q = Math.exp(-k * t); v = A * (q + q * q); } while (!clair(v, 1) || k * t < 0.3 || k * t > 1.8);
    return ex('Juste avant la troisième injection', 'Additionner les effets de plusieurs injections', `Toutes les $${t}$ h, une injection ajoute $${A}$ mg/L à la concentration. Entre deux injections, la concentration est multipliée par $e^{-${nb(k)}t}$ après une durée de $t$ heures. La première injection a lieu à l'instant $0$.\n\n**Quelle est la concentration juste avant la troisième injection, en mg/L ?**${calc(1)}`, arr(v, 1),
      `Juste avant la troisième injection, il s'est écoulé $${2 * t}$ h depuis la première et $${t}$ h depuis la deuxième.`, 'Calcule ce qui reste de chaque injection, puis additionne.',
      `Il reste de la première injection : $${A}\\,e^{-${nb(2 * k * t)}}$ (durée $${2 * t}$ h), et de la deuxième : $${A}\\,e^{-${nb(k * t)}}$ (durée $${t}$ h).\n\nTotal : $${A}\\left(e^{-${nb(2 * k * t)}} + e^{-${nb(k * t)}}\\right) \\approx ${nb(arr(v, 1))}$ mg/L.\n\nLa troisième injection n'est pas encore faite : on ne l'ajoute pas.`);
  };

  // ===================================================================== sante-05 : logarithme, demi-vie, pH
  const resteDemiVies = () => {
    const T0 = pick([2, 3, 4, 5, 6, 8, 12]), n = rnd(1, 4), D = pick([80, 160, 240, 400, 800]);
    return ex('Quantité restante après plusieurs demi-vies', 'Diviser par deux à chaque demi-vie', `La demi-vie d'un médicament A est de $${T0}$ heures. L'organisme en contient $${D}$ mg.\n\n**Combien de milligrammes reste-t-il au bout de $${n * T0}$ heures ?**`, D / 2 ** n,
      `Combien de demi-vies y a-t-il dans $${n * T0}$ heures ?`, 'À chaque demi-vie, la quantité est divisée par $2$.',
      `$\\dfrac{${n * T0}}{${T0}} = ${n}$ : il s'est écoulé $${n}$ demi-vie${s(n)}.\n\nIl reste $\\dfrac{${D}}{${n > 1 ? `2^{${n}}` : 2}}${n > 1 ? ` = \\dfrac{${D}}{${2 ** n}}` : ''} = ${nb(D / 2 ** n)}$ mg, soit $${nb(100 / 2 ** n)}$ % de la quantité de départ.`);
  };
  const trouverDemiVie = () => {
    const T0 = pick([1.5, 2, 2.5, 3, 4, 5, 6, 8]), n = rnd(2, 5), a = pick([1, 1.5, 2, 2.5, 3, 5]);
    return ex('Demi-vie sans calculatrice', 'Compter les demi-vies entre deux dosages', `En $${nb(n * T0)}$ heures, la concentration d'un médicament passe de $${nb(a * 2 ** n)}$ à $${nb(a)}$ mg/L, avec une élimination exponentielle.\n\n**Quelle est la demi-vie, en heures ?**`, T0,
      `Par combien la concentration a-t-elle été divisée ?`, `Écris ce nombre comme une puissance de $2$.`,
      `$\\dfrac{${nb(a * 2 ** n)}}{${nb(a)}} = ${2 ** n} = 2^{${n}}$ : la concentration a été divisée $${n}$ fois par $2$.\n\nIl s'est donc écoulé $${n}$ demi-vies en $${nb(n * T0)}$ h : $T = \\dfrac{${nb(n * T0)}}{${n}} = ${nb(T0)}$ h.`);
  };
  const facteurPH = () => {
    const dec1 = pick([0, 0.2, 0.4, 0.5]), sens = Math.random() < 0.5, [x, y, a, n] = pick([['le suc gastrique', 'le contenu de l\'intestin', rnd(1, 2), rnd(4, 5)], ['une urine', 'une autre urine', 5, 2], ['un vinaigre', 'une eau minérale', rnd(2, 3), 4], ['une solution A', 'une solution B', rnd(1, 7), rnd(2, 5)]]);
    const p1 = arr(a + dec1, 1), p2 = arr(p1 + n, 1);
    return ex('Comparer deux pH', 'Relier un écart de pH à un facteur', `On mesure un pH de $${nb(p1)}$ pour ${x} et de $${nb(p2)}$ pour ${y}. On rappelle que $[\\text{H}^{+}] = 10^{-\\text{pH}}$.\n\n${sens ? '**Par combien $[\\text{H}^{+}]$ est-elle divisée quand on passe du premier au second ?**' : '**Combien de fois $[\\text{H}^{+}]$ est-elle plus grande dans le premier que dans le second ?**'}`, 10 ** n,
      'Le pH le plus petit correspond à la concentration la plus grande.', 'Une unité de pH correspond à un facteur $10$.',
      `$\\dfrac{10^{-${nb(p1)}}}{10^{-${nb(p2)}}} = 10^{${nb(p2)} - ${nb(p1)}} = 10^{${n}} = ${nb(10 ** n)}$.\n\nUn écart de $${n}$ unités de pH correspond à un facteur $${nb(10 ** n)}$, et non à un facteur $${n}$.`, { placeholder: 'Un entier' });
  };
  const lireT = () => {
    const T0 = pick([1, 1.5, 2, 2.5, 3, 4]), C0 = pick([4, 8, 20, 40, 60, 80]), g = repere(12, 1, C0, C0 / 8, 't (h)', 'C (mg/L)'), t1 = T0 < 3 ? pick([0, T0 * 2]) : 0;
    const D = pick([100, 200, 500]) * 1, part = pick([2, 3, 4]);
    return ex('Demi-vie lue sur une courbe', 'Lire une demi-vie et l\'utiliser', `La courbe donne la concentration d'un médicament après une injection de $${D}$ mg.${svg(g.w, g.h, `Courbe décroissante de concentration : C(0) = ${C0}, C(${dec(T0)}) = ${dec(C0 / 2)}, C(${dec(2 * T0)}) = ${dec(C0 / 4)}. Le temps est en heures, la concentration en mg/L.`, g.b + courbe(g, (t) => C0 * 2 ** (-t / T0), 0, 12) + dot(g.X(T0), g.Y(C0 / 2)))}**Au bout de combien d'heures aura-t-on éliminé $${nb(100 - 100 / 2 ** part)}$ % du médicament ?**`, part * T0,
      'Lis d\'abord la demi-vie : au bout de combien de temps la concentration est-elle divisée par $2$ ?', `S'il est éliminé à $${nb(100 - 100 / 2 ** part)}$ %, il en reste $${nb(100 / 2 ** part)}$ %, c'est-à-dire $\\dfrac{1}{${2 ** part}}$.`,
      `La concentration passe de $${C0}$ à $${nb(C0 / 2)}$ mg/L en $${nb(T0)}$ h : la demi-vie est de $${nb(T0)}$ h.\n\nIl reste $${nb(100 / 2 ** part)}$ %, soit $\\dfrac{1}{${2 ** part}} = \\left(\\dfrac{1}{2}\\right)^{${part}}$ : il faut $${part}$ demi-vies.\n\n$${part} \\times ${nb(T0)} = ${nb(part * T0)}$ h.`);
  };
  const jugerDemiVie = (tier) => {
    const T0 = pick([2, 3, 4, 5, 6, 8]), C0 = pick([8, 16, 24, 40, 80]), k = arr(Math.log(2) / T0, 3), n = pick([3, 4]);
    return juger('Demi-vie : juger des affirmations', 'Raisonner avec une demi-vie', `Un médicament a une demi-vie de $${T0}$ heures. Juste après une injection, sa concentration est de $${C0}$ mg/L. Son élimination est exponentielle.`,
      () => [
        C((y) => `Au bout de $${n * T0}$ h, la concentration est de $${y}$ mg/L.`, C0 / 2 ** n, [arr(C0 / (2 * n), 2), 0, C0 / 2 ** (n - 1)], `$${n}$ demi-vies : $\\dfrac{${C0}}{2^{${n}}} = ${nb(C0 / 2 ** n)}$ mg/L.`),
        C((y) => `La constante d'élimination est $k \\approx ${y}$ h$^{-1}$.`, k, [arr(1 / T0, 3), arr(T0 * Math.log(2), 3)], `$k = \\dfrac{\\ln 2}{${T0}} \\approx ${nb(k)}$ h$^{-1}$.`),
        C((y) => `Au bout de $${2 * T0}$ h, on a éliminé $${y}$ % du médicament.`, 75, [100, 50, 25], 'Il reste $\\dfrac{1}{4}$, soit $25$ % : on a éliminé $75$ %.'),
        P('Si la dose injectée est doublée, la demi-vie est doublée.', false, 'La demi-vie $\\dfrac{\\ln 2}{k}$ ne dépend pas de la dose.'),
        P(`Si la dose injectée est doublée, chaque concentration est atteinte $${T0}$ h plus tard.`, true, `Avec le double, il faut une demi-vie de plus, soit $${T0}$ h, pour revenir à la concentration de départ.`),
        P('Un médicament de demi-vie plus courte a une constante d\'élimination plus grande.', true, '$k = \\dfrac{\\ln 2}{T}$ : quand $T$ diminue, $k$ augmente.'),
        P(`Entre $${T0}$ h et $${2 * T0}$ h, la concentration baisse du même nombre de mg/L qu'entre $0$ et $${T0}$ h.`, false, `De $0$ à $${T0}$ h, elle baisse de $${C0 / 2}$ mg/L ; ensuite, de $${C0 / 4}$ mg/L seulement.`)
      ], 'Une demi-vie divise la concentration par $2$, quelle que soit la valeur de départ.', 'Fais un petit tableau : temps $0$, $T$, $2T$, $3T$… et concentrations.', tier === 2 ? 4 : 5);
  };
  const dilutionPH = () => {
    let p, f, v; do { p = pick([1, 1.5, 2, 2.4, 3, 3.5]); f = pick([2, 3, 4, 5, 8, 20, 50, 100]); v = p + Math.log10(f); } while (v > 6 || !clair(v, 1));
    return ex('pH après une dilution', 'Utiliser le logarithme décimal', `Une solution d'acide fort a un pH de $${nb(p)}$. On la dilue $${f}$ fois : $[\\text{H}^{+}]$ est divisée par $${f}$. On rappelle que $\\text{pH} = -\\log\\,[\\text{H}^{+}]$.\n\n**Quel est le nouveau pH ?**${f === 100 ? '' : calc(1)}`, arr(v, 1),
      'Une dilution rend la solution moins acide : le pH augmente-t-il ou diminue-t-il ?', '$\\log\\dfrac{a}{b} = \\log a - \\log b$.',
      `$-\\log\\dfrac{[\\text{H}^{+}]}{${f}} = -\\log\\,[\\text{H}^{+}] + \\log ${f} = ${nb(p)} + \\log ${f} ${eg(v, 1)}$.\n\nLe pH augmente de $\\log ${f} ${eg(Math.log10(f), 2)}$ : on ajoute, on ne multiplie pas.`);
  };
  const dureeAction = () => {
    let T0, A, S, t; do { T0 = pick([2, 2.5, 3, 4, 5, 6, 8]); A = pick([12, 15, 18, 20, 24, 30, 45, 50]); S = pick([2, 3, 4, 5, 8]); t = T0 * Math.log2(A / S); } while (!clair(t, 1) || A / S < 3 || Number.isInteger(Math.log2(A / S)));
    return ex('Durée d\'action à partir de la demi-vie', 'Résoudre une inéquation avec le logarithme', `La demi-vie d'un médicament est de $${nb(T0)}$ h. Sa concentration juste après l'injection est de $${A}$ mg/L. Il est efficace tant qu'elle reste supérieure à $${S}$ mg/L.\n\n**Pendant combien d'heures est-il efficace ?**${calc(1)}`, arr(t, 1),
      `Écris $C(t) = ${A}\\,e^{-kt}$, avec $k = \\dfrac{\\ln 2}{${nb(T0)}}$.`, `Résous $${A}\\,e^{-kt} = ${S}$ : $t = \\dfrac{\\ln(${A}/${S})}{k}$.`,
      `$k = \\dfrac{\\ln 2}{${nb(T0)}} \\approx ${nb(arr(Math.log(2) / T0, 4))}$ h$^{-1}$.\n\n$${A}\\,e^{-kt} > ${S}$ équivaut à $e^{-kt} > \\dfrac{${S}}{${A}}$, puis à $t < \\dfrac{\\ln(${A}/${S})}{k}$.\n\n$t < ${nb(T0)} \\times \\dfrac{\\ln(${nb(A / S)})}{\\ln 2} \\approx ${nb(arr(t, 1))}$ : le médicament est efficace pendant environ $${nb(arr(t, 1))}$ h.\n\n**Contrôle.** $${A}/${S} ${eg(A / S, 2)}$ est entre $2^{${Math.floor(t / T0)}}$ et $2^{${Math.ceil(t / T0)}}$ : la durée est entre $${nb(Math.floor(t / T0) * T0)}$ h et $${nb(Math.ceil(t / T0) * T0)}$ h.`.replace('2^{1}', '2'));
  };
  const chaineSeuil = () => {
    let A, S, k, x; do { A = pick([20, 30, 40, 50, 60, 80]); S = pick([4, 5, 8, 10]); k = pick([0.1, 0.15, 0.2, 0.25, 0.3]); x = Math.log(S / A); } while (!clair(x, 3) || !clair(arr(x, 3) / k, 1) || Math.abs(A / S - arr(A / S, 3)) > 1e-9 || !clair(arr(Math.log(A / S), 3) / k, 1) || S / A > 0.34 || arr(S / A, 3) !== S / A);
    return travail({
      sujet: 'temps pour atteindre un seuil', corriger: Math.random() < 0.5 && '**Au bout de combien d\'heures la concentration atteint-elle le seuil ?**\n\n*Calculatrice utile. Arrondir au dixième.*',
      intro: `La concentration d'un médicament est $C(t) = ${A}\\,e^{-${nb(k)}t}$ ($t$ en heures). On cherche quand elle atteint $${S}$ mg/L.`,
      etapes: [
        { juste: () => S / A, faux: () => arr(A / S, 3), dire: (v, f) => (f ? `on isole l'exponentielle : $e^{-${nb(k)}t} = ${A} \\div ${S} = ${nb(v[0])}$` : `on isole l'exponentielle : $e^{-${nb(k)}t} = ${S} \\div ${A} = ${nb(v[0])}$`), pourquoi: `De $${A}\\,e^{-${nb(k)}t} = ${S}$, on tire $e^{-${nb(k)}t} = \\dfrac{${S}}{${A}}$. L'erreur se voit à la fin : on trouve un temps négatif.` },
        { juste: (v) => arr(Math.log(v[0]), 3), faux: (v) => arr(Math.log10(v[0]), 3), dire: (v, f) => (f ? `on prend le logarithme : $-${nb(k)}t = \\log(${nb(v[0])}) \\approx ${nb(v[1])}$` : `on prend le logarithme : $-${nb(k)}t = \\ln(${nb(v[0])}) \\approx ${nb(v[1])}$`), pourquoi: 'La fonction réciproque de $x \\mapsto e^{x}$ est $\\ln$, et non le logarithme décimal.' },
        { juste: (v) => arr(v[1] / -k, 1), faux: (v) => arr(v[1] * -k, 1), dire: (v, f) => (f ? `on calcule $t \\approx ${nb(v[1])} \\times (-${nb(k)})$, soit $t \\approx ${nb(v[2])}$` : `on calcule $t \\approx ${nb(v[1])} \\div (-${nb(k)})$, soit $t \\approx ${nb(v[2])}$`), pourquoi: `Pour isoler $t$, on **divise** par $-${nb(k)}$.` }
      ],
      indice: 'Vérifie d\'abord l\'opération qui isole l\'exponentielle.', indice2: `Forme attendue : $t = \\dfrac{\\ln(S/C_0)}{-k}$.`,
      controle: `$C(${nb(arr(arr(x, 3) / -k, 1))}) \\approx ${nb(arr(A * Math.exp(-k * arr(arr(x, 3) / -k, 1)), 1))}$ mg/L : on retrouve le seuil, à l'arrondi près.`
    });
  };
  const ordreDemiVie = () => {
    const doubl = Math.random() < 0.5, k = pick(['k', '\\lambda ', 'a']);
    return G._orderQuestion(doubl ? {
      titre: 'Démontrer la formule du temps de doublement', competence: 'Ordonner une démonstration', sujet: `Une population vérifie $N(t) = N_0\\,e^{${k}t}$, avec $${k} > 0$. On note $D$ le temps de doublement et on veut l'exprimer en fonction de $${k}$.`,
      etapes: [`Par définition de $D$, on a $N(D) = 2N_0$.`, `On remplace $N(D)$ par son expression : $N_0\\,e^{${k}D} = 2N_0$.`, `On divise par $N_0$, qui n'est pas nul : $e^{${k}D} = 2$.`, `On prend le logarithme des deux membres : $${k}D = \\ln 2$.`, `On divise par $${k}$, qui n'est pas nul : $D = \\dfrac{\\ln 2}{${k}}$.`],
      retenir: 'La population de départ disparaît du calcul : le temps de doublement ne dépend que du taux.', indice: 'On part de la définition, on finit par la formule.'
    } : {
      titre: 'Démontrer la formule de la demi-vie', competence: 'Ordonner une démonstration', sujet: `Une concentration vérifie $C(t) = C_0\\,e^{-${k}t}$, avec $${k} > 0$. On note $T$ la demi-vie et on veut l'exprimer en fonction de $${k}$.`,
      etapes: [`Par définition de $T$, on a $C(T) = \\dfrac{C_0}{2}$.`, `On remplace $C(T)$ par son expression : $C_0\\,e^{-${k}T} = \\dfrac{C_0}{2}$.`, `On divise par $C_0$, qui n'est pas nul : $e^{-${k}T} = \\dfrac{1}{2}$.`, `On prend le logarithme des deux membres : $-${k}T = \\ln\\dfrac{1}{2}$.`, `On utilise $\\ln\\dfrac{1}{2} = -\\ln 2$, puis on divise par $-${k}$ : $T = \\dfrac{\\ln 2}{${k}}$.`],
      retenir: '$C_0$ disparaît du calcul : la demi-vie ne dépend pas de la dose injectée.', indice: 'On part de la définition, on finit par la formule.'
    });
  };
  const doublerDose = () => {
    let T0, n, f, v, t; do { T0 = pick([2, 3, 4, 5, 6, 8]); f = pick([2, 3, 4, 1.5]); t = pick([4, 5, 6, 8, 10]); v = t + T0 * Math.log2(f); } while (!clair(v, 1));
    return ex('Augmenter la dose pour agir plus longtemps', 'Mesurer l\'effet d\'une dose sur une durée', `Avec une certaine dose, un médicament de demi-vie $${T0}$ h reste efficace pendant $${t}$ h. L'élimination est exponentielle et la concentration est proportionnelle à la dose.\n\n**Pendant combien d'heures reste-t-il efficace si on multiplie la dose par $${nb(f)}$ ?**${Number.isInteger(Math.log2(f)) ? '' : calc(1)}`, arr(v, 1),
      'Au bout de combien de temps la concentration, plus forte au départ, redescend-elle à la valeur de départ habituelle ?', `Ce temps vérifie $e^{-kt} = \\dfrac{1}{${nb(f)}}$, donc $t = \\dfrac{\\ln ${nb(f)}}{k}$, avec $k = \\dfrac{\\ln 2}{${T0}}$.`,
      `Temps gagné : $\\dfrac{\\ln ${nb(f)}}{k} = ${T0} \\times \\dfrac{\\ln ${nb(f)}}{\\ln 2} ${eg(v - t, 1)}$ h.\n\nEnsuite, on retrouve la situation habituelle : $${t}$ h. La durée totale est d'environ $${nb(arr(v, 1))}$ h.\n\nMultiplier la dose par $${nb(f)}$ ne multiplie donc pas la durée par $${nb(f)}$.`);
  };
  const intervallePrises = () => {
    let k, a, b, v; do { k = pick([0.08, 0.1, 0.12, 0.15, 0.2, 0.25]); a = pick([15, 18, 20, 25, 30, 40]); b = pick([2, 4, 5, 6, 8, 10]); v = Math.log(a / b) / k; } while (!clair(v, 1) || v < 4 || v > 24);
    return ex('Intervalle entre deux prises', 'Trouver une durée entre deux concentrations', `À l'équilibre, la concentration d'un médicament doit rester entre $${b}$ et $${a}$ mg/L. Entre deux prises, elle vérifie $C(t) = ${a}\\,e^{-${nb(k)}t}$ ($t$ en heures).\n\n**Quel est l'intervalle maximal entre deux prises, en heures ?**${calc(1)}`, arr(v, 1),
      `La prise suivante doit avoir lieu au plus tard quand la concentration vaut $${b}$ mg/L.`, `Résous $${a}\\,e^{-${nb(k)}t} = ${b}$.`,
      `$e^{-${nb(k)}t} = \\dfrac{${b}}{${a}}$, donc $-${nb(k)}t = \\ln\\dfrac{${b}}{${a}}$ et $t = \\dfrac{\\ln(${a}/${b})}{${nb(k)}} \\approx ${nb(arr(v, 1))}$ h.\n\nEn pratique, on choisit un intervalle commode plus court, par exemple $${[24, 12, 8, 6, 4].find((x) => x <= v)}$ h.`);
  };
  const tempsGeneration = () => {
    let g, h, N, n; do { g = pick([20, 30, 40, 60, 90]); n = rnd(3, 9); N = pick([200, 500, 1000, 1500]); h = g * n / 60; } while (h % 0.5 || h > 10);
    return ex('Temps de génération d\'une bactérie', 'Retrouver un temps de doublement par le logarithme', `En $${nb(h)}$ h, une population de bactéries passe de $${nb(N)}$ à $${nb(N * 2 ** n)}$ individus, avec une croissance exponentielle.\n\n**Quel est le temps de génération (durée de doublement), en minutes ?**\n\n*Calculatrice utile.*`, g,
      'Par combien la population a-t-elle été multipliée ?', 'Le nombre $n$ de doublements vérifie $2^{n} = \\dfrac{N}{N_0}$, donc $n = \\dfrac{\\ln(N/N_0)}{\\ln 2}$.',
      `$\\dfrac{${nb(N * 2 ** n)}}{${nb(N)}} = ${2 ** n}$, donc $n = \\dfrac{\\ln ${2 ** n}}{\\ln 2} = ${n}$ doublements.\n\n$${nb(h)}$ h $= ${nb(h * 60)}$ min, et $\\dfrac{${nb(h * 60)}}{${n}} = ${g}$ min.`);
  };

  // ===================================================================== sante-06 : dérivées, vitesses, pics
  const lireTangente = (tier) => {
    const [x0, y0, m, a] = tier === 1 ? pick([[4, 4, 1, 0.12], [3, 4, 1, 0.1], [5, 5, 0.5, 0.08], [4, 3, 0.5, 0.06], [2, 3, 1, 0.08], [6, 4, 0.5, 0.05], [5, 3, 0.5, 0.07]]) : pick([[4, 5, -1, 0.1], [5, 4, -0.5, 0.06], [3, 6, -1, 0.09], [6, 3, -0.5, 0.08], [2, 6, -0.5, 0.05], [4, 4, -0.5, 0.07], [5, 5, -1, 0.05]]);
    const u = pick([1, 5, 10]), g = repere(10, 1, 8 * u, u, 't (h)', 'C (mg/L)'), sg = m > 0 ? -1 : 1, f = (x) => u * (y0 + m * (x - x0) + sg * a * (x - x0) ** 2), tg = (x) => u * (y0 + m * (x - x0));
    const ok = (h) => { let i = x0, j = x0; while (i > 0.05 && h(i - 0.05) >= 0 && h(i - 0.05) <= 8 * u) i -= 0.05; while (j < 9.95 && h(j + 0.05) >= 0 && h(j + 0.05) <= 8 * u) j += 0.05; return [i, j]; };
    const [a1, b1] = ok(f), [a2, b2] = ok(tg), d = m > 0 ? 2 : -2, x1 = x0 + (tg(x0 + 2) >= 0 && tg(x0 + 2) <= 8 * u && x0 + 2 <= 10 ? 2 : -2);
    return ex('Vitesse lue sur une tangente', 'Lire un nombre dérivé sur une figure', `La courbe bleue donne la concentration $C$ d'un médicament. La droite rouge est la tangente à la courbe au point d'abscisse $${x0}$.${svg(g.w, g.h, `Courbe de concentration et sa tangente. La tangente passe par les points (${x0} ; ${dec(tg(x0))}) et (${x1} ; ${dec(tg(x1))}). Le temps est en heures, la concentration en mg/L.`, g.b + courbe(g, f, a1, b1) + L(g.X(a2), g.Y(tg(a2)), g.X(b2), g.Y(tg(b2)), { c: ROUGE, w: 2 }) + dot(g.X(x0), g.Y(tg(x0)), ROUGE))}**Quelle est la vitesse de variation de la concentration à l'instant $t = ${x0}$, en mg/L par heure ?**\n\n*Écrire un nombre négatif si la concentration diminue.*`, m * u,
      'La vitesse de variation à un instant est le nombre dérivé, donc la pente de la tangente.', 'Choisis deux points de la droite rouge situés sur des nœuds du quadrillage, puis divise la différence des ordonnées par celle des abscisses.',
      `La tangente passe par $(${x0} ; ${nb(tg(x0))})$ et $(${x1} ; ${nb(tg(x1))})$.\n\n$C'(${x0}) = \\dfrac{${nb(tg(Math.max(x0, x1)))} - ${nb(tg(Math.min(x0, x1)))}}{${Math.max(x0, x1)} - ${Math.min(x0, x1)}} = ${nb(m * u)}$ mg/L par heure.\n\nLa concentration ${d > 0 ? 'augmente' : 'diminue'} à cet instant : le signe est cohérent avec la courbe.`);
  };
  const vitesseK = () => {
    const k = pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), c = pick([4, 6, 8, 10, 12, 20, 30, 40]), t = rnd(2, 6);
    return ex('Vitesse d\'élimination à partir de la concentration', 'Utiliser une vitesse proportionnelle', `La concentration $C$ d'un médicament vérifie $C'(t) = -${nb(k)}\\,C(t)$ ($t$ en heures, $C$ en mg/L). À l'instant $t = ${t}$, on mesure $C(${t}) = ${c}$ mg/L.\n\n**Quelle est la valeur de $C'(${t})$, en mg/L par heure ?**`, -k * c,
      'Remplace $C(t)$ par la mesure dans l\'égalité donnée.', 'La vitesse est proportionnelle à la concentration du moment ; elle est négative quand la concentration baisse.',
      `$C'(${t}) = -${nb(k)} \\times C(${t}) = -${nb(k)} \\times ${c} = ${nb(-k * c)}$ mg/L par heure.\n\nÀ cet instant, la concentration baisse au rythme de $${nb(k * c)}$ mg/L par heure. Ce rythme ralentira ensuite, puisque $C$ diminue.`);
  };
  const affine = (tier) => {
    const [q, u, uT, N, d, h] = pick([['Le nombre de cas cumulés d\'une épidémie', 'cas', 'jours', 100 * rnd(3, 30), 10 * rnd(1, 9), pick([0.5, 2, 3])], ['La masse d\'un nourrisson', 'g', 'jours', 100 * rnd(30, 45), 5 * rnd(4, 7), pick([2, 3, 4])], ['La concentration d\'un médicament', 'mg/L', 'heures', rnd(12, 40), -pick([1.5, 2, 2.5, 3, 4]), pick([0.1, 0.2, 0.5])], ['La température d\'un patient', '°C', 'heures', arr(38 + rnd(0, 20) / 10, 1), -pick([0.2, 0.3, 0.4]), pick([0.5, 0.25, 2])]]);
    const t = rnd(3, 12), inv = tier === 2, v = arr(N + d * h, 4), unit = u === 'cas' ? '' : ` en ${u},`;
    if (!inv) return ex('Prévoir une valeur proche', 'Utiliser l\'approximation affine', `${q}${unit ? ',' : ''}${unit} est modélisé${/^La/.test(q) ? 'e' : ''} par une fonction $f$ du temps, en ${uT}. On sait que $f(${t}) = ${nb(N)}$ et $f'(${t}) = ${nb(d)}$.\n\n**Quelle valeur approchée de $f(${nb(t + h)})$ obtient-on avec la tangente ?**`, v,
      `$f'(${t})$ est le rythme de variation à l'instant $${t}$.`, `Pour $h$ petit, $f(${t} + h) \\approx f(${t}) + h\\,f'(${t})$.`,
      `Ici $h = ${nb(t + h)} - ${t} = ${nb(h)}$.\n\n$f(${nb(t + h)}) \\approx ${nb(N)} + ${nb(h)} \\times ${d < 0 ? `(${nb(d)})` : nb(d)} = ${nb(v)}$.\n\nC'est l'ordonnée du point de la tangente d'abscisse $${nb(t + h)}$ : l'approximation n'est bonne que pour $h$ petit.`);
    return ex('Estimer une vitesse avec deux mesures', 'Approcher un nombre dérivé', `${q}${unit ? ',' : ''}${unit} est modélisé${/^La/.test(q) ? 'e' : ''} par une fonction $f$ du temps, en ${uT}. On mesure $f(${t}) = ${nb(N)}$ et $f(${nb(t + h)}) = ${nb(v)}$.\n\n**Quelle valeur approchée de $f'(${t})$ ces deux mesures donnent-elles ?**\n\n*Écrire un nombre négatif si la quantité diminue.*`, d,
      'Un nombre dérivé s\'approche par un taux de variation sur un petit intervalle.', '$f\'(a) \\approx \\dfrac{f(a + h) - f(a)}{h}$.',
      `$h = ${nb(t + h)} - ${t} = ${nb(h)}$.\n\n$f'(${t}) \\approx \\dfrac{${nb(v)} - ${nb(N)}}{${nb(h)}} = \\dfrac{${nb(arr(d * h, 4))}}{${nb(h)}} = ${nb(d)}$ ${u} par ${uT.replace(/s$/, '')}.\n\nPlus les deux mesures sont proches, meilleure est l'approximation, tant que la précision des mesures le permet.`);
  };
  const jugerParabole = (tier) => {
    let a, b, t1; do { a = pick([0.5, 1, 1.5, 2, 3]); b = pick([4, 6, 8, 10, 12]); t1 = rnd(1, b - 1); } while (2 * t1 === b);
    const f = (t) => G.roundNum(a * t * (b - t), 6), ab = a * b, A = a === 1 ? '' : nb(a);
    return juger('Concentration après une prise : juger la courbe', 'Étudier un modèle par sa dérivée', `Après une prise orale, on modélise la concentration d'un médicament, en mg/L, par $C(t) = ${nb(ab)}t - ${A}t^{2}$, pour $t$ entre $0$ et $${b}$ heures.`,
      () => [
        Ct((y) => `Pour tout $t$ de $[0 ; ${b}]$, $C'(t) = ${y}$.`, `${nb(ab)} - ${nb(2 * a)}t`, [`${nb(ab)} - ${A}t`, `${nb(ab)}t - ${nb(2 * a)}t`], `La dérivée de $${nb(ab)}t$ est $${nb(ab)}$ et celle de $${A}t^{2}$ est $${nb(2 * a)}t$.`),
        C((y) => `La concentration est maximale au bout de $${y}$ h.`, b / 2, [b, b / 4, ab], `$C'(t) = 0$ pour $t = \\dfrac{${nb(ab)}}{${nb(2 * a)}} = ${nb(b / 2)}$, et $C'$ passe de positive à négative.`),
        C((y) => `La concentration maximale est de $${y}$ mg/L.`, f(b / 2), [ab, f(b / 2) * 2, f(1)], `$C(${nb(b / 2)}) = ${nb(ab)} \\times ${nb(b / 2)} - ${a === 1 ? '' : `${nb(a)} \\times `}${nb(b / 2)}^{2} = ${nb(f(b / 2))}$.`),
        C((y) => `Juste après la prise, la concentration augmente au rythme de $${y}$ mg/L par heure.`, ab, [f(1), 2 * a, 0], `$C'(0) = ${nb(ab)}$.`),
        P(`À l'instant $t = ${t1}$, la concentration est en train d'augmenter.`, 2 * t1 < b, `$C'(${t1}) = ${nb(ab)} - ${nb(2 * a * t1)} = ${nb(ab - 2 * a * t1)}$ : elle ${2 * t1 < b ? 'augmente' : 'diminue'}.`),
        P(`La concentration est nulle à l'instant $t = ${b}$.`, true, `$C(${b}) = ${nb(ab)} \\times ${b} - ${a === 1 ? '' : `${nb(a)} \\times `}${b}^{2} = 0$.`),
        P(`Au moment du pic, la vitesse de variation est maximale.`, false, 'Au pic, la vitesse de variation est nulle : la tangente est horizontale.')
      ], 'Calcule d\'abord $C\'(t)$ et étudie son signe.', 'Pic : là où $C\'$ s\'annule en passant de positive à négative.', tier === 2 ? 4 : 5);
  };
  const picExp = () => {
    let A, k, v; do { A = pick([4, 5, 6, 8, 10, 12, 15, 20, 30]); k = pick([0.2, 0.25, 0.4, 0.5, 1, 2]); v = A / k / Math.E; } while (!clair(v, 1));
    return ex('Concentration maximale après une prise', 'Calculer la valeur d\'un maximum', `Après une prise orale, la concentration d'un médicament est $C(t) = ${A}t\\,e^{${k === 1 ? '-t' : `-${nb(k)}t`}}$, en mg/L ($t$ en heures, $t \\geq 0$).\n\n**Quelle est la concentration maximale, en mg/L ?**${calc(1)}`, arr(v, 1),
      'Cherche d\'abord l\'instant où la dérivée s\'annule.', `$C'(t) = ${A}\\left(1 - ${k === 1 ? '' : nb(k)}t\\right)e^{${k === 1 ? '-t' : `-${nb(k)}t`}}$. Ensuite, remplace $t$ dans $C(t)$, et non dans $C'(t)$.`,
      `Produit $u = ${A}t$, $v = e^{${k === 1 ? '-t' : `-${nb(k)}t`}}$ : $C'(t) = ${A}\\left(1 - ${k === 1 ? '' : nb(k)}t\\right)e^{${k === 1 ? '-t' : `-${nb(k)}t`}}$, du signe de $1 - ${k === 1 ? '' : nb(k)}t$.\n\n$C$ augmente jusqu'à $t = \\dfrac{1}{${nb(k)}} = ${nb(1 / k)}$ h, puis diminue.\n\nMaximum : $C(${nb(1 / k)}) = ${A} \\times ${nb(1 / k)} \\times e^{-1} \\approx ${nb(arr(v, 1))}$ mg/L.`);
  };
  const chaineProduit = () => {
    let A, k, t, e; do { A = pick([4, 5, 10, 20, 30]); k = pick([0.1, 0.2, 0.3, 0.5]); t = rnd(1, 6); e = arr(Math.exp(-k * t), 3); } while (!clair(Math.exp(-k * t), 3) || Math.abs(k * (t - 1) - 1) < 1e-6 || Math.abs(k * t - 1) < 1e-6);
    return travail({
      sujet: 'vitesse à un instant donné', corriger: Math.random() < 0.5 && `**Quelle est la bonne valeur de $C'(${t})$ ?**\n\n*Garder l'exponentielle arrondie au millième, comme dans le calcul.*`,
      intro: `La concentration d'un médicament est $C(t) = u(t)\\,v(t)$, avec $u(t) = ${A}t$ et $v(t) = e^{-${nb(k)}t}$. On calcule $C'(${t})$.`,
      etapes: [
        { juste: () => A * t, dire: (w) => `$u(${t}) = ${A} \\times ${t} = ${nb(w[0])}$` },
        { juste: () => A, dire: () => `$u'(${t}) = ${A}$` },
        { juste: () => e, dire: (w) => `$v(${t}) \\approx ${nb(w[2])}$` },
        { juste: (w) => arr(-k * w[2], 5), faux: (w) => w[2], dire: (w, f) => (f ? `$v'(${t}) = v(${t}) \\approx ${nb(w[3])}$` : `$v'(${t}) = -${nb(k)} \\times ${nb(w[2])} = ${nb(w[3])}$`), pourquoi: `La dérivée de $e^{-${nb(k)}t}$ est $-${nb(k)}\\,e^{-${nb(k)}t}$ : on a oublié le facteur $-${nb(k)}$.` },
        { juste: (w) => arr(w[1] * w[2] + w[0] * w[3], 4), faux: (w) => arr(w[1] * w[3], 4), dire: (w, f) => (f ? `$C'(${t}) = u'v' = ${nb(w[1])} \\times ${w[3] < 0 ? `(${nb(w[3])})` : nb(w[3])} \\approx ${nb(w[4])}$` : `$C'(${t}) = u'v + uv' = ${nb(w[1])} \\times ${nb(w[2])} + ${nb(w[0])} \\times ${w[3] < 0 ? `(${nb(w[3])})` : nb(w[3])} \\approx ${nb(w[4])}$`), pourquoi: 'La dérivée d\'un produit n\'est pas le produit des dérivées : $(uv)\' = u\'v + uv\'$.' }
      ],
      indice: 'Contrôle chaque dérivée séparément, puis la formule finale.', indice2: '$(e^{-kt})\' = -k\\,e^{-kt}$ et $(uv)\' = u\'v + uv\'$.',
      controle: `Le pic a lieu à $t = \\dfrac{1}{${nb(k)}} ${eg(1 / k, 1)}$ h : à $t = ${t}$ h, la vitesse doit être ${k * t < 1 ? 'positive' : 'négative'}.`
    });
  };
  const inflexionCas = (tier) => {
    const a = pick([4, 5, 6, 8, 9, 10, 12, 15]), jour = tier === 3;
    return ex(jour ? 'Moment où une épidémie ralentit' : 'Rythme maximal d\'une épidémie', 'Exploiter la dérivée seconde', `Le nombre cumulé de cas d'une épidémie est modélisé par $N(t) = -t^{3} + ${3 * a}t^{2}$, pour $t$ entre $0$ et $${2 * a}$ jours. Le rythme de l'épidémie est $N'(t)$, en cas par jour.\n\n${jour ? '**Au bout de combien de jours le rythme est-il maximal ?**' : '**Quel est le rythme maximal, en cas par jour ?**'}`, jour ? a : 3 * a * a,
      'Le rythme est la fonction $N\'$ : c\'est elle qu\'il faut maximiser.', `La dérivée de $N'$ est $N''(t) = -6t + ${6 * a}$. Étudie son signe.`,
      `$N'(t) = -3t^{2} + ${6 * a}t$ et $N''(t) = -6t + ${6 * a}$.\n\n$N''(t) > 0$ avant $t = ${a}$ et $N''(t) < 0$ après : $N'$ augmente puis diminue, elle est maximale pour $t = ${a}$.\n\n${jour ? `Le rythme est donc maximal au bout de $${a}$ jours. C'est l'abscisse du point d'inflexion de la courbe de $N$ : les cas continuent d'augmenter, mais de moins en moins vite.` : `$N'(${a}) = -3 \\times ${a}^{2} + ${6 * a} \\times ${a} = ${nb(3 * a * a)}$ cas par jour. Il ne faut pas calculer $N(${a})$, qui est le nombre total de cas à cet instant.`}`);
  };
  const ordrePic = () => {
    const A = pick([6, 8, 10, 12, 20]), k = pick([0.2, 0.25, 0.4, 0.5]);
    return G._orderQuestion({
      titre: 'Établir le pic d\'une concentration', competence: 'Ordonner une étude de fonction', sujet: `La concentration d'un médicament est $C(t) = ${A}t\\,e^{-${nb(k)}t}$ pour $t \\geq 0$. On veut montrer qu'elle passe par un maximum et le calculer.`,
      etapes: [`$C$ est un produit : $C = uv$, avec $u(t) = ${A}t$ et $v(t) = e^{-${nb(k)}t}$, dérivables.`, `On applique $(uv)' = u'v + uv'$ : $C'(t) = ${A}\\,e^{-${nb(k)}t} + ${A}t \\times (-${nb(k)})\\,e^{-${nb(k)}t}$.`, `On factorise : $C'(t) = ${A}\\left(1 - ${nb(k)}t\\right)e^{-${nb(k)}t}$, du signe de $1 - ${nb(k)}t$ car une exponentielle est positive.`, `Ce facteur est positif avant $t = ${nb(1 / k)}$ et négatif après : $C$ augmente puis diminue.`, `Le maximum est donc $C(${nb(1 / k)}) = ${nb(A / k)}\\,e^{-1}$, soit environ $${nb(arr(A / k / Math.E, 1))}$ mg/L.`],
      retenir: 'Dériver, factoriser, étudier le signe, puis calculer la valeur du maximum.', indice: 'On ne peut pas parler de signe avant d\'avoir factorisé.'
    });
  };
  const retrouverPic = () => {
    let t, m, v, A, sens = Math.random() < 0.5; do { t = pick([0.5, 1.5, 2, 2.5, 4, 5]); m = pick([3, 4, 5, 6, 8, 9, 10, 12, 15]); v = m * Math.E / t; } while (!clair(v, 1));
    A = arr(v, 1);
    return ex('Retrouver un modèle à partir du pic', 'Déterminer les paramètres d\'un modèle', `La concentration d'un médicament est modélisée par $C(t) = A\\,t\\,e^{-kt}$ ($t$ en heures, $C$ en mg/L). On observe un pic de $${m}$ mg/L au bout de $${nb(t)}$ h.\n\n${sens ? '**Quelle est la valeur de $A$ ?**' : '**Quelle est la vitesse de montée initiale $C\'(0)$, en mg/L par heure ?**'}${calc(1)}`, A,
      'L\'instant du pic donne $k$ ; la hauteur du pic donne ensuite $A$.', '$C\'(t) = A(1 - kt)\\,e^{-kt}$ s\'annule pour $t = \\dfrac{1}{k}$. La valeur du pic est donc $\\dfrac{A}{k}\\,e^{-1}$.',
      `Le pic a lieu à $t = \\dfrac{1}{k}$, donc $k = \\dfrac{1}{${nb(t)}} ${eg(1 / t, 2)}$.\n\nHauteur du pic : $A \\times ${nb(t)} \\times e^{-1} = ${m}$, donc $A = \\dfrac{${m}\\,e}{${nb(t)}} \\approx ${nb(A)}$.${sens ? '' : `\n\n$C'(0) = A(1 - 0)\\,e^{0} = A$ : la vitesse initiale est $A \\approx ${nb(A)}$ mg/L par heure.`}`);
  };
  const doseOptimale = () => {
    const a = pick([6, 9, 12, 15, 18, 30, 60, 90]), c = pick([0.2, 0.4, 0.5, 2]);
    return ex('Dose d\'effet maximal', 'Optimiser une fonction du troisième degré', `Dans un modèle, l'effet d'une dose $x$ de médicament A (en mg, entre $0$ et $${a}$) est $E(x) = ${nb(c)}\\,x^{2}(${a} - x)$.\n\n**Quelle dose donne l'effet maximal, en mg ?**`, 2 * a / 3,
      'Développe $E(x)$, puis dérive.', `$E'(x)$ a pour facteur $x(${2 * a} - 3x)$. Étudie son signe entre $0$ et $${a}$.`,
      `$E(x) = ${nb(c)}\\left(${a}x^{2} - x^{3}\\right)$, donc $E'(x) = ${nb(c)}\\left(${2 * a}x - 3x^{2}\\right) = ${nb(c)}\\,x\\left(${2 * a} - 3x\\right)$.\n\nSur $]0 ; ${a}[$, $E'(x)$ est positif si $x < ${2 * a / 3}$ et négatif si $x > ${2 * a / 3}$.\n\nL'effet est maximal pour $x = ${2 * a / 3}$ mg. **Contrôle.** $E(0) = E(${a}) = 0$ : le maximum est bien à l'intérieur de l'intervalle, mais pas au milieu.`);
  };

  // ===================================================================== sante-07 : suites, doses répétées
  const ecrireSuite = () => {
    const p = pick([10, 15, 20, 25, 30, 40, 60]), b = pick([5, 10, 20, 50, 75, 100, 200]), [avant, u, apres] = pick([['Chaque jour, l\'organisme élimine $P$ % du médicament A présent, puis le patient en prend une dose de $B$ mg.', 'la quantité de médicament, en mg, juste après la prise du jour $n$', ''], ['Chaque semaine, $P$ % des patients d\'un programme le quittent et $B$ nouveaux patients le rejoignent.', 'le nombre de patients la semaine $n$', ''], ['Chaque nuit, une culture perd $P$ % de ses cellules, puis on en ajoute $B$ milliers.', 'le nombre de cellules, en milliers, le matin du jour $n$', '']]);
    return ex('Écrire une relation de récurrence', 'Traduire une situation par une suite', `${avant.replace('$P$', `$${p}$`).replace('$B$', `$${b}$`)}\n\nOn note $u_n$ ${u}. On a $u_{n+1} = a\\,u_n + b$.${apres}\n\n**Donne le couple $(a ; b)$.**`, `(${txt(1 - p / 100)} ; ${b})`,
      `Après une perte de $${p}$ %, quelle part reste-t-il ?`, 'Perdre $p$ %, c\'est multiplier par $1 - \\dfrac{p}{100}$. L\'apport constant s\'ajoute ensuite.',
      `Il reste $${100 - p}$ % : on multiplie par $${nb(1 - p / 100)}$. Puis on ajoute $${b}$.\n\n$u_{n+1} = ${nb(1 - p / 100)}\\,u_n + ${b}$, donc $(a ; b) = (${nb(1 - p / 100)} ; ${b})$.\n\nPrendre $a = ${nb(p / 100)}$ reviendrait à garder la part éliminée.`, { placeholder: '(a ; b)' });
  };
  const paliers = () => {
    const d = pick([2, 3, 4, 5, 7]), A = pick([40, 50, 60, 80]), c = pick([2.5, 5]), n = rnd(3, 7);
    const j = d * n + rnd(1, d);
    return ex('Dose à un jour donné d\'un protocole', 'Compter les paliers d\'un protocole', `Pour arrêter progressivement un traitement, un patient prend $${A}$ mg par jour pendant $${d}$ jours, puis la dose est réduite de $${nb(c)}$ mg tous les $${d}$ jours.\n\n**Quelle dose prend-il le $${j}$e jour, en mg ?**`, A - c * n,
      `Les jours $1$ à $${d}$ forment le premier palier. Dans quel palier se trouve le jour $${j}$ ?`, `La dose du $n$-ième palier est $${A} - ${nb(c)}(n - 1)$ : au premier palier, on n'a encore rien retiré.`,
      `Le palier $${n}$ se termine le jour $${d * n}$ et le palier $${n + 1}$ le jour $${d * (n + 1)}$ : le jour $${j}$ est dans le palier $${n + 1}$.\n\nIl y a eu $${n}$ réductions : $${A} - ${n} \\times ${nb(c)} = ${nb(A - c * n)}$ mg.`);
  };
  const compterTermes = (tier) => {
    if (tier === 1) {
      const a = rnd(3, 15), n = rnd(6, Math.min(25, 32 - a)), [q, f] = pick([['Un patient prend un comprimé par jour', 'Combien de comprimés prend-il ?'], ['On relève la température d\'un patient une fois par jour', 'Combien de relevés fait-on ?'], ['Une infirmière passe une fois par jour', 'Combien de passages fait-elle ?']]);
      return ex('Compter des jours sans se tromper', 'Compter les termes d\'une liste', `${q}, du $${a}$ au $${a + n - 1}$ mars **inclus**.\n\n**${f}**`, n, 'Teste ta méthode sur un petit cas : du $3$ au $5$ inclus, il y a $3$ jours.', 'De $a$ à $b$ inclus, il y a $b - a + 1$ entiers.', `$${a + n - 1} - ${a} + 1 = ${n}$.\n\nLa simple différence $${a + n - 1} - ${a} = ${n - 1}$ oublie le premier jour.`, { placeholder: 'Un entier' });
    }
    const h = pick([4, 6, 8, 12]), j = rnd(3, 10), h0 = pick([6, 8]);
    return ex('Compter les prises d\'un traitement', 'Compter les termes d\'une suite arithmétique', `Un patient prend une gélule toutes les $${h}$ heures. La première prise a lieu lundi à $${h0}$ h. La dernière a lieu exactement $${j * 24}$ heures plus tard.\n\n**Combien de gélules a-t-il prises en tout ?**`, j * 24 / h + 1,
      `Les heures des prises, comptées depuis la première, sont $0$, $${h}$, $${2 * h}$, …, $${j * 24}$.`, 'Le nombre de termes est le nombre d\'intervalles plus un.',
      `Il y a $\\dfrac{${j * 24}}{${h}} = ${j * 24 / h}$ intervalles entre les prises.\n\nIl y a donc $${j * 24 / h} + 1 = ${j * 24 / h + 1}$ prises : la première ne suit aucun intervalle.`, { placeholder: 'Un entier' });
  };
  const doseTotale = () => {
    let A, c, n; do { A = pick([30, 40, 50, 60, 80, 100]); c = pick([2.5, 5, 10]); n = rnd(5, 12); } while (A - c * (n - 1) <= 0);
    const fin = A - c * (n - 1), S = n * (A + fin) / 2;
    return ex('Dose totale d\'un protocole décroissant', 'Calculer une somme de termes', `Un patient prend $${A}$ mg de médicament A la première semaine, puis sa dose hebdomadaire diminue de $${nb(c)}$ mg chaque semaine. Le traitement dure $${n}$ semaines.\n\n**Quelle quantité totale prend-il, en mg ?**`, S,
      'Combien prend-il la dernière semaine ?', 'Somme d\'une suite arithmétique : nombre de termes $\\times \\dfrac{\\text{premier} + \\text{dernier}}{2}$.',
      `Dernière semaine : $${A} - ${n - 1} \\times ${nb(c)} = ${nb(fin)}$ mg (il y a $${n - 1}$ diminutions, pas $${n}$).\n\nTotal : $${n} \\times \\dfrac{${A} + ${nb(fin)}}{2} = ${nb(S)}$ mg.`);
  };
  const lirePlateau = () => {
    const a = pick([0.5, 0.6, 0.7, 0.4]), l = pick([10, 20, 40, 50, 100]) * 10, g = repere(10, 1, l * 1.2, l / 10, 'n', 'quantité (mg)'); let b = g.b + L(g.X(0), g.Y(l), g.X(10), g.Y(l), { c: ROUGE, d: '6 4' }); const v = [];
    for (let n = 0; n <= 10; n++) { const u = l * (1 - a ** n); v.push(u); b += dot(g.X(n), g.Y(u)); }
    return ex('Plateau lu sur un graphique', 'Relier plateau, dose et part éliminée', `Entre deux prises, l'organisme élimine $${nb((1 - a) * 100)}$ % du médicament A présent. À chaque prise, le patient reçoit toujours la même dose. Les points donnent la quantité présente juste après la $n$-ième prise ($0$ avant la première) ; ils se rapprochent de la droite en pointillés.${svg(g.w, g.h, `Nuage de points d'une suite croissante partant de 0, qui se rapproche de la droite horizontale d'ordonnée ${l}. ${[1, 2, 3].map((n) => `Terme ${n} : environ ${arr(v[n])}`).join(' ; ')}. Quantités en mg.`, b)}**Quelle est la dose de chaque prise, en mg ?**`, l * (1 - a),
      'Lis d\'abord la valeur du plateau.', 'Au plateau, ce qui est apporté compense exactement ce qui est éliminé.',
      `Le plateau vaut $${nb(l)}$ mg.\n\nÀ ce niveau, l'organisme élimine $${nb((1 - a) * 100)}$ % de $${nb(l)}$ mg, soit $${nb(1 - a)} \\times ${nb(l)} = ${nb(l * (1 - a))}$ mg entre deux prises. La dose est donc de $${nb(l * (1 - a))}$ mg.\n\n**Contrôle.** Le premier point après le départ est à $${nb(l * (1 - a))}$ mg.`);
  };
  const jugerDoses = (tier) => {
    let a, D; do { a = pick([0.2, 0.4, 0.5, 0.6, 0.75, 0.8]); D = pick([50, 100, 200, 300]); } while (arr(D / (1 - a), 2) % 1);
    const l = arr(D / (1 - a), 4), u = [D, a * D + D, a * (a * D + D) + D].map((x) => arr(x, 4));
    return juger('Doses répétées : juger des affirmations', 'Étudier une suite de doses répétées', `Un patient prend $${D}$ mg de médicament A chaque matin. En $24$ heures, l'organisme en élimine $${nb((1 - a) * 100)}$ %. On note $u_n$ la quantité présente, en mg, juste après la $n$-ième prise : $u_1 = ${D}$.`,
      () => [
        C((y) => `$u_2 = ${y}$`, u[1], [2 * D, arr((1 - a) * D + D, 2), a * D], `Il reste $${nb(a)} \\times ${D} = ${nb(a * D)}$ mg, puis on ajoute $${D}$ mg.`),
        C((y) => `$u_3 = ${y}$`, u[2], [3 * D, arr(a * u[1], 2), arr(u[1] + a * D, 2)], `$u_3 = ${nb(a)} \\times ${nb(u[1])} + ${D} = ${nb(u[2])}$.`),
        Ct((y) => `Pour tout $n \\geq 1$, $u_{n+1} = ${y}$.`, `${nb(a)}\\,u_n + ${D}`, [`${nb(1 - a)}\\,u_n + ${D}`, `${nb(a)}(u_n + ${D})`], `On garde $${nb(a * 100)}$ % de la quantité, puis on ajoute la dose.`),
        C((y) => `À long terme, la quantité juste après une prise se rapproche de $${y}$ mg.`, l, [arr(D / a, 1), 3 * D, arr(l - D, 2)], `Le plateau vérifie $\\ell = ${nb(a)}\\ell + ${D}$, donc $\\ell = \\dfrac{${D}}{${nb(1 - a)}} = ${nb(l)}$.`),
        P('Si on double la dose, le plateau double.', true, `Le plateau est $\\dfrac{D}{${nb(1 - a)}}$ : il est proportionnel à la dose $D$.`),
        P('Si on double la dose, le plateau est approché deux fois plus vite.', false, `La rapidité dépend seulement du facteur $${nb(a)}$, pas de la dose.`),
        P('La suite $(u_n)$ est arithmétique.', false, 'La quantité ajoutée est constante, mais la quantité éliminée change : la différence entre deux termes n\'est pas constante.')
      ], 'Chaque jour : d\'abord l\'élimination, ensuite la prise.', `Il reste $${nb(a * 100)}$ % : le facteur est $${nb(a)}$.`, tier === 2 ? 4 : 5);
  };
  const seuilArith = () => {
    let a, b, S; do { a = pick([5, 10, 12, 15, 20, 25]); b = pick([2, 3, 4, 5, 7]); S = pick([40, 50, 60, 75, 90, 100]); } while ((S - a) % b === 0 || S < a + 4 * b);
    const n = Math.ceil((S - a) / b), [q, u] = pick([['Un patient en rééducation marche', 'minutes'], ['Un kinésithérapeute fait travailler un genou pendant', 'minutes'], ['Un patient fait des exercices pendant', 'minutes']]);
    return ex('Séance où un objectif est dépassé', 'Résoudre une inéquation avec une suite arithmétique', `${q} $${a}$ ${u} à la séance $1$, puis $${b}$ ${u} de plus à chaque séance.\n\n**À quelle séance dépasse-t-il pour la première fois $${S}$ ${u} ?**`, n + 1,
      'Exprime la durée de la séance $n$ : combien d\'augmentations y a-t-il eu ?', `Séance $n$ : $${a} + ${b}(n - 1)$. Résous $${a} + ${b}(n - 1) > ${S}$.`,
      `$${a} + ${b}(n - 1) > ${S}$ équivaut à $n - 1 > \\dfrac{${S - a}}{${b}}$, soit $n - 1 > ${nb(arr((S - a) / b, 2))}$ environ.\n\nLe plus petit entier possible est $n - 1 = ${n}$, donc $n = ${n + 1}$.\n\n**Contrôle.** Séance $${n}$ : $${a + b * (n - 1)}$ ${u} ; séance $${n + 1}$ : $${a + b * n}$ ${u}.`, { placeholder: 'Un entier' });
  };
  const ordreAux = () => {
    let a, D; do { a = pick([0.2, 0.4, 0.5, 0.6, 0.75, 0.8]); D = pick([30, 50, 60, 100, 150]); } while (arr(D / (1 - a), 2) % 1);
    const l = nb(arr(D / (1 - a), 2));
    return G._orderQuestion({
      titre: 'Démontrer qu\'une suite auxiliaire est géométrique', competence: 'Ordonner une démonstration', sujet: `La quantité de médicament vérifie $u_{n+1} = ${nb(a)}\\,u_n + ${D}$. On pose $v_n = u_n - ${l}$ et on veut démontrer que $(v_n)$ est géométrique.`,
      etapes: [`On part de la définition au rang suivant : $v_{n+1} = u_{n+1} - ${l}$.`, `On remplace $u_{n+1}$ par son expression : $v_{n+1} = ${nb(a)}\\,u_n + ${D} - ${l}$.`, `On regroupe les constantes : $v_{n+1} = ${nb(a)}\\,u_n - ${nb(arr(a * D / (1 - a), 2))}$.`, `On factorise par $${nb(a)}$ : $v_{n+1} = ${nb(a)}\\left(u_n - ${l}\\right)$.`, `On reconnaît $v_n$ dans la parenthèse : $v_{n+1} = ${nb(a)}\\,v_n$, donc $(v_n)$ est géométrique.`],
      retenir: 'On exprime toujours le terme de rang $n + 1$ en fonction de celui de rang $n$.', indice: 'La première ligne ne fait qu\'écrire la définition de $v$ au rang $n + 1$.'
    });
  };
  const chaineSomme = () => {
    let a, q, n; do { q = pick([2, 3]); n = rnd(4, 7); a = pick([3, 5, 10, 20, 100]); } while (q === 3 && n > 6);
    return travail({
      sujet: 'somme des cas d\'une épidémie', corriger: Math.random() < 0.5 && '**Quel est le bon total ?**',
      intro: `Le premier jour, on compte $${a}$ nouveaux cas d'une infection. Ce nombre est multiplié par $${q}$ chaque jour. On cherche le total des cas sur les $${n}$ premiers jours, avec $S = a \\times \\dfrac{q^{n} - 1}{q - 1}$.`,
      etapes: [
        { juste: () => n, faux: () => n - 1, dire: (v) => `nombre de termes à additionner : $n = ${v[0]}$`, pourquoi: `Du jour $1$ au jour $${n}$, il y a $${n}$ termes : le premier jour compte aussi.` },
        { juste: (v) => q ** v[0], faux: (v) => q * v[0], dire: (v, f) => (f ? `puissance : $${q}^{${v[0]}} = ${q} \\times ${v[0]} = ${nb(v[1])}$` : `puissance : $${q}^{${v[0]}} = ${nb(v[1])}$`), pourquoi: `$${q}^{${n}}$ est un produit de $${n}$ facteurs égaux à $${q}$, et non $${q} \\times ${n}$.` },
        { juste: (v) => (v[1] - 1) / (q - 1), faux: (v) => (v[1] - 1) / (q - 1) + (q === 2 ? 2 : 1) - (q === 2 ? 1 : 0.5), dire: (v, f) => (f ? `quotient : $\\dfrac{${nb(v[1])}}{${q} - 1} = ${nb(v[2])}$` : `quotient : $\\dfrac{${nb(v[1])} - 1}{${q} - 1} = ${nb(v[2])}$`), pourquoi: 'Le numérateur est $q^{n} - 1$ : on a oublié de soustraire $1$.' },
        { juste: (v) => arr(a * v[2], 4), dire: (v) => `total : $${a} \\times ${nb(v[2])} = ${nb(v[3])}$` }
      ],
      indice: 'Compare avec les deux premiers jours, calculés à la main.', indice2: `$S = ${a} \\times \\dfrac{${q}^{n} - 1}{${q} - 1}$, où $n$ est le nombre de jours.`,
      controle: `À la main : $${Array.from({ length: n }, (_, i) => nb(a * q ** i)).join(' + ')} = ${nb(a * (q ** n - 1) / (q - 1))}$.`
    });
  };
  const parEcart = () => {
    let a, l, u0, n, v; do { a = pick([0.5, 0.6, 0.7, 0.8, 0.9]); l = pick([100, 200, 250, 400, 500]); u0 = pick([0, 50, 80, 600, 700]); n = rnd(3, 12); v = l + (u0 - l) * a ** n; } while (!clair(v, 0) || Math.abs((u0 - l) * a ** n) < 3 || u0 === l);
    const D = arr(l * (1 - a), 4);
    return ex('Calculer un terme éloigné', 'Utiliser l\'écart au plateau', `La quantité de médicament A présente dans l'organisme, en mg, vérifie $u_0 = ${u0}$ et $u_{n+1} = ${nb(a)}\\,u_n + ${nb(D)}$.\n\n**Calcule $u_{${n}}$.**${calc(0)}`, arr(v),
      'Cherche d\'abord le plateau $\\ell$, puis l\'écart au plateau.', 'L\'écart $u_n - \\ell$ est multiplié par le même facteur à chaque étape.',
      `Plateau : $\\ell = \\dfrac{${nb(D)}}{1 - ${nb(a)}} = ${l}$.\n\nÉcart de départ : $u_0 - \\ell = ${u0} - ${l} = ${u0 - l}$. Après $${n}$ étapes, il est multiplié par $${nb(a)}^{${n}}$.\n\n$u_{${n}} = ${l} ${u0 < l ? '-' : '+'} ${Math.abs(u0 - l)} \\times ${nb(a)}^{${n}} \\approx ${nb(arr(v))}$ mg.`);
  };
  const prises90 = (tier) => {
    let a, p, n; do { a = pick([0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.85]); p = tier === 3 ? 90 : pick([80, 95, 99]); n = Math.log(1 - p / 100) / Math.log(a); } while (Math.abs(n - Math.round(n)) < 0.05 || n < 2);
    const N = Math.ceil(n);
    return ex('Nombre de prises pour approcher le plateau', 'Résoudre une inéquation avec une puissance', `Entre deux prises, il reste $${nb(a * 100)}$ % du médicament. En partant de zéro, la quantité présente juste après la $n$-ième prise est $u_n = \\ell\\left(1 - ${nb(a)}^{n}\\right)$, où $\\ell$ est le plateau.\n\n**À partir de combien de prises dépasse-t-on $${p}$ % du plateau ?**\n\n*Calculatrice utile. Répondre par un entier.*`, N,
      `Traduis : $1 - ${nb(a)}^{n} > ${nb(p / 100)}$.`, `$${nb(a)}^{n} < ${nb(1 - p / 100)}$ : prends le logarithme (le sens change, car $\\ln ${nb(a)} < 0$) ou teste les entiers.`,
      `$1 - ${nb(a)}^{n} > ${nb(p / 100)}$ équivaut à $${nb(a)}^{n} < ${nb(1 - p / 100)}$, donc à $n > \\dfrac{\\ln ${nb(1 - p / 100)}}{\\ln ${nb(a)}} \\approx ${nb(arr(n, 2))}$.\n\nIl faut $${N}$ prises.\n\n**Contrôle.** $${nb(a)}^{${N - 1}} \\approx ${nb(arr(a ** (N - 1), 4))}$ et $${nb(a)}^{${N}} \\approx ${nb(arr(a ** N, 4))}$. Le résultat ne dépend pas de la dose.`, { placeholder: 'Un entier' });
  };
  const doseVisee = () => {
    let e, l, bas; do { e = pick([0.2, 0.25, 0.3, 0.4, 0.6, 0.8]); l = pick([100, 150, 200, 250, 300, 400, 500, 600]); bas = Math.random() < 0.5; } while ((l * e) % 1 || (bas && arr(l * e / (1 - e), 2) % 1));
    const D = bas ? arr(l * e / (1 - e), 2) : l * e;
    return ex('Choisir la dose pour un plateau visé', 'Résoudre un problème inverse sur un plateau', `Entre deux prises, l'organisme élimine $${nb(e * 100)}$ % du médicament A. Le patient prend la même dose $D$ à intervalles réguliers. À long terme, on veut que la quantité présente **juste ${bas ? 'avant' : 'après'}** chaque prise soit de $${l}$ mg.\n\n**Quelle dose $D$ faut-il choisir, en mg ?**`, D,
      bas ? `Juste après la prise, la quantité est de $${l} + D$.` : 'Au plateau, la dose remplace exactement ce qui a été éliminé.', bas ? `Écris que, de $${l} + D$, il reste $${l}$ après élimination.` : `Il s'élimine $${nb(e * 100)}$ % de $${l}$ mg entre deux prises.`,
      bas ? `Juste après une prise : $${l} + D$. Avant la suivante, il en reste $${nb((1 - e) * 100)}$ % : $${nb(1 - e)}(${l} + D) = ${l}$.\n\nDonc $${l} + D = \\dfrac{${l}}{${nb(1 - e)}} = ${nb(l + D)}$ et $D = ${nb(D)}$ mg.\n\n**Contrôle.** $${nb(e)} \\times ${nb(l + D)} = ${nb(D)}$ : la dose compense la quantité éliminée.` : `Juste après une prise : $${l}$ mg. Avant la suivante, l'organisme élimine $${nb(e)} \\times ${l} = ${nb(D)}$ mg.\n\nPour revenir à $${l}$ mg, la dose doit être de $${nb(D)}$ mg.\n\n**Contrôle.** Plateau : $\\dfrac{${nb(D)}}{${nb(e)}} = ${l}$.`);
  };
  const partEliminee = () => {
    let D, l, p; do { D = pick([40, 50, 60, 80, 100, 150, 200]); p = pick([10, 20, 25, 40, 50, 80]); l = D * 100 / p; } while (l % 1);
    return ex('Retrouver la part éliminée', 'Exploiter la valeur d\'un plateau', `Un patient prend $${D}$ mg de médicament A par jour. Après plusieurs semaines, la quantité présente juste après chaque prise est stable, égale à $${nb(l)}$ mg.\n\n**Quel pourcentage du médicament l'organisme élimine-t-il entre deux prises ?**`, p,
      'La quantité est stable : que peut-on dire de la quantité éliminée entre deux prises ?', `Il s'élimine $${D}$ mg entre deux prises, à partir de $${nb(l)}$ mg.`,
      `La quantité est stable, donc l'organisme élimine exactement la dose : $${D}$ mg entre deux prises.\n\n$\\dfrac{${D}}{${nb(l)}} = ${nb(p / 100)}$, soit $${p}$ %.\n\n**Contrôle.** $${nb(1 - p / 100)} \\times ${nb(l)} + ${D} = ${nb(l)}$.`);
  };
  const doseCharge = () => {
    let e, D; do { e = pick([0.2, 0.25, 0.4, 0.5]); D = pick([50, 75, 100, 125, 150, 200, 250]); } while ((D / e) % 1);
    return ex('Dose de charge', 'Atteindre le plateau dès la première prise', `Un traitement d'entretien apporte $${D}$ mg de médicament A par jour, et l'organisme en élimine $${nb(e * 100)}$ % entre deux prises. Pour être tout de suite au plateau, on donne une première prise plus forte, puis $${D}$ mg les jours suivants.\n\n**De combien de milligrammes doit être cette première prise ?**`, D / e,
      'La première prise doit amener directement au plateau.', 'Le plateau $\\ell$ (juste après la prise) vérifie $\\ell = a\\,\\ell + D$, où $a$ est la part restante.',
      `$\\ell = ${nb(1 - e)}\\,\\ell + ${D}$, donc $${nb(e)}\\,\\ell = ${D}$ et $\\ell = \\dfrac{${D}}{${nb(e)}} = ${nb(D / e)}$ mg.\n\nAvec une première prise de $${nb(D / e)}$ mg, la quantité avant la deuxième prise est $${nb(D / e * (1 - e))}$ mg, puis $${nb(D / e * (1 - e))} + ${D} = ${nb(D / e)}$ mg : on reste au plateau.`);
  };

  // ===================================================================== sante-08 : probabilités conditionnelles, dépistage
  const arbreSvg = () => {
    let p, a, b, v; do { p = pick([0.1, 0.2, 0.3, 0.4, 0.25, 0.05]); a = pick([0.8, 0.9, 0.75, 0.6, 0.95]); b = pick([0.05, 0.1, 0.2, 0.3]); } while (a === 1 - b);
    const [E, F, e, f, sujet] = pick([['M', 'T', 'est malade', 'a un test positif', 'On choisit une personne au hasard dans une population. $M$ : « elle est malade » ; $T$ : « son test est positif ».'], ['V', 'G', 'est vaccinée', 'attrape la grippe', 'On choisit une personne au hasard. $V$ : « elle est vaccinée » ; $G$ : « elle attrape la grippe ».'], ['F', 'B', 'fume', 'a une bronchite', 'On choisit un adulte au hasard. $F$ : « il fume » ; $B$ : « il a une bronchite ».']]);
    if (E === 'V') { p = pick([0.2, 0.3, 0.4, 0.5, 0.6]); a = pick([0.02, 0.04, 0.05, 0.08]); b = pick([0.1, 0.15, 0.2, 0.25]); }
    if (E === 'F') { p = pick([0.2, 0.25, 0.3]); a = pick([0.15, 0.2, 0.25, 0.3]); b = pick([0.05, 0.08, 0.1]); }
    const ch = pick([[0, 0], [0, 1], [1, 0], [1, 1]]), P1 = [p, arr(1 - p, 4)], P2 = [[a, arr(1 - a, 4)], [b, arr(1 - b, 4)]];
    v = arr(P1[ch[0]] * P2[ch[0]][ch[1]], 6);
    const nom = (l, i) => (i ? `<tspan text-decoration="overline">${l}</tspan>` : l), y1 = [65, 185], y2 = [[30, 100], [150, 220]];
    let body = '';
    for (const i of [0, 1]) {
      body += L(20, 125, 150, y1[i]) + T(172, y1[i] + 5, nom(E, i), { s: 16 }) + T(80, i ? 175 : 78, dec(P1[i]));
      for (const j of [0, 1]) body += L(192, y1[i], 330, y2[i][j]) + T(350, y2[i][j] + 5, nom(F, j), { s: 16 }) + T(262, y2[i][j] + (j ? 6 : 6) + (j ? 4 : -4), i * 2 + j === 0 ? dec(P2[i][j]) : dec(P2[i][j]));
    }
    const non = (l, i) => (i ? `\\overline{${l}}` : l);
    return ex('Lire un arbre et calculer une intersection', 'Multiplier le long d\'un chemin', `${sujet}${svg(390, 250, `Arbre pondéré. Première étape : ${E} ${dec(P1[0])} ; contraire de ${E} ${dec(P1[1])}. Après ${E} : ${F} ${dec(P2[0][0])}, contraire de ${F} ${dec(P2[0][1])}. Après le contraire de ${E} : ${F} ${dec(P2[1][0])}, contraire de ${F} ${dec(P2[1][1])}.`, body)}**Calcule $P\\left(${non(E, ch[0])} \\cap ${non(F, ch[1])}\\right)$.**\n\n*Donner la valeur exacte, sous forme décimale.*`, v,
      'Repère le chemin qui passe par les deux événements demandés ; la barre signifie « contraire ».', 'La probabilité d\'un chemin est le **produit** des probabilités de ses branches.',
      `Le chemin a pour branches $${nb(P1[ch[0]])}$, puis $${nb(P2[ch[0]][ch[1]])}$.\n\n$P\\left(${non(E, ch[0])} \\cap ${non(F, ch[1])}\\right) = ${nb(P1[ch[0]])} \\times ${nb(P2[ch[0]][ch[1]])} = ${nb(v)}$.\n\nLa seconde branche porte $P_{${non(E, ch[0])}}\\left(${non(F, ch[1])}\\right)$, une probabilité conditionnelle : ce n'est pas encore la réponse.`);
  };
  const effectifs = (tier) => {
    let N, p, q, n; do { N = pick([500, 1000, 2000, 5000, 10000]); p = pick([1, 2, 4, 5, 8, 10, 20]); q = pick([60, 75, 80, 85, 90, 95]); n = N * p / 100 * q / 100; } while (n % 1);
    if (tier === 1) return ex('Effectif attendu', 'Traduire une probabilité en effectif', `Dans une population de $${nb(N)}$ personnes, $${p}$ % ont une maladie. Le test de dépistage est positif chez $${q}$ % des malades.\n\n**Combien de malades auront un test positif, en moyenne ?**`, n,
      'Commence par le nombre de malades.', `$${q}$ % s'applique aux malades, et non à la population entière.`, `Malades : $${nb(p / 100)} \\times ${nb(N)} = ${nb(N * p / 100)}$.\n\nParmi eux, tests positifs : $${nb(q / 100)} \\times ${nb(N * p / 100)} = ${nb(n)}$.\n\n${Math.round(N * p / 100 - n) === 1 ? 'Le dernier malade a un test négatif : c\'est le seul faux négatif.' : `Les $${nb(N * p / 100 - n)}$ autres malades ont un test négatif : ce sont les faux négatifs.`}`, { placeholder: 'Un entier' });
    const f = pick([4, 5, 10]), fp = (N - N * p / 100) * f / 100;
    return ex('Nombre de tests positifs attendu', 'Additionner vrais et faux positifs', `On dépiste $${nb(N)}$ personnes, dont $${p}$ % sont malades. Le test est positif chez $${q}$ % des malades et chez $${f}$ % des non-malades.\n\n**Combien de tests positifs attend-on en tout ?**\n\n*Donner la valeur exacte, sans arrondir.*`, n + fp,
      'Sépare la population en deux groupes : malades et non-malades.', 'Tests positifs $=$ vrais positifs $+$ faux positifs.',
      `Malades : $${nb(N * p / 100)}$, dont $${nb(n)}$ tests positifs. Non-malades : $${nb(N - N * p / 100)}$, dont $${nb(f / 100)} \\times ${nb(N - N * p / 100)} = ${nb(fp)}$ tests positifs.\n\nTotal : $${nb(n)} + ${nb(fp)} = ${nb(n + fp)}$.${fp > n ? '\n\nIci, il y a plus de faux positifs que de vrais positifs : la maladie est peu fréquente.' : ''}`);
  };
  const tableauCond = () => {
    let a, b, c, d, q, num, den; do { [a, b, c, d] = [rnd(2, 18) * 5, rnd(2, 18) * 5, rnd(2, 18) * 5, rnd(2, 18) * 5]; q = rnd(0, 3); [num, den] = [[a, a + b], [a, a + c], [d, c + d], [c, a + c]][q]; } while (arr(num / den, 2) !== G.roundNum(num / den, 8) || num / den === 0.5);
    const [L1, L2, C1, C2, ques] = pick([['Fumeurs', 'Non-fumeurs', 'Bronchite', 'Pas de bronchite', ['Parmi les fumeurs, quelle est la probabilité d\'avoir une bronchite ?', 'Parmi les personnes qui ont une bronchite, quelle est la probabilité de fumer ?', 'Sachant qu\'une personne ne fume pas, quelle est la probabilité qu\'elle n\'ait pas de bronchite ?', 'Sachant qu\'une personne a une bronchite, quelle est la probabilité qu\'elle ne fume pas ?']], ['Traités', 'Placebo', 'Amélioration', 'Pas d\'amélioration', ['Parmi les patients traités, quelle est la probabilité d\'une amélioration ?', 'Parmi les patients améliorés, quelle est la probabilité d\'avoir été traité ?', 'Sachant qu\'un patient a reçu le placebo, quelle est la probabilité qu\'il n\'y ait pas d\'amélioration ?', 'Sachant qu\'un patient va mieux, quelle est la probabilité qu\'il ait reçu le placebo ?']]]);
    return ex('Choisir le bon total dans un tableau', 'Calculer une probabilité conditionnelle avec des effectifs', `On interroge $${a + b + c + d}$ personnes.\n\n| | ${C1} | ${C2} |\n| --- | --- | --- |\n| ${L1} | $${a}$ | $${b}$ |\n| ${L2} | $${c}$ | $${d}$ |\n\n**${ques[q]}**\n\n*Répondre par un nombre décimal.*`, num / den,
      '« Parmi » et « sachant que » désignent le groupe sur lequel on divise.', 'Calcule le total du groupe désigné : celui d\'une ligne ou celui d\'une colonne.',
      `Le groupe désigné compte $${den}$ personnes ; $${num}$ d'entre elles conviennent.\n\n$\\dfrac{${num}}{${den}} = ${nb(num / den)}$.\n\nDiviser par le total général, $${a + b + c + d}$, donnerait la probabilité d'une intersection.`, { placeholder: 'Un nombre décimal' });
  };
  const jugerDepistage = (tier) => {
    const N = 10000, p = pick([1, 2, 4, 5, 10]), se = pick([80, 90, 95]), sp = pick([90, 95, 98]), M = N * p / 100, VP = M * se / 100, FP = (N - M) * (100 - sp) / 100, FN = M - VP, VN = N - M - FP, vpp = arr(VP / (VP + FP) * 100);
    return juger('Dépistage : juger des affirmations', 'Exploiter les résultats d\'un dépistage', `On dépiste $10\\,000$ personnes. La maladie touche $${p}$ % d'entre elles. Le test a une sensibilité de $${se}$ % et une spécificité de $${sp}$ %. Calculatrice utile.`,
      () => [
        C((y) => `On attend $${y}$ vrais positifs.`, VP, [N * se / 100, M, FP], `$${nb(M)}$ malades, dont $${se}$ % ont un test positif : $${nb(VP)}$.`),
        C((y) => `On attend $${y}$ faux positifs.`, FP, [FN, M * (100 - sp) / 100, N * (100 - sp) / 100], `$${nb(N - M)}$ non-malades, dont $${100 - sp}$ % ont un test positif : $${nb(FP)}$.`),
        C((y) => `On attend $${y}$ faux négatifs.`, FN, [FP, N * (100 - se) / 100], `$${100 - se}$ % des $${nb(M)}$ malades ont un test négatif : $${nb(FN)}$.`),
        C((y) => `Une personne dont le test est positif a environ $${y}$ % de risque d'être malade.`, vpp, [se, sp, 100 - vpp].filter((x) => Math.abs(x - vpp) > 2), `$\\dfrac{${nb(VP)}}{${nb(VP)} + ${nb(FP)}} \\approx ${nb(arr(VP / (VP + FP), 3))}$, soit environ $${vpp}$ %.`),
        P('Parmi les tests négatifs, il y a moins de $2$ % de malades.', FN / (FN + VN) < 0.02, `$\\dfrac{${nb(FN)}}{${nb(FN)} + ${nb(VN)}} \\approx ${nb(arr(FN / (FN + VN), 4))}$.`),
        P('Si la maladie était plus fréquente, une personne au test positif aurait plus de risque d\'être malade.', true, 'Avec plus de malades, il y a plus de vrais positifs et moins de faux positifs.'),
        P('Si la maladie était plus fréquente, la sensibilité du test augmenterait.', false, 'La sensibilité se calcule uniquement chez les malades : elle ne dépend pas de leur nombre.')
      ], 'Fais un tableau d\'effectifs : malades et non-malades, tests positifs et négatifs.', 'Sensibilité : tests positifs parmi les malades. Spécificité : tests négatifs parmi les non-malades.', tier === 2 ? 4 : 5);
  };
  const vppEffectifs = (tier) => {
    let N, M, vp, fp, v; do { N = pick([500, 800, 1000, 2000]); M = N * pick([5, 10, 15, 20]) / 100; vp = Math.round(M * pick([0.8, 0.85, 0.9, 0.95])); fp = Math.round((N - M) * pick([0.02, 0.04, 0.05, 0.1])); v = vp / (vp + fp); } while (!clair(v, 2));
    const neg = tier === 3 && Math.random() < 0.6, fn = M - vp, vn = N - M - fp, w = neg ? vn / (vn + fn) : v, d = neg ? 3 : 2;
    if (!clair(w, d) || w > 0.9994) return vppEffectifs(tier);
    return ex(neg ? 'Se fier à un test négatif' : 'Se fier à un test positif', 'Calculer une valeur prédictive', `Sur $${nb(N)}$ patients examinés, $${M}$ sont malades. Le test est positif chez $${vp}$ malades et chez $${fp}$ non-malades.\n\n${neg ? '**Un patient a un test négatif. Quelle est la probabilité qu\'il ne soit pas malade ?**' : '**Un patient a un test positif. Quelle est la probabilité qu\'il soit malade ?**'}${calc(d)}`, arr(w, d),
      neg ? 'Compte tous les tests négatifs : ceux des non-malades et ceux des malades.' : 'Compte tous les tests positifs : ceux des malades et ceux des non-malades.', neg ? 'On divise les vrais négatifs par le total des tests négatifs.' : 'On divise les vrais positifs par le total des tests positifs, et non par le nombre de malades.',
      neg ? `Non-malades : $${nb(N - M)}$, dont $${nb(vn)}$ tests négatifs. Malades avec un test négatif : $${M} - ${vp} = ${fn}$.\n\n$P_{\\overline{T}}\\left(\\overline{M}\\right) = \\dfrac{${nb(vn)}}{${nb(vn)} + ${fn}} \\approx ${nb(arr(w, d))}$.` : `Tests positifs : $${vp} + ${fp} = ${vp + fp}$.\n\n$P_{T}(M) = \\dfrac{${vp}}{${vp + fp}} \\approx ${nb(arr(w, d))}$.\n\nÀ ne pas confondre avec la sensibilité, $P_{M}(T) = \\dfrac{${vp}}{${M}} ${eg(vp / M, 2)}$.`);
  };
  const indepEffectif = (tier) => {
    let N, a, b, e, x; do { N = pick([200, 300, 400, 500, 1000]); a = N * pick([10, 20, 25, 30, 40]) / 100; b = N * pick([5, 10, 15, 20, 30]) / 100; e = a * b / N; x = Math.round(e) + pick([-1, 1]) * rnd(2, Math.max(3, Math.floor(e / 2))); } while (e % 1 || a === b || x <= 0 || x >= Math.min(a, b) || arr(x / a, 3) !== G.roundNum(x / a, 8));
    const [A, B] = pick([['fument', 'ont de l\'asthme'], ['sont diabétiques', 'ont de l\'hypertension'], ['prennent le médicament A', 'ont des maux de tête']]);
    if (tier === 2) return ex('Effectif attendu si deux événements sont indépendants', 'Utiliser l\'indépendance', `Sur $${nb(N)}$ patients, $${a}$ ${A} et $${b}$ ${B}.\n\n**Si ces deux événements étaient indépendants, combien de patients présenteraient les deux à la fois ?**`, e,
      'Indépendance : la proportion est la même dans le groupe et dans la population.', '$P(A \\cap B) = P(A) \\times P(B)$ ; multiplie ensuite par l\'effectif total.',
      `$P(A) = \\dfrac{${a}}{${nb(N)}} = ${nb(a / N)}$ et $P(B) = \\dfrac{${b}}{${nb(N)}} = ${nb(b / N)}$.\n\nEffectif attendu : $${nb(a / N)} \\times ${nb(b / N)} \\times ${nb(N)} = ${nb(e)}$.\n\nSi l'effectif observé est nettement différent, les deux événements semblent liés.`, { placeholder: 'Un entier' });
    return ex('Écart à l\'indépendance', 'Comparer une probabilité conditionnelle à une probabilité', `Sur $${nb(N)}$ patients, $${a}$ ${A}, $${b}$ ${B} et $${x}$ présentent les deux à la fois. On choisit un patient au hasard et on note $A$ et $B$ les deux événements.\n\n**Calcule $P_A(B) - P(B)$.**\n\n*Donner la valeur exacte, sous forme décimale.*`, arr(x / a - b / N, 6),
      'Calcule d\'abord la proportion de $B$ parmi les patients de $A$.', '$P_A(B) = \\dfrac{\\text{effectif des deux à la fois}}{\\text{effectif de } A}$ ; si $A$ et $B$ sont indépendants, la différence est nulle.',
      `$P_A(B) = \\dfrac{${x}}{${a}} = ${nb(x / a)}$ et $P(B) = \\dfrac{${b}}{${nb(N)}} = ${nb(b / N)}$.\n\nDifférence : $${nb(x / a)} - ${nb(b / N)} = ${nb(arr(x / a - b / N, 6))}$.\n\nElle n'est pas nulle : les événements ne sont pas indépendants. $B$ est ${x > e ? 'plus' : 'moins'} fréquent parmi les patients de $A$. Cela ne prouve pas que $A$ en est la cause.`);
  };
  const chaineVPP = () => {
    let p, se, sp, tot, vv; do { p = pick([0.02, 0.04, 0.05, 0.1, 0.2]); se = pick([0.8, 0.9, 0.95]); sp = pick([0.9, 0.95, 0.8]); tot = arr(p * se + (1 - p) * (1 - sp), 6); vv = p * se / tot; } while (!clair(vv, 2) || se === sp || !clair(p * se / (p * se + (1 - p) * sp), 2) || !clair(p * se / (p * se + 1 - sp), 2) || !clair(se / (se + (1 - p) * (1 - sp)), 2));
    return travail({
      sujet: 'risque après un test positif', corriger: Math.random() < 0.5 && '**Quelle est la bonne probabilité d\'être malade après un test positif ?**\n\n*Calculatrice utile. Arrondir au centième.*',
      intro: `Une maladie touche $${nb(p * 100)}$ % de la population. Le test a une sensibilité de $${nb(se * 100)}$ % et une spécificité de $${nb(sp * 100)}$ %. On calcule la probabilité d'être malade quand le test est positif.`,
      etapes: [
        { juste: () => arr(p * se, 6), faux: () => se, dire: (v, f) => (f ? `$P(M \\cap T) = ${nb(v[0])}$` : `$P(M \\cap T) = ${nb(p)} \\times ${nb(se)} = ${nb(v[0])}$`), pourquoi: `$${nb(se)}$ est $P_M(T)$, une probabilité **parmi les malades**. Il faut encore la multiplier par $P(M) = ${nb(p)}$.` },
        { juste: () => arr((1 - p) * (1 - sp), 6), faux: () => arr((1 - p) * sp, 6), dire: (v, f) => (f ? `$P\\left(\\overline{M} \\cap T\\right) = ${nb(1 - p)} \\times ${nb(sp)} = ${nb(v[1])}$` : `$P\\left(\\overline{M} \\cap T\\right) = ${nb(1 - p)} \\times ${nb(1 - sp)} = ${nb(v[1])}$`), pourquoi: `La spécificité $${nb(sp)}$ concerne les tests **négatifs** des non-malades. Les faux positifs représentent $1 - ${nb(sp)} = ${nb(1 - sp)}$ d'entre eux.` },
        { juste: (v) => arr(v[0] + v[1], 6), dire: (v) => `$P(T) = ${nb(v[0])} + ${nb(v[1])} = ${nb(v[2])}$` },
        { juste: (v) => arr(v[0] / v[2], 2), faux: (v) => arr(v[1] / v[2], 2), dire: (v, f) => `$P_T(M) = ${nb(f ? v[1] : v[0])} \\div ${nb(v[2])} \\approx ${nb(v[3])}$`, pourquoi: 'On cherche la part des **malades** parmi les tests positifs : le numérateur est $P(M \\cap T)$.' }
      ],
      indice: 'Refais le calcul avec $10\\,000$ personnes pour contrôler chaque ligne.', indice2: '$P_T(M) = \\dfrac{P(M \\cap T)}{P(T)}$, avec $P(T) = P(M \\cap T) + P\\left(\\overline{M} \\cap T\\right)$.',
      controle: `Sur $10\\,000$ personnes : $${nb(arr(10000 * p * se, 2))}$ vrais positifs et $${nb(arr(10000 * (1 - p) * (1 - sp), 2))}$ faux positifs.`
    });
  };
  const ordreBayes = () => {
    const p = pick([0.01, 0.02, 0.05, 0.1]), se = pick([0.8, 0.9, 0.95]), f = pick([0.02, 0.04, 0.1, 0.06]), x = arr(p * se, 6), y = arr((1 - p) * f, 6);
    return G._orderQuestion({
      titre: 'Rédiger un calcul de valeur prédictive', competence: 'Ordonner un raisonnement', sujet: `Une maladie touche $${nb(p * 100)}$ % d'une population. Un test est positif chez $${nb(se * 100)}$ % des malades et chez $${nb(f * 100)}$ % des non-malades. On cherche la probabilité d'être malade quand le test est positif.`,
      etapes: [`On note $M$ « être malade » et $T$ « avoir un test positif » ; on lit $P(M) = ${nb(p)}$, $P_M(T) = ${nb(se)}$ et $P_{\\overline{M}}(T) = ${nb(f)}$.`, `On multiplie le long des deux chemins qui mènent à $T$ : $P(M \\cap T) = ${nb(x)}$ et $P\\left(\\overline{M} \\cap T\\right) = ${nb(y)}$.`, `On additionne ces deux résultats : $P(T) = ${nb(arr(x + y, 6))}$.`, `On divise la probabilité du bon chemin par ce total : $P_T(M) = \\dfrac{${nb(x)}}{${nb(arr(x + y, 6))}} \\approx ${nb(arr(x / (x + y), 3))}$.`, `On conclut par une phrase : environ $${nb(arr(100 * x / (x + y), 1))}$ % des personnes dont le test est positif sont malades.`],
      retenir: 'Un test peut être très sensible et avoir une faible valeur prédictive positive, quand la maladie est rare.', indice: 'On nomme les événements avant de calculer, et on divise par $P(T)$ après l\'avoir calculée.'
    });
  };
  const exactementUn = () => {
    const a = pick([0.1, 0.2, 0.3, 0.4]), b = pick([0.05, 0.1, 0.2, 0.5, 0.6].filter((x) => x !== a)), v = arr(a * (1 - b) + b * (1 - a), 6);
    const [x, y] = pick([['fume', 'est en surpoids'], ['oublie une prise de médicament', 'manque un rendez-vous'], ['est allergique au pollen', 'est myope']]);
    return ex('Exactement un des deux événements', 'Décomposer un événement', `Dans une population, une personne choisie au hasard ${x} avec la probabilité $${nb(a)}$ et ${y} avec la probabilité $${nb(b)}$. On admet que ces deux événements sont indépendants.\n\n**Quelle est la probabilité qu'elle présente exactement un des deux ?**\n\n*Donner la valeur exacte, sous forme décimale.*`, v,
      '« Exactement un » : le premier sans le second, ou le second sans le premier.', 'Les deux cas sont incompatibles : on additionne. Dans chaque cas, on multiplie, car les événements sont indépendants.',
      `Premier seulement : $${nb(a)} \\times (1 - ${nb(b)}) = ${nb(a * (1 - b))}$.\n\nSecond seulement : $(1 - ${nb(a)}) \\times ${nb(b)} = ${nb((1 - a) * b)}$.\n\nTotal : $${nb(a * (1 - b))} + ${nb((1 - a) * b)} = ${nb(v)}$.\n\n**Contrôle.** Au moins un : $${nb(arr(a + b - a * b, 6))}$ ; les deux : $${nb(a * b)}$. La différence est bien $${nb(v)}$.`);
  };
  const retrouverPrev = () => {
    const se = pick([0.8, 0.9, 0.95, 0.85]), f = pick([0.05, 0.1, 0.02]), p = pick([0.02, 0.04, 0.05, 0.1, 0.2, 0.3]), t = arr(p * se + (1 - p) * f, 6);
    return ex('Retrouver la fréquence d\'une maladie', 'Résoudre une équation issue des probabilités totales', `Un test est positif chez $${nb(se * 100)}$ % des malades et chez $${nb(f * 100)}$ % des non-malades. Dans une grande population, on observe $${nb(t * 100)}$ % de tests positifs.\n\n**Quel est le pourcentage de malades dans cette population ?**`, p * 100,
      'Note $p$ la proportion de malades et exprime la proportion de tests positifs.', `$${nb(se)}p + ${nb(f)}(1 - p) = ${nb(t)}$.`,
      `$${nb(se)}p + ${nb(f)}(1 - p) = ${nb(t)}$ donne $${nb(se - f)}p = ${nb(t)} - ${nb(f)} = ${nb(t - f)}$.\n\n$p = \\dfrac{${nb(t - f)}}{${nb(se - f)}} = ${nb(p)}$, soit $${nb(p * 100)}$ %.\n\nLe pourcentage de tests positifs, $${nb(t * 100)}$ %, n'est pas le pourcentage de malades : il compte aussi des faux positifs.`);
  };
  const specNecessaire = () => {
    let p, se, v, sp; do { p = pick([1, 2, 4, 5, 10, 20]) / 100; se = pick([0.8, 0.9, 0.95]); v = pick([0.5, 0.6, 0.75, 0.8, 0.9]); sp = 1 - p * se * (1 - v) / v / (1 - p); } while (!clair(sp * 100, 1) || sp < 0.8);
    return ex('Spécificité nécessaire', 'Résoudre un problème inverse sur un test', `Une maladie touche $${nb(p * 100)}$ % de la population. Un test a une sensibilité de $${nb(se * 100)}$ %. On veut qu'une personne dont le test est positif soit malade avec une probabilité de $${nb(v)}$.\n\n**Quelle spécificité ce test doit-il avoir, en pourcentage ?**${calc(1)}`, arr(sp * 100, 1),
      'Raisonne sur $10\\,000$ personnes : combien de vrais positifs ?', `Les vrais positifs doivent représenter $${nb(v * 100)}$ % des tests positifs : déduis-en le nombre de faux positifs permis.`,
      `Sur $10\\,000$ personnes : $${nb(10000 * p)}$ malades et $${nb(10000 * p * se)}$ vrais positifs.\n\nTests positifs en tout : $\\dfrac{${nb(10000 * p * se)}}{${nb(v)}} ${eg(10000 * p * se / v, 1)}$, donc $${nb(arr(10000 * p * se * (1 - v) / v, 1))}$ faux positifs au plus.\n\nIls viennent des $${nb(10000 * (1 - p))}$ non-malades : proportion $${nb(arr(1 - sp, 4))}$ environ.\n\nLa spécificité doit donc être d'environ $${nb(arr(sp * 100, 1))}$ %. Une maladie rare exige un test très spécifique.`);
  };
  const secondTest = () => {
    let p, se, f, v; do { p = pick([1, 2, 5, 10, 20]) / 100; se = pick([0.8, 0.9, 0.95]); f = pick([0.05, 0.1, 0.2]); v = p * se * se / (p * se * se + (1 - p) * f * f); } while (!clair(v, 2) || v > 0.994);
    const N = 10000, a = arr(N * p * se * se, 4), b = arr(N * (1 - p) * f * f, 4);
    return ex('Confirmer par un second test', 'Enchaîner deux tests indépendants', `Une maladie touche $${nb(p * 100)}$ % de la population. Un test est positif chez $${nb(se * 100)}$ % des malades et chez $${nb(f * 100)}$ % des non-malades. On le fait **deux fois** ; pour une personne donnée, les deux résultats sont indépendants.\n\n**Les deux tests d'une personne sont positifs. Quelle est la probabilité qu'elle soit malade ?**${calc(2)}`, arr(v, 2),
      'Pour un malade, quelle est la probabilité d\'avoir deux tests positifs ?', `Compare $${nb(p)} \\times ${nb(se)}^{2}$ et $${nb(1 - p)} \\times ${nb(f)}^{2}$.`,
      `Sur $10\\,000$ personnes, malades avec deux tests positifs : $${nb(N * p)} \\times ${nb(se)}^{2} = ${nb(a)}$.\n\nNon-malades avec deux tests positifs : $${nb(N * (1 - p))} \\times ${nb(f)}^{2} = ${nb(b)}$.\n\nProbabilité cherchée : $\\dfrac{${nb(a)}}{${nb(a)} + ${nb(b)}} ${eg(v, 2)}$.\n\nAvec un seul test positif, elle ne serait que d'environ $${nb(arr(p * se / (p * se + (1 - p) * f), 2))}$.`);
  };

  // ===================================================================== sante-09 : loi binomiale, espérance
  const comb = (n, k) => { let x = 1; for (let i = 1; i <= k; i++) x = x * (n - k + i) / i; return Math.round(x); };
  const bin = (n, p, k) => comb(n, k) * p ** k * (1 - p) ** (n - k);
  const cum = (n, p, a, b) => { let x = 0; for (let k = a; k <= b; k++) x += bin(n, p, k); return x; };
  /** Situations binomiales : ce qu'on compte, avec n répétitions */
  const SUCCES = [['$n$ patients reçoivent le même traitement', 'guérisons', 'guéri'], ['On fait $n$ fois le même test', 'tests positifs', 'positif'], ['On choisit au hasard $n$ personnes dans une grande population', 'personnes allergiques', 'allergique'], ['On interroge $n$ adultes pris au hasard dans une grande ville', 'fumeurs', 'fumeur']];
  const sac = (n) => { const x = pick(SUCCES); return [x[0].replace('$n$', `$${n}$`), x[1], x[2]]; };

  const chemins = () => {
    const n = rnd(3, 7), k = rnd(2, n - 1), [d, c] = sac(n);
    return ex('Nombre de chemins d\'un arbre', 'Interpréter un coefficient binomial', `${d}. On dessine l'arbre complet des résultats : chaque chemin est une suite de $${n}$ succès ou échecs.\n\n**Combien de chemins comportent exactement $${k}$ ${c} ?**`, comb(n, k),
      `Il faut choisir les places des $${k}$ succès parmi les $${n}$ répétitions.`, `Ce nombre est le coefficient binomial $\\dbinom{${n}}{${k}}$, à lire sur la calculatrice ou dans le triangle de Pascal.`,
      `$\\dbinom{${n}}{${k}} = ${comb(n, k)}$ : il y a $${comb(n, k)}$ façon${s(comb(n, k))} de placer $${k}$ succès parmi $${n}$ répétitions.\n\n**Contrôle.** C'est aussi $\\dbinom{${n}}{${n - k}}$ : choisir les places des succès ou celles des échecs revient au même. L'arbre entier compte $2^{${n}} = ${2 ** n}$ chemins.`, { placeholder: 'Un entier' });
  };
  const traduire = () => {
    const n = pick([10, 12, 15, 20, 25, 30]), k = rnd(2, 8), m = pick(['au moins', 'plus de', 'moins de', 'au plus']), [d, c] = sac(n);
    const [a, b] = { 'au moins': [k, n], 'plus de': [k + 1, n], 'moins de': [0, k - 1], 'au plus': [0, k] }[m];
    return ex('Traduire « au moins », « moins de »', 'Traduire une phrase par un encadrement', `${d}. On note $X$ le nombre de ${c}.\n\n« Il y a ${m} $${k}$ ${c} » s'écrit $a \\leq X \\leq b$, avec $a$ et $b$ entiers, les plus proches possible.\n\n**Donne le couple $(a ; b)$.**`, `(${a} ; ${b})`,
      `Quelles sont toutes les valeurs possibles de $X$ ? Lesquelles conviennent ?`, `« Au moins $${k}$ » et « au plus $${k}$ » contiennent $${k}$ ; « plus de $${k}$ » et « moins de $${k}$ » ne le contiennent pas.`,
      `$X$ prend les valeurs entières de $0$ à $${n}$.\n\n« ${m[0].toUpperCase() + m.slice(1)} $${k}$ » : la valeur $${k}$ ${/^au/.test(m) ? 'convient' : 'ne convient pas'}. On obtient $${a} \\leq X \\leq ${b}$.\n\nL'événement contraire est ${a === 0 ? `$X \\geq ${b + 1}$` : `$X \\leq ${a - 1}$`}.`, { placeholder: '(a ; b)' });
  };
  const probaChemin = () => {
    let n, k, p, v; do { n = rnd(3, 5); k = rnd(1, n - 1); p = pick([0.1, 0.2, 0.3, 0.4, 0.5]); v = arr(p ** k * (1 - p) ** (n - k), 8); } while (String(v).length > 8);
    const suite = melange([...Array(k).fill(1), ...Array(n - k).fill(0)]), [d, , adj] = sac(n);
    return ex('Probabilité d\'un seul chemin', 'Multiplier des probabilités indépendantes', `${d}, de façon indépendante. À chaque fois, la probabilité du succès $S$ (« ${adj} ») est $${nb(p)}$.\n\n**Quelle est la probabilité d'obtenir, dans cet ordre, les résultats ${suite.map((x) => (x ? '$S$' : '$\\overline{S}$')).join(', ')} ?**\n\n*Donner la valeur exacte, sous forme décimale.*`, v,
      'L\'ordre est imposé : il n\'y a qu\'un seul chemin.', `Le long du chemin, on multiplie : $${nb(p)}$ pour $S$ et $${nb(1 - p)}$ pour $\\overline{S}$.`,
      `$${suite.map((x) => nb(x ? p : 1 - p)).join(' \\times ')} = ${nb(v)}$.\n\nChaque chemin avec $${k}$ succès a cette même probabilité. Pour « exactement $${k}$ succès, dans n'importe quel ordre », on multiplierait par $\\dbinom{${n}}{${k}} = ${comb(n, k)}$.`);
  };
  const batons = (tier) => {
    const n = tier === 1 ? 5 : pick([6, 8]), p = pick([0.2, 0.3, 0.4, 0.5, 0.6]), f = Array.from({ length: n + 1 }, (_, k) => arr(bin(n, p, k), 2));
    if (arr(f.reduce((x, y) => x + y, 0), 4) !== 1) return batons(tier);
    const m = Math.ceil(Math.max(...f) * 20) / 20, g = repere(n + 1, 1, m, 0.05, 'k', 'P(X = k)');
    let b = g.b; f.forEach((y, k) => { if (y > 0) b += L(g.X(k), g.Y(0), g.X(k), g.Y(y), { c: BLEU, w: 6 }); b += T(g.X(k) + (k ? 0 : 14), g.Y(y) - 7, dec(y), { s: 12 }); });
    const k = rnd(1, n - 2), haut = Math.random() < 0.5, l = haut ? f.slice(k) : f.slice(0, k + 1), v = arr(l.reduce((x, y) => x + y, 0), 2), [, c] = pick(SUCCES);
    return ex('Probabilité lue sur un diagramme en bâtons', 'Additionner des probabilités', `Le diagramme donne la loi du nombre $X$ de ${c} sur $${n}$ répétitions (valeurs arrondies au centième).${svg(g.w, g.h, `Diagramme en bâtons. ${f.map((y, i) => `P(X = ${i}) = ${dec(y)}`).join(' ; ')}.`, b)}**Quelle est la probabilité ${haut ? `d'avoir au moins $${k}$` : `d'avoir au plus $${k}$`} ${c} ?**\n\n*Utiliser les valeurs du diagramme.*`, v,
      `Quelles valeurs de $X$ correspondent à « ${haut ? 'au moins' : 'au plus'} $${k}$ » ?`, 'Additionne les hauteurs des bâtons correspondants, valeur limite comprise.',
      `$P(X ${haut ? '\\geq' : '\\leq'} ${k}) = ${l.filter((x) => x).map(nb).join(' + ')}${l.filter((x) => x).length > 1 ? ` = ${nb(v)}` : ''}$.\n\n${haut ? `On peut aussi passer par le contraire, $1 - P(X \\leq ${k - 1})$ : le résultat est le même, aux arrondis près.` : `La valeur $X = ${k}$ est comprise, car « au plus » contient l'égalité.`}`);
  };
  const espAffine = () => {
    let n, p, a, b, E; do { n = pick([20, 25, 40, 50, 80, 100, 200]); p = pick([0.05, 0.1, 0.2, 0.25, 0.3, 0.4]); a = pick([15, 20, 25, 30, 50, 80]); b = pick([100, 150, 200, 300, 500]); E = n * p; } while (arr(E, 1) !== arr(E, 6));
    const [d, c, u] = pick([['Un laboratoire analyse $n$ échantillons par jour. Chacun a la probabilité $p$ de devoir être refait, indépendamment des autres.', 'Une nouvelle analyse coûte $a$ €, et les frais fixes sont de $b$ € par jour.', 'échantillons à refaire'], ['Un centre programme $n$ rendez-vous par jour. Chacun a la probabilité $p$ d\'être annulé, indépendamment des autres.', 'Une annulation coûte $a$ €, et les frais fixes sont de $b$ € par jour.', 'annulations']]);
    const m = (t) => t.replace('$n$', `$${n}$`).replace('$p$', `$${nb(p)}$`).replace('$a$', `$${a}$`).replace('$b$', `$${b}$`);
    return ex('Coût moyen avec une loi binomiale', 'Calculer l\'espérance de aX + b', `${m(d)} ${m(c)}\n\n**Quel est le coût moyen par jour, en euros ?**`, a * E + b,
      `Note $X$ le nombre d'${u}. Quelle est sa loi, et son espérance ?`, '$E(X) = np$ et $E(aX + b) = a\\,E(X) + b$.',
      `$X$ suit la loi $\\mathcal{B}(${n} ; ${nb(p)})$, donc $E(X) = ${n} \\times ${nb(p)} = ${nb(E)}$.\n\nCoût : $${a}X + ${b}$. Coût moyen : $${a} \\times ${nb(E)} + ${b} = ${nb(a * E + b)}$ €.\n\nLes frais fixes s'ajoutent une seule fois.`);
  };
  const intervalleCum = (tier) => {
    let n, p, a, b, v; do { n = pick([10, 12, 15, 20]); p = pick([0.1, 0.2, 0.25, 0.3, 0.4]); a = rnd(1, 4); b = a + rnd(1, 4); v = cum(n, p, a, b); } while (!clair(v, 3) || v < 0.2);
    const [d, c] = sac(n), F = (k) => arr(cum(n, p, 0, k), 4), donne = tier === 2, w = arr(F(b) - F(a - 1), 4);
    return ex(donne ? 'Probabilité d\'un intervalle avec les cumulées' : 'Probabilité d\'un intervalle à la calculatrice', 'Utiliser les probabilités cumulées', donne ? `${d}. Le nombre $X$ de ${c} suit la loi $\\mathcal{B}(${n} ; ${nb(p)})$. La calculatrice donne :\n\n| $k$ | ${[a - 1, a, b - 1, b].filter((x, i, l) => l.indexOf(x) === i).map((k) => `$${k}$`).join(' | ')} |\n|${' --- |'.repeat(1 + new Set([a - 1, a, b - 1, b]).size)}\n| $P(X \\leq k)$ | ${[a - 1, a, b - 1, b].filter((x, i, l) => l.indexOf(x) === i).map((k) => `$${nb(F(k))}$`).join(' | ')} |\n\n**Calcule $P(${a} \\leq X \\leq ${b})$ avec ces valeurs, sans arrondir.**` : `${d}, de façon indépendante. La probabilité d'un succès est $${nb(p)}$ ; $X$ est le nombre de ${c}.\n\n**Calcule $P(${a} \\leq X \\leq ${b})$.**${calc(3)}`, donne ? w : arr(v, 3),
      `De « au plus $${b}$ », il faut retirer les valeurs trop petites. Lesquelles ?`, `$P(${a} \\leq X \\leq ${b}) = P(X \\leq ${b}) - P(X \\leq ${a - 1})$ : la valeur $${a}$ doit rester.`,
      `$P(${a} \\leq X \\leq ${b}) = P(X \\leq ${b}) - P(X \\leq ${a - 1}) ${donne ? '=' : '\\approx'} ${nb(F(b))} - ${nb(F(a - 1))} ${donne ? '=' : '\\approx'} ${nb(donne ? w : arr(v, 3))}$.\n\nSoustraire $P(X \\leq ${a})$ retirerait à tort la valeur $${a}$.`);
  };
  const jugerBinom = (tier) => {
    let n, p, k; do { n = pick([5, 6, 8, 10, 20]); p = pick([0.1, 0.2, 0.3, 0.4]); k = rnd(1, 3); } while (!clair(bin(n, p, k), 3) || !clair(1 - (1 - p) ** n, 3) || arr(1 - (1 - p) ** n, 3) === 1 || !clair(p ** k * (1 - p) ** (n - k), 3) || !clair(n * p ** k, 3));
    const [d, c] = sac(n), E = arr(n * p, 4), V = arr(n * p * (1 - p), 4);
    return juger('Loi binomiale : juger des calculs', 'Contrôler des calculs de loi binomiale', `${d}, de façon indépendante. Le nombre $X$ de ${c} suit la loi $\\mathcal{B}(${n} ; ${nb(p)})$. Les valeurs approchées sont données au millième. Calculatrice utile.`,
      () => [
        C((y) => `$P(X = ${k}) \\approx ${y}$`, arr(bin(n, p, k), 3), [arr(p ** k * (1 - p) ** (n - k), 3), arr(cum(n, p, 0, k), 3)].filter((x) => x > 0 && x < 1), `$\\dbinom{${n}}{${k}} \\times ${nb(p)}${k > 1 ? `^{${k}}` : ''} \\times ${nb(1 - p)}^{${n - k}} \\approx ${nb(arr(bin(n, p, k), 3))}$.`),
        C((y) => `$P(X \\geq 1) \\approx ${y}$`, arr(1 - (1 - p) ** n, 3), [arr((1 - p) ** n, 3), arr(1 - p ** n, 3)].filter((x) => x > 0 && x < 1), `$1 - P(X = 0) = 1 - ${nb(1 - p)}^{${n}} \\approx ${nb(arr(1 - (1 - p) ** n, 3))}$.`),
        C((y) => `$E(X) = ${y}$`, E, [V, arr(n * (1 - p), 4)], `$E(X) = np = ${n} \\times ${nb(p)} = ${nb(E)}$.`),
        C((y) => `La variance de $X$ est $${y}$.`, V, [E, arr(E * E, 4), arr(n * p * p, 4)], `$np(1 - p) = ${nb(E)} \\times ${nb(1 - p)} = ${nb(V)}$.`),
        P(`Le nombre d'échecs suit la loi $\\mathcal{B}(${n} ; ${nb(1 - p)})$.`, true, `C'est la même expérience, où l'on compte l'autre issue, de probabilité $1 - ${nb(p)} = ${nb(1 - p)}$.`),
        P('$X$ prend toujours une valeur proche de son espérance.', false, 'L\'espérance est une moyenne sur un grand nombre d\'expériences : pour une seule, des valeurs éloignées sont possibles.'),
        P(`$P(X \\leq ${k}) = 1 - P(X \\geq ${k})$`, false, `Le contraire de $X \\leq ${k}$ est $X \\geq ${k + 1}$ : la valeur $${k}$ serait comptée des deux côtés.`)
      ], 'Repère $n$ et $p$, puis refais chaque calcul.', '$P(X = k) = \\dbinom{n}{k}p^{k}(1 - p)^{n - k}$ ; $E(X) = np$ ; $V(X) = np(1 - p)$.', tier === 2 ? 4 : 5);
  };
  const jugerSituations = () => juger('Loi binomiale ou non : juger des situations', 'Reconnaître les conditions d\'une loi binomiale', 'Dans chaque situation, $X$ suit-elle une loi binomiale ? Une proposition est juste si **oui**.',
    () => [
      P('On lance $10$ fois un dé équilibré ; $X$ est le nombre de six.', true, '$10$ répétitions identiques et indépendantes, deux issues : six ou non.'),
      P('Le même test, dont la fiabilité est constante, est fait sur $50$ personnes choisies au hasard dans tout le pays ; $X$ est le nombre de tests positifs.', true, 'La population est très grande : les tirages se comportent comme des répétitions indépendantes.'),
      P('Une naissance donne une fille avec une probabilité constante ; $X$ est le nombre de filles parmi $20$ naissances sans lien entre elles.', true, 'Nombre de répétitions fixé, probabilité constante, indépendance.'),
      P('Deux parents porteurs sains d\'une même maladie récessive ont $4$ enfants ; $X$ est le nombre d\'enfants atteints, chacun ayant la probabilité $\\dfrac{1}{4}$ de l\'être.', true, 'À chaque naissance, le tirage recommence avec la même probabilité, sans mémoire.'),
      P('Un patient répond au hasard à $12$ questions à trois choix, dont un seul est juste ; $X$ est le nombre de bonnes réponses.', true, '$12$ répétitions indépendantes, de probabilité $\\dfrac{1}{3}$.'),
      P('Dans une chambre de $4$ patients, $X$ est le nombre de patients contaminés par une grippe qui se transmet entre eux.', false, 'La contamination de l\'un change la probabilité pour les autres : pas d\'indépendance.'),
      P('On fait passer des patients jusqu\'au premier test positif ; $X$ est le nombre de patients testés.', false, 'Le nombre de répétitions n\'est pas fixé à l\'avance.'),
      P('Dans un groupe de $10$ personnes, dont $3$ sont allergiques, on en choisit $4$ différentes ; $X$ est le nombre d\'allergiques.', false, 'Sans remise dans un petit groupe, la probabilité change à chaque tirage.'),
      P('On mesure la température de $20$ patients ; $X$ est la température moyenne.', false, '$X$ n\'est pas un nombre de succès.'),
      P('On compte le nombre $X$ d\'appels reçus par un service d\'urgence en une heure.', false, 'Il n\'y a pas un nombre fixé de répétitions à deux issues.'),
      P('$30$ patients d\'âges très différents reçoivent un traitement dont l\'efficacité dépend de l\'âge ; $X$ est le nombre de guérisons.', false, 'La probabilité de succès n\'est pas la même pour tous.')
    ], 'Vérifie quatre conditions : nombre de répétitions fixé, deux issues, même probabilité, indépendance.', 'Une contagion, un tirage sans remise dans un petit groupe ou un arrêt au premier succès font échouer une condition.');
  const chaineBinom = () => {
    let n, p, k, a, b, c; do { n = pick([4, 5, 6, 8, 10]); p = pick([0.1, 0.2, 0.3, 0.4]); k = 2; a = arr(p ** 2, 4); b = arr((1 - p) ** (n - 2), 4); c = comb(n, 2); } while (!clair((1 - p) ** (n - 2), 4) || !clair((1 - p) ** n, 4) || !clair(c * a * b, 3) || !clair(c * a * arr((1 - p) ** n, 4), 3) || !clair(n * a * b, 3) || !clair(a * b, 3));
    const [d, x] = sac(n);
    return travail({
      sujet: 'loi binomiale', corriger: Math.random() < 0.5 && '**Quelle est la bonne probabilité ?**\n\n*Calculatrice utile. Arrondir au millième.*',
      intro: `${d}, de façon indépendante. La probabilité d'un succès est $${nb(p)}$. On calcule la probabilité d'avoir exactement $2$ ${x}.`,
      etapes: [
        { juste: () => c, faux: () => n, dire: (v, f) => (f ? `nombre de chemins : $${v[0]}$` : `nombre de chemins : $\\dbinom{${n}}{2} = ${v[0]}$`), pourquoi: `Il faut choisir $2$ places parmi $${n}$ : il y a $\\dbinom{${n}}{2} = ${c}$ façons.` },
        { juste: () => a, dire: (v) => `$2$ succès : $${nb(p)}^{2} = ${nb(v[1])}$` },
        { juste: () => b, faux: () => arr((1 - p) ** n, 4), dire: (v, f) => `$${f ? n : n - 2}$ échecs : $${nb(1 - p)}^{${f ? n : n - 2}} \\approx ${nb(v[2])}$`, pourquoi: `Avec $2$ succès sur $${n}$ répétitions, il y a $${n} - 2 = ${n - 2}$ échecs.` },
        { juste: (v) => arr(v[0] * v[1] * v[2], 3), faux: (v) => arr(v[1] * v[2], 3), dire: (v, f) => (f ? `probabilité : $${nb(v[1])} \\times ${nb(v[2])} \\approx ${nb(v[3])}$` : `probabilité : $${v[0]} \\times ${nb(v[1])} \\times ${nb(v[2])} \\approx ${nb(v[3])}$`), pourquoi: 'C\'est la probabilité d\'un seul chemin : il faut multiplier par le nombre de chemins.' }
      ],
      indice: `Compte les succès et les échecs : le total doit faire $${n}$.`, indice2: `$P(X = 2) = \\dbinom{${n}}{2} \\times ${nb(p)}^{2} \\times ${nb(1 - p)}^{${n - 2}}$.`
    });
  };
  const plage = () => {
    let n, p, E, sg; do { [n, p] = pick([[100, 0.2], [100, 0.5], [100, 0.1], [400, 0.5], [400, 0.1], [400, 0.2], [900, 0.5], [225, 0.2], [225, 0.1], [900, 0.1], [25, 0.2], [25, 0.5], [64, 0.5], [36, 0.5]]); E = n * p; sg = arr(Math.sqrt(n * p * (1 - p)), 4); } while (arr(sg, 2) !== sg);
    const bas = Math.random() < 0.5, [d, c] = sac(n);
    return ex('Plage habituelle d\'une loi binomiale', 'Utiliser l\'espérance et l\'écart type', `${d}, de façon indépendante ; la probabilité d'un succès est $${nb(p)}$. On considère comme habituel un nombre de ${c} compris entre $E(X) - 2\\sigma$ et $E(X) + 2\\sigma$.\n\n**Quelle est la borne ${bas ? 'inférieure' : 'supérieure'} de cette plage ?**`, bas ? E - 2 * sg : E + 2 * sg,
      'Calcule l\'espérance, puis la variance, puis l\'écart type.', '$E(X) = np$ et $\\sigma = \\sqrt{np(1 - p)}$ : n\'oublie pas la racine carrée.',
      `$E(X) = ${n} \\times ${nb(p)} = ${nb(E)}$.\n\n$V(X) = ${nb(E)} \\times ${nb(1 - p)} = ${nb(E * (1 - p))}$, donc $\\sigma = \\sqrt{${nb(E * (1 - p))}} = ${nb(sg)}$.\n\nPlage : de $${nb(E)} - 2 \\times ${nb(sg)} = ${nb(E - 2 * sg)}$ à $${nb(E)} + 2 \\times ${nb(sg)} = ${nb(E + 2 * sg)}$.\n\nUn résultat en dehors de cette plage est rare : il invite à vérifier la valeur de $p$.`);
  };
  const retrouverP = () => {
    let n, p, q; do { n = rnd(2, 4); p = pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6]); q = arr((1 - p) ** n, 6); } while (String(q).length > 7);
    const [d, evt] = pick([[`Un appareil de contrôle est utilisé $${n}$ fois de suite. La probabilité de ne détecter aucune anomalie`, 'l\'appareil détecte une anomalie'], [`$${n}$ patients reçoivent le même traitement. La probabilité qu'aucun n'ait d'effet indésirable`, 'le patient ait un effet indésirable'], [`On prélève $${n}$ échantillons d'une eau de grand volume. La probabilité qu'aucun ne soit contaminé`, 'l\'échantillon soit contaminé']]);
    return ex('Retrouver la probabilité d\'un succès', 'Résoudre un problème inverse', `${d} est $${nb(q)}$. Les ${n === 2 ? 'deux' : n === 3 ? 'trois' : 'quatre'} résultats sont indépendants et de même probabilité.\n\n**Pour un seul essai, quelle est la probabilité $p$ que ${evt} ?**`, p,
      `Exprime $P(X = 0)$ en fonction de $p$, avec $n = ${n}$.`, `$(1 - p)^{${n}} = ${nb(q)}$ : prends la racine ${n === 2 ? 'carrée' : n === 3 ? 'cubique' : 'quatrième'}.`,
      `$P(X = 0) = (1 - p)^{${n}} = ${nb(q)}$.\n\nComme $1 - p \\geq 0$ : $1 - p = ${nb(q)}^{1/${n}} = ${nb(1 - p)}$, car $${nb(1 - p)}^{${n}} = ${nb(q)}$.\n\nDonc $p = 1 - ${nb(1 - p)} = ${nb(p)}$. Diviser $1 - ${nb(q)}$ par $${n}$ serait faux : les probabilités se multiplient.`);
  };
  const surreservation = () => {
    let places, plus, p, v; do { places = pick([8, 10, 12, 15, 18]); plus = pick([1, 2]); p = pick([0.8, 0.85, 0.9]); v = cum(places + plus, p, places + 1, places + plus); } while (!clair(v, 3) || (places + plus) * p > places - 0.5);
    const n = places + plus;
    return ex('Surréserver des consultations', 'Calculer une probabilité dans une situation de décision', `Une consultation dispose de $${places}$ créneaux. Comme chaque patient se présente avec une probabilité de $${nb(p)}$, indépendamment des autres, on donne $${n}$ rendez-vous.\n\n**Quelle est la probabilité que trop de patients se présentent ?**${calc(3)}`, arr(v, 3),
      'Combien de patients présents faut-il pour dépasser les créneaux ?', `$X$, le nombre de patients présents, suit la loi $\\mathcal{B}(${n} ; ${nb(p)})$ ; on cherche $P(X > ${places})$.`,
      `$P(X > ${places}) = ${plus === 1 ? `P(X = ${n})` : `P(X = ${places + 1}) + P(X = ${n})`}$.\n\n${plus === 1 ? `$P(X = ${n}) = ${nb(p)}^{${n}} \\approx ${nb(arr(v, 3))}$.` : `$${n} \\times ${nb(p)}^{${n - 1}} \\times ${nb(1 - p)} + ${nb(p)}^{${n}} \\approx ${nb(arr(bin(n, p, n - 1), 4))} + ${nb(arr(p ** n, 4))}$, soit environ $${nb(arr(v, 3))}$.`}\n\nEn moyenne, $${n} \\times ${nb(p)} = ${nb(n * p)}$ patients se présentent : le dépassement est possible même si la moyenne est inférieure à $${places}$.`);
  };
  const plusProbable = () => {
    let n, p, t; do { n = rnd(8, 40); p = pick([0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.6, 0.7]); t = (n + 1) * p; } while (Math.abs(t - Math.round(t)) < 0.03);
    const k = Math.floor(t), [d, c] = sac(n);
    return ex('Nombre de succès le plus probable', 'Comparer les probabilités d\'une loi binomiale', `${d}, de façon indépendante. La probabilité d'un succès est $${nb(p)}$ ; $X$ est le nombre de ${c}.\n\n**Quelle est la valeur de $X$ la plus probable ?**\n\n*Calculatrice utile.*`, k,
      `Calcule l'espérance : la valeur la plus probable est tout près.`, 'Compare $P(X = k)$ pour les entiers voisins de l\'espérance.',
      `$E(X) = ${n} \\times ${nb(p)} = ${nb(n * p)}$.\n\nÀ la calculatrice : ${[k - 1, k, k + 1].filter((x) => x >= 0 && x <= n).map((x) => `$P(X = ${x}) \\approx ${nb(arr(bin(n, p, x), 4))}$`).join(' ; ')}.\n\nLa plus grande est $P(X = ${k})$.${Number.isInteger(arr(n * p, 6)) ? '' : ' L\'espérance n\'est pas entière : elle n\'est donc pas une valeur possible de $X$.'}`, { placeholder: 'Un entier' });
  };

  // ===================================================================== sante-10 : statistiques descriptives
  const VARS = [['glycémie à jeun', 'mg/dL', 70, 5], ['tension systolique', 'mmHg', 100, 5], ['fréquence cardiaque', 'battements par minute', 50, 5], ['durée d\'attente', 'min', 10, 5], ['durée de séjour', 'jours', 2, 1]];
  /** Cinq valeurs rangées (min, Q1, médiane, Q3, max), multiples du pas */
  const cinq = (dep, pas) => { let x = dep + pas * rnd(0, 2); return [0, 1, 2, 3, 4].map((i) => (x += i ? pas * rnd(1, 3) : 0)); };
  const boites = (series, pas, unit) => {
    const m0 = Math.min(...series.map((x) => x[1][0])) - pas, m1 = Math.max(...series.map((x) => x[1][4])) + pas, X = (v) => 40 + (v - m0) / (m1 - m0) * 380, h = 60 * series.length + 45; let b = '';
    for (let v = m0; v <= m1 + 1e-9; v += pas) b += L(X(v), 12, X(v), h - 38, { c: SOFT, w: 0.5 }) + (Math.round((v - m0) / pas) % 2 && m1 - m0 > 9 * pas ? '' : T(X(v), h - 20, dec(v), { s: 12, c: SOFT }));
    series.forEach(([n, q], i) => { const y = 45 + 60 * i; b += T(38, y + 5, n, { a: 'end', s: 14 }) + L(X(q[0]), y, X(q[1]), y) + L(X(q[3]), y, X(q[4]), y) + L(X(q[0]), y - 9, X(q[0]), y + 9) + L(X(q[4]), y - 9, X(q[4]), y + 9) + `<rect x="${R1(X(q[1]))}" y="${y - 17}" width="${R1(X(q[3]) - X(q[1]))}" height="34" fill="${i ? ROUGE : BLEU}" fill-opacity="0.2" stroke="${INK}" stroke-width="1.5"/>` + L(X(q[2]), y - 17, X(q[2]), y + 17, { w: 3 }); });
    return svg(440, h, `Diagramme${series.length > 1 ? 's' : ''} en boîte (${unit}). ${series.map(([n, q]) => `${n ? `Série ${n} : ` : ''}minimum ${dec(q[0])}, premier quartile ${dec(q[1])}, médiane ${dec(q[2])}, troisième quartile ${dec(q[3])}, maximum ${dec(q[4])}`).join('. ')}.`, b + T(430, h - 3, unit, { a: 'end', s: 12 }));
  };
  const partBoite = (tier) => {
    const [v, u, dep, pas] = pick(VARS), q = cinq(dep, pas), i = rnd(0, 2), j = rnd(i + 1, 4), p = 25 * (j - i);
    if (p === 100) return partBoite(tier);
    const f = boites([['', q]], pas, u), ph = i === 0 ? `inférieure ou égale à $${q[j]}$` : j === 4 ? `supérieure ou égale à $${q[i]}$` : `comprise entre $${q[i]}$ et $${q[j]}$`;
    if (tier === 1) return ex('Part des patients lue sur une boîte', 'Interpréter un diagramme en boîte', `Le diagramme en boîte résume la ${v} (en ${u}) d'un grand groupe de patients.${f}**Environ quel pourcentage des patients a une valeur ${ph} ?**`, p,
      'Repère à quelles parties de la boîte et des moustaches correspondent ces valeurs.', 'Chacune des quatre parties (moustache, moitié de boîte, moitié de boîte, moustache) contient environ $25$ % des patients, quelle que soit sa longueur.',
      `Lecture : minimum $${q[0]}$, $Q_1 = ${q[1]}$, médiane $${q[2]}$, $Q_3 = ${q[3]}$, maximum $${q[4]}$.\n\nL'intervalle demandé couvre $${j - i}$ partie${s(j - i)} sur $4$ : environ $${j - i} \\times 25 = ${p}$ % des patients.\n\nUne partie longue ne contient pas plus de patients : ses valeurs sont seulement plus dispersées.`);
    const N = 4 * rnd(15, 100);
    return ex('Effectif estimé à partir d\'une boîte', 'Exploiter un diagramme en boîte', `Le diagramme en boîte résume la ${v} (en ${u}) de $${N}$ patients.${f}**Environ combien de patients ont une valeur ${ph} ?**`, N * p / 100,
      `Quelle part des patients se trouve dans cette zone du diagramme ?`, 'Chaque partie du diagramme contient environ un quart de l\'effectif.',
      `$${q[i]}$ est ${['le minimum', 'le premier quartile', 'la médiane'][i]} et $${q[j]}$ est ${['', 'le premier quartile', 'la médiane', 'le troisième quartile', 'le maximum'][j]} : la zone contient environ $${p}$ % des patients.\n\n$${nb(p / 100)} \\times ${N} = ${N * p / 100}$ patients.`);
  };
  const tabEff = () => {
    const [nom, vals, u] = pick([['Nombre de prises oubliées en un mois', [0, 1, 2, 3, 4], 'prises oubliées'], ['Nombre de grossesses', [0, 1, 2, 3, 4], 'grossesses'], ['Durée de séjour, en jours', [2, 3, 4, 5, 6], 'jours'], ['Score de douleur', [1, 2, 3, 4, 5], 'points']]);
    return { nom, vals, u, eff: vals.map(() => rnd(2, 15)) };
  };
  const tableau = (a, la, b, lb) => `| ${la} | ${a.map((x) => `$${x}$`).join(' | ')} |\n|${' --- |'.repeat(a.length + 1)}\n| ${lb} | ${b.map((x) => `$${x}$`).join(' | ')} |`;
  const moyenneTab = () => {
    let t, N, S; do { t = tabEff(); N = t.eff.reduce((a, b) => a + b, 0); S = t.vals.reduce((a, v, i) => a + v * t.eff[i], 0); } while (arr(S / N, 2) !== G.roundNum(S / N, 8));
    return ex('Moyenne d\'un tableau d\'effectifs', 'Calculer une moyenne pondérée', `${tableau(t.vals, t.nom, t.eff, 'Nombre de patients')}\n\n**Quelle est la moyenne de cette série ?**`, S / N,
      'Chaque valeur compte autant de fois que son effectif.', 'Somme des produits valeur $\\times$ effectif, divisée par l\'effectif total.',
      `Somme : $${t.vals.map((v, i) => `${v} \\times ${t.eff[i]}`).join(' + ')} = ${S}$.\n\nEffectif total : $${t.eff.join(' + ')} = ${N}$.\n\nMoyenne : $\\dfrac{${S}}{${N}} = ${nb(S / N)}$ ${t.u}. On divise par le nombre de patients, pas par le nombre de colonnes.`);
  };
  const rangQuartile = () => {
    const N = rnd(18, 150), k = pick([1, 3]), r0 = Math.ceil(k * N / 4 - 1e-9);
    return ex('Rang d\'un quartile', 'Déterminer la position d\'un quartile', `On range dans l'ordre croissant les glycémies de $${N}$ patients. Le ${k === 1 ? 'premier' : 'troisième'} quartile est la plus petite valeur telle qu'au moins $${25 * k}$ % des valeurs lui soient inférieures ou égales.\n\n**Quel est le rang de la valeur qui donne le ${k === 1 ? 'premier' : 'troisième'} quartile ?**\n\n*Répondre par un entier.*`, r0,
      `Combien de valeurs représentent au moins $${25 * k}$ % des $${N}$ valeurs ?`, `Calcule $\\dfrac{${k === 1 ? N : `3 \\times ${N}`}}{4}$, puis arrondis à l'entier supérieur si nécessaire.`,
      `$\\dfrac{${k === 1 ? N : `3 \\times ${N}`}}{4} = ${nb(k * N / 4)}$.\n\n${(k * N) % 4 ? `Ce n'est pas un entier : on prend l'entier supérieur, $${r0}$.` : `C'est un entier : le rang est $${r0}$.`}\n\nLe quartile est la valeur de ce rang dans la série rangée, et non le rang lui-même.`, { placeholder: 'Un entier' });
  };
  const jugerBoites = (tier) => {
    const [v, u, dep, pas] = pick(VARS); let A, B; do { A = cinq(dep, pas); B = cinq(dep, pas); } while (A[2] === B[2] || A[3] - A[1] === B[3] - B[1] || A[4] - A[0] === B[4] - B[0]);
    const ea = A[3] - A[1], eb = B[3] - B[1], seuil = pick([A[1], A[3]]);
    return juger('Deux boîtes : juger une comparaison', 'Comparer deux séries à partir de leurs boîtes', `Les diagrammes résument la ${v} (en ${u}) de deux groupes de patients, A et B, de même effectif.${boites([['A', A], ['B', B]], pas, u)}`,
      () => [
        P(`La médiane du groupe A est supérieure à celle du groupe B.`, A[2] > B[2], `Médianes : $${A[2]}$ pour A et $${B[2]}$ pour B.`),
        P(`L'écart interquartile est plus grand dans le groupe A.`, ea > eb, `A : $${A[3]} - ${A[1]} = ${ea}$ ; B : $${B[3]} - ${B[1]} = ${eb}$.`),
        C((y) => `L'étendue du groupe B est de $${y}$ ${u}.`, B[4] - B[0], [eb, A[4] - A[0]], `$${B[4]} - ${B[0]} = ${B[4] - B[0]}$.`),
        C((y) => `Dans le groupe A, environ $${y}$ % des patients ont une valeur inférieure ou égale à $${seuil}$.`, seuil === A[1] ? 25 : 75, seuil === A[1] ? [50, 75] : [50, 25], `$${seuil}$ est le ${seuil === A[1] ? 'premier' : 'troisième'} quartile du groupe A.`),
        P(`Au moins la moitié des patients du groupe B ont une valeur inférieure ou égale à $${B[2]}$.`, true, `$${B[2]}$ est la médiane du groupe B.`),
        P(`Le diagramme permet d'affirmer que la moyenne du groupe A est de $${A[2]}$ ${u}.`, false, `$${A[2]}$ est la **médiane**. La boîte ne donne pas la moyenne.`),
        P(`Dans le groupe B, il y a plus de patients entre $Q_1$ et la médiane qu'entre la médiane et $Q_3$.`, false, 'Chacune de ces deux parties contient environ $25$ % des patients, quelle que soit sa longueur.')
      ], 'Lis d\'abord les cinq nombres de chaque boîte.', 'Écart interquartile : $Q_3 - Q_1$. Étendue : maximum $-$ minimum. Chaque partie contient environ un quart des patients.', tier === 2 ? 4 : 5);
  };
  const quartilesTab = (tier) => {
    let t, N, R, k, v; do { t = tabEff(); N = t.eff.reduce((a, b) => a + b, 0); k = tier === 2 ? pick([1, 3]) : 0; const val = (r0) => { let c = 0; return t.vals.find((x, i) => (c += t.eff[i]) >= r0); }; R = [Math.ceil(N / 4), Math.ceil(3 * N / 4)]; v = k ? val(k === 1 ? R[0] : R[1]) : val(R[1]) - val(R[0]); t.q = R.map(val); } while (!k && v < 1);
    let c = 0; const cc = t.eff.map((x) => (c += x));
    return ex(k ? 'Quartile d\'un tableau d\'effectifs' : 'Écart interquartile d\'un tableau d\'effectifs', 'Utiliser les effectifs cumulés', `${tableau(t.vals, t.nom, t.eff, 'Nombre de patients')}\n\n${k ? `Le ${k === 1 ? 'premier' : 'troisième'} quartile est la plus petite valeur telle qu'au moins $${25 * k}$ % des valeurs lui soient inférieures ou égales.` : '$Q_1$ et $Q_3$ sont les plus petites valeurs telles qu\'au moins $25$ % et $75$ % des valeurs leur soient inférieures ou égales.'}\n\n**Quel est ${k ? `le ${k === 1 ? 'premier' : 'troisième'} quartile` : 'l\'écart interquartile'} de cette série ?**`, v,
      'Calcule l\'effectif total et les effectifs cumulés croissants.', k ? `Le quartile est la valeur de rang $\\dfrac{${k === 1 ? '' : '3'}N}{4}$, arrondi à l'entier supérieur.` : 'Cherche $Q_1$ (rang $\\frac{N}{4}$) et $Q_3$ (rang $\\frac{3N}{4}$), arrondis à l\'entier supérieur, puis soustrais.',
      `Effectif total : $N = ${N}$. Effectifs cumulés : $${cc.join('$, $')}$.\n\n${k !== 3 ? `$Q_1$ : rang $${R[0]}$ (car $\\frac{${N}}{4} = ${nb(N / 4)}$), donc $Q_1 = ${t.q[0]}$.\n\n` : ''}${k !== 1 ? `$Q_3$ : rang $${R[1]}$ (car $\\frac{3 \\times ${N}}{4} = ${nb(3 * N / 4)}$), donc $Q_3 = ${t.q[1]}$.\n\n` : ''}${k ? 'On lit la première valeur dont l\'effectif cumulé atteint ce rang.' : `Écart interquartile : $${t.q[1]} - ${t.q[0]} = ${v}$ ${t.u}.`}`);
  };
  const moyenneDiag = () => {
    let e, N, S; do { e = [0, 1, 2, 3, 4].map(() => rnd(1, 10)); N = e.reduce((a, b) => a + b, 0); S = e.reduce((a, x, i) => a + i * x, 0); } while (arr(S / N, 2) !== G.roundNum(S / N, 8));
    const g = repere(5, 1, 10, 1, 'nombre d\'épisodes', 'patients'); let b = '';
    for (let y = 0; y <= 10; y++) b += L(g.X(0), g.Y(y), g.X(5), g.Y(y), { c: SOFT, w: 0.5 }) + T(g.X(0) - 6, g.Y(y) + 4.5, y, { a: 'end', s: 12, c: SOFT });
    e.forEach((y, i) => { b += `<rect x="${R1(g.X(i + 0.25))}" y="${R1(g.Y(y))}" width="${R1(g.X(0.5) - g.X(0))}" height="${R1(g.Y(0) - g.Y(y))}" fill="${BLEU}" fill-opacity="0.75"/>` + T(g.X(i + 0.5), g.Y(0) + 17, i); });
    b += L(g.X(0), g.Y(0), g.X(5), g.Y(0)) + T(g.X(5), g.Y(0) + 36, 'nombre d\'épisodes', { a: 'end' }) + T(12, 16, 'patients', { a: 'start' });
    return ex('Moyenne lue sur un diagramme', 'Calculer une moyenne à partir d\'un graphique', `Le diagramme donne le nombre de patients selon leur nombre d'épisodes de migraine en un mois.${svg(g.w, g.h, `Diagramme en barres. ${e.map((y, i) => `${i} épisode${s(i)} : ${y} patient${s(y)}`).join(' ; ')}.`, b)}**Quel est le nombre moyen d'épisodes par patient ?**`, S / N,
      'La hauteur d\'une barre est un nombre de patients.', 'Calcule le nombre total d\'épisodes, puis divise par le nombre total de patients.',
      `Patients : $${e.join(' + ')} = ${N}$.\n\nÉpisodes : $${e.map((y, i) => `${i} \\times ${y}`).join(' + ')} = ${S}$.\n\nMoyenne : $\\dfrac{${S}}{${N}} = ${nb(S / N)}$ épisode${s(S / N)} par patient.`);
  };
  const corrigerValeur = () => {
    let n, m, a, b, v; do { n = pick([10, 20, 25, 40, 50]); m = rnd(80, 140); a = rnd(150, 260); b = rnd(70, 140); v = m + (b - a) / n; } while (arr(v, 2) !== G.roundNum(v, 8));
    return ex('Corriger une erreur de saisie', 'Recalculer une moyenne', `La moyenne de $${n}$ mesures de tension est de $${m}$ mmHg. On s'aperçoit qu'une valeur a été mal saisie : on a écrit $${a}$ au lieu de $${b}$.\n\n**Quelle est la vraie moyenne, en mmHg ?**`, v,
      'De combien la somme des mesures change-t-elle ?', `La somme était $${n} \\times ${m}$. Retire $${a}$, ajoute $${b}$, puis divise de nouveau par $${n}$.`,
      `Somme saisie : $${n} \\times ${m} = ${nb(n * m)}$.\n\nSomme juste : $${nb(n * m)} - ${a} + ${b} = ${nb(n * m - a + b)}$.\n\nMoyenne : $\\dfrac{${nb(n * m - a + b)}}{${n}} = ${nb(v)}$ mmHg.\n\nLa médiane, elle, aurait très peu changé, ou pas du tout : elle est moins sensible à une valeur aberrante.`);
  };
  const chaineMoy = (tier) => {
    let t, N, S; do { t = tabEff(); N = t.eff.reduce((a, b) => a + b, 0); S = t.vals.reduce((a, v, i) => a + v * t.eff[i], 0); } while (!clair(S / N, 2) || !clair(S / 5, 2) || !clair(t.vals.reduce((a, b) => a + b, 0) / N, 2) || S === N || !clair((S + 0) / (N - t.eff[0]), 2));
    const sv = t.vals.reduce((a, b) => a + b, 0);
    return travail({
      sujet: 'moyenne pondérée', corriger: tier === 3 && Math.random() < 0.5 && '**Quelle est la bonne moyenne, arrondie au centième ?**',
      intro: `${tableau(t.vals, t.nom, t.eff, 'Nombre de patients')}\n\nOn calcule la moyenne de cette série.`,
      etapes: [
        { juste: () => S, faux: () => sv, dire: (v, f) => (f ? `somme : $${t.vals.join(' + ')} = ${v[0]}$` : `somme : $${t.vals.map((x, i) => `${x} \\times ${t.eff[i]}`).join(' + ')} = ${v[0]}$`), pourquoi: 'Chaque valeur doit être multipliée par le nombre de patients concernés.' },
        { juste: () => N, faux: () => 5, dire: (v, f) => (f ? 'on divise par le nombre de valeurs différentes : $5$' : `on divise par l'effectif total : $${t.eff.join(' + ')} = ${v[1]}$`), pourquoi: `On compte des **patients** : il faut diviser par l'effectif total, $${N}$.` },
        { juste: (v) => arr(v[0] / v[1], 2), faux: (v) => arr(v[1] / v[0], 2), dire: (v, f) => `moyenne : $${f ? `${v[1]} \\div ${v[0]}` : `${v[0]} \\div ${v[1]}`} ${eg(f ? v[1] / v[0] : v[0] / v[1], 2)}$`, pourquoi: 'On divise la somme par l\'effectif, et non l\'inverse.' }
      ],
      indice: 'Combien de patients y a-t-il en tout ?', indice2: 'Moyenne $= \\dfrac{\\text{somme des produits valeur} \\times \\text{effectif}}{\\text{effectif total}}$.',
      controle: `La moyenne doit être comprise entre $${t.vals[0]}$ et $${t.vals[4]}$, et proche des valeurs les plus fréquentes.`
    });
  };
  const medianeInterp = () => {
    let e, N, i, c, v; const h = pick([5, 10, 20]), dep = pick(h === 20 ? [0, 20] : [20, 30, 40, 50, 60]); do { e = [0, 1, 2, 3].map(() => rnd(3, 30)); N = e.reduce((a, b) => a + b, 0); c = 0; i = 0; while (c + e[i] < N / 2) c += e[i++]; v = dep + h * i + h * (N / 2 - c) / e[i]; } while (!clair(v, 1) || N / 2 === c + e[i]);
    const b = [0, 1, 2, 3, 4].map((k) => dep + h * k);
    return ex('Médiane d\'une série groupée en classes', 'Estimer une médiane par interpolation', `Âge de $${N}$ patients :\n\n| Âge | ${e.map((_, k) => `$[${b[k]} ; ${b[k + 1]}[$`).join(' | ')} |\n| --- | --- | --- | --- | --- |\n| Effectif | ${e.map((x) => `$${x}$`).join(' | ')} |\n\nOn suppose les patients régulièrement répartis dans chaque classe.\n\n**Quel âge médian obtient-on par interpolation ?**${calc(1)}`, arr(v, 1),
      `Dans quelle classe se trouve le patient qui partage l'effectif en deux, à $${nb(N / 2)}$ ?`, 'Dans la classe médiane, avance en proportion : (effectif manquant $\\div$ effectif de la classe) $\\times$ amplitude.',
      `$\\dfrac{${N}}{2} = ${nb(N / 2)}$. Effectif cumulé avant la classe $[${b[i]} ; ${b[i + 1]}[$ : $${c}$ ; après : $${c + e[i]}$. C'est la classe médiane.\n\nIl manque $${nb(N / 2)} - ${c} = ${nb(N / 2 - c)}$ patients sur les $${e[i]}$ de la classe.\n\nMédiane : $${b[i]} + \\dfrac{${nb(N / 2 - c)}}{${e[i]}} \\times ${h} \\approx ${nb(arr(v, 1))}$ ans.`);
  };
  const effManquant = () => {
    let v, e, k, x, S, N, m; do { v = [0, 1, 2, 3]; e = v.map(() => rnd(2, 20)); k = rnd(0, 3); x = e[k]; N = e.reduce((a, b) => a + b, 0); S = v.reduce((a, y, i) => a + y * e[i], 0); m = S / N; } while (arr(m, 2) !== G.roundNum(m, 8) || Math.abs(m - k) < 0.2 || /1$/.test(txt(m)) || /1$/.test(txt(m - k)));
    const N0 = N - x, S0 = S - k * x;
    return ex('Retrouver un effectif effacé', 'Mettre un problème de moyenne en équation', `Nombre de consultations par patient en un trimestre. Un effectif est effacé ; on le note $x$.\n\n${tableau(v, 'Consultations', e.map((y, i) => (i === k ? 'x' : y)), 'Patients')}\n\nLa moyenne est de $${nb(m)}$ consultation${s(m)} par patient.\n\n**Combien vaut $x$ ?**`, x,
      'Écris la moyenne en fonction de $x$, au numérateur et au dénominateur.', `$\\dfrac{${S0}${k ? ` + ${k === 1 ? '' : k}x` : ''}}{${N0} + x} = ${nb(m)}$.`,
      `Total des consultations : $${S0}${k ? ` + ${k === 1 ? '' : k}x` : ''}$. Nombre de patients : $${N0} + x$.\n\n$${S0}${k ? ` + ${k === 1 ? '' : k}x` : ''} = ${nb(m)}(${N0} + x) = ${nb(m * N0)} + ${m === 1 ? '' : nb(m)}x$.\n\nEn regroupant : $${k > m ? `${nb(k - m)}x = ${nb(m * N0 - S0)}` : `${nb(m - k)}x = ${nb(S0 - m * N0)}`}$, donc $x = ${x}$.\n\n**Contrôle.** $\\dfrac{${S}}{${N}} = ${nb(m)}$.`, { placeholder: 'Un entier' });
  };
  const groupeInconnu = () => {
    let a, b, m, n1, n2; do { a = rnd(20, 60); b = a + rnd(5, 25); n1 = 10 * rnd(2, 12); n2 = 10 * rnd(2, 12); m = (n1 * a + n2 * b) / (n1 + n2); } while (arr(m, 1) !== G.roundNum(m, 8) || n1 === n2);
    return ex('Retrouver l\'effectif d\'un groupe', 'Exploiter la moyenne de deux groupes réunis', `Une étude réunit deux groupes. Le groupe A compte $${n1}$ patients, d'âge moyen $${a}$ ans. L'âge moyen du groupe B est de $${b}$ ans. L'âge moyen de l'ensemble est de $${nb(m)}$ ans.\n\n**Combien de patients le groupe B compte-t-il ?**`, n2,
      'Note $n$ l\'effectif du groupe B et écris la somme de tous les âges de deux façons.', `$${n1} \\times ${a} + ${b}n = ${nb(m)}(${n1} + n)$.`,
      `$${nb(n1 * a)} + ${b}n = ${nb(n1 * m)} + ${nb(m)}n$, donc $${nb(b - m)}n = ${nb(n1 * (m - a))}$ et $n = \\dfrac{${nb(n1 * (m - a))}}{${nb(b - m)}} = ${n2}$.\n\n**Contrôle.** La moyenne d'ensemble est plus proche de celle du groupe le plus nombreux : ici, le groupe ${n2 > n1 ? 'B' : 'A'}.`, { placeholder: 'Un entier' });
  };
  const jugerTransfo = () => {
    const m = pick([36, 37, 38, 40]), sg = pick([0.4, 0.5, 0.6, 0.8]), a = pick([1.8, 2, 0.5, 10]), b = pick([32, 5, 20]), n = pick([20, 30, 50]);
    return juger('Moyenne et écart type : juger des transformations', 'Prévoir l\'effet d\'une transformation', `Une série de $${n}$ mesures $x_i$ a pour moyenne $${m}$ et pour écart type $${nb(sg)}$. On transforme chaque mesure en $y_i = ${nb(a)}x_i + ${b}$.`,
      () => [
        C((y) => `La moyenne des $y_i$ est $${y}$.`, a * m + b, [a * m, m + b, a * (m + b)], `La moyenne suit la même formule : $${nb(a)} \\times ${m} + ${b} = ${nb(a * m + b)}$.`),
        C((y) => `L'écart type des $y_i$ est $${y}$.`, a * sg, [a * sg + b, sg, a * a * sg], `Ajouter $${b}$ ne change pas les écarts ; multiplier par $${nb(a)}$ les multiplie par $${nb(a)}$ : $${nb(a)} \\times ${nb(sg)} = ${nb(a * sg)}$.`),
        C((y) => `La variance des $y_i$ est $${y}$.`, a * a * sg * sg, [a * sg * sg, a * sg], `$V = (${nb(a * sg)})^{2} = ${nb(a * a * sg * sg)}$.`),
        P(`La médiane des $y_i$ est ${`$${nb(a)}$`} fois celle des $x_i$, augmentée de $${b}$.`, true, `La transformation est croissante : elle garde l'ordre des mesures, donc la valeur du milieu.`),
        P(`Si on ajoute une mesure égale à $${m}$ à la série des $x_i$, l'écart type des $x_i$ augmente.`, false, 'La nouvelle mesure est égale à la moyenne : son écart est nul, l\'écart type diminue.'),
        P(`Si on ajoute une mesure égale à $${m}$ à la série des $x_i$, leur moyenne ne change pas.`, true, `$\\dfrac{${n} \\times ${m} + ${m}}{${n + 1}} = ${m}$.`),
        P('L\'écart interquartile des $y_i$ est égal à celui des $x_i$.', false, `Il est multiplié par $${nb(a)}$, comme toutes les mesures de dispersion.`)
      ], 'Sépare l\'effet de l\'addition et celui de la multiplication.', 'Pour $y = ax + b$ avec $a > 0$ : $\\bar{y} = a\\bar{x} + b$ et $\\sigma_y = a\\,\\sigma_x$.');
  };

  // ===================================================================== sante-11 : intégrales, aire sous la courbe
  const unTrapeze = () => {
    const h = pick([0.5, 1, 2, 3, 4, 6]), a = rnd(4, 30), b = rnd(1, 29);
    if (a === b) return unTrapeze();
    const t = rnd(1, 6), v = (a + b) / 2 * h;
    return ex('Aire d\'un seul trapèze', 'Calculer l\'aire d\'un trapèze', `À $t = ${t}$ h, la concentration d'un médicament est de $${a}$ mg/L ; à $t = ${nb(t + h)}$ h, elle est de $${b}$ mg/L.\n\n**Quelle est l'aire du trapèze correspondant, en mg·h/L ?**`, v,
      'Les deux concentrations sont les bases du trapèze ; sa hauteur est une durée.', 'Aire $=$ moyenne des deux bases $\\times$ hauteur.',
      `Durée : $${nb(t + h)} - ${t} = ${nb(h)}$ h. Moyenne des deux concentrations : $\\dfrac{${a} + ${b}}{2} = ${nb((a + b) / 2)}$ mg/L.\n\nAire : $${nb((a + b) / 2)} \\times ${nb(h)} = ${nb(v)}$ mg·h/L.`);
  };
  const aucC0k = () => {
    let C0, k; do { C0 = pick([4, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 40]); k = pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6]); } while (arr(C0 / k, 1) !== G.roundNum(C0 / k, 8));
    return ex('Aire totale d\'une élimination exponentielle', 'Utiliser la formule $\\dfrac{C_0}{k}$', `Après une injection intraveineuse, $C(t) = ${C0}\\,e^{-${nb(k)}t}$ (en mg/L, $t$ en heures).\n\n**Quelle est l'aire totale sous la courbe, de $0$ à l'infini, en mg·h/L ?**`, C0 / k,
      'Repère $C_0$ et $k$ dans l\'expression de $C(t)$.', 'Pour $C(t) = C_0\\,e^{-kt}$, l\'aire totale est $\\dfrac{C_0}{k}$.',
      `$C_0 = ${C0}$ et $k = ${nb(k)}$ : $\\text{AUC} = \\dfrac{${C0}}{${nb(k)}} = ${nb(C0 / k)}$ mg·h/L.\n\nLe signe « moins » appartient à l'exposant : $k$ est positif, et l'aire aussi.`);
  };
  const bioF = () => {
    const F = pick([20, 25, 30, 40, 50, 60, 65, 70, 75, 80, 90]), I = 20 * rnd(2, 15), O = I * F / 100;
    return ex('Biodisponibilité à dose égale', 'Comparer deux aires', `La même dose de médicament A donne une aire sous la courbe de $${I}$ mg·h/L par voie intraveineuse et de $${nb(O)}$ mg·h/L par voie orale.\n\n**Quelle est la biodisponibilité par voie orale, en pourcentage ?**`, F,
      'La voie intraveineuse est la référence : toute la dose arrive dans le sang.', '$F = \\dfrac{\\text{AUC}_{\\text{orale}}}{\\text{AUC}_{\\text{IV}}}$ à dose égale.',
      `$F = \\dfrac{${nb(O)}}{${I}} = ${nb(F / 100)}$, soit $${F}$ %.\n\nUne biodisponibilité ne peut pas dépasser $100$ % : si tu trouves plus, le quotient est inversé.`);
  };
  const aireBrisee = () => {
    let t, c, u, S; do { u = pick([1, 2, 5]); t = [0, 1, 2, 4, 8].map((x) => x); c = [0, rnd(2, 6), rnd(5, 8), rnd(3, 6), rnd(1, 2)].map((x) => x * u); S = 0; for (let i = 1; i < 5; i++) S += (c[i] + c[i - 1]) / 2 * (t[i] - t[i - 1]); } while (c[2] <= c[1] || c[3] >= c[2]);
    const g = repere(8, 1, 8 * u, u, 't (h)', 'C (mg/L)');
    return ex('Aire sous une ligne brisée', 'Appliquer la méthode des trapèzes sur une figure', `On a relié par des segments cinq mesures de concentration.${svg(g.w, g.h, `Ligne brisée passant par les points ${t.map((x, i) => `(${x} ; ${c[i]})`).join(', ')}. Le temps est en heures, la concentration en mg/L.`, g.b + `<path d="M${g.X(0)},${g.Y(0)} ${t.map((x, i) => `L${R1(g.X(x))},${R1(g.Y(c[i]))}`).join(' ')} L${g.X(8)},${g.Y(0)} Z" fill="${BLEU}" fill-opacity="0.15"/><path d="${t.map((x, i) => `${i ? 'L' : 'M'}${R1(g.X(x))},${R1(g.Y(c[i]))}`).join(' ')}" fill="none" stroke="${BLEU}" stroke-width="2.4"/>` + t.map((x, i) => dot(g.X(x), g.Y(c[i]))).join(''))}**Quelle est l'aire sous cette ligne entre $0$ et $8$ h, en mg·h/L ?**`, S,
      'Découpe la figure en quatre morceaux, un par segment. Les durées ne sont pas toutes égales.', 'Pour chaque morceau : moyenne des deux concentrations $\\times$ durée.',
      `${t.slice(1).map((x, i) => `De $${t[i]}$ à $${x}$ h : $\\dfrac{${c[i]} + ${c[i + 1]}}{2} \\times ${x - t[i]} = ${nb((c[i] + c[i + 1]) / 2 * (x - t[i]))}$.`).join('\n\n')}\n\nTotal : $${nb(S)}$ mg·h/L.`);
  };
  const clairance = () => {
    let D, A; do { D = pick([100, 200, 250, 300, 400, 500, 600, 800, 1000]); A = pick([20, 25, 40, 50, 80, 100, 125, 160, 200]); } while (arr(D / A, 2) !== G.roundNum(D / A, 8) || D / A > 25 || D / A < 1);
    return ex('Clairance après une injection', 'Relier dose, aire et clairance', `Une injection intraveineuse de $${nb(D)}$ mg de médicament A donne une aire sous la courbe de $${A}$ mg·h/L.\n\n**Quelle est la clairance, en L/h ?**`, D / A,
      'La clairance est un volume par unité de temps : quelle division donne des L/h ?', '$CL = \\dfrac{\\text{Dose}}{\\text{AUC}}$.',
      `$CL = \\dfrac{${nb(D)}}{${A}} = ${nb(D / A)}$ L/h.\n\n**Unités.** mg divisés par mg·h/L donnent bien des L/h : chaque heure, l'équivalent de $${nb(D / A)}$ L de sang est débarrassé du médicament.`);
  };
  const jugerAUC = (tier) => {
    let C0, k, D; do { C0 = pick([5, 8, 10, 12, 16, 20]); k = pick([0.1, 0.2, 0.25, 0.4, 0.5]); D = pick([100, 200, 400, 500]); } while (arr(C0 / k, 1) !== G.roundNum(C0 / k, 8) || arr(D * k / C0, 2) !== G.roundNum(D * k / C0, 8));
    const A = C0 / k, T = arr(Math.log(2) / k, 1);
    return juger('Aire sous la courbe : juger des affirmations', 'Interpréter une aire sous la courbe', `Après l'injection intraveineuse de $${D}$ mg de médicament A, $C(t) = ${C0}\\,e^{-${nb(k)}t}$ (en mg/L, $t$ en heures).`,
      () => [
        C((y) => `L'aire totale sous la courbe est de $${y}$ mg·h/L.`, A, [C0 * k, D / C0], `$\\dfrac{C_0}{k} = \\dfrac{${C0}}{${nb(k)}} = ${nb(A)}$.`),
        C((y) => `La clairance est de $${y}$ L/h.`, D / A, [A / D, D / C0], `$\\dfrac{\\text{Dose}}{\\text{AUC}} = \\dfrac{${D}}{${nb(A)}} = ${nb(D / A)}$.`),
        P('Si on double la dose, l\'aire totale double.', true, '$C_0$ double et $k$ ne change pas : $\\dfrac{C_0}{k}$ double.'),
        P('Si on double la dose, la clairance double.', false, 'La dose et l\'aire doublent toutes les deux : leur quotient ne change pas.'),
        P(`Entre $0$ et une demi-vie (environ $${nb(T)}$ h), on a la moitié de l'aire totale.`, true, 'L\'aire de $0$ à $T$ est $\\dfrac{C_0}{k}\\left(1 - e^{-kT}\\right)$, et $e^{-kT} = \\dfrac{1}{2}$.'),
        P('La courbe ne touche jamais l\'axe, donc l\'aire totale est infinie.', false, `L'aire jusqu'à l'instant $T$ tend vers une limite finie, $${nb(A)}$.`),
        P('Une élimination plus rapide, avec la même concentration initiale, donne une aire plus petite.', true, 'Si $k$ augmente, $\\dfrac{C_0}{k}$ diminue.')
      ], 'Calcule d\'abord $\\dfrac{C_0}{k}$.', '$\\text{AUC} = \\dfrac{C_0}{k}$ et $CL = \\dfrac{\\text{Dose}}{\\text{AUC}}$.', tier === 2 ? 4 : 5);
  };
  const chaineTrap = () => {
    let t, c, a; do { t = [0, pick([1, 2]), pick([4, 5]), pick([8, 10])]; c = [2 * rnd(8, 15), 2 * rnd(5, 9), 2 * rnd(2, 5), 2 * rnd(1, 2)]; a = [1, 2, 3].map((i) => (c[i] + c[i - 1]) / 2 * (t[i] - t[i - 1])); } while (c[1] >= c[0] || c[2] >= c[1] || c[3] >= c[2]);
    const li = (i) => ({
      juste: () => a[i - 1], faux: i === 1 ? undefined : i === 2 ? () => (c[1] + c[2]) / 2 * t[2] : () => (c[2] + c[3]) * (t[3] - t[2]),
      dire: (v, f) => (i === 2 && f ? `de $${t[1]}$ à $${t[2]}$ h : $${(c[1] + c[2]) / 2} \\times ${t[2]} = ${nb(v[1])}$` : i === 3 && f ? `de $${t[2]}$ à $${t[3]}$ h : $(${c[2]} + ${c[3]}) \\times ${t[3] - t[2]} = ${nb(v[2])}$` : `de $${t[i - 1]}$ à $${t[i]}$ h : $${(c[i] + c[i - 1]) / 2} \\times ${t[i] - t[i - 1]} = ${nb(v[i - 1])}$`),
      pourquoi: i === 2 ? `La hauteur du trapèze est la **durée** entre les deux mesures, $${t[2]} - ${t[1]} = ${t[2] - t[1]}$ h, et non l'instant $${t[2]}$.` : `Il faut la **moyenne** des deux concentrations, donc diviser leur somme par $2$.`
    });
    return travail({
      sujet: 'méthode des trapèzes', corriger: Math.random() < 0.5 && '**Quelle est la bonne aire, en mg·h/L ?**',
      intro: `${tableau(t, 'Temps (h)', c, 'Concentration (mg/L)')}\n\nOn calcule l'aire sous la courbe par la méthode des trapèzes : concentration moyenne $\\times$ durée.`,
      etapes: [li(1), li(2), li(3), { juste: (v) => v[0] + v[1] + v[2], dire: (v) => `aire totale : $${nb(v[0])} + ${nb(v[1])} + ${nb(v[2])} = ${nb(v[3])}$` }],
      indice: 'Contrôle, à chaque ligne, la moyenne des concentrations puis la durée.', indice2: 'Aire d\'un trapèze : $\\dfrac{C_1 + C_2}{2} \\times (t_2 - t_1)$.',
      controle: `L'aire doit être inférieure à celle du rectangle de hauteur $${c[0]}$ et de longueur $${t[3]}$, soit $${c[0] * t[3]}$ mg·h/L.`
    });
  };
  const aucPartielle = () => {
    let C0, k, T0, v; do { C0 = pick([5, 8, 10, 12, 15, 20, 30]); k = pick([0.1, 0.15, 0.2, 0.3, 0.4]); T0 = pick([2, 3, 4, 6, 8]); v = C0 / k * (1 - Math.exp(-k * T0)); } while (!clair(v, 1));
    return ex('Aire sous la courbe jusqu\'à un instant', 'Calculer une intégrale d\'exponentielle', `Après une injection, $C(t) = ${C0}\\,e^{-${nb(k)}t}$ (en mg/L, $t$ en heures).\n\n**Calcule l'aire sous la courbe entre $0$ et $${T0}$ h, en mg·h/L.**${calc(1)}`, arr(v, 1),
      'Cherche une primitive de $C$.', `Une primitive de $e^{-kt}$ est $-\\dfrac{1}{k}e^{-kt}$.`,
      `$\\displaystyle\\int_0^{${T0}} ${C0}\\,e^{-${nb(k)}t}\\,dt = \\left[-\\dfrac{${C0}}{${nb(k)}}\\,e^{-${nb(k)}t}\\right]_0^{${T0}} = \\dfrac{${C0}}{${nb(k)}}\\left(1 - e^{-${nb(k * T0)}}\\right) \\approx ${nb(arr(v, 1))}$ mg·h/L.\n\n**Contrôle.** L'aire totale est $\\dfrac{${C0}}{${nb(k)}} ${eg(C0 / k, 1)}$ : on en a déjà environ $${arr((1 - Math.exp(-k * T0)) * 100)}$ %.`);
  };
  const doseOrale = () => {
    let D, F; do { D = pick([50, 80, 100, 120, 150, 200, 250, 300]); F = pick([20, 25, 30, 40, 50, 60, 75, 80]); } while ((D * 100 / F) % 1);
    return ex('Passer de la voie intraveineuse à la voie orale', 'Compenser une biodisponibilité', `Un patient reçoit $${D}$ mg de médicament A par injection intraveineuse. On veut passer à la voie orale en gardant la même aire sous la courbe. La biodisponibilité orale est de $${F}$ %.\n\n**Quelle dose orale faut-il donner, en mg ?**`, D * 100 / F,
      'Par voie orale, seule une partie de la dose atteint le sang : la dose doit-elle être plus grande ou plus petite ?', 'La quantité qui arrive dans le sang est $F \\times \\text{dose orale}$.',
      `$${nb(F / 100)} \\times D_{\\text{orale}} = ${D}$, donc $D_{\\text{orale}} = \\dfrac{${D}}{${nb(F / 100)}} = ${nb(D * 100 / F)}$ mg.\n\n**Contrôle.** $${F}$ % de $${nb(D * 100 / F)}$ mg font $${D}$ mg. Multiplier $${D}$ par $${nb(F / 100)}$ donnerait une dose trop faible.`);
  };
  const ordreAUC = () => {
    const C0 = pick([6, 8, 10, 12, 20]), k = pick([0.1, 0.2, 0.4, 0.5]);
    return G._orderQuestion({
      titre: 'Démontrer la valeur de l\'aire totale', competence: 'Ordonner une démonstration', sujet: `On veut démontrer que l'aire totale sous la courbe de $C(t) = ${C0}\\,e^{-${nb(k)}t}$ est $${nb(C0 / k)}$.`,
      etapes: [`On cherche une primitive de $C$ : $F(t) = -\\dfrac{${C0}}{${nb(k)}}\\,e^{-${nb(k)}t}$ convient, car $F'(t) = C(t)$.`, `Pour $T > 0$, l'aire entre $0$ et $T$ est donc $F(T) - F(0)$.`, `Comme $F(0) = -${nb(C0 / k)}$, cette aire vaut $${nb(C0 / k)} - ${nb(C0 / k)}\\,e^{-${nb(k)}T}$.`, `On fait tendre $T$ vers $+\\infty$ : $e^{-${nb(k)}T}$ tend vers $0$.`, `L'aire tend donc vers $${nb(C0 / k)}$ : c'est l'aire totale sous la courbe.`],
      retenir: 'Une aire « jusqu\'à l\'infini » est la limite d\'une intégrale entre $0$ et $T$.', indice: 'On calcule d\'abord l\'aire jusqu\'à un instant $T$, puis on passe à la limite.'
    });
  };
  const adapterDose = () => {
    let D, c1, c2; do { D = pick([200, 300, 400, 500, 600, 800]); c1 = pick([4, 5, 6, 8, 10]); c2 = pick([1.5, 2, 2.5, 3, 4]); } while (c2 >= c1 || (D * c2 / c1) % 5);
    return ex('Adapter une dose à la clairance', 'Garder la même exposition au médicament', `Pour un adulte dont la clairance est de $${c1}$ L/h, la dose intraveineuse habituelle de médicament A est de $${D}$ mg. Un patient insuffisant rénal a une clairance de $${nb(c2)}$ L/h.\n\n**Quelle dose donne à ce patient la même aire sous la courbe, en mg ?**`, D * c2 / c1,
      'Le patient élimine moins vite : la dose doit-elle augmenter ou diminuer ?', '$\\text{Dose} = CL \\times \\text{AUC}$ : à AUC égale, la dose est proportionnelle à la clairance.',
      `Aire visée : $\\text{AUC} = \\dfrac{${D}}{${c1}} ${eg(D / c1, 1)}$ mg·h/L.\n\nDose adaptée : $${D} \\times \\dfrac{${nb(c2)}}{${c1}} = ${nb(D * c2 / c1)}$ mg.\n\nAvec la dose habituelle, l'aire serait multipliée par $${eg(c1 / c2, 2).replace(/^= /, '').replace(/^\\approx /, '')}$${arr(c1 / c2, 2) === G.roundNum(c1 / c2, 8) ? '' : ' environ'} : c'est un risque de surdosage.`);
  };
  const aucReste = () => {
    let t, c, k, S, v; do { t = [0, 2, 4, 8]; c = [2 * rnd(8, 15), 2 * rnd(5, 9), 2 * rnd(3, 5), rnd(1, 4)]; k = pick([0.1, 0.2, 0.25, 0.4, 0.5]); S = 0; for (let i = 1; i < 4; i++) S += (c[i] + c[i - 1]) / 2 * (t[i] - t[i - 1]); v = S + c[3] / k; } while (c[1] >= c[0] || c[2] >= c[1] || c[3] >= c[2] || arr(v, 1) !== G.roundNum(v, 8));
    return ex('Aire totale à partir de mesures', 'Compléter la méthode des trapèzes', `${tableau(t, 'Temps (h)', c, 'Concentration (mg/L)')}\n\nAprès la dernière mesure, l'élimination est exponentielle, avec $k = ${nb(k)}$ h$^{-1}$.\n\n**Estime l'aire totale sous la courbe, de $0$ à l'infini, en mg·h/L.**`, v,
      'Sépare l\'aire en deux : jusqu\'à la dernière mesure, puis après.', `Trapèzes de $0$ à $8$ h ; ensuite, l'aire restante est $\\dfrac{C_{\\text{dernière}}}{k}$.`,
      `Trapèzes : $${[1, 2, 3].map((i) => `${nb((c[i] + c[i - 1]) / 2)} \\times ${t[i] - t[i - 1]}`).join(' + ')} = ${nb(S)}$.\n\nAprès $8$ h : la concentration repart de $${c[3]}$, donc l'aire restante est $\\dfrac{${c[3]}}{${nb(k)}} = ${nb(c[3] / k)}$.\n\nTotal : $${nb(S)} + ${nb(c[3] / k)} = ${nb(v)}$ mg·h/L.\n\nS'arrêter à la dernière mesure sous-estimerait l'aire d'environ $${nb(arr(c[3] / k / v * 100))}$ %.`);
  };
  const demiVieAUC = () => {
    let C0, A, v; do { C0 = pick([5, 6, 8, 10, 12, 15, 20, 25]); A = pick([20, 30, 40, 50, 60, 80, 100, 120]); v = A * Math.log(2) / C0; } while (!clair(v, 1) || v < 1.5 || v > 15);
    return ex('Retrouver la demi-vie avec l\'aire', 'Combiner deux formules', `Après une injection intraveineuse, la concentration initiale est de $${C0}$ mg/L et l'aire totale sous la courbe de $${A}$ mg·h/L. L'élimination est exponentielle.\n\n**Quelle est la demi-vie, en heures ?**${calc(1)}`, arr(v, 1),
      'L\'aire totale et $C_0$ permettent de trouver $k$.', '$\\text{AUC} = \\dfrac{C_0}{k}$, puis $T = \\dfrac{\\ln 2}{k}$.',
      `On cherche d'abord la constante d'élimination : $k = \\dfrac{C_0}{\\text{AUC}} = \\dfrac{${C0}}{${A}} ${eg(C0 / A, 4)}$ h$^{-1}$.\n\nOn en déduit la demi-vie : $T = \\dfrac{\\ln 2}{k} = \\ln 2 \\times \\dfrac{${A}}{${C0}} \\approx ${nb(arr(v, 1))}$ h.`);
  };
  const aireDeuxExp = () => {
    let A, a, b, v; do { A = pick([4, 5, 6, 8, 10, 12, 15, 20]); a = pick([0.1, 0.2, 0.25]); b = pick([0.5, 1, 2]); v = A * (1 / a - 1 / b); } while (arr(v, 2) !== G.roundNum(v, 8));
    return ex('Aire d\'un modèle d\'absorption', 'Utiliser la linéarité de l\'intégrale', `Après une prise orale, $C(t) = ${A}\\left(e^{-${nb(a)}t} - e^{${b === 1 ? '-t' : `-${nb(b)}t`}}\\right)$, en mg/L ($t$ en heures).\n\n**Quelle est l'aire totale sous la courbe, de $0$ à l'infini, en mg·h/L ?**`, v,
      'Sépare l\'intégrale en deux exponentielles.', 'L\'aire totale sous $e^{-kt}$ est $\\dfrac{1}{k}$.',
      `Par linéarité, l'aire vaut $${A}\\left(\\dfrac{1}{${nb(a)}} - \\dfrac{1}{${nb(b)}}\\right) = ${A}(${nb(1 / a)} - ${nb(1 / b)}) = ${nb(v)}$ mg·h/L.\n\nC'est moins que l'aire sous $${A}\\,e^{-${nb(a)}t}$ seule, $${nb(A / a)}$ : la seconde exponentielle, qui décrit l'absorption, retire une aire au début.`);
  };

  Object.assign(G, {
    'complement_sante-01'(tier) {
      return tire(tier, { 1: [prefixe, ordreGrandeur, composee], 2: [composee, ranger, jugerConv, chaineConv], 3: [jugerConv, chaineConv, globules, surdosage, volCellule], 4: [numeration, molecules, adn, volCellule] });
    },
    'complement_sante-02'(tier) {
      return tire(tier, { 1: [pourcentMV, debitPompe, dureePerf, ampoules], 2: [dureeGouttes, doseMax, unitesInt, ficheSoins, chaineDose], 3: [poudre, chaineDose, chaineDose, changerDebit, ficheSoins, unitesInt], 4: [debitVersDose, deuxDilutions, cumulMax, jugerSeringue, changerDebit] });
    },
    'complement_sante-03'(tier) {
      return tire(tier, { 1: [effectifTotal, pointsPct, valeurIndice], 2: [barres, jugerEvol, melangePop, pointsPct, chaineEvol], 3: [jugerEvol, chaineEvol, chaineEvol, tauxMoyen, reference, melangePop], 4: [changerBase, reference, anneesSeuil, compenser] });
    },
    'complement_sante-04'(tier) {
      return tire(tier, { 1: [equaDiff, facteurDuree, lireSeuil], 2: [lireSeuil, jugerModele, prolonger, chaineInjection], 3: [jugerModele, prolonger, chaineInjection, chaineInjection, ordreEquaDiff, ordreEquaDiff, remonterC0, plateauMesure], 4: [remonterC0, plateauMesure, doseEntretien, troisDoses] });
    },
    'complement_sante-05'(tier) {
      return tire(tier, { 1: [resteDemiVies, trouverDemiVie, facteurPH], 2: [trouverDemiVie, lireT, jugerDemiVie, dilutionPH], 3: [jugerDemiVie, dilutionPH, dureeAction, chaineSeuil, chaineSeuil, ordreDemiVie], 4: [dureeAction, doublerDose, intervallePrises, tempsGeneration] });
    },
    'complement_sante-06'(tier) {
      return tire(tier, { 1: [lireTangente, vitesseK, affine], 2: [lireTangente, affine, jugerParabole, picExp], 3: [jugerParabole, picExp, chaineProduit, chaineProduit, inflexionCas, ordrePic], 4: [inflexionCas, retrouverPic, doseOptimale] });
    },
    'complement_sante-07'(tier) {
      return tire(tier, { 1: [ecrireSuite, paliers, compterTermes], 2: [compterTermes, doseTotale, lirePlateau, jugerDoses, seuilArith], 3: [lirePlateau, jugerDoses, ordreAux, chaineSomme, chaineSomme, parEcart, prises90], 4: [prises90, doseVisee, partEliminee, doseCharge] });
    },
    'complement_sante-08'(tier) {
      return tire(tier, { 1: [arbreSvg, effectifs, tableauCond], 2: [effectifs, jugerDepistage, vppEffectifs, indepEffectif, tableauCond], 3: [jugerDepistage, vppEffectifs, indepEffectif, chaineVPP, chaineVPP, ordreBayes, exactementUn], 4: [retrouverPrev, specNecessaire, secondTest] });
    },
    'complement_sante-09'(tier) {
      return tire(tier, { 1: [chemins, traduire, probaChemin, batons], 2: [batons, espAffine, intervalleCum, jugerBinom], 3: [intervalleCum, jugerBinom, jugerSituations, chaineBinom, chaineBinom, plage], 4: [retrouverP, surreservation, plusProbable] });
    },
    'complement_sante-10'(tier) {
      return tire(tier, { 1: [partBoite, moyenneTab, rangQuartile], 2: [partBoite, jugerBoites, quartilesTab, moyenneDiag, chaineMoy], 3: [jugerBoites, quartilesTab, corrigerValeur, chaineMoy, chaineMoy, medianeInterp], 4: [medianeInterp, effManquant, groupeInconnu, jugerTransfo] });
    },
    'complement_sante-11'(tier) {
      return tire(tier, { 1: [unTrapeze, aucC0k, bioF], 2: [aireBrisee, clairance, jugerAUC], 3: [jugerAUC, chaineTrap, chaineTrap, aucPartielle, doseOrale, ordreAUC], 4: [adapterDose, aucReste, demiVieAUC, aireDeuxExp] });
    }
  });
})();

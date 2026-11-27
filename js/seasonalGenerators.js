/**
 * Générateurs saisonniers : « Palier Noël » (événement noel-2026, de décembre 2026 au 7 janvier 2027).
 *
 * Les questions sont choisies d'après le NIVEAU et le DOMAINE du chapitre (pas son thème exact) :
 *   window.MathsSeasonalGenerators.generate(level, domain, eventId) -> question (jamais null pour un couple connu ;
 *   domaine inconnu : mélange des familles du niveau) ;
 *   window.MathsSeasonalGenerators.families(level, domain) -> clés des familles proposées.
 *
 * Forme des questions : celle du moteur d'entraînement (saisie exacte corrigée par
 * MathsAdaptiveEngine.validateAnswer, ou QCM { options, correctIndex }). Le moteur fixe id, chapterId et tier.
 * Chaque question porte seasonal: true, family (clé de la famille) et params (données tirées, sans la réponse),
 * que scripts/tests/test_seasonal_generators.js utilise pour un recalcul indépendant.
 *
 * Script classique autonome (aucune dépendance) : ni module, ni eval, ni lookbehind dans les expressions régulières.
 */
(function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // Outils
  // ---------------------------------------------------------------------------
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a; };
  const lcm = (a, b) => a / gcd(a, b) * b;
  const nz = (a, b) => { let x = 0; while (x === 0) x = rnd(a, b); return x; };
  /** arrondi symétrique à d décimales */
  const roundTo = (x, d) => { const p = Math.pow(10, d); const s = x < 0 ? -1 : 1; return s * Math.round(Math.abs(x) * p + 1e-9) / p; };
  /** vrai si x est (presque) à mi-chemin entre deux arrondis à d décimales : on retire alors la question */
  const nearTie = (x, d) => { const v = Math.abs(x) * Math.pow(10, d); const f = v - Math.floor(v); return Math.abs(f - 0.5) < 2e-3; };

  /** nombre en texte brut (saisie attendue) : virgule décimale, sans espace */
  function txt(x, d) {
    const r = roundTo(x, d === undefined ? 6 : d);
    let s = Math.abs(r).toFixed(d === undefined ? 6 : d);
    if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return (r < 0 && s !== '0' ? '-' : '') + s.replace('.', ',');
  }
  /** groupe les chiffres par trois (espace fine LaTeX) à partir de 1 000 */
  function groupDigits(s) {
    if (s.length < 4) return s;
    let out = '';
    for (let i = 0; i < s.length; i++) {
      if (i > 0 && (s.length - i) % 3 === 0) out += '\\,';
      out += s[i];
    }
    return out;
  }
  /** nombre en LaTeX : 2{,}5 ; 1\,200 ; -7 */
  function tex(x, d) {
    const s = txt(x, d);
    const neg = s[0] === '-';
    const body = neg ? s.slice(1) : s;
    const parts = body.split(',');
    return (neg ? '-' : '') + groupDigits(parts[0]) + (parts[1] ? '{,}' + parts[1] : '');
  }
  /** montant en centimes -> LaTeX avec deux décimales (13{,}40), ou entier (13) */
  const money = (c) => c % 100 === 0 ? tex(c / 100) : groupDigits(String(Math.floor(c / 100))) + '{,}' + String(c % 100).padStart(2, '0');
  /** nombre entre parenthèses s'il est négatif */
  const par = (x) => x < 0 ? `(${tex(x)})` : tex(x);
  /** « + 3 » ou « - 3 » */
  const pm = (x) => x < 0 ? `- ${tex(-x)}` : `+ ${tex(x)}`;
  const pad2 = (m) => String(m).padStart(2, '0');
  /** fraction irréductible : texte brut et LaTeX */
  function reduce(n, d) { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return [n / g, d / g]; }
  function fracTxt(n, d) { const r = reduce(n, d); return r[1] === 1 ? String(r[0]) : `${r[0]}/${r[1]}`; }
  function fracTex(n, d) { const r = reduce(n, d); return r[1] === 1 ? tex(r[0]) : `${r[0] < 0 ? '-' : ''}\\frac{${Math.abs(r[0])}}{${r[1]}}`; }
  /** polynôme (coefficients du degré le plus haut au terme constant) : texte brut */
  function polyTxt(cs) {
    const deg = cs.length - 1;
    let out = '';
    cs.forEach((c, i) => {
      const p = deg - i;
      if (c === 0) return;
      const a = Math.abs(c);
      out += (c < 0 ? '-' : (out ? '+' : '')) + (p > 0 && a === 1 ? '' : String(a)) + (p === 0 ? '' : p === 1 ? 'x' : `x^${p}`);
    });
    return out || '0';
  }
  /** polynôme en LaTeX : 3x^{2} - x + 5 */
  function polyTex(cs, v) {
    const x = v || 'x';
    const deg = cs.length - 1;
    let out = '';
    cs.forEach((c, i) => {
      const p = deg - i;
      if (c === 0) return;
      const a = Math.abs(c);
      const mono = (p > 0 && a === 1 ? '' : tex(a)) + (p === 0 ? '' : p === 1 ? x : `${x}^{${p}}`);
      out += out ? (c < 0 ? ` - ${mono}` : ` + ${mono}`) : (c < 0 ? `-${mono}` : mono);
    });
    return out || '0';
  }
  /** monôme c·v sans coefficient 1 : x, -x, 3x */
  const mono = (c, v) => (c === 1 ? '' : c === -1 ? '-' : tex(c)) + v;
  /** monôme précédé de son signe : + x, - 3x */
  const smono = (c, v) => (c < 0 ? `- ${mono(-c, v)}` : `+ ${mono(c, v)}`);
  /** a x + b en LaTeX */
  const lin = (a, b) => polyTex([a, b]);
  /** expression substituée : a × (x)^2 + b × (x) + c, termes nuls omis */
  function substTex(cs, x) {
    const deg = cs.length - 1;
    let out = '';
    cs.forEach((c, i) => {
      const p = deg - i;
      if (c === 0) return;
      const term = p === 0 ? tex(Math.abs(c)) : `${tex(Math.abs(c))} \\times ${par(x)}${p > 1 ? `^{${p}}` : ''}`;
      out += out ? (c < 0 ? ` - ${term}` : ` + ${term}`) : (c < 0 ? `-${term}` : term);
    });
    return out || '0';
  }
  const evalPoly = (cs, x) => cs.reduce((s, c) => s * x + c, 0);
  /** « de flocons », « d'ampoules » */
  const de = (w) => /^[aeiouyéèêàâîôû]/i.test(w) ? `d'${w}` : `de ${w}`;

  // Toujours « le lutin … » dans les énoncés : prénoms masculins
  const LUTINS = ['Pépin', 'Gaspard', 'Basile', 'Grignotin', 'Félix', 'Malo', 'Oscar', 'Sacha', 'Tilio', 'Barnabé', 'Hector', 'Firmin'];
  const RENNES = ['Tornade', 'Comète', 'Éclair', 'Velours', 'Grelot', 'Cannelle', 'Praline', 'Givre', 'Sirocco', 'Brindille'];
  const FILLES = ['Léa', 'Inès', 'Jade', 'Zoé', 'Lina', 'Chloé', 'Romane', 'Maëlle'];
  const GARCONS = ['Hugo', 'Nathan', 'Rayan', 'Tom', 'Noé', 'Maël', 'Lucas', 'Yanis'];
  const ENFANTS = FILLES.concat(GARCONS);

  // Consignes de saisie (lues par le correcteur : voir _requiredForm dans adaptiveEngine.js)
  const INT = 'Saisir un nombre entier.';
  const INT_REL = 'Saisir un nombre entier (positif ou négatif).';
  const NUM = 'Saisir un nombre (virgule décimale si besoin), par exemple 12,5.';
  const EUR = 'Saisir le montant en euros (virgule décimale si besoin).';
  const FRAC = 'Saisir une fraction irréductible, par exemple 5/12.';
  const FRAC6 = 'Saisir la probabilité sous forme de fraction, par exemple 3/10.';
  const EXACT = 'Saisir la valeur exacte : entier, décimal ou fraction irréductible (par exemple -7/3).';
  const ROUND = 'Saisir la valeur arrondie demandée (virgule décimale), par exemple 3,14.';
  const DEGRE = 'Saisir la mesure arrondie au degré, par exemple 27.';
  const SCI = 'Saisir le résultat en écriture scientifique, par exemple 3,2×10^-4 ou 3,2*10^-4.';
  const PAIR = 'Saisir la réponse sous la forme (x ; y), par exemple (2 ; -1,5).';
  const TRIPLE = 'Saisir la réponse sous la forme (x ; y ; z), par exemple (1 ; -2,5 ; 3).';

  function exact(o) {
    const q = {
      type: 'exact',
      title: o.title,
      skill: o.skill,
      statement: o.instr ? `${o.statement}\n\n*${o.instr}*` : o.statement,
      answer: String(o.answer),
      hint1: o.hint1,
      hint2: o.hint2,
      solution: o.solution,
      params: o.params
    };
    if (o.answerType) q.answerType = o.answerType;
    return q;
  }
  function mcq(o) {
    const options = shuffle([o.correct].concat(o.distractors.slice(0, 3)));
    return {
      type: 'mcq',
      title: o.title,
      skill: o.skill,
      statement: o.statement,
      options,
      choices: options,
      correctIndex: options.indexOf(o.correct),
      answer: o.correct,
      hint1: o.hint1,
      hint2: o.hint2,
      solution: o.solution,
      params: o.params
    };
  }

  const F = {};

  // ===========================================================================
  // NOMBRES ET CALCULS
  // ===========================================================================

  // 6e : achats au marché de Noël (décimaux)
  const ARTICLES = [['boule de verre', 'boules de verre'], ['bougie à la cannelle', 'bougies à la cannelle'], ["pain d'épices", "pains d'épices"],
    ['bonnet de lutin', 'bonnets de lutin'], ['étoile en bois', 'étoiles en bois'], ['sachet de marrons chauds', 'sachets de marrons chauds'],
    ['carte de vœux', 'cartes de vœux'], ["sucre d'orge", "sucres d'orge"]];
  F.n_marche = () => {
    const [it1, it2] = shuffle(ARTICLES);
    const pa = rnd(12, 95) * 10, pb = rnd(30, 300) * 5;
    const a = rnd(2, 6), b = rnd(2, 5);
    const name = pick(ENFANTS);
    const total = a * pa + b * pb;
    if (total >= 10000) return null;
    const ask = pick(['total', 'monnaie']);
    const billet = [10, 20, 50, 100].find((v) => v * 100 > total);
    const change = billet * 100 - total;
    let statement = `Au marché de Noël, ${name} achète $${a}$ ${it1[1]} à $${money(pa)}$ € pièce et $${b}$ ${it2[1]} à $${money(pb)}$ € pièce.`;
    statement += ask === 'total' ? ' Combien paie-t-on en tout, en euros ?' : ` On paie avec un billet de $${billet}$ €. Combien doit-on rendre, en euros ?`;
    let solution = `$${a} \\times ${money(pa)} = ${money(a * pa)}$ € et $${b} \\times ${money(pb)} = ${money(b * pb)}$ €.\n\nMontant des achats : $${money(a * pa)} + ${money(b * pb)} = ${money(total)}$ €.`;
    solution += ask === 'total' ? `\n\nOn paie $${money(total)}$ € en tout.` : `\n\nMonnaie rendue : $${billet} - ${money(total)} = ${money(change)}$ €.\n\nOn rend $${money(change)}$ €.`;
    return exact({
      title: 'Les emplettes du marché de Noël', skill: 'Calculer avec des nombres décimaux',
      statement, instr: EUR, answer: txt((ask === 'total' ? total : change) / 100),
      hint1: ask === 'total' ? "Calcule d'abord le prix de chaque sorte d'article : quantité × prix d'un article." : "Calcule d'abord le montant total des achats.",
      hint2: ask === 'total' ? 'Additionne ensuite les deux montants obtenus.' : `La monnaie rendue est la différence entre $${billet}$ € et le montant des achats.`,
      solution, params: { ask, a, pa, b, pb, billet }
    });
  };

  // 6e : division euclidienne (rangement de biscuits)
  const RANGEMENTS = [['biscuits à la cannelle', 'boîtes', 'pleines', 'remplies'], ['chocolats', 'ballotins', 'pleins', 'remplis'],
    ['papillotes', 'sachets', 'pleins', 'remplis'], ['boules de Noël', 'cartons', 'pleins', 'remplis'], ['cartes de vœux', 'enveloppes géantes', 'pleines', 'remplies']];
  F.n_division = () => {
    const [obj, cont, plein, rempli] = pick(RANGEMENTS);
    const n = rnd(100, 500), k = rnd(6, 15);
    const ask = pick(['boites', 'reste']);
    const q = Math.floor(n / k), r = n % k;
    if (r === 0) return null;
    const statement = `Les lutins de l'atelier ont préparé $${tex(n)}$ ${obj}. Ils les rangent dans des ${cont} de $${k}$ ${obj}.`
      + (ask === 'boites' ? ` Combien de ${cont} ${plein} peuvent-ils obtenir ?` : ` Une fois le plus possible de ${cont} ${rempli}, combien de ${obj} restera-t-il ?`);
    return exact({
      title: "Le rangement de l'atelier", skill: 'Effectuer une division euclidienne',
      statement, instr: INT, answer: String(ask === 'boites' ? q : r),
      hint1: `Il s'agit d'une division euclidienne : divise $${tex(n)}$ par $${k}$.`,
      hint2: `Cherche le plus grand multiple de $${k}$ inférieur ou égal à $${tex(n)}$.`,
      solution: `$${tex(n)} = ${k} \\times ${q} + ${r}$ avec $${r} < ${k}$.\n\n`
        + (ask === 'boites' ? `On obtient $${q}$ ${cont} ${plein}.` : `Il reste $${r}$ ${obj}.`),
      params: { ask, n, k }
    });
  };

  // 6e : fraction d'une quantité
  const FRACTIONS_QTE = [['boules accrochées au sapin', 'boules', 'sont dorées', 'boules dorées'], ['biscuits dans la boîte', 'biscuits', "ont une forme d'étoile", "biscuits en forme d'étoile"],
    ['cadeaux posés sous le sapin', 'cadeaux', 'ont un ruban rouge', 'cadeaux avec un ruban rouge'], ['ampoules de la guirlande', 'ampoules', 'sont bleues', 'ampoules bleues'],
    ['chaussettes suspendues à la cheminée', 'chaussettes', 'sont rayées', 'chaussettes rayées']];
  F.n_fraction_qte = () => {
    const [noun, short, verb, qnoun] = pick(FRACTIONS_QTE);
    const b = pick([3, 4, 5, 6, 8, 10]);
    let a = rnd(2, b - 1);
    while (gcd(a, b) !== 1) a = rnd(2, b - 1);
    const n = b * rnd(3, 12);
    const ans = n / b * a;
    return exact({
      title: 'Fractions de Noël', skill: "Calculer une fraction d'une quantité",
      statement: `Il y a $${n}$ ${noun}. Les $\\frac{${a}}{${b}}$ de ces ${short} ${verb}. Combien y a-t-il de ${qnoun} ?`,
      instr: INT, answer: String(ans),
      hint1: `Prendre $\\frac{${a}}{${b}}$ d'une quantité, c'est la partager en $${b}$ parts égales et en prendre $${a}$.`,
      hint2: `Calcule d'abord $${n} \\div ${b}$ : c'est une part.`,
      solution: `Une part : $${n} \\div ${b} = ${n / b}$.\n\n$${a}$ parts : $${n / b} \\times ${a} = ${ans}$.\n\nIl y a $${ans}$ ${qnoun}.`,
      params: { n, a, b }
    });
  };

  // 6e, 5e : motif évolutif
  const MOTIFS = [['ampoules', 'guirlande'], ['flocons en papier', 'frise'], ['étoiles dorées', 'frise'], ['biscuits', 'pyramide de biscuits']];
  F.n_motif = (lv) => {
    const [obj, what] = pick(MOTIFS);
    const a = rnd(3, 9), b = rnd(2, 7);
    const n = lv === '6eme' ? rnd(8, 25) : rnd(15, 60);
    const ans = a + (n - 1) * b;
    const L = pick(LUTINS);
    const det = what === 'guirlande' ? 'la guirlande' : what === 'frise' ? 'la frise' : 'la pyramide';
    return exact({
      title: 'Un motif qui grandit', skill: "Trouver la régularité d'un motif évolutif",
      statement: `Le lutin ${L} construit ${det === 'la guirlande' ? 'une guirlande' : det === 'la frise' ? 'une frise' : 'une pyramide'} ${de(obj)} étape par étape. À l'étape $1$, ${det} compte $${a}$ ${obj} ; à chaque nouvelle étape, ${L} en ajoute $${b}$. Combien ${de(obj)} ${det} comptera-t-elle à l'étape $${n}$ ?`,
      instr: INT, answer: String(ans),
      hint1: `Entre l'étape $1$ et l'étape $${n}$, combien de fois ajoute-t-on $${b}$ ${obj} ?`,
      hint2: `On part de $${a}$ ${obj} et on ajoute $${b}$ ${obj} à chaque étape après la première.`,
      solution: `De l'étape $1$ à l'étape $${n}$, on ajoute $${n - 1}$ fois $${b}$ ${obj}.\n\n$${a} + ${n - 1} \\times ${b} = ${a} + ${(n - 1) * b} = ${ans}$.\n\nÀ l'étape $${n}$, ${det} compte $${ans}$ ${obj}.`,
      params: { a, b, n }
    });
  };

  // 5e : nombres relatifs (addition, soustraction) : températures au pôle Nord
  F.n_relatifs = () => {
    const ask = pick(['final', 'ecart']);
    if (ask === 'final') {
      const t = -rnd(2, 15), r = rnd(3, 18), f = rnd(2, 15);
      const fin = t + r - f;
      return exact({
        title: 'Le thermomètre du pôle Nord', skill: 'Additionner et soustraire des nombres relatifs',
        statement: `Au village du pôle Nord, le thermomètre indique $${tex(t)}$ °C au lever du jour. Dans la matinée, la température monte de $${r}$ °C, puis elle baisse de $${f}$ °C en soirée. Quelle température indique le thermomètre en soirée, en °C ?`,
        instr: INT_REL, answer: String(fin),
        hint1: `Monter de $${r}$ °C revient à ajouter $${r}$ ; baisser de $${f}$ °C revient à soustraire $${f}$.`,
        hint2: `Calcule d'abord $${tex(t)} + ${r}$, puis soustrais $${f}$.`,
        solution: `$${tex(t)} + ${r} = ${tex(t + r)}$, puis $${tex(t + r)} - ${f} = ${tex(fin)}$.\n\nEn soirée, le thermomètre indique $${tex(fin)}$ °C.`,
        params: { ask, t, r, f }
      });
    }
    const t = -rnd(3, 18), t2 = rnd(-2, 8);
    const d = t2 - t;
    return exact({
      title: 'Le thermomètre du pôle Nord', skill: 'Calculer un écart entre deux nombres relatifs',
      statement: `Pendant la nuit, la température au pôle Nord descend à $${tex(t)}$ °C. À midi, le thermomètre indique $${tex(t2)}$ °C. De combien de degrés la température a-t-elle augmenté entre la nuit et midi ?`,
      instr: INT, answer: String(d),
      hint1: "L'augmentation est la différence : température de midi moins température de la nuit.",
      hint2: "Soustraire un nombre négatif revient à ajouter son opposé.",
      solution: `$${tex(t2)} - (${tex(t)}) = ${tex(t2)} + ${-t} = ${d}$.\n\nLa température a augmenté de $${d}$ °C.`,
      params: { ask, t, t2 }
    });
  };

  // 5e, 4e : priorités opératoires
  const ENIGMES = ["Sur la porte de l'atelier des jouets, une énigme est affichée", 'Pour ouvrir le coffre aux cadeaux, il faut trouver un code secret',
    'Le renne {R} a gravé un calcul dans la neige', 'Sur le calendrier de l’Avent, la case du jour cache un calcul'];
  F.n_priorites = (lv) => {
    const rel = lv !== '5eme';
    const form = pick(['A', 'B', 'C', 'D']);
    const v = () => rel ? nz(-9, 9) : rnd(2, 9);
    let a = rel ? nz(-12, 12) : rnd(2, 30), b = v(), c = v(), d = v();
    if (rel && Math.abs(b) === 1) b = 2;
    let expr, steps, ans;
    if (form === 'A') {
      ans = a + b * c;
      expr = `${tex(a)} + ${par(b)} \\times ${par(c)}`;
      steps = `$A = ${tex(a)} + ${par(b * c)} = ${tex(ans)}$`;
    } else if (form === 'B') {
      ans = (a + b) * c;
      expr = `(${tex(a)} + ${par(b)}) \\times ${par(c)}`;
      steps = `$A = ${par(a + b)} \\times ${par(c)} = ${tex(ans)}$`;
    } else if (form === 'C') {
      if (!rel) { a = rnd(4, 12); if (a * b <= c * d) return null; }
      ans = a * b - c * d;
      expr = `${tex(a)} \\times ${par(b)} - ${par(c)} \\times ${par(d)}`;
      steps = `$A = ${tex(a * b)} - ${par(c * d)} = ${tex(ans)}$`;
    } else {
      if (c === d) return null;
      if (!rel && (c <= d || a <= b * (c - d))) { if (c <= d) return null; a = b * (c - d) + rnd(1, 20); }
      ans = a - b * (c - d);
      expr = `${tex(a)} - ${par(b)} \\times (${tex(c)} - ${par(d)})`;
      steps = `$A = ${tex(a)} - ${par(b)} \\times ${par(c - d)} = ${tex(a)} - ${par(b * (c - d))} = ${tex(ans)}$`;
    }
    const intro = pick(ENIGMES).replace('{R}', pick(RENNES));
    return exact({
      title: 'Le calcul du calendrier', skill: rel ? 'Calculer avec des nombres relatifs en respectant les priorités' : 'Appliquer les priorités opératoires',
      statement: `${intro} : calculer $A = ${expr}$.`,
      instr: rel ? INT_REL : INT, answer: String(ans),
      hint1: form === 'B' || form === 'D' ? "On effectue d'abord les calculs entre parenthèses." : "La multiplication est prioritaire sur l'addition et la soustraction.",
      hint2: form === 'A' ? `Commence par calculer $${par(b)} \\times ${par(c)}$.` : form === 'B' ? `Commence par calculer $${tex(a)} + ${par(b)}$.`
        : form === 'C' ? 'Calcule les deux produits avant de faire la soustraction.' : `Calcule d'abord $${tex(c)} - ${par(d)}$, puis le produit.`,
      solution: `${steps}.\n\nLe code est $A = ${tex(ans)}$.`,
      params: { form, a, b, c, d }
    });
  };

  // 5e, 4e, 1re techno : somme de fractions (la bûche)
  const DESSERTS = [['de la bûche', 'la bûche'], ['du gâteau de Noël', 'le gâteau'], ['de la tablette de chocolat', 'la tablette'], ['de la galette', 'la galette'], ['du kouglof', 'le kouglof']];
  F.n_fraction_somme = (lv) => {
    const [de, le] = pick(DESSERTS);
    let b, d;
    if (lv === '5eme') { b = rnd(2, 6); d = b * rnd(2, 3); } else { b = rnd(2, 9); d = rnd(2, 9); if (b === d) return null; }
    const a = rnd(1, b - 1), c = rnd(1, d - 1);
    if (gcd(a, b) !== 1 || gcd(c, d) !== 1) return null;
    const D = lcm(b, d);
    const A = a * D / b, C = c * D / d, S = A + C;
    if (S >= D) return null;
    const ask = pick(['mange', 'reste']);
    const name = pick(ENFANTS);
    const fa = `\\frac{${a}}{${b}}`, fc = `\\frac{${c}}{${d}}`;
    const conv = [b === D ? '' : `$${fa} = \\frac{${A}}{${D}}$`, d === D ? '' : `$${fc} = \\frac{${C}}{${D}}$`].filter(Boolean).join(' et ');
    let solution = (conv ? `On réduit au même dénominateur $${D}$ : ${conv}.\n\n` : '') + `$${fa} + ${fc} = \\frac{${A}}{${D}} + \\frac{${C}}{${D}} = \\frac{${S}}{${D}}$`
      + (gcd(S, D) > 1 ? ` $= ${fracTex(S, D)}$` : '') + '.';
    const res = ask === 'mange' ? [S, D] : [D - S, D];
    if (ask === 'reste') solution += `\n\nIl reste $1 - \\frac{${S}}{${D}} = \\frac{${D}}{${D}} - \\frac{${S}}{${D}} = \\frac{${D - S}}{${D}}$` + (gcd(D - S, D) > 1 ? ` $= ${fracTex(D - S, D)}$` : '') + '.';
    solution += ask === 'mange' ? `\n\nOn a mangé $${fracTex(res[0], res[1])}$ ${de}.` : `\n\nIl reste $${fracTex(res[0], res[1])}$ ${de}.`;
    return exact({
      title: 'Le partage du dessert', skill: 'Additionner et soustraire des fractions',
      statement: `Le soir du réveillon, la famille de ${name} mange $${fa}$ ${de}. Le lendemain, elle en mange $${fc}$. `
        + (ask === 'mange' ? `Quelle fraction ${de} a-t-on mangée en tout ?` : `Quelle fraction ${de} reste-t-il ?`),
      instr: FRAC, answer: fracTxt(res[0], res[1]),
      hint1: 'Pour additionner deux fractions, écris-les d’abord avec le même dénominateur.',
      hint2: ask === 'mange' ? `Un dénominateur commun possible : $${D}$.` : `En entier, ${le} correspond à $1$, c'est-à-dire $\\frac{${D}}{${D}}$.`,
      solution, params: { ask, a, b, c, d }
    });
  };

  // 5e, 4e, 3e, 2nde : équations du premier degré
  F.n_equation = (lv) => {
    let a, b, c, d, statement, instr = INT;
    const L = pick(LUTINS);
    if (lv === '5eme') {
      if (Math.random() < 0.5) {
        const x = rnd(5, 60); b = rnd(3, 40); a = 1; c = 0; d = x + b;
        statement = `Le lutin ${L} avait des papillotes dans sa hotte. On lui en donne $${b}$ de plus : il en a maintenant $${d}$. On note $x$ le nombre de papillotes qu'il avait au départ, de sorte que $x + ${b} = ${d}$. Combien avait-il de papillotes au départ ?`;
      } else {
        const x = rnd(3, 25); a = rnd(3, 9); b = 0; c = 0; d = a * x;
        statement = `$${a}$ sachets identiques contiennent en tout $${d}$ chocolats. On note $x$ le nombre de chocolats dans un sachet, de sorte que $${a}x = ${d}$. Combien y a-t-il de chocolats dans un sachet ?`;
      }
    } else if (lv === '4eme') {
      const x = nz(-12, 15); a = rnd(2, 9); b = nz(-20, 20); c = 0; d = a * x + b;
      statement = `Le lutin ${L} pense à un nombre $x$. Il le multiplie par $${a}$, puis ${b > 0 ? `ajoute $${b}$` : `soustrait $${-b}$`} au résultat : il obtient $${tex(d)}$. Résoudre l'équation $${lin(a, b)} = ${tex(d)}$ pour retrouver son nombre.`;
      instr = INT_REL;
    } else {
      a = nz(-9, 9); c = nz(-9, 9);
      if (a === c) return null;
      b = nz(-15, 15);
      if (lv === '2nde') { d = nz(-15, 15); if ((d - b) % (a - c) === 0) return null; instr = EXACT; } else { const x = nz(-10, 10); d = (a - c) * x + b; instr = INT_REL; }
      statement = `Pour ouvrir le coffre aux cadeaux, il faut résoudre l'équation $${lin(a, b)} = ${lin(c, d)}$. Quelle est la solution ?`;
    }
    const k = a - c, r = d - b;
    let solution;
    if (c === 0 && b === 0) solution = `On divise les deux membres par $${a}$ : $x = \\frac{${d}}{${a}} = ${fracTex(d, a)}$.`;
    else if (c === 0) solution = `On ${b > 0 ? `soustrait $${b}$` : `ajoute $${-b}$`} aux deux membres : $${a === 1 ? '' : a}x = ${tex(d)} ${pm(-b)} = ${tex(r)}$.` + (a === 1 ? '' : `\n\nOn divise par $${a}$ : $x = \\frac{${r}}{${a}} = ${fracTex(r, a)}$.`);
    else {
      solution = `On regroupe les termes en $x$ dans le membre de gauche et les nombres dans celui de droite : $${mono(a, 'x')} ${smono(-c, 'x')} = ${tex(d)} - ${par(b)}$, soit $${mono(k, 'x')} = ${tex(r)}$.`;
      if (k === -1) solution += `\n\nOn multiplie par $-1$ : $x = ${tex(-r)}$.`;
      else if (k !== 1) solution += `\n\nOn divise par $${k}$ : $x = ${fracTex(r, k)}$.`;
    }
    solution += `\n\nLa solution est $x = ${fracTex(r, k)}$.`;
    return exact({
      title: "L'équation du coffre", skill: 'Résoudre une équation du premier degré',
      statement, instr, answer: fracTxt(r, k),
      hint1: 'Regroupe les termes en $x$ dans un membre et les nombres dans l’autre.',
      hint2: 'Ajoute ou soustrais la même quantité aux deux membres, puis divise par le coefficient de $x$.',
      solution, params: { a, b, c, d }
    });
  };

  // 4e, 3e : notation scientifique (flocons)
  F.n_scientifique = () => {
    const ask = pick(['ecrire', 'ecrire', 'produit']);
    if (ask === 'ecrire') {
      const m10 = pick([rnd(11, 99), rnd(11, 99), rnd(2, 9) * 10]);
      const m = m10 / 10;
      const pos = Math.random() < 0.55;
      const k = pos ? rnd(5, 9) : -rnd(3, 6);
      let dispNum;
      if (pos) dispNum = groupDigits(String(m10) + '0'.repeat(k - 1));
      else dispNum = '0{,}' + '0'.repeat(-k - 1) + String(m10).replace(/0$/, '');
      const story = pos ? pick([`Pendant la tempête de neige, environ $${dispNum}$ flocons sont tombés sur la forêt de sapins.`,
        `Cette année, les lutins ont emballé environ $${dispNum}$ cadeaux.`, `La grande guirlande de la ville a clignoté environ $${dispNum}$ fois pendant les fêtes.`])
        : pick([`Un flocon de neige pèse environ $${dispNum}$ g.`, `Une paillette dorée des cartes de vœux a une épaisseur d'environ $${dispNum}$ m.`, `Un grain de sucre glace sur la bûche pèse environ $${dispNum}$ g.`]);
      const sci = `${tex(m)} \\times 10^{${k}}`;
      return exact({
        title: 'Flocons en notation scientifique', skill: 'Écrire un nombre en notation scientifique',
        statement: `${story} Écrire ce nombre en notation scientifique.`, instr: SCI, answer: `${txt(m)}×10^${k}`,
        hint1: "La notation scientifique s'écrit $a \\times 10^{n}$ avec $1 \\leqslant a < 10$ et $n$ entier relatif.",
        hint2: pos ? 'Compte de combien de rangs la virgule doit se déplacer vers la gauche pour obtenir un nombre entre $1$ et $10$.'
          : 'Compte de combien de rangs la virgule doit se déplacer vers la droite pour obtenir un nombre entre $1$ et $10$ : l’exposant sera négatif.',
        solution: `On place la virgule après le premier chiffre non nul : $${tex(m)}$. Il faut la déplacer de $${Math.abs(k)}$ rang${Math.abs(k) > 1 ? 's' : ''} vers la ${pos ? 'gauche' : 'droite'}.\n\nAinsi $${dispNum} = ${sci}$.`,
        params: { ask, m, k }
      });
    }
    const m1 = rnd(2, 9), m2 = rnd(2, 9), k1 = rnd(6, 9), k2 = -rnd(3, 5);
    let p = m1 * m2, e = k1 + k2;
    const raw = `${p} \\times 10^{${e}}`;
    let mant = p;
    if (p >= 10) { mant = p / 10; e += 1; }
    const sci = `${tex(mant)} \\times 10^{${e}}`;
    return exact({
      title: 'La masse de la neige', skill: 'Calculer avec des puissances de 10',
      statement: `Sur le toit de l'atelier, il est tombé $${m1} \\times 10^{${k1}}$ flocons. Chaque flocon a une masse de $${m2} \\times 10^{${k2}}$ g. Quelle est la masse totale de ces flocons, en grammes ? Donner le résultat en notation scientifique.`,
      instr: SCI, answer: `${txt(mant)}×10^${e}`,
      hint1: 'Multiplie les nombres entre eux et les puissances de $10$ entre elles.',
      hint2: '$10^{a} \\times 10^{b} = 10^{a+b}$ ; vérifie ensuite que le premier facteur est compris entre $1$ et $10$.',
      solution: `$${m1} \\times 10^{${k1}} \\times ${m2} \\times 10^{${k2}} = ${m1 * m2} \\times 10^{${k1} + (${k2})} = ${raw}$.` + (p >= 10 ? `\n\nOr $${p} = ${tex(mant)} \\times 10$, donc la masse vaut $${sci}$ g.` : `\n\nLa masse vaut $${sci}$ g.`),
      params: { ask, m1, m2, k1, k2 }
    });
  };

  // 4e : racine carrée
  F.n_racine = () => {
    const s = rnd(4, 25), aire = s * s;
    const story = pick([['Une nappe carrée pour la table du réveillon a une aire de', 'dm²', 'dm', 'la longueur de son côté'],
      ['Une plaque carrée de pain d’épices a une aire de', 'cm²', 'cm', 'la longueur de son côté'],
      ['Le tapis carré posé sous le sapin a une aire de', 'dm²', 'dm', 'la longueur de son côté'],
      ['Une carte de vœux carrée a une aire de', 'cm²', 'cm', 'la longueur de son côté']]);
    return exact({
      title: 'Le carré de Noël', skill: 'Utiliser la racine carrée',
      statement: `${story[0]} $${tex(aire)}$ ${story[1]}. Quelle est ${story[3]}, en ${story[2]} ?`,
      instr: INT, answer: String(s),
      hint1: `Si $c$ est la longueur du côté, alors $c \\times c = ${tex(aire)}$.`,
      hint2: `Cherche le nombre positif dont le carré vaut $${tex(aire)}$ : c'est la racine carrée de $${tex(aire)}$.`,
      solution: `$${s}^2 = ${tex(aire)}$, donc $\\sqrt{${tex(aire)}} = ${s}$.\n\nLe côté mesure $${s}$ ${story[2]}.`,
      params: { aire }
    });
  };

  // 3e, 2nde : PGCD (sachets identiques)
  const SACHETS = [['boules rouges', 'boules dorées'], ['chocolats noirs', 'chocolats blancs'], ['étoiles en bois', 'flocons en feutre'], ["sucres d'orge", 'clémentines']];
  F.n_pgcd = (lv) => {
    const [o1, o2] = pick(SACHETS);
    const g = rnd(3, lv === '2nde' ? 24 : 15);
    const x = rnd(2, 12), y = rnd(2, 12);
    if (x === y || gcd(x, y) !== 1) return null;
    const r = g * x, d = g * y;
    const ask = pick(['sachets', 'rouges']);
    const name = pick(FILLES);
    const lines = [];
    let A = Math.max(r, d), B = Math.min(r, d);
    while (B) { const q = Math.floor(A / B), rr = A % B; lines.push(`$${A} = ${B} \\times ${q} + ${rr}$`); A = B; B = rr; }
    return exact({
      title: 'Les sachets de Noël', skill: 'Utiliser le PGCD de deux entiers',
      statement: `${name} a $${r}$ ${o1} et $${d}$ ${o2}. Elle veut composer le plus grand nombre possible de sachets identiques (même nombre ${de(o1)} et même nombre ${de(o2)} dans chaque sachet), sans qu'il en reste aucun. `
        + (ask === 'sachets' ? 'Combien de sachets peut-elle composer ?' : `Combien ${de(o1)} y aura-t-il alors dans chaque sachet ?`),
      instr: INT, answer: String(ask === 'sachets' ? g : x),
      hint1: `Le nombre de sachets doit diviser à la fois $${r}$ et $${d}$.`,
      hint2: `Cherche le PGCD de $${r}$ et $${d}$, par exemple avec l'algorithme d'Euclide.`,
      solution: `Algorithme d'Euclide :\n\n${lines.join('\n\n')}\n\nLe dernier reste non nul est $${g}$ : $\\text{PGCD}(${r} ; ${d}) = ${g}$. On compose donc $${g}$ sachets.`
        + (ask === 'sachets' ? `\n\n${name} peut composer $${g}$ sachets.` : `\n\nChaque sachet contient $${r} \\div ${g} = ${x}$ ${o1}.`),
      params: { ask, r, d }
    });
  };

  // 3e : développement
  F.n_dev = () => {
    const a = rnd(1, 5), c = rnd(1, 5), b = nz(-9, 9), d = nz(-9, 9);
    const cs = [a * c, a * d + b * c, b * d];
    const f1 = `(${lin(a, b)})`, f2 = `(${lin(c, d)})`;
    const terms = `${tex(a * c)}x^{2} ${pm(a * d)}x ${pm(b * c)}x ${pm(b * d)}`.replace(/(^|\s)1x/g, '$1x');
    return exact({
      title: "L'étiquette de l'atelier", skill: 'Développer et réduire un produit',
      statement: `Sur l'étiquette d'un jouet, les lutins ont écrit l'expression $E = ${f1}${f2}$. Développer et réduire $E$.`,
      instr: 'Écrire la forme développée et réduite, par exemple 6x^2+7x-3.', answer: polyTxt(cs), answerType: 'developpement',
      hint1: 'Utilise la double distributivité : chaque terme de la première parenthèse multiplie chaque terme de la seconde.',
      hint2: 'Tu obtiens quatre termes ; regroupe ensuite les deux termes en $x$.',
      solution: `$E = ${f1}${f2} = ${terms}$.\n\nEn réduisant : $E = ${polyTex(cs)}$.`,
      params: { a, b, c, d }
    });
  };

  // 3e : factorisation par une identité remarquable
  F.n_factor = () => {
    const k = rnd(1, 6), m = rnd(1, 9);
    if (gcd(k, m) !== 1) return null;
    const kx = k === 1 ? 'x' : `${k}x`;
    const ans = `(${kx}-${m})(${kx}+${m})`;
    return exact({
      title: 'La vitrine du magasin', skill: 'Factoriser avec une identité remarquable',
      statement: `Pour décorer la vitrine, un lutin écrit en lettres de givre l'expression $F = ${k * k === 1 ? '' : k * k}x^{2} - ${m * m}$. Factoriser $F$.`,
      instr: 'Écrire la forme factorisée, par exemple (x-1)(3x+2).', answer: ans, answerType: 'factorisation',
      hint1: 'Reconnais une identité remarquable de la forme $a^2 - b^2$.',
      hint2: `Écris $${k * k === 1 ? '' : k * k}x^{2}$ et $${m * m}$ comme des carrés.`,
      solution: `$F = (${kx})^{2} - ${m}^{2}$ et $a^2 - b^2 = (a - b)(a + b)$.\n\nDonc $F = (${kx} - ${m})(${kx} + ${m})$.`,
      params: { k, m }
    });
  };

  // 2nde, 1re tronc commun, 1re techno : évolutions successives et réciproques
  const OBJETS_PRIX = ['casse-noisette en bois', "calendrier de l'Avent", 'coffret de chocolats', 'bonnet de laine', 'jeu de société', 'train électrique'];
  F.n_evolution = () => {
    const obj = pick(OBJETS_PRIX);
    const ask = pick(['prix', 'cm', 'reciproque']);
    const t1 = pick([5, 10, 15, 20, 25, 30, 40, 50]);
    const t2 = -pick([5, 10, 15, 20, 25, 30, 40]);
    const c1 = (100 + t1) / 100, c2 = (100 + t2) / 100;
    if (ask === 'prix') {
      const prix = rnd(8, 120);
      if ((prix * (100 + t1) * (100 + t2)) % 100 !== 0) return null;
      const fin = prix * (100 + t1) * (100 + t2) / 10000;
      return exact({
        title: 'Les prix de décembre', skill: 'Appliquer des évolutions successives',
        statement: `Au début du mois de décembre, un ${obj} coûte $${prix}$ €. Son prix augmente de $${t1}$ % à l'approche de Noël, puis baisse de $${-t2}$ % pendant les soldes de janvier. Quel est son prix final, en euros ?`,
        instr: EUR, answer: txt(fin, 2),
        hint1: `Augmenter de $${t1}$ % revient à multiplier par $${tex(c1)}$.`,
        hint2: `Baisser de $${-t2}$ % revient à multiplier par $${tex(c2)}$.`,
        solution: `$${prix} \\times ${tex(c1)} = ${tex(prix * c1, 2)}$, puis $${tex(prix * c1, 2)} \\times ${tex(c2)} = ${tex(fin, 2)}$.\n\nLe prix final est $${tex(fin, 2)}$ €.`,
        params: { ask, prix, t1, t2 }
      });
    }
    if (ask === 'cm') {
      const cm = (100 + t1) * (100 + t2) / 10000;
      return exact({
        title: 'Les prix de décembre', skill: 'Calculer un coefficient multiplicateur global',
        statement: `Le prix d'un ${obj} augmente de $${t1}$ % en décembre, puis baisse de $${-t2}$ % en janvier. Quel est le coefficient multiplicateur global associé à ces deux évolutions ?`,
        instr: 'Saisir la valeur décimale exacte, par exemple 0,935.', answer: txt(cm, 4),
        hint1: `Une hausse de $${t1}$ % correspond au coefficient $${tex(c1)}$, une baisse de $${-t2}$ % au coefficient $${tex(c2)}$.`,
        hint2: 'Le coefficient global d’évolutions successives est le produit des coefficients.',
        solution: `$CM = ${tex(c1)} \\times ${tex(c2)} = ${tex(cm, 4)}$.\n\nLe coefficient multiplicateur global est $${tex(cm, 4)}$.`,
        params: { ask, t1, t2 }
      });
    }
    const v = (100 / (100 + t1) - 1) * 100;
    if (nearTie(v, 1)) return null;
    const ans = roundTo(v, 1);
    return exact({
      title: 'Retour au prix de départ', skill: 'Déterminer une évolution réciproque',
      statement: `Le prix d'un ${obj} augmente de $${t1}$ % en décembre. Quel taux d'évolution faudrait-il appliquer ensuite pour revenir au prix initial ? Donner ce taux en %, arrondi à $0{,}1$ % (négatif pour une baisse).`,
      instr: ROUND, answer: txt(ans, 1),
      hint1: `Le coefficient multiplicateur de l'évolution réciproque est l'inverse de $${tex(c1)}$.`,
      hint2: `Calcule $\\frac{1}{${tex(c1)}}$, retranche $1$ puis exprime le résultat en pourcentage.`,
      solution: `$\\frac{1}{${tex(c1)}} \\approx ${tex(1 / c1, 4)}$ et $${tex(1 / c1, 4)} - 1 = ${tex(1 / c1 - 1, 4)}$.\n\nLe taux réciproque est environ $${tex(ans, 1)}$ %.`,
      params: { ask, t1 }
    });
  };

  // 1re tronc commun, 1re techno : proportion de proportion
  F.n_proportion = () => {
    const p1 = pick([20, 25, 40, 50, 60, 75, 80]), p2 = pick([10, 20, 25, 30, 40, 50, 60]);
    const ask = pick(['pourcent', 'nombre']);
    const total = pick([1200, 2000, 2400, 3000, 4000, 5000, 6000, 8000]);
    if (ask === 'nombre' && (total * p1 * p2) % 10000 !== 0) return null;
    const boisson = pick([['une boisson chaude', 'un chocolat chaud'], ['une gourmandise', 'des marrons chauds'], ['une décoration', 'une boule de verre soufflé'], ['un souvenir', 'une carte de vœux illustrée']]);
    const prop = p1 * p2 / 100;
    return exact({
      title: 'Les visiteurs du marché', skill: "Calculer une proportion d'une proportion",
      statement: `Un samedi, $${tex(total)}$ personnes visitent le marché de Noël. $${p1}$ % d'entre elles achètent ${boisson[0]} et, parmi ces acheteurs, $${p2}$ % choisissent ${boisson[1]}. `
        + (ask === 'pourcent' ? `Quel pourcentage des visiteurs a choisi ${boisson[1]} ?` : `Combien de visiteurs ont choisi ${boisson[1]} ?`),
      instr: ask === 'pourcent' ? NUM : INT, answer: ask === 'pourcent' ? txt(prop) : String(total * prop / 100),
      hint1: 'Prendre $p_2$ % de $p_1$ %, c’est multiplier les deux proportions.',
      hint2: `Calcule $${tex(p1 / 100)} \\times ${tex(p2 / 100)}$.`,
      solution: `$${tex(p1 / 100)} \\times ${tex(p2 / 100)} = ${tex(prop / 100)}$, soit $${tex(prop)}$ % des visiteurs.`
        + (ask === 'nombre' ? `\n\n$${tex(total)} \\times ${tex(prop / 100)} = ${tex(total * prop / 100)}$ visiteurs ont choisi ${boisson[1]}.` : `\n\nLa proportion cherchée est $${tex(prop)}$ %.`),
      params: { ask, total, p1, p2 }
    });
  };

  // 4e (fonctions), 1re tronc commun, 1re techno : pourcentage, remise
  const JOUETS = ['train électrique', 'château fort en bois', 'puzzle géant', 'robot lumineux', 'kit de peinture', 'jeu de construction'];
  F.n_pourcentage = () => {
    const obj = pick(JOUETS);
    const prix = rnd(12, 150), t = pick([10, 15, 20, 25, 30, 40, 50]);
    const ask = pick(['reduction', 'prix']);
    const red = prix * t / 100;
    return exact({
      title: 'La remise du magasin de jouets', skill: 'Appliquer un pourcentage',
      statement: `Pour Noël, un magasin de jouets fait une remise de $${t}$ % sur un ${obj} vendu $${prix}$ €. `
        + (ask === 'reduction' ? 'Quel est le montant de la remise, en euros ?' : 'Quel est le nouveau prix, en euros ?'),
      instr: EUR, answer: txt(ask === 'reduction' ? red : prix - red, 2),
      hint1: `Calculer $${t}$ % d'un nombre, c'est le multiplier par $\\frac{${t}}{100}$.`,
      hint2: ask === 'reduction' ? `Calcule $${prix} \\times \\frac{${t}}{100}$.` : 'Calcule d’abord la remise, puis retire-la du prix de départ.',
      solution: `Remise : $${prix} \\times \\frac{${t}}{100} = ${tex(red, 2)}$ €.`
        + (ask === 'prix' ? `\n\nNouveau prix : $${prix} - ${tex(red, 2)} = ${tex(prix - red, 2)}$ €.` : `\n\nLa remise est de $${tex(red, 2)}$ €.`),
      params: { ask, prix, t }
    });
  };

  // 2nde : identités remarquables en calcul mental
  F.n_identite = () => {
    const base = pick([10, 20, 30, 40, 50, 60, 70, 80, 90, 100]), k = rnd(1, 4);
    const form = pick(['carre+', 'carre-', 'produit']);
    const L = pick(LUTINS);
    let expr, sol, ans;
    if (form === 'carre+') { ans = (base + k) * (base + k); expr = `${base + k}^{2}`; sol = `$${base + k}^{2} = (${base} + ${k})^{2} = ${base}^{2} + 2 \\times ${base} \\times ${k} + ${k}^{2} = ${tex(base * base)} + ${2 * base * k} + ${k * k} = ${tex(ans)}$`; }
    else if (form === 'carre-') { ans = (base - k) * (base - k); expr = `${base - k}^{2}`; sol = `$${base - k}^{2} = (${base} - ${k})^{2} = ${base}^{2} - 2 \\times ${base} \\times ${k} + ${k}^{2} = ${tex(base * base)} - ${2 * base * k} + ${k * k} = ${tex(ans)}$`; }
    else { ans = (base - k) * (base + k); expr = `${base - k} \\times ${base + k}`; sol = `$${base - k} \\times ${base + k} = (${base} - ${k})(${base} + ${k}) = ${base}^{2} - ${k}^{2} = ${tex(base * base)} - ${k * k} = ${tex(ans)}$`; }
    return exact({
      title: 'Le calcul mental du lutin', skill: 'Utiliser une identité remarquable pour calculer',
      statement: `Le lutin ${L} doit calculer de tête $${expr}$ pour commander des rubans. À l'aide d'une identité remarquable, effectuer ce calcul.`,
      instr: INT, answer: String(ans),
      hint1: form === 'produit' ? `Écris $${base - k}$ et $${base + k}$ à l'aide de $${base}$ et de $${k}$.` : `Écris $${form === 'carre+' ? base + k : base - k}$ comme $${base} ${form === 'carre+' ? '+' : '-'} ${k}$.`,
      hint2: form === 'produit' ? 'Utilise $(a - b)(a + b) = a^2 - b^2$.' : form === 'carre+' ? 'Utilise $(a + b)^2 = a^2 + 2ab + b^2$.' : 'Utilise $(a - b)^2 = a^2 - 2ab + b^2$.',
      solution: `${sol}.\n\nLe résultat est $${tex(ans)}$.`,
      params: { form, base, k }
    });
  };

  // 1re (suites), 1re techno (fonctions) : suite arithmétique
  F.s_arith_terme = () => {
    const story = pick(['guirlande', 'neige', 'cartes']);
    let u0, r, n, statement;
    if (story === 'guirlande') { u0 = rnd(20, 80); r = rnd(3, 15); n = rnd(10, 24); statement = `Le $1^{\\text{er}}$ décembre, la guirlande de la place compte $${u0}$ ampoules allumées ; chaque jour, les lutins en allument $${r}$ de plus. On note $u_n$ le nombre d'ampoules allumées $n$ jours après le $1^{\\text{er}}$ décembre, avec $u_0 = ${u0}$.`; }
    else if (story === 'neige') { u0 = rnd(80, 150); r = -rnd(2, 5); n = rnd(5, 15); statement = `Au début du redoux, la couche de neige sur le toit de l'atelier mesure $${u0}$ mm ; elle diminue ensuite de $${-r}$ mm par jour. On note $u_n$ l'épaisseur (en mm) au bout de $n$ jours, avec $u_0 = ${u0}$.`; }
    else { u0 = rnd(100, 400); r = rnd(20, 90); n = rnd(8, 30); statement = `Le premier jour, le bureau de poste du Père Noël reçoit $${u0}$ lettres ; chaque jour suivant, il en reçoit $${r}$ de plus que la veille. On note $u_n$ le nombre de lettres reçues le jour $n$, avec $u_0 = ${u0}$.`; }
    const ans = u0 + n * r;
    return exact({
      title: 'Une suite arithmétique de Noël', skill: "Calculer un terme d'une suite arithmétique",
      statement: `${statement} La suite $(u_n)$ est arithmétique. Calculer $u_{${n}}$.`, instr: INT, answer: String(ans),
      hint1: `Repère le premier terme $u_0$ et la raison $r$ (ici $r = ${tex(r)}$).`,
      hint2: 'Pour une suite arithmétique, $u_n = u_0 + n \\times r$.',
      solution: `$(u_n)$ est arithmétique de premier terme $u_0 = ${u0}$ et de raison $${tex(r)}$.\n\n$u_{${n}} = ${u0} + ${n} \\times ${par(r)} = ${u0} ${pm(n * r)} = ${tex(ans)}$.\n\nDonc $u_{${n}} = ${tex(ans)}$.`,
      params: { u0, r, n }
    });
  };

  // 1re, 1re techno : suite géométrique
  F.s_geom_terme = () => {
    const q = pick([2, 3]);
    const u0 = rnd(1, 6);
    const n = q === 2 ? rnd(4, 10) : rnd(3, 6);
    const ans = u0 * Math.pow(q, n);
    const story = pick([`Le jour $0$, $${u0}$ lutin${u0 > 1 ? 's' : ''} reçoi${u0 > 1 ? 'vent' : 't'} la nouvelle de l'arrivée du traîneau ; chaque jour, le nombre de lutins qui reçoivent la nouvelle est multiplié par $${q}$.`,
      `Le jour $0$, la vitrine compte $${u0}$ flocon${u0 > 1 ? 's' : ''} en papier ; chaque jour, les enfants multiplient le nombre de flocons par $${q}$.`,
      `Une chaîne de cartes de vœux démarre le jour $0$ avec $${u0}$ carte${u0 > 1 ? 's' : ''} ; chaque jour, le nombre de cartes envoyées est multiplié par $${q}$.`]);
    return exact({
      title: 'Une suite géométrique de Noël', skill: "Calculer un terme d'une suite géométrique",
      statement: `${story} On note $u_n$ ce nombre le jour $n$ : $(u_n)$ est géométrique de premier terme $u_0 = ${u0}$. Calculer $u_{${n}}$.`,
      instr: INT, answer: String(ans),
      hint1: `La raison de la suite géométrique est $q = ${q}$.`,
      hint2: 'Pour une suite géométrique, $u_n = u_0 \\times q^{n}$.',
      solution: `$u_{${n}} = ${u0} \\times ${q}^{${n}} = ${u0} \\times ${tex(Math.pow(q, n))} = ${tex(ans)}$.\n\nDonc $u_{${n}} = ${tex(ans)}$.`,
      params: { u0, q, n }
    });
  };

  // 1re : somme de termes d'une suite arithmétique
  F.s_arith_somme = () => {
    const u0 = rnd(2, 30), r = rnd(2, 9), n = rnd(10, 25);
    const last = u0 + (n - 1) * r;
    const S = n * (u0 + last) / 2;
    return exact({
      title: "Les biscuits de l'Avent", skill: "Calculer la somme de termes consécutifs d'une suite arithmétique",
      statement: `Pendant l'Avent, la boulangerie du village cuit $${u0}$ biscuits le premier jour (jour $0$), puis $${r}$ biscuits de plus chaque jour que la veille. On note $u_n$ le nombre de biscuits cuits le jour $n$. Calculer le nombre total de biscuits cuits pendant les $${n}$ premiers jours, c'est-à-dire $S = u_0 + u_1 + \\dots + u_{${n - 1}}$.`,
      instr: INT, answer: String(S),
      hint1: `$(u_n)$ est arithmétique de raison $${r}$ ; calcule d'abord le dernier terme $u_{${n - 1}}$.`,
      hint2: 'Somme de termes consécutifs d’une suite arithmétique : nombre de termes × (premier terme + dernier terme) ÷ 2.',
      solution: `$u_{${n - 1}} = ${u0} + ${n - 1} \\times ${r} = ${last}$.\n\n$S = ${n} \\times \\frac{${u0} + ${last}}{2} = ${n} \\times \\frac{${u0 + last}}{2} = ${tex(S)}$.\n\nLa boulangerie a cuit $${tex(S)}$ biscuits.`,
      params: { u0, r, n }
    });
  };

  // 1re : seuil d'une suite géométrique
  F.s_seuil = () => {
    const u0 = rnd(2, 20), q = pick([2, 3]), seuil = pick([500, 1000, 2000, 5000, 10000, 20000, 50000]);
    let u = u0, n = 0;
    const vals = [];
    while (u <= seuil) { vals.push(u); u *= q; n++; }
    return exact({
      title: 'La boule de neige', skill: "Déterminer un seuil pour une suite géométrique",
      statement: `Une boule de neige roule et grossit : on modélise sa masse (en g) par la suite géométrique $(u_n)$ de premier terme $u_0 = ${u0}$ et de raison $${q}$, où $n$ est le nombre de tours effectués. À partir de quel rang $n$ a-t-on $u_n > ${tex(seuil)}$ ?`,
      instr: INT, answer: String(n),
      hint1: `Calcule les termes successifs en multipliant par $${q}$ à chaque fois.`,
      hint2: `Arrête-toi au premier terme strictement supérieur à $${tex(seuil)}$.`,
      solution: `$u_n = ${u0} \\times ${q}^{n}$. On a $u_{${n - 1}} = ${tex(vals[vals.length - 1])} \\leqslant ${tex(seuil)}$ et $u_{${n}} = ${tex(u)} > ${tex(seuil)}$.\n\nLe plus petit rang cherché est $n = ${n}$.`,
      params: { u0, q, seuil }
    });
  };

  // Terminale : restes de puissances (congruences)
  F.t_reste_puissance = () => {
    const a = rnd(2, 9), m = rnd(3, 11);
    if (gcd(a, m) !== 1 || a % m === 1 || a % m === 0) return null;
    const n = rnd(20, 99);
    const pows = [];
    let p = 0, v = 1;
    do { v = (v * a) % m; p++; pows.push(v); } while (v !== 1);
    if (p < 2) return null;
    const q = Math.floor(n / p), r = n % p;
    const ans = r === 0 ? 1 : pows[r - 1];
    const L = pick(LUTINS);
    return exact({
      title: 'Les flocons du lutin Euclide', skill: 'Utiliser les congruences pour trouver un reste',
      statement: `Le lutin ${L} découpe $${a}^{${n}}$ flocons de papier et les répartit équitablement dans $${m}$ boîtes, en en mettant le plus possible dans chacune. Combien de flocons restera-t-il ? Autrement dit, quel est le reste de la division euclidienne de $${a}^{${n}}$ par $${m}$ ?`,
      instr: INT, answer: String(ans),
      hint1: `Calcule les restes de $${a}^{1}, ${a}^{2}, ${a}^{3}, \\dots$ modulo $${m}$ jusqu'à retrouver $1$.`,
      hint2: `Si $${a}^{p} \\equiv 1 \\pmod{${m}}$, écris la division euclidienne de $${n}$ par $p$.`,
      solution: pows.map((x, i) => `$${a}^{${i + 1}} \\equiv ${x} \\pmod{${m}}$`).join(' ; ') + '.'
        + `\n\n$${n} = ${p} \\times ${q} + ${r}$, donc $${a}^{${n}} = (${a}^{${p}})^{${q}} \\times ${a}^{${r}} \\equiv 1^{${q}} \\times ${a}^{${r}} \\equiv ${ans} \\pmod{${m}}$.\n\nIl restera $${ans}$ flocon${ans > 1 ? 's' : ''}.`,
      params: { a, m, n }
    });
  };

  // Terminale : suite définie par récurrence
  F.t_recurrence = () => {
    const a = pick([2, 3, -2]), b = nz(-6, 6), u0 = rnd(-3, 5), n = rnd(3, 5);
    const vals = [u0];
    for (let i = 0; i < n; i++) vals.push(a * vals[i] + b);
    if (Math.abs(vals[n]) > 5000) return null;
    return exact({
      title: 'La suite du traîneau', skill: 'Calculer les termes d’une suite définie par récurrence',
      statement: `Pour régler l'éclairage du traîneau, un lutin utilise la suite $(u_n)$ définie par $u_0 = ${tex(u0)}$ et, pour tout entier naturel $n$, $u_{n+1} = ${a}u_n ${pm(b)}$. Calculer $u_{${n}}$.`,
      instr: INT_REL, answer: String(vals[n]),
      hint1: 'Calcule les termes un par un à partir de $u_0$.',
      hint2: 'Calcule $u_1$ à partir de $u_0$ avec la relation de récurrence, puis $u_2$ à partir de $u_1$, et ainsi de suite.',
      solution: vals.slice(1).map((v, i) => `$u_{${i + 1}} = ${a} \\times ${par(vals[i])} ${pm(b)} = ${tex(v)}$`).join('\n\n') + `\n\nDonc $u_{${n}} = ${tex(vals[n])}$.`,
      params: { a, b, u0, n }
    });
  };

  // Terminale (maths expertes) : nombres complexes
  const TRIPLETS2 = [[3, 4], [6, 8], [5, 12], [8, 15], [7, 24], [20, 21], [9, 12], [12, 16]];
  const cxTex = (a, b) => `${tex(a)} ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : tex(Math.abs(b))}i`;
  F.t_complexe = () => {
    const ask = pick(['module', 're', 'im']);
    if (ask === 'module') {
      let [a, b] = pick(TRIPLETS2);
      if (Math.random() < 0.5) [a, b] = [b, a];
      a *= pick([1, -1]); b *= pick([1, -1]);
      const mod = Math.sqrt(a * a + b * b);
      return exact({
        title: "L'étoile du sapin", skill: "Calculer le module d'un nombre complexe",
        statement: `Dans le plan complexe, le pied du sapin est à l'origine $O$ et l'étoile est au point $E$ d'affixe $z = ${cxTex(a, b)}$. Calculer la distance $OE$, c'est-à-dire $|z|$.`,
        instr: INT, answer: String(mod),
        hint1: 'Pour $z = a + ib$, $|z| = \\sqrt{a^2 + b^2}$.',
        hint2: `Ici $a = ${tex(a)}$ et $b = ${tex(b)}$.`,
        solution: `$|z| = \\sqrt{${par(a)}^{2} + ${par(b)}^{2}} = \\sqrt{${a * a} + ${b * b}} = \\sqrt{${a * a + b * b}} = ${mod}$.\n\nDonc $|z| = ${mod}$.`,
        params: { ask, a, b }
      });
    }
    const a = nz(-6, 6), b = nz(-6, 6), c = nz(-6, 6), d = nz(-6, 6);
    const re = a * c - b * d, im = a * d + b * c;
    return exact({
      title: 'Les guirlandes complexes', skill: 'Multiplier deux nombres complexes',
      statement: `Deux guirlandes lumineuses sont codées par les nombres complexes $z = ${cxTex(a, b)}$ et $z' = ${cxTex(c, d)}$. Calculer la partie ${ask === 're' ? 'réelle' : 'imaginaire'} du produit $zz'$.`,
      instr: INT_REL, answer: String(ask === 're' ? re : im),
      hint1: 'Développe $(a + ib)(c + id)$, puis remplace $i^2$ par $-1$.',
      hint2: `La partie réelle est $ac - bd$, la partie imaginaire $ad + bc$.`,
      solution: `$zz' = (${cxTex(a, b)})(${cxTex(c, d)}) = ${tex(a * c)} ${smono(a * d, 'i')} ${smono(b * c, 'i')} ${smono(b * d, 'i^2')} =${cxTex(re, im === 0 ? 0 : im).replace(/ [+-] 0i$/, '')}$.\n\nLa partie ${ask === 're' ? 'réelle' : 'imaginaire'} de $zz'$ est $${tex(ask === 're' ? re : im)}$.`,
      params: { ask, a, b, c, d }
    });
  };

  // Terminale : congruences et calendrier (QCM)
  const JOURS = ['vendredi', 'samedi', 'dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi'];
  F.t_jour = () => {
    const n = rnd(8, 400);
    if (n % 7 === 0) return null;
    const q = Math.floor(n / 7), r = n % 7;
    const day = JOURS[r];
    const others = shuffle(JOURS.filter((j) => j !== day)).slice(0, 3);
    return mcq({
      title: 'Le calendrier des lutins', skill: 'Utiliser les congruences modulo 7',
      statement: `Le vendredi 25 décembre 2026, les lutins fêtent Noël. Quel jour de la semaine sera-t-on $${n}$ jours plus tard ?`,
      correct: day, distractors: others,
      hint1: 'Les jours de la semaine reviennent tous les $7$ jours : raisonne modulo $7$.',
      hint2: `Cherche le reste de la division euclidienne de $${n}$ par $7$.`,
      solution: `$${n} = 7 \\times ${q} + ${r}$, donc $${n} \\equiv ${r} \\pmod{7}$.\n\nAvancer de $${n}$ jours revient à avancer de $${r}$ jour${r > 1 ? 's' : ''} à partir du vendredi : on sera un ${day}.`,
      params: { n }
    });
  };

  // ===========================================================================
  // GÉOMÉTRIE ET GRANDEURS
  // ===========================================================================

  const CADRES = [['une fenêtre', 'La fenêtre'], ['une porte vitrée', 'La porte vitrée'], ['un miroir', 'Le miroir'], ['une vitrine', 'La vitrine']];
  F.g_perimetre = () => {
    const [un, le] = pick(CADRES);
    const Lcm = rnd(10, 25) * 10, l = rnd(12, 30) * 5;
    const name = pick(ENFANTS);
    const ans = 2 * (Lcm + l);
    return exact({
      title: 'La guirlande de la fenêtre', skill: "Calculer le périmètre d'un rectangle",
      statement: `${name} veut entourer ${un} rectangulaire d'une guirlande lumineuse. ${le} mesure $${tex(Lcm / 100)}$ m de long et $${l}$ cm de large. Quelle longueur de guirlande faut-il, en cm, pour en faire exactement le tour ?`,
      instr: INT, answer: String(ans),
      hint1: "Convertis d'abord les deux longueurs dans la même unité : $1$ m correspond à $100$ cm.",
      hint2: "Le périmètre d'un rectangle est $2 \\times (\\text{longueur} + \\text{largeur})$.",
      solution: `$${tex(Lcm / 100)}$ m $= ${Lcm}$ cm.\n\n$P = 2 \\times (${Lcm} + ${l}) = 2 \\times ${Lcm + l} = ${ans}$.\n\nIl faut $${ans}$ cm de guirlande.`,
      params: { Lcm, l }
    });
  };

  F.g_aire_rect = () => {
    const L = rnd(20, 60), l = rnd(10, 40);
    if (l >= L) return null;
    const c = Math.random() < 0.5 ? rnd(3, Math.min(l - 2, 12)) : 0;
    const name = pick(ENFANTS);
    const ans = L * l - c * c;
    return exact({
      title: 'Le papier cadeau', skill: "Calculer l'aire d'un rectangle",
      statement: `Pour emballer un cadeau, ${name} découpe dans du papier doré un rectangle de $${L}$ cm sur $${l}$ cm.`
        + (c ? ` On retire ensuite dans un coin un carré de $${c}$ cm de côté.` : '') + ` Quelle est l'aire ${c ? 'de la pièce restante' : 'de ce rectangle'}, en cm² ?`,
      instr: INT, answer: String(ans),
      hint1: "L'aire d'un rectangle est longueur × largeur.",
      hint2: c ? "Retire l'aire du carré : côté × côté." : `Multiplie $${L}$ par $${l}$.`,
      solution: `Aire du rectangle : $${L} \\times ${l} = ${L * l}$ cm².` + (c ? `\n\nAire du carré : $${c} \\times ${c} = ${c * c}$ cm².\n\nAire restante : $${L * l} - ${c * c} = ${ans}$ cm².` : '') + `\n\nL'aire cherchée est $${ans}$ cm².`,
      params: { L, l, c }
    });
  };

  const DESTINATIONS = ['à la forêt des sapins', 'au village des rennes', 'sur la grande place illuminée', 'au chalet des lutins', 'à la patinoire'];
  F.g_duree = () => {
    const h1 = rnd(16, 20), m1 = rnd(0, 11) * 5, dur = rnd(5, 34) * 5;
    const t1 = h1 * 60 + m1, t2 = t1 + dur;
    const h2 = Math.floor(t2 / 60), m2 = t2 % 60;
    if (h2 > 23) return null;
    return exact({
      title: 'Le voyage du traîneau', skill: 'Calculer une durée',
      statement: `Le traîneau quitte l'atelier à $${h1}$ h $${pad2(m1)}$ et arrive ${pick(DESTINATIONS)} à $${h2}$ h $${pad2(m2)}$. Combien de minutes dure le voyage ?`,
      instr: INT, answer: String(dur),
      hint1: "Compte d'abord les minutes jusqu'à l'heure pleine suivante, puis les heures entières.",
      hint2: 'Une heure compte $60$ minutes.',
      solution: `$${h1}$ h $${pad2(m1)}$ correspond à $${h1} \\times 60 + ${m1} = ${t1}$ min après minuit et $${h2}$ h $${pad2(m2)}$ à $${h2} \\times 60 + ${m2} = ${t2}$ min.\n\nDurée : $${t2} - ${t1} = ${dur}$.\n\nLe voyage dure $${dur}$ minutes.`,
      params: { h1, m1, h2, m2 }
    });
  };

  F.g_volume_pave = () => {
    const a = rnd(4, 20), b = rnd(3, 15), c = rnd(2, 10);
    const obj = pick(['Une boîte de chocolats', 'Un paquet cadeau', 'Un coffret de biscuits', 'Une boîte à décorations']);
    const ans = a * b * c;
    return exact({
      title: 'Le volume du paquet', skill: "Calculer le volume d'un pavé droit",
      statement: `${obj} a la forme d'un pavé droit de $${a}$ cm de long, $${b}$ cm de large et $${c}$ cm de haut. Quel est son volume, en cm³ ?`,
      instr: INT, answer: String(ans),
      hint1: "Le volume d'un pavé droit est longueur × largeur × hauteur.",
      hint2: "Multiplie d'abord deux des dimensions entre elles.",
      solution: `$V = ${a} \\times ${b} \\times ${c} = ${a * b} \\times ${c} = ${tex(ans)}$.\n\nLe volume est $${tex(ans)}$ cm³.`,
      params: { a, b, c }
    });
  };

  F.g_angle_triangle = () => {
    const kind = pick(['quelconque', 'isocele']);
    const L = pick(LUTINS);
    if (kind === 'quelconque') {
      const x = rnd(20, 110), y = rnd(20, 110);
      if (x + y > 160) return null;
      const ans = 180 - x - y;
      return exact({
        title: "L'étoile en carton", skill: "Utiliser la somme des angles d'un triangle",
        statement: `Le lutin ${L} découpe un triangle $ABC$ dans du carton doré pour fabriquer une étoile. Il mesure $\\widehat{A} = ${x}^\\circ$ et $\\widehat{B} = ${y}^\\circ$. Quelle est la mesure de l'angle $\\widehat{C}$, en degrés ?`,
        instr: INT, answer: String(ans),
        hint1: "La somme des mesures des angles d'un triangle vaut $180^\\circ$.",
        hint2: 'Soustrais de $180$ les deux mesures connues.',
        solution: `$\\widehat{C} = 180^\\circ - ${x}^\\circ - ${y}^\\circ = ${ans}^\\circ$.\n\nL'angle $\\widehat{C}$ mesure $${ans}^\\circ$.`,
        params: { kind, x, y }
      });
    }
    const x = rnd(10, 70) * 2;
    const ans = (180 - x) / 2;
    return exact({
      title: 'Le sapin triangulaire', skill: "Utiliser la somme des angles d'un triangle isocèle",
      statement: `Sur une carte de vœux, un sapin est dessiné comme un triangle $ABC$ isocèle en $A$ (la pointe du sapin), avec $\\widehat{BAC} = ${x}^\\circ$. Quelle est la mesure de l'angle $\\widehat{ABC}$, en degrés ?`,
      instr: INT, answer: String(ans),
      hint1: "La somme des mesures des angles d'un triangle vaut $180^\\circ$.",
      hint2: 'Dans un triangle isocèle, les deux angles à la base ont la même mesure.',
      solution: `$\\widehat{ABC} + \\widehat{ACB} = 180^\\circ - ${x}^\\circ = ${180 - x}^\\circ$ et ces deux angles sont égaux.\n\n$\\widehat{ABC} = ${180 - x}^\\circ \\div 2 = ${ans}^\\circ$.`,
      params: { kind, x }
    });
  };

  F.g_aire_triangle = () => {
    const b = rnd(4, 30), h = rnd(3, 20);
    const obj = pick(['Un fanion triangulaire du marché de Noël', 'Un sapin en feutrine de forme triangulaire', 'Une part de galette vue de dessus, assimilée à un triangle,', 'Un triangle de papier pour une étoile']);
    const ans = b * h / 2;
    return exact({
      title: 'Le fanion de Noël', skill: "Calculer l'aire d'un triangle",
      statement: `${obj} a une base de $${b}$ cm et une hauteur relative à cette base de $${h}$ cm. Quelle est son aire, en cm² ?`,
      instr: NUM, answer: txt(ans),
      hint1: "L'aire d'un triangle est $\\frac{\\text{base} \\times \\text{hauteur}}{2}$.",
      hint2: `Calcule d'abord $${b} \\times ${h}$.`,
      solution: `$\\mathcal{A} = \\frac{${b} \\times ${h}}{2} = \\frac{${b * h}}{2} = ${tex(ans)}$.\n\nL'aire est $${tex(ans)}$ cm².`,
      params: { b, h }
    });
  };

  F.g_prisme = () => {
    const b = rnd(3, 12), h = rnd(3, 12), L = rnd(8, 30);
    if ((b * h) % 2) return null;
    const base = b * h / 2, ans = base * L;
    return exact({
      title: 'Le ballotin en prisme', skill: "Calculer le volume d'un prisme droit",
      statement: `Un ballotin de chocolats a la forme d'un prisme droit. Sa base est un triangle de base $${b}$ cm et de hauteur $${h}$ cm, et la hauteur du prisme (sa longueur) est $${L}$ cm. Quel est son volume, en cm³ ?`,
      instr: INT, answer: String(ans),
      hint1: "Le volume d'un prisme droit est l'aire de la base × la hauteur du prisme.",
      hint2: "Calcule d'abord l'aire du triangle de base.",
      solution: `Aire de la base : $\\frac{${b} \\times ${h}}{2} = ${base}$ cm².\n\n$V = ${base} \\times ${L} = ${tex(ans)}$.\n\nLe volume du ballotin est $${tex(ans)}$ cm³.`,
      params: { b, h, L }
    });
  };

  F.g_cylindre = () => {
    const r = rnd(2, 10), h = rnd(5, 25);
    const v = Math.PI * r * r * h;
    if (nearTie(v, 0)) return null;
    const ans = Math.round(v);
    const obj = pick(['Une boîte à biscuits cylindrique', 'Un pot de chocolat chaud en poudre cylindrique', 'Une bougie cylindrique', 'Une boîte à bonnets cylindrique']);
    return exact({
      title: 'La boîte cylindrique', skill: "Calculer le volume d'un cylindre",
      statement: `${obj} a un rayon de $${r}$ cm et une hauteur de $${h}$ cm. Quel est son volume, en cm³, arrondi à l'unité ?`,
      instr: ROUND, answer: String(ans),
      hint1: "Le volume d'un cylindre est l'aire du disque de base × la hauteur.",
      hint2: "L'aire d'un disque de rayon $r$ est $\\pi \\times r^2$.",
      solution: `$V = \\pi \\times ${r}^{2} \\times ${h} = ${r * r * h}\\pi \\approx ${tex(ans)}$.\n\nLe volume est d'environ $${tex(ans)}$ cm³.`,
      params: { r, h }
    });
  };

  const PYTH_HYP = [
    ['Une guirlande est tendue en ligne droite du sommet d’un sapin haut de {a} m jusqu’à un piquet planté à {b} m du pied du sapin. Le sapin est vertical et le sol horizontal.', 'la longueur de la guirlande', 'm', 'guirlande'],
    ['Pour charger le traîneau, les lutins installent une rampe : elle monte à {a} m de hauteur et son pied est à {b} m du traîneau, sur un sol horizontal.', 'la longueur de la rampe', 'm', 'rampe'],
    ['Une carte de vœux rectangulaire mesure {a} cm sur {b} cm. On colle un ruban doré le long d’une diagonale.', 'la longueur du ruban', 'cm', 'diagonale']];
  F.g_pyth_hyp = () => {
    const [tpl, what, u, hyp] = pick(PYTH_HYP);
    const a = u === 'cm' ? rnd(6, 25) : rnd(15, 60) / 10, b = u === 'cm' ? rnd(8, 30) : rnd(10, 50) / 10;
    const s = a * a + b * b, v = Math.sqrt(s);
    if (nearTie(v, 1)) return null;
    const ans = roundTo(v, 1);
    return exact({
      title: 'Pythagore au pôle Nord', skill: "Calculer la longueur de l'hypoténuse",
      statement: `${tpl.replace('{a}', `$${tex(a)}$`).replace('{b}', `$${tex(b)}$`)} Calculer ${what}, arrondie au dixième de ${u === 'cm' ? 'centimètre' : 'mètre'}.`,
      instr: ROUND, answer: txt(ans, 1),
      hint1: `Repère le triangle rectangle : la ${hyp} en est l'hypoténuse.`,
      hint2: "Théorème de Pythagore : le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés.",
      solution: `Le triangle est rectangle et la ${hyp} est son hypoténuse. D'après le théorème de Pythagore :\n\n$L^2 = ${tex(a)}^{2} + ${tex(b)}^{2} = ${tex(a * a, 2)} + ${tex(b * b, 2)} = ${tex(s, 2)}$.\n\n$L = \\sqrt{${tex(s, 2)}} \\approx ${tex(ans, 1)}$.\n\n${what.charAt(0).toUpperCase() + what.slice(1)} est d'environ $${tex(ans, 1)}$ ${u}.`,
      params: { a, b }
    });
  };

  F.g_pyth_cote = () => {
    const c = rnd(20, 60) / 10, a = rnd(5, 40) / 10;
    if (a > c - 0.3) return null;
    const s = c * c - a * a, v = Math.sqrt(s);
    if (nearTie(v, 1)) return null;
    const ans = roundTo(v, 1);
    const obj = pick(["Une échelle", 'Une planche de luge', 'Un long sucre d’orge géant']);
    return exact({
      title: "L'échelle du lutin", skill: "Calculer la longueur d'un côté de l'angle droit",
      statement: `${obj} de $${tex(c)}$ m est appuyé${obj === 'Un long sucre d’orge géant' ? '' : 'e'} contre le mur vertical de l'atelier. Son pied est posé sur le sol horizontal, à $${tex(a)}$ m du mur. À quelle hauteur arrive son sommet sur le mur ? Donner la valeur arrondie au dixième de mètre.`,
      instr: ROUND, answer: txt(ans, 1),
      hint1: `Le triangle formé par le mur, le sol et l'objet est rectangle ; l'hypoténuse mesure $${tex(c)}$ m.`,
      hint2: "D'après le théorème de Pythagore : $h^2 = \\text{hypoténuse}^2 - \\text{côté connu}^2$.",
      solution: `D'après le théorème de Pythagore : $h^2 = ${tex(c)}^{2} - ${tex(a)}^{2} = ${tex(c * c, 2)} - ${tex(a * a, 2)} = ${tex(s, 2)}$.\n\n$h = \\sqrt{${tex(s, 2)}} \\approx ${tex(ans, 1)}$.\n\nLe sommet arrive à environ $${tex(ans, 1)}$ m de hauteur.`,
      params: { c, a }
    });
  };

  F.g_pyramide = () => {
    if (Math.random() < 0.5) {
      const c = rnd(6, 30), h = rnd(6, 30);
      if ((c * c * h) % 3) return null;
      const ans = c * c * h / 3;
      return exact({
        title: 'Le sapin en carton', skill: "Calculer le volume d'une pyramide",
        statement: `Un sapin décoratif en carton a la forme d'une pyramide à base carrée de côté $${c}$ cm et de hauteur $${h}$ cm. Quel est son volume, en cm³ ?`,
        instr: INT, answer: String(ans),
        hint1: "Le volume d'une pyramide est $\\frac{1}{3} \\times \\text{aire de la base} \\times \\text{hauteur}$.",
        hint2: `La base est un carré de côté $${c}$ cm.`,
        solution: `Aire de la base : $${c} \\times ${c} = ${c * c}$ cm².\n\n$V = \\frac{1}{3} \\times ${c * c} \\times ${h} = \\frac{${tex(c * c * h)}}{3} = ${tex(ans)}$.\n\nLe volume du sapin est $${tex(ans)}$ cm³.`,
        params: { kind: 'pyramide', c, h }
      });
    }
    const r = rnd(4, 12), h = rnd(10, 35);
    const v = Math.PI * r * r * h / 3;
    if (nearTie(v, 0)) return null;
    const ans = Math.round(v);
    return exact({
      title: 'Le chapeau de lutin', skill: "Calculer le volume d'un cône",
      statement: `Un chapeau de lutin a la forme d'un cône de révolution de rayon $${r}$ cm et de hauteur $${h}$ cm. Quel est son volume, en cm³, arrondi à l'unité ?`,
      instr: ROUND, answer: String(ans),
      hint1: "Le volume d'un cône est $\\frac{1}{3} \\times \\text{aire de la base} \\times \\text{hauteur}$.",
      hint2: "La base est un disque : son aire est $\\pi \\times r^2$.",
      solution: `$V = \\frac{1}{3} \\times \\pi \\times ${r}^{2} \\times ${h} = \\frac{${r * r * h}\\pi}{3} \\approx ${tex(ans)}$.\n\nLe volume du chapeau est d'environ $${tex(ans)}$ cm³.`,
      params: { kind: 'cone', r, h }
    });
  };

  F.g_thales = () => {
    const bcm = rnd(8, 15) * 10, scm = rnd(4, 12) * 10, k = rnd(3, 9);
    const b = bcm / 100, s = scm / 100, S = scm * k / 100, H = bcm * k / 100;
    const L = pick(LUTINS);
    return exact({
      title: "L'ombre du grand sapin", skill: 'Utiliser le théorème de Thalès',
      statement: `Par une journée ensoleillée, le lutin ${L}, qui mesure $${tex(b)}$ m, a une ombre de $${tex(s)}$ m. Au même moment, l'ombre du grand sapin de la place mesure $${tex(S)}$ m. Le lutin et le sapin sont verticaux, le sol est horizontal et les rayons du soleil sont parallèles. Quelle est la hauteur du sapin, en mètres ?`,
      instr: NUM, answer: txt(H),
      hint1: 'Le lutin et son ombre, le sapin et son ombre forment deux triangles en configuration de Thalès.',
      hint2: `Les longueurs sont proportionnelles : $\\frac{h}{${tex(S)}} = \\frac{${tex(b)}}{${tex(s)}}$.`,
      solution: `D'après le théorème de Thalès, $\\frac{h}{${tex(S)}} = \\frac{${tex(b)}}{${tex(s)}}$.\n\n$h = \\frac{${tex(b)} \\times ${tex(S)}}{${tex(s)}} = ${tex(H)}$.\n\nLe sapin mesure $${tex(H)}$ m.`,
      params: { b, s, S }
    });
  };

  F.g_trigo_angle = () => {
    const h = rnd(10, 40) / 10, d = rnd(30, 120) / 10;
    const v = Math.atan(h / d) * 180 / Math.PI;
    if (nearTie(v, 0)) return null;
    const ans = Math.round(v);
    return exact({
      title: 'La piste de luge', skill: "Calculer un angle avec la tangente",
      statement: `Une piste de luge rectiligne descend d'une hauteur de $${tex(h)}$ m sur une distance horizontale de $${tex(d)}$ m. Quel angle la piste fait-elle avec l'horizontale ? Donner la mesure arrondie au degré.`,
      instr: DEGRE, answer: String(ans),
      hint1: 'Dans le triangle rectangle formé, la hauteur est le côté opposé à l’angle cherché et la distance horizontale le côté adjacent.',
      hint2: '$\\tan(\\alpha) = \\frac{\\text{côté opposé}}{\\text{côté adjacent}}$, puis utilise la touche $\\arctan$ (ou $\\tan^{-1}$) de la calculatrice.',
      solution: `$\\tan(\\alpha) = \\frac{${tex(h)}}{${tex(d)}}$, donc $\\alpha = \\arctan\\left(\\frac{${tex(h)}}{${tex(d)}}\\right) \\approx ${tex(v, 2)}^\\circ$.\n\nLa piste fait un angle d'environ $${ans}^\\circ$ avec l'horizontale.`,
      params: { h, d }
    });
  };

  F.g_trigo_longueur = () => {
    const L = rnd(3, 12), alpha = rnd(15, 60);
    const f = pick(['sin', 'cos']);
    const v = L * (f === 'sin' ? Math.sin(alpha * Math.PI / 180) : Math.cos(alpha * Math.PI / 180));
    if (nearTie(v, 1)) return null;
    const ans = roundTo(v, 1);
    return exact({
      title: 'Le câble lumineux', skill: 'Calculer une longueur avec le sinus ou le cosinus',
      statement: `Un câble lumineux tendu de $${L}$ m relie le sommet d'un sapin vertical au sol horizontal ; il fait un angle de $${alpha}^\\circ$ avec le sol. `
        + (f === 'sin' ? 'Quelle est la hauteur du sapin ? Donner la valeur arrondie au dixième de mètre.' : 'À quelle distance du pied du sapin le câble est-il fixé au sol ? Donner la valeur arrondie au dixième de mètre.'),
      instr: ROUND, answer: txt(ans, 1),
      hint1: `Le câble est l'hypoténuse du triangle rectangle ; la longueur cherchée est le côté ${f === 'sin' ? 'opposé' : 'adjacent'} à l'angle de $${alpha}^\\circ$.`,
      hint2: f === 'sin' ? '$\\sin(\\alpha) = \\frac{\\text{côté opposé}}{\\text{hypoténuse}}$.' : '$\\cos(\\alpha) = \\frac{\\text{côté adjacent}}{\\text{hypoténuse}}$.',
      solution: `$\\${f}(${alpha}^\\circ) = \\frac{x}{${L}}$, donc $x = ${L} \\times \\${f}(${alpha}^\\circ) \\approx ${tex(ans, 1)}$.\n\nLa longueur cherchée est d'environ $${tex(ans, 1)}$ m.`,
      params: { L, alpha, f }
    });
  };

  F.g_boule = () => {
    const r = pick([2, 2.5, 3, 3.5, 4, 4.5, 5, 6]);
    const v = 4 / 3 * Math.PI * Math.pow(r, 3);
    if (nearTie(v, 0)) return null;
    const ans = Math.round(v);
    return exact({
      title: 'La boule de Noël', skill: "Calculer le volume d'une boule",
      statement: `Une boule de Noël en verre a un rayon de $${tex(r)}$ cm. Quel est son volume, en cm³, arrondi à l'unité ?`,
      instr: ROUND, answer: String(ans),
      hint1: "Le volume d'une boule de rayon $r$ est $\\frac{4}{3} \\times \\pi \\times r^3$.",
      hint2: `Calcule d'abord $${tex(r)}^{3}$.`,
      solution: `$V = \\frac{4}{3} \\times \\pi \\times ${tex(r)}^{3} = \\frac{4}{3} \\times \\pi \\times ${tex(r * r * r, 3)} \\approx ${tex(ans)}$.\n\nLe volume de la boule est d'environ $${tex(ans)}$ cm³.`,
      params: { r }
    });
  };

  F.g_agrandissement = () => {
    const k = pick([2, 3, 4, 0.5, 1.5, 2.5]);
    const ask = pick(['aire', 'volume']);
    const v = ask === 'aire' ? rnd(3, 40) * 4 : rnd(2, 25) * 8;
    const res = ask === 'aire' ? v * k * k : v * k * k * k;
    const agr = k > 1;
    const transfo = agr ? 'un agrandissement' : 'une réduction';
    const statement = ask === 'aire'
      ? `Une carte de vœux a une aire de $${tex(v)}$ cm². On en fabrique ${transfo} de rapport $${tex(k)}$. Quelle est l'aire de la nouvelle carte, en cm² ?`
      : `Une maison en pain d'épices a un volume de $${tex(v)}$ cm³. Les lutins en fabriquent ${transfo} de rapport $${tex(k)}$. Quel est le volume de la nouvelle maison, en cm³ ?`;
    const p = ask === 'aire' ? 2 : 3;
    return exact({
      title: 'Agrandir et réduire', skill: 'Effet d’un agrandissement ou d’une réduction sur les aires et les volumes',
      statement, instr: NUM, answer: txt(res),
      hint1: `Dans ${transfo} de rapport $k$, les longueurs sont multipliées par $k$, les aires par $k^2$ et les volumes par $k^3$.`,
      hint2: `Calcule $${tex(k)}^{${p}}$, puis multiplie.`,
      solution: `$${tex(k)}^{${p}} = ${tex(Math.pow(k, p), 3)}$.\n\n$${tex(v)} \\times ${tex(Math.pow(k, p), 3)} = ${tex(res)}$.\n\n${ask === 'aire' ? "L'aire de la nouvelle carte est" : 'Le volume de la nouvelle maison est'} $${tex(res)}$ ${ask === 'aire' ? 'cm²' : 'cm³'}.`,
      params: { ask, v, k }
    });
  };

  F.g_echelle = () => {
    const e = pick([200, 250, 500, 1000, 2000, 2500]);
    const cm = rnd(4, 40) / 2;
    const ans = cm * e / 100;
    const lieux = pick([['le chalet des crêpes', 'la grande roue'], ['la patinoire', 'le manège'], ['la crèche vivante', 'le sapin géant'], ["l'entrée du marché", 'le stand de marrons chauds']]);
    return exact({
      title: 'Le plan du marché de Noël', skill: 'Utiliser une échelle',
      statement: `Sur le plan du marché de Noël, à l'échelle $\\frac{1}{${tex(e)}}$, ${lieux[0]} et ${lieux[1]} sont séparés de $${tex(cm)}$ cm. Quelle est la distance réelle entre eux, en mètres ?`,
      instr: NUM, answer: txt(ans),
      hint1: `À l'échelle $\\frac{1}{${tex(e)}}$, $1$ cm sur le plan représente $${tex(e)}$ cm en réalité.`,
      hint2: 'Convertis ensuite les centimètres en mètres : $100$ cm font $1$ m.',
      solution: `Distance réelle : $${tex(cm)} \\times ${tex(e)} = ${tex(cm * e)}$ cm.\n\n$${tex(cm * e)}$ cm $= ${tex(ans)}$ m.\n\nLa distance réelle est $${tex(ans)}$ m.`,
      params: { cm, e }
    });
  };

  const VILLES = [['Paris', 49], ['Rovaniemi', 66], ['Oslo', 60], ['Lyon', 46], ['Marseille', 43], ['Lille', 51], ['Reykjavik', 64], ['Madrid', 40], ['Rome', 42], ['Stockholm', 59], ['Bordeaux', 45], ['Strasbourg', 49]];
  F.g_arc = () => {
    const [ville, lat] = pick(VILLES);
    const alpha = 90 - lat;
    const v = 2 * Math.PI * 6371 * alpha / 360;
    if (nearTie(v, 0)) return null;
    const ans = Math.round(v);
    return exact({
      title: 'Cap sur le pôle Nord', skill: "Calculer une longueur d'arc sur la Terre",
      statement: `Le traîneau part ${de(ville)} (latitude arrondie à $${lat}^\\circ$ Nord) et file vers le pôle Nord en suivant un méridien. On assimile la Terre à une sphère de rayon $6\\,371$ km et on néglige l'altitude du traîneau. Quelle distance parcourt-il ? Donner la valeur arrondie au kilomètre.`,
      instr: ROUND, answer: String(ans),
      hint1: `Le pôle Nord est à la latitude $90^\\circ$ : l'arc parcouru correspond à un angle de $90^\\circ - ${lat}^\\circ$.`,
      hint2: "La longueur d'un arc de cercle de rayon $R$ et d'angle $\\alpha$ (en degrés) est $\\frac{\\alpha}{360} \\times 2\\pi R$.",
      solution: `$\\alpha = 90^\\circ - ${lat}^\\circ = ${alpha}^\\circ$.\n\n$L = \\frac{${alpha}}{360} \\times 2\\pi \\times 6\\,371 \\approx ${tex(ans)}$.\n\nLe traîneau parcourt environ $${tex(ans)}$ km.`,
      params: { lat }
    });
  };

  const PLAN_LIEUX = [['le chalet du Père Noël', "l'écurie des rennes"], ["l'atelier des jouets", 'la fabrique de sucres d’orge'], ['la patinoire', 'la grande roue'], ['la boîte aux lettres géante', 'le bureau de poste des lutins']];
  F.g_milieu = () => {
    const xa = rnd(-8, 8), ya = rnd(-8, 8), xb = rnd(-8, 8), yb = rnd(-8, 8);
    if (xa === xb && ya === yb) return null;
    const [l1, l2] = pick(PLAN_LIEUX);
    const mx = (xa + xb) / 2, my = (ya + yb) / 2;
    return exact({
      title: 'Le sapin au milieu', skill: "Calculer les coordonnées du milieu d'un segment",
      statement: `Sur le plan du village, muni d'un repère orthonormé, ${l1} est au point $A(${xa} ; ${ya})$ et ${l2} au point $B(${xb} ; ${yb})$. On installe le grand sapin au milieu $M$ du segment $[AB]$. Quelles sont les coordonnées de $M$ ?`,
      instr: PAIR, answer: `(${txt(mx)};${txt(my)})`,
      hint1: 'Les coordonnées du milieu sont les moyennes des coordonnées des extrémités.',
      hint2: '$x_M = \\frac{x_A + x_B}{2}$ et $y_M = \\frac{y_A + y_B}{2}$.',
      solution: `$x_M = \\frac{${xa} ${pm(xb)}}{2} = ${tex(mx)}$ et $y_M = \\frac{${ya} ${pm(yb)}}{2} = ${tex(my)}$.\n\nDonc $M(${tex(mx)} ; ${tex(my)})$.`,
      params: { xa, ya, xb, yb }
    });
  };

  const TRIPLETS = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25]];
  F.g_distance = () => {
    let [dx, dy] = pick(TRIPLETS);
    if (Math.random() < 0.5) [dx, dy] = [dy, dx];
    dx *= pick([1, -1]); dy *= pick([1, -1]);
    const xa = rnd(-6, 6), ya = rnd(-6, 6), xb = xa + dx, yb = ya + dy;
    const d = Math.sqrt(dx * dx + dy * dy);
    return exact({
      title: 'La distance à vol de renne', skill: 'Calculer une distance dans un repère orthonormé',
      statement: `Dans un repère orthonormé (unité : le kilomètre), le renne ${pick(RENNES)} décolle du point $A(${xa} ; ${ya})$ et se pose au point $B(${xb} ; ${yb})$ en volant en ligne droite. Quelle distance $AB$ a-t-il parcourue, en km ?`,
      instr: INT, answer: String(d),
      hint1: '$AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.',
      hint2: `Calcule d'abord $x_B - x_A$ et $y_B - y_A$.`,
      solution: `$x_B - x_A = ${xb} - ${par(xa)} = ${dx}$ et $y_B - y_A = ${yb} - ${par(ya)} = ${dy}$.\n\n$AB = \\sqrt{${par(dx)}^{2} + ${par(dy)}^{2}} = \\sqrt{${dx * dx + dy * dy}} = ${d}$.\n\nLe renne a parcouru $${d}$ km.`,
      params: { xa, ya, xb, yb }
    });
  };

  F.g_vecteur = () => {
    const ask = pick(['AB', 'somme']);
    if (ask === 'AB') {
      const xa = rnd(-8, 8), ya = rnd(-8, 8), xb = rnd(-8, 8), yb = rnd(-8, 8);
      if (xa === xb && ya === yb) return null;
      return exact({
        title: 'Le vecteur du traîneau', skill: "Calculer les coordonnées d'un vecteur",
        statement: `Dans un repère du ciel, le traîneau passe du point $A(${xa} ; ${ya})$ au point $B(${xb} ; ${yb})$. Quelles sont les coordonnées du vecteur $\\overrightarrow{AB}$ ?`,
        instr: PAIR, answer: `(${xb - xa};${yb - ya})`,
        hint1: '$\\overrightarrow{AB}(x_B - x_A ; y_B - y_A)$.',
        hint2: 'Attention aux signes quand une coordonnée de $A$ est négative.',
        solution: `$x_B - x_A = ${xb} - ${par(xa)} = ${xb - xa}$ et $y_B - y_A = ${yb} - ${par(ya)} = ${yb - ya}$.\n\nDonc $\\overrightarrow{AB}(${xb - xa} ; ${yb - ya})$.`,
        params: { ask, xa, ya, xb, yb }
      });
    }
    const ux = nz(-7, 7), uy = nz(-7, 7), vx = nz(-7, 7), vy = nz(-7, 7);
    return exact({
      title: 'Le vecteur du traîneau', skill: 'Additionner deux vecteurs',
      statement: `Le traîneau effectue un premier déplacement de vecteur $\\vec{u}(${ux} ; ${uy})$, puis un second de vecteur $\\vec{v}(${vx} ; ${vy})$. Quelles sont les coordonnées du vecteur $\\vec{u} + \\vec{v}$ du déplacement total ?`,
      instr: PAIR, answer: `(${ux + vx};${uy + vy})`,
      hint1: 'Les coordonnées d’une somme de vecteurs s’obtiennent en additionnant les coordonnées.',
      hint2: 'Additionne les abscisses entre elles, puis les ordonnées entre elles.',
      solution: `$\\vec{u} + \\vec{v}(${ux} ${pm(vx)} ; ${uy} ${pm(vy)})$, donc $\\vec{u} + \\vec{v}(${ux + vx} ; ${uy + vy})$.`,
      params: { ask, ux, uy, vx, vy }
    });
  };

  F.g_coef_dir = () => {
    const xa = rnd(-8, 8), ya = rnd(-8, 8), xb = rnd(-8, 8), yb = rnd(-8, 8);
    if (xa === xb) return null;
    return exact({
      title: 'La guirlande tendue', skill: "Calculer le coefficient directeur d'une droite",
      statement: `Dans un repère, une guirlande est tendue en ligne droite entre les points $A(${xa} ; ${ya})$ et $B(${xb} ; ${yb})$. Quel est le coefficient directeur de la droite $(AB)$ ?`,
      instr: EXACT, answer: fracTxt(yb - ya, xb - xa),
      hint1: '$m = \\frac{y_B - y_A}{x_B - x_A}$.',
      hint2: 'Calcule séparément le numérateur et le dénominateur, puis simplifie la fraction.',
      solution: `$m = \\frac{${yb} - ${par(ya)}}{${xb} - ${par(xa)}} = \\frac{${yb - ya}}{${xb - xa}} = ${fracTex(yb - ya, xb - xa)}$.\n\nLe coefficient directeur est $${fracTex(yb - ya, xb - xa)}$.`,
      params: { xa, ya, xb, yb }
    });
  };

  F.g_ps_coord = () => {
    const ux = nz(-6, 6), uy = nz(-6, 6), vx = nz(-6, 6), vy = nz(-6, 6);
    const ans = ux * vx + uy * vy;
    return exact({
      title: 'Les rennes et le produit scalaire', skill: 'Calculer un produit scalaire avec les coordonnées',
      statement: `Deux rennes tirent le traîneau ; on modélise leurs efforts par les vecteurs $\\vec{u}(${ux} ; ${uy})$ et $\\vec{v}(${vx} ; ${vy})$ dans un repère orthonormé. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
      instr: INT_REL, answer: String(ans),
      hint1: "Dans un repère orthonormé, $\\vec{u} \\cdot \\vec{v} = xx' + yy'$.",
      hint2: 'Multiplie les abscisses entre elles, les ordonnées entre elles, puis additionne.',
      solution: `$\\vec{u} \\cdot \\vec{v} = ${par(ux)} \\times ${par(vx)} + ${par(uy)} \\times ${par(vy)} = ${tex(ux * vx)} ${pm(uy * vy)} = ${tex(ans)}$.\n\nDonc $\\vec{u} \\cdot \\vec{v} = ${tex(ans)}$.`,
      params: { ux, uy, vx, vy }
    });
  };

  F.g_ps_angle = () => {
    const nu = rnd(2, 10), nv = rnd(2, 10), theta = pick([60, 120, 180]);
    const cos = { 60: [1, 2], 120: [-1, 2], 180: [-1, 1] }[theta];
    const ans = nu * nv * cos[0] / cos[1];
    return exact({
      title: 'Les cordes du traîneau', skill: 'Calculer un produit scalaire avec les normes et un angle',
      statement: `Deux cordes tirent le traîneau ; on les modélise par des vecteurs $\\vec{u}$ et $\\vec{v}$ tels que $\\|\\vec{u}\\| = ${nu}$, $\\|\\vec{v}\\| = ${nv}$, l'angle entre les deux vecteurs mesurant $${theta}^\\circ$. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
      instr: EXACT, answer: txt(ans),
      hint1: '$\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\| \\times \\|\\vec{v}\\| \\times \\cos(\\theta)$.',
      hint2: `Cherche la valeur exacte de $\\cos(${theta}^\\circ)$.`,
      solution: `$\\cos(${theta}^\\circ) = ${fracTex(cos[0], cos[1])}$.\n\n$\\vec{u} \\cdot \\vec{v} = ${nu} \\times ${nv} \\times ${cos[1] === 1 ? par(cos[0]) : `\\left(${fracTex(cos[0], cos[1])}\\right)`} = ${tex(ans)}$.\n\nDonc $\\vec{u} \\cdot \\vec{v} = ${tex(ans)}$.`,
      params: { nu, nv, theta }
    });
  };

  const COS_EXACT = { 30: ['\\frac{\\sqrt{3}}{2}', 3, 2], 45: ['\\frac{\\sqrt{2}}{2}', 2, 2], 60: ['\\frac{1}{2}', 1, 2], 120: ['-\\frac{1}{2}', -1, 2], 135: ['-\\frac{\\sqrt{2}}{2}', -2, 2], 150: ['-\\frac{\\sqrt{3}}{2}', -3, 2] };
  F.g_alkashi = () => {
    const b = rnd(3, 15), c = rnd(3, 15), theta = pick([30, 45, 60, 120, 135, 150]);
    const s = b * b + c * c - 2 * b * c * Math.cos(theta * Math.PI / 180), v = Math.sqrt(s);
    if (nearTie(v, 1)) return null;
    const ans = roundTo(v, 1);
    const ct = COS_EXACT[theta];
    let exactSq;
    if (theta === 60 || theta === 120) exactSq = `${b * b + c * c} ${theta === 60 ? '-' : '+'} ${b * c}`;
    else exactSq = `${b * b + c * c} ${ct[1] > 0 ? '-' : '+'} ${b * c}\\sqrt{${Math.abs(ct[1])}}`;
    return exact({
      title: 'Le circuit de la course de rennes', skill: "Utiliser le théorème d'Al-Kashi",
      statement: `Pour la course de rennes, les lutins tracent un circuit triangulaire $ABC$ avec $AB = ${c}$ m, $AC = ${b}$ m et $\\widehat{BAC} = ${theta}^\\circ$. Calculer la longueur $BC$, arrondie au dixième de mètre.`,
      instr: ROUND, answer: txt(ans, 1),
      hint1: "Utilise le théorème d'Al-Kashi dans le triangle $ABC$.",
      hint2: '$BC^2 = AB^2 + AC^2 - 2 \\times AB \\times AC \\times \\cos(\\widehat{BAC})$.',
      solution: `$BC^2 = ${c}^{2} + ${b}^{2} - 2 \\times ${c} \\times ${b} \\times \\left(${ct[0]}\\right) = ${exactSq}$.\n\n$BC = \\sqrt{${exactSq}} \\approx ${tex(ans, 1)}$.\n\nLe côté $BC$ mesure environ $${tex(ans, 1)}$ m.`,
      params: { b, c, theta }
    });
  };

  const TRIG_POOL = [['\\frac{1}{2}', 0.5], ['-\\frac{1}{2}', -0.5], ['\\frac{\\sqrt{3}}{2}', Math.sqrt(3) / 2], ['-\\frac{\\sqrt{3}}{2}', -Math.sqrt(3) / 2],
    ['\\frac{\\sqrt{2}}{2}', Math.SQRT2 / 2], ['-\\frac{\\sqrt{2}}{2}', -Math.SQRT2 / 2], ['0', 0], ['1', 1], ['-1', -1]];
  F.g_trigo_valeur = () => {
    const den = pick([6, 4, 3]);
    const nums = { 6: [1, 5, 7, 11], 4: [1, 3, 5, 7], 3: [1, 2, 4, 5] }[den];
    const num = pick(nums);
    const f = pick(['cos', 'sin']);
    const t = num * Math.PI / den;
    const val = f === 'cos' ? Math.cos(t) : Math.sin(t);
    const entry = TRIG_POOL.find((e) => Math.abs(e[1] - val) < 1e-9);
    const others = shuffle(TRIG_POOL.filter((e) => Math.abs(e[1] - val) > 1e-9)).slice(0, 3);
    const angTex = `\\frac{${num === 1 ? '' : num}\\pi}{${den}}`;
    const ref = { 6: 30, 4: 45, 3: 60 }[den];
    const quadrant = Math.floor(t / (Math.PI / 2)) + 1;
    const refTex = `\\frac{\\pi}{${den}}`;
    const refVal = f === 'cos' ? COS_EXACT[{ 30: 30, 45: 45, 60: 60 }[ref]][0] : COS_EXACT[{ 30: 60, 45: 45, 60: 30 }[ref]][0];
    const quads = ['', 'premier quadrant', 'deuxième quadrant', 'troisième quadrant', 'quatrième quadrant'];
    return mcq({
      title: 'La boule trigonométrique', skill: 'Connaître les valeurs remarquables du cosinus et du sinus',
      statement: `Sur une boule de Noël, on a dessiné le cercle trigonométrique. Une étoile est placée au point $M$ associé au réel $${angTex}$. Quelle est la valeur exacte de $\\${f}\\left(${angTex}\\right)$ ?`,
      correct: `$${entry[0]}$`, distractors: others.map((e) => `$${e[0]}$`),
      hint1: 'Place le point sur le cercle trigonométrique et repère dans quel quadrant il se trouve.',
      hint2: `Utilise l'angle associé $${refTex}$ et le signe du ${f === 'cos' ? 'cosinus (abscisse)' : 'sinus (ordonnée)'} dans ce quadrant.`,
      solution: `Le point $M$ est dans le ${quads[quadrant]} et l'angle associé dans $\\left[0 ; \\frac{\\pi}{2}\\right]$ est $${refTex}$, avec $\\${f}\\left(${refTex}\\right) = ${refVal}$.\n\nEn tenant compte du signe dans ce quadrant, $\\${f}\\left(${angTex}\\right) = ${entry[0]}$.`,
      params: { f, num, den }
    });
  };

  const TRIPLETS3 = [[1, 2, 2], [2, 3, 6], [1, 4, 8], [4, 4, 7], [2, 6, 9], [6, 6, 7], [2, 10, 11], [4, 8, 8], [3, 4, 12], [2, 5, 14], [6, 2, 3]];
  const pt3 = (p) => `(${p[0]} ; ${p[1]} ; ${p[2]})`;
  F.g3_distance = () => {
    const t = shuffle(pick(TRIPLETS3)).map((x) => x * pick([1, -1]));
    const A = [rnd(-5, 5), rnd(-5, 5), rnd(-5, 5)];
    const B = A.map((x, i) => x + t[i]);
    const d = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
    return exact({
      title: "Le drone de l'étoile", skill: "Calculer une distance dans l'espace",
      statement: `Dans un repère orthonormé de l'espace (unité : le mètre), l'étoile au sommet du sapin est au point $A${pt3(A)}$ et un drone lumineux au point $B${pt3(B)}$. Calculer la distance $AB$, en mètres.`,
      instr: INT, answer: String(d),
      hint1: '$AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}$.',
      hint2: "Calcule d'abord les coordonnées du vecteur $\\overrightarrow{AB}$.",
      solution: `$\\overrightarrow{AB}${pt3(t)}$.\n\n$AB = \\sqrt{${par(t[0])}^{2} + ${par(t[1])}^{2} + ${par(t[2])}^{2}} = \\sqrt{${t[0] * t[0]} + ${t[1] * t[1]} + ${t[2] * t[2]}} = \\sqrt{${d * d}} = ${d}$.\n\nLa distance est $AB = ${d}$ m.`,
      params: { A, B }
    });
  };

  F.g3_ps = () => {
    const u = [nz(-6, 6), nz(-6, 6), rnd(-6, 6)], v = [nz(-6, 6), rnd(-6, 6), nz(-6, 6)];
    const ans = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
    return exact({
      title: 'Les rayons de l’étoile', skill: "Calculer un produit scalaire dans l'espace",
      statement: `Deux rayons lumineux partant de l'étoile du sapin sont dirigés par les vecteurs $\\vec{u}${pt3(u)}$ et $\\vec{v}${pt3(v)}$ dans un repère orthonormé de l'espace. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
      instr: INT_REL, answer: String(ans),
      hint1: "Dans un repère orthonormé, $\\vec{u} \\cdot \\vec{v} = xx' + yy' + zz'$.",
      hint2: 'Fais attention aux signes de chaque produit.',
      solution: `$\\vec{u} \\cdot \\vec{v} = ${par(u[0])} \\times ${par(v[0])} + ${par(u[1])} \\times ${par(v[1])} + ${par(u[2])} \\times ${par(v[2])} = ${tex(u[0] * v[0])} ${pm(u[1] * v[1])} ${pm(u[2] * v[2])} = ${tex(ans)}$.\n\nDonc $\\vec{u} \\cdot \\vec{v} = ${tex(ans)}$.`,
      params: { u, v }
    });
  };

  F.g3_plan = () => {
    const n = [nz(-5, 5), rnd(-5, 5), nz(-5, 5)];
    const A = [rnd(-6, 6), rnd(-6, 6), rnd(-6, 6)];
    const d = -(n[0] * A[0] + n[1] * A[1] + n[2] * A[2]);
    const lhs = [[n[0], 'x'], [n[1], 'y'], [n[2], 'z']].filter((e) => e[0] !== 0)
      .map((e, i) => { const a = Math.abs(e[0]); const mono = (a === 1 ? '' : a) + e[1]; return i === 0 ? (e[0] < 0 ? '-' : '') + mono : (e[0] < 0 ? ' - ' : ' + ') + mono; }).join('');
    return exact({
      title: 'Le plan de la vitrine', skill: "Déterminer une équation cartésienne d'un plan",
      statement: `La vitre d'une vitrine de Noël est modélisée par le plan $\\mathcal{P}$ de vecteur normal $\\vec{n}${pt3(n)}$, passant par le point $A${pt3(A)}$. Une équation cartésienne de $\\mathcal{P}$ s'écrit $${lhs} + d = 0$. Déterminer le réel $d$.`,
      instr: INT_REL, answer: String(d),
      hint1: 'Le point $A$ appartient au plan : ses coordonnées vérifient l’équation.',
      hint2: 'Remplace $x$, $y$ et $z$ par les coordonnées de $A$, puis isole $d$.',
      solution: `$A \\in \\mathcal{P}$ donc $${par(n[0])} \\times ${par(A[0])} + ${par(n[1])} \\times ${par(A[1])} + ${par(n[2])} \\times ${par(A[2])} + d = 0$, soit $${tex(-d)} + d = 0$.\n\nDonc $d = ${tex(d)}$.`,
      params: { n, A }
    });
  };

  F.g3_milieu = () => {
    const A = [rnd(-8, 8), rnd(-8, 8), rnd(-8, 8)], B = [rnd(-8, 8), rnd(-8, 8), rnd(-8, 8)];
    if (A.every((x, i) => x === B[i])) return null;
    const M = A.map((x, i) => (x + B[i]) / 2);
    return exact({
      title: 'La boule suspendue', skill: "Calculer les coordonnées du milieu d'un segment dans l'espace",
      statement: `Dans un repère de l'espace, une guirlande est tendue entre les points $A${pt3(A)}$ et $B${pt3(B)}$. On suspend une boule au milieu $M$ du segment $[AB]$. Quelles sont les coordonnées de $M$ ?`,
      instr: TRIPLE, answer: `(${M.map((x) => txt(x)).join(';')})`,
      hint1: 'Chaque coordonnée du milieu est la moyenne des coordonnées correspondantes de $A$ et $B$.',
      hint2: '$x_M = \\frac{x_A + x_B}{2}$, et de même pour $y_M$ et $z_M$.',
      solution: `$x_M = \\frac{${A[0]} ${pm(B[0])}}{2} = ${tex(M[0])}$, $y_M = \\frac{${A[1]} ${pm(B[1])}}{2} = ${tex(M[1])}$, $z_M = \\frac{${A[2]} ${pm(B[2])}}{2} = ${tex(M[2])}$.\n\nDonc $M(${M.map((x) => tex(x)).join(' ; ')})$.`,
      params: { A, B }
    });
  };

  // ===========================================================================
  // FONCTIONS, PROPORTIONNALITÉ, DONNÉES (collège) ; FONCTIONS (lycée)
  // ===========================================================================

  const RECETTES = [['biscuits sablés', 'g de beurre', 'beurre'], ['sablés à la cannelle', 'g de farine', 'farine'], ['truffes au chocolat', 'g de chocolat', 'chocolat'], ['crêpes', 'mL de lait', 'lait']];
  F.f_proportion = (lv) => {
    const [obj, unit, ing] = pick(RECETTES);
    const n1 = pick([4, 6, 8, 10, 12, 20]);
    let n2 = rnd(3, 40);
    if (n2 === n1) return null;
    const u = lv === '6eme' ? rnd(3, 15) : rnd(4, 30) / 2;
    const q1 = u * n1, ans = u * n2;
    return exact({
      title: 'La recette des lutins', skill: 'Résoudre un problème de proportionnalité',
      statement: `Pour préparer $${n1}$ ${obj}, il faut $${tex(q1)}$ ${unit}. La quantité de ${ing} est proportionnelle au nombre de ${obj}. Quelle quantité de ${ing} faut-il pour $${n2}$ ${obj} (en ${unit.split(' ')[0]}) ?`,
      instr: NUM, answer: txt(ans),
      hint1: 'C’est une situation de proportionnalité : tu peux passer par la quantité pour une unité.',
      hint2: `Calcule d'abord la quantité pour $1$ seul : $${tex(q1)} \\div ${n1}$.`,
      solution: `Pour $1$ : $${tex(q1)} \\div ${n1} = ${tex(u)}$.\n\nPour $${n2}$ : $${tex(u)} \\times ${n2} = ${tex(ans)}$.\n\nIl faut $${tex(ans)}$ ${unit}.`,
      params: { q1, n1, n2 }
    });
  };

  const JOURS_SEMAINE = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
  F.f_tableau = () => {
    const k = rnd(4, 7);
    const start = rnd(0, 7 - k);
    const days = JOURS_SEMAINE.slice(start, start + k);
    const ventes = days.map(() => rnd(15, 95));
    const ask = pick(['total', 'ecart']);
    const [obj, vendus] = pick([['chocolats chauds', 'vendus'], ['crêpes', 'vendues'], ['sachets de marrons', 'vendus'], ['boules de verre', 'vendues']]);
    const name = pick(ENFANTS);
    const table = `| Jour | ${days.join(' | ')} |\n| --- | ${days.map(() => '---').join(' | ')} |\n| Ventes | ${ventes.join(' | ')} |`;
    const max = Math.max(...ventes), min = Math.min(...ventes);
    return exact({
      title: 'Les ventes du chalet', skill: 'Lire et exploiter un tableau de données',
      statement: `Voici le nombre de ${obj} ${vendus} chaque jour au chalet de ${name}, sur le marché de Noël :\n\n${table}\n\n`
        + (ask === 'total' ? `Combien de ${obj} ont été ${vendus} en tout sur ces $${k}$ jours ?` : 'Quel est l’écart entre le jour où l’on a le plus vendu et celui où l’on a le moins vendu ?'),
      instr: INT, answer: String(ask === 'total' ? ventes.reduce((s, x) => s + x, 0) : max - min),
      hint1: ask === 'total' ? 'Additionne les nombres de la ligne « Ventes ».' : 'Repère la plus grande et la plus petite valeur du tableau.',
      hint2: ask === 'total' ? 'Regroupe les nombres deux par deux pour additionner plus facilement.' : 'L’écart est la différence entre ces deux valeurs.',
      solution: ask === 'total'
        ? `$${ventes.join(' + ')} = ${ventes.reduce((s, x) => s + x, 0)}$.\n\nOn a vendu $${ventes.reduce((s, x) => s + x, 0)}$ ${obj}.`
        : `La plus grande vente est $${max}$, la plus petite $${min}$.\n\nÉcart : $${max} - ${min} = ${max - min}$.`,
      params: { ask, ventes }
    });
  };

  const URNES = [['Dans un sac', ['boules rouges', 'boules dorées', 'boules argentées'], 'une boule', 'la boule'],
    ['Dans le tiroir', ['chaussettes rouges', 'chaussettes vertes', 'chaussettes blanches'], 'une chaussette', 'la chaussette'],
    ['Dans la hotte', ['cadeaux à ruban rouge', 'cadeaux à ruban vert', 'cadeaux à ruban doré'], 'un cadeau', 'le cadeau'],
    ['Dans une boîte', ['papillotes au chocolat noir', 'papillotes au chocolat au lait', 'papillotes au chocolat blanc'], 'une papillote', 'la papillote']];
  const SUFFIXES = { 'boules rouges': 'rouge', 'boules dorées': 'dorée', 'boules argentées': 'argentée', 'chaussettes rouges': 'rouge', 'chaussettes vertes': 'verte', 'chaussettes blanches': 'blanche',
    'cadeaux à ruban rouge': 'à ruban rouge', 'cadeaux à ruban vert': 'à ruban vert', 'cadeaux à ruban doré': 'à ruban doré', 'papillotes au chocolat noir': 'au chocolat noir', 'papillotes au chocolat au lait': 'au chocolat au lait', 'papillotes au chocolat blanc': 'au chocolat blanc' };
  F.f_proba_simple = (lv) => {
    const [lieu, cats, une, la] = pick(URNES);
    const max = lv === '6eme' ? 9 : 15;
    const effectifs = cats.map(() => rnd(2, max));
    const cible = rnd(0, 2);
    const pas = lv === '3eme' && Math.random() < 0.4;
    const t = effectifs.reduce((s, x) => s + x, 0);
    const fav = pas ? t - effectifs[cible] : effectifs[cible];
    const desc = cats.map((c, i) => `$${effectifs[i]}$ ${c}`);
    return exact({
      title: 'Le tirage de Noël', skill: 'Calculer une probabilité en situation d’équiprobabilité',
      statement: `${lieu}, il y a ${desc[0]}, ${desc[1]} et ${desc[2]}. On prend ${une} au hasard. Quelle est la probabilité que ${la} ${pas ? 'ne soit pas' : 'soit'} ${SUFFIXES[cats[cible]]} ?`,
      instr: lv === '6eme' ? FRAC6 : FRAC, answer: fracTxt(fav, t),
      hint1: 'Toutes les issues ont la même chance : probabilité = nombre d’issues favorables ÷ nombre total d’issues.',
      hint2: pas ? `Compte toutes les issues qui ne sont pas ${SUFFIXES[cats[cible]]}.` : `Compte d'abord le nombre total : $${effectifs.join(' + ')}$.`,
      solution: `Nombre total : $${effectifs.join(' + ')} = ${t}$. Issues favorables : $${fav}$.\n\n$P = \\frac{${fav}}{${t}}${gcd(fav, t) > 1 ? ` = ${fracTex(fav, t)}` : ''}$.\n\nLa probabilité est $${fracTex(fav, t)}$.`,
      params: { effectifs, cible, pas }
    });
  };

  F.f_proba_vocab = () => {
    const small = rnd(1, 3), big = small * rnd(3, 6);
    const [r, d] = Math.random() < 0.5 ? [small, big] : [big, small];
    const event = pick(['verte', 'rouge ou dorée', 'rouge', 'dorée']);
    const p = event === 'verte' ? 0 : event === 'rouge ou dorée' ? 1 : (event === 'rouge' ? r : d) / (r + d);
    const correct = p === 0 ? 'Impossible' : p === 1 ? 'Certain' : p > 0.5 ? 'Probable' : 'Peu probable';
    const opts = ['Impossible', 'Certain', 'Probable', 'Peu probable'];
    return mcq({
      title: 'Le sac de boules', skill: 'Utiliser le vocabulaire des probabilités',
      statement: `Dans un sac, il y a $${r}$ boule${r > 1 ? 's' : ''} rouge${r > 1 ? 's' : ''} et $${d}$ boule${d > 1 ? 's' : ''} dorée${d > 1 ? 's' : ''}, et rien d'autre. On tire une boule au hasard. Comment qualifier l'événement « tirer une boule ${event} » ?`,
      correct, distractors: opts.filter((o) => o !== correct),
      hint1: 'Un événement impossible ne se produit jamais ; un événement certain se produit toujours.',
      hint2: 'Compare le nombre de boules qui conviennent au nombre total de boules.',
      solution: `Le sac contient $${r + d}$ boules : $${r}$ rouge${r > 1 ? 's' : ''} et $${d}$ dorée${d > 1 ? 's' : ''}.\n\n`
        + (p === 0 ? 'Aucune boule ne convient.' : p === 1 ? 'Toutes les boules conviennent.' : `$${event === 'rouge' ? r : d}$ boule${(event === 'rouge' ? r : d) > 1 ? 's' : ''} sur $${r + d}$ conviennent, ${p > 0.5 ? 'plus' : 'moins'} de la moitié.`)
        + `\n\nL'événement est : ${correct}.`,
      params: { r, d, event }
    });
  };

  F.f_moyenne = (lv) => {
    const k = rnd(5, 8);
    const names = shuffle(RENNES).slice(0, k);
    const vals = names.map(() => rnd(40, 95));
    const ask = lv === '5eme' ? 'moyenne' : lv === '4eme' ? pick(['moyenne', 'mediane']) : pick(['moyenne', 'mediane', 'etendue']);
    if (ask === 'moyenne' && (k === 6 || k === 7)) { const s = vals.reduce((a, b) => a + b, 0); vals[k - 1] -= s % k; if (vals[k - 1] < 30) return null; }
    const s = vals.reduce((a, b) => a + b, 0);
    const sorted = vals.slice().sort((a, b) => a - b);
    const list = names.map((n, i) => `${n} : $${vals[i]}$ s`).join(' ; ');
    let ans, solution;
    if (ask === 'moyenne') {
      ans = s / k;
      solution = `Somme des temps : $${vals.join(' + ')} = ${s}$.\n\nMoyenne : $${s} \\div ${k} = ${tex(ans)}$.\n\nLe temps moyen est $${tex(ans)}$ s.`;
    } else if (ask === 'etendue') {
      ans = sorted[k - 1] - sorted[0];
      solution = `Le plus grand temps est $${sorted[k - 1]}$ s, le plus petit $${sorted[0]}$ s.\n\nÉtendue : $${sorted[k - 1]} - ${sorted[0]} = ${ans}$.`;
    } else {
      ans = k % 2 ? sorted[(k - 1) / 2] : (sorted[k / 2 - 1] + sorted[k / 2]) / 2;
      solution = `Temps rangés dans l'ordre croissant : $${sorted.join(' ; ')}$.\n\n` + (k % 2 ? `Il y a $${k}$ valeurs : la médiane est la $${(k + 1) / 2}^{\\text{e}}$, soit $${tex(ans)}$ s.`
        : `Il y a $${k}$ valeurs : la médiane est la moyenne des $${k / 2}^{\\text{e}}$ et $${k / 2 + 1}^{\\text{e}}$ valeurs, $\\frac{${sorted[k / 2 - 1]} + ${sorted[k / 2]}}{2} = ${tex(ans)}$ s.`);
    }
    const word = { moyenne: 'la moyenne', mediane: 'la médiane', etendue: "l'étendue" }[ask];
    return exact({
      title: 'La course de rennes', skill: ask === 'moyenne' ? 'Calculer une moyenne' : ask === 'mediane' ? 'Déterminer une médiane' : 'Calculer une étendue',
      statement: `Lors de la grande course de rennes, voici les temps réalisés (en secondes) : ${list}. Quelle est ${word} de ces temps, en secondes ?`,
      instr: NUM, answer: txt(ans),
      hint1: ask === 'moyenne' ? 'La moyenne est la somme des valeurs divisée par le nombre de valeurs.' : ask === 'mediane' ? "Range d'abord les temps dans l'ordre croissant." : "L'étendue est la différence entre la plus grande et la plus petite valeur.",
      hint2: ask === 'moyenne' ? `Il y a $${k}$ rennes.` : ask === 'mediane' ? `Il y a $${k}$ valeurs : repère celle(s) du milieu.` : 'Repère le temps le plus long et le temps le plus court.',
      solution, params: { ask, valeurs: vals }
    });
  };

  F.f_formule = () => {
    const a = rnd(2, 10), b = rnd(2, 12) / 4, n = rnd(5, 40);
    if (b === 1) return null;
    const ans = a + b * n;
    return exact({
      title: 'Les cartes de vœux imprimées', skill: 'Utiliser une formule',
      statement: `Une imprimerie calcule le prix $P$ (en euros) de $n$ cartes de vœux personnalisées avec la formule $P = ${a} + ${tex(b)} \\times n$. Quel est le prix de $${n}$ cartes, en euros ?`,
      instr: EUR, answer: txt(ans),
      hint1: `Remplace $n$ par $${n}$ dans la formule.`,
      hint2: "Effectue d'abord la multiplication, puis l'addition.",
      solution: `$P = ${a} + ${tex(b)} \\times ${n} = ${a} + ${tex(b * n)} = ${tex(ans)}$.\n\n$${n}$ cartes coûtent $${tex(ans)}$ €.`,
      params: { a, b, n }
    });
  };

  F.f_image = (lv) => {
    let a, b, c, x;
    if (lv === '4eme') { a = pick([0, 0, 1, -1]); b = nz(-6, 6); c = nz(-10, 10); x = nz(-6, 6); }
    else if (lv === '3eme') { a = nz(-3, 3); b = rnd(-6, 6); c = nz(-10, 10); x = nz(-5, 5); }
    else { a = nz(-4, 4); b = nz(-8, 8); c = nz(-12, 12); x = nz(-6, 6); }
    const cs = [a, b, c];
    const ans = evalPoly(cs, x);
    const values = [a * x * x, b * x, c].filter((v, i) => cs[i] !== 0);
    const machine = pick(['La machine à guirlandes de l’atelier', 'Le canon à neige de la station', 'La fabrique de flocons', 'Le compteur de cadeaux']);
    return exact({
      title: 'La machine des lutins', skill: "Calculer l'image d'un nombre par une fonction",
      statement: `${machine} est réglé${machine.startsWith('La') ? 'e' : ''} par la fonction $f$ définie par $f(x) = ${polyTex(cs)}$. Calculer l'image de $${tex(x)}$ par $f$.`,
      instr: INT_REL, answer: String(ans),
      hint1: `Remplace $x$ par $${tex(x)}$ dans l'expression, en mettant $${tex(x)}$ entre parenthèses${x < 0 ? '' : ' si besoin'}.`,
      hint2: a ? 'Calcule d’abord le carré, puis les produits, puis les sommes.' : 'Calcule d’abord le produit, puis la somme.',
      solution: `$f(${tex(x)}) = ${substTex(cs, x)} = ${values.map((v, i) => i === 0 ? tex(v) : pm(v)).join(' ')} = ${tex(ans)}$.\n\nL'image de $${tex(x)}$ est $${tex(ans)}$.`,
      params: { a, b, c, x }
    });
  };

  F.f_affine_coef = (lv) => {
    const x1 = rnd(-6, 6);
    const x2 = rnd(-6, 6);
    if (x1 === x2) return null;
    let y1, y2;
    if (lv === '3eme') { const a = nz(-6, 6), b = rnd(-10, 10); y1 = a * x1 + b; y2 = a * x2 + b; }
    else { y1 = rnd(-12, 12); y2 = rnd(-12, 12); }
    if (x1 === x2) return null;
    return exact({
      title: 'La fonction du coffre', skill: "Déterminer le coefficient directeur d'une fonction affine",
      statement: `Pour ouvrir le coffre aux cadeaux, il faut trouver le coefficient $a$ de la fonction affine $f : x \\mapsto ax + b$ telle que $f(${tex(x1)}) = ${tex(y1)}$ et $f(${tex(x2)}) = ${tex(y2)}$. Que vaut $a$ ?`,
      instr: lv === '3eme' ? INT_REL : EXACT, answer: fracTxt(y2 - y1, x2 - x1),
      hint1: 'Pour une fonction affine, $a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}$.',
      hint2: 'Calcule la différence des images, puis celle des antécédents.',
      solution: `$a = \\frac{${tex(y2)} - ${par(y1)}}{${tex(x2)} - ${par(x1)}} = \\frac{${y2 - y1}}{${x2 - x1}} = ${fracTex(y2 - y1, x2 - x1)}$.\n\nDonc $a = ${fracTex(y2 - y1, x2 - x1)}$.`,
      params: { x1, y1, x2, y2 }
    });
  };

  F.f_antecedent = (lv) => {
    const a = nz(-7, 7), b = nz(-12, 12);
    let y;
    if (lv === '3eme') { const x = nz(-9, 9); y = a * x + b; } else { y = rnd(-15, 15); if ((y - b) % a === 0 && Math.random() < 0.6) return null; }
    // l'indice écrit f(x) = y : y ne doit pas être aussi la réponse
    if (fracTxt(y - b, a) === String(y)) return null;
    return exact({
      title: 'Le réglage du canon à neige', skill: "Déterminer un antécédent par une fonction affine",
      statement: `Le débit d'un canon à neige est réglé par la fonction $f$ définie par $f(x) = ${lin(a, b)}$. Déterminer l'antécédent de $${tex(y)}$ par $f$.`,
      instr: lv === '3eme' ? INT_REL : EXACT, answer: fracTxt(y - b, a),
      hint1: `Cherche $x$ tel que $f(x) = ${tex(y)}$ : c'est une équation.`,
      hint2: `Résous $${lin(a, b)} = ${tex(y)}$.`,
      solution: `$${lin(a, b)} = ${tex(y)}$ équivaut à $${a === 1 ? '' : a === -1 ? '-' : a}x = ${tex(y)} ${pm(-b)} = ${tex(y - b)}$, soit $x = ${fracTex(y - b, a)}$.\n\nL'antécédent de $${tex(y)}$ est $${fracTex(y - b, a)}$.`,
      params: { a, b, y }
    });
  };

  F.f_extremum = () => {
    const a = -pick([1, 2, 3, 4, 5]), alpha = pick([1, 1.5, 2, 2.5, 3]), beta = rnd(4, 15);
    const ask = pick(['valeur', 'instant']);
    return exact({
      title: 'La boule de neige lancée', skill: "Déterminer l'extremum d'une fonction",
      statement: `Une boule de neige est lancée en l'air. Sa hauteur (en m) au bout de $t$ secondes est $h(t) = ${a === -1 ? '-' : a}(t - ${tex(alpha)})^2 + ${beta}$. `
        + (ask === 'valeur' ? 'Quelle est la hauteur maximale atteinte, en mètres ?' : 'À quel instant $t$ (en secondes) la hauteur est-elle maximale ?'),
      instr: NUM, answer: txt(ask === 'valeur' ? beta : alpha),
      hint1: 'Un carré est toujours positif ou nul.',
      hint2: `Comme $${a} < 0$, le terme $${a === -1 ? '-' : a}(t - ${tex(alpha)})^2$ est négatif ou nul : quand est-il nul ?`,
      solution: `Pour tout $t$, $(t - ${tex(alpha)})^2 \\geqslant 0$ et $${a} < 0$, donc $${a === -1 ? '-' : a}(t - ${tex(alpha)})^2 \\leqslant 0$ et $h(t) \\leqslant ${beta}$, avec égalité pour $t = ${tex(alpha)}$.\n\n`
        + (ask === 'valeur' ? `La hauteur maximale est $${beta}$ m.` : `La hauteur est maximale à l'instant $t = ${tex(alpha)}$ s.`),
      params: { ask, alpha, beta }
    });
  };

  F.f_discriminant = () => {
    const a = nz(-5, 5), b = rnd(-9, 9), c = nz(-9, 9);
    const D = b * b - 4 * a * c;
    return exact({
      title: 'La parabole de la guirlande', skill: "Calculer le discriminant d'un trinôme",
      statement: `Une guirlande suspendue entre deux sapins a la forme de la courbe de $f(x) = ${polyTex([a, b, c])}$. Calculer le discriminant $\\Delta$ de ce trinôme.`,
      instr: INT_REL, answer: String(D),
      hint1: 'Pour $ax^2 + bx + c$, $\\Delta = b^2 - 4ac$.',
      hint2: 'Identifie les coefficients $a$, $b$ et $c$ du trinôme en faisant attention à leurs signes.',
      solution: `$\\Delta =${par(b)}^{2} - 4 \\times ${par(a)} \\times ${par(c)} = ${b * b} ${pm(-4 * a * c)} = ${tex(D)}$.\n\nDonc $\\Delta = ${tex(D)}$.`,
      params: { a, b, c }
    });
  };

  F.f_racines = () => {
    const a = pick([1, -1, 2, -2]), r1 = rnd(-6, 6), r2 = rnd(-6, 8);
    if (r1 >= r2) return null;
    const b = -a * (r1 + r2), c = a * r1 * r2;
    const D = b * b - 4 * a * c;
    return exact({
      title: 'Les racines du traîneau', skill: "Déterminer les racines d'un trinôme",
      statement: `La trajectoire d'un traîneau qui saute un tremplin est modélisée par $f(x) = ${polyTex([a, b, c])}$. Ce trinôme a deux racines. Quelle est la plus grande ?`,
      instr: INT_REL, answer: String(r2),
      hint1: 'Calcule le discriminant $\\Delta = b^2 - 4ac$.',
      hint2: 'Les racines sont $\\frac{-b - \\sqrt{\\Delta}}{2a}$ et $\\frac{-b + \\sqrt{\\Delta}}{2a}$.',
      solution: `$\\Delta = ${par(b)}^{2} - 4 \\times ${par(a)} \\times ${par(c)} = ${D}$ et $\\sqrt{\\Delta} = ${Math.sqrt(D)}$.\n\n$x_1 = \\frac{${tex(-b)} - ${Math.sqrt(D)}}{${2 * a}}$ et $x_2 = \\frac{${tex(-b)} + ${Math.sqrt(D)}}{${2 * a}}$, soit les racines $${r1}$ et $${r2}$.\n\nLa plus grande racine est $${r2}$.`,
      params: { a, b, c }
    });
  };

  F.f_derivee = (lv) => {
    const a = lv === '1techno' && Math.random() < 0.5 ? 0 : nz(-3, 3), b = rnd(-5, 5), c = rnd(-8, 8), d = rnd(-9, 9);
    if (a === 0 && b === 0) return null;
    const x = rnd(-3, 3);
    const der = [3 * a, 2 * b, c];
    const ans = 3 * a * x * x + 2 * b * x + c;
    return exact({
      title: 'Le nombre dérivé de la luge', skill: 'Calculer un nombre dérivé avec les formules de dérivation',
      statement: `L'altitude d'une luge sur une piste est modélisée par $f(x) = ${polyTex([a, b, c, d])}$. Calculer $f'(${x})$.`,
      instr: INT_REL, answer: String(ans),
      hint1: "Dérive terme à terme : $(x^n)' = nx^{n-1}$ et la dérivée d'une constante est nulle.",
      hint2: `Calcule d'abord $f'(x)$, puis remplace $x$ par $${tex(x)}$.`,
      solution: `$f'(x) = ${polyTex(a ? der : der.slice(1))}$.\n\n$f'(${x}) = ${substTex(a ? der : der.slice(1), x)} = ${tex(ans)}$.\n\nDonc $f'(${x}) = ${tex(ans)}$.`,
      params: { a, b, c, x }
    });
  };

  F.f_tangente = () => {
    const a = nz(-3, 3), b = rnd(-6, 6), c = rnd(-8, 8), x = nz(-3, 3);
    const fx = a * x * x + b * x + c, d = 2 * a * x + b, p = fx - d * x;
    if (d === 0) return null;
    return exact({
      title: 'La tangente au tremplin', skill: "Déterminer l'équation d'une tangente",
      statement: `Le profil d'un tremplin de luge est la courbe de $f(x) = ${polyTex([a, b, c])}$. La tangente à cette courbe au point d'abscisse $${x}$ a une équation de la forme $y = mx + p$. Déterminer $p$.`,
      instr: INT_REL, answer: String(p),
      hint1: "L'équation de la tangente au point d'abscisse $a$ est $y = f'(a)(x - a) + f(a)$.",
      hint2: `Calcule $f(${x})$ et $f'(${x})$, puis développe.`,
      solution: `$f(${x}) = ${tex(fx)}$, $f'(x) = ${polyTex([2 * a, b])}$ donc $f'(${x}) = ${tex(d)}$.\n\n$y = ${d === 1 ? '' : d === -1 ? '-' : tex(d)}(x ${pm(-x)})${fx ? ` ${pm(fx)}` : ''} = ${polyTex([d, p])}$.\n\nDonc $p = ${tex(p)}$.`,
      params: { a, b, c, x }
    });
  };

  F.f_exp = () => {
    const a = rnd(-5, 9), b = rnd(-5, 9), c = rnd(-5, 9);
    const n = a + b - c;
    return exact({
      title: 'La carte de vœux exponentielle', skill: 'Utiliser les propriétés algébriques de la fonction exponentielle',
      statement: `Une carte de vœux mathématique affiche $A = \\frac{e^{${a}} \\times e^{${b}}}{e^{${c}}}$. Écrire $A$ sous la forme $e^{n}$ : quel est l'entier $n$ ?`,
      instr: INT_REL, answer: String(n),
      hint1: '$e^{a} \\times e^{b} = e^{a+b}$.',
      hint2: '$\\frac{e^{a}}{e^{b}} = e^{a-b}$.',
      solution: `$e^{${a}} \\times e^{${b}} = e^{${a} ${pm(b)}} = e^{${a + b}}$, puis $\\frac{e^{${a + b}}}{e^{${c}}} = e^{${a + b} - ${par(c)}} = e^{${n}}$.\n\nDonc $n = ${n}$.`,
      params: { a, b, c }
    });
  };

  F.f_croissance_lin = () => {
    const u0 = rnd(200, 900), r = rnd(15, 80), n = rnd(5, 24);
    const ans = u0 + r * n;
    return exact({
      title: 'La fréquentation de la patinoire', skill: 'Modéliser une croissance linéaire',
      statement: `Le jour de l'ouverture (jour $0$), la patinoire de Noël accueille $${u0}$ visiteurs. On suppose que la fréquentation augmente ensuite de $${r}$ visiteurs par jour : c'est une croissance linéaire. Combien de visiteurs la patinoire accueillera-t-elle le jour $${n}$ ?`,
      instr: INT, answer: String(ans),
      hint1: 'Une croissance linéaire ajoute la même quantité à chaque étape.',
      hint2: `Le jour $n$, le nombre de visiteurs est $${u0} + ${r} \\times n$.`,
      solution: `$${u0} + ${r} \\times ${n} = ${u0} + ${r * n} = ${tex(ans)}$.\n\nLe jour $${n}$, la patinoire accueillera $${tex(ans)}$ visiteurs.`,
      params: { u0, r, n }
    });
  };

  F.f_croissance_exp = () => {
    const u0 = rnd(10, 200) * 10, t = pick([2, 3, 4, 5, 8, 10, 12, 15, 20]), n = rnd(2, 10);
    const v = u0 * Math.pow(1 + t / 100, n);
    if (nearTie(v, 0)) return null;
    const ans = Math.round(v);
    return exact({
      title: 'Les cartes de vœux numériques', skill: 'Modéliser une croissance exponentielle',
      statement: `Une association envoie $${tex(u0)}$ cartes de vœux numériques la première semaine (semaine $0$). Le nombre de cartes envoyées augmente ensuite de $${t}$ % par semaine. Combien de cartes enverra-t-elle la semaine $${n}$ ? Donner la valeur arrondie à l'unité.`,
      instr: ROUND, answer: String(ans),
      hint1: `Augmenter de $${t}$ % revient à multiplier par $${tex(1 + t / 100)}$.`,
      hint2: `Au bout de $n$ semaines, on a multiplié $${n}$ fois par ce coefficient.`,
      solution: `$${tex(u0)} \\times ${tex(1 + t / 100)}^{${n}} \\approx ${tex(v, 2)}$.\n\nLa semaine $${n}$, elle enverra environ $${tex(ans)}$ cartes.`,
      params: { u0, t, n }
    });
  };

  F.f_quadratique = () => {
    const a = -5, b = pick([10, 15, 20, 25, 30]), c = rnd(0, 3);
    const ask = pick(['hauteur', 'instant']);
    const t = rnd(1, Math.floor(b / 5 * 2) - 1) / 2;
    const h = a * t * t + b * t + c;
    return exact({
      title: 'Le feu d’artifice du Nouvel An', skill: 'Exploiter un modèle quadratique',
      statement: `La hauteur (en m) d'une fusée de feu d'artifice $t$ secondes après son lancement est modélisée par $h(t) = -5t^{2} + ${b}t${c ? ` + ${c}` : ''}$. `
        + (ask === 'hauteur' ? `Quelle est sa hauteur à l'instant $t = ${tex(t)}$ s, en mètres ?` : 'À quel instant (en secondes) la hauteur est-elle maximale ?'),
      instr: NUM, answer: txt(ask === 'hauteur' ? h : b / 10),
      hint1: ask === 'hauteur' ? `Remplace $t$ par $${tex(t)}$ dans l'expression.` : 'Pour $at^2 + bt + c$ avec $a < 0$, le maximum est atteint en $t = -\\frac{b}{2a}$.',
      hint2: ask === 'hauteur' ? "Calcule d'abord le carré." : 'Ici $a = -5$.',
      solution: ask === 'hauteur'
        ? `$h(${tex(t)}) = -5 \\times ${tex(t)}^{2} + ${b} \\times ${tex(t)}${c ? ` + ${c}` : ''} = ${tex(-5 * t * t)} + ${tex(b * t)}${c ? ` + ${c}` : ''} = ${tex(h)}$.\n\nLa fusée est à $${tex(h)}$ m de hauteur.`
        : `$t = -\\frac{${b}}{2 \\times (-5)} = \\frac{${b}}{10} = ${tex(b / 10)}$.\n\nLa hauteur est maximale à $t = ${tex(b / 10)}$ s.`,
      params: { ask, a, b, c, t }
    });
  };

  F.f_taux_variation = () => {
    const a = nz(-4, 4), b = rnd(-6, 6), c = rnd(-9, 9);
    const x1 = rnd(-4, 3), x2 = x1 + rnd(1, 4);
    const f = (x) => a * x * x + b * x + c;
    const ans = (f(x2) - f(x1)) / (x2 - x1);
    return exact({
      title: 'Le taux de variation de la descente', skill: 'Calculer un taux de variation',
      statement: `L'altitude d'une luge (en m) est modélisée par $f(x) = ${polyTex([a, b, c])}$. Calculer le taux de variation de $f$ entre $${x1}$ et $${x2}$.`,
      instr: EXACT, answer: txt(ans),
      hint1: 'Le taux de variation entre $a$ et $b$ est $\\frac{f(b) - f(a)}{b - a}$.',
      hint2: `Calcule d'abord $f(${x1})$ et $f(${x2})$.`,
      solution: `$f(${x1}) = ${tex(f(x1))}$ et $f(${x2}) = ${tex(f(x2))}$.\n\n$\\frac{f(${x2}) - f(${x1})}{${x2} - ${par(x1)}} = \\frac{${tex(f(x2))} - ${par(f(x1))}}{${x2 - x1}} = ${tex(ans)}$.\n\nLe taux de variation est $${tex(ans)}$.`,
      params: { a, b, c, x1, x2 }
    });
  };

  F.f_integrale = () => {
    const a = nz(-4, 6), b = rnd(-6, 6), c = rnd(-5, 8), k = rnd(1, 4);
    const num = 2 * a * k * k * k + 3 * b * k * k + 6 * c * k;
    const primTex = [[a, 3, 3], [b, 2, 2], [c, 1, 1]].filter((e) => e[0] !== 0).map((e, i) => {
      const fr = fracTex(e[0], e[1]);
      const neg = fr[0] === '-';
      const body = (neg ? fr.slice(1) : fr) === '1' ? '' : (neg ? fr.slice(1) : fr);
      const mono = body + (e[2] === 1 ? 'x' : `x^{${e[2]}}`);
      return i === 0 ? (neg ? '-' : '') + mono : (neg ? ' - ' : ' + ') + mono;
    }).join('') || '0';
    return exact({
      title: 'La silhouette du sapin', skill: 'Calculer une intégrale avec une primitive',
      statement: `Pour découper la silhouette d'un sapin, un lutin calcule l'intégrale $I = \\int_{0}^{${k}} (${polyTex([a, b, c])})\\,\\mathrm{d}x$. Calculer $I$.`,
      instr: EXACT, answer: fracTxt(num, 6),
      hint1: 'Cherche une primitive $F$ de la fonction, puis calcule $F(b) - F(a)$.',
      hint2: 'Une primitive de $x^n$ est $\\frac{x^{n+1}}{n+1}$.',
      solution: `Une primitive est $F(x) = ${primTex}$.\n\n$I = F(${k}) - F(0) = ${fracTex(num, 6)} - 0$.\n\nDonc $I = ${fracTex(num, 6)}$.`,
      params: { a, b, c, k }
    });
  };

  F.f_limite = () => {
    const a = nz(-9, 9), b = rnd(-9, 9), c = rnd(1, 6), d = rnd(1, 9);
    return exact({
      title: 'Les cadeaux par lutin', skill: "Déterminer la limite d'une suite",
      statement: `Le nombre moyen de cadeaux emballés par un lutin le jour $n$ est modélisé par $u_n = \\frac{${polyTex([a, b], 'n')}}{${polyTex([c, d], 'n')}}$. Déterminer la limite de la suite $(u_n)$.`,
      instr: EXACT, answer: fracTxt(a, c),
      hint1: 'Factorise le numérateur et le dénominateur par $n$.',
      hint2: '$\\lim\\limits_{n \\to +\\infty} \\frac{1}{n} = 0$.',
      solution: `Pour $n \\geqslant 1$, $u_n = \\frac{n\\left(${tex(a)}${b ? ` ${pm(b)}`.replace(/(\d+)$/, '\\frac{$1}{n}') : ''}\\right)}{n\\left(${tex(c)} + \\frac{${d}}{n}\\right)}$.\n\nOr $\\frac{1}{n} \\to 0$, donc $(u_n)$ converge vers $\\frac{${a}}{${c}}${gcd(a, c) > 1 || c === 1 ? ` = ${fracTex(a, c)}` : ''}$.\n\nLa limite est $${fracTex(a, c)}$.`,
      params: { a, b, c, d }
    });
  };

  F.f_ln = () => {
    const a = rnd(2, 12), b = rnd(2, 12);
    const divs = [];
    for (let i = 2; i <= a * b; i++) if ((a * b) % i === 0 && i !== a && i !== b && i < a * b) divs.push(i);
    if (!divs.length) return null;
    const c = pick(divs);
    const x = a * b / c;
    return exact({
      title: 'Le message codé du renne', skill: 'Utiliser les propriétés du logarithme népérien',
      statement: `Pour décoder un message du renne ${pick(RENNES)}, il faut résoudre dans $]0 ; +\\infty[$ l'équation $\\ln(x) = \\ln(${a}) + \\ln(${b}) - \\ln(${c})$. Quelle est la solution ?`,
      instr: INT, answer: String(x),
      hint1: '$\\ln(a) + \\ln(b) = \\ln(ab)$ et $\\ln(a) - \\ln(b) = \\ln\\left(\\frac{a}{b}\\right)$.',
      hint2: 'La fonction $\\ln$ est strictement croissante : $\\ln(x) = \\ln(y)$ équivaut à $x = y$.',
      solution: `$\\ln(${a}) + \\ln(${b}) - \\ln(${c}) = \\ln\\left(\\frac{${a} \\times ${b}}{${c}}\\right) = \\ln(${x})$.\n\nL'équation équivaut à $\\ln(x) = \\ln(${x})$, donc $x = ${x}$.`,
      params: { a, b, c }
    });
  };

  F.f_derivee_seconde = () => {
    const a = rnd(-2, 2), b = rnd(-3, 3), c = rnd(-6, 6), e = rnd(-9, 9), g = rnd(-9, 9), x = rnd(-3, 3);
    if (a === 0 && b === 0) return null;
    const ans = 12 * a * x * x + 6 * b * x + 2 * c;
    const d1 = [4 * a, 3 * b, 2 * c, e], d2 = [12 * a, 6 * b, 2 * c];
    return exact({
      title: 'La courbure de la guirlande', skill: 'Calculer une dérivée seconde',
      statement: `La forme d'une guirlande est modélisée par la fonction $f(x) = ${polyTex([a, b, c, e, g])}$. Pour étudier sa convexité, calculer $f''(${x})$.`,
      instr: INT_REL, answer: String(ans),
      hint1: 'Dérive deux fois de suite : $f\'\'$ est la dérivée de $f\'$.',
      hint2: "Calcule $f'(x)$ puis $f''(x)$, et remplace enfin $x$.",
      solution: `$f'(x) = ${polyTex(d1)}$ et $f''(x) = ${polyTex(d2)}$.\n\n$f''(${x}) = ${substTex(d2, x)} = ${tex(ans)}$.\n\nDonc $f''(${x}) = ${tex(ans)}$.`,
      params: { a, b, c, x }
    });
  };

  // ===========================================================================
  // ALGORITHMIQUE (Scratch au collège, Python au lycée), STATISTIQUES, PROBABILITÉS
  // ===========================================================================

  const scratch = (lines) => '\n```scratch\n' + lines.join('\n') + '\n```\n';
  const python = (lines) => '\n```python\n' + lines.join('\n') + '\n```\n';

  F.a_scratch_distance = (lv) => {
    const n = rnd(2, 10), d = rnd(2, 16) * 5;
    const two = lv !== '6eme' || Math.random() < 0.5;
    const n2 = two ? rnd(2, 6) : 0, d2 = two ? rnd(2, 12) * 5 : 0;
    const lines = ['quand le drapeau vert est cliqué', `répéter ${n} fois`, `    avancer de ${d} pas`];
    if (two) lines.push(`répéter ${n2} fois`, `    avancer de ${d2} pas`);
    const ans = n * d + n2 * d2;
    return exact({
      title: 'Le renne programmé', skill: 'Exécuter une boucle « répéter »',
      statement: `Le lutin Scratch, déguisé en renne, doit rejoindre le traîneau. Il exécute le script suivant :${scratch(lines)}**Combien de pas a-t-il parcourus au total ?**`,
      instr: INT, answer: String(ans),
      hint1: `Dans une boucle « répéter ${n} fois », les instructions sont exécutées $${n}$ fois.`,
      hint2: two ? 'Calcule la distance parcourue dans chaque boucle, puis additionne.' : `Le lutin avance $${n}$ fois de $${d}$ pas.`,
      solution: `Première boucle : $${n} \\times ${d} = ${n * d}$ pas.` + (two ? `\n\nSeconde boucle : $${n2} \\times ${d2} = ${n2 * d2}$ pas.\n\nTotal : $${n * d} + ${n2 * d2} = ${ans}$.` : '') + `\n\nLe lutin a parcouru $${ans}$ pas.`,
      params: { n, d, n2, d2 }
    });
  };

  F.a_scratch_rectangle = () => {
    const L = rnd(4, 20) * 10, l = rnd(2, 12) * 5, R = pick([2, 4]);
    const lines = ['quand le drapeau vert est cliqué', 'stylo en position d\'écriture', `répéter ${R} fois`, `    avancer de ${L} pas`, '    tourner de 90 degrés', `    avancer de ${l} pas`, '    tourner de 90 degrés'];
    const ans = R * (L + l);
    return exact({
      title: 'Le cadre de la carte de vœux', skill: 'Exécuter une boucle et programmer un déplacement',
      statement: `Pour dessiner le cadre d'une carte de vœux, le lutin exécute le script suivant :${scratch(lines)}**Combien de pas le lutin parcourt-il au total ?**`,
      instr: INT, answer: String(ans),
      hint1: `À chaque tour de boucle, le lutin avance de $${L}$ pas puis de $${l}$ pas.`,
      hint2: `La boucle est répétée $${R}$ fois.`,
      solution: `Un tour de boucle : $${L} + ${l} = ${L + l}$ pas.\n\n$${R}$ tours : $${R} \\times ${L + l} = ${ans}$.\n\nLe lutin parcourt $${ans}$ pas.`,
      params: { R, L, l }
    });
  };

  F.a_scratch_imbrique = () => {
    const n1 = rnd(2, 6), n2 = rnd(2, 6), extra = Math.random() < 0.5;
    const lines = ['quand le drapeau vert est cliqué', `répéter ${n1} fois`, '    jouer le son [grelot]', `    répéter ${n2} fois`, '        jouer le son [clochette]'];
    const ans = n1 * n2 + (extra ? n1 : 0);
    return exact({
      title: 'Le concert de clochettes', skill: 'Exécuter des boucles imbriquées',
      statement: `Pour la fête de l'atelier, le lutin joue une mélodie avec le script suivant :${scratch(lines)}**${extra ? 'Combien de sons (grelots et clochettes) le lutin joue-t-il en tout ?' : 'Combien de fois le son « clochette » est-il joué ?'}**`,
      instr: INT, answer: String(ans),
      hint1: `La boucle intérieure est exécutée à chacun des $${n1}$ tours de la boucle extérieure.`,
      hint2: extra ? 'Compte les sons joués pendant un tour de la grande boucle, puis multiplie.' : `À chaque tour de la grande boucle, la clochette sonne $${n2}$ fois.`,
      solution: `À chaque tour de la grande boucle : ${extra ? `$1$ grelot et $${n2}$ clochettes, soit $${n2 + 1}$ sons` : `$${n2}$ clochettes`}.\n\n$${n1} \\times ${extra ? n2 + 1 : n2} = ${ans}$.\n\nLe lutin joue $${ans}$ ${extra ? 'sons' : 'fois la clochette'}.`,
      params: { n1, n2, extra }
    });
  };

  F.a_scratch_polygone = () => {
    const n = pick([3, 4, 5, 6, 8, 9, 10, 12]), d = rnd(2, 20) * 5;
    const ask = pick(['angle', 'longueur']);
    const lines = ['quand le drapeau vert est cliqué', 'stylo en position d\'écriture', `répéter ${n} fois`, `    avancer de ${d} pas`, `    tourner de ${ask === 'angle' ? '?' : 360 / n} degrés`];
    return exact({
      title: 'Le flocon polygonal', skill: 'Programmer le tracé d’un polygone régulier',
      statement: `Le lutin veut tracer un polygone régulier à $${n}$ côtés pour la décoration d'un flocon. Il utilise le script suivant :${scratch(lines)}`
        + (ask === 'angle' ? '**De combien de degrés le lutin doit-il tourner à chaque fois (la valeur « ? ») ?**' : '**Quelle est la longueur totale du tracé, en pas ?**'),
      instr: INT, answer: String(ask === 'angle' ? 360 / n : n * d),
      hint1: ask === 'angle' ? 'Après avoir tracé tout le polygone, le lutin a fait un tour complet sur lui-même.' : `La boucle est répétée $${n}$ fois.`,
      hint2: ask === 'angle' ? `Un tour complet mesure $360^\\circ$, partagé en $${n}$ rotations égales.` : `À chaque tour, le lutin avance de $${d}$ pas.`,
      solution: ask === 'angle' ? `$360 \\div ${n} = ${360 / n}$.\n\nLe lutin doit tourner de $${360 / n}$ degrés.` : `$${n} \\times ${d} = ${n * d}$.\n\nLe tracé mesure $${n * d}$ pas.`,
      params: { ask, n, d }
    });
  };

  F.a_scratch_reponse = () => {
    const a = rnd(2, 9), b = rnd(1, 20), x = rnd(2, 15), twice = Math.random() < 0.4;
    const c = twice ? rnd(2, 4) : 0;
    const expr = twice ? `(((réponse * ${a}) + ${b}) * ${c})` : `((réponse * ${a}) + ${b})`;
    const lines = ['quand le drapeau vert est cliqué', 'demander [Combien de cadeaux ?] et attendre', `dire ${expr}`];
    const ans = (x * a + b) * (c || 1);
    return exact({
      title: 'Le compteur de cadeaux', skill: 'Prévoir le résultat d’un script avec le bloc « réponse »',
      statement: `Le lutin exécute le script suivant :${scratch(lines)}**On répond $${x}$ à la question. Quel nombre le lutin dit-il ?**`,
      instr: INT, answer: String(ans),
      hint1: 'Le bloc « réponse » contient le nombre tapé au clavier.',
      hint2: 'Calcule de l’intérieur vers l’extérieur : d’abord le bloc le plus imbriqué.',
      solution: `$${x} \\times ${a} = ${x * a}$, puis $${x * a} + ${b} = ${x * a + b}$` + (twice ? `, puis $${x * a + b} \\times ${c} = ${ans}$` : '') + `.\n\nLe lutin dit $${ans}$.`,
      params: { x, a, b, c }
    });
  };

  F.a_scratch_variable = (lv) => {
    const op = lv === '3eme' ? pick(['add', 'mul']) : pick(['add', 'add', 'mul']);
    const init = rnd(1, op === 'mul' ? 5 : 20), b = op === 'mul' ? rnd(2, 3) : rnd(2, 15), n = op === 'mul' ? rnd(2, 5) : rnd(3, 10);
    const lines = ['quand le drapeau vert est cliqué', `mettre [cadeaux] à ${init}`, `répéter ${n} fois`, op === 'add' ? `    ajouter ${b} à [cadeaux]` : `    mettre [cadeaux] à (cadeaux * ${b})`, 'dire (cadeaux)'];
    let s = init;
    const steps = [];
    for (let i = 0; i < n; i++) { s = op === 'add' ? s + b : s * b; steps.push(s); }
    return exact({
      title: 'La variable cadeaux', skill: 'Suivre l’évolution d’une variable',
      statement: `Le lutin exécute le script suivant :${scratch(lines)}**Quel nombre le lutin dit-il à la fin ?**`,
      instr: INT, answer: String(s),
      hint1: `La variable « cadeaux » vaut $${init}$ au départ.`,
      hint2: op === 'add' ? `À chaque tour de boucle, on ajoute $${b}$ à la variable.` : `À chaque tour de boucle, la variable est multipliée par $${b}$.`,
      solution: `Valeurs successives de « cadeaux » : $${[init].concat(steps).join(' \\to ')}$.\n\nLe lutin dit $${s}$.`,
      params: { op, init, b, n }
    });
  };

  F.a_scratch_si = () => {
    const seuil = rnd(5, 20), a = rnd(2, 5), b = rnd(3, 30);
    let x = rnd(1, 30);
    if (x === seuil) x += 1;
    const lines = ['quand le drapeau vert est cliqué', 'demander [Choisis un nombre] et attendre', `si (réponse > ${seuil}) alors`, `    dire (réponse * ${a})`, 'sinon', `    dire (réponse + ${b})`];
    const ans = x > seuil ? x * a : x + b;
    return exact({
      title: 'Le test du lutin', skill: 'Utiliser une instruction conditionnelle « si… alors… sinon »',
      statement: `Le lutin exécute le script suivant :${scratch(lines)}**On répond $${x}$. Quel nombre le lutin dit-il ?**`,
      instr: INT, answer: String(ans),
      hint1: `Commence par tester la condition : $${x}$ est-il strictement supérieur à $${seuil}$ ?`,
      hint2: 'Si la condition est vraie, on exécute le bloc « alors » ; sinon, le bloc « sinon ».',
      solution: x > seuil ? `$${x} > ${seuil}$ : la condition est vraie, le lutin calcule $${x} \\times ${a} = ${ans}$.\n\nIl dit $${ans}$.` : `$${x} \\leqslant ${seuil}$ : la condition est fausse, le lutin calcule $${x} + ${b} = ${ans}$.\n\nIl dit $${ans}$.`,
      params: { x, seuil, a, b }
    });
  };

  F.a_tableur = () => {
    const ask = pick(['somme', 'moyenne', 'produit']);
    if (ask === 'produit') {
      const prix = rnd(2, 15), qte = rnd(2, 12);
      const art = pick(['Bougie', 'Guirlande', 'Boule de verre', 'Calendrier']);
      const table = `| | A | B | C | D |\n| --- | --- | --- | --- | --- |\n| 1 | Article | Prix (€) | Quantité | Total (€) |\n| 2 | ${art} | ${prix} | ${qte} | |`;
      return exact({
        title: 'Le tableur du marché', skill: 'Comprendre une formule de tableur',
        statement: `Le trésorier du marché de Noël utilise ce tableur :\n\n${table}\n\nDans la cellule D2, il saisit la formule \`=B2*C2\`. Quel nombre s'affiche dans la cellule D2 ?`,
        instr: INT, answer: String(prix * qte),
        hint1: 'Le symbole « * » désigne la multiplication.',
        hint2: 'Remplace B2 et C2 par les valeurs des cellules correspondantes.',
        solution: `B2 contient $${prix}$ et C2 contient $${qte}$.\n\n$${prix} \\times ${qte} = ${prix * qte}$.\n\nLa cellule D2 affiche $${prix * qte}$.`,
        params: { ask, cells: [prix, qte] }
      });
    }
    const cells = [rnd(10, 90), rnd(10, 90), rnd(10, 90), rnd(10, 90)];
    const s = cells.reduce((x, y) => x + y, 0);
    const days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi'];
    const table = `| | A | B |\n| --- | --- | --- |\n| 1 | Jour | Crêpes vendues |\n${days.map((d, i) => `| ${i + 2} | ${d} | ${cells[i]} |`).join('\n')}`;
    const formula = ask === 'somme' ? '=SOMME(B2:B5)' : '=MOYENNE(B2:B5)';
    return exact({
      title: 'Le tableur du marché', skill: 'Comprendre une formule de tableur',
      statement: `Le chalet des crêpes note ses ventes dans un tableur :\n\n${table}\n\nDans la cellule B6, on saisit la formule \`${formula}\`. Quel nombre s'affiche dans la cellule B6 ?`,
      instr: NUM, answer: txt(ask === 'somme' ? s : s / 4),
      hint1: ask === 'somme' ? 'La fonction SOMME additionne toutes les cellules de la plage indiquée.' : 'La fonction MOYENNE calcule la moyenne des cellules de la plage indiquée.',
      hint2: 'La plage `B2:B5` désigne les cellules B2, B3, B4 et B5.',
      solution: `$${cells.join(' + ')} = ${s}$.` + (ask === 'moyenne' ? `\n\n$${s} \\div 4 = ${tex(s / 4)}$.` : '') + `\n\nLa cellule B6 affiche $${tex(ask === 'somme' ? s : s / 4)}$.`,
      params: { ask, cells }
    });
  };

  F.a_moyenne_ponderee = () => {
    const valeurs = [1, 2, 3, 4, 5];
    const N = pick([20, 25, 40, 50, 80, 100]);
    // effectif total N réparti au hasard (au moins 1 par note) : moyenne décimale à au plus deux chiffres après la virgule
    const cuts = [];
    while (cuts.length < 4) { const c = rnd(1, N - 1); if (cuts.indexOf(c) < 0) cuts.push(c); }
    cuts.sort((x, y) => x - y);
    const effectifs = [cuts[0], cuts[1] - cuts[0], cuts[2] - cuts[1], cuts[3] - cuts[2], N - cuts[3]];
    const S = valeurs.reduce((s, v, i) => s + v * effectifs[i], 0);
    if ((S * 100) % N !== 0) return null;
    const m = S / N;
    const table = `| Nombre d'étoiles | 1 | 2 | 3 | 4 | 5 |\n| --- | --- | --- | --- | --- | --- |\n| Effectif | ${effectifs.join(' | ')} |`;
    return exact({
      title: 'Les étoiles du marché', skill: 'Calculer une moyenne pondérée',
      statement: `À la sortie du marché de Noël, des visiteurs ont donné une note de $1$ à $5$ étoiles :\n\n${table}\n\nQuelle est la note moyenne ?`,
      instr: NUM, answer: txt(m),
      hint1: 'Moyenne pondérée : somme des produits valeur × effectif, divisée par l’effectif total.',
      hint2: `L'effectif total est $${N}$.`,
      solution: `$${valeurs.map((v, i) => `${v} \\times ${effectifs[i]}`).join(' + ')} = ${S}$.\n\n$\\bar{x} = \\frac{${S}}{${N}} = ${tex(m)}$.\n\nLa note moyenne est $${tex(m)}$.`,
      params: { valeurs, effectifs }
    });
  };

  F.a_proba_tableau = () => {
    const t = [[rnd(10, 60), rnd(10, 60)], [rnd(10, 60), rnd(10, 60)]];
    const [[a, b], [c, d]] = t;
    const N = a + b + c + d;
    const ask = pick(['inter', 'cond', 'marge']);
    const table = `| | Chocolat chaud | Jus de pomme chaud | Total |\n| --- | --- | --- | --- |\n| Enfants | ${a} | ${b} | ${a + b} |\n| Adultes | ${c} | ${d} | ${c + d} |\n| Total | ${a + c} | ${b + d} | ${N} |`;
    const q = { inter: ['P(E \\cap C)', a, N], cond: ['P_E(C)', a, a + b], marge: ['P(C)', a + c, N] }[ask];
    return exact({
      title: 'Les boissons du marché', skill: ask === 'cond' ? 'Calculer une probabilité conditionnelle' : 'Calculer une probabilité à partir d’un tableau',
      statement: `Au marché de Noël, on a noté la boisson choisie par chaque client du chalet :\n\n${table}\n\nOn choisit un client au hasard. On note $E$ l'événement « le client est un enfant » et $C$ l'événement « le client a choisi un chocolat chaud ». Calculer $${q[0]}$.`,
      instr: FRAC, answer: fracTxt(q[1], q[2]),
      hint1: ask === 'cond' ? 'Sachant $E$ : on se restreint à la ligne des enfants.' : 'Probabilité = nombre de cas favorables ÷ nombre total de clients.',
      hint2: ask === 'inter' ? 'Il faut être à la fois un enfant et avoir choisi un chocolat chaud.' : ask === 'cond' ? 'Parmi les enfants, combien ont choisi un chocolat chaud ?' : 'Utilise la colonne « Chocolat chaud ».',
      solution: `$${q[0]} = \\frac{${q[1]}}{${q[2]}}${gcd(q[1], q[2]) > 1 ? ` = ${fracTex(q[1], q[2])}` : ''}$.\n\nDonc $${q[0]} = ${fracTex(q[1], q[2])}$.`,
      params: { ask, t }
    });
  };

  F.a_python_boucle = () => {
    const op = pick(['add', 'const']);
    const init = rnd(0, 20), k = rnd(2, 9), n = rnd(3, 8);
    const lines = ['def lumieres(n):', `    total = ${init}`, '    for i in range(1, n + 1):', op === 'add' ? `        total = total + ${k} * i` : `        total = total + ${k}`, '    return total'];
    let s = init;
    const steps = [];
    for (let i = 1; i <= n; i++) { s = op === 'add' ? s + k * i : s + k; steps.push(s); }
    return exact({
      title: 'Le programme des illuminations', skill: 'Exécuter à la main une boucle Python',
      statement: `Un lutin programme les illuminations du village en Python :${python(lines)}Quelle valeur renvoie l'appel \`lumieres(${n})\` ?`,
      instr: INT, answer: String(s),
      hint1: `\`range(1, n + 1)\` fait prendre à \`i\` les valeurs $1, 2, \\dots, ${n}$.`,
      hint2: 'Suis l’évolution de la variable `total` à chaque tour de boucle.',
      solution: `Valeurs successives de \`total\` : $${[init].concat(steps).join(' \\to ')}$.\n\nL'appel renvoie $${s}$.`,
      params: { op, init, k, n }
    });
  };

  F.a_frequence = () => {
    const n = pick([50, 80, 120, 150, 200, 250, 300, 400, 500]), k = rnd(Math.floor(n / 10), Math.floor(n * 9 / 10));
    if (nearTie(k / n, 2)) return null;
    const f = roundTo(k / n, 2);
    return exact({
      title: 'La simulation des papillotes', skill: 'Calculer une fréquence observée',
      statement: `Un programme simule $${n}$ tirages d'une papillote dans une grande boîte. On obtient $${k}$ fois une papillote au chocolat noir. Quelle est la fréquence observée de « chocolat noir » ? Donner la valeur arrondie au centième.`,
      instr: ROUND, answer: txt(f, 2),
      hint1: 'Fréquence = effectif de la valeur ÷ effectif total.',
      hint2: `Calcule $\\frac{${k}}{${n}}$.`,
      solution: `$f = \\frac{${k}}{${n}} \\approx ${tex(f, 2)}$.\n\nLa fréquence observée est environ $${tex(f, 2)}$.`,
      params: { n, k }
    });
  };

  F.a_proba_totale = () => {
    const pa = rnd(1, 9) * 10, pba = rnd(1, 19) * 5, pbna = rnd(1, 19) * 5;
    const num = pa * pba + (100 - pa) * pbna;
    const story = pick([['le visiteur achète une boisson chaude', 'il achète une crêpe'], ['le lutin travaille à l’atelier des jouets', 'il porte un bonnet rouge'], ['le cadeau est emballé en papier doré', 'il a un ruban vert']]);
    return exact({
      title: "L'arbre de Noël des probabilités", skill: 'Utiliser la formule des probabilités totales',
      statement: `On choisit au hasard ${story[0].startsWith('le visiteur') ? 'un visiteur du marché de Noël' : story[0].startsWith('le lutin') ? 'un lutin' : 'un cadeau sous le sapin'}. On note $A$ l'événement « ${story[0]} » et $B$ l'événement « ${story[1]} ». On sait que $P(A) = ${tex(pa / 100)}$, $P_A(B) = ${tex(pba / 100)}$ et $P_{\\overline{A}}(B) = ${tex(pbna / 100)}$. Calculer $P(B)$.`,
      instr: NUM, answer: txt(num / 10000, 4),
      hint1: 'Construis un arbre pondéré : $A$ et $\\overline{A}$, puis $B$ et $\\overline{B}$.',
      hint2: '$P(B) = P(A) \\times P_A(B) + P(\\overline{A}) \\times P_{\\overline{A}}(B)$.',
      solution: `$P(\\overline{A}) = 1 - ${tex(pa / 100)} = ${tex(1 - pa / 100)}$.\n\n$P(B) = ${tex(pa / 100)} \\times ${tex(pba / 100)} + ${tex(1 - pa / 100)} \\times ${tex(pbna / 100)} = ${tex(pa * pba / 10000, 4)} + ${tex((100 - pa) * pbna / 10000, 4)} = ${tex(num / 10000, 4)}$.\n\nDonc $P(B) = ${tex(num / 10000, 4)}$.`,
      params: { pa: pa / 100, pb_a: pba / 100, pb_na: pbna / 100 }
    });
  };

  F.a_esperance = () => {
    const x = [0, rnd(1, 3), rnd(4, 8), rnd(10, 30)];
    const p1 = rnd(2, 8), p2 = rnd(1, 4), p3 = rnd(1, 2);
    if (p1 + p2 + p3 >= 18) return null;
    const p = [20 - p1 - p2 - p3, p1, p2, p3].map((v) => v * 5);
    const E = x.reduce((s, v, i) => s + v * p[i], 0);
    const table = `| $x_i$ (en €) | ${x.join(' | ')} |\n| --- | --- | --- | --- | --- |\n| $P(X = x_i)$ | ${p.map((v) => `$${tex(v / 100)}$`).join(' | ')} |`;
    return exact({
      title: 'La loterie de Noël', skill: "Calculer l'espérance d'une variable aléatoire",
      statement: `À la loterie de Noël de l'école, le gain $X$ (en euros) d'un ticket suit la loi suivante :\n\n${table}\n\nCalculer l'espérance $E(X)$.`,
      instr: NUM, answer: txt(E / 100, 4),
      hint1: '$E(X) = \\sum x_i \\times P(X = x_i)$.',
      hint2: 'Multiplie chaque gain par sa probabilité, puis additionne.',
      solution: `$E(X) = ${x.map((v, i) => `${v} \\times ${tex(p[i] / 100)}`).join(' + ')} = ${tex(E / 100, 4)}$.\n\nDonc $E(X) = ${tex(E / 100, 4)}$ €.`,
      params: { x, p: p.map((v) => v / 100) }
    });
  };

  F.a_python_suite = () => {
    const op = pick(['mul', 'add']);
    const u0 = rnd(1, 10), q = op === 'mul' ? pick([2, 3]) : rnd(5, 25), seuil = op === 'mul' ? pick([100, 200, 500, 1000, 5000]) : rnd(60, 300);
    const ask = pick(['n', 'u']);
    if (u0 >= seuil) return null;
    const lines = [`u = ${u0}`, 'n = 0', `while u < ${seuil}:`, op === 'mul' ? `    u = u * ${q}` : `    u = u + ${q}`, '    n = n + 1', ask === 'n' ? 'print(n)' : 'print(u)'];
    let u = u0, n = 0;
    const steps = [];
    while (u < seuil) { u = op === 'mul' ? u * q : u + q; n++; steps.push(u); }
    if (n > 14) return null;
    return exact({
      title: 'Le seuil des flocons', skill: 'Exécuter un algorithme de seuil en Python',
      statement: `Un lutin modélise l'accumulation des flocons avec le programme Python suivant :${python(lines)}Quelle valeur ce programme affiche-t-il ?`,
      instr: INT, answer: String(ask === 'n' ? n : u),
      hint1: `La boucle \`while\` continue tant que \`u < ${seuil}\`.`,
      hint2: 'Note les valeurs de `u` et de `n` après chaque tour de boucle.',
      solution: `Valeurs successives de \`u\` : $${[u0].concat(steps).join(' \\to ')}$ ; la boucle s'arrête quand \`u\` atteint ou dépasse $${seuil}$, après $${n}$ tours.\n\nLe programme affiche $${ask === 'n' ? n : u}$.`,
      params: { op, u0, q, seuil, ask }
    });
  };

  F.a_tableau_croise = () => {
    const t = [[rnd(20, 150), rnd(20, 150)], [rnd(20, 150), rnd(20, 150)]];
    const [[a, b], [c, d]] = t;
    const ask = pick(['cond', 'marge']);
    const v = ask === 'cond' ? 100 * a / (a + b) : 100 * (a + c) / (a + b + c + d);
    if (nearTie(v, 1)) return null;
    const table = `| | Patin | Luge | Total |\n| --- | --- | --- | --- |\n| Enfants | ${a} | ${b} | ${a + b} |\n| Adultes | ${c} | ${d} | ${c + d} |\n| Total | ${a + c} | ${b + d} | ${a + b + c + d} |`;
    return exact({
      title: 'Patin ou luge ?', skill: ask === 'cond' ? 'Calculer une fréquence conditionnelle' : 'Calculer une fréquence marginale',
      statement: `Pendant les vacances de Noël, une station recense l'activité choisie par ses visiteurs :\n\n${table}\n\n`
        + (ask === 'cond' ? 'Parmi les enfants, quelle est la fréquence de ceux qui ont choisi le patin ?' : 'Quelle est la fréquence des visiteurs qui ont choisi le patin ?') + ' Donner le résultat en %, arrondi à $0{,}1$ %.',
      instr: ROUND, answer: txt(roundTo(v, 1), 1),
      hint1: ask === 'cond' ? 'On se restreint à la ligne « Enfants ».' : 'On utilise la colonne « Patin » et l’effectif total.',
      hint2: 'Fréquence = effectif concerné ÷ effectif de référence, puis × 100 pour l’exprimer en %.',
      solution: ask === 'cond' ? `$\\frac{${a}}{${a + b}} \\times 100 \\approx ${tex(roundTo(v, 1), 1)}$.\n\nLa fréquence est environ $${tex(roundTo(v, 1), 1)}$ %.` : `$\\frac{${a + c}}{${a + b + c + d}} \\times 100 \\approx ${tex(roundTo(v, 1), 1)}$.\n\nLa fréquence est environ $${tex(roundTo(v, 1), 1)}$ %.`,
      params: { ask, t }
    });
  };

  F.a_point_moyen = () => {
    const k = pick([4, 5]);
    const xs = Array.from({ length: k }, (_, i) => i + 1);
    const ys = xs.map(() => rnd(20, 90) * 10);
    const ask = pick(['x', 'y', 'y']);
    const sy = ys.reduce((s, v) => s + v, 0);
    const table = `| Rang du jour $x_i$ | ${xs.join(' | ')} |\n| --- | ${xs.map(() => '---').join(' | ')} |\n| Visiteurs $y_i$ | ${ys.map((v) => tex(v)).join(' | ')} |`;
    const val = ask === 'x' ? (k + 1) / 2 : sy / k;
    return exact({
      title: 'Le point moyen du marché', skill: "Calculer les coordonnées du point moyen",
      statement: `Voici le nombre de visiteurs du marché de Noël lors des premiers jours d'ouverture :\n\n${table}\n\nQuelle est ${ask === 'x' ? "l'abscisse" : "l'ordonnée"} du point moyen $G$ de ce nuage de points ?`,
      instr: NUM, answer: txt(val),
      hint1: `Le point moyen a pour coordonnées $(\\bar{x} ; \\bar{y})$.`,
      hint2: ask === 'x' ? 'Calcule la moyenne des rangs.' : 'Calcule la moyenne des nombres de visiteurs.',
      solution: ask === 'x' ? `$\\bar{x} = \\frac{${xs.join(' + ')}}{${k}} = ${tex(val)}$.\n\nL'abscisse de $G$ est $${tex(val)}$.` : `$\\bar{y} = \\frac{${ys.map((v) => tex(v)).join(' + ')}}{${k}} = \\frac{${tex(sy)}}{${k}} = ${tex(val)}$.\n\nL'ordonnée de $G$ est $${tex(val)}$.`,
      params: { ask, xs, ys }
    });
  };

  F.a_ajustement = () => {
    const a = rnd(11, 99) / 10, b = rnd(5, 60), x = rnd(7, 15);
    const v = roundTo(a * x + b, 1);
    return exact({
      title: 'Prévoir les ventes de chocolats', skill: "Utiliser une droite d'ajustement pour une prévision",
      statement: `Un chocolatier modélise ses ventes de Noël (en kg) en fonction du rang $x$ de la semaine par la droite d'ajustement d'équation $y = ${tex(a)}x + ${b}$. Quelle vente peut-il prévoir pour la semaine de rang $${x}$, en kg ?`,
      instr: NUM, answer: txt(v, 1),
      hint1: `Remplace $x$ par $${x}$ dans l'équation de la droite.`,
      hint2: "Effectue d'abord la multiplication.",
      solution: `$y = ${tex(a)} \\times ${x} + ${b} = ${tex(a * x, 1)} + ${b} = ${tex(v, 1)}$.\n\nIl peut prévoir environ $${tex(v, 1)}$ kg.`,
      params: { a, b, x }
    });
  };

  F.a_python_liste = () => {
    const liste = Array.from({ length: rnd(4, 7) }, () => rnd(5, 60));
    const ask = pick(['somme', 'compte', 'element']);
    const seuil = rnd(15, 45), i = rnd(0, liste.length - 1);
    let lines, ans, sol;
    if (ask === 'somme') {
      lines = [`ventes = [${liste.join(', ')}]`, 'total = 0', 'for v in ventes:', '    total = total + v', 'print(total)'];
      ans = liste.reduce((s, x) => s + x, 0);
      sol = `Le programme additionne tous les éléments : $${liste.join(' + ')} = ${ans}$.`;
    } else if (ask === 'compte') {
      lines = [`ventes = [${liste.join(', ')}]`, 'compteur = 0', 'for v in ventes:', `    if v > ${seuil}:`, '        compteur = compteur + 1', 'print(compteur)'];
      const ok = liste.filter((v) => v > seuil);
      ans = ok.length;
      sol = ok.length ? `Les valeurs strictement supérieures à $${seuil}$ sont : $${ok.join(' ; ')}$, soit $${ans}$ valeur${ans > 1 ? 's' : ''}.` : `Aucune valeur n'est strictement supérieure à $${seuil}$ : le compteur reste à $0$.`;
    } else {
      lines = [`ventes = [${liste.join(', ')}]`, `print(ventes[${i}])`];
      ans = liste[i];
      sol = `En Python, les indices commencent à $0$ : \`ventes[${i}]\` est le ${i === 0 ? 'premier' : `${i + 1}${'e'}`} élément de la liste, soit $${ans}$.`;
    }
    return exact({
      title: 'Les ventes en liste', skill: 'Parcourir une liste en Python',
      statement: `Le chalet des crêpes enregistre ses ventes quotidiennes dans une liste Python :${python(lines)}Quelle valeur ce programme affiche-t-il ?`,
      instr: INT, answer: String(ans),
      hint1: ask === 'element' ? 'Attention : le premier élément d’une liste Python a l’indice $0$.' : 'La boucle `for v in ventes` parcourt les éléments de la liste un par un.',
      hint2: ask === 'compte' ? `On ajoute $1$ au compteur à chaque valeur strictement supérieure à $${seuil}$.` : ask === 'somme' ? 'Chaque élément est ajouté à `total`.' : 'Compte les positions en partant de $0$.',
      solution: `${sol}\n\nLe programme affiche $${ans}$.`,
      params: { ask, liste, seuil, i }
    });
  };

  F.a_binom_esp = () => {
    const n = rnd(10, 100), p = pick([5, 10, 15, 20, 25, 30, 40, 50, 60]);
    const E = n * p / 100;
    return exact({
      title: 'Les boules qui brillent', skill: "Calculer l'espérance d'une loi binomiale",
      statement: `Une usine de décorations fabrique des boules de Noël ; chacune a une probabilité $${tex(p / 100)}$ d'être pailletée, indépendamment des autres. On prélève $${n}$ boules et on note $X$ le nombre de boules pailletées. $X$ suit la loi binomiale $\\mathcal{B}(${n} ; ${tex(p / 100)})$. Calculer $E(X)$.`,
      instr: NUM, answer: txt(E),
      hint1: 'Pour une loi binomiale $\\mathcal{B}(n ; p)$, $E(X) = np$.',
      hint2: `Ici $n = ${n}$ et $p = ${tex(p / 100)}$.`,
      solution: `$E(X) = ${n} \\times ${tex(p / 100)} = ${tex(E)}$.\n\nDonc $E(X) = ${tex(E)}$.`,
      params: { n, p }
    });
  };

  const comb = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
  F.a_combinaison = () => {
    const n = rnd(5, 12), k = rnd(2, 4);
    if (k >= n) return null;
    const ans = comb(n, k);
    return exact({
      title: "L'attelage du traîneau", skill: 'Dénombrer des combinaisons',
      statement: `Le Père Noël dispose de $${n}$ rennes et doit en choisir $${k}$ pour former l'attelage de secours (l'ordre ne compte pas). Combien d'attelages différents peut-il former ?`,
      instr: INT, answer: String(ans),
      hint1: `On choisit $${k}$ éléments parmi $${n}$ sans ordre : c'est un nombre de combinaisons.`,
      hint2: '$\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$.',
      solution: `$\\binom{${n}}{${k}} = \\frac{${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')}}{${Array.from({ length: k }, (_, i) => k - i).join(' \\times ')}} = ${tex(ans)}$.\n\nIl peut former $${tex(ans)}$ attelages.`,
      params: { n, k }
    });
  };

  F.a_binom_proba = () => {
    const n = rnd(4, 10), k = rnd(0, n), p = pick([10, 20, 25, 30, 40, 50, 60, 75]);
    const v = comb(n, k) * Math.pow(p / 100, k) * Math.pow(1 - p / 100, n - k);
    if (v < 0.001 || nearTie(v, 3)) return null;
    const ans = roundTo(v, 3);
    return exact({
      title: 'Les chocolats surprises', skill: 'Calculer une probabilité avec la loi binomiale',
      statement: `Dans un calendrier de l'Avent, chaque case contient un chocolat surprise avec la probabilité $${tex(p / 100)}$, indépendamment des autres. On ouvre $${n}$ cases et on note $X$ le nombre de chocolats surprises obtenus. Calculer $P(X = ${k})$, arrondie au millième.`,
      instr: ROUND, answer: txt(ans, 3),
      hint1: `$X$ suit la loi binomiale $\\mathcal{B}(${n} ; ${tex(p / 100)})$.`,
      hint2: '$P(X = k) = \\binom{n}{k} p^{k} (1 - p)^{n - k}$.',
      solution: `$P(X = ${k}) = \\binom{${n}}{${k}} \\times ${tex(p / 100)}^{${k}} \\times ${tex(1 - p / 100)}^{${n - k}} = ${comb(n, k)} \\times ${tex(p / 100)}^{${k}} \\times ${tex(1 - p / 100)}^{${n - k}} \\approx ${tex(ans, 3)}$.\n\nDonc $P(X = ${k}) \\approx ${tex(ans, 3)}$.`,
      params: { n, k, p }
    });
  };

  F.a_arrangement = () => {
    const n = rnd(5, 12), k = rnd(2, 4);
    let ans = 1;
    for (let i = 0; i < k; i++) ans *= n - i;
    const podium = k === 3 ? 'un podium (or, argent, bronze)' : `un classement des $${k}$ premières places`;
    return exact({
      title: 'Le podium de la course de rennes', skill: 'Dénombrer des listes ordonnées sans répétition',
      statement: `$${n}$ rennes participent à la grande course de Noël. Combien y a-t-il de possibilités pour ${podium}, sachant qu'il n'y a pas d'ex æquo ?`,
      instr: INT, answer: String(ans),
      hint1: 'L’ordre compte et un renne ne peut pas occuper deux places.',
      hint2: `Il y a $${n}$ choix pour la première place, puis $${n - 1}$ pour la deuxième, etc.`,
      solution: `$${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')} = ${tex(ans)}$.\n\nIl y a $${tex(ans)}$ possibilités.`,
      params: { n, k }
    });
  };

  // ---------------------------------------------------------------------------
  // Table (niveau, domaine) -> familles
  // ---------------------------------------------------------------------------
  const TABLE = {
    '6eme': {
      nombres: ['n_marche', 'n_division', 'n_fraction_qte', 'n_motif'],
      geometrie: ['g_perimetre', 'g_aire_rect', 'g_duree', 'g_volume_pave'],
      fonctions: ['f_proportion', 'f_tableau', 'f_proba_simple', 'f_proba_vocab'],
      algo: ['a_scratch_distance', 'a_scratch_rectangle', 'a_scratch_imbrique']
    },
    '5eme': {
      nombres: ['n_priorites', 'n_relatifs', 'n_fraction_somme', 'n_equation', 'n_motif'],
      geometrie: ['g_angle_triangle', 'g_aire_triangle', 'g_prisme', 'g_cylindre', 'g_volume_pave'],
      fonctions: ['f_proportion', 'f_moyenne', 'f_proba_simple', 'f_formule'],
      algo: ['a_scratch_distance', 'a_scratch_polygone', 'a_scratch_reponse']
    },
    '4eme': {
      nombres: ['n_priorites', 'n_fraction_somme', 'n_scientifique', 'n_equation', 'n_racine'],
      geometrie: ['g_pyth_hyp', 'g_pyth_cote', 'g_pyramide'],
      fonctions: ['n_pourcentage', 'f_moyenne', 'f_proba_simple', 'f_image'],
      algo: ['a_scratch_variable', 'a_scratch_si', 'a_scratch_polygone']
    },
    '3eme': {
      nombres: ['n_pgcd', 'n_dev', 'n_factor', 'n_equation', 'n_scientifique'],
      geometrie: ['g_thales', 'g_trigo_angle', 'g_trigo_longueur', 'g_boule', 'g_agrandissement'],
      fonctions: ['f_image', 'f_affine_coef', 'f_antecedent', 'f_moyenne', 'f_proba_simple'],
      algo: ['a_scratch_variable', 'a_scratch_si', 'a_tableur']
    },
    '2nde': {
      nombres: ['n_evolution', 'n_pgcd', 'n_identite', 'n_equation'],
      geometrie: ['g_milieu', 'g_distance', 'g_vecteur', 'g_coef_dir'],
      fonctions: ['f_image', 'f_affine_coef', 'f_antecedent', 'f_extremum'],
      algo: ['a_moyenne_ponderee', 'a_proba_tableau', 'a_python_boucle', 'a_frequence']
    },
    '1ere': {
      nombres: ['s_arith_terme', 's_geom_terme', 's_arith_somme', 's_seuil'],
      geometrie: ['g_ps_coord', 'g_ps_angle', 'g_alkashi', 'g_trigo_valeur'],
      fonctions: ['f_discriminant', 'f_racines', 'f_derivee', 'f_tangente', 'f_exp'],
      algo: ['a_proba_totale', 'a_esperance', 'a_python_suite']
    },
    '1tc': {
      nombres: ['n_evolution', 'n_proportion', 'n_pourcentage'],
      geometrie: ['g_echelle', 'g_arc', 'g_agrandissement', 'g_pyth_hyp'],
      fonctions: ['f_croissance_lin', 'f_croissance_exp', 'f_quadratique'],
      algo: ['a_tableau_croise', 'a_proba_totale', 'a_point_moyen', 'a_ajustement']
    },
    '1techno': {
      nombres: ['n_evolution', 'n_proportion', 'n_pourcentage', 'n_fraction_somme'],
      geometrie: ['g_echelle', 'g_pyth_hyp', 'g_cylindre', 'g_agrandissement'],
      fonctions: ['s_arith_terme', 's_geom_terme', 'f_taux_variation', 'f_derivee'],
      algo: ['a_python_liste', 'a_point_moyen', 'a_esperance', 'a_proba_totale']
    },
    tale: {
      // Spécialité : récurrence et suites ; complexes et congruences réservés aux chapitres de maths expertes (TX…)
      nombres: ['t_recurrence', 'a_python_suite', 'f_limite'],
      expertes: ['t_reste_puissance', 't_complexe', 't_jour'],
      geometrie: ['g3_distance', 'g3_ps', 'g3_plan', 'g3_milieu'],
      fonctions: ['f_integrale', 'f_limite', 'f_ln', 'f_derivee_seconde'],
      algo: ['a_binom_esp', 'a_combinaison', 'a_binom_proba', 'a_arrangement', 'a_python_suite']
    }
  };

  const LEVELS = ['6eme', '5eme', '4eme', '3eme', '2nde', '1ere', '1tc', '1techno', 'tale'];
  const DOMAINS = ['nombres', 'geometrie', 'fonctions', 'algo'];
  // Domaines propres à un niveau, demandés explicitement (jamais pris dans un mélange de domaines)
  const EXTRA_DOMAINS = { tale: ['expertes'] };
  // Poids de tirage (2 par défaut) : 1 pour les familles en QCM
  const WEIGHTS = { t_jour: 1, g_trigo_valeur: 1, f_proba_vocab: 1 };

  function families(level, domain) {
    const row = TABLE[level];
    if (!row) return [];
    if (row[domain]) return row[domain].slice();
    const all = [];
    DOMAINS.forEach((d) => row[d].forEach((f) => { if (all.indexOf(f) < 0) all.push(f); }));
    return all;
  }

  /**
   * Typographie : dans chaque formule $…$ (hors blocs de code), les entiers de 4 chiffres ou plus
   * reçoivent l'espace fine des milliers (1\,200) ; les parties décimales ({,}123) ne sont pas touchées.
   */
  function frenchMath(text) {
    return String(text).split(/(```[\s\S]*?```|`[^`\n]*`)/).map((chunk, i) => {
      if (i % 2 === 1) return chunk;
      return chunk.split('$').map((seg, j) => j % 2 === 1 ? seg.replace(/\{,\}\d+|\d{4,}/g, (m) => m[0] === '{' ? m : groupDigits(m)) : seg).join('$');
    }).join('');
  }
  function finish(q, key) {
    ['statement', 'hint1', 'hint2', 'solution'].forEach((k) => { q[k] = frenchMath(q[k]); });
    if (q.type === 'mcq') {
      q.options = q.options.map(frenchMath);
      q.choices = q.options;
      q.answer = q.options[q.correctIndex];
    }
    q.seasonal = true;
    q.family = key;
    return q;
  }

  function generate(level, domain, eventId) {
    void eventId; // un seul événement pour l'instant (noel-2026)
    const fams = families(level, domain);
    if (!fams.length) return null;
    // Familles en QCM tirées moitié moins souvent (la saisie exacte reste majoritaire)
    const weighted = [];
    fams.forEach((f) => { const w = WEIGHTS[f] || 2; for (let i = 0; i < w; i++) weighted.push(f); });
    for (let attempt = 0; attempt < 200; attempt++) {
      const key = pick(weighted);
      const q = F[key](level);
      if (q) return finish(q, key);
    }
    return null;
  }

  /**
   * Ajout de familles par les fichiers d'extension (js/seasonalGenerators<Groupe>.js, chargés après celui-ci) :
   * register('n_cle', fn, [['6eme', 'nombres'], …], poids). La clé doit être nouvelle ; fn(level) renvoie une
   * question (exact / mcq ci-dessus) ou null pour un tirage à rejeter.
   */
  function register(key, fn, where, weight) {
    if (F[key]) throw new Error(`famille saisonnière déjà définie : ${key}`);
    F[key] = fn;
    (where || []).forEach(([level, domain]) => {
      if (!TABLE[level]) throw new Error(`niveau inconnu : ${level}`);
      if (!TABLE[level][domain]) TABLE[level][domain] = [];
      if (TABLE[level][domain].indexOf(key) < 0) TABLE[level][domain].push(key);
    });
    if (weight) WEIGHTS[key] = weight;
  }
  const helpers = {
    rnd, pick, shuffle, gcd, lcm, nz, roundTo, nearTie, txt, groupDigits, tex, money, par, pm, pad2, reduce, fracTxt, fracTex,
    polyTxt, polyTex, mono, smono, lin, substTex, evalPoly, de, exact, mcq,
    LUTINS, RENNES, FILLES, GARCONS, ENFANTS, INT, INT_REL, NUM, EUR, FRAC, FRAC6, EXACT, ROUND, DEGRE, SCI, PAIR, TRIPLE
  };

  window.MathsSeasonalGenerators = { LEVELS, DOMAINS, EXTRA_DOMAINS, EVENTS: ['noel-2026'], generate, families, register, helpers };
})();

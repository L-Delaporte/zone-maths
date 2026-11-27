/**
 * Palier Noël : familles supplémentaires, lycée : 1re tronc commun, Terminale (spécialité et maths expertes).
 * Extension de js/seasonalGenerators.js (chargé avant) : chaque famille est déclarée par G.register(clé, fn, [[niveau, domaine]…]).
 * Vérificateurs indépendants : scripts/tests/seasonal_verify_lyceeb.js. Script classique : ni module, ni eval, ni lookbehind.
 */
(function () {
  'use strict';
  const G = window.MathsSeasonalGenerators;
  if (!G || typeof G.register !== 'function') return;
  const H = G.helpers;
  const { rnd, pick, shuffle, gcd, nz, roundTo, nearTie, txt, tex, money, par, pm, fracTxt, fracTex, polyTex, mono, smono, lin, exact, mcq,
    LUTINS, RENNES, ENFANTS, INT, INT_REL, NUM, EUR, EXACT, ROUND, PAIR, TRIPLE } = H;

  // ---------------------------------------------------------------------------
  // Outils locaux
  // ---------------------------------------------------------------------------
  const comb = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
  /** c + u t (représentation paramétrique) */
  const paramTex = (c, u) => (u === 0 ? tex(c) : c === 0 ? mono(u, 't') : `${tex(c)} ${smono(u, 't')}`);
  const pt3 = (p) => `(${p.map((x) => tex(x)).join(' ; ')})`;
  /** ax + by + cz (termes nuls omis) */
  const lin3 = (n) => {
    let out = '';
    [['x', n[0]], ['y', n[1]], ['z', n[2]]].forEach((e) => {
      const c = e[1];
      if (!c) return;
      const m = (Math.abs(c) === 1 ? '' : tex(Math.abs(c))) + e[0];
      out += out ? (c < 0 ? ` - ${m}` : ` + ${m}`) : (c < 0 ? `-${m}` : m);
    });
    return out;
  };
  /** nombre complexe x + yi en LaTeX */
  const cxT = (x, y) => {
    if (y === 0) return tex(x);
    const im = (Math.abs(y) === 1 ? '' : tex(Math.abs(y))) + 'i';
    if (x === 0) return (y < 0 ? '-' : '') + im;
    return `${tex(x)} ${y < 0 ? '-' : '+'} ${im}`;
  };
  const evoTxt = (t) => (t > 0 ? `une hausse de $${t}$ %` : `une baisse de $${-t}$ %`);

  // ===========================================================================
  // 1re TRONC COMMUN : NOMBRES (automatismes)
  // ===========================================================================

  // Retrouver une valeur initiale à partir de la valeur finale et du coefficient multiplicateur
  const OBJ_PRIX = ['d’un traîneau miniature', 'd’un coffret de chocolats', 'd’un pull de Noël', 'd’un calendrier de l’Avent',
    'd’un casse-noisette en bois', 'd’une boule à neige', 'd’un jeu de société', 'd’un forfait de ski', 'd’une luge en bois'];
  const LIEUX_FREQ = ['de la patinoire de la place', 'de la piste de luge', 'du marché de Noël', 'du village du Père Noël', 'de la crèche vivante'];
  const T_EVO = [-40, -30, -25, -20, -15, -10, -5, 5, 10, 15, 20, 25, 30, 40, 50];
  function lbValeurInitiale() {
    const kind = pick(['prix', 'prix', 'visiteurs']);
    const double = Math.random() < 0.4;
    const t1 = pick(T_EVO), t2 = double ? pick(T_EVO) : 0;
    const c1 = 100 + t1, c2 = 100 + t2;
    let v0, v1, v1Tex, statement;
    const evo = double ? `${evoTxt(t1)}, puis ${evoTxt(t2)}` : evoTxt(t1);
    if (kind === 'prix') {
      v0 = rnd(8, 250);
      if ((v0 * c1 * c2) % 100 !== 0) return null;
      v1 = v0 * c1 * c2 / 100; // en centimes
      v1Tex = money(v1);
      statement = `Le prix ${pick(OBJ_PRIX)} subit ${evo} : il vaut alors $${v1Tex}$ €. Quel était son prix initial, en euros ?`;
    } else {
      v0 = rnd(12, 90) * 20;
      if ((v0 * c1 * c2) % 10000 !== 0) return null;
      v1 = v0 * c1 * c2 / 10000;
      v1Tex = tex(v1);
      statement = `La fréquentation quotidienne ${pick(LIEUX_FREQ)} connaît ${evo} : elle est alors de $${v1Tex}$ visiteurs par jour. Combien de visiteurs par jour y avait-il au départ ?`;
    }
    const cm = c1 * c2 / 10000;
    const cmTex = double ? `${tex(c1 / 100)} \\times ${tex(c2 / 100)} = ${tex(cm)}` : tex(cm);
    return exact({
      title: 'Avant les fêtes', skill: 'Retrouver une valeur initiale avec un coefficient multiplicateur',
      statement, instr: kind === 'prix' ? EUR : INT, answer: txt(v0),
      hint1: `${t1 > 0 ? 'Augmenter' : 'Baisser'} de $${Math.abs(t1)}$ % revient à multiplier par $${tex(c1 / 100)}$.`,
      hint2: double ? 'Le coefficient multiplicateur global est le produit des coefficients ; on divise la valeur finale par ce coefficient.' : 'Pour retrouver la valeur initiale, on divise la valeur finale par le coefficient multiplicateur.',
      solution: `Le coefficient multiplicateur${double ? ' global' : ''} est $${cmTex}$.\n\nSi $V_0$ est la valeur initiale, $V_0 \\times ${tex(cm)} = ${v1Tex}$, donc $V_0 = \\frac{${v1Tex}}{${tex(cm)}} = ${tex(v0)}$.\n\n`
        + (kind === 'prix' ? `Le prix initial était de $${tex(v0)}$ €.` : `Il y avait $${tex(v0)}$ visiteurs par jour au départ.`),
      params: { kind, v1, t1, t2 }
    });
  }

  // Retrouver un effectif total à partir d'une proportion (ou d'une proportion de proportion)
  const EFF_SIMPLE = [
    (p, k) => `À l'atelier du Père Noël, $${p}$ % des lutins fabriquent des peluches, soit $${k}$ lutins. Combien de lutins travaillent à l'atelier ?`,
    (p, k) => `Cette année, $${p}$ % des lettres reçues par le Père Noël demandent un vélo, soit $${k}$ lettres. Combien de lettres le Père Noël a-t-il reçues ?`,
    (p, k) => `À la station de ski, $${p}$ % des forfaits vendus samedi sont des forfaits enfants, soit $${k}$ forfaits. Combien de forfaits ont été vendus samedi ?`,
    (p, k) => `$${p}$ % des visiteurs du marché de Noël ont goûté le pain d'épices, soit $${k}$ personnes. Combien de visiteurs le marché a-t-il accueillis ?`,
    (p, k) => `Dans l'entrepôt du traîneau, $${p}$ % des paquets sont emballés en papier doré, soit $${k}$ paquets. Combien de paquets y a-t-il dans l'entrepôt ?`
  ];
  const EFF_DOUBLE = [
    ['visiteurs du marché de Noël', 'achètent une boisson chaude', 'choisissent un chocolat chaud', 'visiteurs ont ainsi choisi un chocolat chaud', 'Combien de visiteurs le marché a-t-il accueillis ?'],
    ['élèves du lycée', 'partent au ski pendant les vacances', 'prennent des cours de snowboard', 'élèves prennent ainsi des cours de snowboard', 'Combien le lycée compte-t-il d’élèves ?'],
    ['lutins de l’atelier', 'travaillent au service des jouets', 'peignent des trains en bois', 'lutins peignent ainsi des trains en bois', 'Combien de lutins compte l’atelier ?']
  ];
  function lbEffectifTotal() {
    if (Math.random() < 0.6) {
      const p = pick([5, 8, 12, 15, 16, 24, 25, 30, 35, 40, 45, 60, 64, 75, 80]);
      const N = rnd(4, 80) * 25;
      if ((N * p) % 100) return null;
      const k = N * p / 100;
      return exact({
        title: 'Le recensement de Noël', skill: 'Retrouver un effectif total à partir d’une proportion',
        statement: pick(EFF_SIMPLE)(p, tex(k)), instr: INT, answer: String(N),
        hint1: `Si $N$ désigne l'effectif total, $${p}$ % de $N$ s'écrit $${tex(p / 100)} \\times N$.`,
        hint2: 'Pour trouver $N$, divise l’effectif connu par la proportion.',
        solution: `Si $N$ est l'effectif total, $${tex(p / 100)} \\times N = ${tex(k)}$, donc $N = \\frac{${tex(k)}}{${tex(p / 100)}} = ${tex(N)}$.\n\nL'effectif total est $${tex(N)}$.`,
        params: { ask: 'simple', p, k }
      });
    }
    const p1 = pick([20, 25, 40, 50, 60, 75, 80]), p2 = pick([10, 20, 25, 30, 40, 50, 60, 75]);
    const N = rnd(8, 120) * 50;
    if ((N * p1 * p2) % 10000) return null;
    const k = N * p1 * p2 / 10000;
    const c = pick(EFF_DOUBLE);
    const prop = p1 * p2 / 10000;
    return exact({
      title: 'Le recensement de Noël', skill: 'Utiliser une proportion de proportion',
      statement: `Parmi les ${c[0]}, $${p1}$ % ${c[1]} et, parmi eux, $${p2}$ % ${c[2]}. $${tex(k)}$ ${c[3]}. ${c[4]}`,
      instr: INT, answer: String(N),
      hint1: 'La proportion cherchée dans l’effectif total est le produit des deux proportions.',
      hint2: 'Divise ensuite l’effectif connu par cette proportion.',
      solution: `La proportion concernée est $${tex(p1 / 100)} \\times ${tex(p2 / 100)} = ${tex(prop)}$.\n\nSi $N$ est l'effectif total, $${tex(prop)} \\times N = ${tex(k)}$, donc $N = \\frac{${tex(k)}}{${tex(prop)}} = ${tex(N)}$.\n\nL'effectif total est $${tex(N)}$.`,
      params: { ask: 'double', p1, p2, k }
    });
  }

  // Calcul littéral : isoler une variable dans une formule
  const FORMULES = [
    (a, b, P) => [`À la station, le prix $P$ (en €) de la location d'une paire de skis pendant $n$ jours, assurance comprise, est donné par $P = ${a}n + ${b}$. Une location a coûté $${P}$ €. Combien de jours a-t-elle duré ?`, 'jours'],
    (a, b, P) => [`Le coût $C$ (en €) de fabrication de $n$ peluches par l'atelier des lutins est $C = ${a}n + ${b}$. Ce coût s'élève à $${P}$ €. Combien de peluches ont été fabriquées ?`, 'peluches'],
    (a, b, P) => [`À la patinoire, le prix $P$ (en €) d'un abonnement de $n$ séances, carte comprise, est $P = ${a}n + ${b}$. Un abonnement coûte $${P}$ €. Combien de séances comprend-il ?`, 'séances'],
    (a, b, P) => [`Le nombre $L$ de lettres triées par le bureau de poste du Père Noël après $n$ heures de travail est $L = ${a}n + ${b}$. On compte $${P}$ lettres triées. Depuis combien d'heures le tri a-t-il commencé ?`, 'heures']
  ];
  function lbFormuleIsoler() {
    const form = pick(['affine', 'affine', 'F2C', 'C2F']);
    if (form === 'affine') {
      const a = rnd(3, 25), b = rnd(2, 40), n = rnd(2, 15);
      const P = a * n + b;
      const [statement, unit] = pick(FORMULES)(a, b, tex(P));
      return exact({
        title: 'La formule du lutin', skill: 'Isoler une variable dans une formule',
        statement, instr: INT, answer: String(n),
        hint1: 'Remplace la grandeur connue par sa valeur : tu obtiens une équation d’inconnue $n$.',
        hint2: `Soustrais $${b}$ aux deux membres, puis divise par $${a}$.`,
        solution: `$${a}n + ${b} = ${tex(P)}$, donc $${a}n = ${tex(P)} - ${b} = ${tex(P - b)}$ et $n = \\frac{${tex(P - b)}}{${a}} = ${n}$.\n\nLa réponse est $${n}$ ${unit}.`,
        params: { form, a, b, P }
      });
    }
    const intro = "Aux États-Unis, la température s'exprime en degrés Fahrenheit : $F = 1{,}8C + 32$, où $C$ est la température en degrés Celsius.";
    if (form === 'F2C') {
      const C = pick([-30, -25, -20, -15, -10, -5, 0, 5, 10]);
      const F = Math.round(1.8 * C + 32);
      return exact({
        title: 'Le thermomètre américain', skill: 'Isoler une variable dans une formule',
        statement: `${intro} Le soir de Noël, le thermomètre d'un chalet du Colorado indique $${tex(F)}$ °F. Quelle est la température en degrés Celsius ?`,
        instr: INT_REL, answer: String(C),
        hint1: 'Remplace $F$ par sa valeur : tu obtiens une équation d’inconnue $C$.',
        hint2: 'Soustrais $32$ aux deux membres, puis divise par $1{,}8$.',
        solution: `$${tex(F)} = 1{,}8C + 32$, donc $1{,}8C = ${tex(F)} - 32 = ${tex(F - 32)}$ et $C = \\frac{${tex(F - 32)}}{1{,}8} = ${tex(C)}$.\n\nLa température est de $${tex(C)}$ °C.`,
        params: { form, F }
      });
    }
    const C = rnd(-25, 8);
    const F = (18 * C + 320) / 10;
    return exact({
      title: 'Le thermomètre américain', skill: 'Appliquer une formule',
      statement: `${intro} Au pôle Nord, le thermomètre des lutins indique $${tex(C)}$ °C. Quelle est cette température en degrés Fahrenheit ?`,
      instr: NUM, answer: txt(F),
      hint1: 'Remplace $C$ par sa valeur dans la formule.',
      hint2: 'Effectue d’abord la multiplication, puis l’addition.',
      solution: `$F = 1{,}8 \\times ${par(C)} + 32 = ${tex(1.8 * C)} + 32 = ${tex(F)}$.\n\nLa température est de $${tex(F)}$ °F.`,
      params: { form, C }
    });
  }

  // ===========================================================================
  // 1re TRONC COMMUN : GRANDEURS ET MESURES
  // ===========================================================================

  // Grandeurs composées et conversions
  function lbConversion() {
    const ask = pick(['distance', 'ms2kmh', 'kmh2ms', 'tasses']);
    if (ask === 'distance') {
      const v = rnd(8, 90), m = pick([10, 12, 15, 18, 20, 24, 25, 30, 36, 40, 45, 50, 75, 90]);
      if ((v * m) % 3) return null;
      const d = v * m / 60;
      const who = pick([`Le traîneau du Père Noël vole à la vitesse constante de $${v}$ km/h pendant $${m}$ min.`,
        `Le renne ${pick(RENNES)} galope à la vitesse moyenne de $${v}$ km/h pendant $${m}$ min.`,
        `Une motoneige roule à la vitesse moyenne de $${v}$ km/h pendant $${m}$ min.`]);
      return exact({
        title: 'Le traîneau pressé', skill: 'Utiliser une vitesse moyenne',
        statement: `${who} Quelle distance est parcourue, en km ?`, instr: NUM, answer: txt(d),
        hint1: 'Convertis la durée en heures (une heure compte soixante minutes).',
        hint2: 'La distance est le produit de la vitesse par la durée : $d = v \\times t$.',
        solution: `$${m}$ min $= \\frac{${m}}{60}$ h.\n\n$d = ${v} \\times \\frac{${m}}{60} = ${tex(d)}$.\n\nLa distance parcourue est $${tex(d)}$ km.`,
        params: { ask, v, m }
      });
    }
    if (ask === 'ms2kmh') {
      const v = rnd(4, 50) / 2;
      const r = v * 3.6;
      return exact({
        title: 'La descente en luge', skill: 'Convertir une vitesse',
        statement: `Au bas de la piste, la luge de ${pick(ENFANTS)} atteint la vitesse de $${tex(v)}$ m/s. Quelle est cette vitesse en km/h ?`,
        instr: NUM, answer: txt(r),
        hint1: 'En une heure, il y a $3\\,600$ secondes ; $1$ km $= 1\\,000$ m.',
        hint2: 'Une vitesse en m/s se convertit en km/h en la multipliant par $\\frac{3\\,600}{1\\,000}$.',
        solution: `$${tex(v)}$ m/s $= \\frac{${tex(v)} \\times 3\\,600}{1\\,000}$ km/h $= ${tex(v)} \\times 3{,}6$ km/h.\n\n$${tex(v)} \\times 3{,}6 = ${tex(r)}$.\n\nLa vitesse est de $${tex(r)}$ km/h.`,
        params: { ask, v }
      });
    }
    if (ask === 'kmh2ms') {
      const k = rnd(1, 14), v = 9 * k;
      const r = v / 3.6;
      return exact({
        title: 'Le renne au galop', skill: 'Convertir une vitesse',
        statement: `Lors de la grande course de Noël, le renne ${pick(RENNES)} galope à $${v}$ km/h. Quelle est sa vitesse en m/s ?`,
        instr: NUM, answer: txt(r),
        hint1: '$1$ km $= 1\\,000$ m et $1$ h $= 3\\,600$ s.',
        hint2: 'Une vitesse en km/h se convertit en m/s en la divisant par $3{,}6$.',
        solution: `$${v}$ km/h $= \\frac{${v} \\times 1\\,000}{3\\,600}$ m/s $= \\frac{${v}}{3{,}6}$ m/s.\n\n$\\frac{${v}}{3{,}6} = ${tex(r)}$.\n\nSa vitesse est de $${tex(r)}$ m/s.`,
        params: { ask, v }
      });
    }
    const V = rnd(3, 40), c = pick([15, 18, 20, 22, 25, 30, 33, 40]);
    const tot = V * 100, q = Math.floor(tot / c), r = tot % c;
    return exact({
      title: 'La marmite de chocolat chaud', skill: 'Convertir des volumes',
      statement: `Pour la fête de l'école, une marmite contient $${V}$ L de chocolat chaud. On le sert dans des tasses de $${c}$ cL. Combien de tasses pleines peut-on servir ?`,
      instr: INT, answer: String(q),
      hint1: 'Convertis le volume de la marmite en centilitres (un litre contient cent centilitres).',
      hint2: 'Divise le volume total (en cL) par le volume d’une tasse et garde la partie entière.',
      solution: `$${V}$ L $= ${tex(tot)}$ cL.\n\n` + (r ? `$${tex(tot)} = ${c} \\times ${q} + ${r}$ avec $${r} < ${c}$.` : `$${tex(tot)} \\div ${c} = ${q}$.`)
        + `\n\nOn peut servir $${q}$ tasses pleines.`,
      params: { ask, V, c }
    });
  }

  // Volumes et aires de solides usuels
  function lbVolumeSolide() {
    const ask = pick(['cone', 'sphere_aire', 'boule_vol', 'cylindre_L']);
    if (ask === 'cone') {
      const r = rnd(2, 6), h = rnd(6, 16);
      const v = Math.PI * r * r * h / 3;
      if (nearTie(v, 0)) return null;
      const ans = Math.round(v);
      return exact({
        title: 'Le cornet de marrons chauds', skill: "Calculer le volume d'un cône",
        statement: `Au marché de Noël, les marrons chauds sont servis dans des cornets en forme de cône de révolution de rayon $${r}$ cm et de hauteur $${h}$ cm. Quel est le volume d'un cornet, en cm³, arrondi au cm³ ?`,
        instr: ROUND, answer: String(ans),
        hint1: 'Le volume d’un cône est $V = \\frac{1}{3} \\times \\pi r^{2} \\times h$.',
        hint2: `Ici $r = ${r}$ cm et $h = ${h}$ cm.`,
        solution: `$V = \\frac{1}{3} \\times \\pi \\times ${r}^{2} \\times ${h} = ${fracTex(r * r * h, 3)}\\pi \\approx ${tex(ans)}$.\n\nLe volume d'un cornet est d'environ $${tex(ans)}$ cm³.`,
        params: { ask, r, h }
      });
    }
    if (ask === 'sphere_aire') {
      const D = rnd(6, 24);
      const v = Math.PI * D * D;
      if (nearTie(v, 0)) return null;
      const ans = Math.round(v);
      return exact({
        title: 'La boule à paillettes', skill: "Calculer l'aire d'une sphère",
        statement: `${pick(LUTINS)} veut recouvrir de paillettes une boule de Noël sphérique de diamètre $${D}$ cm. Quelle est l'aire de la surface à recouvrir, en cm², arrondie au cm² ?`,
        instr: ROUND, answer: String(ans),
        hint1: 'L’aire d’une sphère de rayon $r$ est $4\\pi r^{2}$.',
        hint2: 'Attention : l’énoncé donne le diamètre, pas le rayon.',
        solution: `Le rayon est $r = ${tex(D / 2)}$ cm.\n\n$\\mathcal{A} = 4 \\times \\pi \\times ${tex(D / 2)}^{2} = ${tex(D * D)}\\pi \\approx ${tex(ans)}$.\n\nL'aire à recouvrir est d'environ $${tex(ans)}$ cm².`,
        params: { ask, D }
      });
    }
    if (ask === 'boule_vol') {
      const r = rnd(6, 30);
      const v = 4 / 3 * Math.PI * r * r * r;
      const L = v / 1000;
      if (nearTie(L, 1)) return null;
      const ans = roundTo(L, 1);
      return exact({
        title: 'La boule de neige géante', skill: "Calculer le volume d'une boule",
        statement: `Pour le bonhomme de neige du village, les enfants roulent une boule de neige de rayon $${r}$ cm. Quel est son volume, en litres, arrondi au dixième ? On rappelle que $1$ L $= 1$ dm³ $= 1\\,000$ cm³.`,
        instr: ROUND, answer: txt(ans, 1),
        hint1: 'Le volume d’une boule de rayon $r$ est $\\frac{4}{3}\\pi r^{3}$.',
        hint2: 'Calcule le volume en cm³, puis divise par $1\\,000$ pour l’obtenir en litres.',
        solution: `$V = \\frac{4}{3} \\times \\pi \\times ${r}^{3} = ${fracTex(4 * r * r * r, 3)}\\pi \\approx ${tex(v, 0)}$ cm³.\n\nEn litres : $V \\approx ${tex(ans, 1)}$ L.\n\nLe volume de la boule est d'environ $${tex(ans, 1)}$ L.`,
        params: { ask, r }
      });
    }
    const r = rnd(10, 25), h = rnd(15, 40);
    const v = Math.PI * r * r * h;
    const L = v / 1000;
    if (nearTie(L, 1)) return null;
    const ans = roundTo(L, 1);
    return exact({
      title: 'La marmite du réveillon', skill: "Calculer le volume d'un cylindre",
      statement: `Pour le réveillon, les lutins préparent la soupe dans une marmite cylindrique de rayon intérieur $${r}$ cm et de hauteur $${h}$ cm. Quelle est sa contenance, en litres, arrondie au dixième ? On rappelle que $1$ L $= 1\\,000$ cm³.`,
      instr: ROUND, answer: txt(ans, 1),
      hint1: 'Le volume d’un cylindre est $V = \\pi r^{2} \\times h$.',
      hint2: 'Calcule le volume en cm³, puis convertis-le en litres.',
      solution: `$V = \\pi \\times ${r}^{2} \\times ${h} = ${tex(r * r * h)}\\pi \\approx ${tex(v, 0)}$ cm³.\n\nEn litres : $V \\approx ${tex(ans, 1)}$ L.\n\nLa contenance de la marmite est d'environ $${tex(ans, 1)}$ L.`,
      params: { ask, r, h }
    });
  }

  // ===========================================================================
  // 1re TRONC COMMUN : FONCTIONS (croissances, modèles)
  // ===========================================================================

  // Taux d'évolution moyen (ou global)
  const SERIES_EVO = [
    ['le nombre de visiteurs du marché de Noël', 'visiteurs'],
    ['le nombre de forfaits de ski vendus pendant les vacances de Noël', 'forfaits'],
    ['le nombre de sapins vendus par la pépinière', 'sapins'],
    ['le nombre de lettres reçues par le Père Noël', 'lettres'],
    ['le nombre de patineurs accueillis par la patinoire en décembre', 'patineurs']
  ];
  function lbTauxMoyen() {
    const ask = pick(['moyen', 'moyen', 'moyen', 'global']);
    const n = rnd(2, 8);
    const v0 = rnd(20, 400) * 10;
    const v1 = Math.round(v0 * rnd(50, 240) / 1000) * 10;
    if (v1 === v0 || v1 <= 0) return null;
    const ratio = v1 / v0;
    const t = ask === 'moyen' ? (Math.pow(ratio, 1 / n) - 1) * 100 : (ratio - 1) * 100;
    if (nearTie(t, 1)) return null;
    const ans = roundTo(t, 1);
    if (ans === 0) return null;
    const y0 = rnd(2010, 2016), y1 = y0 + n;
    const s = pick(SERIES_EVO);
    const fr = `\\frac{${tex(v1)}}{${tex(v0)}}`;
    const c = Math.pow(ratio, 1 / n);
    return exact({
      title: ask === 'moyen' ? 'Le taux moyen des fêtes' : 'L’évolution des fêtes', skill: ask === 'moyen' ? "Calculer un taux d'évolution moyen" : "Calculer un taux d'évolution global",
      statement: `Entre ${y0} et ${y1}, ${s[0]} est passé de $${tex(v0)}$ à $${tex(v1)}$. `
        + (ask === 'moyen' ? `Quel est le taux d'évolution annuel moyen sur cette période ?` : `Quel est le taux d'évolution global sur cette période ?`)
        + ' Donner ce taux en %, arrondi à $0{,}1$ % (négatif pour une baisse).',
      instr: ROUND, answer: txt(ans, 1),
      hint1: `Le coefficient multiplicateur global est le quotient de la valeur finale par la valeur initiale.`,
      hint2: ask === 'moyen' ? `Le coefficient multiplicateur moyen $c$ vérifie $c^{${n}} = CM_{\\text{global}}$ : ${n === 2 ? "c'est une racine carrée" : n === 3 ? "c'est une racine cubique" : `c'est une racine $${n}$-ième`}.` : 'Le taux d’évolution vaut $(CM - 1) \\times 100$ en pourcentage.',
      solution: ask === 'moyen'
        ? `Le coefficient multiplicateur global est $${fr}$.\n\nLe coefficient multiplicateur moyen vérifie $c^{${n}} = ${fr}$, donc $c = \\left(${fr}\\right)^{\\frac{1}{${n}}} \\approx ${tex(c, 4)}$.\n\nLe taux annuel moyen est $(c - 1) \\times 100 \\approx ${tex(ans, 1)}$ %.`
        : `Le coefficient multiplicateur global est $${fr} \\approx ${tex(ratio, 4)}$.\n\nLe taux d'évolution global est $(CM - 1) \\times 100 \\approx ${tex(ans, 1)}$ %.`,
      params: { ask, v0, v1, n }
    });
  }

  // Second degré sous forme factorisée
  function factTex(a, x1, x2) {
    const coef = a === -1 ? '-' : tex(a);
    const f1 = x1 === 0 ? 'x' : `(x ${pm(-x1)})`;
    return `${coef}${f1}(x - ${x2})`;
  }
  function lbFormeFactorisee() {
    const a = -pick([5, 10, 20, 25, 50]) / 100;
    const x1 = rnd(-4, 0), x2 = rnd(3, 14);
    const xm = (x1 + x2) / 2;
    if (xm < 1) return null; // sommet dans l'intervalle [0 ; x2] : le maximum est bien f(xm)
    const top = a * (xm - x1) * (xm - x2);
    if (top > 15 || top < 1) return null;
    const ask = pick(['axe', 'max', 'image']);
    const who = pick(LUTINS);
    const f = factTex(a, x1, x2);
    const intro = `Le lutin ${who} lance une boule de neige. Sa hauteur (en m) en fonction de la distance horizontale $x$ (en m) parcourue depuis le lanceur est modélisée par $f(x) = ${f}$, pour $x$ dans l'intervalle $[0 ; ${x2}]$.`;
    if (ask === 'image') {
      const x0 = rnd(1, x2 - 1);
      const v = a * (x0 - x1) * (x0 - x2);
      return exact({
        title: 'La boule de neige', skill: 'Calculer une image avec la forme factorisée',
        statement: `${intro} À quelle hauteur se trouve la boule lorsqu'elle a parcouru $${x0}$ m horizontalement ?`,
        instr: NUM, answer: txt(v),
        hint1: `Remplace $x$ par $${x0}$ dans chaque facteur.`,
        hint2: 'Calcule chaque parenthèse, puis effectue le produit.',
        solution: `$f(${x0}) = ${tex(a)} \\times ${par(x0 - x1)} \\times ${par(x0 - x2)} = ${tex(v)}$.\n\nLa boule est à $${tex(v)}$ m de hauteur.`,
        params: { ask, a, x1, x2, x0 }
      });
    }
    return exact({
      title: 'La boule de neige', skill: ask === 'axe' ? 'Déterminer l’axe de symétrie d’une parabole' : 'Déterminer l’extremum d’une fonction du second degré',
      statement: `${intro} ` + (ask === 'axe' ? 'Quelle est l’abscisse du sommet de la parabole ?' : 'Quelle est la hauteur maximale atteinte par la boule, en m ?'),
      instr: NUM, answer: txt(ask === 'axe' ? xm : top),
      hint1: `La fonction $f$ s'annule en $${x1}$ et en $${x2}$.`,
      hint2: ask === 'axe' ? 'L’axe de symétrie de la parabole passe par le milieu des deux racines.' : 'Le maximum est atteint sur l’axe de symétrie, au milieu des deux racines.',
      solution: `Les racines de $f$ sont $${x1}$ et $${x2}$ ; l'axe de symétrie de la parabole est la droite d'équation $x = \\frac{${x1} + ${x2}}{2}$, soit $x = ${tex(xm)}$.`
        + (ask === 'axe' ? `\n\nL'abscisse du sommet est $${tex(xm)}$.`
          : `\n\nComme $${tex(a)} < 0$, le maximum est $f(${tex(xm)}) = ${tex(a)} \\times ${par(xm - x1)} \\times ${par(xm - x2)} = ${tex(top)}$.\n\nLa hauteur maximale est $${tex(top)}$ m.`),
      params: { ask, a, x1, x2 }
    });
  }

  // Modèle affine : frais fixes et prix unitaire
  const AFFINES = [
    ['la location d’une luge pendant $x$ heures', ['heure', 'heures'], 'Une location de'],
    ['l’inscription à un stage de ski de $x$ séances', ['séance', 'séances'], 'Un stage de'],
    ['l’envoi de $x$ colis de Noël, frais de dossier compris', ['colis', 'colis'], 'L’envoi de'],
    ['la location d’un chalet pendant $x$ nuits, ménage compris', ['nuit', 'nuits'], 'Une location de']
  ];
  const unit = (c, k) => c[1][k > 1 ? 1 : 0];
  function lbAffineModele() {
    const a = rnd(4, 40) / 2, b = rnd(3, 45);
    const n1 = rnd(1, 5), n2 = n1 + rnd(1, 6);
    const y1 = b + a * n1, y2 = b + a * n2;
    const ask = pick(['a', 'b', 'f']);
    const c = pick(AFFINES);
    const n3 = rnd(n2 + 1, n2 + 8);
    const y3 = b + a * n3;
    const m1 = money(Math.round(y1 * 100)), m2 = money(Math.round(y2 * 100));
    const q = ask === 'a' ? `Quel est le prix de chaque unité supplémentaire, c'est-à-dire le coefficient $a$, en euros ?`
      : ask === 'b' ? `Quel est le montant des frais fixes, c'est-à-dire $b$, en euros ?`
        : `Combien coûtera ${c[2].toLowerCase()} $${n3}$ ${unit(c, n3)}, en euros ?`;
    const solA = `$a = \\frac{f(${n2}) - f(${n1})}{${n2} - ${n1}} = \\frac{${m2} - ${m1}}{${n2 - n1}} = ${tex(a)}$.`;
    const solB = `$b = f(${n1}) - ${tex(a)} \\times ${n1} = ${m1} - ${tex(a * n1)} = ${tex(b)}$.`;
    let solution = solA;
    if (ask === 'a') solution += `\n\nLe coefficient $a$ vaut $${tex(a)}$ €.`;
    else if (ask === 'b') solution += `\n\n${solB}\n\nLes frais fixes s'élèvent à $${tex(b)}$ €.`;
    else solution += `\n\n${solB}\n\n$f(${n3}) = ${tex(a)} \\times ${n3} + ${tex(b)} = ${tex(y3)}$.\n\nCela coûtera $${tex(y3)}$ €.`;
    return exact({
      title: 'Le tarif de la station', skill: ask === 'f' ? 'Utiliser un modèle affine' : 'Déterminer une fonction affine à partir de deux valeurs',
      statement: `On modélise par une fonction affine $f(x) = ax + b$ le prix (en €) de ${c[0]}. ${c[2]} $${n1}$ ${unit(c, n1)} coûte $${m1}$ € et ${c[2].toLowerCase()} $${n2}$ ${unit(c, n2)} coûte $${m2}$ €. ${q}`,
      instr: EUR, answer: txt(ask === 'a' ? a : ask === 'b' ? b : y3, 2),
      hint1: 'Pour une fonction affine, le taux de variation entre deux valeurs est constant et vaut $a$.',
      hint2: ask === 'a' ? '$a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}$.' : 'Calcule d’abord $a$, puis $b = f(x_1) - a x_1$.',
      solution, params: { ask, n1, y1, n2, y2, n3 }
    });
  }

  // Comparaison d'une croissance linéaire et d'une croissance exponentielle
  function lbSeuilComparaison() {
    const u0 = rnd(50, 500), r = rnd(10, 80);
    const v0 = rnd(5, 80);
    const t = pick([5, 8, 10, 12, 15, 20, 25, 30, 40, 50]);
    const q = 1 + t / 100;
    const U = (k) => u0 + r * k, V = (k) => v0 * Math.pow(q, k);
    let n = 0;
    while (n <= 60 && !(V(n) > U(n))) { if (Math.abs(V(n) - U(n)) < 0.1) return null; n++; }
    if (n < 3 || n > 40 || Math.abs(V(n) - U(n)) < 0.1) return null;
    const story = pick([
      [`Deux lutins lancent chacun une chaîne de vidéos de recettes de Noël. Le jour $0$, la chaîne A compte $${u0}$ abonnés et en gagne $${r}$ par jour ; la chaîne B compte $${v0}$ abonnés et leur nombre augmente de $${t}$ % par jour.`, 'la chaîne B a-t-elle plus d’abonnés que la chaîne A'],
      [`Deux chalets du marché vendent des crêpes. Le jour $0$, le chalet A vend $${u0}$ crêpes et ses ventes augmentent de $${r}$ crêpes par jour ; le chalet B vend $${v0}$ crêpes et ses ventes augmentent de $${t}$ % par jour.`, 'le chalet B vend-il plus de crêpes que le chalet A'],
      [`Au village, la décoration A compte $${u0}$ ampoules le jour $0$ et on en ajoute $${r}$ chaque jour ; la décoration B compte $${v0}$ ampoules et leur nombre augmente de $${t}$ % chaque jour.`, 'la décoration B compte-t-elle plus d’ampoules que la décoration A']
    ]);
    return exact({
      title: 'Linéaire contre exponentiel', skill: 'Comparer une croissance linéaire et une croissance exponentielle',
      statement: `${story[0]} On note $u_n$ et $v_n$ les quantités correspondantes le jour $n$. À partir de quel jour $n$ ${story[1]} ?`,
      instr: INT, answer: String(n),
      hint1: '$(u_n)$ est arithmétique (on ajoute la même quantité chaque jour) et $(v_n)$ est géométrique (on multiplie par le même coefficient).',
      hint2: `Exprime $u_n$ et $v_n$ en fonction de $n$, puis compare-les à la calculatrice ou au tableur pour $n = 1, 2, 3, \\dots$`,
      solution: `$u_n = ${u0} + ${r}n$ et $v_n = ${v0} \\times ${tex(q)}^{n}$.\n\n$u_{${n - 1}} = ${tex(U(n - 1))}$ et $v_{${n - 1}} \\approx ${tex(V(n - 1), 1)}$ : on a encore $v_{${n - 1}} \\leqslant u_{${n - 1}}$.\n\n$u_{${n}} = ${tex(U(n))}$ et $v_{${n}} \\approx ${tex(V(n), 1)}$ : on a $v_{${n}} > u_{${n}}$.\n\nC'est à partir du jour $n = ${n}$.`,
      params: { u0, r, v0, t }
    });
  }

  // ===========================================================================
  // 1re TRONC COMMUN : PROBABILITÉS ET STATISTIQUES
  // ===========================================================================

  // Répétition de deux ou trois épreuves identiques et indépendantes
  const REPET = [
    {
      intro: (p, n) => `Pendant les vacances, la probabilité qu'il neige un jour donné sur la station est $${p}$, indépendamment des autres jours. On s'intéresse à $${n}$ jours consécutifs.`,
      ex: (k) => (k === 0 ? 'il ne neige aucun jour' : `il neige exactement $${k}$ jour${k > 1 ? 's' : ''}`), least: 'il neige au moins un jour'
    },
    {
      intro: (p, n, who) => `Au stand du marché de Noël, ${who} lance un anneau sur une bouteille ; à chaque lancer, la probabilité de réussir est $${p}$, indépendamment des autres lancers. ${who} effectue $${n}$ lancers.`,
      ex: (k) => (k === 0 ? 'aucun lancer ne soit réussi' : `exactement $${k}$ lancer${k > 1 ? 's soient réussis' : ' soit réussi'}`), least: 'au moins un lancer soit réussi'
    },
    {
      intro: (p, n) => `Chaque papillote de la boîte contient un chocolat praliné avec la probabilité $${p}$, indépendamment des autres. On ouvre $${n}$ papillotes.`,
      ex: (k) => (k === 0 ? 'aucune papillote ne contienne de praliné' : `exactement $${k}$ papillote${k > 1 ? 's contiennent' : ' contienne'} un praliné`), least: 'au moins une papillote contienne un praliné'
    }
  ];
  function lbRepetition() {
    const n = pick([2, 3, 3]);
    const p10 = rnd(1, 9), q10 = 10 - p10;
    const ask = pick(n === 2 ? ['k0', 'k1', 'k2', 'least'] : ['k0', 'k1', 'k2', 'k3', 'least', 'least']);
    const ctx = pick(REPET);
    const p = p10 / 10, q = q10 / 10;
    const den = Math.pow(10, n);
    let ans, solution;
    if (ask === 'least') {
      const qn = Math.pow(q10, n) / den;
      ans = (den - Math.pow(q10, n)) / den;
      solution = `L'événement contraire est « aucun succès » : un seul chemin de l'arbre, de probabilité $${Array(n).fill(tex(q)).join(' \\times ')} = ${tex(qn)}$.\n\n$P = 1 - ${tex(qn)} = ${tex(ans)}$.\n\nLa probabilité cherchée est $${tex(ans)}$.`;
    } else {
      const k = +ask.slice(1);
      const C = comb(n, k);
      const pathNum = Math.pow(p10, k) * Math.pow(q10, n - k);
      const path = pathNum / den;
      ans = C * pathNum / den;
      const factors = Array(k).fill(tex(p)).concat(Array(n - k).fill(tex(q))).join(' \\times ');
      solution = `Chaque chemin de l'arbre comportant $${k}$ succès et $${n - k}$ échec${n - k > 1 ? 's' : ''} a pour probabilité $${factors} = ${tex(path)}$.\n\n`
        + (C > 1 ? `Il y a $${C}$ tels chemins, donc $P = ${C} \\times ${tex(path)} = ${tex(ans)}$.` : `Il n'y a qu'un tel chemin.`)
        + `\n\nLa probabilité cherchée est $${tex(ans)}$.`;
    }
    const who = pick(ENFANTS);
    const ev = ask === 'least' ? ctx.least : ctx.ex(+ask.slice(1));
    const quest = `Quelle est la probabilité qu'${ev} ?`; // chaque événement commence par une voyelle
    return exact({
      title: 'Épreuves répétées sous la neige', skill: 'Calculer une probabilité lors de la répétition d’épreuves indépendantes',
      statement: `${ctx.intro(tex(p), n, who)} ${quest}`, instr: NUM, answer: txt(ans),
      hint1: `Construis un arbre pondéré à $${n}$ niveaux : à chaque niveau, succès ou échec.`,
      hint2: ask === 'least' ? 'Passe par l’événement contraire : « aucun succès ».' : 'Compte les chemins qui réalisent l’événement ; la probabilité d’un chemin est le produit des probabilités le long de ce chemin.',
      solution, params: { ask, n, p10 }
    });
  }

  // Événements indépendants
  const INDEP = [
    ['On choisit au hasard un visiteur du marché de Noël.', 'il achète un chocolat chaud', 'il est venu en tramway'],
    ['On tire au hasard un cadeau sous le grand sapin.', 'il est emballé en papier doré', 'il porte un ruban rouge'],
    ['On choisit au hasard un jour des vacances de Noël.', 'il neige sur la station', 'le lutin Gaspard est de repos'],
    ['On choisit au hasard un skieur sur les pistes.', 'il porte un bonnet de Noël', 'il skie depuis plus de cinq ans']
  ];
  function lbIndependance() {
    const pa = rnd(2, 18) * 5, pb = rnd(2, 18) * 5;
    const ask = pick(['inter', 'union', 'trouver']);
    const c = pick(INDEP);
    const PA = tex(pa / 100), PB = tex(pb / 100);
    const inter = pa * pb / 10000;
    const intro = `${c[0]} On note $A$ l'événement « ${c[1]} » et $B$ l'événement « ${c[2]} ». On admet que $A$ et $B$ sont indépendants.`;
    if (ask === 'trouver') {
      const pab = pa * pb;
      return exact({
        title: 'Des événements indépendants', skill: 'Utiliser l’indépendance de deux événements',
        statement: `${intro} On sait que $P(A) = ${PA}$ et $P(A \\cap B) = ${tex(inter)}$. Calculer $P(B)$.`,
        instr: NUM, answer: txt(pb / 100),
        hint1: 'Deux événements $A$ et $B$ sont indépendants lorsque $P(A \\cap B) = P(A) \\times P(B)$.',
        hint2: 'Isole $P(B)$ dans cette égalité.',
        solution: `$A$ et $B$ sont indépendants, donc $P(A \\cap B) = P(A) \\times P(B)$.\n\n$P(B) = \\frac{P(A \\cap B)}{P(A)} = \\frac{${tex(inter)}}{${PA}} = ${PB}$.\n\nDonc $P(B) = ${PB}$.`,
        params: { ask, pa, pab }
      });
    }
    const uni = (100 * pa + 100 * pb - pa * pb) / 10000;
    return exact({
      title: 'Des événements indépendants', skill: ask === 'inter' ? 'Calculer la probabilité d’une intersection d’événements indépendants' : 'Calculer la probabilité d’une réunion',
      statement: `${intro} On sait que $P(A) = ${PA}$ et $P(B) = ${PB}$. Calculer $P(A ${ask === 'inter' ? '\\cap' : '\\cup'} B)$.`,
      instr: NUM, answer: txt(ask === 'inter' ? inter : uni),
      hint1: 'Deux événements $A$ et $B$ sont indépendants lorsque $P(A \\cap B) = P(A) \\times P(B)$.',
      hint2: ask === 'inter' ? 'Multiplie les deux probabilités.' : '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.',
      solution: `$P(A \\cap B) = ${PA} \\times ${PB} = ${tex(inter)}$.`
        + (ask === 'inter' ? `\n\nDonc $P(A \\cap B) = ${tex(inter)}$.` : `\n\n$P(A \\cup B) = ${PA} + ${PB} - ${tex(inter)} = ${tex(uni)}$.\n\nDonc $P(A \\cup B) = ${tex(uni)}$.`),
      params: { ask, pa, pb }
    });
  }

  // Droite d'ajustement passant par le point moyen
  const AJUST = [
    ['Un chocolatier relève ses ventes hebdomadaires de chocolats $y$ (en kg) en fonction du rang $x$ de la semaine avant Noël.', 'kg'],
    ['Une station de ski relève le nombre $y$ de forfaits vendus (en centaines) en fonction du rang $x$ du jour des vacances.', 'centaines de forfaits'],
    ['Une pépinière relève le nombre $y$ de sapins vendus en fonction du rang $x$ du jour de décembre.', 'sapins']
  ];
  function lbAjustementB() {
    const xg2 = rnd(5, 21), yg10 = rnd(300, 9000), a10 = rnd(11, 150);
    const xg = xg2 / 2, yg = yg10 / 10, a = a10 / 10;
    const b = (2 * yg10 - a10 * xg2) / 20;
    const ask = pick(['b', 'b', 'prev']);
    const c = pick(AJUST);
    const x0 = Math.ceil(xg) + rnd(2, 8);
    const y0 = a * x0 + b;
    return exact({
      title: 'La droite des fêtes', skill: ask === 'b' ? "Déterminer une droite d'ajustement passant par le point moyen" : "Faire une prévision avec une droite d'ajustement",
      statement: `${c[0]} Le point moyen du nuage est $G(${tex(xg)} ; ${tex(yg)})$. On ajuste le nuage par la droite d'équation $y = ${tex(a)}x + b$ passant par $G$. `
        + (ask === 'b' ? 'Déterminer $b$.' : `Quelle valeur de $y$ ce modèle prévoit-il pour $x = ${x0}$ ?`),
      instr: NUM, answer: txt(ask === 'b' ? b : y0),
      hint1: 'Le point moyen $G$ appartient à la droite : ses coordonnées vérifient l’équation.',
      hint2: ask === 'b' ? 'Remplace $x$ et $y$ par les coordonnées de $G$, puis isole $b$.' : 'Détermine d’abord $b$, puis remplace $x$ par la valeur demandée.',
      solution: `$G$ appartient à la droite : $${tex(yg)} = ${tex(a)} \\times ${tex(xg)} + b$, donc $b = ${tex(yg)} - ${tex(a * xg)} = ${tex(b)}$.`
        + (ask === 'b' ? `\n\nDonc $b = ${tex(b)}$.` : `\n\nLa droite a pour équation $y = ${polyTex([a, b])}$, donc pour $x = ${x0}$ : $y = ${tex(a)} \\times ${x0} ${pm(b)} = ${tex(y0)}$.\n\nLe modèle prévoit $y = ${tex(y0)}$.`),
      params: { ask, xg, yg, a, x0 }
    });
  }

  // ===========================================================================
  // TERMINALE : SUITES ET RÉCURRENCE
  // ===========================================================================

  // Suite arithmético-géométrique : limite, suite auxiliaire, terme
  const AG = [
    (k, b) => [`Sur une piste de ski, on note $u_n$ l'épaisseur de neige (en cm) le matin du jour $n$. Chaque jour, le soleil fait fondre $${k}$ % de la neige présente, puis il tombe $${b}$ cm de neige fraîche pendant la nuit.`, 'cm'],
    (k, b) => [`On note $u_n$ la masse de foin (en kg) dans l'enclos des rennes le matin du jour $n$. Chaque jour, les rennes mangent $${k}$ % du foin présent, puis les lutins en rajoutent $${b}$ kg.`, 'kg'],
    (k, b) => [`On note $u_n$ le nombre de lettres en attente au bureau de poste du Père Noël le matin du jour $n$. Chaque jour, les lutins traitent $${k}$ % des lettres en attente, puis $${b}$ nouvelles lettres arrivent.`, 'lettres']
  ];
  function lbPointFixe() {
    const a100 = pick([20, 25, 40, 50, 60, 75, 80, 90]);
    const b = rnd(5, 80), u0 = rnd(0, 200);
    const ask = pick(['limite', 'limite', 'v0', 'terme']);
    const a = a100 / 100;
    const [intro] = pick(AG)(100 - a100, b);
    const lN = 100 * b, lD = 100 - a100;
    const l = lN / lD;
    const lTex = fracTex(lN, lD);
    const rec = `$u_0 = ${u0}$ et, pour tout entier naturel $n$, $u_{n+1} = ${tex(a)}u_n + ${b}$`;
    const solL = `Le réel $\\ell$ tel que $\\ell = ${tex(a)}\\ell + ${b}$ vérifie $${tex(1 - a)}\\ell = ${b}$, soit $\\ell = \\frac{${b}}{${tex(1 - a)}} = ${lTex}$.`;
    if (ask === 'terme') {
      const n = rnd(4, 15);
      const v = l + (u0 - l) * Math.pow(a, n);
      if (nearTie(v, 1)) return null;
      const ans = roundTo(v, 1);
      return exact({
        title: 'La suite des flocons', skill: 'Étudier une suite arithmético-géométrique',
        statement: `${intro} Ainsi ${rec}. On pose $v_n = u_n - \\ell$, où $\\ell$ est le réel tel que $\\ell = ${tex(a)}\\ell + ${b}$ ; la suite $(v_n)$ est géométrique. Calculer $u_{${n}}$, arrondi au dixième.`,
        instr: ROUND, answer: txt(ans, 1),
        hint1: 'Détermine $\\ell$, puis $v_0 = u_0 - \\ell$ ; la raison de $(v_n)$ est le coefficient de $u_n$.',
        hint2: 'Exprime $v_n$ en fonction de $n$, puis $u_n = v_n + \\ell$.',
        solution: `${solL}\n\n$(v_n)$ est géométrique de raison $${tex(a)}$ et de premier terme $v_0 = ${u0} - ${lTex}$, donc $u_n = ${lTex} + \\left(${u0} - ${lTex}\\right) \\times ${tex(a)}^{n}$.\n\n$u_{${n}} \\approx ${tex(ans, 1)}$.`,
        params: { ask, a100, b, u0, n }
      });
    }
    if (ask === 'v0') {
      const vN = u0 * lD - lN;
      if (vN === 0) return null;
      return exact({
        title: 'La suite des flocons', skill: 'Introduire une suite auxiliaire géométrique',
        statement: `${intro} Ainsi ${rec}. On pose $v_n = u_n - \\ell$, où $\\ell$ est le réel tel que $\\ell = ${tex(a)}\\ell + ${b}$ ; la suite $(v_n)$ est alors géométrique. Calculer $v_0$.`,
        instr: EXACT, answer: fracTxt(vN, lD),
        hint1: 'Commence par résoudre l’équation $\\ell = a\\ell + b$ d’inconnue $\\ell$.',
        hint2: '$v_0 = u_0 - \\ell$.',
        solution: `${solL}\n\n$v_0 = u_0 - \\ell = ${u0} - ${lTex} = ${fracTex(vN, lD)}$.\n\nDonc $v_0 = ${fracTex(vN, lD)}$.`,
        params: { ask, a100, b, u0 }
      });
    }
    return exact({
      title: 'La suite des flocons', skill: "Déterminer la limite d'une suite arithmético-géométrique",
      statement: `${intro} Ainsi ${rec}. On admet que la suite $(v_n)$ définie par $v_n = u_n - \\ell$, où $\\ell$ est le réel tel que $\\ell = ${tex(a)}\\ell + ${b}$, est géométrique. Déterminer la limite de la suite $(u_n)$.`,
      instr: EXACT, answer: fracTxt(lN, lD),
      hint1: 'Détermine d’abord la raison de la suite géométrique $(v_n)$ : c’est le coefficient de $u_n$.',
      hint2: 'Si $-1 < q < 1$, alors $q^{n}$ tend vers $0$ quand $n$ tend vers $+\\infty$.',
      solution: `${solL}\n\n$(v_n)$ est géométrique de raison $${tex(a)}$, avec $0 < ${tex(a)} < 1$, donc $v_n$ tend vers $0$ et $u_n = v_n + \\ell$ tend vers $\\ell$.\n\nLa limite de $(u_n)$ est $${lTex}$.`,
      params: { ask, a100, b, u0 }
    });
  }

  // Somme de termes consécutifs d'une suite géométrique
  function lbSommeGeom() {
    const q = pick([2, 2, 3, 3, 4, 5]), u0 = rnd(1, 9);
    const n = q === 2 ? rnd(5, 16) : q === 3 ? rnd(4, 10) : rnd(3, 7);
    let S = 0;
    for (let i = 0, t = u0; i <= n; i++, t *= q) S += t;
    if (S > 2000000) return null;
    const story = pick([
      `Le jour $0$, $${u0}$ lutin${u0 > 1 ? 's' : ''} appren${u0 > 1 ? 'nent' : 'd'} la chanson du réveillon ; chaque jour suivant, le nombre de lutins qui l'apprennent est multiplié par $${q}$ par rapport à la veille.`,
      `Le jour $0$, $${u0}$ carte${u0 > 1 ? 's' : ''} de vœux ${u0 > 1 ? 'sont envoyées' : 'est envoyée'} ; chaque jour suivant, on envoie $${q}$ fois plus de cartes que la veille.`,
      `Le jour $0$, la fabrique produit $${u0}$ boule${u0 > 1 ? 's' : ''} de Noël ; chaque jour suivant, la production est multipliée par $${q}$.`
    ]);
    const qn = Math.pow(q, n + 1);
    const frac = q === 2 ? `(2^{${n + 1}} - 1)` : `\\frac{${q}^{${n + 1}} - 1}{${q - 1}}`;
    const lead = u0 === 1 ? '' : `${u0} \\times `;
    return exact({
      title: 'La somme qui double', skill: "Calculer une somme de termes d'une suite géométrique",
      statement: `${story} On note $u_k$ ce nombre le jour $k$. Calculer le total $S = u_0 + u_1 + \\dots + u_{${n}}$.`,
      instr: INT, answer: String(S),
      hint1: `$(u_k)$ est géométrique de premier terme $u_0 = ${u0}$ et de raison $${q}$.`,
      hint2: 'Pour $q \\neq 1$, $1 + q + q^{2} + \\dots + q^{n} = \\frac{q^{n+1} - 1}{q - 1}$.',
      solution: `$S = ${u0 === 1 ? '' : `${u0}(`}1 + ${q} + ${q}^{2} + \\dots + ${q}^{${n}}${u0 === 1 ? '' : ')'} = ${lead}${frac} = ${lead}${q === 2 ? `(${tex(qn)} - 1)` : `\\frac{${tex(qn - 1)}}{${q - 1}}`} = ${tex(S)}$.\n\nLe total est $S = ${tex(S)}$.`,
      params: { u0, q, n }
    });
  }

  // Suite définie par u_{n+1} = u_n + an + b
  function lbRecurrenceSomme() {
    const u0 = rnd(1, 30), a = rnd(1, 6), b = rnd(1, 9);
    const ask = pick(['terme', 'terme', 'coef']);
    const rec = `u_{n+1} = u_n ${smono(a, 'n')} + ${b}`;
    const intro = `Le lutin ${pick(LUTINS)} décore une frise d'étoiles. On note $u_n$ le nombre d'étoiles le jour $n$ : $u_0 = ${u0}$ et, pour tout entier naturel $n$, $${rec}$.`;
    if (ask === 'terme') {
      const N = rnd(10, 40);
      const ans = u0 + a * N * (N - 1) / 2 + b * N;
      return exact({
        title: 'La frise étoilée', skill: 'Exprimer un terme d’une suite à l’aide d’une somme',
        statement: `${intro} Calculer $u_{${N}}$.`, instr: INT, answer: String(ans),
        hint1: `$u_{${N}} = u_0 + (u_1 - u_0) + (u_2 - u_1) + \\dots + (u_{${N}} - u_{${N - 1}})$.`,
        hint2: '$0 + 1 + 2 + \\dots + (N - 1) = \\frac{(N - 1)N}{2}$.',
        solution: `Pour tout $k$, $u_{k+1} - u_k = ${mono(a, 'k')} + ${b}$, donc $u_{${N}} = ${u0} + \\sum_{k=0}^{${N - 1}} (${mono(a, 'k')} + ${b}) = ${u0} + ${a === 1 ? '' : `${a} \\times `}\\frac{${N - 1} \\times ${N}}{2} + ${b} \\times ${N}$.\n\n$u_{${N}} = ${u0} + ${tex(a * N * (N - 1) / 2)} + ${tex(b * N)} = ${tex(ans)}$.\n\nDonc $u_{${N}} = ${tex(ans)}$.`,
        params: { ask, u0, a, b, N }
      });
    }
    const beta = fracTex(2 * b - a, 2);
    return exact({
      title: 'La frise étoilée', skill: 'Déterminer une formule explicite démontrable par récurrence',
      statement: `${intro} On cherche des réels $\\alpha$, $\\beta$ et $\\gamma$ tels que, pour tout entier naturel $n$, $u_n = \\alpha n^{2} + \\beta n + \\gamma$ (formule que l'on démontrerait ensuite par récurrence). Déterminer $\\beta$.`,
      instr: EXACT, answer: fracTxt(2 * b - a, 2),
      hint1: 'Avec la forme proposée, calcule $u_{n+1} - u_n$ en fonction de $n$.',
      hint2: 'Identifie les coefficients obtenus avec ceux de la relation de récurrence.',
      solution: `Avec $u_n = \\alpha n^{2} + \\beta n + \\gamma$ : $u_{n+1} - u_n = \\alpha(2n + 1) + \\beta = 2\\alpha n + \\alpha + \\beta$.\n\nPar identification avec $${mono(a, 'n')} + ${b}$ : $2\\alpha = ${a}$ et $\\alpha + \\beta = ${b}$, donc $\\alpha = ${fracTex(a, 2)}$ et $\\beta = ${b} - ${fracTex(a, 2)} = ${beta}$ (et $\\gamma = u_0 = ${u0}$).\n\nDonc $\\beta = ${beta}$.`,
      params: { ask, u0, a, b }
    });
  }

  // Limite d'une suite (QCM)
  function lbLimiteMcq() {
    const form = pick(['geo_conv', 'geo_conv', 'geo_div', 'poly', 'quot']);
    const story = pick(['Un lutin modélise le nombre de flocons tombés sur le toit de l’atelier', 'Le nombre de visiteurs du village du Père Noël est modélisé',
      'La hauteur de la pile de cadeaux est modélisée', 'Le stock de sucres d’orge de la confiserie est modélisé']);
    let expr, correct, pool, hint1, hint2, sol, params;
    const INF = '+\\infty', MINF = '-\\infty';
    if (form === 'geo_conv' || form === 'geo_div') {
      const c = nz(-9, 12), k = nz(-9, 9);
      if (Math.abs(k) < 2 || k === c) return null;
      const q10 = form === 'geo_conv' ? rnd(1, 9) : rnd(11, 25);
      const q = q10 / 10;
      params = { form, c, k, q10 };
      expr = `u_n = ${tex(c)} ${k < 0 ? '-' : '+'} ${tex(Math.abs(k))} \\times ${tex(q)}^{n}`;
      if (form === 'geo_conv') {
        correct = tex(c); pool = [INF, MINF, '0', tex(k), tex(c + k)];
        hint1 = 'Étudie d’abord la limite de $q^{n}$ selon la valeur de $q$.';
        hint2 = 'Si $-1 < q < 1$, alors $q^{n}$ tend vers $0$.';
        sol = `Comme $0 < ${tex(q)} < 1$, $${tex(q)}^{n}$ tend vers $0$, donc $${tex(k)} \\times ${tex(q)}^{n}$ tend vers $0$.`;
      } else {
        correct = k > 0 ? INF : MINF; pool = [k > 0 ? MINF : INF, '0', tex(c), tex(k)];
        hint1 = 'Étudie d’abord la limite de $q^{n}$ selon la valeur de $q$.';
        hint2 = 'Si $q > 1$, alors $q^{n}$ tend vers $+\\infty$ ; attention au signe du coefficient.';
        sol = `Comme $${tex(q)} > 1$, $${tex(q)}^{n}$ tend vers $+\\infty$, donc $${tex(k)} \\times ${tex(q)}^{n}$ tend vers $${correct}$ (coefficient ${k > 0 ? 'positif' : 'négatif'}).`;
      }
    } else if (form === 'poly') {
      const a = nz(-5, 5), b = -Math.sign(a) * rnd(3, 30), c = rnd(-20, 20);
      params = { form, a, b, c };
      expr = `u_n = ${polyTex([a, b, c], 'n')}`;
      correct = a > 0 ? INF : MINF; pool = [a > 0 ? MINF : INF, '0', tex(a), tex(c === 0 ? b : c)];
      hint1 = 'La somme des limites des termes donne une forme indéterminée : factorise par $n^{2}$.';
      hint2 = 'Pour $n \\geqslant 1$, $\\frac{1}{n}$ et $\\frac{1}{n^{2}}$ tendent vers $0$.';
      sol = `Pour $n \\geqslant 1$, $u_n = n^{2}\\left(${tex(a)} ${b < 0 ? '-' : '+'} \\frac{${Math.abs(b)}}{n}${c ? ` ${c < 0 ? '-' : '+'} \\frac{${Math.abs(c)}}{n^{2}}` : ''}\\right)$ ; la parenthèse tend vers $${tex(a)}$ et $n^{2}$ tend vers $+\\infty$.`;
    } else {
      const a = nz(-9, 9), b = rnd(-9, 9), d = rnd(1, 9);
      params = { form, a, b, d };
      expr = `u_n = \\frac{${polyTex([a, b], 'n')}}{n^{2} + ${d}}`;
      correct = '0'; pool = [INF, MINF, tex(a), tex(d)];
      hint1 = 'Factorise le numérateur et le dénominateur par leur terme de plus haut degré.';
      hint2 = 'Compare les degrés du numérateur et du dénominateur.';
      sol = `Pour $n \\geqslant 1$, $u_n = \\frac{n\\left(${tex(a)}${b ? ` ${b < 0 ? '-' : '+'} \\frac{${Math.abs(b)}}{n}` : ''}\\right)}{n^{2}\\left(1 + \\frac{${d}}{n^{2}}\\right)} = \\frac{1}{n} \\times \\frac{${tex(a)}${b ? ` ${b < 0 ? '-' : '+'} \\frac{${Math.abs(b)}}{n}` : ''}}{1 + \\frac{${d}}{n^{2}}}$ ; le second facteur tend vers $${tex(a)}$ et $\\frac{1}{n}$ tend vers $0$.`;
    }
    const others = shuffle(pool.filter((o, i) => o !== correct && pool.indexOf(o) === i)).slice(0, 3);
    if (others.length < 3) return null;
    return mcq({
      title: 'Vers l’infini et au-delà', skill: "Déterminer la limite d'une suite",
      statement: `${story} par la suite définie pour tout entier naturel $n$ par $${expr}$. Quelle est la limite de $(u_n)$ ?`,
      correct: `$${correct}$`, distractors: others.map((o) => `$${o}$`),
      hint1, hint2,
      solution: `${sol}\n\nDonc $\\lim\\limits_{n \\to +\\infty} u_n = ${correct}$.`,
      params
    });
  }

  // ===========================================================================
  // TERMINALE : GÉOMÉTRIE DANS L'ESPACE
  // ===========================================================================

  const coordLine = (name, c, u, t) => (u === 0 ? `$${name} = ${tex(c)}$`
    : c === 0 ? `$${name} = ${tex(u)} \\times ${par(t)} = ${tex(u * t)}$`
      : `$${name} = ${tex(c)} + ${par(u)} \\times ${par(t)} = ${tex(c + u * t)}$`);
  const paramSys = (A, u) => `$x = ${paramTex(A[0], u[0])}$, $y = ${paramTex(A[1], u[1])}$, $z = ${paramTex(A[2], u[2])}$, avec $t \\in \\mathbb{R}$`;

  // Représentation paramétrique d'une droite
  function lbDroiteParam() {
    const A = [rnd(-6, 6), rnd(-6, 6), rnd(0, 8)];
    const u = [nz(-4, 4), rnd(-4, 4), nz(-4, 4)];
    const t0 = nz(-4, 5);
    const M = A.map((x, i) => x + u[i] * t0);
    const ask = pick(['point', 'cote']);
    const who = pick([`le drone lumineux du spectacle de Noël`, `le traîneau du Père Noël`, `l'étoile filante du feu d'artifice`]);
    const intro = `Dans un repère orthonormé de l'espace, ${who} suit la droite $d$ de représentation paramétrique ${paramSys(A, u)}.`;
    const lines = ['x', 'y', 'z'].map((v, i) => coordLine(v, A[i], u[i], t0)).join(', ');
    if (ask === 'point') {
      return exact({
        title: 'La trajectoire rectiligne', skill: "Utiliser une représentation paramétrique d'une droite",
        statement: `${intro} Quelles sont les coordonnées du point $M$ de $d$ associé au paramètre $t = ${t0}$ ?`,
        instr: TRIPLE, answer: `(${M.map((x) => txt(x)).join(';')})`,
        hint1: `Remplace $t$ par $${t0}$ dans chacune des trois égalités.`,
        hint2: 'Calcule séparément $x$, $y$ et $z$.',
        solution: `Pour $t = ${t0}$ : ${lines}.\n\nDonc $M${pt3(M)}$.`,
        params: { ask, A, u, t0 }
      });
    }
    const zT = M[2];
    return exact({
      title: 'La trajectoire rectiligne', skill: "Utiliser une représentation paramétrique d'une droite",
      statement: `${intro} Quelles sont les coordonnées du point $M$ de $d$ de cote $z = ${tex(zT)}$ ?`,
      instr: TRIPLE, answer: `(${M.map((x) => txt(x)).join(';')})`,
      hint1: 'Cherche d’abord la valeur du paramètre $t$ pour laquelle $z$ prend la valeur demandée.',
      hint2: 'Remplace ensuite $t$ par cette valeur dans les expressions de $x$ et de $y$.',
      solution: `$${paramTex(A[2], u[2])} = ${tex(zT)}$ donne $t = ${t0}$.\n\nPour $t = ${t0}$ : ${lines}.\n\nDonc $M${pt3(M)}$.`,
      params: { ask, A, u, zT }
    });
  }

  // Orthogonalité : trouver un paramètre
  function lbOrthogonalM() {
    const a = nz(-6, 6), b = nz(-6, 6), c = nz(-6, 6), d = nz(-6, 6), e = nz(-6, 6);
    const s = a * c + b * d;
    if (s === 0) return null;
    const kind = pick(['vecteurs', 'plan']);
    const uTex = `(${a} ; ${b} ; m)`, vTex = pt3([c, d, e]);
    const statement = kind === 'vecteurs'
      ? `Pour le spectacle de Noël, deux faisceaux laser sont dirigés par les vecteurs $\\vec{u}${uTex}$ et $\\vec{v}${vTex}$ dans un repère orthonormé de l'espace, où $m$ est un réel. Pour quelle valeur de $m$ les deux faisceaux sont-ils orthogonaux ?`
      : `Une guirlande tendue suit une droite $d$ de vecteur directeur $\\vec{u}${uTex}$, où $m$ est un réel. Le toit du chalet est modélisé par un plan $\\mathcal{P}$ de vecteur normal $\\vec{n}${vTex}$. Pour quelle valeur de $m$ la droite $d$ est-elle parallèle au plan $\\mathcal{P}$ ?`;
    const v = kind === 'vecteurs' ? '\\vec{v}' : '\\vec{n}';
    return exact({
      title: 'Les faisceaux perpendiculaires', skill: 'Utiliser le produit scalaire pour traduire une orthogonalité',
      statement, instr: EXACT, answer: fracTxt(-s, e),
      hint1: kind === 'vecteurs' ? 'Deux vecteurs sont orthogonaux si et seulement si leur produit scalaire est nul.' : 'Une droite est parallèle à un plan si et seulement si son vecteur directeur est orthogonal au vecteur normal du plan.',
      hint2: `Exprime $\\vec{u} \\cdot ${v}$ en fonction de $m$ avec la formule $xx' + yy' + zz'$.`,
      solution: `$\\vec{u} \\cdot ${v} = ${par(a)} \\times ${par(c)} + ${par(b)} \\times ${par(d)} + m \\times ${par(e)} = ${tex(s)} ${smono(e, 'm')}$.\n\n$\\vec{u} \\cdot ${v} = 0 \\iff ${mono(e, 'm')} = ${tex(-s)} \\iff m = ${fracTex(-s, e)}$.\n\nDonc $m = ${fracTex(-s, e)}$.`,
      params: { a, b, c, d, e }
    });
  }

  // Intersection d'une droite et d'un plan
  function lbInterDroitePlan() {
    const n = [nz(-4, 4), rnd(-4, 4), nz(-4, 4)];
    const u = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)];
    const k = n[0] * u[0] + n[1] * u[1] + n[2] * u[2];
    if (k === 0) return null;
    const A = [rnd(-5, 5), rnd(-5, 5), rnd(-5, 5)];
    const t0 = nz(-3, 3);
    const M = A.map((x, i) => x + u[i] * t0);
    const d = -(n[0] * M[0] + n[1] * M[1] + n[2] * M[2]);
    const c0 = n[0] * A[0] + n[1] * A[1] + n[2] * A[2] + d;
    const eq = d === 0 ? `${lin3(n)} = 0` : `${lin3(n)} ${pm(d)} = 0`;
    const lines = ['x', 'y', 'z'].map((v, i) => coordLine(v, A[i], u[i], t0)).join(', ');
    return exact({
      title: 'Le rayon et la vitrine', skill: "Déterminer l'intersection d'une droite et d'un plan",
      statement: `Dans un repère orthonormé de l'espace, un rayon lumineux issu de l'étoile du sapin suit la droite $d$ de représentation paramétrique ${paramSys(A, u)}. Il frappe la vitrine du magasin de jouets, modélisée par le plan $\\mathcal{P}$ d'équation $${eq}$. Quelles sont les coordonnées du point d'intersection $M$ de $d$ et de $\\mathcal{P}$ ?`,
      instr: TRIPLE, answer: `(${M.map((x) => txt(x)).join(';')})`,
      hint1: 'Remplace $x$, $y$ et $z$ par leurs expressions en fonction de $t$ dans l’équation du plan.',
      hint2: 'Résous l’équation du premier degré obtenue, puis calcule les coordonnées du point.',
      solution: `En remplaçant dans l'équation de $\\mathcal{P}$, on obtient $${mono(k, 't')} ${pm(c0)} = 0$, donc $t = ${t0}$.\n\nPour $t = ${t0}$ : ${lines}.\n\nDonc $M${pt3(M)}$.`,
      params: { A, u, n, d }
    });
  }

  // ===========================================================================
  // TERMINALE : FONCTIONS
  // ===========================================================================

  // Équation différentielle y' = ay + b (refroidissement du chocolat chaud)
  function lbEquaDiff() {
    const k100 = pick([4, 5, 8, 10, 12, 15, 20, 25]), Ta = rnd(17, 23), T0 = rnd(60, 92);
    const k = k100 / 100, b = k100 * Ta / 100;
    const ask = pick(['temp', 'temp', 'temps', 'temps', 'C']);
    const C = T0 - Ta;
    const intro = `On sert un chocolat chaud dans une pièce à $${Ta}$ °C. Sa température $T(t)$, en °C, $t$ minutes après le service, vérifie $T(0) = ${T0}$ et l'équation différentielle $T' = -${tex(k)}T + ${tex(b)}$.`;
    const solBase = `Les solutions de $y' = ay + b$ (avec $a \\neq 0$) sont les fonctions $t \\mapsto C\\mathrm{e}^{at} - \\frac{b}{a}$. Ici $-\\frac{b}{a} = \\frac{${tex(b)}}{${tex(k)}} = ${Ta}$, donc $T(t) = C\\mathrm{e}^{-${tex(k)}t} + ${Ta}$.\n\n$T(0) = ${T0}$ donne $C + ${Ta} = ${T0}$, soit $C = ${C}$.`;
    if (ask === 'C') {
      return exact({
        title: 'Le chocolat qui refroidit', skill: 'Résoudre une équation différentielle linéaire du premier ordre',
        statement: `${intro} On admet que $T(t) = C\\mathrm{e}^{-${tex(k)}t} + D$ pour des réels $C$ et $D$. Déterminer $C$.`,
        instr: INT, answer: String(C),
        hint1: 'La constante $D$ est la solution constante de l’équation différentielle.',
        hint2: 'Utilise ensuite la condition initiale $T(0)$.',
        solution: `${solBase}\n\nDonc $C = ${C}$.`,
        params: { ask, k100, Ta, T0 }
      });
    }
    if (ask === 'temp') {
      const t1 = rnd(2, 40);
      const v = Ta + C * Math.exp(-k * t1);
      if (nearTie(v, 1)) return null;
      const ans = roundTo(v, 1);
      return exact({
        title: 'Le chocolat qui refroidit', skill: 'Résoudre une équation différentielle linéaire du premier ordre',
        statement: `${intro} Quelle est la température du chocolat au bout de $${t1}$ minutes, arrondie au dixième de degré ?`,
        instr: ROUND, answer: txt(ans, 1),
        hint1: 'Cherche la solution constante de l’équation, puis la forme générale des solutions.',
        hint2: 'Détermine la constante grâce à $T(0)$, puis calcule $T(t)$ pour la durée demandée.',
        solution: `${solBase}\n\n$T(${t1}) = ${C}\\mathrm{e}^{-${tex(k * t1)}} + ${Ta} \\approx ${tex(ans, 1)}$.\n\nAu bout de $${t1}$ minutes, le chocolat est à environ $${tex(ans, 1)}$ °C.`,
        params: { ask, k100, Ta, T0, t1 }
      });
    }
    const Ts = rnd(Ta + 5, T0 - 5);
    const v = Math.log(C / (Ts - Ta)) / k;
    if (nearTie(v, 1)) return null;
    const ans = roundTo(v, 1);
    return exact({
      title: 'Le chocolat qui refroidit', skill: 'Résoudre une équation différentielle linéaire du premier ordre',
      statement: `${intro} Au bout de combien de minutes la température du chocolat descend-elle à $${Ts}$ °C ? Donner la durée arrondie au dixième de minute.`,
      instr: ROUND, answer: txt(ans, 1),
      hint1: 'Détermine d’abord l’expression de $T(t)$ à l’aide de la solution constante et de $T(0)$.',
      hint2: 'Résous ensuite l’équation $T(t) = T_{\\text{cible}}$ à l’aide du logarithme népérien.',
      solution: `${solBase}\n\n$T(t) = ${Ts} \\iff ${C}\\mathrm{e}^{-${tex(k)}t} = ${Ts - Ta} \\iff -${tex(k)}t = \\ln\\left(\\frac{${Ts - Ta}}{${C}}\\right) \\iff t = \\frac{\\ln\\left(\\frac{${C}}{${Ts - Ta}}\\right)}{${tex(k)}} \\approx ${tex(ans, 1)}$.\n\nLa température descend à $${Ts}$ °C au bout d'environ $${tex(ans, 1)}$ minutes.`,
      params: { ask, k100, Ta, T0, Ts }
    });
  }

  // Dérivée d'une fonction composée en un point
  function lbDeriveeComposee() {
    const form = pick(['puiss', 'puiss', 'exp', 'ln', 'sqrt']);
    const a = nz(-4, 4);
    const intro = pick(['Le profil d’une piste de luge est modélisé par la fonction', 'La forme d’une guirlande suspendue est modélisée par la fonction',
      'L’altitude d’un téléski est modélisée par la fonction', 'La courbe tracée par un patineur est modélisée par la fonction']);
    let fTex, ans, sol, x0, b, n = 0, m = 0;
    if (form === 'puiss') {
      n = rnd(2, 5); b = nz(-5, 5); x0 = rnd(-3, 3);
      const w = a * x0 + b;
      ans = n * a * Math.pow(w, n - 1);
      if (Math.abs(ans) > 5000 || ans === 0) return null;
      fTex = `(${lin(a, b)})^{${n}}`;
      const pw = n - 1 === 1 ? `(${lin(a, b)})` : `(${lin(a, b)})^{${n - 1}}`;
      sol = `$f = u^{${n}}$ avec $u(x) = ${lin(a, b)}$, donc $f' = ${n}u'u${n - 1 === 1 ? '' : `^{${n - 1}}`}$ : $f'(x) = ${n} \\times ${par(a)} \\times ${pw}$.\n\n$f'(${x0}) = ${n * a === 1 ? '' : `${tex(n * a)} \\times `}${par(w)}${n - 1 === 1 ? '' : `^{${n - 1}}`} = ${tex(ans)}$.`;
    } else if (form === 'exp') {
      m = nz(-5, 5); x0 = rnd(-3, 3); b = -a * x0;
      if (Math.abs(m) === 1) return null;
      ans = m * a;
      fTex = `${tex(m)}\\mathrm{e}^{${lin(a, b)}}`;
      sol = `$f = ${tex(m)}\\mathrm{e}^{u}$ avec $u(x) = ${lin(a, b)}$, donc $f' = ${tex(m)}u'\\mathrm{e}^{u}$ : $f'(x) = ${tex(m)} \\times ${par(a)}\\mathrm{e}^{${lin(a, b)}}$.\n\n$u(${x0}) = 0$, donc $f'(${x0}) = ${tex(m * a)} \\times \\mathrm{e}^{0} = ${tex(ans)}$.`;
    } else if (form === 'ln') {
      x0 = rnd(-3, 4); const w = rnd(1, 9); b = w - a * x0;
      fTex = `\\ln(${lin(a, b)})`;
      ans = a / w;
      sol = `$f = \\ln(u)$ avec $u(x) = ${lin(a, b)}$, donc $f' = \\frac{u'}{u}$ : $f'(x) = \\frac{${tex(a)}}{${lin(a, b)}}$.\n\n$f'(${x0}) = \\frac{${tex(a)}}{${w}} = ${fracTex(a, w)}$.`;
      m = w;
    } else {
      x0 = rnd(-3, 4); const s = rnd(1, 6); b = s * s - a * x0;
      fTex = `\\sqrt{${lin(a, b)}}`;
      ans = a / (2 * s);
      sol = `$f = \\sqrt{u}$ avec $u(x) = ${lin(a, b)}$, donc $f' = \\frac{u'}{2\\sqrt{u}}$ : $f'(x) = \\frac{${tex(a)}}{2\\sqrt{${lin(a, b)}}}$.\n\n$u(${x0}) = ${s * s}$, donc $f'(${x0}) = \\frac{${tex(a)}}{2 \\times ${s}} = ${fracTex(a, 2 * s)}$.`;
      m = s;
    }
    const ansTxt = form === 'ln' ? fracTxt(a, m) : form === 'sqrt' ? fracTxt(a, 2 * m) : String(ans);
    const ansTex = form === 'ln' ? fracTex(a, m) : form === 'sqrt' ? fracTex(a, 2 * m) : tex(ans);
    if (b === 0 && form !== 'exp') return null;
    return exact({
      title: 'La pente de la piste', skill: "Dériver une fonction composée",
      statement: `${intro} $f(x) = ${fTex}$. Calculer $f'(${x0})$, le coefficient directeur de la tangente à la courbe au point d'abscisse $${x0}$.`,
      instr: EXACT, answer: ansTxt,
      hint1: form === 'puiss' ? "$(u^{n})' = nu'u^{n-1}$." : form === 'exp' ? "$(\\mathrm{e}^{u})' = u'\\mathrm{e}^{u}$." : form === 'ln' ? "$(\\ln u)' = \\frac{u'}{u}$." : "$(\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}}$.",
      hint2: `Identifie la fonction $u$ et calcule $u'(x)$, puis remplace $x$ par $${x0}$.`,
      solution: `${sol}\n\nDonc $f'(${x0}) = ${ansTex}$.`,
      params: { form, a, b, n, m, x0 }
    });
  }

  // Valeur moyenne d'une fonction polynôme sur un intervalle
  function lbValeurMoyenne() {
    const a = nz(-3, 3), b = rnd(-6, 6), c = rnd(-8, 10);
    const al = rnd(0, 3), be = al + rnd(1, 4);
    const N = 2 * a * (be ** 3 - al ** 3) + 3 * b * (be ** 2 - al ** 2) + 6 * c * (be - al);
    const L = be - al;
    const f = (x) => a * x * x + b * x + c;
    const xs = [al, be];
    const xv = -b / (2 * a);
    if (xv > al && xv < be) xs.push(xv);
    const fmin = Math.min(...xs.map(f)), fmax = Math.max(...xs.map(f));
    const kind = pick(['temp', 'neige', 'debit']);
    // modèle réaliste : grandeur positive (neige, débit), température entre -25 °C et 12 °C
    if (kind === 'temp' ? fmin < -25 || fmax > 12 : fmin < 0) return null;
    const story = {
      temp: `La température (en °C) au sommet de la station de ski, $x$ heures après le lever du soleil, est modélisée par $f(x) = ${polyTex([a, b, c])}$.`,
      neige: `La hauteur de neige (en dm) le long d'une piste, à $x$ km du départ, est modélisée par $f(x) = ${polyTex([a, b, c])}$.`,
      debit: `Le débit de visiteurs (en centaines par heure) à l'entrée du marché de Noël, $x$ heures après l'ouverture, est modélisé par $f(x) = ${polyTex([a, b, c])}$.`
    }[kind];
    const prim = [[a, 3], [b, 2], [c, 1]].filter((e) => e[0] !== 0).map((e, i) => {
      const fr = fracTex(e[0], e[1]);
      const neg = fr[0] === '-';
      const body = neg ? fr.slice(1) : fr;
      const m = (body === '1' ? '' : body) + (e[1] === 1 ? 'x' : `x^{${e[1]}}`);
      return i === 0 ? (neg ? '-' : '') + m : (neg ? ' - ' : ' + ') + m;
    }).join('');
    const I = fracTex(N, 6), mTex = fracTex(N, 6 * L);
    return exact({
      title: 'La moyenne des fêtes', skill: "Calculer la valeur moyenne d'une fonction",
      statement: `${story} Calculer la valeur moyenne de $f$ sur l'intervalle $[${al} ; ${be}]$.`,
      instr: EXACT, answer: fracTxt(N, 6 * L),
      hint1: 'La valeur moyenne de $f$ sur $[a ; b]$ est $\\frac{1}{b - a}\\int_{a}^{b} f(x)\\,\\mathrm{d}x$.',
      hint2: 'Cherche une primitive $F$ de $f$, puis calcule $F(b) - F(a)$.',
      solution: `Une primitive de $f$ est $F(x) = ${prim}$.\n\n$\\int_{${al}}^{${be}} f(x)\\,\\mathrm{d}x = F(${be}) - F(${al}) = ${I}$.\n\n`
        + (L === 1 ? `La valeur moyenne est donc $${mTex}$.` : `La valeur moyenne est $\\frac{1}{${L}} \\times ${N < 0 ? `\\left(${I}\\right)` : I} = ${mTex}$.`),
      params: { a, b, c, al, be }
    });
  }

  // ===========================================================================
  // TERMINALE : PROBABILITÉS
  // ===========================================================================

  const OBJ_BINOM = [
    ['guirlande', 'guirlandes défectueuses', 'est défectueuse', 'au moins une guirlande défectueuse'],
    ['ticket de tombola', 'tickets gagnants', 'est gagnant', 'au moins un ticket gagnant'],
    ['boule de Noël', 'boules fêlées', 'est fêlée', 'au moins une boule fêlée'],
    ['papillote', 'papillotes contenant une blague en or', 'contient une blague en or', 'au moins une papillote contenant une blague en or'],
    ['bonnet tricoté par les lutins', 'bonnets à pompon doré', 'a un pompon doré', 'au moins un bonnet à pompon doré']
  ];
  const P_BINOM = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 18, 20, 25, 30, 35, 40, 45, 55, 60, 65, 70, 75, 80, 85, 90];
  function lbBinomAuMoins() {
    const ask = pick(['least', 'least', 'variance', 'ecart', 'seuil']);
    const o = pick(OBJ_BINOM);
    const intro = (n, p) => `Chaque ${o[0]} ${o[2]} avec la probabilité $${tex(p)}$, indépendamment des autres. On en prélève $${n}$ et on note $X$ le nombre de ${o[1]} dans ce prélèvement.`;
    if (ask === 'least') {
      const p100 = pick(P_BINOM.slice(0, 16)), n = rnd(3, 60);
      const p = p100 / 100;
      const v = 1 - Math.pow(1 - p, n);
      if (v > 0.9994 || nearTie(v, 3)) return null;
      const ans = roundTo(v, 3);
      return exact({
        title: 'Au moins une surprise', skill: 'Calculer une probabilité « au moins un » avec la loi binomiale',
        statement: `${intro(n, p)} Calculer la probabilité d'obtenir ${o[3]}, arrondie au millième.`,
        instr: ROUND, answer: txt(ans, 3),
        hint1: `$X$ suit la loi binomiale $\\mathcal{B}(${n} ; ${tex(p)})$.`,
        hint2: '$P(X \\geqslant 1) = 1 - P(X = 0)$.',
        solution: `$P(X \\geqslant 1) = 1 - P(X = 0) = 1 - ${tex(1 - p)}^{${n}} \\approx ${tex(ans, 3)}$.\n\nLa probabilité cherchée est environ $${tex(ans, 3)}$.`,
        params: { ask, n, p100 }
      });
    }
    if (ask === 'seuil') {
      const p100 = pick(P_BINOM.slice(1, 18)), s100 = pick([80, 90, 95, 99]);
      const p = p100 / 100, s = s100 / 100;
      let n = 1;
      while (1 - Math.pow(1 - p, n) < s) n++;
      if (Math.abs(1 - Math.pow(1 - p, n) - s) < 1e-7 || n < 2) return null;
      return exact({
        title: 'Au moins une surprise', skill: 'Déterminer un seuil avec la loi binomiale',
        statement: `Chaque ${o[0]} ${o[2]} avec la probabilité $${tex(p)}$, indépendamment des autres. Combien faut-il en prélever, au minimum, pour que la probabilité d'obtenir ${o[3]} soit supérieure ou égale à $${tex(s)}$ ?`,
        instr: INT, answer: String(n),
        hint1: 'Avec $n$ prélèvements, la probabilité d’en obtenir au moins un est $1 - (1 - p)^{n}$.',
        hint2: 'Résous l’inéquation à l’aide du logarithme népérien (attention : $\\ln(1 - p) < 0$), ou procède par essais successifs.',
        solution: `$1 - ${tex(1 - p)}^{n} \\geqslant ${tex(s)} \\iff ${tex(1 - p)}^{n} \\leqslant ${tex(1 - s)} \\iff n \\geqslant \\frac{\\ln(${tex(1 - s)})}{\\ln(${tex(1 - p)})} \\approx ${tex(Math.log(1 - s) / Math.log(1 - p), 2)}$.\n\nIl faut en prélever au minimum $${n}$.`,
        params: { ask, p100, s100 }
      });
    }
    const p100 = pick(P_BINOM), n = rnd(10, 600);
    const p = p100 / 100;
    const V = n * p100 * (100 - p100) / 10000;
    if (ask === 'variance') {
      return exact({
        title: 'La dispersion des surprises', skill: "Calculer la variance d'une loi binomiale",
        statement: `${intro(n, p)} Calculer la variance $V(X)$.`,
        instr: NUM, answer: txt(V),
        hint1: `$X$ suit la loi binomiale $\\mathcal{B}(${n} ; ${tex(p)})$.`,
        hint2: 'Pour une loi binomiale $\\mathcal{B}(n ; p)$, $V(X) = np(1 - p)$.',
        solution: `$V(X) = ${n} \\times ${tex(p)} \\times ${tex(1 - p)} = ${tex(V)}$.\n\nDonc $V(X) = ${tex(V)}$.`,
        params: { ask, n, p100 }
      });
    }
    const sg = Math.sqrt(V);
    if (nearTie(sg, 2)) return null;
    const ans = roundTo(sg, 2);
    return exact({
      title: 'La dispersion des surprises', skill: "Calculer l'écart type d'une loi binomiale",
      statement: `${intro(n, p)} Calculer l'écart type $\\sigma(X)$, arrondi au centième.`,
      instr: ROUND, answer: txt(ans, 2),
      hint1: 'Pour une loi binomiale $\\mathcal{B}(n ; p)$, $V(X) = np(1 - p)$.',
      hint2: "L'écart type est la racine carrée de la variance.",
      solution: `$V(X) = ${n} \\times ${tex(p)} \\times ${tex(1 - p)} = ${tex(V)}$.\n\n$\\sigma(X) = \\sqrt{${tex(V)}} \\approx ${tex(ans, 2)}$.\n\nDonc $\\sigma(X) \\approx ${tex(ans, 2)}$.`,
      params: { ask, n, p100 }
    });
  }

  // Sommes de variables aléatoires, transformation affine, Bienaymé-Tchebychev
  function lbSommeVa() {
    const E10 = rnd(-30, 60), V10 = rnd(5, 400);
    const E = E10 / 10, V = V10 / 10;
    const ask = pick(['E_aff', 'V_aff', 'E_somme', 'V_somme', 'BT']);
    const intro = `Au stand de la roue de la fortune du marché de Noël, le gain algébrique $X$ (en €) d'une partie a pour espérance $E(X) = ${tex(E)}$ et pour variance $V(X) = ${tex(V)}$.`;
    if (ask === 'E_aff' || ask === 'V_aff') {
      const a = pick([2, 3, 4, 5, 10]), b = nz(-8, 12);
      const Y = `${a}X ${pm(b)}`;
      const ans = ask === 'E_aff' ? (a * E10 + 10 * b) / 10 : a * a * V10 / 10;
      return exact({
        title: 'La roue de la fortune', skill: ask === 'E_aff' ? "Utiliser la linéarité de l'espérance" : "Calculer la variance de aX + b",
        statement: `${intro} Le soir du réveillon, le gain est transformé en $Y = ${Y}$. Calculer ${ask === 'E_aff' ? '$E(Y)$' : '$V(Y)$'}.`,
        instr: NUM, answer: txt(ans),
        hint1: ask === 'E_aff' ? '$E(aX + b) = aE(X) + b$.' : '$V(aX + b) = a^{2}V(X)$ : la constante $b$ ne change pas la dispersion.',
        hint2: `Repère les coefficients $a$ et $b$ dans l'expression de $Y$.`,
        solution: ask === 'E_aff' ? `$E(Y) = ${a} \\times ${par(E)} ${pm(b)} = ${tex(ans)}$.\n\nDonc $E(Y) = ${tex(ans)}$.` : `$V(Y) = ${a}^{2} \\times ${tex(V)} = ${a * a} \\times ${tex(V)} = ${tex(ans)}$.\n\nDonc $V(Y) = ${tex(ans)}$.`,
        params: { ask, E10, V10, a, b }
      });
    }
    if (ask === 'E_somme' || ask === 'V_somme') {
      const n = rnd(3, 50);
      const ans = ask === 'E_somme' ? n * E10 / 10 : n * V10 / 10;
      return exact({
        title: 'La roue de la fortune', skill: ask === 'E_somme' ? "Calculer l'espérance d'une somme de variables aléatoires" : "Calculer la variance d'une somme de variables aléatoires indépendantes",
        statement: `${intro} ${pick(ENFANTS)} joue $${n}$ parties indépendantes ; on note $S = X_1 + X_2 + \\dots + X_{${n}}$ son gain total, où chaque $X_i$ suit la même loi que $X$. Calculer ${ask === 'E_somme' ? '$E(S)$' : '$V(S)$'}.`,
        instr: NUM, answer: txt(ans),
        hint1: ask === 'E_somme' ? "L'espérance d'une somme est la somme des espérances." : 'Pour des variables aléatoires indépendantes, la variance de la somme est la somme des variances.',
        hint2: `Les $${n}$ variables ont la même loi que $X$.`,
        solution: `$${ask === 'E_somme' ? 'E' : 'V'}(S) = ${n} \\times ${ask === 'E_somme' ? par(E) : tex(V)} = ${tex(ans)}$.\n\nDonc $${ask === 'E_somme' ? 'E' : 'V'}(S) = ${tex(ans)}$.`,
        params: { ask, E10, V10, n }
      });
    }
    const delta = pick([2, 4, 5, 10, 20]);
    const ans = V10 / 10 / (delta * delta);
    if (ans >= 1) return null;
    return exact({
      title: 'La roue de la fortune', skill: "Appliquer l'inégalité de Bienaymé-Tchebychev",
      statement: `${intro} À l'aide de l'inégalité de Bienaymé-Tchebychev, donner un majorant de $P\\left(|X - ${par(E)}| \\geqslant ${delta}\\right)$.`,
      instr: NUM, answer: txt(ans),
      hint1: 'Inégalité de Bienaymé-Tchebychev : pour tout $\\delta > 0$, $P(|X - E(X)| \\geqslant \\delta) \\leqslant \\frac{V(X)}{\\delta^{2}}$.',
      hint2: `Ici $\\delta = ${delta}$.`,
      solution: `$P\\left(|X - ${par(E)}| \\geqslant ${delta}\\right) \\leqslant \\frac{${tex(V)}}{${delta}^{2}} = \\frac{${tex(V)}}{${delta * delta}} = ${tex(ans)}$.\n\nUn majorant est $${tex(ans)}$.`,
      params: { ask, E10, V10, delta }
    });
  }

  // ===========================================================================
  // TERMINALE MATHS EXPERTES
  // ===========================================================================

  // Quotient de nombres complexes
  function lbCxQuotient() {
    const a = nz(-6, 6), b = nz(-6, 6), c = nz(-5, 5), d = nz(-5, 5);
    const D = c * c + d * d, re = a * c + b * d, im = b * c - a * d;
    const ask = pick(['re', 'im']);
    const num = ask === 're' ? re : im;
    if (num === 0) return null;
    const what = ask === 're' ? 'réelle' : 'imaginaire';
    return exact({
      title: 'Les étoiles complexes', skill: 'Calculer le quotient de deux nombres complexes',
      statement: `Les lutins repèrent deux étoiles du ciel de Noël par leurs affixes $z_1 = ${cxT(a, b)}$ et $z_2 = ${cxT(c, d)}$. Calculer la partie ${what} du quotient $\\frac{z_1}{z_2}$.`,
      instr: EXACT, answer: fracTxt(num, D),
      hint1: 'Multiplie le numérateur et le dénominateur par le conjugué du dénominateur.',
      hint2: '$(c + id)(c - id) = c^{2} + d^{2}$.',
      solution: `$\\frac{z_1}{z_2} = \\frac{(${cxT(a, b)})(${cxT(c, -d)})}{(${cxT(c, d)})(${cxT(c, -d)})} = \\frac{${cxT(re, im)}}{${D}}$.\n\nLa partie ${what} de $\\frac{z_1}{z_2}$ est $${fracTex(num, D)}$.`,
      params: { ask, a, b, c, d }
    });
  }

  // Équation du second degré à coefficients réels, discriminant négatif
  function lbCxEquation() {
    const al = rnd(-6, 6), be = rnd(1, 7);
    const p = -2 * al, q = al * al + be * be;
    const delta = p * p - 4 * q;
    const ask = pick(['racine', 'racine', 'delta']);
    const eq = `${polyTex([1, p, q], 'z')} = 0`;
    const solDelta = `$\\Delta = ${p ? `${par(p)}^{2} - ` : '-'}4 \\times ${q} = ${tex(delta)}$.`;
    if (ask === 'delta') {
      return exact({
        title: 'Le code du coffre complexe', skill: "Calculer le discriminant d'une équation du second degré",
        statement: `Pour ouvrir le coffre aux cadeaux, il faut résoudre dans $\\mathbb{C}$ l'équation $${eq}$. Calculer son discriminant $\\Delta$.`,
        instr: INT_REL, answer: String(delta),
        hint1: 'Pour $az^{2} + bz + c = 0$, $\\Delta = b^{2} - 4ac$.',
        hint2: 'Repère les coefficients $a$, $b$ et $c$ de l’équation.',
        solution: `${solDelta}\n\nDonc $\\Delta = ${tex(delta)}$.`,
        params: { ask, p, q }
      });
    }
    const numer = p === 0 ? `\\pm ${2 * be}i` : `${tex(-p)} \\pm ${2 * be}i`;
    return exact({
      title: 'Le code du coffre complexe', skill: 'Résoudre une équation du second degré dans l’ensemble des nombres complexes',
      statement: `Pour ouvrir le coffre aux cadeaux, il faut résoudre dans $\\mathbb{C}$ l'équation $${eq}$. Donner la solution de partie imaginaire positive sous la forme (partie réelle ; partie imaginaire).`,
      instr: PAIR, answer: `(${al};${be})`,
      hint1: 'Calcule le discriminant : s’il est négatif, les solutions sont complexes conjuguées.',
      hint2: 'Si $\\Delta < 0$, les solutions sont $\\frac{-b \\pm i\\sqrt{-\\Delta}}{2a}$.',
      solution: `${solDelta} Comme $\\Delta < 0$, l'équation a deux solutions complexes conjuguées : $z = \\frac{${numer}}{2}$, soit $${cxT(al, -be)}$ et $${cxT(al, be)}$.\n\nLa solution de partie imaginaire positive est $${cxT(al, be)}$, soit $(${tex(al)} ; ${be})$.`,
      params: { ask, p, q }
    });
  }

  // Inverse modulo n et équation de congruence
  function lbInverseMod() {
    const n = rnd(7, 31), a = rnd(2, n - 1);
    if (gcd(a, n) !== 1) return null;
    let u = 1;
    while ((a * u) % n !== 1) u++;
    const ask = pick(['inverse', 'equation', 'equation']);
    const b = ask === 'inverse' ? 1 : rnd(2, n - 1);
    const x = (u * b) % n;
    const solInv = `$${a} \\times ${u} = ${a * u} = ${n} \\times ${(a * u - 1) / n} + 1$, donc $${a} \\times ${u} \\equiv 1 \\pmod{${n}}$.`;
    return exact({
      title: 'Le cadenas des lutins', skill: ask === 'inverse' ? 'Déterminer un inverse modulo n' : 'Résoudre une équation de congruence',
      statement: `Le cadenas de l'atelier des lutins s'ouvre avec un code $x$, entier compris entre $0$ et $${n - 1}$, qui vérifie $${a}x \\equiv ${b} \\pmod{${n}}$. Quel est ce code ?`,
      instr: INT, answer: String(x),
      hint1: `Cherche un entier $u$ tel que $${a}u \\equiv 1 \\pmod{${n}}$ (identité de Bézout ou essais successifs).`,
      hint2: ask === 'inverse' ? `$${a}$ et $${n}$ sont premiers entre eux, donc un tel $u$ existe entre $1$ et $${n - 1}$.` : 'Multiplie ensuite les deux membres de la congruence par cet entier $u$.',
      solution: ask === 'inverse' ? `${solInv}\n\nLe code est $x = ${x}$.`
        : `${solInv}\n\nEn multipliant par $${u}$ : $x \\equiv ${u} \\times ${b} \\equiv ${u * b} \\equiv ${x} \\pmod{${n}}$.\n\nLe code est $x = ${x}$.`,
      params: { n, a, b }
    });
  }

  // Graphe probabiliste à deux états (chaîne de Markov)
  const MARKOV = [
    (r) => [`Chaque nuit, le renne ${r} dort soit à l'écurie (état $A$), soit dans la forêt (état $B$).`, "S'il a dormi à l'écurie, il y dort à nouveau la nuit suivante", "s'il a dormi dans la forêt, il y reste la nuit suivante", 'il dorme à l’écurie', 'la nuit', 'La nuit'],
    () => ['Chaque jour, un moniteur de ski choisit soit la piste bleue (état $A$), soit la piste rouge (état $B$).', "S'il a pris la piste bleue, il la reprend le lendemain", "s'il a pris la piste rouge, il la reprend le lendemain", 'il prenne la piste bleue', 'le jour', 'Le jour'],
    () => ['Chaque matin, le lutin Gaspard travaille soit à l’atelier des jouets (état $A$), soit à l’emballage (état $B$).', "S'il était à l’atelier, il y retourne le lendemain", "s'il était à l’emballage, il y reste le lendemain", 'il travaille à l’atelier', 'le jour', 'Le jour']
  ];
  function lbMarkov() {
    const aa = rnd(1, 9), bb = rnd(1, 9);
    const ask = pick(['etape', 'etape', 'stable']);
    const c = pick(MARKOV)(pick(RENNES));
    const pA = tex(aa / 10), pB = tex(bb / 10);
    const M = `M = \\begin{pmatrix} ${pA} & ${tex(1 - aa / 10)} \\\\ ${tex(1 - bb / 10)} & ${pB} \\end{pmatrix}`;
    const intro = `${c[0]} ${c[1]} avec la probabilité $${pA}$ ; ${c[2]} avec la probabilité $${pB}$. On note $P_n = (a_n \\quad b_n)$ la loi de probabilité de l'état ${c[4]} $n$ et $M$ la matrice de transition (états rangés dans l'ordre $A$, $B$), de sorte que $P_{n+1} = P_n M$.`;
    if (ask === 'stable') {
      const num = 10 - bb, den = 20 - aa - bb;
      return exact({
        title: 'Le graphe des habitudes', skill: 'Déterminer la distribution invariante d’une chaîne de Markov',
        statement: `${intro} Déterminer la probabilité $a$ de l'état $A$ dans la distribution invariante $(a \\quad 1 - a)$ de cette chaîne de Markov.`,
        instr: EXACT, answer: fracTxt(num, den),
        hint1: 'La distribution invariante $P$ vérifie $P = PM$, avec une somme des coefficients égale à $1$.',
        hint2: 'Écris l’égalité donnée par la première coordonnée de $PM$, puis résous l’équation d’inconnue $a$.',
        solution: `$${M}$.\n\n$P = PM$ donne $a = ${pA}a + ${tex(1 - bb / 10)}(1 - a)$, soit $${mono(den / 10, 'a')} = ${tex(1 - bb / 10)}$${den === 10 ? '' : `, donc $a = \\frac{${tex(1 - bb / 10)}}{${tex(den / 10)}} = ${fracTex(num, den)}$`}.\n\nDonc $a = ${fracTex(num, den)}$.`,
        params: { ask, aa, bb }
      });
    }
    const start = pick(['A', 'B']), n = pick([2, 2, 3]);
    let A = start === 'A' ? 1 : 0, B = 1 - A;
    const steps = [];
    for (let i = 1; i <= n; i++) {
      const nA = A * aa + B * (10 - bb), nB = A * (10 - aa) + B * bb;
      A = nA; B = nB;
      steps.push([A / Math.pow(10, i), B / Math.pow(10, i)]);
    }
    const ans = steps[n - 1][0];
    const P0 = start === 'A' ? '(1 \\quad 0)' : '(0 \\quad 1)';
    const solSteps = steps.map((s, i) => `$P_{${i + 1}} = P_{${i}}M = (${tex(s[0])} \\quad ${tex(s[1])})$`).join('\n\n');
    return exact({
      title: 'Le graphe des habitudes', skill: 'Calculer une loi de probabilité avec une matrice de transition',
      statement: `${intro} ${c[5]} $0$, on est dans l'état $${start}$. Quelle est la probabilité qu'${c[3]} ${c[4]} $${n}$ ?`,
      instr: NUM, answer: txt(ans),
      hint1: `Écris la matrice de transition $M$ puis $P_0 = ${P0}$.`,
      hint2: 'Calcule les lois successives avec $P_{n+1} = P_n M$.',
      solution: `$${M}$ et $P_0 = ${P0}$.\n\n${solSteps}\n\nLa probabilité cherchée est $a_{${n}} = ${tex(ans)}$.`,
      params: { ask, aa, bb, start, n }
    });
  }

  // ===========================================================================
  // Enregistrement
  // ===========================================================================
  G.register('lb_valeur_initiale', lbValeurInitiale, [['1tc', 'nombres']]);
  G.register('lb_effectif_total', lbEffectifTotal, [['1tc', 'nombres']]);
  G.register('lb_formule_isoler', lbFormuleIsoler, [['1tc', 'nombres']]);
  G.register('lb_conversion', lbConversion, [['1tc', 'geometrie']]);
  G.register('lb_volume_solide', lbVolumeSolide, [['1tc', 'geometrie']]);
  G.register('lb_taux_moyen', lbTauxMoyen, [['1tc', 'fonctions']]);
  G.register('lb_forme_factorisee', lbFormeFactorisee, [['1tc', 'fonctions']]);
  G.register('lb_affine_modele', lbAffineModele, [['1tc', 'fonctions']]);
  G.register('lb_seuil_comparaison', lbSeuilComparaison, [['1tc', 'fonctions']]);
  G.register('lb_repetition', lbRepetition, [['1tc', 'algo']]);
  G.register('lb_independance', lbIndependance, [['1tc', 'algo']]);
  G.register('lb_ajustement_b', lbAjustementB, [['1tc', 'algo']]);
  G.register('lb_point_fixe', lbPointFixe, [['tale', 'nombres']]);
  G.register('lb_somme_geom', lbSommeGeom, [['tale', 'nombres']]);
  G.register('lb_recurrence_somme', lbRecurrenceSomme, [['tale', 'nombres']]);
  G.register('lb_limite_mcq', lbLimiteMcq, [['tale', 'nombres'], ['tale', 'fonctions']], 1);
  G.register('lb_droite_param', lbDroiteParam, [['tale', 'geometrie']]);
  G.register('lb_orthogonal_m', lbOrthogonalM, [['tale', 'geometrie']]);
  G.register('lb_inter_droite_plan', lbInterDroitePlan, [['tale', 'geometrie']]);
  G.register('lb_equa_diff', lbEquaDiff, [['tale', 'fonctions']]);
  G.register('lb_derivee_composee', lbDeriveeComposee, [['tale', 'fonctions']]);
  G.register('lb_valeur_moyenne', lbValeurMoyenne, [['tale', 'fonctions']]);
  G.register('lb_binom_au_moins', lbBinomAuMoins, [['tale', 'algo']]);
  G.register('lb_somme_va', lbSommeVa, [['tale', 'algo']]);
  G.register('lb_cx_quotient', lbCxQuotient, [['tale', 'expertes']]);
  G.register('lb_cx_equation', lbCxEquation, [['tale', 'expertes']]);
  G.register('lb_inverse_mod', lbInverseMod, [['tale', 'expertes']]);
  G.register('lb_markov', lbMarkov, [['tale', 'expertes']]);
})();

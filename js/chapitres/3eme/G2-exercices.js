// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
renderTrigFigure(opts = {}) {
    const gf = (typeof window !== 'undefined' && window.GeometryFigures) || (typeof GeometryFigures !== 'undefined' ? GeometryFigures : null);
    if (gf && typeof gf.drawTrigTriangle === 'function') {
      return gf.drawTrigTriangle(opts);
    }
    return '';
  },
generateG2(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    const f = (x, d = 2) => this._h3b_f(x, d), ft = (x) => this._h3b_ft(x);
    const H2F = "Rappel : dans un triangle rectangle, pour un angle aigu : $\\cos = \\frac{\\text{côté adjacent}}{\\text{hypoténuse}}$, $\\sin = \\frac{\\text{côté opposé}}{\\text{hypoténuse}}$, $\\tan = \\frac{\\text{côté opposé}}{\\text{côté adjacent}}$.";
    const legacy = () => {
      const q = this._h3b_fixLegacy(this._h3b_legacyG2(t), t === 1
        ? "Rappel : l'hypoténuse est le côté opposé à l'angle droit ; pour un angle aigu, le côté adjacent est l'autre côté qui forme cet angle, le côté opposé est celui qui ne le touche pas."
        : t === 3 ? "Rappel : connaissant le côté opposé et le côté adjacent à un angle, on utilise la tangente ; la touche $\\arctan$ (ou $\\tan^{-1}$) de la calculatrice donne l'angle." : H2F);
      if (t === 4) q.hint2 = "Rappel : pour tout angle aigu $\\alpha$, $\\cos^2(\\alpha) + \\sin^2(\\alpha) = 1$, et le cosinus et le sinus d'un angle aigu sont positifs.";
      return q;
    };
    const tri = () => { const V = this._h3b_names3(); return { R: V[0], A: V[1], T: V[2], V }; };
    const rd = (x, d) => +x.toFixed(d);
    const sinD = a => Math.sin(a * Math.PI / 180), cosD = a => Math.cos(a * Math.PI / 180), tanD = a => Math.tan(a * Math.PI / 180);
    const idCote = () => {
      const { R, A, T, V } = tri();
      const role = this.randChoice(['opp', 'adj', 'hyp']);
      const sides = { opp: `$[${R}${T}]$`, adj: `$[${R}${A}]$`, hyp: `$[${A}${T}]$` };
      const nom = { opp: 'le côté opposé à', adj: 'le côté adjacent à', hyp: "l'hypoténuse du triangle, pour" }[role];
      const fig = this._h3b_trigFig(V, A, {}, '', '', this.randInt(0, 3));
      return this._h3b_mk({
        title: 'Identifier côté opposé, côté adjacent, hypoténuse', type: 'mcq',
        statement: `${fig}Le triangle $${R}${A}${T}$ est rectangle en $${R}$. On s'intéresse à l'angle $\\widehat{${R}${A}${T}}$ (marqué sur la figure).\n**Quel segment est ${nom} l'angle $\\widehat{${R}${A}${T}}$ ?**`,
        options: [sides[role], ...['opp', 'adj', 'hyp'].filter(x => x !== role).map(x => sides[x]), `$[${R}${A}]$ ou $[${R}${T}]$, au choix`].slice(0, 4),
        hint1: `Repère d'abord l'angle droit (en $${R}$), puis les deux côtés qui « forment » l'angle marqué en $${A}$.`,
        hint2: "Rappel : l'hypoténuse est opposée à l'angle droit ; le côté adjacent à un angle aigu est le côté de l'angle droit qui touche cet angle ; le côté opposé est celui qui ne le touche pas.",
        solution: `L'hypoténuse est le côté opposé à l'angle droit : $[${A}${T}]$.\nL'angle marqué est en $${A}$ : le côté de l'angle droit qui passe par $${A}$ est le côté adjacent, $[${R}${A}]$ ; l'autre, $[${R}${T}]$, est le côté opposé.\nLa réponse est donc ${sides[role]}.`,
        _v: { k: 'G2.idCote', R, A, T, role }
      });
    };
    const rapportVal = () => {
      const { R, A, T, V } = tri();
      const tr = this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25]]);
      const sw = Math.random() < 0.5; const adj = sw ? tr[0] : tr[1], opp = sw ? tr[1] : tr[0], hyp = tr[2];
      const fn = this.randChoice(['cos', 'sin', 'tan']);
      const num = fn === 'cos' ? adj : opp, den = fn === 'tan' ? adj : hyp;
      const g = this.gcd(num, den);
      const L = {}; L[R + A] = adj + ' cm'; L[R + T] = opp + ' cm'; L[A + T] = hyp + ' cm';
      return this._h3b_mk({
        title: `Calculer la valeur d'un ${fn === 'cos' ? 'cosinus' : fn === 'sin' ? 'sinus' : 'tangente'}`.replace("d'un tangente", "d'une tangente"),
        statement: `${this._h3b_trigFig(V, A, L, '', '', this.randInt(0, 3))}Le triangle $${R}${A}${T}$ est rectangle en $${R}$ avec $${R}${A} = ${adj}\\text{ cm}$, $${R}${T} = ${opp}\\text{ cm}$ et $${A}${T} = ${hyp}\\text{ cm}$.\n**Donner la valeur exacte de $\\${fn}(\\widehat{${R}${A}${T}})$ sous forme de fraction.**`,
        answer: `${num / g}/${den / g}`,
        hint1: `Pour l'angle en $${A}$, repère le côté opposé, le côté adjacent et l'hypoténuse, puis écris le quotient qui définit le ${fn === 'cos' ? 'cosinus' : fn === 'sin' ? 'sinus' : 'la tangente'}.`.replace('le la', 'la'),
        hint2: H2F,
        solution: `Pour l'angle $\\widehat{${R}${A}${T}}$ : côté adjacent $[${R}${A}]$, côté opposé $[${R}${T}]$, hypoténuse $[${A}${T}]$.\n$$\\${fn}(\\widehat{${R}${A}${T}}) = \\frac{${fn === 'cos' ? R + A : R + T}}{${fn === 'tan' ? R + A : A + T}} = \\frac{${num}}{${den}}${g > 1 ? ` = \\frac{${num / g}}{${den / g}}` : ''}$$\nOn garde la valeur exacte (une fraction) : on n'arrondit pas un cosinus, un sinus ou une tangente.`,
        _v: { k: 'G2.rapportVal', fn, adj, opp, hyp }
      });
    };
    const angleVal = () => {
      const fn = this.randChoice(['cos', 'sin', 'tan']);
      const v = fn === 'tan' ? this.randChoice([0.4, 0.5, 0.8, 1.2, 1.5, 2, 2.5, 3]) : this.randChoice([0.2, 0.25, 0.3, 0.4, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9]);
      const inv = { cos: Math.acos, sin: Math.asin, tan: Math.atan }[fn];
      const a = inv(v) * 180 / Math.PI;
      if (Math.abs(a % 1 - 0.5) < 0.05) return angleVal();
      return this._h3b_mk({
        title: 'Déterminer un angle à la calculatrice',
        statement: `$x$ est la mesure d'un angle aigu, en degrés, telle que $\\${fn}(x) = ${f(v)}$.\n**Donner la valeur de $x$ arrondie au degré.**`,
        answer: String(Math.round(a)),
        hint1: `Utilise la touche « inverse » de la calculatrice associée au ${fn === 'tan' ? 'tangente' : fn === 'cos' ? 'cosinus' : 'sinus'} (souvent notée $\\${fn}^{-1}$ ou $\\text{arc${fn}}$), en mode degrés.`.replace('au tangente', 'à la tangente'),
        hint2: "Rappel : connaissant le cosinus, le sinus ou la tangente d'un angle aigu, la calculatrice (en mode degrés) donne l'angle avec la fonction réciproque : Arccos, Arcsin ou Arctan.",
        solution: `On utilise la fonction réciproque, calculatrice en mode degrés :\n$$x = \\operatorname{Arc${fn}}(${f(v)}) \\approx ${f(rd(a, 2))}$$\nArrondi au degré : $x \\approx ${Math.round(a)}^\\circ$.`,
        _v: { k: 'G2.angleVal', fn, v }
      });
    };
    const longueur = (hard) => () => {
      const { R, A, T, V } = tri();
      const a = this.randInt(20, 70);
      const cases = hard ? ['hypFromAdj', 'hypFromOpp', 'adjFromOpp'] : ['adjFromHyp', 'oppFromHyp', 'oppFromAdj'];
      const c = this.randChoice(cases);
      const k = this.randChoice([4, 5, 6, 7, 8, 9, 10, 12, 15]) * (Math.random() < 0.3 ? 0.5 : 1) + (Math.random() < 0.3 ? 0 : 0);
      const nm = { adj: R + A, opp: R + T, hyp: A + T };
      const [unk, kn, fn] = { adjFromHyp: ['adj', 'hyp', 'cos'], oppFromHyp: ['opp', 'hyp', 'sin'], oppFromAdj: ['opp', 'adj', 'tan'], hypFromAdj: ['hyp', 'adj', 'cos'], hypFromOpp: ['hyp', 'opp', 'sin'], adjFromOpp: ['adj', 'opp', 'tan'] }[c];
      const trig = { cos: cosD, sin: sinD, tan: tanD }[fn](a);
      const res = (unk === 'hyp' || (fn === 'tan' && unk === 'adj')) ? k / trig : k * trig;
      if (this._h3b_edge(res, 1)) return longueur(hard)();
      const L = {}; L[nm[kn]] = ft(k) + ' cm'; L[nm[unk]] = '?';
      const nomF = { cos: 'cosinus', sin: 'sinus', tan: 'tangente' }[fn];
      const num = fn === 'cos' ? nm.adj : nm.opp, den = fn === 'tan' ? nm.adj : nm.hyp;
      const divide = res === k / trig;
      return this._h3b_mk({
        title: hard ? 'Calcul d\'une longueur par division (trigonométrie)' : 'Calcul d\'une longueur avec cos, sin ou tan',
        statement: `${this._h3b_trigFig(V, A, L, nm[unk], a + '°', this.randInt(0, 3))}Le triangle $${R}${A}${T}$ est rectangle en $${R}$, avec $\\widehat{${R}${A}${T}} = ${a}^\\circ$ et $${nm[kn]} = ${f(k)}\\text{ cm}$.\n**Calculer $${nm[unk]}$, en cm, arrondie au dixième.**`,
        answer: this._h3b_num(res, 1),
        hint1: `Pour l'angle en $${A}$, nomme le côté connu et le côté cherché (opposé, adjacent ou hypoténuse) : cela indique s'il faut le cosinus, le sinus ou la tangente.${divide ? ' Attention, la longueur cherchée sera au dénominateur.' : ''}`,
        hint2: H2F,
        solution: `Étape 1 : pour l'angle $\\widehat{${R}${A}${T}}$, $[${nm[kn]}]$ est ${kn === 'hyp' ? "l'hypoténuse" : kn === 'adj' ? 'le côté adjacent' : 'le côté opposé'} et $[${nm[unk]}]$ est ${unk === 'hyp' ? "l'hypoténuse" : unk === 'adj' ? 'le côté adjacent' : 'le côté opposé'} : on utilise ${fn === 'tan' ? 'la' : 'le'} ${nomF}.\nÉtape 2 : $$\\${fn}(\\widehat{${R}${A}${T}}) = \\frac{${num}}{${den}} \\quad \\text{donc} \\quad \\${fn}(${a}^\\circ) = \\frac{${num === nm[kn] ? f(k) : num}}{${den === nm[kn] ? f(k) : den}}$$\nÉtape 3 : ${divide ? `$${nm[unk]} = \\frac{${f(k)}}{\\${fn}(${a}^\\circ)} \\approx ${f(rd(res, 1))}$` : `$${nm[unk]} = ${f(k)} \\times \\${fn}(${a}^\\circ) \\approx ${f(rd(res, 1))}$`}.\nConclusion : $${nm[unk]} \\approx ${f(rd(res, 1))}\\text{ cm}$.`,
        _v: { k: 'G2.longueur', c, a, len: k }
      });
    };
    const choix = () => {
      const { R, A, T, V } = tri();
      const pairs = [['hyp', 'adj', 'cos'], ['hyp', 'opp', 'sin'], ['adj', 'opp', 'tan'], ['adj', 'hyp', 'cos'], ['opp', 'hyp', 'sin'], ['opp', 'adj', 'tan']];
      const [kn, unk, fn] = this.randChoice(pairs);
      const nm = { adj: R + A, opp: R + T, hyp: A + T };
      const a = this.randInt(25, 65);
      const L = {}; L[nm[kn]] = this.randInt(4, 12) + ' cm'; L[nm[unk]] = '?';
      const nomF = { cos: 'Le cosinus', sin: 'Le sinus', tan: 'La tangente' };
      return this._h3b_mk({
        title: 'Choisir le bon rapport trigonométrique', type: 'mcq',
        statement: `${this._h3b_trigFig(V, A, L, nm[unk], a + '°', this.randInt(0, 3))}Le triangle $${R}${A}${T}$ est rectangle en $${R}$ et $\\widehat{${R}${A}${T}} = ${a}^\\circ$. On connaît la longueur $${nm[kn]}$ et on cherche $${nm[unk]}$.\n**Quel outil faut-il utiliser ?**`,
        options: [`${nomF[fn]} de l'angle $\\widehat{${R}${A}${T}}$`, ...['cos', 'sin', 'tan'].filter(x => x !== fn).map(x => `${nomF[x]} de l'angle $\\widehat{${R}${A}${T}}$`), 'Le théorème de Pythagore'],
        hint1: `Pour l'angle en $${A}$, précise la nature de $[${nm[kn]}]$ et de $[${nm[unk]}]$ : opposé, adjacent ou hypoténuse ?`,
        hint2: H2F + " Le théorème de Pythagore nécessite de connaître deux côtés.",
        solution: `Pour l'angle $\\widehat{${R}${A}${T}}$ : $[${nm.adj}]$ est le côté adjacent, $[${nm.opp}]$ le côté opposé et $[${nm.hyp}]$ l'hypoténuse.\nLe rapport qui relie $${nm[kn]}$ et $${nm[unk]}$ est ${nomF[fn].toLowerCase()} : $\\${fn}(\\widehat{${R}${A}${T}}) = \\frac{${fn === 'cos' ? nm.adj : nm.opp}}{${fn === 'tan' ? nm.adj : nm.hyp}}$.\nLe théorème de Pythagore ne convient pas : on ne connaît qu'un seul côté.`,
        _v: { k: 'G2.choix', fn, R, A, T }
      });
    };
    const angle2 = () => {
      const { R, A, T, V } = tri();
      const fn = this.randChoice(['cos', 'sin', 'tan']);
      let x, y; do { x = this.randInt(3, 15); y = this.randInt(3, 15); } while (x === y || (fn !== 'tan' && x >= y));
      const nm = { adj: R + A, opp: R + T, hyp: A + T };
      const k1 = fn === 'cos' ? 'adj' : 'opp', k2 = fn === 'tan' ? 'adj' : 'hyp';
      const a = { cos: Math.acos, sin: Math.asin, tan: Math.atan }[fn](x / y) * 180 / Math.PI;
      if (Math.abs(a % 1 - 0.5) < 0.05) return angle2();
      const L = {}; L[nm[k1]] = x + ' cm'; L[nm[k2]] = y + ' cm';
      return this._h3b_mk({
        title: "Calcul d'un angle avec Arccos, Arcsin ou Arctan",
        statement: `${this._h3b_trigFig(V, A, L, '', '?', this.randInt(0, 3))}Le triangle $${R}${A}${T}$ est rectangle en $${R}$, avec $${nm[k1]} = ${x}\\text{ cm}$ et $${nm[k2]} = ${y}\\text{ cm}$.\n**Calculer la mesure de l'angle $\\widehat{${R}${A}${T}}$, arrondie au degré.**`,
        answer: String(Math.round(a)),
        hint1: `Pour l'angle en $${A}$, quelle est la nature des deux côtés connus ? Choisis le rapport qui les relie, puis utilise la fonction réciproque de la calculatrice.`,
        hint2: H2F,
        solution: `Pour l'angle $\\widehat{${R}${A}${T}}$, $[${nm[k1]}]$ est ${k1 === 'adj' ? 'le côté adjacent' : 'le côté opposé'} et $[${nm[k2]}]$ ${k2 === 'hyp' ? "l'hypoténuse" : 'le côté adjacent'} : on utilise ${fn === 'tan' ? 'la tangente' : fn === 'cos' ? 'le cosinus' : 'le sinus'}.\n$$\\${fn}(\\widehat{${R}${A}${T}}) = \\frac{${nm[k1]}}{${nm[k2]}} = \\frac{${x}}{${y}}$$\n$$\\widehat{${R}${A}${T}} = \\operatorname{Arc${fn}}\\left(\\frac{${x}}{${y}}\\right) \\approx ${f(rd(a, 2))}$$\nArrondi au degré : $\\widehat{${R}${A}${T}} \\approx ${Math.round(a)}^\\circ$.`,
        _v: { k: 'G2.angle2', fn, x, y }
      });
    };
    const elevation = (eye) => () => {
      const e = eye ? this.randChoice([1.5, 1.6, 1.7]) : 0;
      const d = this.randChoice([15, 20, 25, 30, 40, 50, 60]); const a = this.randInt(25, 65);
      const h = d * tanD(a) + e;
      if (this._h3b_edge(h, 1)) return elevation(eye)();
      const o = this.randChoice([["d'un immeuble", "l'immeuble", 'vertical'], ["d'une tour", 'la tour', 'verticale'], ["d'un phare", 'le phare', 'vertical'], ["d'une falaise", 'la falaise', 'verticale']]);
      return this._h3b_mk({
        title: eye ? "Problème type brevet : hauteur d'un bâtiment (visée depuis les yeux)" : "Problème : hauteur d'un bâtiment (angle d'élévation)",
        statement: `Pour mesurer la hauteur ${o[0]}, Élise se place à $${d}\\text{ m}$ du pied (le sol est horizontal et ${o[1]} est ${o[2]}). Elle vise le sommet : ${eye ? `ses yeux sont à $${f(e)}\\text{ m}$ du sol et la droite de visée fait un angle de $${a}^\\circ$ avec l'horizontale.` : `la droite de visée fait un angle de $${a}^\\circ$ avec le sol.`}\n**Calculer la hauteur, en m, arrondie au dixième${eye ? '' : " (on néglige la taille d'Élise)"}.**`,
        answer: this._h3b_num(h, 1),
        hint1: "Fais un schéma : le sol, la paroi verticale et la ligne de visée forment un triangle rectangle. Par rapport à l'angle donné, la hauteur est-elle le côté opposé ou adjacent ?",
        hint2: H2F,
        solution: eye ? `Étape 1 : la droite horizontale passant par les yeux d'Élise, la paroi et la ligne de visée forment un triangle rectangle. Pour l'angle de $${a}^\\circ$, la distance horizontale ($${d}\\text{ m}$) est le côté adjacent et la hauteur $h'$ au-dessus des yeux le côté opposé :\n$$h' = ${d} \\times \\tan(${a}^\\circ) \\approx ${f(rd(h - e, 2))}$$\nÉtape 2 : on ajoute la hauteur des yeux : $${f(rd(h - e, 2))} + ${f(e)} \\approx ${f(rd(h, 1))}$.\nLa hauteur est d'environ $${f(rd(h, 1))}\\text{ m}$.` : `Le triangle formé par Élise, le pied et le sommet est rectangle au pied (paroi verticale, sol horizontal).\nPour l'angle de $${a}^\\circ$ : la distance au sol ($${d}\\text{ m}$) est le côté adjacent, la hauteur $h$ est le côté opposé. On utilise la tangente :\n$$\\tan(${a}^\\circ) = \\frac{h}{${d}} \\quad \\text{donc} \\quad h = ${d} \\times \\tan(${a}^\\circ) \\approx ${f(rd(h, 1))}$$\nLa hauteur est d'environ $${f(rd(h, 1))}\\text{ m}$.`,
        _v: { k: 'G2.elevation', d, a, e }
      });
    };
    const echelleAngle = () => {
      const L = this.randChoice([3, 3.5, 4, 5, 6, 7]); const a = this.randInt(60, 78);
      const h = L * sinD(a);
      if (this._h3b_edge(h, 2)) return echelleAngle();
      return this._h3b_mk({
        title: "Problème : l'échelle inclinée",
        statement: `Une échelle de $${f(L)}\\text{ m}$ est posée contre un mur vertical. Elle forme avec le sol horizontal un angle de $${a}^\\circ$.\n**À quelle hauteur, en m, arrive le haut de l'échelle ? Arrondir au centième.**`,
        answer: this._h3b_num(h, 2),
        hint1: "L'échelle est l'hypoténuse du triangle rectangle formé avec le mur et le sol ; la hauteur est le côté opposé à l'angle au sol.",
        hint2: H2F,
        solution: `Le triangle est rectangle au pied du mur. Pour l'angle au sol de $${a}^\\circ$ : l'échelle ($${f(L)}\\text{ m}$) est l'hypoténuse et la hauteur $h$ le côté opposé. On utilise le sinus :\n$$\\sin(${a}^\\circ) = \\frac{h}{${f(L)}} \\quad \\text{donc} \\quad h = ${f(L)} \\times \\sin(${a}^\\circ) \\approx ${f(rd(h, 2))}$$\nLe haut de l'échelle est à environ $${f(rd(h, 2))}\\text{ m}$ du sol.`,
        _v: { k: 'G2.echelle', L, a }
      });
    };
    const rampe = () => {
      const L = this.randChoice([4, 5, 6, 8, 10, 12]); const h = this.randChoice([0.3, 0.4, 0.5, 0.6, 0.75, 0.8]);
      const a = Math.asin(h / L) * 180 / Math.PI; const lim = this.randChoice([4, 5, 6]);
      if (Math.abs((a * 10) % 1 - 0.5) < 0.05) return rampe();
      return this._h3b_mk({
        title: "Problème type brevet : la rampe d'accès",
        statement: `Une rampe d'accès rectiligne de $${L}\\text{ m}$ de long permet de monter une marche de $${f(h)}\\text{ m}$ de haut. Le règlement de la commune impose que la rampe fasse avec le sol horizontal un angle d'au plus $${lim}^\\circ$.\n**Calculer l'angle formé par la rampe et le sol, en degrés, arrondi au dixième.**`,
        answer: this._h3b_num(a, 1),
        hint1: "La rampe est l'hypoténuse d'un triangle rectangle ; la hauteur de la marche est le côté opposé à l'angle cherché.",
        hint2: H2F + " L'angle s'obtient avec Arcsin à la calculatrice.",
        solution: `Le triangle formé par la rampe, le sol et la marche est rectangle. Pour l'angle $\\alpha$ au sol, la hauteur est le côté opposé et la rampe l'hypoténuse :\n$$\\sin(\\alpha) = \\frac{${f(h)}}{${L}} \\quad \\text{donc} \\quad \\alpha = \\operatorname{Arcsin}\\left(\\frac{${f(h)}}{${L}}\\right) \\approx ${f(rd(a, 1))}^\\circ$$\nConclusion : ${a <= lim ? `$${f(rd(a, 1))}^\\circ \\leq ${lim}^\\circ$, donc la rampe est conforme au règlement.` : `$${f(rd(a, 1))}^\\circ > ${lim}^\\circ$, donc la rampe n'est pas conforme au règlement.`}`,
        _v: { k: 'G2.rampe', L, h }
      });
    };
    const hauteurTri = () => {
      const AB = this.randChoice([6, 8, 10, 12]); const b = this.randInt(35, 65); const c = this.randInt(30, 70);
      const AH = AB * sinD(b), BH = AB * cosD(b), HC = AH / tanD(c); const BC = BH + HC;
      if (Math.abs((BC * 10) % 1 - 0.5) < 0.05) return hauteurTri();
      const pts = [{ x: 0, y: 0 }, { x: BH, y: AH }, { x: BC, y: 0 }, { x: BH, y: 0 }];
      const fit = this._h3b_fit(pts, 300, 180, 30); const P = pts.map(p => fit(p.x, p.y));
      const G = { x: (P[0].x + P[1].x + P[2].x) / 3, y: (P[0].y + P[1].y + P[2].y) / 3 };
      let s = this._h3b_pg([P[0], P[1], P[2]]) + this._h3b_ln(P[1], P[3], { dash: '5,3', c: 'var(--primary, #2563eb)' }) + this._h3b_ra(P[3], P[2], P[1]);
      s += this._h3b_lbl(P[0], G, 'B') + this._h3b_lbl(P[1], G, 'A') + this._h3b_lbl(P[2], G, 'C') + this._h3b_tx(P[3].x, P[3].y + 18, 'H');
      s += this._h3b_arc(P[0], P[2], P[1], { label: b + '°' }) + this._h3b_arc(P[2], P[1], P[0], { label: c + '°', c: '#7c3aed' }) + this._h3b_side(P[0], P[1], G, AB + ' cm');
      return this._h3b_mk({
        title: 'Problème type brevet : trigonométrie dans un triangle quelconque',
        statement: `${this._h3b_svg(300, 180, s)}Dans le triangle $ABC$, $H$ est le pied de la hauteur issue de $A$ ($H \\in [BC]$). On donne $AB = ${AB}\\text{ cm}$, $\\widehat{ABC} = ${b}^\\circ$ et $\\widehat{ACB} = ${c}^\\circ$.\n**Calculer $BC$, en cm, arrondie au dixième.**`,
        answer: this._h3b_num(BC, 1),
        hint1: "Travaille dans le triangle $ABH$ rectangle en $H$ pour obtenir $AH$ et $BH$, puis dans le triangle $ACH$ pour obtenir $HC$ ; enfin $BC = BH + HC$. Garde les valeurs non arrondies.",
        hint2: H2F,
        solution: `Étape 1 (triangle $ABH$ rectangle en $H$) : $AH = AB \\times \\sin(\\widehat{ABC}) = ${AB} \\times \\sin(${b}^\\circ) \\approx ${f(rd(AH, 3), 3)}$ et $BH = ${AB} \\times \\cos(${b}^\\circ) \\approx ${f(rd(BH, 3), 3)}$.\nÉtape 2 (triangle $ACH$ rectangle en $H$) : $\\tan(\\widehat{ACB}) = \\frac{AH}{HC}$, donc $HC = \\frac{AH}{\\tan(${c}^\\circ)} \\approx ${f(rd(HC, 3), 3)}$.\nÉtape 3 : $BC = BH + HC \\approx ${f(rd(BH, 3), 3)} + ${f(rd(HC, 3), 3)} \\approx ${f(rd(BC, 1))}$.\nConclusion : $BC \\approx ${f(rd(BC, 1))}\\text{ cm}$.`,
        _v: { k: 'G2.hauteurTri', AB, b, c }
      });
    };
    const cerf = () => {
      const L = this.randChoice([20, 25, 30, 40, 50, 60]); const a = this.randInt(30, 65); const h0 = this.randChoice([1, 1.2, 1.5]);
      const z = h0 + L * sinD(a);
      if (this._h3b_edge(z, 1)) return cerf();
      return this._h3b_mk({
        title: 'Problème type brevet : le cerf-volant',
        statement: `Lina tient la ficelle tendue de son cerf-volant à $${f(h0)}\\text{ m}$ du sol. La ficelle mesure $${L}\\text{ m}$ et fait un angle de $${a}^\\circ$ avec l'horizontale.\n**À quelle altitude (hauteur au-dessus du sol), en m, se trouve le cerf-volant ? Arrondir au dixième.**`,
        answer: this._h3b_num(z, 1),
        hint1: "La ficelle est l'hypoténuse d'un triangle rectangle dont un côté est horizontal (à hauteur de la main) : calcule d'abord la hauteur au-dessus de la main, puis ajoute la hauteur de la main.",
        hint2: H2F,
        solution: `Étape 1 : dans le triangle rectangle formé par la ficelle (hypoténuse), l'horizontale passant par la main et la verticale du cerf-volant, la hauteur $d$ au-dessus de la main est le côté opposé à l'angle :\n$$d = ${L} \\times \\sin(${a}^\\circ) \\approx ${f(rd(L * sinD(a), 2))}$$\nÉtape 2 : altitude $\\approx ${f(rd(L * sinD(a), 2))} + ${f(h0)} \\approx ${f(rd(z, 1))}$.\nLe cerf-volant est à environ $${f(rd(z, 1))}\\text{ m}$ du sol.`,
        _v: { k: 'G2.cerf', L, a, h0 }
      });
    };
    const fam = {
      1: [[legacy, 1.5], idCote, rapportVal, angleVal],
      2: [legacy, longueur(false), [longueur(false), 0.5], choix, angle2],
      3: [legacy, longueur(true), angle2, elevation(false), echelleAngle],
      4: [legacy, rampe, hauteurTri, cerf, elevation(true)]
    };
    const q = this._h3b_pick(fam[t]);
    q.chapterId = 'G2'; q.tier = t;
    return q;
  },
_h3b_trigFig(V, angleV, lengths, unk, angleVal, ori) {
    const base = [{ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 0, y: 2.4 }];
    const flipX = ori & 1, flipY = ori & 2;
    const pts = base.map(p => ({ x: flipX ? -p.x : p.x, y: flipY ? -p.y : p.y }));
    const f = this._h3b_fit(pts, 280, 175, 34);
    const P = pts.map(p => f(p.x, p.y));
    const idx = l => V.indexOf(l);
    const sides = {};
    let unkKey;
    for (const k of Object.keys(lengths)) {
      const i = idx(k[0]), j = idx(k[1]); const key = `${Math.min(i, j)}${Math.max(i, j)}`;
      sides[key] = lengths[k]; if (k === unk || k === unk.split('').reverse().join('')) unkKey = key;
    }
    const ai = idx(angleV);
    const arcs = [{ i: ai, n: 1, c: '#e11d48', label: angleVal || '' }];
    return this._h3b_svg(280, 175, this._h3b_triFig(P, V, { sides, unk: unkKey, right: 0, arcs }), 280);
  },
_h3b_legacyG2(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const fns = [
        { fn: "cosinus", art: "le", cmd: "\\cos", memo: "CAH : Cosinus = Adjacent / Hypoténuse", num: 'adj', den: 'hyp' },
        { fn: "sinus", art: "le", cmd: "\\sin", memo: "SOH : Sinus = Opposé / Hypoténuse", num: 'opp', den: 'hyp' },
        { fn: "tangente", art: "la", cmd: "\\tan", memo: "TOA : Tangente = Opposé / Adjacent", num: 'opp', den: 'adj' }
      ];
      const it = this.randChoice(fns);
      if (Math.random() < 0.25) {
        const label = { adj: 'Côté adjacent', opp: 'Côté opposé', hyp: 'Hypoténuse' };
        let good = `${label[it.num]} / ${label[it.den]}`.replace('/ Côté', '/ côté');
        let allOpts = ["Côté adjacent / Hypoténuse", "Côté opposé / Hypoténuse", "Côté opposé / côté adjacent", "Hypoténuse / Côté opposé"];
        const [X, Y, Z] = this.shuffle(this.randChoice([['A', 'B', 'C'], ['D', 'E', 'F'], ['M', 'N', 'P'], ['R', 'S', 'T'], ['I', 'J', 'K'], ['E', 'F', 'G'], ['L', 'M', 'N'], ['U', 'V', 'W']]));
        const named = this.randInt(0, 2) > 0;
        const angM = named ? `\\widehat{${X}${Z}${Y}}` : this.randChoice(['\\alpha', '\\beta', '\\theta', 'x']);
        const ctxT = named ? `Dans le triangle $${X}${Y}${Z}$ rectangle en $${Y}$` : 'Dans un triangle rectangle';
        const inverse = this.randInt(0, 1) === 1;
        if (inverse) { good = `${it.art === 'la' ? 'La' : 'Le'} ${it.fn}`; allOpts = ['Le cosinus', 'Le sinus', 'La tangente', "L'inverse de la tangente"]; }
        const opts = this.shuffle(allOpts);
        return {
          chapterId: 'G2',
          tier: 1,
          title: "Formules trigonométriques (SOH CAH TOA)",
          statement: inverse ? `${ctxT}, les côtés étant repérés par rapport à l'angle aigu $${angM}$, le quotient $\\frac{\\text{${label[it.num].toLowerCase()}}}{\\text{${label[it.den].toLowerCase()}}}$ définit :` : `${ctxT}, quelle est la formule correcte définissant ${it.art} **${it.fn}** de l'angle aigu $${angM}$ ?`,
          type: 'mcq',
          options: opts,
          answer: good,
          correctIndex: opts.indexOf(good),
          hint1: `Pense au moyen mnémotechnique : ${it.memo}.`,
          solution: `${ctxT} :\n$$${it.cmd}(${angM}) = \\frac{\\text{${label[it.num].toLowerCase()}}}{\\text{${label[it.den].toLowerCase()}}}$$${named ? `\nIci, l'hypoténuse est $[${X}${Z}]$, le côté opposé à $${angM}$ est $[${X}${Y}]$ et le côté adjacent est $[${Z}${Y}]$ : $${it.cmd}(${angM}) = \\frac{${{ adj: Z + Y, opp: X + Y, hyp: X + Z }[it.num]}}{${{ adj: Z + Y, opp: X + Y, hyp: X + Z }[it.den]}}$.` : ''}${inverse ? `\nC'est donc ${good.toLowerCase()} (moyen mnémotechnique : ${it.memo}).` : ''}`
        };
      }
      const names = this.randChoice([['A', 'B', 'C'], ['D', 'E', 'F'], ['M', 'N', 'P'], ['R', 'S', 'T'], ['I', 'J', 'K'], ['E', 'F', 'G'], ['L', 'M', 'N'], ['U', 'V', 'W']]);
      const [R, P, Q] = this.shuffle(names);
      const tri = names.join('');
      const seg = (x, y) => [x, y].sort().join('');
      const side = { adj: seg(R, P), opp: seg(R, Q), hyp: seg(P, Q) };
      const frac = (n, d) => `$\\frac{${n}}{${d}}$`;
      const good = frac(side[it.num], side[it.den]);
      const pool = [
        frac(side.adj, side.hyp), frac(side.opp, side.hyp), frac(side.opp, side.adj),
        frac(side.hyp, side.adj), frac(side.adj, side.opp), frac(side.hyp, side.opp)
      ].filter(o => o !== good);
      const opts = this.shuffle([good, ...this.shuffle(pool).slice(0, 3)]);
      const angle = `\\widehat{${Q}${P}${R}}`;
      return {
        chapterId: 'G2',
        tier: 1,
        title: "Écrire un rapport trigonométrique",
        statement: `Le triangle $${tri}$ est rectangle en $${R}$.\n**Quelle égalité donne ${it.art} ${it.fn} de l'angle $${angle}$ ?**\n$$${it.cmd}(${angle}) = \\, ?$$`,
        type: 'mcq',
        options: opts,
        answer: good,
        correctIndex: opts.indexOf(good),
        hint1: `L'hypoténuse est le côté opposé à l'angle droit : $[${side.hyp}]$. Pour l'angle $${angle}$, le côté adjacent est $[${side.adj}]$ et le côté opposé est $[${side.opp}]$. ${it.memo}.`,
        solution: `Dans le triangle $${tri}$ rectangle en $${R}$ : hypoténuse $[${side.hyp}]$, côté adjacent à $${angle}$ : $[${side.adj}]$, côté opposé : $[${side.opp}]$.\n$$${it.cmd}(${angle}) = \\frac{${side[it.num]}}{${side[it.den]}}$$`
      };
    } else if (t === 2) {
      const vtype = this.randChoice(['cos60', 'sin30', 'tan45', 'cos60_hyp']);
      if (vtype === 'cos60') {
        const hyp = this.randInt(4, 12) * 2;
        const adj = hyp / 2;
        const figSvg = this.renderTrigFigure({
          vertices: ['A', 'B', 'C'],
          rightVertex: 'A',
          angleVertex: 'B',
          angleVal: '60°',
          lengths: { 'BC': `${hyp} cm`, 'AB': '?' },
          highlightUnknown: 'AB'
        });
        return {
          chapterId: 'G2',
          tier: 2,
          title: "Calcul du côté adjacent avec le cosinus",
          statement: `${figSvg}Soit $ABC$ un triangle rectangle en $A$ tel que $\\widehat{B} = 60^\\circ$ et l'hypoténuse $BC = ${hyp}\\text{ cm}$.\n*(On rappelle que $\\cos(60^\\circ) = 0{,}5$)*\n\n**Calculer la longueur du côté adjacent $AB$ en cm.**`,
          type: 'exact',
          answer: String(adj),
          hint1: `$\\cos(\\widehat{B}) = \\frac{AB}{BC} \\implies AB = BC \\times \\cos(60^\\circ)$.`,
          solution: `Dans le triangle $ABC$ rectangle en $A$ :\n$$\\cos(\\widehat{B}) = \\frac{AB}{BC} \\implies AB = BC \\times \\cos(60^\\circ) = ${hyp} \\times 0{,}5 = ${adj}\\text{ cm}$$`
        };
      } else if (vtype === 'sin30') {
        const hyp = this.randInt(4, 12) * 2;
        const opp = hyp / 2;
        const figSvg = this.renderTrigFigure({
          vertices: ['A', 'B', 'C'],
          rightVertex: 'A',
          angleVertex: 'B',
          angleVal: '30°',
          lengths: { 'BC': `${hyp} cm`, 'AC': '?' },
          highlightUnknown: 'AC'
        });
        return {
          chapterId: 'G2',
          tier: 2,
          title: "Calcul du côté opposé avec le sinus",
          statement: `${figSvg}Soit $ABC$ un triangle rectangle en $A$ tel que $\\widehat{B} = 30^\\circ$ et l'hypoténuse $BC = ${hyp}\\text{ cm}$.\n*(On rappelle que $\\sin(30^\\circ) = 0{,}5$)*\n\n**Calculer la longueur du côté opposé $AC$ en cm.**`,
          type: 'exact',
          answer: String(opp),
          hint1: `$\\sin(\\widehat{B}) = \\frac{AC}{BC} \\implies AC = BC \\times \\sin(30^\\circ)$.`,
          solution: `Dans le triangle $ABC$ rectangle en $A$ :\n$$\\sin(\\widehat{B}) = \\frac{AC}{BC} \\implies AC = BC \\times \\sin(30^\\circ) = ${hyp} \\times 0{,}5 = ${opp}\\text{ cm}$$`
        };
      } else if (vtype === 'tan45') {
        const side = this.randInt(4, 15);
        const figSvg = this.renderTrigFigure({
          vertices: ['A', 'B', 'C'],
          rightVertex: 'A',
          angleVertex: 'B',
          angleVal: '45°',
          lengths: { 'AB': `${side} cm`, 'AC': '?' },
          highlightUnknown: 'AC'
        });
        return {
          chapterId: 'G2',
          tier: 2,
          title: "Calcul avec la tangente d'un angle de 45°",
          statement: `${figSvg}Dans un triangle $ABC$ rectangle en $A$, $\\widehat{B} = 45^\\circ$ et le côté adjacent $AB = ${side}\\text{ cm}$.\n*(On rappelle que $\\tan(45^\\circ) = 1$)*\n\n**Calculer la longueur du côté opposé $AC$ en cm.**`,
          type: 'exact',
          answer: String(side),
          hint1: `$\\tan(45^\\circ) = \\frac{AC}{AB} = 1 \\implies AC = AB$.`,
          solution: `$$\\tan(45^\\circ) = \\frac{AC}{AB} \\implies AC = AB \\times 1 = ${side}\\text{ cm}$$`
        };
      } else {
        const adj = this.randInt(3, 10);
        const hyp = adj * 2;
        const figSvg = this.renderTrigFigure({
          vertices: ['A', 'B', 'C'],
          rightVertex: 'A',
          angleVertex: 'B',
          angleVal: '60°',
          lengths: { 'AB': `${adj} cm`, 'BC': '?' },
          highlightUnknown: 'BC'
        });
        return {
          chapterId: 'G2',
          tier: 2,
          title: "Calcul de l'hypoténuse avec le cosinus",
          statement: `${figSvg}Soit $ABC$ un triangle rectangle en $A$ tel que $\\widehat{B} = 60^\\circ$ et le côté adjacent $AB = ${adj}\\text{ cm}$.\n*(On rappelle que $\\cos(60^\\circ) = 0{,}5$)*\n\n**Calculer la longueur de l'hypoténuse $BC$ en cm.**`,
          type: 'exact',
          answer: String(hyp),
          hint1: `$\\cos(\\widehat{B}) = \\frac{AB}{BC} \\implies BC = \\frac{AB}{\\cos(60^\\circ)}$.`,
          solution: `$$BC = \\frac{AB}{\\cos(60^\\circ)} = \\frac{${adj}}{0{,}5} = ${hyp}\\text{ cm}$$`
        };
      }
    } else if (t === 3) {
      const a = this.randInt(3, 22);
      const b = this.randInt(3, 22, [a]);
      const angle = Math.round(Math.atan(b / a) * 180 / Math.PI);
      const figSvg = this.renderTrigFigure({
        vertices: ['A', 'B', 'C'],
        rightVertex: 'A',
        angleVertex: 'B',
        angleVal: '?',
        lengths: { 'AB': `${a} cm`, 'AC': `${b} cm` },
        highlightUnknown: 'B'
      });
      return {
        chapterId: 'G2',
        tier: 3,
        title: "Calcul d'un angle au degré près (Brevet)",
        statement: `${figSvg}Dans un triangle $ABC$ rectangle en $A$, on donne $AB = ${a}\\text{ cm}$ (côté adjacent) et $AC = ${b}\\text{ cm}$ (côté opposé).\n**Calculer la mesure de l'angle $\\widehat{ABC}$ arrondie au degré près.**`,
        type: 'exact',
        answer: String(angle),
        hint1: `Utilise la tangente : $\\tan(\\widehat{B}) = \\frac{AC}{AB} = \\frac{${b}}{${a}}$. Puis applique $\\arctan$.`,
        solution: `Dans le triangle $ABC$ rectangle en $A$ :\n$$\\tan(\\widehat{ABC}) = \\frac{\\text{opposé}}{\\text{adjacent}} = \\frac{AC}{AB} = \\frac{${b}}{${a}} \\approx ${(b / a).toFixed(3)}$$\n$$\\widehat{ABC} = \\arctan\\left(\\frac{${b}}{${a}}\\right) \\approx ${angle}^\\circ$$`
      };
    } else {
      const prims = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [12, 35, 37], [9, 40, 41], [28, 45, 53],
        [11, 60, 61], [33, 56, 65], [16, 63, 65], [48, 55, 73], [13, 84, 85], [36, 77, 85], [39, 80, 89], [65, 72, 97]];
      const [p1, p2, den] = this.randChoice(prims);
      const swap = Math.random() < 0.5;
      const given = swap ? p1 : p2;
      const sought = swap ? p2 : p1;
      const givenIsCos = Math.random() < 0.5;
      const gFn = givenIsCos ? '\\cos' : '\\sin';
      const sFn = givenIsCos ? '\\sin' : '\\cos';
      return {
        chapterId: 'G2',
        tier: 4,
        title: "Défi Seconde : Relation trigonométrique fondamentale",
        statement: `Soit $\\alpha$ la mesure d'un angle aigu tel que $${gFn}(\\alpha) = \\frac{${given}}{${den}}$.\n\n**Calculer la valeur exacte de $${sFn}(\\alpha)$ sous forme de fraction irréductible.**\n*(On rappelle que $\\cos^2(\\alpha) + \\sin^2(\\alpha) = 1$.)*`,
        type: 'exact',
        answer: `${sought}/${den}`,
        hint1: `Pour tout angle aigu, $\\cos^2(\\alpha) + \\sin^2(\\alpha) = 1$ (relation démontrée dans le cours, rubrique « Pour aller plus loin »). Donc $${sFn}^2(\\alpha) = 1 - ${gFn}^2(\\alpha)$.`,
        hint2: `$${sFn}^2(\\alpha) = 1 - \\left(\\frac{${given}}{${den}}\\right)^2 = 1 - \\frac{${given * given}}{${den * den}} = \\frac{${den * den - given * given}}{${den * den}}$.`,
        solution: `D'après la relation fondamentale de la trigonométrie :\n$$\\cos^2(\\alpha) + \\sin^2(\\alpha) = 1$$\n$$${sFn}^2(\\alpha) = 1 - ${gFn}^2(\\alpha) = 1 - \\left(\\frac{${given}}{${den}}\\right)^2 = 1 - \\frac{${given * given}}{${den * den}} = \\frac{${sought * sought}}{${den * den}}$$\nComme $\\alpha$ est aigu, $${sFn}(\\alpha) > 0$ et $\\sqrt{${sought * sought}} = ${sought}$, $\\sqrt{${den * den}} = ${den}$ :\n$$${sFn}(\\alpha) = \\frac{${sought}}{${den}}$$`
      };
    }
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_G2() {
      const B = rnd(25, 65, [45]), BC = rnd(6, 15), r1 = (x) => Math.round(x * 10) / 10;
      const AB = BC * Math.cos(B * Math.PI / 180), AC = BC * Math.sin(B * Math.PI / 180);
      const v = { AB, AC, BC, ABC: B };
      return {
        type: 'relations', sujet: 'choisir cosinus ou sinus', intro: `Le triangle $ABC$ est rectangle en $A$, avec $BC = ${BC}$ cm et $\\widehat{ABC} = ${B}^\\circ$. ${nom()} calcule $AC$, arrondi au dixième.`, fausse: 1, v,
        lignes: [`$\\cos(\\widehat{ABC}) = \\dfrac{AC}{BC}$`, `$\\cos(${B}^\\circ) = ${fr('AC', BC)}$`, `$AC = ${BC} \\times \\cos(${B}^\\circ) \\approx ${dec(r1(AB))}$`],
        pourquoi: '$[AC]$ est le côté **opposé** à l\'angle $\\widehat{ABC}$ : le rapport « opposé sur hypoténuse » est le sinus.',
        correction: `$\\sin(${B}^\\circ) = ${fr('AC', BC)}$, donc $AC = ${BC} \\times \\sin(${B}^\\circ) \\approx ${dec(r1(AC))}$ cm.`,
        demande: 'Combien mesure $AC$, en centimètres ?\n\n*Arrondir au dixième.*', reponse: txt(r1(AC)), cible: 'AC', arrondi: 0.05,
        indice: 'Sur une figure, repère l\'hypoténuse, le côté adjacent et le côté opposé à l\'angle donné.', indice2: 'Le cosinus utilise le côté adjacent, le sinus utilise le côté opposé.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["G2"] = "16bca6";

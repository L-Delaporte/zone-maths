// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5G7(tier = 1, mastery = 0) {
    return this._h5_run('5G7', tier, mastery);
  },
_h5_triH(xA, o = {}) {
    const B = [60, 170], C = [260, 170], A = [xA, 40], H = [xA, 170];
    let s = '';
    const gauche = xA < B[0], droite = xA > C[0];
    if (gauche) s += this._h5_ln(xA - 10, 170, B[0], 170, { dash: '4 3', w: 1.2 });
    if (droite) s += this._h5_ln(C[0], 170, xA + 10, 170, { dash: '4 3', w: 1.2 });
    s += `<polygon points="${A.join(',')} ${B.join(',')} ${C.join(',')}" fill="rgba(37,99,235,0.08)" stroke="#1d4ed8" stroke-width="1.8"/>`;
    s += this._h5_tx(A[0], A[1] - 8, 'A') + (gauche ? this._h5_tx(B[0] + 2, B[1] + 16, 'B') : this._h5_tx(B[0] - 10, B[1] + 6, 'B')) + (droite ? this._h5_tx(C[0] - 2, C[1] + 16, 'C') : this._h5_tx(C[0] + 10, C[1] + 6, 'C'));
    const sq = (x, y, dir) => `<path d="M ${x + 9 * dir} ${y} L ${x + 9 * dir} ${y - 9} L ${x} ${y - 9}" fill="none" stroke="#334155" stroke-width="1"/>`;
    if (o.line === 'hauteur' || o.lab) { s += this._h5_ln(A[0], A[1], H[0], H[1], { dash: '5 3', stroke: '#dc2626', w: 1.6 }) + sq(H[0], H[1], xA > 160 ? -1 : 1) + this._h5_tx(H[0], H[1] + 16, 'H', { size: 11 }); }
    if (o.line === 'mediane') { const I = [(B[0] + C[0]) / 2, 170]; s += this._h5_ln(A[0], A[1], I[0], I[1], { stroke: '#dc2626', w: 1.6 }) + this._h5_tx(I[0], I[1] + 16, 'I', { size: 11 }); s += this._h5_ln((B[0] + I[0]) / 2, 165, (B[0] + I[0]) / 2, 175) + this._h5_ln((C[0] + I[0]) / 2, 165, (C[0] + I[0]) / 2, 175); }
    if (o.line === 'mediatrice') { const I = [(B[0] + C[0]) / 2, 170]; s += this._h5_ln(I[0], 190, I[0], 20, { stroke: '#dc2626', w: 1.6 }) + sq(I[0], 170, 1) + this._h5_tx(I[0] - 9, I[1] + 16, 'I', { size: 11 }); s += this._h5_ln((B[0] + I[0]) / 2, 165, (B[0] + I[0]) / 2, 175) + this._h5_ln((C[0] + I[0]) / 2, 165, (C[0] + I[0]) / 2, 175); }
    if (o.lab) {
      const hx = droite ? xA + 6 : gauche ? xA - 6 : xA + (xA > 160 ? -24 : 24);
      const bx = Math.abs(xA - 160) < 26 ? (xA < 160 ? xA + 60 : xA - 60) : 160;
      s += this._h5_tx(bx, 194, o.lab.base, { size: 12, fill: '#1d4ed8' }) + this._h5_tx(hx, 120, o.lab.h, { size: 12, fill: '#dc2626', anchor: droite ? 'start' : gauche ? 'end' : 'middle' });
      if (o.lab.side) {
        const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], M = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
        const dx = M[0] - G[0], dy = M[1] - G[1], n = Math.hypot(dx, dy) || 1;
        const off = droite ? -30 : 24;
        s += this._h5_tx(M[0] + off * dx / n, M[1] + off * dy / n + 4, o.lab.side, { size: 12 });
      }
    }
    return this._h5_svg(340, 205, s);
  },
_h5_paraFig(dx, lab) {
    const A = [40, 160], B = [220, 160], C = [220 + dx, 50], D = [40 + dx, 50], H = [D[0], 160];
    let s = `<polygon points="${A.join(',')} ${B.join(',')} ${C.join(',')} ${D.join(',')}" fill="rgba(16,185,129,0.1)" stroke="#047857" stroke-width="1.8"/>`;
    s += this._h5_ln(D[0], D[1], H[0], H[1], { dash: '5 3', stroke: '#dc2626', w: 1.6 }) + `<path d="M ${H[0] + 9} 160 L ${H[0] + 9} 151 L ${H[0]} 151" fill="none" stroke="#334155" stroke-width="1"/>`;
    s += this._h5_tx(A[0] - 10, A[1] + 6, 'A') + this._h5_tx(B[0] + 10, B[1] + 6, 'B') + this._h5_tx(C[0] + 10, C[1] - 2, 'C') + this._h5_tx(D[0] - 10, D[1] - 2, 'D') + this._h5_tx(H[0], 176, 'H', { size: 11 });
    s += this._h5_tx(130, 178, lab.base, { fill: '#047857' }) + this._h5_tx(H[0] + 26, 110, lab.h, { fill: '#dc2626' }) + this._h5_tx((B[0] + C[0]) / 2 + 30, 108, lab.side);
    return this._h5_svg(340, 190, s);
  },
_h5_cfg5G7() {
    const CONV = "**Unités d'aire** : chaque unité vaut $100$ fois l'unité immédiatement inférieure ($1\\text{ m}^2 = 100\\text{ dm}^2$). L'are vaut $1\\text{ dam}^2$ et l'hectare $1\\text{ hm}^2$.";
    const AIRES = "**Aires** : rectangle $L \\times \\ell$ ; triangle $\\dfrac{b \\times h}{2}$ ; parallélogramme $b \\times h$ ; disque $\\pi \\times R^2$.";
    return {
      old: [0, 0, 0, 0],
      h1: [],
      h2: [],
      h2def: [CONV, CONV, AIRES, AIRES],
      f: {
        1: ['aire_rect', 'aire_rect', 'aire_tri', 'disque_arr'],
        2: ['comp_maison', 'comp_trou', 'demi_disque', 'carre_disque', 'tri_retire'],
        3: ['conv1', 'conv2', 'unite_adaptee', 'aire_para', 'aire_mixte', 'comp_maison'],
        4: ['conv_ha', 'comparer', 'terrain', 'peinture', 'engrais', 'carre_disque']
      }
    };
  },
_h5_u5G7(i, ha) {
    if (ha && i === 4) return '\\text{ a}';
    if (ha && i === 5) return '\\text{ ha}';
    return `\\text{ ${['mm', 'cm', 'dm', 'm', 'dam', 'hm', 'km'][i]}}^2`;
  },
_h5_un5G7(i, ha) {
    if (ha && i === 4) return 'l\'are';
    if (ha && i === 5) return 'l\'hectare';
    return `le $\\text{${['mm', 'cm', 'dm', 'm', 'dam', 'hm', 'km'][i]}}^2$`;
  },
_h5_gen5G7(t, fam) {
    const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x), A = x => this._h5_a(x);
    const r6 = x => +(+x).toFixed(6);
    const CONV = "**Unités d'aire** : chaque unité vaut $100$ fois l'unité immédiatement inférieure. Pour passer à une unité plus petite, on multiplie par $100$ à chaque rang ; vers une unité plus grande, on divise.";
    const AIRES = "**Aires** : rectangle $L \\times \\ell$ ; triangle $\\dfrac{\\text{base} \\times \\text{hauteur}}{2}$ ; parallélogramme $\\text{base} \\times \\text{hauteur}$ ; disque $\\pi \\times R^2$.";
    const conv = (title, i, j, x, ha, defi) => {
      const d = i - j, res = r6(x * Math.pow(100, d)), ranks = Math.abs(d);
      const de = `${N(x)}${this._h5_u5G7(i, ha)}`, vers = this._h5_u5G7(j, ha);
      const op = d > 0 ? 'multiplie' : 'divise';
      const fact = ranks === 1 ? '$100$' : ranks === 2 ? '$100 \\times 100$' : '$100 \\times 100 \\times 100$';
      return this._h5_q({
        title,
        statement: `${defi || 'Compléter l\'égalité (donner le nombre seul) :'}\n$$${de} = \\ldots${vers}$$`,
        answer: A(res),
        hint1: d > 0 ? "On passe à une unité plus petite : le nombre obtenu sera plus grand. Compte les rangs qui séparent les deux unités dans le tableau de conversion." : "On passe à une unité plus grande : le nombre obtenu sera plus petit. Compte les rangs qui séparent les deux unités dans le tableau de conversion.",
        hint2: `De ${this._h5_un5G7(i, ha)} à ${this._h5_un5G7(j, ha)}, il y a ${ranks === 1 ? 'un rang' : ranks === 2 ? 'deux rangs' : 'trois rangs'} : on ${op} par ${fact}.`,
        solution: `**Étape 1** : de ${this._h5_un5G7(i, ha)} à ${this._h5_un5G7(j, ha)}, il y a ${ranks === 1 ? 'un rang' : ranks === 2 ? 'deux rangs' : 'trois rangs'} ; chaque rang compte pour $100$ : on ${op} par $${N(Math.pow(100, ranks))}$.\n**Étape 2** : $${de} = ${N(res)}${vers}$.\n**Conclusion** : le nombre manquant est $${N(res)}$.`,
        _v: { k: '5G7.conv', x, i, j }
      });
    };
    if (fam === 'conv1') {
      const i = R(0, 5), desc = Math.random() < 0.5;
      const [from, to] = desc ? [i + 1, i] : [i, i + 1];
      const x = desc ? this.randChoice([R(2, 60), R(11, 95) / 10, R(101, 999) / 100]) : this.randChoice([R(3, 99) * 100, R(15, 950), R(2, 9) * 10]);
      return conv('Convertir une aire (unités voisines)', from, to, x, false);
    }
    if (fam === 'conv2') {
      const ranks = this.randChoice([2, 2, 3]), i = R(0, 6 - ranks), desc = Math.random() < 0.5;
      const [from, to] = desc ? [i + ranks, i] : [i, i + ranks];
      const x = desc ? this.randChoice([R(2, 40), R(12, 95) / 10, R(101, 999) / 1000]) : this.randChoice([R(2, 95) * 1000, R(150, 9500), R(25, 999)]);
      return conv('Convertir une aire (plusieurs rangs)', from, to, x, false);
    }
    if (fam === 'conv_ha') {
      const [from, to] = this.randChoice([[5, 3], [4, 3], [3, 5], [3, 4], [5, 4], [4, 5]]);
      const x = from === 3 ? this.randChoice([R(2, 95) * 100, R(15, 99) * 1000, R(120, 990) * 10]) : from > to ? this.randChoice([R(2, 25), R(12, 95) / 10, R(101, 399) / 100]) : this.randChoice([R(3, 95) * 10, R(15, 450), R(2, 9)]);
      return conv('Ares et hectares', from, to, x, true);
    }
    if (fam === 'unite_adaptee') {
      const ITEMS = [
        ['la surface d\'un timbre-poste', 1], ['la surface de l\'écran d\'un téléphone', 1], ['la surface d\'une tête d\'épingle', 0],
        ['la surface d\'un grain de riz', 0], ['la surface au sol d\'une chambre', 3], ['la surface d\'un terrain de basket', 3],
        ['la surface d\'un pays comme la France', 6], ['la surface d\'une grande île comme la Corse', 6], ['la surface d\'un champ de blé', 5],
        ['la surface d\'une forêt de taille moyenne', 5], ['la surface d\'une salle de classe', 3]
      ];
      const k = R(0, ITEMS.length - 1), [obj, u] = ITEMS[k];
      const NM = { 0: 'le millimètre carré (mm²)', 1: 'le centimètre carré (cm²)', 3: 'le mètre carré (m²)', 5: 'l\'hectare (ha)', 6: 'le kilomètre carré (km²)' };
      return this._h5_mcq({
        title: 'Choisir une unité d\'aire adaptée',
        statement: `Quelle unité est la mieux adaptée pour exprimer **${obj}** ?`,
        hint1: 'Imagine un carré de 1 de côté dans chaque unité : lequel a une taille du même ordre que la surface proposée ?',
        hint2: 'Ordres de grandeur : $1\\text{ mm}^2$ est un tout petit point, $1\\text{ cm}^2$ la taille d\'un ongle, $1\\text{ m}^2$ un grand carreau, $1$ hectare un carré de $100$ m de côté (un terrain de football et demi), $1\\text{ km}^2$ un carré de $1\\,000$ m de côté.',
        solution: `On choisit l'unité qui donne un nombre ni trop grand ni trop petit.\n**Conclusion** : pour ${obj}, on utilise ${NM[u]}.`,
        _v: { k: '5G7.unite', k2: k }
      }, NM[u], this.shuffle(Object.keys(NM).filter(x => +x !== u).map(x => NM[x])));
    }
    if (fam === 'aire_rect') {
      const carre = Math.random() < 0.35, u = this.randChoice(['cm', 'm']);
      const L = carre ? this.randChoice([R(3, 15), R(15, 95) / 10]) : R(4, 18), l = carre ? L : this.randChoice([R(2, L - 1), R(15, 10 * L - 5) / 10]);
      const res = r6(L * l);
      return this._h5_q({
        title: carre ? 'Aire d\'un carré' : 'Aire d\'un rectangle',
        statement: carre ? `Un carré a des côtés de $${N(L)}$ ${u}.\n**Quelle est son aire, en ${u}² ?**` : `Un rectangle mesure $${N(L)}$ ${u} de longueur et $${N(l)}$ ${u} de largeur.\n**Quelle est son aire, en ${u}² ?**`,
        answer: A(res),
        hint1: carre ? 'L\'aire d\'un carré est le produit du côté par lui-même.' : 'L\'aire d\'un rectangle est le produit de sa longueur par sa largeur.',
        hint2: carre ? `Calcule $${N(L)} \\times ${N(L)}$.` : `Calcule $${N(L)} \\times ${N(l)}$.`,
        solution: `$\\mathcal{A} = ${N(L)} \\times ${N(l)} = ${N(res)}$.\n**Conclusion** : l'aire est $${N(res)}$ ${u}².`,
        _v: { k: '5G7.prod', a: L, b: l }
      });
    }
    if (fam === 'aire_tri') {
      const b = R(4, 14), h = this.randChoice([R(3, 12), R(25, 95) / 10]), side = Math.round(h) + R(1, 3);
      const res = r6(b * h / 2), xA = this.randChoice([R(90, 140), R(180, 230), R(275, 300)]);
      return this._h5_q({
        title: 'Aire d\'un triangle',
        statement: `Sur la figure (qui n'est pas en vraie grandeur), $BC = ${b}$ cm, $AH = ${N(h)}$ cm et $AC = ${side}$ cm ; $[AH]$ est la hauteur issue de $A$.\n**Quelle est l'aire du triangle $ABC$, en cm² ?**\n${this._h5_triH(xA, { lab: { base: `${b} cm`, h: `${A(h)} cm`, side: `${side} cm` } })}`,
        answer: A(res),
        hint1: 'Repère la base et la hauteur qui lui est perpendiculaire ; le côté oblique ne sert pas.',
        hint2: `La base est $[BC]$ et la hauteur relative à cette base est $[AH]$ : calcule $${b} \\times ${N(h)}$, puis divise par $2$.`,
        solution: `**Étape 1** : la hauteur $[AH]$ est relative à la base $[BC]$.\n**Étape 2** : $\\mathcal{A} = \\dfrac{BC \\times AH}{2} = \\dfrac{${b} \\times ${N(h)}}{2} = \\dfrac{${N(b * h)}}{2} = ${N(res)}$.\n**Conclusion** : l'aire du triangle est $${N(res)}$ cm² (la longueur $AC$ ne sert pas).`,
        _v: { k: '5G7.tri', b, h }
      });
    }
    if (fam === 'aire_para') {
      const b = this.randChoice([R(4, 12), R(45, 125) / 10]), h = R(3, 8), side = h + R(1, 3), dx = R(30, 70);
      const res = r6(b * h);
      return this._h5_q({
        title: 'Aire d\'un parallélogramme',
        statement: `Sur la figure (qui n'est pas en vraie grandeur), $ABCD$ est un parallélogramme avec $AB = ${N(b)}$ m, $BC = ${side}$ m et $DH = ${h}$ m.\n**Quelle est l'aire de $ABCD$, en m² ?**\n${this._h5_paraFig(dx, { base: `${A(b)} m`, h: `${h} m`, side: `${side} m` })}`,
        answer: A(res),
        hint1: 'L\'aire d\'un parallélogramme est le produit d\'une base par la hauteur qui lui est relative (perpendiculaire).',
        hint2: `$[DH]$ est la hauteur relative à la base $[AB]$ : calcule $${N(b)} \\times ${h}$.`,
        solution: `$\\mathcal{A} = AB \\times DH = ${N(b)} \\times ${h} = ${N(res)}$.\n**Conclusion** : l'aire est $${N(res)}$ m² (et non $${N(b)} \\times ${side}$ : $BC$ n'est pas une hauteur).`,
        _v: { k: '5G7.prod', a: b, b: h }
      });
    }
    if (fam === 'aire_mixte') {
      const shape = this.randChoice(['rect', 'tri', 'para']), bM = this.randChoice([R(12, 48) / 10, R(2, 5)]), hCm = 5 * R(8, 30);
      const enM = Math.random() < 0.5, bCm = r6(bM * 100), aCm = r6(bCm * hCm / (shape === 'tri' ? 2 : 1)), res = enM ? r6(aCm / 10000) : aCm;
      const nom = { rect: 'Un rectangle', tri: 'Un triangle', para: 'Un parallélogramme' }[shape];
      const dims = shape === 'rect' ? `mesure $${N(bM)}$ m de longueur et $${hCm}$ cm de largeur` : `a une base de $${N(bM)}$ m et une hauteur relative à cette base de $${hCm}$ cm`;
      const calc = shape === 'tri' ? `\\dfrac{${N(bCm)} \\times ${hCm}}{2}` : `${N(bCm)} \\times ${hCm}`;
      return this._h5_q({
        title: 'Aire avec des unités différentes',
        statement: `${nom} ${dims}.\n**Quelle est son aire, en ${enM ? 'm²' : 'cm²'} ?**`,
        answer: A(res),
        hint1: 'Les deux longueurs ne sont pas dans la même unité : convertis-les d\'abord dans la même unité de longueur.',
        hint2: `$${N(bM)}$ m $= ${N(bCm)}$ cm : calcule l'aire en cm²${enM ? ', puis convertis en m² (deux rangs dans le tableau)' : ''}.`,
        solution: `**Étape 1** : $${N(bM)}\\text{ m} = ${N(bCm)}\\text{ cm}$.\n**Étape 2** : $\\mathcal{A} = ${calc} = ${N(aCm)}\\text{ cm}^2$.${enM ? `\n**Étape 3** : $1\\text{ m}^2 = 10\\,000\\text{ cm}^2$, donc $${N(aCm)}\\text{ cm}^2 = ${N(res)}\\text{ m}^2$.` : ''}\n**Conclusion** : l'aire est $${N(res)}$ ${enM ? 'm²' : 'cm²'}.`,
        _v: { k: '5G7.mixte', shape, bM, hCm, enM }
      });
    }
    if (fam === 'composee' || fam === 'comp_maison' || fam === 'comp_trou') {
      const ty = fam === 'comp_maison' ? 'maison' : fam === 'comp_trou' ? 'trou' : this.randChoice(['maison', 'trou']), L = R(6, 14), l = R(4, L - 1);
      if (ty === 'maison') {
        const h = R(2, 6), res = r6(L * l + L * h / 2);
        const W = 200, H = 120 * l / L, T = 120 * h / L, x0 = 70, y0 = 30 + T;
        let s = `<polygon points="${x0},${y0} ${x0 + W},${y0} ${x0 + W},${y0 + H} ${x0},${y0 + H}" fill="rgba(14,116,144,0.1)" stroke="#0e7490" stroke-width="1.8"/>`;
        s += `<polygon points="${x0},${y0} ${x0 + W / 2},${y0 - T} ${x0 + W},${y0}" fill="rgba(234,88,12,0.12)" stroke="#c2410c" stroke-width="1.8"/>`;
        s += this._h5_ln(x0 + W / 2, y0 - T, x0 + W / 2, y0, { dash: '5 3', stroke: '#dc2626', w: 1.4 });
        s += this._h5_tx(x0 + W / 2, y0 + H + 16, `${L} m`, { fill: '#0e7490' }) + this._h5_tx(x0 + W + 8, y0 + H / 2 + 4, `${l} m`, { anchor: 'start', fill: '#0e7490' }) + this._h5_tx(x0 + W / 2 + 6, y0 - T / 2 + 4, `${h} m`, { anchor: 'start', fill: '#dc2626' });
        return this._h5_q({
          title: 'Aire d\'une figure composée (pignon de maison)',
          statement: `La façade d'une maison est formée d'un rectangle de $${L}$ m sur $${l}$ m, surmonté d'un triangle de même base et de hauteur $${h}$ m (figure qui n'est pas en vraie grandeur).\n**Quelle est l'aire de cette façade, en m² ?**\n${this._h5_svg(340, Math.round(y0 + H + 26), s)}`,
          answer: A(res),
          hint1: 'Découpe la façade en deux figures simples dont tu connais l\'aire, puis additionne.',
          hint2: `Le rectangle a pour aire $${L} \\times ${l}$ ; le triangle a pour base $${L}$ m et pour hauteur $${h}$ m.`,
          solution: `**Étape 1** : rectangle : $${L} \\times ${l} = ${L * l}\\text{ m}^2$.\n**Étape 2** : triangle : $\\dfrac{${L} \\times ${h}}{2} = ${N(L * h / 2)}\\text{ m}^2$.\n**Étape 3** : $${L * l} + ${N(L * h / 2)} = ${N(res)}$.\n**Conclusion** : la façade a une aire de $${N(res)}$ m².`,
          _v: { k: '5G7.comp', ty, L, l, h }
        });
      }
      const c = R(1, l - 2 > 1 ? l - 2 : 1) , res = L * l - c * c;
      const W = 200, H = 200 * l / L, cs = 200 * c / L, x0 = 70, y0 = 20;
      let s = `<rect x="${x0}" y="${y0}" width="${W}" height="${H.toFixed(1)}" fill="rgba(14,116,144,0.1)" stroke="#0e7490" stroke-width="1.8"/>`;
      s += `<rect x="${(x0 + W / 2 - cs / 2).toFixed(1)}" y="${(y0 + H / 2 - cs / 2).toFixed(1)}" width="${cs.toFixed(1)}" height="${cs.toFixed(1)}" fill="var(--bg-main, #ffffff)" stroke="#c2410c" stroke-width="1.6"/>`;
      s += this._h5_tx(x0 + W / 2, y0 + H + 16, `${L} m`, { fill: '#0e7490' }) + this._h5_tx(x0 + W + 8, y0 + H / 2 + 4, `${l} m`, { anchor: 'start', fill: '#0e7490' }) + this._h5_tx(x0 + W / 2, y0 + H / 2 - cs / 2 - 6, `${c} m`, { fill: '#c2410c' });
      return this._h5_q({
        title: 'Aire d\'une figure composée (partie retirée)',
        statement: `Une pelouse rectangulaire de $${L}$ m sur $${l}$ m entoure un bassin carré de $${c}$ m de côté (figure qui n'est pas en vraie grandeur).\n**Quelle est l'aire de la pelouse, en m² ?**\n${this._h5_svg(340, Math.round(y0 + H + 26), s)}`,
        answer: String(res),
        hint1: 'Calcule l\'aire du grand rectangle, puis enlève celle du bassin.',
        hint2: `Le grand rectangle a pour aire $${L} \\times ${l}$ et le bassin $${c} \\times ${c}$.`,
        solution: `**Étape 1** : grand rectangle : $${L} \\times ${l} = ${L * l}\\text{ m}^2$.\n**Étape 2** : bassin : $${c} \\times ${c} = ${c * c}\\text{ m}^2$.\n**Étape 3** : $${L * l} - ${c * c} = ${res}$.\n**Conclusion** : la pelouse a une aire de $${res}$ m².`,
        _v: { k: '5G7.comp', ty, L, l, c }
      });
    }
    if (fam === 'disque_arr') {
      const rayon = Math.random() < 0.5, r = R(2, 15), d = 2 * r, res = Math.round(Math.PI * r * r * 10) / 10;
      return this._h5_q({
        title: 'Aire d\'un disque (valeur arrondie)',
        statement: rayon ? `Calculer l'aire d'un disque de rayon $${r}$ cm.\n**Donner le résultat en cm², arrondi au dixième.**` : `Calculer l'aire d'un disque de diamètre $${d}$ cm.\n**Donner le résultat en cm², arrondi au dixième.**`,
        answer: A(res),
        hint1: rayon ? 'L\'aire d\'un disque se calcule avec le carré du rayon et le nombre $\\pi$ (touche de la calculatrice).' : 'Attention : la formule de l\'aire utilise le rayon, pas le diamètre.',
        hint2: rayon ? `Calcule $\\pi \\times ${r} \\times ${r}$ à la calculatrice, puis arrondis au dixième.` : `Le rayon est la moitié du diamètre : $R = ${d} \\div 2$. Calcule ensuite $\\pi \\times R \\times R$.`,
        solution: `${rayon ? '' : `**Étape 1** : $R = ${d} \\div 2 = ${r}$ cm.\n`}**Étape ${rayon ? 1 : 2}** : $\\mathcal{A} = \\pi \\times ${r}^2 = ${r * r}\\pi \\approx ${N(r6(Math.PI * r * r).toFixed(3))}$.\n**Conclusion** : l'aire est d'environ $${N(res)}$ cm².`,
        _v: { k: '5G7.disque', r }
      });
    }
    if (fam === 'comparer') {
      const base = this.shuffle([R(20, 45) * 100, R(46, 70) * 100, R(71, 95) * 100, R(3, 19) * 100]);
      const forms = this.shuffle([[3, false], [4, true], [5, true], [2, false]]);
      const parts = base.map((m2, i) => {
        const [u, ha] = forms[i], x = r6(m2 / Math.pow(100, u - 3));
        return { x, u, ha, txt: `$${N(x)}${this._h5_u5G7(u, ha)}$` };
      });
      const L = ['A', 'B', 'C', 'D'], best = base.indexOf(Math.max(...base));
      return this._h5_mcq({
        title: 'Comparer des aires exprimées dans des unités différentes',
        statement: `Quatre terrains ont pour aires :\n${parts.map((p, i) => `• terrain ${L[i]} : ${p.txt}`).join('\n')}\n**Quel terrain a la plus grande aire ?**`,
        hint1: 'On ne peut comparer des aires que dans la même unité : convertis-les toutes, par exemple en m².',
        hint2: 'Rappels : $1\\text{ dm}^2 = 0{,}01\\text{ m}^2$, $1$ are $= 100\\text{ m}^2$ et $1$ hectare $= 100$ ares.',
        solution: `On convertit tout en m² :\n${parts.map((p, i) => `• terrain ${L[i]} : ${p.txt} $= ${N(base[i])}\\text{ m}^2$`).join('\n')}\n**Conclusion** : le terrain ${L[best]} a la plus grande aire.`,
        _v: { k: '5G7.cmp', parts: parts.map(p => [p.x, p.u]) }
      }, `Le terrain ${L[best]}`, L.filter((x, i) => i !== best).map(x => `Le terrain ${x}`));
    }
    if (fam === 'terrain') {
      const L = 10 * R(12, 48), l = 10 * R(5, Math.min(25, L / 10 - 1)), m2 = L * l, ha = r6(m2 / 10000);
      return this._h5_q({
        title: 'Défi : la surface d\'un champ en hectares',
        statement: `Un agriculteur cultive un champ rectangulaire de $${L}$ m de long et $${l}$ m de large.\n**Quelle est l'aire de ce champ, en hectares ?**`,
        answer: A(ha),
        hint1: 'Calcule d\'abord l\'aire en m², puis convertis : un hectare est un carré de $100$ m de côté.',
        hint2: `L'aire en m² est $${L} \\times ${l}$ ; un hectare vaut $100 \\times 100$ m².`,
        solution: `**Étape 1** : $\\mathcal{A} = ${L} \\times ${l} = ${N(m2)}\\text{ m}^2$.\n**Étape 2** : $1\\text{ ha} = 10\\,000\\text{ m}^2$, donc $${N(m2)}\\text{ m}^2 = ${N(ha)}\\text{ ha}$.\n**Conclusion** : le champ mesure $${N(ha)}$ hectare${ha >= 2 ? 's' : ''}.`,
        _v: { k: '5G7.ha', L, l }
      });
    }
    if (fam === 'peinture') {
      const L = R(4, 9), H = this.randChoice([2.5, 3]), fa = this.randChoice([1, 1.2, 1.5]), fb = this.randChoice([1, 1.2]), pot = this.randChoice([5, 6, 8, 10]);
      const mur = r6(L * H), fen = r6(fa * fb), surf = r6(mur - fen);
      if (surf <= pot || Number.isInteger(r6(surf / pot))) return this._h5_gen5G7(t, fam);
      const nb = Math.ceil(surf / pot);
      return this._h5_q({
        title: 'Défi : peindre un mur',
        statement: `Un mur mesure $${L}$ m de long et $${N(H)}$ m de haut. Il est percé d'une fenêtre de $${N(fa)}$ m sur $${N(fb)}$ m, qui ne sera pas peinte. Un pot de peinture permet de couvrir $${pot}$ m².\n**Combien de pots faut-il acheter au minimum pour une couche ?**`,
        answer: String(nb),
        hint1: 'Calcule l\'aire à peindre (le mur moins la fenêtre), puis cherche combien de pots couvrent au moins cette aire.',
        hint2: `Aire du mur : $${L} \\times ${N(H)}$ ; aire de la fenêtre : $${N(fa)} \\times ${N(fb)}$. On ne peut acheter qu'un nombre entier de pots.`,
        solution: `**Étape 1** : mur : $${L} \\times ${N(H)} = ${N(mur)}\\text{ m}^2$ ; fenêtre : $${N(fa)} \\times ${N(fb)} = ${N(fen)}\\text{ m}^2$.\n**Étape 2** : aire à peindre : $${N(mur)} - ${N(fen)} = ${N(surf)}\\text{ m}^2$.\n**Étape 3** : $${N(surf)} \\div ${pot} \\approx ${N(r6((surf / pot).toFixed(2)))}$ ; ${nb - 1} pot${nb - 1 > 1 ? 's' : ''} ne suffi${nb - 1 > 1 ? 'sent' : 't'} pas, il faut arrondir à l'entier supérieur.\n**Conclusion** : il faut acheter $${nb}$ pots.`,
        _v: { k: '5G7.peint', L, H, fa, fb, pot }
      });
    }
    if (fam === 'carre_disque') {
      const c = R(6, 16), d = 2 * R(1, Math.floor((c - 2) / 2)), r = d / 2, res = Math.round((c * c - Math.PI * r * r) * 10) / 10;
      const W = 150, x0 = 95, y0 = 15, rr = W * r / c;
      let s = `<rect x="${x0}" y="${y0}" width="${W}" height="${W}" fill="rgba(14,116,144,0.1)" stroke="#0e7490" stroke-width="1.8"/>`;
      s += `<circle cx="${x0 + W / 2}" cy="${y0 + W / 2}" r="${rr.toFixed(1)}" fill="var(--bg-main, #ffffff)" stroke="#c2410c" stroke-width="1.6"/>`;
      s += this._h5_ln(x0 + W / 2 - rr, y0 + W / 2, x0 + W / 2 + rr, y0 + W / 2, { stroke: '#c2410c', w: 1.2 });
      s += this._h5_tx(x0 + W / 2, y0 + W / 2 - 6, `${d} cm`, { fill: '#c2410c', size: 11 }) + this._h5_tx(x0 + W / 2, y0 + W + 16, `${c} cm`, { fill: '#0e7490' });
      return this._h5_q({
        title: 'Aire d\'une figure composée (carré percé)',
        statement: `Une plaque carrée de $${c}$ cm de côté est percée en son centre d'un trou rond de $${d}$ cm de diamètre (figure qui n'est pas en vraie grandeur).\n**Quelle est l'aire de la plaque, en cm², arrondie au dixième ?**\n${this._h5_svg(340, y0 + W + 26, s)}`,
        answer: A(res),
        hint1: 'Calcule l\'aire du carré, puis enlève celle du disque. N\'arrondis qu\'à la fin.',
        hint2: `Le carré a pour aire $${c} \\times ${c}$ ; le trou a pour rayon $${d} \\div 2$ cm.`,
        solution: `**Étape 1** : carré : $${c} \\times ${c} = ${c * c}\\text{ cm}^2$.\n**Étape 2** : rayon du trou : $${d} \\div 2 = ${r}$ cm ; disque : $\\pi \\times ${r}^2 = ${r * r}\\pi \\approx ${N(r6((Math.PI * r * r).toFixed(3)))}\\text{ cm}^2$.\n**Étape 3** : $${c * c} - ${N(r6((Math.PI * r * r).toFixed(3)))} \\approx ${N(res)}$.\n**Conclusion** : la plaque a une aire d'environ $${N(res)}$ cm².`,
        _v: { k: '5G7.cd', c, d }
      });
    }
    if (fam === 'tri_retire') {
      const L = R(6, 14), l = R(4, L - 1), a = R(2, L - 2), b = R(2, l - 1), res = r6(L * l - a * b / 2);
      const W = 200, H = 200 * l / L, x0 = 70, y0 = 15, ax = W * a / L, by = H * b / l;
      let s = `<polygon points="${x0},${y0} ${(x0 + W - ax).toFixed(1)},${y0} ${x0 + W},${(y0 + by).toFixed(1)} ${x0 + W},${(y0 + H).toFixed(1)} ${x0},${(y0 + H).toFixed(1)}" fill="rgba(14,116,144,0.1)" stroke="#0e7490" stroke-width="1.8"/>`;
      s += `<polygon points="${(x0 + W - ax).toFixed(1)},${y0} ${x0 + W},${y0} ${x0 + W},${(y0 + by).toFixed(1)}" fill="none" stroke="#c2410c" stroke-width="1.2" stroke-dasharray="4 3"/>`;
      s += this._h5_tx(x0 + W / 2, y0 + H + 16, `${L} m`, { fill: '#0e7490' }) + this._h5_tx(x0 - 6, y0 + H / 2 + 4, `${l} m`, { anchor: 'end', fill: '#0e7490' });
      s += this._h5_tx(x0 + W - ax / 2, y0 - 4, `${a} m`, { fill: '#c2410c', size: 11 }) + this._h5_tx(x0 + W + 6, y0 + by / 2 + 4, `${b} m`, { anchor: 'start', fill: '#c2410c', size: 11 });
      return this._h5_q({
        title: 'Aire d\'une figure composée (coin retiré)',
        statement: `Un jardin a la forme d'un rectangle de $${L}$ m sur $${l}$ m dont on a retiré un coin : un triangle rectangle dont les côtés de l'angle droit mesurent $${a}$ m et $${b}$ m (en pointillés sur la figure, qui n'est pas en vraie grandeur).\n**Quelle est l'aire du jardin, en m² ?**\n${this._h5_svg(340, Math.round(y0 + H + 26), s)}`,
        answer: A(res),
        hint1: 'Calcule l\'aire du rectangle entier, puis enlève celle du triangle retiré.',
        hint2: `Le rectangle a pour aire $${L} \\times ${l}$ ; dans le triangle rectangle, les côtés de l'angle droit servent de base et de hauteur.`,
        solution: `**Étape 1** : rectangle : $${L} \\times ${l} = ${L * l}\\text{ m}^2$.\n**Étape 2** : triangle : $\\dfrac{${a} \\times ${b}}{2} = ${N(a * b / 2)}\\text{ m}^2$.\n**Étape 3** : $${L * l} - ${N(a * b / 2)} = ${N(res)}$.\n**Conclusion** : le jardin a une aire de $${N(res)}$ m².`,
        _v: { k: '5G7.tr', L, l, a, b }
      });
    }
    if (fam === 'demi_disque') {
      const l = 2 * R(2, 6), L = R(l + 2, 20), r = l / 2, res = Math.round((L * l + Math.PI * r * r / 2) * 10) / 10;
      const W = 180, H = 180 * l / L, x0 = 40, y0 = 20, rr = H / 2;
      let s = `<path d="M ${x0 + W} ${y0} A ${rr.toFixed(1)} ${rr.toFixed(1)} 0 0 1 ${x0 + W} ${(y0 + H).toFixed(1)}" fill="rgba(234,88,12,0.12)" stroke="#c2410c" stroke-width="1.8"/>`;
      s += `<rect x="${x0}" y="${y0}" width="${W}" height="${H.toFixed(1)}" fill="rgba(14,116,144,0.1)" stroke="#0e7490" stroke-width="1.8"/>`;
      s += this._h5_tx(x0 + W / 2, y0 + H + 16, `${L} m`, { fill: '#0e7490' }) + this._h5_tx(x0 - 6, y0 + H / 2 + 4, `${l} m`, { anchor: 'end', fill: '#0e7490' });
      return this._h5_q({
        title: 'Aire d\'une figure composée (bassin arrondi)',
        statement: `Un bassin est formé d'un rectangle de $${L}$ m sur $${l}$ m, prolongé par un demi-disque de diamètre $${l}$ m (figure qui n'est pas en vraie grandeur).\n**Quelle est l'aire du bassin, en m², arrondie au dixième ?**\n${this._h5_svg(300, Math.round(y0 + H + 26), s)}`,
        answer: A(res),
        hint1: 'Additionne l\'aire du rectangle et celle du demi-disque, qui est la moitié de l\'aire d\'un disque. N\'arrondis qu\'à la fin.',
        hint2: `Le rayon du demi-disque est $${l} \\div 2$ m ; son aire vaut $\\dfrac{\\pi \\times R^2}{2}$.`,
        solution: `**Étape 1** : rectangle : $${L} \\times ${l} = ${L * l}\\text{ m}^2$.\n**Étape 2** : rayon $R = ${l} \\div 2 = ${r}$ m ; demi-disque : $\\dfrac{\\pi \\times ${r}^2}{2} = ${N(r * r / 2)}\\pi \\approx ${N(r6((Math.PI * r * r / 2).toFixed(3)))}\\text{ m}^2$.\n**Étape 3** : $${L * l} + ${N(r6((Math.PI * r * r / 2).toFixed(3)))} \\approx ${N(res)}$.\n**Conclusion** : le bassin a une aire d'environ $${N(res)}$ m².`,
        _v: { k: '5G7.demi', L, l }
      });
    }
    const L = 5 * R(4, 16), l = 5 * R(2, Math.min(10, L / 5 - 1)), dose = this.randChoice([2, 3, 4, 5]), ares = r6(L * l / 100), kg = r6(ares * dose);
    return this._h5_q({
      title: 'Défi : de l\'engrais à l\'are',
      statement: `Pour entretenir une pelouse, on répand $${dose}$ kg d'engrais par are. La pelouse est un rectangle de $${L}$ m sur $${l}$ m.\n**Quelle masse d'engrais faut-il, en kg ?**`,
      answer: A(kg),
      hint1: 'Calcule l\'aire de la pelouse en m², convertis-la en ares, puis utilise la dose par are.',
      hint2: `L'aire est $${L} \\times ${l}$ m², et un are vaut $100$ m².`,
      solution: `**Étape 1** : $\\mathcal{A} = ${L} \\times ${l} = ${N(L * l)}\\text{ m}^2$.\n**Étape 2** : $1\\text{ a} = 100\\text{ m}^2$, donc $${N(L * l)}\\text{ m}^2 = ${N(ares)}\\text{ a}$.\n**Étape 3** : $${N(ares)} \\times ${dose} = ${N(kg)}$.\n**Conclusion** : il faut $${N(kg)}$ kg d'engrais.`,
      _v: { k: '5G7.engrais', L, l, dose }
    });
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5G7() {
      const b = rnd(5, 12), h = rnd(2, 6), c = h + rnd(1, 3);
      if (Math.random() < 0.5) {
        return {
          type: 'relations', sujet: 'aire d\'un parallélogramme', intro: `Un parallélogramme a un côté de $${b}$ cm, un autre de $${c}$ cm, et la hauteur relative au côté de $${b}$ cm mesure $${h}$ cm. ${nom()} calcule son aire.`, fausse: 1,
          lignes: [{ t: `L'aire est le produit de deux côtés : $\\mathcal{A} = ${b} \\times ${c}$.`, c: `${b}*${c} = ${b * h}` }, { t: `$\\mathcal{A} = ${b * c}$ cm²`, c: `${b * c} = ${b * h}` }],
          pourquoi: 'L\'aire d\'un parallélogramme est le produit d\'un côté par la **hauteur** qui lui correspond.',
          correction: `$\\mathcal{A} = ${b} \\times ${h} = ${b * h}$ cm².`,
          demande: 'Quelle est l\'aire, en cm² ?', reponse: b * h, cible: `${b}*${h}`,
          indice: 'Découpe un triangle d\'un côté et recolle-le de l\'autre : quel rectangle obtiens-tu ?', indice2: 'La hauteur est perpendiculaire au côté choisi.'
        };
      }
      const S = b * h;
      return {
        type: 'relations', sujet: 'convertir une aire', intro: `Un rectangle mesure $${b}$ cm sur $${h}$ cm. ${nom()} donne son aire en dm².`, fausse: 2,
        lignes: [{ t: `$${b} \\times ${h} = ${S}$ : l'aire est $${S}$ cm².`, c: `${b}*${h} = ${S}` }, { t: `$1$ dm $= 10$ cm, donc $${S}$ cm² $= ${dec(S / 10)}$ dm².`, c: `${S / 10} = ${S / 100}` }],
        pourquoi: 'Un carré de $1$ dm de côté contient $10 \\times 10 = 100$ carrés de $1$ cm de côté : $1$ dm² $= 100$ cm².',
        correction: `$${S}$ cm² $= ${dec(S / 100)}$ dm².`,
        demande: 'Quelle est l\'aire, en dm² ?', reponse: txt(S / 100), cible: `${S}/100`,
        indice: 'Dessine un carré de $1$ dm de côté et quadrille-le en centimètres.', indice2: 'Combien de cm² y a-t-il dans $1$ dm² ?'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5G7"] = "4b2ba2";

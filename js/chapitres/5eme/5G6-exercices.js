// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5G6(tier = 1, mastery = 0) {
    return this._h5_run('5G6', tier, mastery);
  },
_h5_old5G6(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['rect_area', 'rect_perim', 'square_area', 'square_perim', 'volume_pave', 'prisme_faces']);
      if (subType === 'rect_area') {
        const L = this.randInt(5, 11);
        const l = this.randInt(2, 5);
        const aire = L * l;
        return {
          chapterId: '5G6',
          tier: 1,
          title: "Aire d'un rectangle",
          statement: `Calculer l'aire d'un rectangle de longueur $L = ${L}\\text{ cm}$ et de largeur $l = ${l}\\text{ cm}$ (en $\\text{cm}^2$).`,
          type: "exact",
          answer: String(aire),
          hint1: "Formule : $\\mathcal{A} = L \\times l$.",
          solution: `$$\\mathcal{A} = ${L} \\times ${l} = ${aire}\\text{ cm}^2$$`
        };
      } else if (subType === 'rect_perim') {
        const L = this.randInt(5, 11);
        const l = this.randInt(2, 5);
        const perim = 2 * (L + l);
        return {
          chapterId: '5G6',
          tier: 1,
          title: "Périmètre d'un rectangle",
          statement: `Calculer le périmètre d'un rectangle de longueur $L = ${L}\\text{ cm}$ et de largeur $l = ${l}\\text{ cm}$ (en cm).`,
          type: "exact",
          answer: String(perim),
          hint1: "Formule : $\\mathcal{P} = 2 \\times (L + l)$.",
          solution: `$$\\mathcal{P} = 2 \\times (${L} + ${l}) = 2 \\times ${L + l} = ${perim}\\text{ cm}$$`
        };
      } else if (subType === 'square_area') {
        const c = this.randInt(3, 10);
        const aire = c * c;
        return {
          chapterId: '5G6',
          tier: 1,
          title: "Aire d'un carré",
          statement: `Calculer l'aire d'un carré dont le côté mesure $c = ${c}\\text{ cm}$ (en $\\text{cm}^2$).`,
          type: "exact",
          answer: String(aire),
          hint1: "Formule : $\\mathcal{A} = c^2 = c \\times c$.",
          solution: `$$\\mathcal{A} = ${c} \\times ${c} = ${aire}\\text{ cm}^2$$`
        };
      } else if (subType === 'square_perim') {
        const c = this.randInt(3, 12);
        const perim = 4 * c;
        return {
          chapterId: '5G6',
          tier: 1,
          title: "Périmètre d'un carré",
          statement: `Calculer le périmètre d'un carré dont le côté mesure $c = ${c}\\text{ cm}$ (en cm).`,
          type: "exact",
          answer: String(perim),
          hint1: "Formule : $\\mathcal{P} = 4 \\times c$.",
          solution: `$$\\mathcal{P} = 4 \\times ${c} = ${perim}\\text{ cm}$$`
        };
      } else if (subType === 'volume_pave') {
        const L = this.randInt(4, 9);
        const l = this.randInt(2, 5);
        const h = this.randInt(2, 6);
        const vol = L * l * h;
        return {
          chapterId: '5G6',
          tier: 1,
          title: "Volume d'un pavé droit",
          statement: `Calculer le volume d'un pavé droit (boîte rectangulaire) de longueur $L = ${L}\\text{ cm}$, largeur $l = ${l}\\text{ cm}$ et hauteur $h = ${h}\\text{ cm}$ (en $\\text{cm}^3$).`,
          type: "exact",
          answer: String(vol),
          hint1: "La formule du volume d'un pavé droit est $V = L \\times l \\times h$.",
          solution: `$$V = ${L} \\times ${l} \\times ${h} = ${vol}\\text{ cm}^3$$`
        };
      } else {
        const sides = this.randChoice([3, 4, 5, 6]);
        const polyName = { 3: 'triangle', 4: 'quadrilatère', 5: 'pentagone (5 côtés)', 6: 'hexagone (6 côtés)' }[sides];
        return {
          chapterId: '5G6',
          tier: 1,
          title: "Faces latérales d'un prisme droit",
          statement: `Un prisme droit a pour base un ${polyName}.\n**Combien de faces latérales rectangulaires possède-t-il ?**`,
          type: "exact",
          answer: String(sides),
          hint1: "Un prisme droit a autant de faces latérales que sa base compte de côtés.",
          solution: `La base a ${sides} côtés, donc le prisme possède exactement **${sides}** faces latérales rectangulaires (et 2 bases identiques, soit ${sides + 2} faces au total).`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['triangle_right', 'triangle_any', 'square_from_perim', 'rect_width', 'volume_prisme']);
      if (subType === 'triangle_right') {
        const a = this.randInt(4, 10);
        const b = this.randInt(3, 8);
        const aire = (a * b) / 2;
        return {
          chapterId: '5G6',
          tier: 2,
          title: "Aire d'un triangle rectangle",
          statement: `Calculer l'aire d'un triangle rectangle dont les côtés de l'angle droit mesurent $a = ${a}\\text{ cm}$ et $b = ${b}\\text{ cm}$ (en $\\text{cm}^2$).`,
          type: "exact",
          answer: String(aire),
          hint1: "Formule : $\\mathcal{A} = \\frac{a \\times b}{2}$.",
          solution: `$$\\mathcal{A} = \\frac{${a} \\times ${b}}{2} = \\frac{${a * b}}{2} = ${aire}\\text{ cm}^2$$`
        };
      } else if (subType === 'triangle_any') {
        const b = this.randChoice([6, 8, 10, 12]);
        const h = this.randInt(3, 7);
        const aire = (b * h) / 2;
        return {
          chapterId: '5G6',
          tier: 2,
          title: "Aire d'un triangle (Base et Hauteur)",
          statement: `Calculer l'aire d'un triangle de base $b = ${b}\\text{ cm}$ et de hauteur relative $h = ${h}\\text{ cm}$ (en $\\text{cm}^2$).`,
          type: "exact",
          answer: String(aire),
          hint1: "Formule : $\\mathcal{A} = \\frac{\\text{base} \\times \\text{hauteur}}{2}$.",
          solution: `$$\\mathcal{A} = \\frac{${b} \\times ${h}}{2} = \\frac{${b * h}}{2} = ${aire}\\text{ cm}^2$$`
        };
      } else if (subType === 'square_from_perim') {
        const c = this.randInt(4, 12);
        const perim = 4 * c;
        return {
          chapterId: '5G6',
          tier: 2,
          title: "Côté d'un carré connaissant son périmètre",
          statement: `Le périmètre d'un carré mesure $\\mathcal{P} = ${perim}\\text{ cm}$.\n**Quelle est la longueur de son côté en cm ?**`,
          type: "exact",
          answer: String(c),
          hint1: "Un carré a 4 côtés de même longueur : $c = \\frac{\\mathcal{P}}{4}$.",
          solution: `$$c = \\frac{${perim}}{4} = ${c}\\text{ cm}$$`
        };
      } else if (subType === 'volume_prisme') {
        const B = this.randInt(12, 35);
        const h = this.randInt(4, 12);
        const vol = B * h;
        return {
          chapterId: '5G6',
          tier: 2,
          title: "Volume d'un prisme droit : V = B × h",
          statement: `Un prisme droit a une base d'aire $\\mathcal{B} = ${B}\\text{ cm}^2$ et une hauteur $h = ${h}\\text{ cm}$.\n**Calculer le volume de ce prisme droit en $\\text{cm}^3$ :**`,
          type: "exact",
          answer: String(vol),
          hint1: "Formule générale du prisme droit : $V = \\text{Aire de la base} \\times \\text{hauteur} = \\mathcal{B} \\times h$.",
          solution: `$$V = \\mathcal{B} \\times h = ${B} \\times ${h} = ${vol}\\text{ cm}^3$$`
        };
      } else {
        const l = this.randInt(3, 6);
        const L = this.randInt(7, 12);
        const aire = L * l;
        return {
          chapterId: '5G6',
          tier: 2,
          title: "Largeur d'un rectangle connaissant son aire",
          statement: `Un rectangle a une aire de $\\mathcal{A} = ${aire}\\text{ cm}^2$ et une longueur $L = ${L}\\text{ cm}$.\n**Quelle est sa largeur $l$ en cm ?**`,
          type: "exact",
          answer: String(l),
          hint1: "Formule inverse : $l = \\frac{\\mathcal{A}}{L}$.",
          solution: `$$l = \\frac{${aire}}{${L}} = ${l}\\text{ cm}$$`
        };
      }
    } else if (t === 3) {
      const subType = this.randChoice(['disk_area', 'circle_perim_r', 'circle_perim_d', 'volume_cylindre', 'conversion_volume']);
      if (subType === 'disk_area') {
        const r = this.randInt(3, 9);
        const coeff = r * r;
        return {
          chapterId: '5G6',
          tier: 3,
          title: "Aire exacte d'un disque",
          statement: `Calculer la valeur exacte de l'aire d'un disque de rayon $R = ${r}\\text{ cm}$.\nDonner la réponse sous la forme $n\\pi\\text{ cm}^2$ (saisir uniquement le nombre $n$).`,
          type: "exact",
          answer: String(coeff),
          hint1: "Formule : $\\mathcal{A} = \\pi \\times R^2$. Calcule $R^2$.",
          solution: `$$\\mathcal{A} = \\pi \\times ${r}^2 = ${coeff}\\pi\\text{ cm}^2$$`
        };
      } else if (subType === 'circle_perim_r') {
        const r = this.randInt(3, 10);
        const coeff = 2 * r;
        return {
          chapterId: '5G6',
          tier: 3,
          title: "Périmètre exact d'un cercle (Rayon)",
          statement: `Calculer la valeur exacte du périmètre d'un cercle de rayon $R = ${r}\\text{ cm}$.\nDonner la réponse sous la forme $k\\pi\\text{ cm}$ (saisir uniquement le nombre $k$).`,
          type: "exact",
          answer: String(coeff),
          hint1: "Formule : $\\mathcal{P} = 2 \\times \\pi \\times R = (2 \\times R)\\pi$.",
          solution: `$$\\mathcal{P} = 2 \\times \\pi \\times ${r} = ${coeff}\\pi\\text{ cm}$$`
        };
      } else if (subType === 'volume_cylindre') {
        const r = this.randInt(2, 6);
        const h = this.randInt(3, 10);
        const coeff = r * r * h;
        return {
          chapterId: '5G6',
          tier: 3,
          title: "Volume exact d'un cylindre de révolution",
          statement: `Calculer le volume exact d'un cylindre de révolution de rayon $R = ${r}\\text{ cm}$ et de hauteur $h = ${h}\\text{ cm}$.\nDonner la réponse sous la forme $k\\pi\\text{ cm}^3$ (saisir uniquement le nombre $k$).`,
          type: "exact",
          answer: String(coeff),
          hint1: "Formule : $V = \\pi \\times R^2 \\times h$. Calcule $R^2 \\times h$.",
          solution: `$$V = \\pi \\times ${r}^2 \\times ${h} = \\pi \\times ${r * r} \\times ${h} = ${coeff}\\pi\\text{ cm}^3$$`
        };
      } else if (subType === 'conversion_volume') {
        const isLitreToDm3 = Math.random() < 0.5;
        if (isLitreToDm3) {
          const val = this.randChoice([3, 7, 12, 25, 50, 120]);
          return {
            chapterId: '5G6',
            tier: 3,
            title: "Conversion de volume : dm³ et Litres",
            statement: `Combien de litres ($\\text{L}$) contient un volume de $${val}\\text{ dm}^3$ ?`,
            type: "exact",
            answer: String(val),
            hint1: "Rappel fondamental : $1\\text{ dm}^3 = 1\\text{ L}$.",
            solution: `Comme $1\\text{ dm}^3 = 1\\text{ L}$, alors $${val}\\text{ dm}^3 = ${val}\\text{ L}$.`
          };
        } else {
          const m3 = this.randInt(2, 8);
          const ans = m3 * 1000;
          return {
            chapterId: '5G6',
            tier: 3,
            title: "Conversion de volume : m³ en Litres",
            statement: `Un réservoir a une contenance de $${m3}\\text{ m}^3$.\n**Combien de litres ($\\text{L}$) cela représente-t-il ?**`,
            type: "exact",
            answer: String(ans),
            hint1: "Rappel : $1\\text{ m}^3 = 1000\\text{ dm}^3 = 1000\\text{ L}$.",
            solution: `$$${m3}\\text{ m}^3 = ${m3} \\times 1000\\text{ L} = ${ans}\\text{ L}$$`
          };
        }
      } else {
        const d = this.randInt(4, 14);
        return {
          chapterId: '5G6',
          tier: 3,
          title: "Périmètre exact d'un cercle (Diamètre)",
          statement: `Calculer la valeur exacte du périmètre d'un cercle de diamètre $D = ${d}\\text{ cm}$.\nDonner la réponse sous la forme $k\\pi\\text{ cm}$ (saisir uniquement le nombre $k$).`,
          type: "exact",
          answer: String(d),
          hint1: "Formule avec le diamètre : $\\mathcal{P} = \\pi \\times D = D\\pi$.",
          solution: `$$\\mathcal{P} = \\pi \\times ${d} = ${d}\\pi\\text{ cm}$$`
        };
      }
    } else {
      const L = this.randInt(12, 18);
      const l = this.randInt(8, 12);
      const aCoin = this.randInt(3, 6);
      const bCoin = this.randChoice([2, 4, 6]);
      const aireRect = L * l;
      const aireCoin = (aCoin * bCoin) / 2;
      const aireRestante = aireRect - aireCoin;
      return {
        chapterId: '5G6',
        tier: 4,
        title: "Défi : Aire d'une surface complexe par soustraction",
        statement: `Une plaque métallique a la forme d'un rectangle de dimensions $L = ${L}\\text{ cm}$ et $l = ${l}\\text{ cm}$.\nOn découpe à l'un de ses angles un coin triangulaire rectangle dont les côtés de l'angle droit mesurent $${aCoin}\\text{ cm}$ et $${bCoin}\\text{ cm}$.\n\n**Calculer l'aire restante de la plaque métallique en $\\text{cm}^2$.**`,
        type: "exact",
        answer: String(aireRestante),
        hint1: `1. Calcule l'aire du rectangle plein : $${L} \\times ${l} = ${aireRect}\\text{ cm}^2$.\n2. Calcule l'aire du coin découpé : $\\frac{${aCoin} \\times ${bCoin}}{2} = ${aireCoin}\\text{ cm}^2$.\n3. Fais la soustraction.`,
        solution: `1. Aire du rectangle initial :\n$$\\mathcal{A}_{\\text{rectangle}} = ${L} \\times ${l} = ${aireRect}\\text{ cm}^2$$\n2. Aire du triangle découpé :\n$$\\mathcal{A}_{\\text{triangle}} = \\frac{${aCoin} \\times ${bCoin}}{2} = ${aireCoin}\\text{ cm}^2$$\n3. Aire finale restante :\n$$\\mathcal{A}_{\\text{restante}} = ${aireRect} - ${aireCoin} = ${aireRestante}\\text{ cm}^2$$`
      };
    }
  },
_h5_cfg5G6() {
    const VOL = "**Volumes** : pavé droit $V = L \\times \\ell \\times h$ ; prisme droit $V = \\mathcal{B} \\times h$ ($\\mathcal{B}$ = aire d'une base) ; cylindre de révolution $V = \\pi \\times r^2 \\times h$.";
    const CONV = "**Conversions** : $1\\text{ m}^3 = 1\\,000\\text{ dm}^3$, $1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$ ; $1\\text{ dm}^3 = 1\\text{ L}$ et $1\\text{ cm}^3 = 1\\text{ mL}$.";
    const CER = "**Cercle et disque** : périmètre du cercle $\\mathcal{P} = 2 \\times \\pi \\times r = \\pi \\times D$ ; aire du disque $\\mathcal{A} = \\pi \\times r^2$.";
    return {
      old: [2, 2, 3, 1],
      ban: /Périmètre d'un rectangle|Aire d'un carré|Aire d'un rectangle|Périmètre d'un carré|Largeur d'un rectangle|Côté d'un carré/,
      h1: [
        [/Faces latérales/, "Compte les côtés du polygone de base : chaque côté porte une face latérale."],
        [/Volume d'un pavé/, "Multiplie les trois dimensions du pavé."],
        [/Aire d'un triangle rectangle/, "Les côtés de l'angle droit sont une base et la hauteur associée : n'oublie pas de diviser par 2."],
        [/Volume d'un prisme/, "Multiplie l'aire de la base par la hauteur du prisme."],
        [/Aire d'un triangle \(Base/, "Multiplie la base par la hauteur, puis divise par 2."],
        [/Périmètre exact d'un cercle \(Rayon\)/, "Le périmètre vaut 2 fois π fois le rayon : calcule le nombre qui multiplie π."],
        [/Périmètre exact d'un cercle \(Diamètre\)/, "Le périmètre vaut π fois le diamètre."],
        [/Aire exacte d'un disque/, "Élève le rayon au carré : c'est le nombre qui multiplie π."],
        [/Volume exact d'un cylindre/, "Calcule l'aire de la base (un disque), puis multiplie par la hauteur ; garde π dans l'écriture."],
        [/m³ en Litres/, "Passe par les décimètres cubes : un litre est un décimètre cube."],
        [/dm³ et Litres/, "Un litre et un décimètre cube représentent le même volume."],
        [/surface complexe/, "Calcule l'aire du rectangle entier, puis retire l'aire du coin découpé."]
      ],
      h2: [
        [/Conversion|Litres/, CONV],
        [/cercle|disque/, CER],
        [/Aire d'un triangle|surface/, "**Aire d'un triangle** : $\\mathcal{A} = \\dfrac{\\text{base} \\times \\text{hauteur}}{2}$ ; aire du rectangle : $L \\times \\ell$."],
        [/Faces latérales/, "**Prisme droit** : deux bases superposables (polygones) et des faces latérales rectangulaires, une par côté de la base."]
      ],
      h2def: [VOL, VOL, VOL, VOL],
      f: {
        1: ['elements_prisme', 'conv_simple', 'reconnaitre_solide', 'aire_disque_exact', 'aire_disque_formule', 'persp_reconnaitre', 'persp_regles'],
        2: ['prisme_tri_volume', 'conv_vol', 'patron_prisme', 'aire_disque_diam', 'persp_fuyante', 'persp_completer'],
        3: ['cylindre_arrondi', 'capacite_pave', 'patron_cylindre', 'aire_couronne', 'rayon_depuis_aire', 'persp_volume'],
        4: ['remplissage', 'hauteur_prisme', 'comparaison_volumes']
      }
    };
  },
_h5_perspPave(L, H, dx, dy, s) {
    const v = p => [p[0] + s * dx, p[1] + dy], F = [[0, 0], [L, 0], [L, H], [0, H]];
    return {
      pts: F.concat(F.map(v)), av: [0, 1, 2, 3], cache: s > 0 ? 4 : 5,
      ar: [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]]
    };
  },
_h5_perspPaveProp(L, H, d, s) {
    const e = Math.min(150 / L, 110 / H);
    return this._h5_perspPave(Math.round(L * e), Math.round(H * e), d, d, s);
  },
_h5_perspPrisme(b, c, h, dx, dy, s) {
    const v = p => [p[0] + s * dx, p[1] + dy], F = [[0, 0], [b, 0], [c, h]];
    return {
      pts: F.concat(F.map(v)), av: [0, 1, 2], cache: s > 0 ? 3 : 4,
      ar: [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3], [0, 3], [1, 4], [2, 5]]
    };
  },
_h5_perspFig(S, o = {}) {
    const m = o.noms ? 22 : 10, xs = S.pts.map(p => p[0]), ys = S.pts.map(p => p[1]);
    const x0 = Math.min(...xs), y1 = Math.max(...ys);
    const W = Math.ceil(Math.max(...xs) - x0 + 2 * m), H = Math.ceil(y1 - Math.min(...ys) + 2 * m);
    const P = S.pts.map(p => [p[0] - x0 + m, y1 - p[1] + m]);
    let inner = `<polygon points="${S.av.map(i => P[i][0].toFixed(1) + ',' + P[i][1].toFixed(1)).join(' ')}" fill="rgba(37, 99, 235, 0.13)"/>`;
    for (const [i, j] of S.ar) {
      const hid = i === S.cache || j === S.cache;
      if (hid && o.cachees === false) continue;
      inner += this._h5_ln(P[i][0], P[i][1], P[j][0], P[j][1], hid ? { stroke: 'var(--text-muted, #64748b)', w: 1.3, dash: '4 3' } : { w: 1.7 });
    }
    if (o.noms) {
      P.forEach((p, i) => {
        const A = S.ar.filter(e => e.includes(i)).map(e => { const q = P[e[0] === i ? e[1] : e[0]]; return Math.atan2(q[1] - p[1], q[0] - p[0]); }).sort((u, v) => u - v);
        let dir = 0, ouv = -1;
        A.forEach((x, n) => { const y = n + 1 < A.length ? A[n + 1] : A[0] + 2 * Math.PI; if (i === S.cache ? (x < Math.PI / 2 && Math.PI / 2 < y) : y - x > ouv + 1e-6) { ouv = y - x; dir = (x + y) / 2; } });
        if (i === S.cache) inner += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.2" fill="var(--text-main, #334155)"/>`;
        inner += this._h5_tx(p[0] + Math.cos(dir) * 12, p[1] + Math.sin(dir) * 12 + 4, o.noms[i], { size: 12 });
      });
    }
    return this._h5_svg(W, H, inner, Math.min(300, W * 2));
  },
_h5_perspCylD(r, ry, h) {
    const m = 8, W = 2 * r + 2 * m, H = h + 2 * ry + 2 * m, cx = W / 2, t = m + ry, b = t + h, I = 'var(--text-main, #334155)';
    return this._h5_svg(W, H, `<ellipse cx="${cx}" cy="${t}" rx="${r}" ry="${ry}" fill="rgba(37, 99, 235, 0.13)" stroke="${I}" stroke-width="1.7"/>`
      + this._h5_ln(cx - r, t, cx - r, b, { w: 1.7 }) + this._h5_ln(cx + r, t, cx + r, b, { w: 1.7 })
      + `<path d="M ${cx - r} ${b} A ${r} ${ry} 0 0 0 ${cx + r} ${b}" fill="none" stroke="${I}" stroke-width="1.7"/>`
      + `<path d="M ${cx - r} ${b} A ${r} ${ry} 0 0 1 ${cx + r} ${b}" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.3" stroke-dasharray="4 3"/>`, 200);
  },
_h5_perspCylC(r, dx, dy, s) {
    const m = 8, vx = s * dx, minX = Math.min(0, vx) - r, maxX = Math.max(0, vx) + r;
    const W = Math.ceil(maxX - minX + 2 * m), H = Math.ceil(2 * r + dy + 2 * m), f = z => z.toFixed(1);
    const c = [m - minX, m + dy + r], c2 = [c[0] + vx, c[1] - dy], L = Math.hypot(dx, dy), ux = vx / L, uy = -dy / L, nx = -uy, ny = ux;
    const T1 = [c[0] + r * nx, c[1] + r * ny], T2 = [c[0] - r * nx, c[1] - r * ny];
    const U1 = [c2[0] + r * nx, c2[1] + r * ny], U2 = [c2[0] - r * nx, c2[1] - r * ny], far = [c2[0] + r * ux, c2[1] + r * uy];
    const sw = (far[0] - U2[0]) * (U1[1] - far[1]) - (far[1] - U2[1]) * (U1[0] - far[0]) > 0 ? 1 : 0, I = 'var(--text-main, #334155)';
    return this._h5_svg(W, H, `<path d="M ${f(U1[0])} ${f(U1[1])} A ${r} ${r} 0 0 ${sw} ${f(U2[0])} ${f(U2[1])}" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.3" stroke-dasharray="4 3"/>`
      + `<path d="M ${f(U2[0])} ${f(U2[1])} A ${r} ${r} 0 0 ${sw} ${f(U1[0])} ${f(U1[1])}" fill="none" stroke="${I}" stroke-width="1.7"/>`
      + this._h5_ln(T1[0], T1[1], U1[0], U1[1], { w: 1.7 }) + this._h5_ln(T2[0], T2[1], U2[0], U2[1], { w: 1.7 })
      + `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="${r}" fill="rgba(37, 99, 235, 0.13)" stroke="${I}" stroke-width="1.7"/>`, 240);
  },
_h5_gen5G6(t, fam) {
    const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
    const CONV = "**Conversions** : $1\\text{ m}^3 = 1\\,000\\text{ dm}^3$, $1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$ ; $1\\text{ dm}^3 = 1\\text{ L}$ et $1\\text{ cm}^3 = 1\\text{ mL}$.";
    const VP = "**Volume du prisme droit** : $V = \\mathcal{B} \\times h$, où $\\mathcal{B}$ est l'aire d'une base et $h$ la hauteur du prisme.";
    const VC = "**Volume du cylindre de révolution** : $V = \\pi \\times r^2 \\times h$ (aire du disque de base × hauteur).";
    if (fam === 'aire_disque_exact') {
      const C = this.randChoice([['un disque', 'cm', 2, 12], ['une table ronde', 'dm', 4, 9], ['une assiette', 'cm', 9, 14], ['un bassin circulaire', 'm', 2, 8], ['un rond-point', 'm', 8, 15]]);
      const r = R(C[2], C[3]), u = C[1], n = r * r;
      return this._h5_q({
        title: 'Aire d\'un disque (valeur exacte)',
        statement: `Calculer la valeur exacte de l'aire d'${C[0]} de rayon $${r}$ ${u}.\nDonner la réponse sous la forme $n\\pi$ ${u}² (saisir uniquement le nombre $n$).`,
        answer: String(n),
        hint1: 'Applique la formule de l\'aire du disque : seul le rayon est élevé au carré.',
        hint2: `**Aire du disque** : $\\mathcal{A} = \\pi \\times R^2$. Ici, $\\mathcal{A} = \\pi \\times ${r}^2$ : il reste à calculer le carré du rayon.`,
        solution: `$\\mathcal{A} = \\pi \\times ${r}^2 = ${n}\\pi$ ${u}².\n**Conclusion** : $n = ${n}$.`,
        _v: { k: '5G6.dA', r }
      });
    }
    if (fam === 'aire_disque_formule') {
      const r = R(3, 12), ctx = this.randChoice([0, 1]), u = ctx ? 'm' : this.randChoice(['cm', 'm']), aire = this.randChoice([true, true, false]);
      const OA = `$\\pi \\times ${r}^2$`, OP = `$2 \\times \\pi \\times ${r}$`, OD = [`$\\pi \\times ${r}$`, `$(\\pi \\times ${r})^2$`];
      const Q = aire
        ? [`Un disque a pour rayon $${r}$ ${u}.\n**Quelle expression donne son aire ?**`, `Une pelouse circulaire a pour rayon $${r}$ ${u}.\n**Quelle expression donne la surface de gazon à semer ?**`][ctx]
        : [`Un cercle a pour rayon $${r}$ ${u}.\n**Quelle expression donne son périmètre ?**`, `Une pelouse circulaire a pour rayon $${r}$ ${u}.\n**Quelle expression donne la longueur de la clôture qui en fait le tour ?**`][ctx];
      return this._h5_mcq({
        title: aire ? 'Aire d\'un disque : quelle expression ?' : 'Périmètre ou aire : quelle expression ?',
        statement: Q,
        hint1: 'Demande-toi si l\'on cherche une surface (une aire) ou une longueur (un périmètre).',
        hint2: aire ? '**Aire du disque** : on multiplie $\\pi$ par le carré du rayon.' : '**Périmètre du cercle** : on multiplie le diamètre (le double du rayon) par $\\pi$.',
        solution: aire
          ? `On cherche une aire : $\\mathcal{A} = \\pi \\times R^2$, ici ${OA}.\nL'expression ${OP} donnerait le périmètre du cercle, qui est une longueur.`
          : `On cherche une longueur : $\\mathcal{P} = 2 \\times \\pi \\times R$, ici ${OP}.\nL'expression ${OA} donnerait l'aire du disque, qui est une surface.`,
        _v: { k: '5G6.dF', r, aire }
      }, aire ? OA : OP, this.shuffle([aire ? OP : OA, ...OD]));
    }
    if (fam === 'aire_disque_diam') {
      const C = this.randChoice([['un disque', 'cm', 6, 30], ['une pizza', 'cm', 24, 36], ['un tapis rond', 'dm', 8, 24], ['un bassin circulaire', 'm', 4, 16]]);
      const mode = this.randChoice(['exact_d', 'arr_r', 'arr_d']), u = C[1];
      let d = R(C[2], C[3]);
      if (mode !== 'arr_d' && d % 2) d += 1;
      const r = d / 2, A = Math.PI * r * r, A1 = Math.round(A * 10) / 10, n = r * r;
      if (mode === 'exact_d') return this._h5_q({
        title: 'Aire d\'un disque connaissant son diamètre',
        statement: `Calculer la valeur exacte de l'aire d'${C[0]} de diamètre $${d}$ ${u}.\nDonner la réponse sous la forme $n\\pi$ ${u}² (saisir uniquement le nombre $n$).`,
        answer: String(n),
        hint1: 'Le diamètre est le double du rayon : commence par calculer le rayon.',
        hint2: `**Aire du disque** : $\\mathcal{A} = \\pi \\times R^2$. Ici, $R = ${d} \\div 2$.`,
        solution: `**Étape 1** : $R = ${d} \\div 2 = ${r}$ ${u}.\n**Étape 2** : $\\mathcal{A} = \\pi \\times ${r}^2 = ${n}\\pi$ ${u}².\n**Conclusion** : $n = ${n}$.`,
        _v: { k: '5G6.dD', mode, d }
      });
      return this._h5_q({
        title: 'Aire d\'un disque (valeur approchée)',
        statement: mode === 'arr_r'
          ? `Calculer l'aire d'${C[0]} de rayon $${r}$ ${u}, arrondie au dixième de ${u}².`
          : `Calculer l'aire d'${C[0]} de diamètre $${d}$ ${u}, arrondie au dixième de ${u}².`,
        answer: this._h5_a(A1),
        hint1: mode === 'arr_r' ? 'Applique la formule de l\'aire du disque avec la touche π de la calculatrice, et n\'arrondis qu\'à la fin.' : 'Calcule d\'abord le rayon (la moitié du diamètre), puis applique la formule de l\'aire du disque ; n\'arrondis qu\'à la fin.',
        hint2: mode === 'arr_r' ? `Ici, $\\mathcal{A} = \\pi \\times ${r}^2$ : utilise la touche π, puis arrondis au dixième.` : `Ici, $R = ${d} \\div 2$ et $\\mathcal{A} = \\pi \\times R^2$.`,
        solution: `${mode === 'arr_d' ? `**Étape 1** : $R = ${d} \\div 2 = ${N(r)}$ ${u}.\n**Étape 2** : ` : ''}$\\mathcal{A} = \\pi \\times ${N(r)}^2 = ${N(n)}\\pi$ ${u}², soit environ $${N(Math.round(A * 1000) / 1000)}$ ${u}².\n**Conclusion** : $\\mathcal{A} \\approx ${N(A1)}$ ${u}² au dixième près.`,
        _v: { k: '5G6.dD', mode, d }
      });
    }
    if (fam === 'aire_couronne') {
      const r1 = R(2, 8), r2 = r1 + R(1, 6), n = r2 * r2 - r1 * r1, RG = 58, RP = Math.round(RG * r1 / r2), cx = 80, cy = 75;
      const anneau = (q) => `M ${cx - q} ${cy} a ${q} ${q} 0 1 0 ${2 * q} 0 a ${q} ${q} 0 1 0 ${-2 * q} 0 Z`;
      const fig = this._h5_svg(160, 166, `<path fill-rule="evenodd" d="${anneau(RG)} ${anneau(RP)}" fill="rgba(37, 99, 235, 0.18)" stroke="var(--text-main, #334155)" stroke-width="1.7"/>`
        + this._h5_ln(cx, cy, cx + RG, cy, { stroke: '#dc2626', w: 1.6 }) + this._h5_ln(cx, cy, cx, cy - RP, { stroke: '#059669', w: 1.6 })
        + this._h5_tx(cx - 6, 157, `rayon ${r2} cm`, { fill: '#dc2626', size: 11, anchor: 'end' }) + this._h5_tx(cx + 6, 157, `rayon ${r1} cm`, { fill: '#059669', size: 11, anchor: 'start' }), 200);
      return this._h5_q({
        title: 'Aire d\'un anneau',
        statement: `La zone coloriée est un anneau limité par deux cercles de même centre, de rayons $${r1}$ cm et $${r2}$ cm.\n**Calculer la valeur exacte de l'aire de cet anneau.** Donner la réponse sous la forme $n\\pi$ cm² (saisir uniquement le nombre $n$).\n${fig}`,
        answer: String(n),
        hint1: 'L\'aire de l\'anneau est l\'aire du grand disque moins celle du petit disque.',
        hint2: `Grand disque : $\\pi \\times ${r2}^2$ ; petit disque : $\\pi \\times ${r1}^2$. Soustrais les nombres qui multiplient $\\pi$.`,
        solution: `**Étape 1** : grand disque : $\\pi \\times ${r2}^2 = ${r2 * r2}\\pi$ cm².\n**Étape 2** : petit disque : $\\pi \\times ${r1}^2 = ${r1 * r1}\\pi$ cm².\n**Étape 3** : anneau : $${r2 * r2}\\pi - ${r1 * r1}\\pi = ${n}\\pi$ cm².\n**Conclusion** : $n = ${n}$.`,
        _v: { k: '5G6.cou', r1, r2 }
      });
    }
    if (fam === 'rayon_depuis_aire') {
      const r = R(2, 12), n = r * r, rayon = this.randChoice([true, true, false]), ans = rayon ? r : 2 * r;
      return this._h5_q({
        title: rayon ? 'Retrouver le rayon d\'un disque' : 'Retrouver le diamètre d\'un disque',
        statement: `Un disque a pour aire $${n}\\pi$ cm².\n**Quel est ${rayon ? 'son rayon' : 'son diamètre'} (en cm) ?**`,
        answer: String(ans),
        hint1: 'Compare avec la formule $\\mathcal{A} = \\pi \\times R^2$ : le nombre qui multiplie $\\pi$ est le carré du rayon.',
        hint2: `Cherche le nombre positif dont le carré est $${n}$.${rayon ? '' : ' Pense ensuite au lien entre le rayon et le diamètre.'}`,
        solution: `$\\pi \\times R^2 = ${n}\\pi$, donc $R^2 = ${n}$. Comme $${r}^2 = ${n}$, on a $R = ${r}$ cm.${rayon ? '' : `\nLe diamètre vaut $2 \\times ${r} = ${ans}$ cm.`}\n**Conclusion** : ${rayon ? 'le rayon' : 'le diamètre'} mesure $${ans}$ cm.`,
        _v: { k: '5G6.dR', n, rayon }
      });
    }
    if (fam === 'persp_reconnaitre') {
      const s = this.randChoice([1, -1]), sol = this.randChoice(['pave', 'cube', 'prisme', 'cylD', 'cylC']);
      let fig, ans, dis, why, h2;
      if (sol === 'pave') {
        const d = R(24, 38);
        fig = this._h5_perspFig(this._h5_perspPave(R(100, 145), R(55, 85), d, d, s));
        ans = 'Un pavé droit'; dis = ['Un cube', 'Un prisme droit à base triangulaire', 'Un cylindre de révolution', 'Une pyramide à base rectangulaire'];
        why = 'la face avant est un rectangle qui n\'est pas un carré, et le solide a six faces rectangulaires';
        h2 = 'Regarde la forme de la face avant : est-ce un carré, un rectangle, un triangle, un disque ?';
      } else if (sol === 'cube') {
        const c = R(62, 95), d = R(22, 34);
        fig = this._h5_perspFig(this._h5_perspPave(c, c, d, d, s));
        ans = 'Un cube'; dis = ['Un prisme droit à base triangulaire', 'Une pyramide à base carrée', 'Un cylindre de révolution', 'Un cône de révolution'];
        why = 'la face avant est un carré et le solide a six faces';
        h2 = 'Regarde la forme de la face avant : est-ce un carré, un triangle, un disque ?';
      } else if (sol === 'prisme') {
        const h = R(85, 110), b = R(80, Math.min(130, Math.floor(1.3 * h))), c = R(Math.max(15, Math.ceil(b - 0.7 * h)), Math.min(b - 15, Math.floor(0.7 * h))), d = R(30, 40);
        fig = this._h5_perspFig(this._h5_perspPrisme(b, c, h, d, d, s));
        ans = 'Un prisme droit à base triangulaire'; dis = ['Un pavé droit', 'Une pyramide à base triangulaire', 'Un cylindre de révolution', 'Un cône de révolution'];
        why = 'la face avant est un triangle, l\'autre base est le même triangle décalé, et les faces latérales, dessinées comme des parallélogrammes, sont en réalité des rectangles';
        h2 = 'Compte les côtés de la face avant, et regarde si les deux triangles ont les mêmes dimensions.';
      } else {
        const couche = sol === 'cylC';
        if (couche) fig = this._h5_perspCylC(R(32, 46), R(35, 58), R(25, 40), s);
        else { const r = R(36, 58); fig = this._h5_perspCylD(r, Math.round(r * 0.28), R(70, 115)); }
        ans = 'Un cylindre de révolution'; dis = ['Un cône de révolution', 'Un pavé droit', 'Un prisme droit à base triangulaire', 'Une pyramide'];
        why = couche ? 'ses deux bases sont des disques superposables, reliés par une surface courbe' : 'ses deux bases, dessinées par des ovales, sont des disques superposables reliés par une surface courbe';
        h2 = 'Le solide a-t-il une surface courbe ? Combien de bases possède-t-il ?';
      }
      return this._h5_mcq({
        title: 'Reconnaître un solide en perspective cavalière',
        statement: `Le dessin ci-dessous représente un solide en perspective cavalière.\n**Quel est ce solide ?**\n${fig}`,
        hint1: 'Observe la face avant, puis cherche s\'il y a une surface courbe et combien de bases possède le solide.',
        hint2: h2,
        solution: `Sur le dessin, ${why}.\n**Conclusion** : c'est ${ans.charAt(0).toLowerCase() + ans.slice(1)}.`,
        _v: { k: '5G6.pR', sol }
      }, ans, this.shuffle(dis).slice(0, 3));
    }
    if (fam === 'persp_regles') {
      const F = [
        ['Comment dessine-t-on les arêtes cachées d\'un solide ?', 'En pointillés', ['En trait plein, comme les autres', 'En trait plus épais', 'On ne les dessine jamais'], 'Il faut que l\'on distingue les arêtes que l\'on ne voit pas de celles que l\'on voit.', 'les arêtes cachées sont en pointillés, les arêtes visibles en trait plein'],
        ['Comment dessine-t-on la face avant d\'un solide ?', 'En vraie grandeur', ['Réduite de moitié', 'Inclinée', 'En pointillés'], 'Cette face est parallèle à la feuille : rien ne la déforme.', 'la face avant conserve ses longueurs et ses angles'],
        ['Que peut-on dire des fuyantes sur le dessin ?', 'Elles sont parallèles entre elles', ['Elles sont perpendiculaires entre elles', 'Elles se coupent en un même point', 'Elles ont toutes des longueurs différentes'], 'Les fuyantes représentent des arêtes parallèles du solide.', 'les fuyantes représentent des arêtes parallèles, et le parallélisme est conservé'],
        ['Par rapport à la longueur réelle de l\'arête, la longueur d\'une fuyante sur le dessin est :', 'Réduite', ['Agrandie', 'Inchangée', 'Doublée'], 'Pense au coefficient, souvent $0{,}5$, que l\'on applique aux fuyantes.', 'on multiplie la longueur réelle par le coefficient de réduction, inférieur à $1$'],
        ['Deux arêtes parallèles d\'un solide sont représentées par :', 'Deux segments parallèles', ['Deux segments perpendiculaires', 'Deux segments qui se coupent', 'Un seul segment'], 'La perspective cavalière conserve une propriété essentielle des droites.', 'la perspective cavalière conserve le parallélisme'],
        ['Sur le dessin d\'un cube, quelle figure représente la face avant ?', 'Un carré', ['Un parallélogramme sans angle droit', 'Un triangle', 'Un disque'], 'La face avant n\'est pas déformée.', 'la face avant est en vraie grandeur : c\'est un carré'],
        ['Sur le dessin d\'un cube, quelle figure représente la face du dessus ?', 'Un parallélogramme', ['Un carré', 'Un triangle', 'Un disque'], 'Deux de ses côtés sont des fuyantes : ils sont inclinés et réduits, mais restent parallèles.', 'ses côtés opposés restent parallèles, mais ses angles ne sont plus droits'],
        ['On dessine un pavé droit de façon à voir trois de ses faces. Combien d\'arêtes sont en pointillés ?', '3', ['1', '4', '6'], 'Compte les arêtes qui partent du sommet que l\'on ne voit pas.', 'un seul sommet est caché, et trois arêtes en partent'],
        ['Les bases d\'un cylindre de révolution debout sont représentées par :', 'Des ovales', ['Des cercles en vraie grandeur', 'Des carrés', 'Des triangles'], 'Ces bases sont horizontales : on les voit de biais, donc aplaties.', 'les bases ne sont pas face à nous, elles apparaissent aplaties'],
        ['Sur le dessin d\'un cylindre de révolution debout, quelle partie est en pointillés ?', 'La moitié arrière de la base du bas', ['La moitié avant de la base du bas', 'Toute la base du haut', 'Les deux segments verticaux'], 'On regarde le cylindre d\'un peu au-dessus : cherche ce qui est masqué par le cylindre lui-même.', 'on voit toute la base du haut et la moitié avant de la base du bas ; le reste est caché'],
        ['Un cylindre de révolution est couché, une base face à nous. Cette base est représentée par :', 'Un disque en vraie grandeur', ['Un ovale', 'Un carré', 'Un segment'], 'Cette base est une face avant : elle n\'est pas déformée.', 'une base face à nous est une face avant, donc en vraie grandeur'],
        ['Un prisme droit à base triangulaire est dessiné avec une base à l\'avant. Cette base est représentée par :', 'Un triangle en vraie grandeur', ['Un rectangle', 'Un triangle réduit de moitié', 'Un parallélogramme'], 'Une base placée à l\'avant est une face avant.', 'la base à l\'avant est une face avant, donc en vraie grandeur'],
        ['Sur le dessin d\'un cube, sur quelles faces les angles droits restent-ils droits ?', 'Sur la face avant et sur la face arrière', ['Sur toutes les faces', 'Sur aucune face', 'Sur la face du dessus seulement'], 'Seules les faces parallèles à la feuille gardent leurs angles.', 'seules les faces parallèles à la feuille sont dessinées en vraie grandeur']
      ];
      const i = R(0, F.length - 1), x = F[i];
      return this._h5_mcq({
        title: 'Règles de la perspective cavalière',
        statement: `En perspective cavalière :\n**${x[0]}**`,
        hint1: 'Rappelle-toi les règles du dessin : face avant, fuyantes, arêtes cachées.',
        hint2: x[3],
        solution: `${/^la perspective/.test(x[4]) ? `L${x[4].slice(1)}` : `En perspective cavalière, ${x[4]}`}.\n**Réponse** : ${x[1]}.`,
        _v: { k: '5G6.pQ', i }
      }, x[1], x[2]);
    }
    if (fam === 'persp_fuyante') {
      const k = this.randChoice([0.5, 0.5, 0.6, 0.4, 0.75, 0.8]);
      const P = k === 0.75 ? 4 * R(1, 6) : k === 0.5 ? R(2, 20) : R(2, 12), X = Math.round(k * P * 100) / 100;
      const sol = this.randChoice(['pave', 'cube', 'prisme', 'cyl']), s = this.randChoice([1, -1]);
      let mode = this.randChoice(['fuyante', 'fuyante', 'reel', 'vraie']);
      if (sol === 'prisme' && mode === 'vraie') mode = 'fuyante';
      const L = R(3, 12), H = R(2, 9), r = R(2, 9);
      const T = {
        pave: { court: 'un pavé droit', long: `un pavé droit de longueur $${L}$ cm, de hauteur $${H}$ cm et de profondeur $${P}$ cm, avec la face de $${L}$ cm sur $${H}$ cm à l'avant`, reel: 'la profondeur réelle du pavé', qv: 'du côté horizontal de la face avant', v: L, fig: this._h5_perspFig(this._h5_perspPaveProp(L, H, 34, s)) },
        cube: { court: 'un cube', long: `un cube d'arête $${P}$ cm`, reel: 'l\'arête réelle du cube', qv: 'd\'un côté de la face avant', v: P, fig: this._h5_perspFig(this._h5_perspPave(80, 80, 28, 28, s)) },
        prisme: { court: 'un prisme droit couché, avec une base triangulaire à l\'avant', long: `un prisme droit couché de hauteur $${P}$ cm, avec une base triangulaire à l'avant`, reel: 'la hauteur réelle du prisme', fig: this._h5_perspFig(this._h5_perspPrisme(100, 45, 80, 32, 32, s)) },
        cyl: { court: 'un cylindre de révolution couché, une base face à nous', long: `un cylindre de révolution couché, de rayon $${r}$ cm et de hauteur $${P}$ cm, une base face à nous`, reel: 'la hauteur réelle du cylindre', qv: 'du rayon du disque avant', v: r, fig: this._h5_perspCylC(40, 46, 34, s) }
      }[sol];
      const objet = sol === 'cyl' ? 'les segments qui relient les deux disques' : 'les fuyantes';
      const kT = `$${N(k)}$`;
      if (mode === 'vraie') return this._h5_q({
        title: 'Perspective cavalière : face avant',
        statement: `On représente en perspective cavalière ${T.long}. Le coefficient de réduction est ${kT}. Le schéma ci-dessous n'est pas à l'échelle.\n**Sur le dessin, quelle est la longueur (en cm) ${T.qv} ?**\n${T.fig}`,
        answer: String(T.v),
        hint1: 'Demande-toi si cette longueur se trouve sur une fuyante ou sur la face avant.',
        hint2: 'Le coefficient de réduction ne s\'applique qu\'aux fuyantes.',
        solution: `La face avant est dessinée en vraie grandeur : le coefficient de réduction ne s'applique pas.\n**Conclusion** : la longueur cherchée mesure $${T.v}$ cm.`,
        _v: { k: '5G6.pF', mode, sol, L, r, P, c: k, X }
      });
      if (mode === 'reel') return this._h5_q({
        title: 'Perspective cavalière : retrouver une longueur réelle',
        statement: `Un dessin en perspective cavalière représente ${T.court}. Le coefficient de réduction est ${kT}. Sur le dessin, ${objet} mesurent $${N(X)}$ cm. Le schéma ci-dessous n'est pas à l'échelle.\n**Quelle est ${T.reel} (en cm) ?**\n${T.fig}`,
        answer: String(P),
        hint1: 'Sur le dessin, on a multiplié la longueur réelle par le coefficient : il faut faire l\'opération inverse.',
        hint2: `Cherche le nombre qui, multiplié par ${kT}, donne $${N(X)}$.`,
        solution: `Longueur sur le dessin $=$ longueur réelle $\\times$ coefficient, donc on divise : $${N(X)} \\div ${N(k)} = ${P}$.\n**Conclusion** : ${T.reel} est $${P}$ cm.`,
        _v: { k: '5G6.pF', mode, sol, c: k, X }
      });
      return this._h5_q({
        title: 'Perspective cavalière : longueur d\'une fuyante',
        statement: `On représente en perspective cavalière ${T.long}. Le coefficient de réduction est ${kT}. Le schéma ci-dessous n'est pas à l'échelle.\n**Sur le dessin, quelle est la longueur (en cm) de chacun${sol === 'cyl' ? ' des segments qui relient les deux disques' : 'e des fuyantes'} ?**\n${T.fig}`,
        answer: this._h5_a(X),
        hint1: sol === 'cyl' ? 'Dans la réalité, ces segments sont perpendiculaires au disque avant ; sur le dessin, ils sont tracés obliquement, comme des fuyantes : la hauteur réelle du cylindre est multipliée par le coefficient de réduction.' : 'Une fuyante représente une arête perpendiculaire à la face avant : sa longueur réelle est multipliée par le coefficient de réduction.',
        hint2: `La longueur réelle à réduire est $${P}$ cm : multiplie-la par ${kT}.`,
        solution: sol === 'cyl' ? `Ces segments sont dessinés comme des fuyantes : la hauteur réelle du cylindre est réduite, $${P} \\times ${N(k)} = ${N(X)}$.\n**Conclusion** : sur le dessin, ces segments mesurent $${N(X)}$ cm.` : `Les fuyantes sont réduites : $${P} \\times ${N(k)} = ${N(X)}$.\n**Conclusion** : sur le dessin, elles mesurent $${N(X)}$ cm.`,
        _v: { k: '5G6.pF', mode, sol, c: k, P }
      });
    }
    if (fam === 'persp_completer') {
      const s = this.randChoice([1, -1]), dir = s > 0 ? 'droite' : 'gauche', opp = s > 0 ? 'gauche' : 'droite';
      const mode = this.randChoice(['aretes', 'aretes', 'sommet', 'grille']);
      if (mode === 'grille') {
        const g = 24, cols = 13, rows = 9, w = R(4, 6), h = R(3, 4), a = R(2, 3), b = R(1, 3), x0 = s > 0 ? 2 : cols - 2 - w, y0 = 1;
        const px = x => 10 + x * g, py = y => 10 + (rows - y) * g;
        const A = [x0, y0], B = [x0 + w, y0], C = [x0 + w, y0 + h], D = [x0, y0 + h], Hp = [D[0] + s * a, D[1] + b], G = [C[0] + s * a, C[1] + b];
        const taken = [A, B, C, D, Hp, G].map(p => p.join());
        const cand = this.shuffle([[s * a, b + 1], [s * (a + 1), b], a !== b ? [s * b, a] : [s * (a - 1), b], [-s * a, b], [s * a, 0]])
          .map(o => [C[0] + o[0], C[1] + o[1]]).filter(p => p[0] >= 1 && p[0] <= cols - 1 && p[1] >= 1 && p[1] <= rows - 1 && !taken.includes(p.join()));
        const pts = {}, N4 = this.shuffle(['R', 'S', 'T', 'U']);
        [G, ...cand.slice(0, 3)].forEach((p, i) => { pts[N4[i]] = p; });
        const ok = N4[0];
        let inner = '';
        for (let i = 0; i <= cols; i++) inner += this._h5_ln(px(i), py(0), px(i), py(rows), { stroke: 'rgba(100, 116, 139, 0.3)', w: 0.8 });
        for (let j = 0; j <= rows; j++) inner += this._h5_ln(px(0), py(j), px(cols), py(j), { stroke: 'rgba(100, 116, 139, 0.3)', w: 0.8 });
        inner += `<polygon points="${[A, B, C, D].map(p => px(p[0]) + ',' + py(p[1])).join(' ')}" fill="rgba(37, 99, 235, 0.13)" stroke="var(--text-main, #334155)" stroke-width="1.8"/>`;
        inner += this._h5_ln(px(D[0]), py(D[1]), px(Hp[0]), py(Hp[1]), { stroke: '#dc2626', w: 2 });
        const poses = [];
        for (const [n, p] of [['A', A], ['B', B], ['C', C], ['D', D], ['H', Hp]]) {
          const lx = px(p[0]) + (p === B || p === C ? 11 : -11), ly = py(p[1]) + (p === A || p === B || (p === D && s < 0) ? 15 : -5);
          poses.push([lx, ly]);
          inner += this._h5_tx(lx, ly, n, { size: 13 });
        }
        for (const n of Object.keys(pts)) {
          const p = pts[n], X = px(p[0]), Y = py(p[1]);
          const [lx, ly] = [[10, -6], [-10, -6], [10, 16], [-10, 16]].map(o => [X + o[0], Y + o[1]]).find(q => poses.every(z => Math.hypot(q[0] - z[0], q[1] - z[1]) > 17)) || [X + 10, Y - 6];
          poses.push([lx, ly]);
          inner += this._h5_ln(X - 4, Y - 4, X + 4, Y + 4, { stroke: '#059669', w: 2 }) + this._h5_ln(X - 4, Y + 4, X + 4, Y - 4, { stroke: '#059669', w: 2 }) + this._h5_tx(lx, ly, n, { fill: '#059669', size: 13 });
        }
        return this._h5_mcq({
          title: 'Compléter un dessin en perspective cavalière',
          statement: `On commence le dessin d'un pavé droit en perspective cavalière sur un quadrillage. La face avant $ABCD$ et la fuyante $[DH]$ sont tracées.\n**Quel point faut-il choisir pour l'extrémité $G$ de la fuyante issue de $C$ ?**\n${this._h5_svg(2 * 10 + cols * g, 2 * 10 + rows * g, inner, 340)}`,
          hint1: 'Les fuyantes sont parallèles et de même longueur : compte les carreaux du déplacement sur la fuyante déjà tracée.',
          hint2: `De $D$ à $H$, le déplacement est de $${a}$ carreaux vers la ${dir} et de $${b}$ carreau${b > 1 ? 'x' : ''} vers le haut.`,
          solution: `Les fuyantes sont parallèles et de même longueur. De $D$ à $H$, on se déplace de $${a}$ carreaux vers la ${dir} et de $${b}$ carreau${b > 1 ? 'x' : ''} vers le haut. Le même déplacement à partir de $C$ mène au point $${ok}$.\n**Conclusion** : $G$ est le point $${ok}$.`,
          _v: { k: '5G6.pG', C, D, H: Hp, pts }
        }, `$${ok}$`, Object.keys(pts).filter(n => n !== ok).map(n => `$${n}$`));
      }
      const solide = this.randChoice(['pave', 'pave', 'prisme']);
      let S, noms, intro;
      if (solide === 'pave') {
        const d = R(30, 42), q = R(0, 3), L = this.randChoice(['ABCDEFGH', 'MNPQRSTU', 'EFGHKLMN', 'RSTUVWXY']).split('');
        S = this._h5_perspPave(R(110, 150), R(65, 95), d, d, s);
        noms = [0, 1, 2, 3].map(i => L[(i + q) % 4]).concat([0, 1, 2, 3].map(i => L[4 + (i + q) % 4]));
        intro = `, le dessus et le côté ${s > 0 ? 'droit' : 'gauche'}`;
      } else {
        const h = R(85, 110), b = R(80, Math.min(130, Math.floor(1.3 * h))), c = R(Math.max(15, Math.ceil(b - 0.7 * h)), Math.min(b - 15, Math.floor(0.7 * h))), d = R(32, 42), q = R(0, 2);
        const L = this.randChoice(['ABCDEF', 'MNPQRS', 'EFGHKL', 'RSTUVW']).split('');
        S = this._h5_perspPrisme(b, c, h, d, d, s);
        noms = [0, 1, 2].map(i => L[(i + q) % 3]).concat([0, 1, 2].map(i => L[3 + (i + q) % 3]));
        intro = ` et la face latérale de ${dir}`;
      }
      const cache = S.cache;
      const seg = e => [noms[e[0]], noms[e[1]]].sort().join('');
      const trio = E => { const n = E.map(seg).sort(); return `$[${n[0]}]$, $[${n[1]}]$ et $[${n[2]}]$`; };
      const aretesDe = x => S.ar.filter(e => e.includes(x));
      const figVide = this._h5_perspFig(S, { noms, cachees: false }), figFin = this._h5_perspFig(S, { noms });
      if (mode === 'sommet') {
        const autres = solide === 'pave' ? (s > 0 ? [0, 5, 6, 7] : [1, 4, 6, 7]) : (s > 0 ? [0, 4, 5] : [1, 3, 5]);
        return this._h5_mcq({
          title: 'Perspective cavalière : le sommet caché',
          statement: `Sur ce dessin en perspective cavalière, les arêtes cachées n'ont pas encore été tracées.\n**Quel est le sommet caché ?**\n${figVide}`,
          hint1: 'Repère les faces que l\'on voit : la face avant, et celles du côté vers lequel montent les fuyantes.',
          hint2: `Les fuyantes montent vers la ${dir} : le sommet caché est à l'arrière, en bas, à ${opp}.`,
          solution: `Les fuyantes montent vers la ${dir} : on voit la face avant${intro}. Le sommet qui n'appartient à aucune de ces faces est à l'arrière, en bas, à ${opp} : c'est $${noms[cache]}$.\n${figFin}`,
          _v: { k: '5G6.pC', mode, solide, s, noms }
        }, `$${noms[cache]}$`, this.shuffle(autres).map(i => `$${noms[i]}$`));
      }
      const bonnes = aretesDe(cache);
      const fuy = solide === 'pave' ? [[0, 4], [1, 5], [2, 6], [3, 7]] : [[0, 3], [1, 4], [2, 5]];
      const autresS = this.shuffle([...Array(noms.length).keys()].filter(i => i !== cache)).slice(0, 2).map(i => trio(aretesDe(i)));
      return this._h5_mcq({
        title: 'Compléter un dessin en perspective cavalière',
        statement: `Ce dessin en perspective cavalière n'est pas terminé : les arêtes cachées n'ont pas encore été tracées.\n**Quelles arêtes faut-il tracer en pointillés ?**\n${figVide}`,
        hint1: 'Les arêtes cachées sont celles qui partent du sommet que l\'on ne voit pas.',
        hint2: `Le sommet caché est le point $${noms[cache]}$ : cherche les arêtes du solide qui en partent.`,
        solution: `Les fuyantes montent vers la ${dir} : on voit la face avant${intro}. Le sommet caché est $${noms[cache]}$, et les arêtes qui en partent sont ${trio(bonnes)}.\n${figFin}`,
        _v: { k: '5G6.pC', mode, solide, s, noms }
      }, trio(bonnes), [trio(this.shuffle(fuy).slice(0, 3)), ...autresS, trio(aretesDe((cache + 1) % noms.length))]);
    }
    if (fam === 'persp_volume') {
      const k = this.randChoice([0.5, 0.5, 0.4, 0.8]), s = this.randChoice([1, -1]), sol = this.randChoice(['pave', 'prisme', 'cyl']);
      const P = k === 0.5 ? 2 * R(2, 8) : 5 * R(1, 4), X = Math.round(k * P * 100) / 100, kT = `$${N(k)}$`;
      const hint1 = 'Retrouve d\'abord la longueur réelle représentée par les fuyantes, puis applique la formule du volume.';
      if (sol === 'pave') {
        const L = R(3, 10), H = R(2, 8), V = L * H * P, d = R(30, 40);
        return this._h5_q({
          title: 'Du dessin en perspective au volume réel',
          statement: `Le dessin représente un pavé droit en perspective cavalière, avec un coefficient de réduction de ${kT}. Sur le dessin, la face avant mesure $${L}$ cm sur $${H}$ cm et les fuyantes mesurent $${N(X)}$ cm. Ce dessin n'est pas reproduit à l'échelle.\n**Quel est le volume réel de ce pavé (en cm³) ?**\n${this._h5_perspFig(this._h5_perspPaveProp(L, H, d, s))}`,
          answer: String(V),
          hint1,
          hint2: `Longueur réelle des arêtes fuyantes : $${N(X)} \\div ${N(k)}$. La face avant, elle, est en vraie grandeur.`,
          solution: `**Étape 1** : profondeur réelle : $${N(X)} \\div ${N(k)} = ${P}$ cm.\n**Étape 2** : la face avant est en vraie grandeur, donc $V = ${L} \\times ${H} \\times ${P} = ${V}$.\n**Conclusion** : le volume réel est $${V}$ cm³.`,
          _v: { k: '5G6.pV', sol, X, c: k, L, H }
        });
      }
      if (sol === 'prisme') {
        const a = R(3, 9), b = 2 * R(2, 5), B = a * b / 2, V = B * P, d = R(28, 36);
        return this._h5_q({
          title: 'Du dessin en perspective au volume réel',
          statement: `Le dessin représente un prisme droit couché en perspective cavalière, avec un coefficient de réduction de ${kT}. Sa face avant est un triangle rectangle dont les côtés de l'angle droit mesurent $${a}$ cm et $${b}$ cm. Sur le dessin, les fuyantes mesurent $${N(X)}$ cm. Ce dessin n'est pas reproduit à l'échelle.\n**Quel est le volume réel de ce prisme (en cm³) ?**\n${this._h5_perspFig(this._h5_perspPrisme(12 * a, s > 0 ? 0 : 12 * a, 12 * b, d, d, s))}`,
          answer: String(V),
          hint1,
          hint2: `Hauteur réelle du prisme : $${N(X)} \\div ${N(k)}$. La base est un triangle rectangle : son aire est $\\dfrac{${a} \\times ${b}}{2}$.`,
          solution: `**Étape 1** : hauteur réelle du prisme : $${N(X)} \\div ${N(k)} = ${P}$ cm.\n**Étape 2** : aire de la base : $\\mathcal{B} = \\dfrac{${a} \\times ${b}}{2} = ${B}$ cm².\n**Étape 3** : $V = ${B} \\times ${P} = ${V}$.\n**Conclusion** : le volume réel est $${V}$ cm³.`,
          _v: { k: '5G6.pV', sol, X, c: k, a, b }
        });
      }
      const r = R(2, 8), n = r * r * P;
      return this._h5_q({
        title: 'Du dessin en perspective au volume réel',
        statement: `Le dessin représente un cylindre de révolution couché en perspective cavalière, une base face à nous, avec un coefficient de réduction de ${kT}. Cette base a pour rayon $${r}$ cm. Sur le dessin, les segments qui relient les deux disques mesurent $${N(X)}$ cm. Ce dessin n'est pas reproduit à l'échelle.\n**Quel est le volume réel de ce cylindre ?** Donner la réponse sous la forme $n\\pi$ cm³ (saisir uniquement le nombre $n$).\n${this._h5_perspCylC(R(34, 44), R(38, 52), R(26, 36), s)}`,
        answer: String(n),
        hint1,
        hint2: `Hauteur réelle du cylindre : $${N(X)} \\div ${N(k)}$. Puis $V = \\pi \\times R^2 \\times h$.`,
        solution: `**Étape 1** : hauteur réelle du cylindre : $${N(X)} \\div ${N(k)} = ${P}$ cm.\n**Étape 2** : $V = \\pi \\times ${r}^2 \\times ${P} = ${n}\\pi$ cm³.\n**Conclusion** : $n = ${n}$.`,
        _v: { k: '5G6.pV', sol, X, c: k, r }
      });
    }
    if (fam === 'elements_prisme') {
      const n = R(3, 8), what = this.randChoice(['faces', 'arêtes', 'sommets']);
      const POLY = { 3: 'un triangle', 4: 'un quadrilatère', 5: 'un pentagone', 6: 'un hexagone', 7: 'un heptagone', 8: 'un octogone' };
      const val = what === 'faces' ? n + 2 : what === 'arêtes' ? 3 * n : 2 * n;
      return this._h5_q({
        title: `Prisme droit : nombre ${what === 'arêtes' ? "d'arêtes" : `de ${what}`}`,
        statement: `Un prisme droit a pour base ${POLY[n]} (${n} côtés).\n**Combien a-t-il ${what === 'arêtes' ? "d'arêtes" : `de ${what}`} au total ?**`,
        answer: String(val),
        hint1: what === 'faces' ? 'Compte les faces latérales (une par côté de la base), puis ajoute les deux bases.' : what === 'arêtes' ? 'Compte les arêtes de la base du dessus, de la base du dessous, puis les arêtes latérales qui les relient.' : 'Chaque base a autant de sommets que de côtés ; il y a deux bases.',
        hint2: "**Prisme droit** : deux bases superposables et parallèles (des polygones) reliées par des faces latérales rectangulaires, une par côté de la base.",
        solution: what === 'faces' ? `$${n}$ faces latérales $+ 2$ bases $= ${val}$ faces.` : what === 'arêtes' ? `$${n}$ arêtes sur chaque base ($2 \\times ${n} = ${2 * n}$) $+ ${n}$ arêtes latérales $= ${val}$ arêtes.` : `$2$ bases de $${n}$ sommets : $2 \\times ${n} = ${val}$ sommets.`,
        _v: { k: '5G6.elt', n, what }
      });
    }
    if (fam === 'conv_simple') {
      const v = R(0, 3), x = R(2, 90) * (v >= 2 ? 1 : 1);
      const C = [[`${x}\\text{ dm}^3`, 'L', x, `$1\\text{ dm}^3 = 1\\text{ L}$`], [`${x}\\text{ L}`, 'cm³', x * 1000, `$1\\text{ L} = 1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$`], [`${x * 1000}\\text{ mL}`, 'L', x, `$1\\text{ L} = 1\\,000\\text{ mL}$`], [`${x}\\text{ cm}^3`, 'mL', x, `$1\\text{ cm}^3 = 1\\text{ mL}$`]][v];
      return this._h5_q({
        title: 'Volume et contenance',
        statement: `Convertir : $${C[0]} = \\dots$ ${C[1]}.`,
        answer: String(C[2]),
        hint1: 'Repère l\'égalité qui relie l\'unité de volume (cube) à l\'unité de contenance (litre).',
        hint2: CONV,
        solution: `On utilise ${C[3]}.\n**Conclusion** : $${C[0]} = ${N(C[2])}$ ${C[1]}.`,
        _v: { k: '5G6.cv', v, x }
      });
    }
    if (fam === 'reconnaitre_solide') {
      const S = [
        ['Un cylindre de révolution', 'deux bases qui sont des disques superposables et parallèles, reliées par une surface courbe'],
        ['Un prisme droit à base triangulaire', 'deux bases triangulaires superposables et parallèles, et trois faces latérales rectangulaires'],
        ['Un pavé droit', 'six faces rectangulaires, opposées deux à deux'],
        ['Une pyramide', 'une base polygonale et des faces latérales triangulaires qui ont un sommet commun'],
        ['Un cône de révolution', 'une base en forme de disque et une surface courbe qui se termine en un sommet']
      ];
      const PB = this.randChoice([['triangulaire', 3, 'triangles'], ['pentagonale', 5, 'pentagones'], ['hexagonale', 6, 'hexagones']]);
      S.push(
        [`Un prisme droit à base ${PB[0]}`, `deux bases qui sont des ${PB[2]} superposables et parallèles, et ${PB[1]} faces latérales rectangulaires`],
        ['Un cylindre de révolution', 'la forme d\'une boîte de conserve : deux disques de même rayon reliés par une surface courbe'],
        ['Un cône de révolution', 'la forme d\'un cornet de glace fermé par un disque : une seule base en forme de disque et un sommet'],
        ['Une pyramide', `une base qui est un ${this.randChoice(['carré', 'triangle', 'pentagone', 'hexagone'])} et des faces latérales triangulaires qui se rejoignent en un même point`]
      );
      const k = R(0, S.length - 1), ans = S[k][0];
      const pool = ans.indexOf('prisme') >= 0 ? ['Un pavé droit', 'Une pyramide', 'Un cylindre de révolution', `Un prisme droit à base ${PB[1] === 3 ? 'hexagonale' : 'triangulaire'}`]
        : ans.indexOf('cylindre') >= 0 ? ['Un pavé droit', 'Un cône de révolution', 'Un prisme droit à base triangulaire', 'Une boule']
        : ans.indexOf('cône') >= 0 ? ['Une pyramide', 'Un cylindre de révolution', 'Une boule', 'Un prisme droit à base triangulaire']
        : ans.indexOf('pyramide') >= 0 ? ['Un cône de révolution', 'Un prisme droit à base triangulaire', 'Un pavé droit', 'Un cylindre de révolution']
        : ['Un cône de révolution', 'Un prisme droit à base triangulaire', 'Une pyramide', 'Un cylindre de révolution'];
      const dis = this.shuffle(pool.filter(x => x !== ans)).slice(0, 3);
      return this._h5_mcq({
        title: 'Reconnaître un solide',
        statement: `Un solide possède ${S[k][1]}.\n**De quel solide s'agit-il ?**`,
        hint1: 'Regarde la forme des bases (polygone ou disque) et le nombre de bases (une ou deux).',
        hint2: "Un **prisme droit** a deux bases polygonales superposables et des faces latérales rectangulaires ; un **cylindre de révolution** a deux bases qui sont des disques ; une **pyramide** ou un **cône** n'a qu'une base et un sommet.",
        solution: `Description : ${S[k][1]}.\n**Conclusion** : c'est ${ans.charAt(0).toLowerCase() + ans.slice(1)}.`,
        _v: { k: '5G6.sol', k2: k, ans }
      }, ans, dis);
    }
    if (fam === 'prisme_tri_volume') {
      const a = R(2, 10), b = R(2, 10) * (a % 2 ? 2 : 1), h = R(3, 15);
      return this._h5_q({
        title: 'Volume d\'un prisme à base triangulaire',
        statement: `Un prisme droit a pour base un triangle rectangle dont les côtés de l'angle droit mesurent $${a}$ cm et $${b}$ cm. Sa hauteur est $${h}$ cm.\n**Quel est son volume (en cm³) ?**`,
        answer: this._h5_a(a * b / 2 * h),
        hint1: 'Calcule d\'abord l\'aire de la base (un triangle rectangle), puis multiplie par la hauteur du prisme.',
        hint2: VP,
        solution: `**Étape 1** : aire de la base : $\\mathcal{B} = \\dfrac{${a} \\times ${b}}{2} = ${N(a * b / 2)}$ cm².\n**Étape 2** : $V = ${N(a * b / 2)} \\times ${h} = ${N(a * b / 2 * h)}$.\n**Conclusion** : $V = ${N(a * b / 2 * h)}$ cm³.`,
        _v: { k: '5G6.pt', a, b, h }
      });
    }
    if (fam === 'conv_vol') {
      const v = R(0, 2), x = R(2, 95) / (v === 0 ? 10 : 1);
      const C = [[`${N(x)}\\text{ m}^3`, 'L', x * 1000], [`${N(x * 100)}\\text{ cm}^3`, 'dm³', x / 10], [`${N(x)}\\text{ L}`, 'cm³', x * 1000]][v];
      return this._h5_q({
        title: 'Conversions de volumes',
        statement: `Convertir : $${C[0]} = \\dots$ ${C[1]}.`,
        answer: this._h5_a(C[2]),
        hint1: 'Entre deux unités de volume consécutives (m³, dm³, cm³), on multiplie ou on divise par 1 000.',
        hint2: CONV,
        solution: v === 0 ? `$1\\text{ m}^3 = 1\\,000\\text{ dm}^3 = 1\\,000\\text{ L}$, donc $${C[0]} = ${N(x)} \\times 1\\,000 = ${N(C[2])}$ L.` : v === 1 ? `$1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$, donc $${C[0]} = ${N(x * 100)} \\div 1\\,000 = ${N(C[2])}$ dm³.` : `$1\\text{ L} = 1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$, donc $${C[0]} = ${N(x)} \\times 1\\,000 = ${N(C[2])}$ cm³.`,
        _v: { k: '5G6.cv2', v, x }
      });
    }
    if (fam === 'patron_prisme') {
      const a = R(3, 8), b = R(3, 8), c = R(Math.abs(a - b) + 1, a + b - 1), h = R(4, 12);
      return this._h5_q({
        title: 'Patron d\'un prisme droit',
        statement: `Un prisme droit a pour base un triangle de côtés $${a}$ cm, $${b}$ cm et $${c}$ cm, et pour hauteur $${h}$ cm. Dans son patron, les trois faces latérales sont dessinées côte à côte et forment un grand rectangle de largeur $${h}$ cm.\n**Quelle est la longueur de ce grand rectangle (en cm) ?**`,
        answer: String(a + b + c),
        hint1: 'Chaque face latérale a pour longueur un côté du triangle de base : mets-les bout à bout.',
        hint2: "**Patron d'un prisme droit** : les faces latérales sont des rectangles de même hauteur (celle du prisme) ; mises côte à côte, elles forment un rectangle dont la longueur est le **périmètre de la base**.",
        solution: `La longueur du grand rectangle est le périmètre du triangle de base : $${a} + ${b} + ${c} = ${a + b + c}$ cm.`,
        _v: { k: '5G6.pat', a, b, c }
      });
    }
    if (fam === 'cylindre_arrondi') {
      const r = R(2, 9), h = R(3, 20), V = Math.PI * r * r * h;
      return this._h5_q({
        title: 'Volume d\'un cylindre (valeur approchée)',
        statement: `Une boîte de conserve a la forme d'un cylindre de révolution de rayon $${r}$ cm et de hauteur $${h}$ cm.\n**Quel est son volume, arrondi au cm³ ?**`,
        answer: String(Math.round(V)),
        hint1: 'Calcule l\'aire du disque de base (avec la touche π de la calculatrice), puis multiplie par la hauteur ; arrondis à la fin seulement.',
        hint2: VC,
        solution: `**Étape 1** : $V = \\pi \\times ${r}^2 \\times ${h} = ${r * r * h}\\pi$ cm³ (valeur exacte).\n**Étape 2** : $V \\approx ${N(Math.round(V * 100) / 100)}$.\n**Conclusion** : $V \\approx ${Math.round(V)}$ cm³.`,
        _v: { k: '5G6.cyl', r, h }
      });
    }
    if (fam === 'capacite_pave') {
      const L = R(2, 8) * 5, l = R(2, 6) * 5, h = R(2, 8) * 5, V = L * l * h;
      return this._h5_q({
        title: 'Contenance d\'un récipient',
        statement: `Un bac a la forme d'un pavé droit de dimensions intérieures $${L}$ cm, $${l}$ cm et $${h}$ cm.\n**Quelle est sa contenance (en L) ?**`,
        answer: this._h5_a(V / 1000),
        hint1: 'Calcule le volume en cm³, puis convertis-le en dm³ (donc en litres).',
        hint2: CONV + ' Volume du pavé : $L \\times \\ell \\times h$.',
        solution: `**Étape 1** : $V = ${L} \\times ${l} \\times ${h} = ${N(V)}$ cm³.\n**Étape 2** : $${N(V)}\\text{ cm}^3 = ${N(V / 1000)}\\text{ dm}^3$.\n**Conclusion** : la contenance est de $${N(V / 1000)}$ L.`,
        _v: { k: '5G6.cap', L, l, h }
      });
    }
    if (fam === 'patron_cylindre') {
      const r = R(2, 12), P = 2 * Math.PI * r;
      return this._h5_q({
        title: 'Patron d\'un cylindre',
        statement: `Dans le patron d'un cylindre de révolution de rayon $${r}$ cm, la surface latérale est un rectangle.\n**Quelle est la longueur de ce rectangle, arrondie au dixième de cm ?**`,
        answer: this._h5_a(Math.round(P * 10) / 10),
        hint1: 'En s\'enroulant, la longueur du rectangle fait exactement le tour d\'un disque de base.',
        hint2: "**Patron d'un cylindre** : deux disques et un rectangle dont la longueur est le **périmètre du disque de base**, $2 \\times \\pi \\times r$, et la largeur la hauteur du cylindre.",
        solution: `**Étape 1** : longueur $= 2 \\times \\pi \\times ${r} = ${2 * r}\\pi$ cm.\n**Étape 2** : $${2 * r}\\pi \\approx ${N(Math.round(P * 100) / 100)}$.\n**Conclusion** : environ $${N(Math.round(P * 10) / 10)}$ cm.`,
        _v: { k: '5G6.patc', r }
      });
    }
    if (fam === 'remplissage') {
      const L = R(4, 10) * 10, l = R(3, 6) * 10, h = R(3, 6) * 10, V = L * l * h / 1000, deb = this.randChoice([2, 4, 5, 6, 8, 10]);
      const tps = V / deb;
      return this._h5_q({
        title: 'Défi : remplir un aquarium',
        statement: `Un aquarium a la forme d'un pavé droit de dimensions $${L}$ cm × $${l}$ cm × $${h}$ cm. On le remplit avec un robinet de débit $${deb}$ L par minute.\n**Combien de minutes faut-il pour le remplir entièrement ?** (arrondir au dixième si nécessaire)`,
        answer: this._h5_a(Math.round(tps * 10) / 10),
        hint1: 'Calcule le volume en cm³, convertis-le en litres, puis cherche combien de minutes il faut au débit donné.',
        hint2: "**Conversions** : $1\\,000\\text{ cm}^3 = 1\\text{ dm}^3 = 1\\text{ L}$. Durée de remplissage $=$ volume $\\div$ débit.",
        solution: `**Étape 1** : $V = ${L} \\times ${l} \\times ${h} = ${N(V * 1000)}$ cm³ $= ${N(V)}$ L.\n**Étape 2** : durée $= ${N(V)} \\div ${deb} ${Math.abs(tps * 10 - Math.round(tps * 10)) < 1e-9 ? '=' : '\\approx'} ${N(Math.round(tps * 10) / 10)}$ min.\n**Conclusion** : il faut ${Math.abs(tps * 10 - Math.round(tps * 10)) < 1e-9 ? '' : 'environ '}$${N(Math.round(tps * 10) / 10)}$ minutes.`,
        _v: { k: '5G6.fill', L, l, h, deb }
      });
    }
    if (fam === 'hauteur_prisme') {
      const a = R(2, 10), b = 2 * R(2, 6), h = R(3, 15), B = a * b / 2, V = B * h;
      return this._h5_q({
        title: 'Défi : hauteur d\'un prisme',
        statement: `Un prisme droit a pour base un triangle rectangle dont les côtés de l'angle droit mesurent $${a}$ cm et $${b}$ cm. Son volume est $${V}$ cm³.\n**Quelle est la hauteur du prisme (en cm) ?**`,
        answer: String(h),
        hint1: 'Calcule l\'aire de la base, puis utilise la formule du volume « à l\'envers ».',
        hint2: VP + ' Donc $h = V \\div \\mathcal{B}$.',
        solution: `**Étape 1** : $\\mathcal{B} = \\dfrac{${a} \\times ${b}}{2} = ${B}$ cm².\n**Étape 2** : $h = ${V} \\div ${B} = ${h}$.\n**Conclusion** : la hauteur est $${h}$ cm.`,
        _v: { k: '5G6.h', a, b, V }
      });
    }
    const r = R(3, 8), h = R(5, 15), c = 2 * r, V1 = Math.PI * r * r * h, V2 = c * c * h;
    return this._h5_q({
      title: 'Défi : cylindre dans un pavé',
      statement: `Un cylindre de révolution de rayon $${r}$ cm et de hauteur $${h}$ cm est posé dans une boîte en forme de pavé droit à base carrée de côté $${c}$ cm et de même hauteur.\n**Quel volume reste libre dans la boîte, arrondi au cm³ ?**`,
      answer: String(Math.round(V2 - V1)),
      hint1: 'Calcule le volume de la boîte et celui du cylindre, puis fais la différence ; n\'arrondis qu\'à la fin.',
      hint2: VC + ' Volume du pavé : $L \\times \\ell \\times h$.',
      solution: `**Étape 1** : boîte : $${c} \\times ${c} \\times ${h} = ${V2}$ cm³.\n**Étape 2** : cylindre : $\\pi \\times ${r}^2 \\times ${h} = ${r * r * h}\\pi \\approx ${N(Math.round(V1 * 100) / 100)}$ cm³.\n**Étape 3** : $${V2} - ${r * r * h}\\pi \\approx ${N(Math.round((V2 - V1) * 100) / 100)}$.\n**Conclusion** : environ $${Math.round(V2 - V1)}$ cm³ restent libres.`,
      _v: { k: '5G6.cmp', r, h }
    });
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5G6() {
      const r = rnd(3, 6), h = rnd(4, 12), d = 2 * r;
      const demi = Math.random() < 0.5;
      return {
        type: 'relations', sujet: 'volume d\'un cylindre', intro: `Un cylindre a pour hauteur $${h}$ cm et pour base un disque de diamètre $${d}$ cm. ${nom()} calcule son volume.`, fausse: demi ? 2 : 1, v: { r, B: Math.PI * r * r, V: Math.PI * r * r * h },
        lignes: demi
          ? [`$r = ${d} \\div 2 = ${r}$`, { t: `L'aire de la base est $B = \\pi \\times ${r}^2 = ${2 * r}\\pi$.`, c: `B = ${2 * r}\\pi` }, { t: `$V = ${2 * r}\\pi \\times ${h} = ${2 * r * h}\\pi$ cm³`, c: `V = ${2 * r * h}\\pi` }]
          : [{ t: `L'aire de la base est $B = \\pi \\times ${d}^2 = ${d * d}\\pi$.`, c: `B = ${d * d}\\pi` }, { t: `$V = ${d * d}\\pi \\times ${h} = ${d * d * h}\\pi$ cm³`, c: `V = ${d * d * h}\\pi` }],
        pourquoi: demi ? `$${r}^2 = ${r} \\times ${r} = ${r * r}$, et non $${r} \\times 2$.` : `La formule utilise le **rayon** : $${d} \\div 2 = ${r}$ cm.`,
        correction: `$B = \\pi \\times ${r}^2 = ${r * r}\\pi$ cm² et $V = ${r * r}\\pi \\times ${h} = ${r * r * h}\\pi$ cm³.`,
        demande: 'Le volume exact s\'écrit $k\\pi$ cm³. Combien vaut $k$ ?', reponse: r * r * h, cible: `${r}*${r}*${h}`,
        indice: 'Rayon ou diamètre ? Carré ou double ?', indice2: 'L\'aire d\'un disque est $\\pi \\times r \\times r$.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5G6"] = "4b2ba2";

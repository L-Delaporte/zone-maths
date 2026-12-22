// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5G4(tier = 1, mastery = 0) {
    return this._h5_run('5G4', tier, mastery);
  },
_h5_old5G4(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['constructible', 'perimetre', 'points_alignes']);
      if (subType === 'constructible') {
        const a = this.randInt(4, 18);
        const b = this.randInt(4, 18);
        const canBuild = Math.random() < 0.5;
        const c = canBuild ? this.randInt(Math.abs(a - b) + 1, a + b - 1) : a + b + this.randInt(1, 6);
        const maxSide = Math.max(a, b, c);
        const sumOthers = a + b + c - maxSide;
        const actualCan = maxSide < sumOthers;
        const [p1, p2] = [a, b, c].sort((x, y) => x - y);
        const correct = actualCan
          ? `Oui : les deux petites longueurs mises bout à bout ($${p1} + ${p2} = ${sumOthers}$ cm) dépassent la plus grande ($${maxSide}$ cm)`
          : `Non : les deux petites longueurs mises bout à bout ($${p1} + ${p2} = ${sumOthers}$ cm) sont trop courtes pour relier les extrémités du grand côté ($${maxSide}$ cm)`;
        const distractors = actualCan ? [
          `Non : le grand côté ($${maxSide}$ cm) est plus long que les deux autres`,
          `Non : il faudrait aussi connaître un angle`,
          `On ne peut pas savoir sans tracer la figure`
        ] : [
          `Oui : trois longueurs permettent toujours de tracer un triangle`,
          `Oui : le grand côté ($${maxSide}$ cm) est plus court que le périmètre`,
          `On ne peut pas savoir sans tracer la figure`
        ];
        return this._h5_mcq({
          chapterId: '5G4',
          tier: 1,
          title: "Triangle possible : trois longueurs",
          statement: `On veut construire un triangle de côtés $AB = ${a}\\text{ cm}$, $BC = ${b}\\text{ cm}$ et $AC = ${c}\\text{ cm}$ : on trace le plus grand côté, puis un arc de cercle à chacune de ses extrémités.\n**Les deux arcs vont-ils se couper pour donner un triangle ?**`,
          hint1: "Repère la plus grande longueur, puis additionne les deux autres : mises bout à bout, peuvent-elles relier les extrémités du grand côté ?",
          hint2: "Pour que les arcs se coupent, il faut que les deux petites longueurs, mises bout à bout, dépassent la plus grande.",
          solution: `• La plus grande longueur est $${maxSide}\\text{ cm}$.\n• Les deux autres, mises bout à bout : $${p1} + ${p2} = ${sumOthers}\\text{ cm}$.\n• Comme $${sumOthers} ${actualCan ? '>' : '<'} ${maxSide}$, les arcs ${actualCan ? 'se coupent : on peut construire le triangle' : 'ne se coupent pas : le triangle est **impossible** à construire'}.`,
          _v: { k: '5G4.cstr', a, b, c }
        }, correct, distractors);
      } else if (subType === 'perimetre') {
        const a = this.randInt(4, 25);
        const b = this.randInt(4, 25);
        const c = this.randInt(Math.abs(a - b) + 1, a + b - 1);
        const perim = a + b + c;
        return {
          chapterId: '5G4',
          tier: 1,
          title: "Périmètre d'un triangle",
          statement: `Calculer le périmètre d'un triangle dont les côtés mesurent $a = ${a}\\text{ cm}$, $b = ${b}\\text{ cm}$ et $c = ${c}\\text{ cm}$ (en cm).`,
          type: "exact",
          answer: String(perim),
          hint1: "Le périmètre d'un triangle est la somme des longueurs de ses 3 côtés : $P = a + b + c$.",
          solution: `$$\\mathcal{P} = ${a} + ${b} + ${c} = ${perim}\\text{ cm}$$`
        };
      } else {
        const d1 = this.randInt(3, 20);
        const d2 = this.randInt(3, 20);
        const total = d1 + d2;
        return {
          chapterId: '5G4',
          tier: 1,
          title: "Trois longueurs et points alignés",
          statement: `Trois points $A, B, C$ vérifient $AB = ${d1}\\text{ cm}$, $BC = ${d2}\\text{ cm}$ et $AC = ${total}\\text{ cm}$.\nQue peut-on affirmer sur ces trois points ?`,
          type: "mcq",
          options: [
            "Les points A, B, C sont alignés et B appartient au segment [AC]",
            "Les points forment un triangle constructible non plat",
            "Les droites (AB) et (BC) sont perpendiculaires",
            "Le point A est le milieu de [BC]"
          ],
          answer: "Les points A, B, C sont alignés et B appartient au segment [AC]",
          correctIndex: 0,
          hint1: "Compare la somme des deux plus petites longueurs avec la plus grande.",
          hint2: "Si les deux petites longueurs mises bout à bout ont exactement la longueur de la plus grande, les arcs de cercle se touchent en un seul point du grand segment.",
          solution: `Comme $AB + BC = AC$ ($${d1} + ${d2} = ${total}$), les points $A, B$ et $C$ sont alignés et le point $B$ appartient au segment $[AC]$ (triangle aplati).`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['mediatrice_def', 'cercle_circonscrit', 'hauteur_def', 'orthocentre_def', 'mediane_def', 'centre_gravite_def']);
      if (subType === 'mediatrice_def') {
        return {
          chapterId: '5G4',
          tier: 2,
          title: "Définition de la médiatrice",
          statement: `Quelle est la définition exacte de la médiatrice d'un segment $[AB]$ ?`,
          type: "mcq",
          options: [
            "La droite perpendiculaire à [AB] passant par son milieu",
            "La droite qui relie un sommet au milieu du côté opposé",
            "La droite qui partage un angle en deux angles égaux",
            "La droite parallèle à [AB] passant par un sommet"
          ],
          answer: "La droite perpendiculaire à [AB] passant par son milieu",
          correctIndex: 0,
          hint1: "La médiatrice est à la fois perpendiculaire au segment et passe en son centre.",
          solution: "La **médiatrice** d'un segment est la droite perpendiculaire à ce segment qui passe par son milieu. Tout point de la médiatrice est à égale distance des extrémités du segment."
        };
      } else if (subType === 'cercle_circonscrit') {
        return {
          chapterId: '5G4',
          tier: 2,
          title: "Point de concours des médiatrices (5ème)",
          statement: `Dans un triangle, les trois médiatrices sont concourantes en un point remarquable. Quel est ce point ?`,
          type: "mcq",
          options: [
            "Le centre du cercle circonscrit au triangle (passant par les 3 sommets)",
            "Le centre de gravité du triangle",
            "L'orthocentre du triangle",
            "Le centre du cercle inscrit"
          ],
          answer: "Le centre du cercle circonscrit au triangle (passant par les 3 sommets)",
          correctIndex: 0,
          hint1: "Le point d'intersection des médiatrices est équidistant des 3 sommets du triangle.",
          solution: "Les trois médiatrices d'un triangle se coupent en un point unique qui est le **centre du cercle circonscrit**, passant par les trois sommets du triangle."
        };
      } else if (subType === 'hauteur_def') {
        return {
          chapterId: '5G4',
          tier: 2,
          title: "Définition d'une hauteur dans un triangle",
          statement: `Dans un triangle $ABC$, qu'appelle-t-on la **hauteur** issue du sommet $A$ ?`,
          type: "mcq",
          options: [
            "La droite passant par A et perpendiculaire à la droite (BC)",
            "La droite passant par A et par le milieu de [BC]",
            "La droite perpendiculaire à [BC] passant par son milieu",
            "Le segment reliant les milieux de deux côtés"
          ],
          answer: "La droite passant par A et perpendiculaire à la droite (BC)",
          correctIndex: 0,
          hint1: "Une hauteur forme un angle droit ($90^\\circ$) avec le côté opposé.",
          solution: "La **hauteur** issue d'un sommet dans un triangle est la droite qui passe par ce sommet et qui est perpendiculaire à la droite portant le côté opposé."
        };
      } else if (subType === 'orthocentre_def') {
        return {
          chapterId: '5G4',
          tier: 2,
          title: "Point de concours des hauteurs (5ème)",
          statement: `Dans un triangle, les trois hauteurs sont concourantes en un point remarquable. Comment s'appelle ce point ?`,
          type: "mcq",
          options: [
            "L'orthocentre du triangle",
            "Le centre du cercle circonscrit",
            "Le centre de gravité",
            "Le centre du cercle inscrit"
          ],
          answer: "L'orthocentre du triangle",
          correctIndex: 0,
          hint1: "Règle du cours : le point d'intersection des 3 hauteurs s'appelle l'orthocentre.",
          solution: "Dans un triangle, les trois hauteurs se coupent en un point unique appelé l'**orthocentre**."
        };
      } else if (subType === 'mediane_def') {
        return {
          chapterId: '5G4',
          tier: 2,
          title: "Définition de la médiane dans un triangle",
          statement: `Dans un triangle $ABC$, qu'appelle-t-on la **médiane** issue du sommet $A$ ?`,
          type: "mcq",
          options: [
            "La droite passant par le sommet A et par le milieu du côté opposé [BC]",
            "La droite perpendiculaire à [BC] passant par A",
            "La droite qui coupe le segment [BC] à angle droit en son milieu",
            "La droite qui partage l'angle en A en deux parties égales"
          ],
          answer: "La droite passant par le sommet A et par le milieu du côté opposé [BC]",
          correctIndex: 0,
          hint1: "Le mot « médiane » est relié à « milieu ».",
          solution: "Une **médiane** d'un triangle est une droite qui passe par un sommet et par le milieu du côté opposé."
        };
      } else {
        return {
          chapterId: '5G4',
          tier: 2,
          title: "Point de concours des médianes (5ème)",
          statement: `Dans un triangle, les trois médianes sont concourantes en un point remarquable. Comment s'appelle ce point ?`,
          type: "mcq",
          options: [
            "Le centre de gravité du triangle",
            "L'orthocentre du triangle",
            "Le centre du cercle circonscrit",
            "Le centre du cercle inscrit"
          ],
          answer: "Le centre de gravité du triangle",
          correctIndex: 0,
          hint1: "Ce point remarquable d'intersection des médianes est aussi le centre d'équilibre physique de la plaque triangulaire.",
          solution: "Dans un triangle, les trois médianes se coupent en un point unique appelé le **centre de gravité** du triangle. Propriété remarquable : une médiane partage un triangle en deux triangles d'aires égales !"
        };
      }
    } else if (t === 3) {
      const subType = this.randChoice(['aire_std', 'aire_rectangle', 'retro_calcul']);
      if (subType === 'aire_std') {
        const b = this.randChoice([6, 8, 10, 12, 14, 16, 18, 20, 22, 24]);
        const h = this.randInt(3, 15);
        const aire = (b * h) / 2;
        return {
          chapterId: '5G4',
          tier: 3,
          title: "Aire d'un triangle (Base et Hauteur)",
          statement: `Calculer l'aire d'un triangle dont la base mesure $b = ${b}\\text{ cm}$ et la hauteur correspondante mesure $h = ${h}\\text{ cm}$ (en $\\text{cm}^2$).`,
          type: "exact",
          answer: String(aire),
          hint1: "Formule : $\\mathcal{A} = \\frac{\\text{base} \\times \\text{hauteur}}{2}$.",
          solution: `$$\\mathcal{A} = \\frac{b \\times h}{2} = \\frac{${b} \\times ${h}}{2} = \\frac{${b * h}}{2} = ${aire}\\text{ cm}^2$$`
        };
      } else if (subType === 'aire_rectangle') {
        const a = this.randInt(4, 20);
        const b = this.randChoice([3, 4, 5, 6, 8, 10, 12]);
        const aire = (a * b) / 2;
        return {
          chapterId: '5G4',
          tier: 3,
          title: "Aire d'un triangle rectangle",
          statement: `Dans un triangle rectangle, les deux côtés de l'angle droit mesurent $a = ${a}\\text{ cm}$ et $b = ${b}\\text{ cm}$.\n**Quelle est l'aire de ce triangle en $\\text{cm}^2$ ?**`,
          type: "exact",
          answer: String(aire),
          hint1: "Dans un triangle rectangle, chaque côté de l'angle droit est la hauteur relative à l'autre côté : $\\mathcal{A} = \\frac{a \\times b}{2}$.",
          solution: `$$\\mathcal{A} = \\frac{a \\times b}{2} = \\frac{${a} \\times ${b}}{2} = \\frac{${a * b}}{2} = ${aire}\\text{ cm}^2$$`
        };
      } else {
        const b = this.randChoice([4, 6, 8, 10, 12, 14, 16, 18, 20]);
        const h = this.randInt(3, 15);
        const aire = (b * h) / 2;
        return {
          chapterId: '5G4',
          tier: 3,
          title: "Hauteur d'un triangle connaissant son aire",
          statement: `Un triangle a une aire de $\\mathcal{A} = ${aire}\\text{ cm}^2$ et une base relative $b = ${b}\\text{ cm}$.\n**Quelle est la hauteur $h$ relative à cette base en cm ?**`,
          type: "exact",
          answer: String(h),
          hint1: "Formule inverse : comme $\\mathcal{A} = \\frac{b \\times h}{2}$, alors $h = \\frac{2 \\times \\mathcal{A}}{b}$.",
          solution: `$$h = \\frac{2 \\times \\mathcal{A}}{b} = \\frac{2 \\times ${aire}}{${b}} = \\frac{${2 * aire}}{${b}} = ${h}\\text{ cm}$$`
        };
      }
    } else {
      const configs = [
        { b1: 10, h1: 6, b2: 12, h2: 5 },
        { b1: 8, h1: 9, b2: 12, h2: 6 },
        { b1: 15, h1: 4, b2: 10, h2: 6 },
        { b1: 12, h1: 7, b2: 14, h2: 6 },
        { b1: 16, h1: 6, b2: 12, h2: 8 },
        { b1: 18, h1: 4, b2: 12, h2: 6 },
        { b1: 20, h1: 6, b2: 15, h2: 8 },
        { b1: 14, h1: 6, b2: 21, h2: 4 },
        { b1: 24, h1: 5, b2: 20, h2: 6 },
        { b1: 16, h1: 9, b2: 18, h2: 8 },
        { b1: 20, h1: 9, b2: 15, h2: 12 },
        { b1: 25, h1: 6, b2: 15, h2: 10 },
        { b1: 28, h1: 6, b2: 21, h2: 8 },
        { b1: 30, h1: 8, b2: 24, h2: 10 },
        { b1: 32, h1: 9, b2: 24, h2: 12 },
        { b1: 18, h1: 10, b2: 15, h2: 12 },
        { b1: 22, h1: 6, b2: 33, h2: 4 },
        { b1: 35, h1: 6, b2: 21, h2: 10 }
      ];
      const cfg = this.randChoice(configs);
      const aire = (cfg.b1 * cfg.h1) / 2;
      return {
        chapterId: '5G4',
        tier: 4,
        title: "Défi : Hauteur inconnue par égalité d'aires",
        statement: `Dans un triangle $ABC$ :\n- Le côté $[BC]$ mesure $${cfg.b1}\\text{ cm}$ et la hauteur issue de $A$ mesure $h_A = ${cfg.h1}\\text{ cm}$.\n- Un autre côté $[AB]$ mesure $${cfg.b2}\\text{ cm}$.\n\n**Calculer la longueur de la hauteur $h_C$ issue du sommet $C$ relative au côté $[AB]$ (en cm).**`,
        type: "exact",
        answer: String(cfg.h2),
        hint1: `1. Calcule l'aire du triangle avec la première base et sa hauteur : $\\mathcal{A} = \\frac{${cfg.b1} \\times ${cfg.h1}}{2}$.\n2. Exprime cette même aire avec le côté $[AB]$ et la hauteur $h_C$ : $\\mathcal{A} = \\frac{${cfg.b2} \\times h_C}{2}$, puis déduis $h_C$.`,
        solution: `1. Calcul de l'aire du triangle $ABC$ :\n$$\\mathcal{A} = \\frac{BC \\times h_A}{2} = \\frac{${cfg.b1} \\times ${cfg.h1}}{2} = ${aire}\\text{ cm}^2$$\n2. Cette même aire s'écrit aussi :\n$$\\mathcal{A} = \\frac{AB \\times h_C}{2} \\implies ${aire} = \\frac{${cfg.b2} \\times h_C}{2}$$\n3. On en déduit :\n$$h_C = \\frac{2 \\times ${aire}}{${cfg.b2}} = \\frac{${2 * aire}}{${cfg.b2}} = ${cfg.h2}\\text{ cm}$$`
      };
    }
  },
_h5_cfg5G4() {
    const TROIS = "**Trois longueurs ne suffisent pas toujours** : on trace la plus grande, puis deux arcs de cercle à ses extrémités. Si les deux petites longueurs mises bout à bout sont trop courtes, les arcs ne se coupent pas et le triangle est impossible ; si elles ont exactement la longueur de la plus grande, les trois points sont alignés.";
    const PERI = "**Périmètre d'un triangle** : c'est la somme des longueurs de ses trois côtés.";
    const DR = "**Droites remarquables** : la **médiatrice** d'un segment est la droite perpendiculaire à ce segment en son milieu ; la **hauteur** issue d'un sommet passe par ce sommet et est perpendiculaire au côté opposé ; la **médiane** issue d'un sommet passe par ce sommet et par le milieu du côté opposé.";
    const AIR = "**Aire d'un triangle** : $\\mathcal{A} = \\dfrac{\\text{base} \\times \\text{hauteur relative à cette base}}{2}$.";
    return {
      old: [2, 0, 2, 1],
      h1: [
        [/Triangle possible/, "Repère la plus grande longueur, puis additionne les deux autres."],
        [/Périmètre d'un triangle/, "Additionne les longueurs des trois côtés."],
        [/points alignés/, "Compare la somme des deux plus petites longueurs avec la plus grande."],
        [/médiatrices/, "Un point de la médiatrice d'un segment est à égale distance des extrémités de ce segment."],
        [/Définition de la médiane/, "Le mot « médiane » évoque le « milieu »."],
        [/hauteurs/, "Le nom de ce point vient du grec « orthos », qui signifie « droit »."],
        [/médianes/, "Ce point est le point d'équilibre d'un triangle découpé dans du carton."],
        [/Définition d'une hauteur/, "Une hauteur forme un angle droit avec la droite qui porte le côté opposé."],
        [/Définition de la médiatrice/, "La médiatrice est liée à la fois au milieu du segment et à l'angle droit."],
        [/Base et Hauteur/, "Multiplie la base par la hauteur, puis divise par 2."],
        [/Aire d'un triangle rectangle/, "Dans un triangle rectangle, les deux côtés de l'angle droit jouent le rôle de base et de hauteur."],
        [/Hauteur d'un triangle connaissant/, "Double l'aire, puis divise par la base."],
        [/Hauteur inconnue/, "Calcule l'aire du triangle avec le premier couple base-hauteur, puis réutilise-la avec l'autre base."]
      ],
      h2: [
        [/Triangle possible|points alignés/, TROIS],
        [/Périmètre/, PERI],
        [/concours|Définition|médiane|hauteur$/i, DR]
      ],
      h2def: [AIR, DR, AIR, AIR],
      f: {
        1: ['mediatrice_dist', 'aire_simple', 'droites_vocab', 'codage_lecture'],
        2: ['cercle_circ', 'droite_fig', 'mediatrice_dist', 'droites_vocab', 'codage_figure', 'hauteur_ext', 'justif_droite', 'codage_lecture', 'codage_lecture'],
        3: ['aire_tri_fig', 'aire_composee', 'constat_arcs', 'mediane_preuve'],
        4: ['aire_composee2', 'ineg_pal', 'mediane_aire', 'mediane_double', 'mediane_aire', 'mediane_double']
      }
    };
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
_h5_triC(xA, n, o = {}) {
    const B = [60, 170], C = [260, 170], A = [xA, 40], H = [xA, 170], I = [160, 170];
    const sq = (x, y, dir) => `<path d="M ${x + 9 * dir} ${y} L ${x + 9 * dir} ${y - 9} L ${x} ${y - 9}" fill="none" stroke="#334155" stroke-width="1"/>`;
    const ticks = () => this._h5_ln((B[0] + I[0]) / 2, 165, (B[0] + I[0]) / 2, 175) + this._h5_ln((C[0] + I[0]) / 2, 165, (C[0] + I[0]) / 2, 175);
    let s = '';
    const gauche = o.h && xA < B[0], droite = o.h && xA > C[0];
    if (gauche) s += this._h5_ln(xA - 10, 170, B[0], 170, { dash: '4 3', w: 1.2 });
    if (droite) s += this._h5_ln(C[0], 170, xA + 10, 170, { dash: '4 3', w: 1.2 });
    s += `<polygon points="${A.join(',')} ${B.join(',')} ${C.join(',')}" fill="rgba(37,99,235,0.08)" stroke="#1d4ed8" stroke-width="1.8"/>`;
    s += this._h5_tx(A[0], A[1] - 8, n.A) + (gauche ? this._h5_tx(B[0] + 2, B[1] + 16, n.B) : this._h5_tx(B[0] - 10, B[1] + 6, n.B)) + (droite ? this._h5_tx(C[0] - 2, C[1] + 16, n.C) : this._h5_tx(C[0] + 10, C[1] + 6, n.C));
    if (o.h) s += this._h5_ln(A[0], A[1], H[0], H[1], { dash: '5 3', stroke: '#dc2626', w: 1.6 }) + sq(H[0], H[1], xA > 160 ? -1 : 1) + this._h5_tx(H[0], H[1] + 16, n.H, { size: 11 });
    if (o.m) s += this._h5_ln(A[0], A[1], I[0], I[1], { stroke: '#0891b2', w: 1.6 });
    if (o.d) s += this._h5_ln(I[0], 192, I[0], 22, { stroke: '#d97706', w: 1.6 }) + sq(I[0], 170, -1) + this._h5_tx(I[0] + 12, 32, 'd', { size: 13, fill: '#d97706' });
    if (o.n) {
      const y0 = o.n.y, P = [I[0], y0];
      const segs = [[A, B], [A, C], [P, B], [P, C], [[I[0], 22], [I[0], 192]]];
      const free = (cx, by) => !segs.some(([U, V]) => { for (let k = 0; k <= 200; k++) { const x = U[0] + (V[0] - U[0]) * k / 200, y = U[1] + (V[1] - U[1]) * k / 200; if (x > cx - 8 && x < cx + 8 && y > by - 12 && y < by + 3) return true; } return false; });
      const cand = [[I[0] + 13, y0 + 4], [I[0] - 13, y0 + 4], [I[0] + 13, y0 - 7], [I[0] - 13, y0 - 7], [I[0] + 13, y0 + 15], [I[0] - 13, y0 + 15], [I[0] + 22, y0 + 4], [I[0] - 22, y0 + 4]];
      const pos = cand.find(([cx, by]) => free(cx, by)) || cand[0];
      s += this._h5_ln(I[0], y0, B[0], B[1], { dash: '4 3', w: 1.1 }) + this._h5_ln(I[0], y0, C[0], C[1], { dash: '4 3', w: 1.1 }) + `<circle cx="${I[0]}" cy="${y0}" r="3" fill="#d97706"/>` + this._h5_tx(pos[0], pos[1], o.n.name, { size: 12 });
    }
    if (o.m || o.d) s += ticks() + (n.I ? this._h5_tx(o.d ? I[0] - 10 : I[0], I[1] + 16, n.I, { size: 11 }) : '');
    return this._h5_svg(340, 205, s);
  },
_h5_gen5G4(t, fam) {
    const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
    const AIR = "**Aire d'un triangle** : $\\mathcal{A} = \\dfrac{\\text{base} \\times \\text{hauteur relative à cette base}}{2}$.";
    const INEG = "**Inégalité triangulaire** : dans un triangle, la longueur de chaque côté est **strictement inférieure** à la somme des longueurs des deux autres côtés.";
    const DRT = "**Droites remarquables** : la **médiatrice** d'un segment est la droite perpendiculaire à ce segment en son milieu ; la **hauteur** issue d'un sommet passe par ce sommet et est perpendiculaire au côté opposé ; la **médiane** issue d'un sommet passe par ce sommet et par le milieu du côté opposé.";
    const pts = (n) => this.shuffle('ABCDEFGHIJKLMNPRSTUVXYZ'.split('')).slice(0, n);
    if (fam === 'ineg_pal') return this._h5_gen5G4(t, this.randChoice(['ineg_max', 'ineg_intervalle']));
    if (fam === 'codage_figure') {
      const [K, L, M, H, I] = pts(5), ty = this.randChoice(['hauteur', 'mediane', 'mediatrice']);
      const xA = this.randChoice([R(82, 98), R(122, 135), R(185, 198), R(222, 238)]);
      const NOM = { hauteur: `la hauteur issue de $${K}$`, mediane: `la médiane issue de $${K}$`, mediatrice: `la médiatrice de $[${L}${M}]$` };
      const BON = { hauteur: `$(${K}${H})$`, mediane: `$(${K}${I})$`, mediatrice: 'la droite $d$' };
      return this._h5_mcq({
        title: 'Lire les codages d\'une figure',
        statement: `Sur la figure, les codages indiquent les angles droits et les longueurs égales.\n**Quelle droite est ${NOM[ty]} du triangle $${K}${L}${M}$ ?**\n${this._h5_triC(xA, { A: K, B: L, C: M, H, I }, { h: true, m: true, d: true })}`,
        hint1: ty === 'hauteur' ? 'Cherche une droite qui passe par le sommet et qui forme un angle droit avec le côté opposé.' : ty === 'mediane' ? 'Cherche la droite qui part du sommet et qui arrive au point partageant le côté opposé en deux longueurs égales.' : 'Cherche la droite qui est perpendiculaire au côté et qui passe par son milieu : elle n\'a pas besoin de passer par le sommet.',
        hint2: DRT,
        solution: ty === 'hauteur' ? `La droite $(${K}${H})$ passe par le sommet $${K}$ et le codage indique un angle droit en $${H}$ avec $(${L}${M})$ : c'est **la hauteur issue de $${K}$**.` : ty === 'mediane' ? `La droite $(${K}${I})$ passe par le sommet $${K}$ et par $${I}$, que le codage désigne comme le milieu de $[${L}${M}]$ : c'est **la médiane issue de $${K}$**.` : `La droite $d$ est perpendiculaire à $[${L}${M}]$ (angle droit codé) et passe par son milieu $${I}$ : c'est **la médiatrice de $[${L}${M}]$**.`,
        _v: { k: '5G4.codage', ty, K, H, I }
      }, BON[ty], Object.keys(BON).filter(k => k !== ty).map(k => BON[k]).concat([`$(${K}${L})$`]));
    }
    if (fam === 'hauteur_ext') {
      const [K, L, M, H] = pts(4), mode = this.randChoice(['saisie', 'saisie', 'ou', 'identifie']);
      const left = Math.random() < 0.5, xA = left ? R(22, 42) : R(278, 298), names = left ? { A: K, B: L, C: M, H } : { A: K, B: M, C: L, H };
      if (mode === 'ou') {
        return this._h5_mcq({
          title: 'Hauteur extérieure : où est le pied ?',
          statement: `Le triangle $${K}${L}${M}$ a un angle **obtus** en $${L}$. On trace la hauteur issue de $${K}$.\n**Où se trouve le pied de cette hauteur ?**`,
          hint1: `Fais un schéma à main levée d'un triangle ayant un angle obtus en $${L}$, puis trace la perpendiculaire à $(${L}${M})$ passant par $${K}$.`,
          hint2: 'Dans un triangle qui a un angle obtus, il faut parfois prolonger un côté pour tracer une hauteur.',
          solution: `L'angle en $${L}$ est obtus : la perpendiculaire à $(${L}${M})$ passant par $${K}$ rencontre cette droite **à l'extérieur du segment $[${L}${M}]$, du côté de $${L}$**. La hauteur issue de $${K}$ est donc à l'extérieur du triangle : on prolonge le côté $[${M}${L}]$ au-delà de $${L}$ pour la tracer.`,
          _v: { k: '5G4.hext', mode, K, L, M }
        }, `Sur la droite $(${L}${M})$, à l'extérieur du segment $[${L}${M}]$, du côté de $${L}$`, [`Sur le segment $[${L}${M}]$, entre $${L}$ et $${M}$`, `Au milieu du segment $[${L}${M}]$`, `Sur la droite $(${L}${M})$, à l'extérieur du segment $[${L}${M}]$, du côté de $${M}$`]);
      }
      if (mode === 'identifie') {
        return this._h5_mcq({
          title: 'Hauteur extérieure : l\'identifier',
          statement: `Sur la figure, l'angle droit est codé et le côté a été prolongé en pointillés.\n**Quel segment est la hauteur issue de $${K}$ du triangle $${K}${L}${M}$ ?**\n${this._h5_triC(xA, names, { h: true })}`,
          hint1: `La hauteur issue de $${K}$ passe par $${K}$ et forme un angle droit avec la droite $(${L}${M})$ : cherche le codage de l'angle droit.`,
          hint2: DRT,
          solution: `Le segment $[${K}${H}]$ est perpendiculaire à la droite $(${L}${M})$ (angle droit codé en $${H}$, sur le prolongement du côté) et il part du sommet $${K}$ : c'est **la hauteur issue de $${K}$**. Les côtés $[${K}${L}]$ et $[${K}${M}]$ ne sont pas perpendiculaires à $(${L}${M})$.`,
          _v: { k: '5G4.hext', mode, K, H }
        }, `$[${K}${H}]$`, [`$[${K}${L}]$`, `$[${K}${M}]$`, `$[${L}${M}]$`]);
      }
      const x = R(2, 6) + this.randChoice([0, 0.5]), y = R(5, 13);
      return this._h5_q({
        title: 'Hauteur extérieure : une longueur',
        statement: `Sur la figure, $${H}$ est le pied de la hauteur issue de $${K}$, à l'extérieur du segment $[${L}${M}]$. Les points $${H}$, $${L}$ et $${M}$ sont alignés dans cet ordre, avec $${H}${L} = ${N(x)}$ cm et $${L}${M} = ${y}$ cm. La figure n'est pas en vraie grandeur.\n**Quelle est la longueur $${H}${M}$ (en cm) ?**\n${this._h5_triC(xA, names, { h: true })}`,
        answer: this._h5_a(x + y),
        hint1: `Le point $${L}$ se trouve entre $${H}$ et $${M}$ : comment se combinent les longueurs $${H}${L}$ et $${L}${M}$ ?`,
        hint2: `Quand le pied de la hauteur est à l'extérieur du côté, on prolonge le côté : les deux longueurs s'ajoutent, $${H}${M} = ${H}${L} + ${L}${M}$.`,
        solution: `**Étape 1** : le pied $${H}$ de la hauteur est à l'extérieur du segment $[${L}${M}]$ et les points $${H}$, $${L}$, $${M}$ sont alignés dans cet ordre.\n**Étape 2** : $${H}${M} = ${H}${L} + ${L}${M} = ${N(x)} + ${y} = ${N(x + y)}$ cm.`,
        _v: { k: '5G4.hext', mode, x, y }
      });
    }
    if (fam === 'justif_droite') {
      const [K, L, M, P] = pts(4), ty = this.randChoice(['mediane', 'hauteur', 'mediatrice', 'equidist']);
      const JUST = { mediane: 'Elle passe par un sommet et par le milieu du côté opposé', hauteur: 'Elle passe par un sommet et est perpendiculaire au côté opposé', mediatrice: 'Elle est perpendiculaire au segment en son milieu', equidist: 'Un point à égale distance des extrémités d\'un segment appartient à la médiatrice de ce segment' };
      const FAUX = {
        mediane: [JUST.hauteur, 'Elle est perpendiculaire à un côté en son milieu', 'Elle passe par un sommet'],
        hauteur: [JUST.mediane, 'Elle est perpendiculaire à un côté en son milieu', 'Elle passe par un sommet'],
        mediatrice: ['Elle coupe le segment en son milieu', 'Elle est perpendiculaire au segment', 'Elle passe par un sommet et par le milieu du côté opposé'],
        equidist: ['Tout point d\'un segment appartient à sa médiatrice', 'Le milieu d\'un segment est le seul point de sa médiatrice', 'Deux longueurs égales forment toujours un angle droit']
      };
      const ST = {
        mediane: `Dans le triangle $${K}${L}${M}$, le point $${P}$ appartient à $[${L}${M}]$ et $${L}${P} = ${P}${M}$.\n**Quelle justification permet d'affirmer que la droite $(${K}${P})$ est une médiane du triangle ?**`,
        hauteur: `Dans le triangle $${K}${L}${M}$, le point $${P}$ est sur la droite $(${L}${M})$ et la droite $(${K}${P})$ est perpendiculaire à $(${L}${M})$.\n**Quelle justification permet d'affirmer que $(${K}${P})$ est une hauteur du triangle ?**`,
        mediatrice: `Dans le triangle $${K}${L}${M}$, la droite $d$ passe par le milieu $${P}$ du segment $[${L}${M}]$ et elle est perpendiculaire à ce segment.\n**Quelle justification permet d'affirmer que $d$ est la médiatrice de $[${L}${M}]$ ?**`,
        equidist: `Dans le triangle $${K}${L}${M}$, le point $${P}$ vérifie $${P}${L} = ${P}${M}$.\n**Quelle justification permet d'affirmer que $${P}$ appartient à la médiatrice de $[${L}${M}]$ ?**`
      };
      const SOL = {
        mediane: `$${P}$ appartient à $[${L}${M}]$ et $${L}${P} = ${P}${M}$ : c'est le milieu de $[${L}${M}]$. La droite $(${K}${P})$ passe donc par le sommet $${K}$ et par le milieu du côté opposé : **c'est une médiane**.`,
        hauteur: `La droite $(${K}${P})$ passe par le sommet $${K}$ et elle est perpendiculaire à $(${L}${M})$, qui porte le côté opposé : **c'est une hauteur**.`,
        mediatrice: `La droite $d$ est perpendiculaire à $[${L}${M}]$ et passe par son milieu $${P}$ : **c'est la médiatrice de $[${L}${M}]$**, d'après sa définition.`,
        equidist: `$${P}$ est à égale distance de $${L}$ et de $${M}$ : **il appartient à la médiatrice de $[${L}${M}]$**, d'après la propriété de la médiatrice.`
      };
      return this._h5_mcq({
        title: 'Choisir une justification',
        statement: ST[ty],
        hint1: ty === 'mediane' ? 'La droite passe par un sommet : que sait-on du point où elle coupe le côté opposé ?' : ty === 'hauteur' ? 'La droite passe par un sommet : quelle est sa position par rapport au côté opposé ?' : ty === 'mediatrice' ? 'Il faut deux conditions réunies : une sur le milieu, l\'autre sur l\'angle droit.' : 'Rappelle-toi ce que l\'on sait des points situés à égale distance des extrémités d\'un segment.',
        hint2: ({
          mediane: `D'après les données, que représente le point $${P}$ pour le segment $[${L}${M}]$ ? Cherche l'option qui utilise ce point et le sommet $${K}$.`,
          hauteur: `L'énoncé ne parle d'aucun milieu : il donne seulement une relation entre la droite $(${K}${P})$ et la droite $(${L}${M})$. Cherche l'option qui utilise exactement cette donnée.`,
          mediatrice: 'Élimine les options qui n\'utilisent qu\'une seule des deux données de l\'énoncé, ou qui parlent d\'un sommet du triangle.',
          equidist: `La donnée est une égalité de longueurs, $${P}${L} = ${P}${M}$ : ni milieu, ni angle droit. Cherche une propriété qui part d'une égalité de distances.`
        })[ty],
        solution: SOL[ty],
        _v: { k: '5G4.just', ty }
      }, JUST[ty], FAUX[ty]);
    }
    if (fam === 'codage_lecture') {
      const [K, L, M, I, Z] = pts(5), mode = this.randChoice(['double', 'demi', 'mediatrice']);
      const xA = this.randChoice([R(82, 98), R(122, 135), R(185, 198), R(222, 238)]), v = R(2, 12) + this.randChoice([0, 0, 0.5]);
      const names = { A: K, B: L, C: M, I };
      if (mode === 'mediatrice') {
        return this._h5_q({
          title: 'Lire une figure : médiatrice',
          statement: `Sur la figure, la droite $d$ est tracée avec ses codages et le point $${Z}$ appartient à $d$. On sait que $${Z}${L} = ${N(v)}$ cm.\n**Quelle est la longueur $${Z}${M}$ (en cm) ?**\n${this._h5_triC(xA, names, { d: true, n: { name: Z, y: R(60, 95) } })}`,
          answer: this._h5_a(v),
          hint1: 'Regarde les codages de la droite $d$ : quelle est cette droite pour le segment dont les extrémités sont les deux autres points ?',
          hint2: 'Un point de la médiatrice d\'un segment est à égale distance des extrémités de ce segment.',
          solution: `Les codages montrent que $d$ est perpendiculaire à $[${L}${M}]$ en son milieu : c'est sa médiatrice. Comme $${Z}$ appartient à $d$, on a $${Z}${M} = ${Z}${L} = ${N(v)}$ cm.`,
          _v: { k: '5G4.lect', mode, v }
        });
      }
      const fig = this._h5_triC(xA, names, { m: true });
      if (mode === 'double') {
        return this._h5_q({
          title: 'Lire une figure : milieu',
          statement: `Sur la figure, on lit les codages et on sait que $${L}${I} = ${N(v)}$ cm.\n**Quelle est la longueur $${L}${M}$ (en cm) ?**\n${fig}`,
          answer: this._h5_a(2 * v),
          hint1: `Regarde le codage sur le côté $[${L}${M}]$ : que peux-tu dire du point $${I}$ ?`,
          hint2: `Les deux petits traits indiquent que $${L}${I} = ${I}${M}$.`,
          solution: `Le codage indique que $${I}$ est le milieu de $[${L}${M}]$, donc $${L}${M} = 2 \\times ${L}${I} = 2 \\times ${N(v)} = ${N(2 * v)}$ cm.`,
          _v: { k: '5G4.lect', mode, v }
        });
      }
      const w = 2 * v;
      return this._h5_q({
        title: 'Lire une figure : milieu',
        statement: `Sur la figure, on lit les codages et on sait que $${L}${M} = ${N(w)}$ cm.\n**Quelle est la longueur $${L}${I}$ (en cm) ?**\n${fig}`,
        answer: this._h5_a(v),
        hint1: `Regarde le codage sur le côté $[${L}${M}]$ : que peux-tu dire du point $${I}$ ?`,
        hint2: `Les deux petits traits indiquent que $${L}${I} = ${I}${M}$.`,
        solution: `Le codage indique que $${I}$ est le milieu de $[${L}${M}]$, donc $${L}${I} = ${N(w)} \\div 2 = ${N(v)}$ cm.`,
        _v: { k: '5G4.lect', mode, w }
      });
    }
    if (fam === 'constat_arcs') {
      const [E, F] = pts(2), mode = this.randChoice(['arcs', 'arcs', 'rayon']);
      if (mode === 'rayon') {
        const L = R(8, 16) + this.randChoice([0, 0.5]), r1 = R(3, Math.floor(L) - 3), r2 = L - r1;
        return this._h5_q({
          title: 'Construction : arcs qui se touchent',
          statement: `On trace un segment $[${E}${F}]$ de $${N(L)}$ cm, puis un arc de cercle de centre $${E}$ et de rayon $${r1}$ cm.\n**Quel rayon (en cm) faut-il donner à l'arc de centre $${F}$ pour que les deux arcs se touchent en un seul point du segment $[${E}${F}]$ ?**`,
          answer: this._h5_a(r2),
          hint1: 'Les deux rayons, mis bout à bout, doivent mesurer exactement la longueur du segment.',
          hint2: `Cherche le nombre qu'il faut ajouter à $${r1}$ pour obtenir $${N(L)}$.`,
          solution: `Les arcs se touchent en un seul point du segment lorsque les deux rayons, mis bout à bout, ont exactement la longueur du segment. Le rayon cherché vaut donc $${N(L)} - ${r1} = ${N(r2)}$ cm.`,
          _v: { k: '5G4.arcs', mode, L, r1 }
        });
      }
      const r1 = R(3, 9), r2 = R(3, 9), kind = this.randChoice(['coupe', 'vide', 'touche']);
      const L = kind === 'coupe' ? r1 + r2 - R(1, Math.min(r1, r2) - 1) : kind === 'vide' ? r1 + r2 + R(1, 4) : r1 + r2;
      const S = r1 + r2;
      const TXT = { coupe: 'Les arcs se coupent : on obtient un triangle', vide: 'Les arcs ne se coupent pas : aucun triangle n\'est possible', touche: 'Les arcs se touchent en un seul point du segment : les trois points sont alignés' };
      return this._h5_mcq({
        title: 'Trois longueurs : les arcs se coupent-ils ?',
        statement: `On trace un segment $[${E}${F}]$ de $${L}$ cm, puis un arc de cercle de centre $${E}$ et de rayon $${r1}$ cm, et un arc de cercle de centre $${F}$ et de rayon $${r2}$ cm.\n**Que constate-t-on ?**`,
        hint1: 'Additionne les deux rayons, puis compare le résultat à la longueur du segment.',
        hint2: 'Si les deux rayons mis bout à bout sont plus courts que le segment, les arcs ne peuvent pas se rejoindre ; s\'ils ont exactement sa longueur, ils se touchent.',
        solution: `Les deux rayons mis bout à bout mesurent $${r1} + ${r2} = ${S}$ cm, et le segment mesure $${L}$ cm.\n${kind === 'coupe' ? `Comme $${S} > ${L}$, les arcs **se coupent** : on obtient un triangle.` : kind === 'vide' ? `Comme $${S} < ${L}$, les arcs **ne se coupent pas** : aucun triangle n'est possible.` : `Comme $${S} = ${L}$, les arcs **se touchent en un seul point du segment** : les trois points sont alignés.`}`,
        _v: { k: '5G4.arcs', mode, L, r1, r2 }
      }, TXT[kind], Object.keys(TXT).filter(k => k !== kind).map(k => TXT[k]).concat(['On ne peut pas savoir sans connaître un angle']));
    }
    if (fam === 'mediane_preuve') {
      const [A, B, C, I] = pts(4), T1 = `$${A}${B}${I}$`, T2 = `$${A}${C}${I}$`, mode = this.randChoice(['justif', 'etape', 'affirme', 'reciproque']);
      if (mode === 'justif') {
        return this._h5_mcq({
          title: 'Démontrer : médiane et aires',
          statement: `Dans le triangle $${A}${B}${C}$, le point $${I}$ est le milieu de $[${B}${C}]$. On veut démontrer que les triangles ${T1} et ${T2} ont la même aire.\n**Quelle justification est correcte ?**`,
          hint1: 'L\'aire d\'un triangle dépend de deux longueurs : lesquelles ? Compare-les pour les deux triangles.',
          hint2: `Les bases $[${B}${I}]$ et $[${I}${C}]$ sont sur la même droite, et les deux triangles ont le même sommet $${A}$ face à ces bases.`,
          solution: `$${I}$ est le milieu de $[${B}${C}]$, donc $${B}${I} = ${I}${C}$ : les bases ont la même longueur. La hauteur issue de $${A}$ est perpendiculaire à la droite $(${B}${C})$ qui porte ces bases : les deux triangles ont donc **la même hauteur**. Avec la formule $\\mathcal{A} = \\dfrac{\\text{base} \\times \\text{hauteur}}{2}$, ils ont la même aire.\nAttention : ils ne sont en général pas superposables, et $(${A}${I})$ n'est en général pas perpendiculaire à $[${B}${C}]$.`,
          _v: { k: '5G4.medp', mode, A, B, C, I }
        }, `Ils ont des bases de même longueur ($${B}${I} = ${I}${C}$) et la même hauteur, issue de $${A}$`, [`Ils sont superposables, car $(${A}${I})$ est un axe de symétrie du triangle`, `Ils ont la même hauteur issue de $${A}$, et cela suffit`, `La droite $(${A}${I})$ est perpendiculaire à $[${B}${C}]$`]);
      }
      if (mode === 'etape') {
        return this._h5_mcq({
          title: 'Démontrer : compléter une preuve',
          statement: `Voici une démonstration incomplète, dans le triangle $${A}${B}${C}$ où $${I}$ est le milieu de $[${B}${C}]$ :\n**Étape 1** : $${I}$ est le milieu de $[${B}${C}]$, donc $${B}${I} = ${I}${C}$.\n**Étape 2** : $\\ldots$\n**Étape 3** : $\\mathcal{A}_{${A}${B}${I}} = \\dfrac{${B}${I} \\times h}{2} = \\dfrac{${I}${C} \\times h}{2} = \\mathcal{A}_{${A}${C}${I}}$.\n**Quelle phrase complète l'étape 2 ?**`,
          hint1: 'Regarde l\'étape 3 : une même lettre apparaît dans les deux calculs d\'aire. Que désigne-t-elle ?',
          hint2: 'L\'étape 1 s\'occupe déjà des bases. Regarde ce qui, dans la formule de l\'aire, doit encore être commun aux deux triangles pour n\'utiliser qu\'une seule lettre.',
          solution: `Il faut justifier la lettre $h$ de l'étape 3 : les triangles ${T1} et ${T2} ont **la même hauteur $h$, issue de $${A}$**, car cette hauteur est perpendiculaire à la droite $(${B}${C})$, qui porte leurs bases.\nAucune autre information n'est utile : $[${A}${B}]$ et $[${A}${C}]$ n'ont en général pas la même longueur.`,
          _v: { k: '5G4.medp', mode, A, B, C, I }
        }, `Les triangles ${T1} et ${T2} ont la même hauteur $h$, issue de $${A}$`, [`Les triangles ${T1} et ${T2} sont rectangles en $${I}$`, `Les côtés $[${A}${B}]$ et $[${A}${C}]$ ont la même longueur`, `Les triangles ${T1} et ${T2} ont le même périmètre`]);
      }
      if (mode === 'affirme') {
        return this._h5_mcq({
          title: 'Démontrer : ce que dit la médiane',
          statement: `Dans le triangle $${A}${B}${C}$, la droite $(${A}${I})$ est la médiane issue de $${A}$ : $${I}$ est le milieu de $[${B}${C}]$.\n**Que peut-on affirmer à coup sûr ?**`,
          hint1: 'Une médiane passe par le milieu du côté opposé, mais elle n\'est en général pas perpendiculaire à ce côté.',
          hint2: `Compare les triangles ${T1} et ${T2} : leurs bases $[${B}${I}]$ et $[${I}${C}]$, puis leur hauteur issue de $${A}$.`,
          solution: `Les triangles ${T1} et ${T2} ont des bases de même longueur ($${B}${I} = ${I}${C}$) et la même hauteur issue de $${A}$ : ils ont **la même aire**.\nEn revanche, ils ne sont en général ni superposables, ni de même périmètre, et $(${A}${I})$ n'est en général pas perpendiculaire à $(${B}${C})$.`,
          _v: { k: '5G4.medp', mode, A, B, C, I }
        }, `Les triangles ${T1} et ${T2} ont la même aire`, [`Les triangles ${T1} et ${T2} sont superposables`, `Les triangles ${T1} et ${T2} ont le même périmètre`, `La droite $(${A}${I})$ est perpendiculaire à $(${B}${C})$`]);
      }
      const x = R(4, 40) + this.randChoice([0, 0.5]);
      return this._h5_q({
        title: 'Démontrer : médiane et aire totale',
        statement: `Dans le triangle $${A}${B}${C}$, le point $${I}$ est le milieu de $[${B}${C}]$. Le triangle ${T1} a une aire de $${N(x)}$ cm².\n**Quelle est l'aire (en cm²) du triangle $${A}${B}${C}$ ?**`,
        answer: this._h5_a(2 * x),
        hint1: `Compare les triangles ${T1} et ${T2} : que peux-tu dire de leurs bases et de leur hauteur issue de $${A}$ ?`,
        hint2: `$${B}${I} = ${I}${C}$ et la hauteur issue de $${A}$ est commune : les triangles ${T1} et ${T2} ont la même aire.`,
        solution: `**Étape 1** : $${I}$ est le milieu de $[${B}${C}]$, donc $${B}${I} = ${I}${C}$ ; les triangles ${T1} et ${T2} ont aussi la même hauteur issue de $${A}$. Ils ont donc la même aire : $${N(x)}$ cm² chacun.\n**Étape 2** : $\\mathcal{A}_{${A}${B}${C}} = 2 \\times ${N(x)} = ${N(2 * x)}$ cm².`,
        _v: { k: '5G4.medp', mode, x }
      });
    }
    if (fam === 'mediane_double') {
      const [A, B, C, I, J] = pts(5), S = 4 * R(3, 25), S2 = S / 2, S4 = S / 4;
      return this._h5_q({
        title: 'Défi : deux médianes successives',
        statement: `Dans le triangle $${A}${B}${C}$, le point $${I}$ est le milieu de $[${B}${C}]$ et $${J}$ est le milieu de $[${A}${I}]$. Le triangle $${A}${B}${C}$ a une aire de $${S}$ cm².\n**Quelle est l'aire (en cm²) du triangle $${A}${B}${J}$ ?**`,
        answer: this._h5_a(S4),
        hint1: `Repère deux médianes : $(${A}${I})$ dans le triangle $${A}${B}${C}$, puis celle issue de $${B}$ dans le triangle $${A}${B}${I}$.`,
        hint2: 'Une médiane partage un triangle en deux triangles de même aire : applique cette propriété deux fois.',
        solution: `**Étape 1** : $(${A}${I})$ est la médiane issue de $${A}$ du triangle $${A}${B}${C}$, donc $\\mathcal{A}_{${A}${B}${I}} = ${S} \\div 2 = ${S2}$ cm².\n**Étape 2** : dans le triangle $${A}${B}${I}$, $${J}$ est le milieu de $[${A}${I}]$, donc $(${B}${J})$ est la médiane issue de $${B}$ : $\\mathcal{A}_{${A}${B}${J}} = ${S2} \\div 2 = ${S4}$ cm².\n**Conclusion** : l'aire du triangle $${A}${B}${J}$ est $${S4}$ cm².`,
        _v: { k: '5G4.medd', S }
      });
    }
    if (fam === 'mediatrice_dist') {
      const d = R(3, 15) + this.randChoice([0, 0.5]), v = R(0, 1);
      const [M, E, F] = pts(3), [K, X, Y, Z] = pts(4);
      return this._h5_q({
        title: v ? 'Point de la médiatrice' : 'Point équidistant et médiatrice',
        statement: v ? `Le point $${M}$ appartient à la médiatrice du segment $[${E}${F}]$, et $${M}${E} = ${N(d)}$ cm.\n**Quelle est la longueur $${M}${F}$ (en cm) ?**` : `Le point $${K}$ est le point d'intersection des médiatrices du triangle $${X}${Y}${Z}$, et $${K}${X} = ${N(d)}$ cm.\n**Quelle est la longueur $${K}${Z}$ (en cm) ?**`,
        answer: this._h5_a(d),
        hint1: v ? 'Quelle propriété ont les points de la médiatrice d\'un segment vis-à-vis des extrémités de ce segment ?' : 'Ce point appartient aux trois médiatrices : à quelle distance est-il de chacun des sommets ?',
        hint2: "**Médiatrice** : tout point de la médiatrice d'un segment est à **égale distance** des extrémités de ce segment. Les trois médiatrices d'un triangle se coupent au centre du cercle circonscrit.",
        solution: v ? `$${M}$ est sur la médiatrice de $[${E}${F}]$, donc $${M}${F} = ${M}${E} = ${N(d)}$ cm.` : `$${K}$ est sur les médiatrices de $[${X}${Y}]$ et de $[${Y}${Z}]$, donc $${K}${X} = ${K}${Y}$ et $${K}${Y} = ${K}${Z}$. Ainsi $${K}${Z} = ${K}${X} = ${N(d)}$ cm : $${K}$ est le centre du cercle circonscrit à $${X}${Y}${Z}$.`,
        _v: { k: '5G4.id', d }
      });
    }
    if (fam === 'droites_vocab') {
      const [P, Q, S] = pts(3), tri = `$${P}${Q}${S}$`, side = `[${Q}${S}]`;
      const kind = this.randChoice(['hauteur', 'mediane', 'mediatrice']);
      const NOM = { hauteur: `la hauteur issue de $${P}$`, mediane: `la médiane issue de $${P}$`, mediatrice: `la médiatrice de $${side}$` };
      const DEF = {
        hauteur: `la droite qui passe par $${P}$ et qui est perpendiculaire à $(${Q}${S})$`,
        mediane: `la droite qui passe par $${P}$ et par le milieu de $${side}$`,
        mediatrice: `la droite perpendiculaire à $${side}$ en son milieu`
      };
      const mode = this.randChoice(['def2nom', 'nom2def', 'equi', 'equi']);
      const H2 = DRT;
      if (mode === 'equi') {
        const M = pts(4).find(x => ![P, Q, S].includes(x));
        return this._h5_mcq({
          title: 'Droites remarquables : point équidistant',
          statement: `Dans le triangle ${tri}, un point $${M}$ vérifie $${M}${Q} = ${M}${S}$.\n**Que peut-on affirmer à coup sûr ?**`,
          hint1: `Un point à égale distance de $${Q}$ et de $${S}$ n'est pas forcément sur le segment $${side}$ : pense à la droite formée par tous ces points.`,
          hint2: "**Médiatrice** : un point est à égale distance des extrémités d'un segment si et seulement s'il appartient à la médiatrice de ce segment.",
          solution: `$${M}$ est à égale distance de $${Q}$ et de $${S}$, donc $${M}$ appartient à **la médiatrice de $${side}$**.\nAttention : $${M}$ n'est pas forcément le milieu de $${side}$ (il peut être en dehors du segment), et rien n'indique qu'il soit sur une droite passant par $${P}$.`,
          _v: { k: '5G4.voc', mode, P, Q, S }
        }, `$${M}$ appartient à la médiatrice de $${side}$`, [`$${M}$ est le milieu de $${side}$`, `$${M}$ appartient à la médiane issue de $${P}$`, `$${M}$ appartient à la hauteur issue de $${P}$`]);
      }
      if (mode === 'def2nom') {
        const dist = Object.keys(NOM).filter(k => k !== kind).map(k => NOM[k]);
        dist.push(kind === 'mediatrice' ? `la médiatrice de $[${P}${Q}]$` : kind === 'hauteur' ? `la hauteur issue de $${Q}$` : `la médiane issue de $${S}$`);
        return this._h5_mcq({
          title: 'Droites remarquables : nommer une droite',
          statement: `Dans le triangle ${tri}, comment s'appelle ${DEF[kind]} ?`,
          hint1: kind === 'mediane' ? 'Le mot « médiane » évoque le « milieu » : une médiane relie un sommet à un milieu.' : 'Regarde si la droite passe par un sommet du triangle et si elle forme un angle droit avec un côté.',
          hint2: H2,
          solution: `Il s'agit de **${NOM[kind]}**.\n${kind === 'hauteur' ? `Elle passe par le sommet $${P}$ et elle est perpendiculaire au côté opposé $(${Q}${S})$ : c'est une hauteur (pas une médiane, qui passerait par le milieu de $${side}$).` : kind === 'mediane' ? `Elle passe par le sommet $${P}$ et par le milieu du côté opposé $${side}$ : c'est une médiane (elle n'est en général pas perpendiculaire à $${side}$).` : `Elle est perpendiculaire à $${side}$ et passe par son milieu : c'est une médiatrice ; en général, elle ne passe par aucun sommet du triangle.`}`,
          _v: { k: '5G4.voc', mode, kind, P, Q, S }
        }, NOM[kind], dist);
      }
      const dist = Object.keys(DEF).filter(k => k !== kind).map(k => DEF[k]);
      dist.push(kind === 'hauteur' ? `la droite qui passe par $${P}$ et qui est parallèle à $(${Q}${S})$` : kind === 'mediane' ? `la droite qui passe par $${Q}$ et par le milieu de $[${P}${S}]$` : `la droite qui coupe $${side}$ en son milieu`);
      return this._h5_mcq({
        title: 'Droites remarquables : définition',
        statement: `Dans le triangle ${tri}, qu'appelle-t-on **${NOM[kind]}** ?`,
        hint1: kind === 'mediatrice' ? 'Une médiatrice est définie à partir d\'un segment seulement : on ne parle d\'aucun sommet.' : `La droite cherchée passe par le sommet $${P}$ : à quoi doit-elle être reliée sur le côté opposé ?`,
        hint2: H2,
        solution: `${NOM[kind].charAt(0).toUpperCase() + NOM[kind].slice(1)} est **${DEF[kind]}**.`,
        _v: { k: '5G4.voc', mode, kind, P, Q, S }
      }, DEF[kind], dist);
    }
    if (fam === 'aire_simple') {
      const b = R(3, 15), h = R(2, 12) * (b % 2 ? 2 : 1);
      return this._h5_q({
        title: 'Aire d\'un triangle (application)',
        statement: `Un triangle a une base de $${b}$ cm et une hauteur relative à cette base de $${h}$ cm.\n**Quelle est son aire (en cm²) ?**`,
        answer: this._h5_a(b * h / 2),
        hint1: 'Applique la formule de l\'aire du triangle : n\'oublie pas la division par 2.',
        hint2: AIR,
        solution: `$\\mathcal{A} = \\dfrac{${b} \\times ${h}}{2} = \\dfrac{${b * h}}{2} = ${N(b * h / 2)}$.\n**Conclusion** : l'aire est $${N(b * h / 2)}$ cm².`,
        _v: { k: '5G4.aire', b, h }
      });
    }
    if (fam === 'cercle_circ') {
      const half = Math.random() < 0.4, r = half ? R(5, 25) : R(3, 12) + this.randChoice([0, 0, 0.5]);
      const [A, B, C] = pts(3), [s1, s2] = this.shuffle([A, B, C]).slice(0, 2);
      const res = half ? r / 2 : 2 * r;
      return this._h5_q({
        title: 'Cercle circonscrit',
        statement: half
          ? `Le point $O$ est le point de concours des médiatrices du triangle $${A}${B}${C}$. Le cercle de centre $O$ qui passe par $${A}$, $${B}$ et $${C}$ a un diamètre de $${N(r)}$ cm.\n**Quelle est la longueur $O${s1}$ (en cm) ?**`
          : `Le point $O$ est le point de concours des médiatrices du triangle $${A}${B}${C}$, et $O${s1} = ${N(r)}$ cm.\n**Quel est le diamètre (en cm) du cercle passant par $${A}$, $${B}$ et $${C}$ ?**`,
        answer: this._h5_a(res),
        hint1: half ? 'La distance du centre d\'un cercle à un point du cercle est son rayon : quel lien y a-t-il entre rayon et diamètre ?' : 'Le point de concours des médiatrices est à égale distance des trois sommets : c\'est le centre d\'un cercle particulier. Quel est son rayon ?',
        hint2: "Le point de concours des médiatrices d'un triangle est le **centre du cercle circonscrit** au triangle ; le diamètre d'un cercle est le double de son rayon.",
        solution: half
          ? `**Étape 1** : $O$ est sur les trois médiatrices, donc $O${A} = O${B} = O${C}$ : c'est le rayon du cercle circonscrit.\n**Étape 2** : rayon $= ${N(r)} \\div 2 = ${N(res)}$ cm, donc $O${s1} = ${N(res)}$ cm.`
          : `**Étape 1** : $O$ est sur les trois médiatrices, donc $O${A} = O${B} = O${C} = ${N(r)}$ cm (en particulier $O${s2} = O${s1}$) : le cercle de centre $O$ et de rayon $${N(r)}$ cm passe par $${A}$, $${B}$ et $${C}$.\n**Étape 2** : diamètre $= 2 \\times ${N(r)} = ${N(res)}$ cm.`,
        _v: { k: '5G4.diam', r, half }
      });
    }
    if (fam === 'droite_fig') {
      const ty = this.randChoice(['hauteur', 'mediane', 'mediatrice']), xA = ty === 'mediane' ? R(90, 140) : ty === 'hauteur' ? R(90, 230) : R(80, 120);
      const NAMES = { hauteur: 'la hauteur issue de A', mediane: 'la médiane issue de A', mediatrice: 'la médiatrice de [BC]' };
      return this._h5_mcq({
        title: 'Reconnaître une droite remarquable',
        statement: `**Quelle droite remarquable du triangle $ABC$ a été tracée en rouge ?** (les codages sont à lire attentivement)\n${this._h5_triH(xA, { line: ty })}`,
        hint1: 'Regarde les codages : y a-t-il un angle droit ? des segments de même longueur ? la droite passe-t-elle par un sommet ?',
        hint2: "**Droites remarquables** : la **médiatrice** d'un segment est perpendiculaire à ce segment en son milieu ; la **hauteur** issue d'un sommet passe par ce sommet et est perpendiculaire au côté opposé ; la **médiane** issue d'un sommet passe par ce sommet et par le milieu du côté opposé.",
        solution: ty === 'hauteur' ? 'La droite rouge passe par $A$ et est perpendiculaire à $(BC)$ (codage de l\'angle droit) : c\'est **la hauteur issue de A**.' : ty === 'mediane' ? 'La droite rouge passe par $A$ et par le milieu $I$ de $[BC]$ (codage des longueurs égales), sans angle droit : c\'est **la médiane issue de A**.' : 'La droite rouge est perpendiculaire à $[BC]$ en son milieu $I$ et ne passe pas par $A$ : c\'est **la médiatrice de [BC]**.',
        _v: { k: '5G4.fig', ty }
      }, NAMES[ty], Object.keys(NAMES).filter(k => k !== ty).map(k => NAMES[k]).concat([ty === 'mediatrice' ? 'la médiatrice de [AB]' : 'la hauteur issue de B']));
    }
    if (fam === 'aire_tri_fig') {
      const obt = Math.random() < 0.5, gauche = obt && Math.random() < 0.5, b = R(4, 12);
      const h = !obt && b === 4 ? R(3, 7) : R(3, 9), dmax = Math.hypot(b, h);
      const side = gauche ? Math.floor(dmax) + R(1, 3) : obt ? h + R(1, 4) : h + R(1, Math.min(4, Math.ceil(dmax) - 1 - h));
      const xA = gauche ? R(34, 46) : obt ? R(275, 300) : R(100, 220);
      return this._h5_q({
        title: obt ? 'Aire d\'un triangle (hauteur extérieure)' : 'Aire d\'un triangle sur une figure',
        statement: `Sur la figure (qui n'est pas en vraie grandeur), $BC = ${b}$ cm, $AH = ${h}$ cm et $AC = ${side}$ cm.\n**Quelle est l'aire du triangle $ABC$ (en cm²) ?**\n${this._h5_triH(xA, { lab: { base: `${b} cm`, h: `${h} cm`, side: `${side} cm` } })}`,
        answer: this._h5_a(b * h / 2),
        hint1: 'Repère la hauteur tracée et le côté auquel elle est perpendiculaire : seule cette longueur et ce côté servent au calcul.',
        hint2: AIR + ' La hauteur peut être à l\'extérieur du triangle (triangle obtusangle) : on prolonge alors le côté.',
        solution: `**Étape 1** : $[AH]$ est la hauteur relative au côté $[BC]$ ; la longueur $AC$ ne sert pas.\n**Étape 2** : $\\mathcal{A} = \\dfrac{BC \\times AH}{2} = \\dfrac{${b} \\times ${h}}{2} = ${N(b * h / 2)}$.\n**Conclusion** : l'aire est $${N(b * h / 2)}$ cm².`,
        _v: { k: '5G4.aire', b, h }
      });
    }
    if (fam === 'aire_composee') {
      const L = R(5, 14), l = R(3, 9), h = R(2, 8);
      return this._h5_q({
        title: 'Aire d\'une figure composée',
        statement: `Une figure est formée d'un rectangle de $${L}$ cm sur $${l}$ cm, surmonté d'un triangle dont la base est la longueur du rectangle ($${L}$ cm) et dont la hauteur relative à cette base mesure $${h}$ cm.\n**Quelle est l'aire de la figure (en cm²) ?**`,
        answer: this._h5_a(L * l + L * h / 2),
        hint1: 'Découpe la figure en deux figures simples, calcule l\'aire de chacune, puis additionne.',
        hint2: AIR + ' Aire du rectangle : $L \\times \\ell$.',
        solution: `**Étape 1** : rectangle : $${L} \\times ${l} = ${L * l}$ cm².\n**Étape 2** : triangle : $\\dfrac{${L} \\times ${h}}{2} = ${N(L * h / 2)}$ cm².\n**Étape 3** : total : $${L * l} + ${N(L * h / 2)} = ${N(L * l + L * h / 2)}$ cm².`,
        _v: { k: '5G4.comp', L, l, h }
      });
    }
    if (fam === 'aire_composee2') {
      const L = R(8, 16), l = R(6, 12), a = R(2, l - 2), b = R(2, L - 4), c = R(2, L - b - 1);
      const A1 = a * b / 2, A2 = c * (l - a) / 2, tot = L * l - A1 - A2;
      return this._h5_q({
        title: 'Défi : aire par soustraction',
        statement: `Dans un rectangle $ABCD$ de longueur $AB = ${L}$ cm et de largeur $BC = ${l}$ cm, on découpe deux coins triangulaires rectangles :\n- l'un a des côtés de l'angle droit de $${a}$ cm et $${b}$ cm ;\n- l'autre a des côtés de l'angle droit de $${c}$ cm et $${l - a}$ cm.\n**Quelle est l'aire (en cm²) de la plaque restante ?**`,
        answer: this._h5_a(tot),
        hint1: 'Calcule l\'aire du rectangle entier, puis l\'aire de chacun des deux triangles découpés.',
        hint2: AIR + ' Dans un triangle rectangle, les côtés de l\'angle droit sont une base et la hauteur associée.',
        solution: `**Étape 1** : rectangle : $${L} \\times ${l} = ${L * l}$ cm².\n**Étape 2** : triangles : $\\dfrac{${a} \\times ${b}}{2} = ${N(A1)}$ cm² et $\\dfrac{${c} \\times ${l - a}}{2} = ${N(A2)}$ cm².\n**Étape 3** : $${L * l} - ${N(A1)} - ${N(A2)} = ${N(tot)}$ cm².\n**Conclusion** : l'aire restante est $${N(tot)}$ cm².`,
        _v: { k: '5G4.comp2', L, l, a, b, c }
      });
    }
    if (fam === 'ineg_intervalle') {
      const a = R(3, 12), b = R(3, 12, [a]);
      return this._h5_q({
        title: 'Pour aller plus loin : longueurs possibles',
        statement: `**Pour aller plus loin** : on admet l'**inégalité triangulaire** (chaque côté d'un triangle est strictement plus court que la somme des deux autres).\nDans un triangle $ABC$, $AB = ${a}$ cm et $BC = ${b}$ cm. La longueur $AC$, en cm, est un **nombre entier**.\n**Combien de valeurs sont possibles pour $AC$ ?**`,
        answer: String(2 * Math.min(a, b) - 1),
        hint1: 'Cherche la plus petite et la plus grande valeur possible pour $AC$ en appliquant l\'inégalité triangulaire dans les deux sens.',
        hint2: INEG + ' Ainsi, $AC$ doit être strictement inférieur à $AB + BC$, et $AC + $ le plus petit côté connu doit dépasser le plus grand.',
        solution: `**Étape 1** : $AC < ${a} + ${b} = ${a + b}$.\n**Étape 2** : le plus grand côté connu ($${Math.max(a, b)}$ cm) doit être inférieur à $AC + ${Math.min(a, b)}$, donc $AC > ${Math.max(a, b) - Math.min(a, b)}$.\n**Étape 3** : les entiers strictement compris entre $${Math.abs(a - b)}$ et $${a + b}$ vont de $${Math.abs(a - b) + 1}$ à $${a + b - 1}$.\n**Conclusion** : il y a $${2 * Math.min(a, b) - 1}$ valeurs possibles.`,
        _v: { k: '5G4.int', a, b }
      });
    }
    if (fam === 'ineg_max') {
      const a = R(3, 15), b = R(3, 15), dec = Math.random() < 0.5;
      return this._h5_q({
        title: 'Pour aller plus loin : plus grande longueur possible',
        statement: `**Pour aller plus loin** : on admet l'**inégalité triangulaire** (chaque côté d'un triangle est strictement plus court que la somme des deux autres).\nOn veut construire un triangle $EFG$ avec $EF = ${a}$ cm et $FG = ${b}$ cm. La longueur $EG$ s'exprime en ${dec ? 'millimètres par un nombre entier' : 'centimètres par un nombre entier'}.\n**Quelle est la plus grande valeur possible de $EG$ (en ${dec ? 'mm' : 'cm'}) ?**`,
        answer: String(dec ? (a + b) * 10 - 1 : a + b - 1),
        hint1: dec ? 'Convertis d\'abord les longueurs en millimètres, puis applique l\'inégalité triangulaire.' : 'La longueur $EG$ doit être strictement inférieure à une certaine somme.',
        hint2: INEG,
        solution: `**Étape 1** : $EG < EF + FG = ${a} + ${b} = ${a + b}$ cm${dec ? `, soit $${(a + b) * 10}$ mm` : ''} (l'égalité donnerait des points alignés).\n**Étape 2** : le plus grand entier strictement inférieur est $${dec ? (a + b) * 10 - 1 : a + b - 1}$.\n**Conclusion** : $EG$ vaut au plus $${dec ? (a + b) * 10 - 1 : a + b - 1}$ ${dec ? 'mm' : 'cm'}.`,
        _v: { k: '5G4.max', a, b, dec }
      });
    }
    const b = 2 * R(3, 10), h = R(3, 12), A = b * h / 2;
    return this._h5_q({
      title: 'Défi : médiane et aires',
      statement: `Dans le triangle $ABC$, $I$ est le milieu de $[BC]$. On sait que $BC = ${b}$ cm et que la hauteur issue de $A$ mesure $${h}$ cm.\n**Quelle est l'aire du triangle $ABI$ (en cm²) ?**`,
      answer: this._h5_a(A / 2),
      hint1: 'Les triangles $ABI$ et $ABC$ ont la même hauteur issue de $A$ : compare leurs bases.',
      hint2: AIR + ' Pour le triangle $ABI$, la base est $[BI]$ et la hauteur est celle issue de $A$.',
      solution: `**Étape 1** : $BI = ${b} \\div 2 = ${b / 2}$ cm.\n**Étape 2** : la hauteur issue de $A$ est la même pour $ABI$ : $\\mathcal{A}_{ABI} = \\dfrac{${b / 2} \\times ${h}}{2} = ${N(A / 2)}$ cm².\n**Conclusion** : l'aire de $ABI$ est $${N(A / 2)}$ cm² (la moitié de celle de $ABC$).`,
      _v: { k: '5G4.med', b, h }
    });
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5G4() {
      const A = 2 * rnd(10, 40, [30]), B = (180 - A) / 2;
      const v = { A, B, C: B };
      if (Math.random() < 0.5) {
        return {
          type: 'relations', sujet: 'angles d\'un triangle isocèle', intro: `Le triangle $ABC$ est isocèle en $A$ et $\\widehat{A} = ${A}^\\circ$. ${nom()} cherche $\\widehat{C}$.`, fausse: 1, v,
          lignes: [`$\\widehat{B} = \\widehat{A} = ${A}^\\circ$`, `$\\widehat{C} = 180^\\circ - ${A}^\\circ - ${A}^\\circ$`, `$\\widehat{C} = ${180 - 2 * A}^\\circ$`],
          pourquoi: 'Isocèle en $A$ : ce sont les angles **à la base**, $\\widehat{B}$ et $\\widehat{C}$, qui sont égaux.',
          correction: `$\\widehat{B} + \\widehat{C} = 180 - ${A} = ${180 - A}^\\circ$, donc $\\widehat{C} = ${180 - A} \\div 2 = ${B}^\\circ$.`,
          demande: 'Combien mesure $\\widehat{C}$, en degrés ?', reponse: B, cible: 'C',
          indice: 'Dessine le triangle et code les deux côtés égaux.', indice2: 'Les angles égaux sont opposés aux côtés égaux.'
        };
      }
      return {
        type: 'relations', sujet: 'angles d\'un triangle isocèle', intro: `Le triangle $ABC$ est isocèle en $A$ et $\\widehat{A} = ${A}^\\circ$. ${nom()} cherche $\\widehat{C}$.`, fausse: 3, v,
        lignes: [`$\\widehat{B} = \\widehat{C}$`, `$\\widehat{B} + \\widehat{C} = 180^\\circ - ${A}^\\circ = ${180 - A}^\\circ$`, `$\\widehat{C} = ${180 - A}^\\circ$`],
        pourquoi: `$${180 - A}^\\circ$ est la mesure des deux angles **réunis** : il faut partager en deux.`,
        correction: `$\\widehat{C} = ${180 - A} \\div 2 = ${B}^\\circ$.`,
        demande: 'Combien mesure $\\widehat{C}$, en degrés ?', reponse: B, cible: 'C',
        indice: 'Vérifie que la somme des trois angles fait bien $180^\\circ$.', indice2: 'Deux angles égaux se partagent leur somme.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const ordre = (o) => {
    const n = o.etapes.length, place = [...Array(n).keys()];
    do { for (let i = n - 1; i > 0; i--) { const j = rnd(0, i); [place[i], place[j]] = [place[j], place[i]]; } } while (place.every((x, i) => x === i));
    const L = 'ABCDEF', rep = o.etapes.map((e, i) => L[place.indexOf(i)]);
    const bloc = (e) => (o.code ? `\`${e.replace(/^ +/, (s) => '····'.repeat(s.length / 4))}\`` : e);
    return {
      type: 'exact', title: o.code ? 'Remettre un programme dans l\'ordre' : `Remettre ${o.redaction ? 'une rédaction' : 'une démonstration'} dans l'ordre`,
      skill: o.code ? 'Reconstituer un algorithme' : 'Organiser un raisonnement',
      statement: `${o.sujet}\n\n${place.map((e, i) => `**${L[i]}.** ${bloc(o.etapes[e])}`).join('\n\n')}\n\n${o.code ? 'Les points au début d\'une ligne marquent son décalage vers la droite. ' : ''}**Dans quel ordre faut-il placer ces ${n} ${o.code ? 'lignes' : 'étapes'} ?**\n\n*Écrire les ${n} lettres à la suite, par exemple ${L.slice(0, n).split('').reverse().join('')}.*`,
      answer: rep.join(''), acceptedAnswers: [' ', ', ', ',', '-', ' - ', ';', ' ; '].map((s) => rep.join(s)), placeholder: `${n} lettres`,
      hint1: o.indice || 'Cherche d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.',
      hint2: `L'étape **${rep[0]}** vient en premier et l'étape **${rep[n - 1]}** en dernier.`,
      solution: `L'ordre est **${rep.join('')}**.\n\n${o.etapes.map((e, i) => `**${rep[i]}.** ${bloc(e)}`).join('\n\n')}\n\n**À retenir.** ${o.retenir}`
    };
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_5G4(tier) {
      if (tier < 2 || tier > 3) return null;
      const a = rnd(35, 80), b = rnd(35, 80, [a]);
      return ordre({
        redaction: true, sujet: `$ABC$ est un triangle avec $\\widehat{A} = ${a}^\\circ$ et $\\widehat{B} = ${b}^\\circ$. On veut calculer $\\widehat{C}$. Les étapes sont mélangées.`,
        etapes: ['Dans un triangle, la somme des mesures des angles est égale à $180^\\circ$.', `On applique cette propriété au triangle $ABC$ : $${a} + ${b} + \\widehat{C} = 180$.`, `En ajoutant les deux angles connus, l'égalité devient $${a + b} + \\widehat{C} = 180$.`, `On retire $${a + b}$ aux deux membres : $\\widehat{C} = 180 - ${a + b}$.`, `L'angle $\\widehat{C}$ mesure donc $${180 - a - b}^\\circ$.`],
        retenir: 'On cite la propriété, on l\'applique à la figure, on calcule, puis on conclut par une phrase.'
      });
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--danger, #dc2626)';
const exo = (o) => Object.assign({ type: 'exact' }, o);
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, c = INK, size = 14) => `<text x="${R(x)}" y="${R(y)}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="${size}" font-weight="700" fill="${c}">${s}</text>`;
const L = (x1, y1, x2, y2, c = INK, w = 2) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${c}" stroke-width="${w}"/>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_5G4(tier) {
      if (tier > 3) return null;
      const h = 110, d = 60, fig = (label, plus) => svg(240, 165, label, `<polygon points="120,25 ${120 - d},${25 + h} ${120 + d},${25 + h}" fill="${BLUE}" fill-opacity="0.08" stroke="${INK}" stroke-width="2"/>` + L(120, 25, 120, 25 + h, RED) + `<path d="M 120 ${25 + h - 10} h 10 v 10" fill="none" stroke="${INK}" stroke-width="1.6"/>` + L(84, 78, 96, 84, RED) + L(144, 84, 156, 78, RED) + T(120, 18, 'A') + T(120 - d - 11, 25 + h + 6, 'B') + T(120 + d + 11, 25 + h + 6, 'C') + T(120, 25 + h + 20, 'H') + (plus || ''));
      if (tier === 1) {
        const b = 2 * rnd(2, 12) + (Math.random() < 0.3 ? 1 : 0);
        return exo({
          title: 'Hauteur d\'un triangle isocèle', skill: 'Utiliser les droites remarquables d\'un triangle particulier',
          statement: `${fig(`Triangle ABC isocèle en A. La hauteur issue de A coupe le côté BC en H. BC = ${b} cm.`)}$ABC$ est isocèle en $A$ et $BC = ${b}$ cm. La hauteur issue de $A$ coupe $[BC]$ en $H$. Quelle est la longueur $BH$, en cm ?`, answer: txt(b / 2),
          hint1: 'Dans un triangle isocèle, l\'axe de symétrie passe par le sommet principal.', hint2: 'La hauteur issue de $A$ est aussi la médiatrice de $[BC]$.',
          solution: `Dans un triangle isocèle en $A$, la hauteur issue de $A$ est aussi la médiane et la médiatrice de $[BC]$ : $H$ est le milieu de $[BC]$.\n\n$BH = ${b} \\div 2 = ${dec(b / 2)}$ cm.`
        });
      }
      if (tier === 2) {
        const A = 2 * rnd(12, 55);
        return exo({
          title: 'Bissectrice d\'un triangle isocèle', skill: 'Utiliser les droites remarquables d\'un triangle particulier',
          statement: `${fig(`Triangle ABC isocèle en A. La médiane issue de A coupe le côté BC en H. Angle BAC : ${A} degrés.`)}$ABC$ est isocèle en $A$ et $\\widehat{BAC} = ${A}^\\circ$. La médiane issue de $A$ coupe $[BC]$ en $H$. Combien mesure l'angle $\\widehat{ABH}$, en degrés ?`, answer: String(90 - A / 2),
          hint1: 'La médiane issue de $A$ est portée par l\'axe de symétrie du triangle.', hint2: 'Le triangle $ABH$ est rectangle en $H$ ; que vaut l\'angle $\\widehat{BAH}$ ?',
          solution: `La médiane issue de $A$ est l'axe de symétrie du triangle isocèle : elle est aussi la hauteur et la bissectrice issues de $A$.\n\nDonc $\\widehat{BAH} = ${A} \\div 2 = ${A / 2}^\\circ$ et $\\widehat{AHB} = 90^\\circ$. Ainsi $\\widehat{ABH} = 180 - 90 - ${A / 2} = ${90 - A / 2}^\\circ$.`
        });
      }
      const c = 2 * rnd(2, 12);
      return pick([() => exo({
        title: 'Droites remarquables d\'un triangle équilatéral', skill: 'Utiliser les droites remarquables d\'un triangle particulier',
        statement: `$ABC$ est un triangle équilatéral de côté $${c}$ cm. La hauteur issue de $A$ coupe $[BC]$ en $H$. Une fourmi part de $B$, suit $[BA]$, puis $[AC]$, puis $[CB]$, et s'arrête en $H$. Quelle distance parcourt-elle, en cm ?`, answer: String(3 * c - c / 2),
        hint1: 'Un triangle équilatéral est isocèle en chacun de ses sommets.', hint2: '$H$ est le milieu de $[BC]$.',
        solution: `Dans un triangle équilatéral, chaque hauteur est aussi une médiane, une médiatrice et une bissectrice : $CH = ${c} \\div 2 = ${c / 2}$ cm.\n\nLa fourmi parcourt $BA + AC + CH = ${c} + ${c} + ${c / 2} = ${2 * c + c / 2}$ cm.`
      }), () => {
        const a = rnd(20, 70, [45]);
        return exo({
          title: 'Médiane ou hauteur : reconnaître un triangle isocèle', skill: 'Utiliser les droites remarquables d\'un triangle particulier',
          statement: `Dans le triangle $ABC$, la hauteur issue de $A$ passe par le milieu de $[BC]$. On sait que $\\widehat{ABC} = ${a}^\\circ$. Combien mesure l'angle $\\widehat{BAC}$, en degrés ?`, answer: String(180 - 2 * a),
          hint1: 'Cette hauteur est perpendiculaire à $[BC]$ en son milieu : quelle droite remarquable est-ce aussi ?', hint2: '$A$ est sur la médiatrice de $[BC]$ : compare $AB$ et $AC$.',
          solution: `La hauteur issue de $A$ est perpendiculaire à $[BC]$ et passe par son milieu : c'est la médiatrice de $[BC]$. Le point $A$ est donc à égale distance de $B$ et de $C$ : $ABC$ est isocèle en $A$.\n\nSes angles à la base sont égaux : $\\widehat{BAC} = 180 - 2 \\times ${a} = ${180 - 2 * a}^\\circ$.`
        });
      }])();
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5G4"] = "4b2ba2";

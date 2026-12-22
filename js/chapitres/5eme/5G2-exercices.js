// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5G2(tier = 1, mastery = 0) {
    return this._h5_run('5G2', tier, mastery);
  },
_h5_old5G2(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['milieu_def', 'demi_tour', 'segment_image']);
      if (subType === 'milieu_def') {
        const [o, c] = this.shuffle('ABCDEFGHIJKLMNPRSTUVZ'.split('')).slice(0, 2);
        const tri = { orig: o, img: `${o}'`, ctr: c };
        const seg = `[${tri.orig}${tri.img}]`;
        const correct = `Le milieu du segment ${seg}`;
        const opts = this.shuffle([
          correct,
          `Un point de la médiatrice du segment ${seg}`,
          `Une extrémité du segment ${seg}`,
          `Un point du segment ${seg} plus proche de ${tri.orig} que de ${tri.img}`
        ]);
        const v = this.randInt(0, 2);
        return {
          chapterId: '5G2',
          tier: 1,
          title: "Définition de la symétrie centrale (5ème)",
          statement: [
            `Si le point $${tri.img}$ est le symétrique du point $${tri.orig}$ par rapport à $${tri.ctr}$, que représente le point $${tri.ctr}$ pour le segment $${seg}$ ?`,
            `Les points $${tri.orig}$ et $${tri.img}$ sont symétriques par rapport au point $${tri.ctr}$. **Que peut-on dire du point $${tri.ctr}$ ?**`,
            `Le point $${tri.img}$ est l'image du point $${tri.orig}$ par la symétrie de centre $${tri.ctr}$. **Quelle est la position de $${tri.ctr}$ ?**`
          ][v],
          type: "mcq",
          options: opts,
          answer: correct,
          correctIndex: opts.indexOf(correct),
          hint1: `La symétrie centrale de centre ${tri.ctr} est un demi-tour autour de ${tri.ctr}.`,
          solution: `Par définition, le centre de symétrie $${tri.ctr}$ est le milieu du segment $${seg}$ qui relie le point à son image : $${tri.ctr}$ est sur $${seg}$ et $${tri.ctr}${tri.orig} = ${tri.ctr}${tri.img}$.\nAttention : un point de la médiatrice de $${seg}$ est à égale distance de $${tri.orig}$ et de $${tri.img}$, mais n'est pas forcément sur le segment ; c'est la symétrie **axiale** qui fait intervenir la médiatrice.`
        };
      } else if (subType === 'demi_tour') {
        const [c, f, g, h] = this.shuffle('ABCDEFGHIJKLMNPRSTUVZ'.split('')).slice(0, 4);
        const fig = this.randChoice([`du triangle $${f}${g}${h}$`, `du segment $[${f}${g}]$`, `du point $${f}$`, 'du drapeau dessiné sur la feuille']);
        const opts = this.shuffle(["180°", "90°", "360°", this.randChoice(["45°", "270°"])]);
        return {
          chapterId: '5G2',
          tier: 1,
          title: "Angle du demi-tour en symétrie centrale",
          statement: `On construit l'image ${fig} par la symétrie de centre $${c}$.\n**Cette symétrie fait tourner la figure autour de $${c}$ d'un angle de :**`,
          type: "mcq",
          options: opts,
          answer: "180°",
          correctIndex: opts.indexOf("180°"),
          hint1: "Une symétrie centrale est un demi-tour : quelle fraction d'un tour complet est-ce ?",
          solution: `La symétrie de centre $${c}$ est un **demi-tour** autour de $${c}$ : la figure tourne de **180°** (un quart de tour correspondrait à 90°, un tour complet à 360° et ramènerait la figure à sa place).`
        };
      } else {
        const L = this.randInt(5, 12);
        return {
          chapterId: '5G2',
          tier: 1,
          title: "Longueur du segment image",
          statement: `Le segment $[A'B']$ est le symétrique du segment $[AB]$ par rapport à un point $O$. Sachant que $AB = ${L}\\text{ cm}$, quelle est la longueur de $[A'B']$ en cm ?`,
          type: "exact",
          answer: String(L),
          hint1: "La symétrie centrale conserve les longueurs des segments.",
          solution: `Comme la symétrie centrale conserve les longueurs, on a $A'B' = AB = ${L}\\text{ cm}$.`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['segment_len', 'triangle_perim', 'center_dist']);
      if (subType === 'segment_len') {
        const L = this.randInt(4, 12);
        return {
          chapterId: '5G2',
          tier: 2,
          title: "Conservation de la longueur d'un segment (5ème)",
          statement: `Un segment $[AB]$ mesure $${L}\\text{ cm}$.\n**Quelle est la longueur de son image $[A'B']$ par une symétrie centrale ?**`,
          type: "exact",
          answer: String(L),
          hint1: "La symétrie centrale est un demi-tour qui conserve les distances.",
          solution: `La symétrie centrale conserve les longueurs, donc $A'B' = AB = ${L}\\text{ cm}$.`
        };
      } else if (subType === 'triangle_perim') {
        const a = this.randInt(3, 7);
        const b = this.randInt(4, 8);
        const c = this.randInt(5, 9);
        const perim = a + b + c;
        return {
          chapterId: '5G2',
          tier: 2,
          title: "Conservation du périmètre par symétrie centrale",
          statement: `Un triangle $ABC$ a pour côtés $AB = ${a}\\text{ cm}$, $BC = ${b}\\text{ cm}$ et $AC = ${c}\\text{ cm}$.\n**Quel est le périmètre en cm de son triangle symétrique $A'B'C'$ ?**`,
          type: "exact",
          answer: String(perim),
          hint1: `Calcule le périmètre du triangle $ABC$ : $${a} + ${b} + ${c}$. La symétrie centrale conserve les périmètres.`,
          solution: `$$\\mathcal{P} = ${a} + ${b} + ${c} = ${perim}\\text{ cm}$$\nLa symétrie centrale conservant les distances, le périmètre reste de **${perim} cm**.`
        };
      } else {
        const d = this.randInt(3, 9);
        return {
          chapterId: '5G2',
          tier: 2,
          title: "Distance entre le point et son image",
          statement: `Le point $A'$ est le symétrique de $A$ par rapport à $O$. On sait que la distance $OA = ${d}\\text{ cm}$.\n**Quelle est la longueur totale du segment $[AA']$ en cm ?**`,
          type: "exact",
          answer: String(d * 2),
          hint1: `$O$ est le milieu de $[AA']$, donc $AA' = 2 \\times OA$.`,
          solution: `$$AA' = 2 \\times OA = 2 \\times ${d} = ${d * 2}\\text{ cm}$$`
        };
      }
    } else if (t === 3) {
      const subType = this.randChoice(['angle_conserv', 'parallel_property']);
      if (subType === 'angle_conserv') {
        const deg = this.randInt(25, 75);
        return {
          chapterId: '5G2',
          tier: 3,
          title: "Conservation des angles (5ème)",
          statement: `Un angle $\\widehat{ABC}$ mesure $${deg}^\\circ$. Par une symétrie centrale, quelle est la mesure de son angle image en degrés ?`,
          type: "exact",
          answer: String(deg),
          hint1: "La symétrie centrale conserve les mesures d'angles.",
          solution: `La symétrie centrale conserve les angles, donc l'angle image mesure également $${deg}^\\circ$.`
        };
      } else {
        const [p, q, c] = this.shuffle('ABCDEFGHIJKLMNPRSTUVZ'.split('')).slice(0, 3);
        const through = Math.random() < 0.3;
        const ans = through ? "Confondues" : "Parallèles et distinctes";
        const opts = this.shuffle(["Parallèles et distinctes", "Confondues", "Perpendiculaires", "Sécantes en $" + c + "$"]);
        return {
          chapterId: '5G2',
          tier: 3,
          title: "Position relative d'une droite et de son image",
          statement: `La droite $(${p}${q})$ ${through ? `passe par le point $${c}$` : `ne passe pas par le point $${c}$`}. On construit son image $(${p}'${q}')$ par la symétrie de centre $${c}$.\n**Comment sont les droites $(${p}${q})$ et $(${p}'${q}')$ ?**`,
          type: "mcq",
          options: opts,
          answer: ans,
          correctIndex: opts.indexOf(ans),
          hint1: "Par symétrie centrale, l'image d'une droite est une droite qui lui est parallèle.",
          solution: through
            ? `L'image d'une droite par une symétrie centrale est une droite parallèle. Ici, $(${p}${q})$ passe par le centre $${c}$, qui est sa propre image : $(${p}'${q}')$ est parallèle à $(${p}${q})$ et passe par $${c}$, donc les deux droites sont **confondues**.`
            : `L'image d'une droite par une symétrie centrale est toujours une droite qui lui est **parallèle**. Comme $(${p}${q})$ ne passe pas par $${c}$, son image est une droite distincte : les droites sont **parallèles et distinctes**.`
        };
      }
    } else {
      const aire = this.randInt(15, 45);
      return {
        chapterId: '5G2',
        tier: 4,
        title: "Défi : Conservation de l'aire (5ème)",
        statement: `Un polygone a une aire de $${aire}\\text{ cm}^2$. Quelle est l'aire de son symétrique par rapport à un point $O$ en $\\text{cm}^2$ ?`,
        type: "exact",
        answer: String(aire),
        hint1: "La symétrie centrale conserve les aires (les figures sont superposables).",
        solution: `La symétrie centrale conserve les aires : l'aire de la figure image est de $${aire}\\text{ cm}^2$.`
      };
    }
  },
_h5_cfg5G2() {
    const DEF = "**Symétrie centrale** : l'image d'un point par la symétrie de centre $O$ est le point tel que $O$ soit le **milieu** du segment qui les joint. C'est un demi-tour autour de $O$.";
    const CONS = "**Propriétés** : la symétrie centrale conserve les longueurs, les angles, les aires, le parallélisme et l'alignement ; l'image d'une droite est une droite parallèle.";
    return {
      old: [2, 2, 1, 1],
      force1: /Conservation|image|Longueur du segment/,
      h1: [
        [/Longueur du segment image/, "Demande-toi si un demi-tour peut modifier la longueur d'un segment."],
        [/Angle du demi-tour/, "Une symétrie centrale est un demi-tour : quelle fraction d'un tour complet est-ce ?"],
        [/Définition de la symétrie/, "Repense à la construction : on trace la demi-droite $[AO)$ et on reporte la longueur $AO$ de l'autre côté."],
        [/Conservation de la longueur/, "Le segment image est superposable au segment de départ : compare leurs longueurs."],
        [/Conservation du périmètre/, "Calcule le périmètre du triangle de départ ; le triangle image lui est superposable."],
        [/Distance entre le point et son image/, "Le centre est le milieu du segment qui joint le point à son image."],
        [/Position relative/, "Pense à ce que devient la direction d'une droite après un demi-tour."],
        [/Conservation des angles/, "L'angle image est superposable à l'angle de départ."],
        [/aire/, "La figure image est superposable à la figure de départ : que peut-on dire de leurs aires ?"]
      ],
      h2: [
        [/Définition|demi-tour|Distance entre/, DEF]
      ],
      h2def: [CONS, CONS, CONS, CONS],
      f: {
        1: ['centre_lettre', 'milieu_def'],
        2: ['image_origine', 'figures_centre', 'centre_lettre'],
        3: ['image_centre', 'retrouver_centre', 'angle_image'],
        4: ['antecedent', 'chaine_droite', 'para_diag']
      }
    };
  },
_h5_gen5G2(t, fam) {
    const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x), P = x => this._h5_p(x);
    const DEF = "**Symétrie centrale** : deux points sont symétriques par rapport à un centre lorsque ce centre est le **milieu** du segment qui les joint.";
    const CENTRE = "Une figure admet un **centre de symétrie** $O$ lorsqu'elle se superpose à elle-même par le demi-tour de centre $O$.";
    if (fam === 'centre_lettre') {
      const yes = ['H', 'I', 'N', 'O', 'S', 'X', 'Z'], no = ['A', 'B', 'C', 'D', 'E', 'K', 'M', 'T', 'U', 'V', 'W', 'Y'];
      const inv = this.randInt(0, 19) < 7;
      const g = this.randChoice(inv ? no : yes), bad = this.shuffle(inv ? yes : no).slice(0, 3), all = [g, ...bad].sort();
      return this._h5_mcq({
        title: 'Centre de symétrie : lettres',
        statement: `On considère les lettres majuscules ${all.slice(0, 3).join(', ')} et ${all[3]}, écrites en caractères « bâton ».\n**${inv ? 'Laquelle ne possède pas de centre de symétrie ?' : 'Laquelle possède un centre de symétrie ?'}**`,
        hint1: inv ? 'Imagine chaque lettre tournée d\'un demi-tour (tête en bas) : laquelle change d\'aspect ?' : 'Imagine chaque lettre tournée d\'un demi-tour (tête en bas) : laquelle reste identique ?',
        hint2: CENTRE,
        solution: inv
          ? `Après un demi-tour autour de leur centre, les lettres ${bad.join(', ')} se superposent à elles-mêmes : elles admettent un centre de symétrie.\nLa lettre **${g}** change d'aspect après un demi-tour : elle n'a pas de centre de symétrie (un axe de symétrie éventuel ne suffit pas).`
          : `Après un demi-tour autour de son centre, la lettre **${g}** se superpose à elle-même : elle admet un centre de symétrie.\nLes lettres ${bad.join(', ')} changent d'aspect après un demi-tour (certaines ont seulement un axe de symétrie, ce qui est différent).`,
        _v: { k: '5G2.lettre', g, inv }
      }, g, bad);
    }
    if (fam === 'milieu_def') {
      const d = R(2, 15) + this.randChoice([0, 0.5]), v = R(0, 1);
      return this._h5_q({
        title: v ? 'Symétrique et milieu (longueur totale)' : 'Symétrique et milieu (demi-longueur)',
        statement: v ? `$A'$ est le symétrique de $A$ par rapport au point $O$, et $OA = ${N(d)}$ cm.\n**Quelle est la longueur $AA'$ (en cm) ?**` : `$A'$ est le symétrique de $A$ par rapport au point $O$, et $AA' = ${N(2 * d)}$ cm.\n**Quelle est la longueur $OA'$ (en cm) ?**`,
        answer: this._h5_a(v ? 2 * d : d),
        hint1: 'Fais un schéma : où se trouve le point $O$ sur le segment $[AA\']$ ?',
        hint2: DEF,
        solution: v ? `$O$ est le milieu de $[AA']$, donc $OA' = OA = ${N(d)}$ cm et $AA' = 2 \\times ${N(d)} = ${N(2 * d)}$ cm.` : `$O$ est le milieu de $[AA']$, donc $OA' = \\frac{AA'}{2} = ${N(2 * d)} \\div 2 = ${N(d)}$ cm.`,
        _v: { k: '5G2.mil', d, v }
      });
    }
    if (fam === 'figures_centre') {
      const yes = ['un carré', 'un rectangle', 'un losange', 'un parallélogramme', 'un cercle', 'un segment', 'un hexagone régulier'];
      const no = ['un triangle équilatéral', 'un triangle isocèle', 'un trapèze isocèle', 'un pentagone régulier', 'un cerf-volant', 'un demi-disque'];
      const ny = R(1, 4), L = this.shuffle(this.shuffle(yes).slice(0, ny).concat(this.shuffle(no).slice(0, 5 - ny)));
      return this._h5_q({
        title: 'Figures ayant un centre de symétrie',
        statement: `On considère : ${L.join(' ; ')}.\n**Combien de ces figures possèdent un centre de symétrie ?**`,
        answer: String(ny),
        hint1: 'Pour chaque figure, demande-toi si un demi-tour autour d\'un point bien choisi la superpose à elle-même.',
        hint2: CENTRE + ' Le parallélogramme (donc aussi rectangle, losange, carré) a pour centre de symétrie le point d\'intersection de ses diagonales.',
        solution: `Figures ayant un centre de symétrie : ${L.filter(x => yes.includes(x)).join(', ')}.\nLes autres (${L.filter(x => no.includes(x)).join(', ')}) n'en ont pas.\n**Conclusion** : $${ny}$ figure${ny > 1 ? 's' : ''}.`,
        _v: { k: '5G2.fig', L }
      });
    }
    const nz = (m) => { let v; do { v = R(-m, m); } while (v === 0); return v; };
    if (fam === 'image_origine') {
      const x = nz(5), y = nz(5);
      return this._h5_q({
        title: "Symétrique par rapport à l'origine",
        statement: `Dans le repère ci-dessous, $A'$ est le symétrique du point $A$ par rapport à l'origine $O$.\n**Quelles sont les coordonnées de $A'$ ?** (sous la forme $(x;y)$)\n${this._h5_grid(5, [{ name: 'A', x, y }])}`,
        answer: `(${-x};${-y})`,
        hint1: "Lis d'abord les coordonnées de $A$, puis effectue le demi-tour autour de l'origine.",
        hint2: DEF + " Dans un repère, le symétrique de $(x ; y)$ par rapport à l'origine est $(-x ; -y)$.",
        solution: `**Étape 1** : lecture : $A(${x} ; ${y})$.\n**Étape 2** : $O$ est le milieu de $[AA']$ : on prend les opposés des coordonnées.\n**Conclusion** : $A'(${-x} ; ${-y})$.`,
        _v: { k: '5G2.orig', x, y }
      });
    }
    if (fam === 'image_centre' || fam === 'antecedent') {
      let a, b, x, y, x2, y2;
      do { a = R(-2, 2); b = R(-2, 2); x = R(-5, 5); y = R(-5, 5); x2 = 2 * a - x; y2 = 2 * b - y; } while ((x === a && y === b) || Math.abs(x2) > 5 || Math.abs(y2) > 5);
      const ante = fam === 'antecedent';
      const pts = ante ? [{ name: 'Ω', x: a, y: b }, { name: "B'", x: x2, y: y2 }] : [{ name: 'Ω', x: a, y: b }, { name: 'B', x, y }];
      return this._h5_q({
        title: ante ? 'Défi : retrouver un point à partir de son image' : 'Symétrique d\'un point par rapport à un centre',
        statement: ante ? `Dans le repère ci-dessous, $B'$ est le symétrique d'un point $B$ par rapport au point $Ω$.\n**Quelles sont les coordonnées de $B$ ?** (sous la forme $(x;y)$)\n${this._h5_grid(5, pts)}` : `Dans le repère ci-dessous, on construit $B'$, symétrique de $B$ par rapport au point $Ω$.\n**Quelles sont les coordonnées de $B'$ ?** (sous la forme $(x;y)$)\n${this._h5_grid(5, pts)}`,
        answer: ante ? `(${x};${y})` : `(${x2};${y2})`,
        hint1: ante ? "Le symétrique est réciproque : $B$ est aussi le symétrique de $B'$ par rapport à $Ω$. Compte les carreaux de $B'$ à $Ω$, puis reporte-les au-delà de $Ω$." : "Compte le déplacement (horizontal puis vertical) pour aller de $B$ à $Ω$, puis refais le même déplacement à partir de $Ω$.",
        hint2: "**Symétrie centrale** : $Ω$ est le milieu de $[BB']$ ; aller de $B$ à $Ω$ ou de $Ω$ à $B'$, c'est le même déplacement.",
        solution: ante ? `**Étape 1** : $B'(${x2} ; ${y2})$ et $Ω(${a} ; ${b})$ : de $B'$ à $Ω$, on se déplace de $${a - x2}$ horizontalement et $${b - y2}$ verticalement.\n**Étape 2** : on refait ce déplacement à partir de $Ω$.\n**Conclusion** : $B(${x} ; ${y})$.` : `**Étape 1** : $B(${x} ; ${y})$ et $Ω(${a} ; ${b})$ : de $B$ à $Ω$, on se déplace de $${a - x}$ horizontalement et $${b - y}$ verticalement.\n**Étape 2** : on refait ce déplacement à partir de $Ω$.\n**Conclusion** : $B'(${x2} ; ${y2})$.`,
        _v: { k: '5G2.ctr', a, b, x: ante ? x2 : x, y: ante ? y2 : y }
      });
    }
    if (fam === 'retrouver_centre') {
      let a, b, x, y; do { a = R(-4, 4); b = R(-4, 4); x = R(-6, 6); y = R(-6, 6); } while ((x === a && y === b) || Math.abs(2 * a - x) > 6 || Math.abs(2 * b - y) > 6);
      return this._h5_q({
        title: 'Retrouver le centre de symétrie',
        statement: `Dans un repère, $M'(${2 * a - x} ; ${2 * b - y})$ est le symétrique de $M(${x} ; ${y})$ par rapport à un point $I$.\n**Quelles sont les coordonnées de $I$ ?** (sous la forme $(x;y)$)`,
        answer: `(${a};${b})`,
        hint1: "Le centre de symétrie est le milieu du segment $[MM']$ : cherche le point situé « à mi-chemin » horizontalement et verticalement.",
        hint2: DEF + " L'abscisse du milieu est la moyenne des abscisses, l'ordonnée du milieu la moyenne des ordonnées.",
        solution: `**Étape 1** : abscisse de $I$ : $\\frac{${x} + ${P(2 * a - x)}}{2} = \\frac{${2 * a}}{2} = ${a}$.\n**Étape 2** : ordonnée de $I$ : $\\frac{${y} + ${P(2 * b - y)}}{2} = \\frac{${2 * b}}{2} = ${b}$.\n**Conclusion** : $I(${a} ; ${b})$.`,
        _v: { k: '5G2.mid', x, y, x2: 2 * a - x, y2: 2 * b - y }
      });
    }
    if (fam === 'angle_image') {
      const A = R(30, 90), B = R(25, 150 - A), C = 180 - A - B;
      return this._h5_q({
        title: 'Angle dans un triangle image',
        statement: `Le triangle $A'B'C'$ est le symétrique du triangle $ABC$ par rapport à un point $O$. On sait que $\\widehat{BAC} = ${A}°$ et $\\widehat{ABC} = ${B}°$.\n**Quelle est la mesure de l'angle $\\widehat{A'C'B'}$ (en degrés) ?**`,
        answer: String(C),
        hint1: "Calcule d'abord le troisième angle du triangle $ABC$, puis utilise une propriété de la symétrie centrale.",
        hint2: "**La symétrie centrale conserve les angles** ; dans un triangle, la somme des mesures des angles est égale à $180°$.",
        solution: `**Étape 1** : dans $ABC$ : $\\widehat{ACB} = 180° - ${A}° - ${B}° = ${C}°$.\n**Étape 2** : la symétrie centrale conserve les angles, donc $\\widehat{A'C'B'} = \\widehat{ACB}$.\n**Conclusion** : $\\widehat{A'C'B'} = ${C}°$.`,
        _v: { k: '5G2.ang', A, B }
      });
    }
    if (fam === 'chaine_droite') {
      const a = R(-8, 8), o = R(-6, 6, [a]), p = R(-6, 6, [o]), a1 = 2 * o - a, a2 = 2 * p - a1;
      return this._h5_q({
        title: 'Défi : deux symétries successives',
        statement: `Sur une droite graduée, on place $A$ d'abscisse $${a}$, $O$ d'abscisse $${o}$ et $P$ d'abscisse $${p}$.\n$A_1$ est le symétrique de $A$ par rapport à $O$, puis $A_2$ est le symétrique de $A_1$ par rapport à $P$.\n**Quelle est l'abscisse de $A_2$ ?**`,
        answer: String(a2),
        hint1: "Traite les deux symétries l'une après l'autre : la distance de $A$ à $O$ se reporte de l'autre côté de $O$.",
        hint2: DEF + ' Sur une droite graduée, si $O$ est le milieu de $[AA_1]$, alors $A_1$ est à la même distance de $O$ que $A$, de l\'autre côté.',
        solution: `**Étape 1** : de $A$ à $O$ : $${o} - ${P(a)} = ${o - a}$, donc $A_1$ a pour abscisse $${o} + ${P(o - a)} = ${a1}$.\n**Étape 2** : de $A_1$ à $P$ : $${p} - ${P(a1)} = ${p - a1}$, donc $A_2$ a pour abscisse $${p} + ${P(p - a1)} = ${a2}$.\n**Conclusion** : l'abscisse de $A_2$ est $${a2}$.`,
        _v: { k: '5G2.chain', a, o, p }
      });
    }
    let AC, BD, AB;
    do { AC = R(6, 20); BD = R(4, 18); AB = R(4, 12); } while (AB >= (AC + BD) / 2 || AB <= Math.abs(AC - BD) / 2);
    const v = R(0, 1);
    return this._h5_q({
      title: 'Défi : parallélogramme et centre de symétrie',
      statement: `$ABCD$ est un parallélogramme de centre $O$, avec $AC = ${AC}$ cm, $BD = ${BD}$ cm et $AB = ${AB}$ cm.\n${v ? '**Quel est le périmètre du triangle $COD$ (en cm) ?**' : '**Quel est le périmètre du triangle $AOB$ (en cm) ?**'}`,
      answer: this._h5_a(AC / 2 + BD / 2 + AB),
      hint1: v ? "Le triangle $COD$ est le symétrique d'un autre triangle par rapport à $O$ : lequel ? Utilise aussi le fait que $O$ est le milieu des diagonales." : "Utilise le fait que $O$ est le milieu de chacune des diagonales pour trouver $OA$ et $OB$.",
      hint2: "**Parallélogramme** : son centre $O$ est le milieu des diagonales, et c'est un centre de symétrie (le symétrique de $A$ est $C$, celui de $B$ est $D$). La symétrie centrale conserve les longueurs.",
      solution: `**Étape 1** : $O$ milieu des diagonales : $${v ? 'OC' : 'OA'} = ${AC} \\div 2 = ${N(AC / 2)}$ cm et $${v ? 'OD' : 'OB'} = ${BD} \\div 2 = ${N(BD / 2)}$ cm.\n**Étape 2** : ${v ? `$[CD]$ est le symétrique de $[AB]$ par rapport à $O$, donc $CD = AB = ${AB}$ cm` : `$AB = ${AB}$ cm`}.\n**Étape 3** : périmètre $= ${N(AC / 2)} + ${N(BD / 2)} + ${AB} = ${N(AC / 2 + BD / 2 + AB)}$ cm.`,
      _v: { k: '5G2.para', AC, BD, AB }
    });
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5G2() {
      const OA = rnd(2, 9), AB = rnd(3, 12, [OA, 2 * OA]);
      return {
        type: 'relations', sujet: 'symétrie centrale', intro: `$A'$ et $B'$ sont les symétriques de $A$ et $B$ par rapport au point $O$. On sait que $OA = ${OA}$ cm et $AB = ${AB}$ cm. Voici le travail ${de(nom())}.`, fausse: 3, v: { "A'B'": AB, "OA'": OA, "AA'": 2 * OA, OA, AB },
        lignes: [{ t: `La symétrie conserve les longueurs : $A'B' = ${AB}$ cm.`, c: `A'B' = ${AB}` }, { t: `$O$ est le milieu de $[AA']$ : $OA' = ${OA}$ cm.`, c: `OA' = ${OA}` }, { t: `Donc $AA' = ${OA}$ cm.`, c: `AA' = ${OA}` }],
        pourquoi: '$AA\'$ est la longueur du segment entier, qui contient **deux** fois $OA$.',
        correction: `$AA' = 2 \\times ${OA} = ${2 * OA}$ cm.`,
        demande: 'Combien mesure $AA\'$, en centimètres ?', reponse: 2 * OA, cible: "AA'",
        indice: 'Fais une figure : où est $O$ par rapport à $A$ et $A\'$ ?', indice2: 'Le milieu partage un segment en deux longueurs égales.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5G2"] = "4b2ba2";

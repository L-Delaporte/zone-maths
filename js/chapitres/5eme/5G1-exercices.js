// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5G1(tier = 1, mastery = 0) {
    return this._h5_run('5G1', tier, mastery);
  },
_h5_old5G1(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['dist_zero_neg', 'dist_zero_pos', 'opp_point', 'segment_length']);
      if (subType === 'dist_zero_neg') {
        const abs = this.randInt(-9, -2);
        return {
          chapterId: '5G1',
          tier: 1,
          title: "Distance à zéro sur un axe gradué",
          statement: `Sur un axe gradué d'origine $O$, le point $A$ a pour abscisse $x_A = ${abs}$.\n**Quelle est la distance $OA$ ?**`,
          type: "exact",
          answer: String(Math.abs(abs)),
          hint1: "La distance à zéro est toujours un nombre positif.",
          solution: `Le point $A$ d'abscisse $${abs}$ est situé à $${Math.abs(abs)}$ unités de l'origine : $OA = ${Math.abs(abs)}$.`
        };
      } else if (subType === 'dist_zero_pos') {
        const abs = this.randInt(3, 9);
        return {
          chapterId: '5G1',
          tier: 1,
          title: "Distance à zéro sur un axe gradué",
          statement: `Sur un axe gradué d'origine $O$, le point $B$ a pour abscisse $x_B = +${abs}$.\n**Quelle est la distance $OB$ ?**`,
          type: "exact",
          answer: String(abs),
          hint1: "La distance à zéro d'un nombre positif est égale à ce nombre lui-même.",
          solution: `La distance du point $B(+${abs})$ à l'origine est $OB = ${abs}$.`
        };
      } else if (subType === 'opp_point') {
        const abs = this.randChoice([this.randInt(2, 8), this.randInt(-8, -2)]);
        const opp = -abs;
        return {
          chapterId: '5G1',
          tier: 1,
          title: "Points symétriques par rapport à l'origine",
          statement: `Sur un axe gradué d'origine $O$, le point $A$ a pour abscisse $x_A = ${abs}$.\nLe point $A'$ est le symétrique de $A$ par rapport à l'origine $O$.\n**Quelle est l'abscisse du point $A'$ ?**`,
          type: "exact",
          answer: String(opp),
          hint1: "Deux points symétriques par rapport à l'origine ont des abscisses opposées.",
          solution: `L'abscisse de $A'$ est l'opposé de $x_A$ :\n$$x_{A'} = -(${abs}) = ${opp}$$`
        };
      } else {
        const xA = this.randInt(-5, 0);
        const dist = this.randInt(3, 8);
        const xB = xA + dist;
        return {
          chapterId: '5G1',
          tier: 1,
          title: "Distance entre deux points sur une droite graduée",
          statement: `Sur un axe gradué, le point $A$ a pour abscisse $x_A = ${xA}$ et le point $B$ a pour abscisse $x_B = ${xB}$.\n**Quelle est la distance $AB$ ?**`,
          type: "exact",
          answer: String(dist),
          hint1: `La distance est toujours la plus grande abscisse moins la plus petite : $x_B - x_A = ${xB} - (${xA})$.`,
          solution: `$$AB = x_B - x_A = ${xB} - (${xA}) = ${xB} + ${Math.abs(xA)} = ${dist}$$`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['read_ord', 'read_abs', 'axis_position']);
      if (subType === 'read_ord') {
        const x = this.randInt(-7, 7, [0]);
        const y = this.randInt(-7, 7, [0]);
        return {
          chapterId: '5G1',
          tier: 2,
          title: "Lecture d'ordonnée dans un repère",
          statement: `Dans un repère orthogonal, le point $M$ a pour coordonnées $(${x} ; ${y})$.\n**Quelle est l'ordonnée de ce point ?**`,
          type: "exact",
          answer: String(y),
          hint1: "Dans les coordonnées $(x ; y)$, $x$ est l'abscisse (axe horizontal) et $y$ est l'ordonnée (axe vertical).",
          solution: `Le point $M(${x} ; ${y})$ a pour ordonnée $y = ${y}$.`
        };
      } else if (subType === 'read_abs') {
        const x = this.randInt(-7, 7, [0]);
        const y = this.randInt(-7, 7, [0]);
        return {
          chapterId: '5G1',
          tier: 2,
          title: "Lecture d'abscisse dans un repère",
          statement: `Dans un repère orthogonal, le point $P$ a pour coordonnées $(${x} ; ${y})$.\n**Quelle est l'abscisse de ce point ?**`,
          type: "exact",
          answer: String(x),
          hint1: "Dans les coordonnées $(x ; y)$, $x$ est l'abscisse et $y$ est l'ordonnée.",
          solution: `Le point $P(${x} ; ${y})$ a pour abscisse $x = ${x}$.`
        };
      } else {
        const isAbscisse = Math.random() > 0.5;
        const val = this.randInt(2, 8) * (Math.random() > 0.5 ? 1 : -1);
        const pt = isAbscisse ? `(${val} ; 0)` : `(0 ; ${val})`;
        const correctAxis = isAbscisse ? "abscisses" : "ordonnées";
        const otherAxis = isAbscisse ? "ordonnées" : "abscisses";
        const opts = this.shuffle([`Axe des ${correctAxis}`, `Axe des ${otherAxis}`, "Sur aucun axe", "À l'origine"]);
        return {
          chapterId: '5G1',
          tier: 2,
          title: "Position d'un point sur les axes",
          statement: `Dans un repère, le point $K$ a pour coordonnées $${pt}$.\n**Sur quel axe ce point se situe-t-il ?**`,
          type: "mcq",
          options: opts,
          answer: `Axe des ${correctAxis}`,
          correctIndex: opts.indexOf(`Axe des ${correctAxis}`),
          hint1: isAbscisse ? "L'ordonnée est nulle ($y = 0$), le point est donc sur la ligne horizontale." : "L'abscisse est nulle ($x = 0$), le point est donc sur la ligne verticale.",
          solution: `Le point $K${pt}$ a son ${isAbscisse ? 'ordonnée' : 'abscisse'} égale à zéro : il est situé sur l'**axe des ${correctAxis}**.`
        };
      }
    } else if (t === 3) {
      const subType = this.randChoice(['sym_oy', 'sym_ox', 'sym_orig']);
      const x = this.randInt(2, 7);
      let y;
      do {
        y = this.randInt(2, 7);
      } while (y === x);
      if (subType === 'sym_oy') {
        return {
          chapterId: '5G1',
          tier: 3,
          title: "Symétrie par rapport à l'axe des ordonnées",
          statement: `Dans un repère, le point $A$ a pour coordonnées $(${x} ; ${y})$.\n**Quelles sont les coordonnées de son symétrique par rapport à l'axe des ordonnées (Oy) ?**`,
          type: "mcq",
          options: [
            `(-${x} ; ${y})`,
            `(${x} ; -${y})`,
            `(-${x} ; -${y})`,
            `(${y} ; ${x})`
          ],
          correctIndex: 0,
          hint1: "L'ordonnée reste identique, l'abscisse change de signe : $(-x ; y)$.",
          solution: `La symétrie axiale par rapport à $(Oy)$ transforme $(x ; y)$ en $(-x ; y)$, soit $(-${x} ; ${y})$.`
        };
      } else if (subType === 'sym_ox') {
        return {
          chapterId: '5G1',
          tier: 3,
          title: "Symétrie par rapport à l'axe des abscisses",
          statement: `Dans un repère, le point $A$ a pour coordonnées $(${x} ; ${y})$.\n**Quelles sont les coordonnées de son symétrique par rapport à l'axe des abscisses (Ox) ?**`,
          type: "mcq",
          options: [
            `(${x} ; -${y})`,
            `(-${x} ; ${y})`,
            `(-${x} ; -${y})`,
            `(-${y} ; -${x})`
          ],
          correctIndex: 0,
          hint1: "L'abscisse reste identique, l'ordonnée change de signe : $(x ; -y)$.",
          solution: `La symétrie axiale par rapport à $(Ox)$ transforme $(x ; y)$ en $(x ; -y)$, soit $(${x} ; -${y})$.`
        };
      } else {
        return {
          chapterId: '5G1',
          tier: 3,
          title: "Symétrie centrale par rapport à l'origine",
          statement: `Dans un repère, le point $A$ a pour coordonnées $(${x} ; ${y})$.\n**Quelles sont les coordonnées de son symétrique par rapport à l'origine $O(0;0)$ ?**`,
          type: "mcq",
          options: [
            `(-${x} ; -${y})`,
            `(-${x} ; ${y})`,
            `(${x} ; -${y})`,
            `(${y} ; ${x})`
          ],
          correctIndex: 0,
          hint1: "La symétrie centrale par rapport à l'origine transforme $(x ; y)$ en $(-x ; -y)$.",
          solution: `La symétrie par rapport à l'origine transforme $(x ; y)$ en $(-x ; -y)$, soit $(-${x} ; -${y})$.`
        };
      }
    } else {
      const xA = this.randInt(1, 4) * 2;
      const xB = this.randInt(5, 9) * 2;
      const xM = (xA + xB) / 2;
      return {
        chapterId: '5G1',
        tier: 4,
        title: "Défi : Abscisse du milieu d'un segment",
        statement: `Sur une droite graduée, $A$ a pour abscisse $x_A = ${xA}$ et $B$ a pour abscisse $x_B = ${xB}$.\n**Quelle est l'abscisse du milieu $M$ du segment $[AB]$ ?**`,
        type: "exact",
        answer: String(xM),
        hint1: "Formule du milieu : $x_M = \\frac{x_A + x_B}{2}$.",
        solution: `$$x_M = \\frac{${xA} + ${xB}}{2} = \\frac{${xA + xB}}{2} = ${xM}$$`
      };
    }
  },
_h5_cfg5G1() {
    const AX = "**Droite graduée** : chaque point est repéré par son **abscisse** ; la distance entre deux points d'abscisses $a$ et $b$ est égale à la plus grande abscisse moins la plus petite.";
    const CO = "**Repère du plan** : un point $M$ est repéré par ses coordonnées $(x ; y)$ : d'abord l'**abscisse** (lue sur l'axe horizontal), puis l'**ordonnée** (lue sur l'axe vertical).";
    return {
      old: [2, 2, 1, 1],
      h1: [
        [/Distance entre deux points/, "Calcule la différence entre la plus grande abscisse et la plus petite."],
        [/Distance à zéro/, "La distance entre l'origine et le point se lit sans tenir compte du signe de l'abscisse."],
        [/symétriques par rapport à l'origine/, "Deux points symétriques par rapport à l'origine sont à la même distance de l'origine, de part et d'autre."],
        [/ordonnée/, "Dans le couple $(x ; y)$, l'ordonnée est le second nombre."],
        [/abscisse dans un repère/, "Dans le couple $(x ; y)$, l'abscisse est le premier nombre."],
        [/Position d'un point/, "Regarde lequel des deux nombres du couple est nul."],
        [/axe des ordonnées/, "Par la symétrie d'axe vertical, le point reste à la même hauteur et change de côté."],
        [/Symétrie centrale par rapport à l'origine/, "Par la symétrie de centre l'origine, le point passe « de l'autre côté » de l'origine, horizontalement et verticalement."],
        [/axe des abscisses/, "Par la symétrie d'axe horizontal, le point reste à la même distance horizontale et passe de l'autre côté de l'axe."],
        [/milieu/, "Le milieu est à égale distance des deux points : calcule la moitié de la longueur du segment, ou utilise la moyenne des abscisses."]
      ],
      h2: [
        [/droite|axe gradué|Distance|milieu/, AX],
        [/Symétrie|axe des/, "**Symétries dans un repère** : par rapport à l'axe des abscisses, $(x ; y)$ devient $(x ; -y)$ ; par rapport à l'axe des ordonnées, $(-x ; y)$ ; par rapport à l'origine, $(-x ; -y)$."]
      ],
      h2def: [AX, CO, CO, AX],
      f: {
        1: ['axis_read', 'coord_read1'],
        2: ['coord_read', 'point_from_coord', 'axis_dec'],
        3: ['deplacement', 'rectangle_sommet', 'distance_horizontale'],
        4: ['rectangle_aire', 'para_sommet', 'axe_graduation']
      }
    };
  },
_h5_gen5G1(t, fam) {
    const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
    const CO = "**Repère du plan** : un point $M$ est repéré par ses coordonnées $(x ; y)$ : d'abord l'**abscisse** (axe horizontal), puis l'**ordonnée** (axe vertical).";
    const AX = "**Droite graduée** : l'abscisse d'un point est le nombre relatif qui lui correspond ; à droite de l'origine les positifs, à gauche les négatifs.";
    const nz = (m) => { let v; do { v = R(-m, m); } while (v === 0); return v; };
    if (fam === 'axis_read' || fam === 'axis_dec') {
      const dec = fam === 'axis_dec', step = dec ? this.randChoice([0.1, 0.2, 0.5]) : this.randChoice([1, 2]);
      const start = dec ? R(-30, 30) / 10 : -R(3, 6) * step, n = 10;
      let i; do { i = R(1, n - 1); } while (i === 2 || i === 0);
      const val = +(start + i * step).toFixed(2);
      return this._h5_q({
        title: dec ? 'Lire une abscisse décimale' : 'Lire une abscisse sur une droite graduée',
        statement: `**Quelle est l'abscisse du point $M$ ?**\n${this._h5_axis(start, step, n, [0, 2], [{ name: 'M', i }])}`,
        answer: this._h5_a(val),
        hint1: 'Calcule d\'abord la valeur d\'une graduation grâce aux deux nombres écrits, puis avance graduation par graduation jusqu\'au point M.',
        hint2: AX + ' Le pas de graduation est l\'écart entre deux graduations consécutives.',
        solution: `**Étape 1** : deux graduations séparent $${N(start)}$ et $${N(+(start + 2 * step).toFixed(2))}$ : une graduation vaut $${N(step)}$.\n**Étape 2** : $M$ est à $${i}$ graduation${i > 1 ? 's' : ''} de $${N(start)}$ : $${N(start)} + ${i} \\times ${N(step)} = ${N(val)}$.\n**Conclusion** : l'abscisse de $M$ est $${N(val)}$.`,
        _v: { k: '5G1.axis', start, step, i }
      });
    }
    if (fam === 'coord_read1' || fam === 'coord_read') {
      let x, y;
      if (fam === 'coord_read1') { const onAxis = Math.random() < 0.3; x = onAxis && Math.random() < 0.5 ? 0 : R(1, 5); y = onAxis && x !== 0 ? 0 : R(1, 5); }
      else { x = nz(5); y = nz(5); if (x > 0 && y > 0) x = -x; }
      return this._h5_q({
        title: fam === 'coord_read1' ? 'Lire des coordonnées (positives)' : 'Lire des coordonnées (relatifs)',
        statement: `**Quelles sont les coordonnées du point $P$ ?** (sous la forme $(x;y)$)\n${this._h5_grid(5, [{ name: 'P', x, y }])}`,
        answer: `(${x};${y})`,
        hint1: fam === 'coord_read1' ? 'Pars de l\'origine : compte les carreaux vers la droite (abscisse), puis vers le haut (ordonnée).' : 'Projette le point sur chacun des axes ; à gauche de l\'origine ou en dessous, le nombre lu est négatif.',
        hint2: CO,
        solution: `**Étape 1** : abscisse : $${x}$.\n**Étape 2** : ordonnée : $${y}$.\n**Conclusion** : $P(${x} ; ${y})$.`,
        _v: { k: '5G1.coord', x, y }
      });
    }
    if (fam === 'point_from_coord') {
      let x, y; do { x = nz(5); y = nz(5); } while (Math.abs(x) === Math.abs(y));
      const cand = [[x, y], [y, x], [-x, y], [x, -y]], names = this.shuffle(['A', 'B', 'C', 'D']);
      return this._h5_mcq({
        title: 'Placer un point de coordonnées données',
        statement: `On veut placer le point $K(${x} ; ${y})$. **Lequel des points de la figure est placé correctement ?**\n${this._h5_grid(5, cand.map((c, i) => ({ name: names[i], x: c[0], y: c[1] })))}`,
        hint1: "Pour placer un point, on part de l'origine : on se déplace horizontalement de l'abscisse, puis verticalement de l'ordonnée.",
        hint2: CO + ' Une abscisse négative : vers la gauche ; une ordonnée négative : vers le bas.',
        solution: `On part de l'origine, on va ${x > 0 ? 'à droite' : 'à gauche'} de $${Math.abs(x)}$ puis ${y > 0 ? 'en haut' : 'en bas'} de $${Math.abs(y)}$ : on arrive en $${names[0]}$.\n**Conclusion** : le point bien placé est $${names[0]}$ (les autres correspondent aux erreurs classiques : coordonnées inversées, signe oublié).`,
        _v: { k: '5G1.pt', x, y, pts: cand.map((c, i) => ({ n: names[i], x: c[0], y: c[1] })) }
      }, names[0], names.slice(1));
    }
    if (fam === 'deplacement') {
      const x = R(-6, 6), y = R(-6, 6), dx = nz(6), dy = nz(6);
      return this._h5_q({
        title: 'Déplacement dans un repère',
        statement: `Le point $A$ a pour coordonnées $(${x} ; ${y})$. On le déplace de $${Math.abs(dx)}$ unités vers la ${dx > 0 ? 'droite' : 'gauche'}, puis de $${Math.abs(dy)}$ unités vers le ${dy > 0 ? 'haut' : 'bas'} : on obtient le point $B$.\n**Quelles sont les coordonnées de $B$ ?** (sous la forme $(x;y)$)`,
        answer: `(${x + dx};${y + dy})`,
        hint1: "Un déplacement horizontal ne change que l'abscisse ; un déplacement vertical ne change que l'ordonnée.",
        hint2: "Aller vers la droite (ou le haut) revient à **ajouter** ; vers la gauche (ou le bas), à **soustraire** — avec les règles d'addition des nombres relatifs.",
        solution: `**Étape 1** : abscisse : $${this._h5_p(x)} ${dx > 0 ? '+' : '-'} ${Math.abs(dx)} = ${x + dx}$.\n**Étape 2** : ordonnée : $${this._h5_p(y)} ${dy > 0 ? '+' : '-'} ${Math.abs(dy)} = ${y + dy}$.\n**Conclusion** : $B(${x + dx} ; ${y + dy})$.`,
        _v: { k: '5G1.dep', x, y, dx, dy }
      });
    }
    if (fam === 'rectangle_sommet') {
      const x1 = R(-5, 0), x2 = x1 + R(2, 6), y1 = R(-5, 0), y2 = y1 + R(2, 5);
      return this._h5_q({
        title: "Quatrième sommet d'un rectangle",
        statement: `Dans un repère, $ABCD$ est un rectangle dont les côtés sont parallèles aux axes, avec $A(${x1} ; ${y1})$, $B(${x2} ; ${y1})$ et $C(${x2} ; ${y2})$.\n**Quelles sont les coordonnées de $D$ ?** (sous la forme $(x;y)$)`,
        answer: `(${x1};${y2})`,
        hint1: 'Fais un schéma : $D$ est sur la même verticale que $A$ et sur la même horizontale que $C$.',
        hint2: "Deux points situés sur une même droite verticale ont la même **abscisse** ; sur une même droite horizontale, la même **ordonnée**.",
        solution: `**Étape 1** : $[AD]$ est vertical, donc $D$ a la même abscisse que $A$ : $${x1}$.\n**Étape 2** : $[DC]$ est horizontal, donc $D$ a la même ordonnée que $C$ : $${y2}$.\n**Conclusion** : $D(${x1} ; ${y2})$.`,
        _v: { k: '5G1.rect', x1, y2 }
      });
    }
    if (fam === 'distance_horizontale') {
      const y = R(-5, 5), x1 = R(-9, 0), x2 = R(1, 9), vert = Math.random() < 0.5;
      const A = vert ? `(${y} ; ${x1})` : `(${x1} ; ${y})`, B = vert ? `(${y} ; ${x2})` : `(${x2} ; ${y})`;
      return this._h5_q({
        title: 'Longueur d\'un segment parallèle à un axe',
        statement: `Dans un repère orthonormé (unité : 1 cm), on donne $A${A}$ et $B${B}$.\n**Quelle est la longueur $AB$ (en cm) ?**`,
        answer: String(x2 - x1),
        hint1: `Les points ont la même ${vert ? 'abscisse' : 'ordonnée'} : le segment est ${vert ? 'vertical' : 'horizontal'}. Compare les ${vert ? 'ordonnées' : 'abscisses'}.`,
        hint2: "La distance entre deux nombres relatifs $a$ et $b$ (avec $a < b$) se calcule par $b - a$ ; soustraire un négatif revient à ajouter son opposé.",
        solution: `**Étape 1** : le segment $[AB]$ est ${vert ? 'vertical' : 'horizontal'}.\n**Étape 2** : $AB = ${x2} - ${this._h5_p(x1)} = ${x2} + ${-x1} = ${x2 - x1}$.\n**Conclusion** : $AB = ${x2 - x1}$ cm.`,
        _v: { k: '5G1.dist', x1, x2 }
      });
    }
    if (fam === 'rectangle_aire') {
      const x1 = R(-6, -1), x2 = R(1, 6), y1 = R(-5, -1), y2 = R(1, 5);
      return this._h5_q({
        title: "Défi : aire d'un rectangle dans un repère",
        statement: `Dans un repère orthonormé (unité : 1 cm), on considère le rectangle de sommets $E(${x1} ; ${y1})$, $F(${x2} ; ${y1})$, $G(${x2} ; ${y2})$ et $H(${x1} ; ${y2})$.\n**Quelle est son aire (en cm²) ?**`,
        answer: String((x2 - x1) * (y2 - y1)),
        hint1: 'Calcule la longueur du côté horizontal $[EF]$ (avec les abscisses) et celle du côté vertical $[FG]$ (avec les ordonnées).',
        hint2: "**Aire du rectangle** : $\\mathcal{A} = L \\times \\ell$. La distance entre deux nombres relatifs est la différence entre le plus grand et le plus petit.",
        solution: `**Étape 1** : $EF = ${x2} - ${this._h5_p(x1)} = ${x2 - x1}$ cm.\n**Étape 2** : $FG = ${y2} - ${this._h5_p(y1)} = ${y2 - y1}$ cm.\n**Étape 3** : $\\mathcal{A} = ${x2 - x1} \\times ${y2 - y1} = ${(x2 - x1) * (y2 - y1)}$.\n**Conclusion** : l'aire est $${(x2 - x1) * (y2 - y1)}$ cm².`,
        _v: { k: '5G1.aire', x1, x2, y1, y2 }
      });
    }
    if (fam === 'para_sommet') {
      const A = [R(-5, 0), R(-5, 0)], u = [R(2, 5), R(-1, 2)], v = [R(-1, 2), R(2, 5)];
      const B = [A[0] + u[0], A[1] + u[1]], D = [A[0] + v[0], A[1] + v[1]], C = [B[0] + v[0], B[1] + v[1]];
      return this._h5_q({
        title: "Défi : quatrième sommet d'un parallélogramme",
        statement: `Dans un repère, on donne $A(${A[0]} ; ${A[1]})$, $B(${B[0]} ; ${B[1]})$ et $C(${C[0]} ; ${C[1]})$.\n**Quelles sont les coordonnées du point $D$ tel que $ABCD$ soit un parallélogramme ?** (sous la forme $(x;y)$)`,
        answer: `(${D[0]};${D[1]})`,
        hint1: 'Regarde de combien on se déplace (horizontalement et verticalement) pour aller de $B$ à $A$ ; le même déplacement mène de $C$ à $D$.',
        hint2: "Dans un parallélogramme $ABCD$, les côtés $[AB]$ et $[DC]$ sont parallèles et de même longueur : le déplacement qui mène de $B$ à $C$ mène aussi de $A$ à $D$.",
        solution: `**Étape 1** : de $B$ à $C$ : ${v[0] === 0 ? 'aucun déplacement horizontal' : `$${v[0] > 0 ? '+' : ''}${v[0]}$ horizontalement`}, $${v[1] > 0 ? '+' : ''}${v[1]}$ verticalement.\n**Étape 2** : même déplacement depuis $A$ : $(${A[0]} + ${this._h5_p(v[0])} ; ${A[1]} + ${this._h5_p(v[1])})$.\n**Conclusion** : $D(${D[0]} ; ${D[1]})$.`,
        _v: { k: '5G1.para', A, B, C }
      });
    }
    const a = R(-20, 0), k = R(4, 8), st = this.randChoice([0.5, 2, 3, 5]), b = a + k * st, j = R(1, k - 1);
    return this._h5_q({
      title: 'Défi : retrouver le pas d\'une graduation',
      statement: `Sur une droite graduée régulièrement, le point $A$ a pour abscisse $${N(a)}$ et le point $B$ a pour abscisse $${N(b)}$. Entre $A$ et $B$, il y a $${k}$ intervalles égaux.\nLe point $C$ est situé à $${j}$ graduations à droite de $A$. **Quelle est l'abscisse de $C$ ?**`,
      answer: this._h5_a(a + j * st),
      hint1: 'Calcule la distance $AB$, puis divise-la par le nombre d\'intervalles pour obtenir le pas.',
      hint2: AX + " Pas $= \\dfrac{AB}{\\text{nombre d'intervalles}}$.",
      solution: `**Étape 1** : $AB = ${N(b)} - ${this._h5_p(a)} = ${N(b - a)}$.\n**Étape 2** : pas $= ${N(b - a)} \\div ${k} = ${N(st)}$.\n**Étape 3** : $x_C = ${N(a)} + ${j} \\times ${N(st)} = ${N(a + j * st)}$.\n**Conclusion** : l'abscisse de $C$ est $${N(a + j * st)}$.`,
      _v: { k: '5G1.grad', a, b, n: k, j }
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
erreur_5G1() {
      const a = rnd(2, 9), b = rnd(2, 9, [a]);
      return {
        type: 'relations', sujet: 'distance sur une droite graduée', intro: `Sur une droite graduée, $A$ a pour abscisse $-${a}$ et $B$ a pour abscisse $${b}$. ${nom()} calcule la distance $AB$.`, fausse: 2, v: { AB: a + b },
        lignes: [`$AB = ${b} - (-${a})$`, b > a ? `$AB = ${b} - ${a}$` : `$AB = ${a} - ${b}$`, `$AB = ${Math.abs(b - a)}$`],
        pourquoi: `Soustraire $-${a}$ revient à ajouter $${a}$. Et zéro est entre $A$ et $B$ : les deux distances à zéro s'ajoutent.`,
        correction: `$AB = ${b} + ${a} = ${a + b}$.`,
        demande: 'Quelle est la distance $AB$ ?', reponse: a + b, cible: 'AB',
        indice: 'Trace la droite graduée et compte les unités de $A$ à $B$.', indice2: 'De quel côté de zéro se trouve chaque point ?'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5G1"] = "4b2ba2";

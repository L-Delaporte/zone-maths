// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateG7(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    const f = (x, d = 6) => this._h3b_f(x, d);
    const H2D = "Rappel : deux triangles sont semblables lorsque leurs angles sont deux à deux de même mesure ; comme la somme des angles d'un triangle vaut $180^\\circ$, il suffit de vérifier deux paires d'angles.";
    const H2P = "Rappel : si deux triangles sont semblables, les longueurs de leurs côtés homologues (opposés à des angles de même mesure) sont proportionnelles : on passe de l'un à l'autre en multipliant par le même coefficient $k$.";
    const pairs = () => { const g = this.randChoice([['ABC', 'DEF'], ['ABC', 'MNP'], ['RST', 'UVW'], ['EFG', 'IJK'], ['KLM', 'PQR']]); return [g[0].split(''), g[1].split('')]; };
    const third = () => {
      const [T1, T2] = pairs(); const a = this.randInt(30, 80), b = this.randInt(30, 150 - a); const c = 180 - a - b;
      return this._h3b_mk({
        title: 'Angles de deux triangles semblables',
        statement: `Les triangles $${T1.join('')}$ et $${T2.join('')}$ sont semblables, avec $\\widehat{${T1[0]}} = \\widehat{${T2[0]}}$, $\\widehat{${T1[1]}} = \\widehat{${T2[1]}}$ et $\\widehat{${T1[2]}} = \\widehat{${T2[2]}}$. Dans le triangle $${T1.join('')}$ : $\\widehat{${T1[0]}} = ${a}^\\circ$ et $\\widehat{${T1[1]}} = ${b}^\\circ$.\n**Quelle est la mesure de l'angle $\\widehat{${T2[2]}}$, en degrés ?**`,
        answer: String(c),
        hint1: `L'angle $\\widehat{${T2[2]}}$ a la même mesure que $\\widehat{${T1[2]}}$ : calcule cet angle dans le triangle $${T1.join('')}$.`,
        hint2: "Rappel : la somme des mesures des angles d'un triangle vaut $180^\\circ$ ; deux triangles semblables ont leurs angles deux à deux de même mesure.",
        solution: `Dans le triangle $${T1.join('')}$ : $\\widehat{${T1[2]}} = 180 - ${a} - ${b} = ${c}$ degrés.\nLes triangles étant semblables, $\\widehat{${T2[2]}} = \\widehat{${T1[2]}} = ${c}^\\circ$.`,
        _v: { k: 'G7.third', a, b }
      });
    };
    const semAngles = (hard) => () => {
      const [T1, T2] = pairs(); const a = this.randInt(30, 80), b = this.randInt(30, 140 - a); const c = 180 - a - b;
      const yes = Math.random() < 0.55;
      let g1, g2;
      if (yes) { [g1, g2] = hard ? this.shuffle([a, c]) : this.shuffle([a, b]); } else { g1 = a; g2 = b + this.randChoice([-6, -4, 4, 6, 10]); if (g2 === c || g1 + g2 >= 175) g2 = b + 5; }
      const good = yes ? 'Oui : leurs angles sont deux à deux de même mesure' : 'Non : leurs angles ne sont pas deux à deux de même mesure';
      const opts = [good, yes ? 'Non : leurs angles ne sont pas deux à deux de même mesure' : 'Oui : leurs angles sont deux à deux de même mesure', "Oui : il suffit d'un angle commun", 'On ne peut pas conclure sans les longueurs des côtés'];
      const c2 = 180 - g1 - g2;
      return this._h3b_mk({
        title: hard ? 'Démontrer que deux triangles sont semblables (calcul d\'angle)' : 'Deux triangles sont-ils semblables ?', type: 'mcq',
        statement: `Dans le triangle $${T1.join('')}$ : $\\widehat{${T1[0]}} = ${a}^\\circ$ et $\\widehat{${T1[1]}} = ${b}^\\circ$.\nDans le triangle $${T2.join('')}$ : $\\widehat{${T2[0]}} = ${g1}^\\circ$ et $\\widehat{${T2[1]}} = ${g2}^\\circ$.\n**Ces deux triangles sont-ils semblables ?**`,
        options: opts,
        hint1: "Calcule le troisième angle de chaque triangle, puis compare les deux listes de trois angles (dans n'importe quel ordre).",
        hint2: H2D,
        solution: `Troisième angle de $${T1.join('')}$ : $180 - ${a} - ${b} = ${c}$ ; ses angles sont ${a}°, ${b}° et ${c}°.\nTroisième angle de $${T2.join('')}$ : $180 - ${g1} - ${g2} = ${c2}$ ; ses angles sont ${g1}°, ${g2}° et ${c2}°.\n${yes ? 'Les angles sont les mêmes deux à deux : les triangles sont **semblables**.' : 'Les angles ne sont pas les mêmes : les triangles **ne sont pas semblables**.'}`,
        _v: { k: 'G7.semAngles', a, b, g1, g2 }
      });
    };
    const homol = () => {
      const [T1, T2] = pairs(); const perm = this.shuffle([0, 1, 2]);
      const n2 = [0, 1, 2].map(i => T2[perm[i]]);
      const i = this.randInt(0, 2), j = (i + 1 + this.randInt(0, 1)) % 3;
      const side = [T1[i], T1[j]].sort().join('');
      const good = [n2[i], n2[j]].sort().join('');
      const allS = [[T2[0], T2[1]], [T2[1], T2[2]], [T2[0], T2[2]]].map(p => p.join(''));
      const opts = [`$[${good}]$`, ...allS.filter(x => x.split('').sort().join('') !== good).map(x => `$[${x}]$`), 'On ne peut pas savoir sans les longueurs'];
      const k = this.randChoice([0.8, 1.2, 1.4]);
      return this._h3b_mk({
        title: 'Associer côtés homologues', type: 'mcq',
        statement: `${this._h3b_figSim(T1, n2, k, {}, {}, Math.random() < 0.5)}Sur la figure, les angles codés de la même façon ont la même mesure : les triangles $${T1.join('')}$ et $${T2.join('')}$ sont semblables.\n**Quel est le côté homologue du côté $[${side}]$ ?**`,
        options: opts,
        hint1: `Repère les sommets homologues de $${T1[i]}$ et de $${T1[j]}$ (même codage d'angle) : le côté homologue joint ces deux sommets.`,
        hint2: "Rappel : dans deux triangles semblables, les sommets homologues sont ceux des angles de même mesure ; un côté homologue joint deux sommets homologues (c'est aussi le côté opposé à l'angle homologue).",
        solution: `L'angle en $${T1[i]}$ est codé comme l'angle en $${n2[i]}$, et l'angle en $${T1[j]}$ comme l'angle en $${n2[j]}$.\nLe côté $[${side}]$ a donc pour homologue $[${good}]$.`,
        _v: { k: 'G7.homol', T2, perm, i, j }
      });
    };
    const coefK = () => {
      const [T1, T2] = pairs(); const k = this.randChoice([1.5, 2, 2.5, 3, 0.5, 0.75, 1.25, 4]); const a = this.randChoice([2, 4, 6, 8, 10, 12]);
      const b = a * k;
      return this._h3b_mk({
        title: "Coefficient d'agrandissement ou de réduction",
        statement: `Les triangles $${T1.join('')}$ et $${T2.join('')}$ sont semblables ; les côtés $[${T1[0]}${T1[1]}]$ et $[${T2[0]}${T2[1]}]$ sont homologues, avec $${T1[0]}${T1[1]} = ${a}\\text{ cm}$ et $${T2[0]}${T2[1]} = ${f(b)}\\text{ cm}$.\n**Par quel nombre $k$ faut-il multiplier les longueurs du triangle $${T1.join('')}$ pour obtenir celles du triangle $${T2.join('')}$ ?**`,
        answer: this._h3b_num(k, 4),
        hint1: "Le coefficient s'obtient en divisant une longueur du triangle d'arrivée par la longueur homologue du triangle de départ.",
        hint2: H2P,
        solution: `$$k = \\frac{${T2[0]}${T2[1]}}{${T1[0]}${T1[1]}} = \\frac{${f(b)}}{${a}} = ${f(k)}$$\n${k > 1 ? "C'est un agrandissement" : "C'est une réduction"} de coefficient $${f(k)}$.`,
        _v: { k: 'G7.coefK', a, b }
      });
    };
    const calcSide = () => {
      const [T1, T2] = pairs(); const k = this.randChoice([1.5, 2, 2.5, 3, 0.5, 1.2, 0.8]); const a = this.randChoice([4, 5, 6, 8, 10]); const c = this.randChoice([3, 6, 7, 9, 12, 15]);
      const b = a * k, d = c * k;
      return this._h3b_mk({
        title: "Calculer une longueur dans des triangles semblables",
        statement: `${this._h3b_figSim(T1, T2, k, { '01': `${a} cm`, '12': `${c} cm` }, { '01': `${this._h3b_ft(b)} cm`, '12': '?' })}Les triangles $${T1.join('')}$ et $${T2.join('')}$ sont semblables (angles codés de la même façon). On donne $${T1[0]}${T1[1]} = ${a}\\text{ cm}$, $${T1[1]}${T1[2]} = ${c}\\text{ cm}$ et $${T2[0]}${T2[1]} = ${f(b)}\\text{ cm}$.\n**Calculer $${T2[1]}${T2[2]}$, en cm.**`,
        answer: this._h3b_num(d, 4),
        hint1: `Calcule le coefficient qui fait passer de $${T1[0]}${T1[1]}$ à son homologue $${T2[0]}${T2[1]}$, puis applique-le au côté homologue de $[${T2[1]}${T2[2]}]$.`,
        hint2: H2P,
        solution: `Étape 1 : coefficient $k = \\frac{${T2[0]}${T2[1]}}{${T1[0]}${T1[1]}} = \\frac{${f(b)}}{${a}} = ${f(k)}$.\nÉtape 2 : $[${T2[1]}${T2[2]}]$ est homologue de $[${T1[1]}${T1[2]}]$ : $${T2[1]}${T2[2]} = ${f(k)} \\times ${c} = ${f(d)}$.\nConclusion : $${T2[1]}${T2[2]} = ${f(d)}\\text{ cm}$.`,
        _v: { k: 'G7.calcSide', a, b, c }
      });
    };
    const propSides = () => {
      const [T1, T2] = pairs(); const base = this.randChoice([[3, 4, 5], [4, 5, 6], [2, 3, 4], [5, 6, 8], [4, 6, 7]]); const k = this.randChoice([1.5, 2, 2.5, 3]);
      const yes = Math.random() < 0.55;
      const s2 = base.map(x => +(x * k).toFixed(2)); if (!yes) s2[this.randInt(0, 2)] += this.randChoice([1, -1, 0.5]);
      const o1 = this.shuffle(base), o2 = this.shuffle(s2);
      const good = yes ? 'Oui : leurs côtés sont proportionnels' : 'Non : leurs côtés ne sont pas proportionnels';
      return this._h3b_mk({
        title: 'Reconnaître des triangles semblables par les côtés', type: 'mcq',
        statement: `Les côtés du triangle $${T1.join('')}$ mesurent ${o1.map(x => `$${f(x)}$`).join(', ')} (en cm) et ceux du triangle $${T2.join('')}$ mesurent ${o2.map(x => `$${f(x)}$`).join(', ')} (en cm).\n**Ces triangles sont-ils semblables ?**`,
        options: [good, yes ? 'Non : leurs côtés ne sont pas proportionnels' : 'Oui : leurs côtés sont proportionnels', "Oui : il suffit qu'un côté soit le double d'un autre", 'On ne peut pas conclure sans les angles'],
        hint1: "Range les côtés de chaque triangle dans l'ordre croissant, puis calcule les trois quotients « grand triangle / petit triangle ».",
        hint2: "Rappel : deux triangles sont semblables si et seulement si les longueurs de leurs côtés, rangées dans le même ordre, sont proportionnelles.",
        solution: `On range les côtés : $${base.map(x => f(x)).join(' < ')}$ et $${[...s2].sort((x, y) => x - y).map(x => f(x)).join(' \\leq ')}$.\nQuotients : ${[...s2].sort((x, y) => x - y).map((x, i) => `$\\frac{${f(x)}}{${f(base[i])}} \\approx ${f(+(x / base[i]).toFixed(3))}$`).join(' ; ')}.\n${yes ? 'Les trois quotients sont égaux : les côtés sont proportionnels, les triangles sont **semblables**.' : 'Les quotients ne sont pas tous égaux : les triangles **ne sont pas semblables**.'}`,
        _v: { k: 'G7.propSides', s1: base, s2 }
      });
    };
    const perim = () => {
      const [T1, T2] = pairs(); const a = this.randChoice([4, 5, 6, 8]); const k = this.randChoice([1.5, 2, 3, 0.5, 2.5]); const P = this.randChoice([15, 18, 20, 24, 30]);
      return this._h3b_mk({
        title: 'Périmètres de triangles semblables',
        statement: `Les triangles $${T1.join('')}$ et $${T2.join('')}$ sont semblables ; $[${T1[0]}${T1[1]}]$ et $[${T2[0]}${T2[1]}]$ sont homologues avec $${T1[0]}${T1[1]} = ${a}\\text{ cm}$ et $${T2[0]}${T2[1]} = ${f(a * k)}\\text{ cm}$. Le périmètre du triangle $${T1.join('')}$ est $${P}\\text{ cm}$.\n**Quel est le périmètre du triangle $${T2.join('')}$, en cm ?**`,
        answer: this._h3b_num(P * k, 4),
        hint1: "Trouve le coefficient avec les deux côtés homologues : chaque côté est multiplié par ce coefficient… et donc leur somme aussi.",
        hint2: H2P,
        solution: `Coefficient : $k = \\frac{${f(a * k)}}{${a}} = ${f(k)}$. Les trois côtés sont multipliés par $${f(k)}$, donc le périmètre aussi :\n$$${f(k)} \\times ${P} = ${f(P * k)}$$\nLe périmètre de $${T2.join('')}$ est $${f(P * k)}\\text{ cm}$.`,
        _v: { k: 'G7.perim', a, b: a * k, P }
      });
    };
    const anti = () => {
      const AB = this.randChoice([6, 8, 9, 10, 12]), AC = this.randChoice([8, 10, 12, 15, 16]); const AD = this.randChoice([3, 4, 5, 6]);
      const AE = AD * AC / AB;
      if (AE >= AB || AD >= AC || this._h3b_edge(AE, 2)) return anti();
      const pts = [{ x: 0, y: 3.2 }, { x: -2.2, y: 0 }, { x: 4.2, y: 0 }];
      const fit = this._h3b_fit(pts, 300, 190, 30); const A = fit(0, 3.2), B = fit(-2.2, 0), C = fit(4.2, 0);
      const D = { x: A.x + (C.x - A.x) * 0.45, y: A.y + (C.y - A.y) * 0.45 }, E = { x: A.x + (B.x - A.x) * 0.55, y: A.y + (B.y - A.y) * 0.55 };
      const G = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };
      let s = this._h3b_pg([A, B, C]) + this._h3b_ln(D, E, { c: 'var(--primary, #2563eb)', w: 2 });
      s += this._h3b_arc(D, A, E, { c: '#e11d48', r: 12 }) + this._h3b_arc(B, C, A, { c: '#e11d48', r: 14 });
      s += this._h3b_lbl(A, G, 'A') + this._h3b_lbl(B, G, 'B') + this._h3b_lbl(C, G, 'C') + this._h3b_lbl(D, G, 'D') + this._h3b_lbl(E, G, 'E');
      return this._h3b_mk({
        title: 'Triangles semblables : configuration non parallèle',
        statement: `${this._h3b_svg(300, 190, s)}Dans le triangle $ABC$, $D$ est un point de $[AC]$ et $E$ un point de $[AB]$, tels que $\\widehat{ADE} = \\widehat{ABC}$ (angles codés). On donne $AB = ${AB}\\text{ cm}$, $AC = ${AC}\\text{ cm}$ et $AD = ${AD}\\text{ cm}$.\n**Calculer $AE$, en cm, arrondie au centième si nécessaire.** (Attention : $(DE)$ n'est pas parallèle à $(BC)$.)`,
        answer: this._h3b_num(AE, 2),
        hint1: "Les triangles $ADE$ et $ABC$ ont l'angle en $A$ en commun et une autre paire d'angles égaux : ils sont semblables. Associe les sommets homologues ($D$ avec $B$) avant d'écrire les rapports.",
        hint2: H2D + " " + H2P.replace('Rappel : si', 'De plus, si'),
        solution: `Étape 1 : $\\widehat{DAE} = \\widehat{BAC}$ (angle commun) et $\\widehat{ADE} = \\widehat{ABC}$ : les triangles $ADE$ et $ABC$ sont semblables, avec $A \\leftrightarrow A$, $D \\leftrightarrow B$, $E \\leftrightarrow C$.\nÉtape 2 : côtés homologues : $\\frac{AD}{AB} = \\frac{AE}{AC}$, soit $\\frac{${AD}}{${AB}} = \\frac{AE}{${AC}}$.\nÉtape 3 : $AE = \\frac{${AD} \\times ${AC}}{${AB}} ${Math.abs(AE * 100 - Math.round(AE * 100)) < 1e-9 ? '=' : '\\approx'} ${f(+(AD * AC / AB).toFixed(2))}$.`,
        _v: { k: 'G7.anti', AB, AC, AD }
      });
    };
    const hauteurRect = () => {
      const tr = this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]);
      const AB = tr[0], AC = tr[1], BC = tr[2]; const BH = AB * AB / BC;
      if (this._h3b_edge(BH, 2)) return hauteurRect();
      return this._h3b_mk({
        title: 'Triangles semblables dans un triangle rectangle',
        statement: `Le triangle $ABC$ est rectangle en $A$, avec $AB = ${AB}\\text{ cm}$ et $BC = ${BC}\\text{ cm}$. $H$ est le pied de la hauteur issue de $A$.\nLes triangles $HBA$ et $ABC$ sont semblables (ils ont l'angle en $B$ en commun et un angle droit, en $H$ pour l'un et en $A$ pour l'autre).\n**Calculer $BH$, en cm, arrondie au centième si nécessaire.**`,
        answer: this._h3b_num(BH, 2),
        hint1: "Associe les sommets homologues : $B \\leftrightarrow B$, $H \\leftrightarrow A$ (angles droits), $A \\leftrightarrow C$. Écris ensuite l'égalité de deux rapports contenant $BH$, $AB$ et $BC$.",
        hint2: H2P,
        solution: `Sommets homologues : $H \\leftrightarrow A$, $B \\leftrightarrow B$, $A \\leftrightarrow C$. Donc $\\frac{BH}{BA} = \\frac{BA}{BC}$.\n$$BH = \\frac{AB^2}{BC} = \\frac{${AB * AB}}{${BC}} ${Math.abs(BH * 100 - Math.round(BH * 100)) < 1e-9 ? '=' : '\\approx'} ${f(+BH.toFixed(2))}$$\nConclusion : $BH ${Math.abs(BH * 100 - Math.round(BH * 100)) < 1e-9 ? '=' : '\\approx'} ${f(+BH.toFixed(2))}\\text{ cm}$.`,
        _v: { k: 'G7.hauteurRect', AB, BC }
      });
    };
    const aire = (back) => () => {
      const [T1, T2] = pairs(); const k = this.randChoice([2, 3, 1.5, 0.5, 2.5]); const A = this.randChoice([4, 6, 8, 10, 12]); const a = this.randChoice([2, 4, 6]);
      if (back) {
        const A2 = A * k * k;
        return this._h3b_mk({
          title: "Retrouver une longueur à partir des aires",
          statement: `Les triangles $${T1.join('')}$ et $${T2.join('')}$ sont semblables. L'aire de $${T1.join('')}$ est $${A}\\text{ cm}^2$, celle de $${T2.join('')}$ est $${f(A2)}\\text{ cm}^2$, et $${T1[0]}${T1[1]} = ${a}\\text{ cm}$.\n**Calculer la longueur du côté homologue $${T2[0]}${T2[1]}$, en cm.**`,
          answer: this._h3b_num(a * k, 4),
          hint1: "Le rapport des aires est le carré du coefficient $k$ : calcule-le, prends sa racine carrée, puis applique $k$ à la longueur.",
          hint2: "Rappel : si les longueurs sont multipliées par $k$, les aires sont multipliées par $k^2$.",
          solution: `Étape 1 : $k^2 = \\frac{${f(A2)}}{${A}} = ${f(k * k)}$, donc $k = \\sqrt{${f(k * k)}} = ${f(k)}$.\nÉtape 2 : $${T2[0]}${T2[1]} = ${f(k)} \\times ${a} = ${f(a * k)}$.\nConclusion : $${T2[0]}${T2[1]} = ${f(a * k)}\\text{ cm}$.`,
          _v: { k: 'G7.aireBack', A, A2, a }
        });
      }
      return this._h3b_mk({
        title: 'Aires de triangles semblables',
        statement: `Les triangles $${T1.join('')}$ et $${T2.join('')}$ sont semblables, avec $${T1[0]}${T1[1]} = ${a}\\text{ cm}$ et $${T2[0]}${T2[1]} = ${f(a * k)}\\text{ cm}$ (côtés homologues). L'aire du triangle $${T1.join('')}$ est $${A}\\text{ cm}^2$.\n**Calculer l'aire du triangle $${T2.join('')}$, en $\\text{cm}^2$.**`,
        answer: this._h3b_num(A * k * k, 4),
        hint1: "Calcule le coefficient $k$ à partir des côtés homologues ; les aires ne sont pas multipliées par $k$.",
        hint2: "Rappel : si les longueurs sont multipliées par $k$, les aires sont multipliées par $k^2$.",
        solution: `Étape 1 : $k = \\frac{${f(a * k)}}{${a}} = ${f(k)}$.\nÉtape 2 : les aires sont multipliées par $k^2 = ${f(k * k)}$ : $${A} \\times ${f(k * k)} = ${f(A * k * k)}$.\nL'aire de $${T2.join('')}$ est $${f(A * k * k)}\\text{ cm}^2$.`,
        _v: { k: 'G7.aire', A, a, b: a * k }
      });
    };
    const miroir = () => {
      const he = this.randChoice([1.5, 1.6, 1.7, 1.8]); const d1 = this.randChoice([1.2, 1.5, 2, 2.4, 3]); const d2 = this.randChoice([6, 8, 9, 10, 12, 15]);
      const Hh = he * d2 / d1; if (this._h3b_edge(Hh, 2)) return miroir();
      return this._h3b_mk({
        title: "Problème type brevet : la hauteur d'un arbre avec un miroir",
        statement: `Pour mesurer la hauteur d'un arbre, Yanis pose un miroir au sol, à $${f(d2)}\\text{ m}$ du pied de l'arbre. Il recule jusqu'à voir le sommet de l'arbre dans le miroir : il est alors à $${f(d1)}\\text{ m}$ du miroir et ses yeux sont à $${f(he)}\\text{ m}$ du sol.\nLes rayons lumineux font des angles égaux avec le sol de part et d'autre du miroir ; Yanis et l'arbre sont verticaux.\n**Quelle est la hauteur de l'arbre, en m, arrondie au centième ?**`,
        answer: this._h3b_num(Hh, 2),
        hint1: "Les deux triangles rectangles (Yanis–miroir et arbre–miroir) ont un angle droit et un angle égal au miroir : ils sont semblables. Repère les côtés homologues (les hauteurs ensemble, les distances au sol ensemble).",
        hint2: H2D + " " + H2P.replace('Rappel : si', 'De plus, si'),
        solution: `Étape 1 : les deux triangles ont un angle droit (au sol) et des angles égaux au niveau du miroir : ils sont semblables.\nÉtape 2 : côtés homologues : $\\frac{\\text{hauteur de l'arbre}}{${f(he)}} = \\frac{${f(d2)}}{${f(d1)}}$.\nÉtape 3 : hauteur $= \\frac{${f(he)} \\times ${f(d2)}}{${f(d1)}} ${Math.abs(Hh * 100 - Math.round(Hh * 100)) < 1e-9 ? '=' : '\\approx'} ${f(+Hh.toFixed(2))}$.\nL'arbre mesure ${Math.abs(Hh * 100 - Math.round(Hh * 100)) < 1e-9 ? '' : 'environ '}$${f(+Hh.toFixed(2))}\\text{ m}$.`,
        _v: { k: 'G7.miroir', he, d1, d2 }
      });
    };
    const rectSim = () => {
      const [T1, T2] = pairs(); const tr = this.randChoice([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
      const u = this.randChoice([1, 2]), k = this.randChoice([1.5, 2, 2.5, 3]);
      const s1 = tr.map(x => x * u), s2 = tr.map(x => +(x * u * k).toFixed(2));
      const A2 = s2[0] * s2[1] / 2;
      return this._h3b_mk({
        title: 'Problème type brevet : triangles semblables puis aire',
        statement: `Les côtés du triangle $${T1.join('')}$ mesurent ${this.shuffle(s1).map(x => `$${x}$`).join(', ')} (en cm) ; ceux du triangle $${T2.join('')}$ mesurent ${this.shuffle(s2).map(x => `$${f(x)}$`).join(', ')} (en cm).\n**Calculer l'aire du triangle $${T2.join('')}$, en $\\text{cm}^2$.**`,
        answer: this._h3b_num(A2, 4),
        hint1: "Range les côtés dans l'ordre croissant pour comparer les quotients ; utilise la réciproque du théorème de Pythagore sur le petit triangle ; le grand triangle a les mêmes angles, donc il est rectangle aussi.",
        hint2: H2P + " L'aire d'un triangle rectangle est le demi-produit des côtés de l'angle droit.",
        solution: `1. Côtés rangés : $${s1.join(' < ')}$ et $${s2.map(x => f(x)).join(' < ')}$ ; les quotients valent tous $${f(k)}$ : les côtés sont proportionnels, les triangles sont semblables.\n2. $${s1[2]}^2 = ${s1[2] ** 2}$ et $${s1[0]}^2 + ${s1[1]}^2 = ${s1[0] ** 2} + ${s1[1] ** 2} = ${s1[0] ** 2 + s1[1] ** 2}$ : d'après la réciproque du théorème de Pythagore, $${T1.join('')}$ est rectangle.\n3. Les triangles semblables ont les mêmes angles : $${T2.join('')}$ est aussi rectangle, ses côtés de l'angle droit mesurent $${f(s2[0])}$ et $${f(s2[1])}$.\nAire : $\\frac{${f(s2[0])} \\times ${f(s2[1])}}{2} = ${f(A2)}\\text{ cm}^2$.`,
        _v: { k: 'G7.rectSim', a: s2[0], b: s2[1] }
      });
    };
    const xEq = () => {
      const [T1, T2] = pairs(); const k = this.randChoice([1.5, 2, 2.5, 3, 4]); const x = this.randChoice([2, 3, 4, 5, 6, 8]);
      const c = +(x * (k - 1)).toFixed(2);
      return this._h3b_mk({
        title: 'Défi : triangles semblables et équation',
        statement: `Les triangles $${T1.join('')}$ et $${T2.join('')}$ sont semblables, le second étant un agrandissement du premier de coefficient $${f(k)}$. Les côtés homologues $[${T1[0]}${T1[1]}]$ et $[${T2[0]}${T2[1]}]$ vérifient : $${T2[0]}${T2[1]}$ mesure $${f(c)}\\text{ cm}$ de plus que $${T1[0]}${T1[1]}$.\n**Calculer $${T1[0]}${T1[1]}$, en cm.**`,
        answer: this._h3b_num(x, 4),
        hint1: `Note $x$ la longueur $${T1[0]}${T1[1]}$ : exprime $${T2[0]}${T2[1]}$ de deux façons (avec le coefficient, et avec la différence donnée), puis résous l'équation.`,
        hint2: H2P,
        solution: `Soit $x = ${T1[0]}${T1[1]}$. Alors $${T2[0]}${T2[1]} = ${f(k)}x$ et $${T2[0]}${T2[1]} = x + ${f(c)}$.\n$$${f(k)}x = x + ${f(c)} \\iff ${f(k - 1)}x = ${f(c)}${k === 2 ? '' : ` \\iff x = \\frac{${f(c)}}{${f(k - 1)}} = ${x}`}$$\nConclusion : $${T1[0]}${T1[1]} = ${x}\\text{ cm}$.`,
        _v: { k: 'G7.xEq', kk: k, c }
      });
    };
    const vol = () => {
      const k = this.randChoice([2, 3, 1.5, 0.5]); const V = this.randChoice([8, 12, 16, 24, 40]);
      return this._h3b_mk({
        title: 'Défi : volumes de solides semblables',
        statement: `Deux maquettes de fusée ont exactement la même forme : les longueurs de la seconde s'obtiennent en multipliant celles de la première par $${f(k)}$. La première a un volume de $${V}\\text{ cm}^3$.\n**Quel est le volume de la seconde, en $\\text{cm}^3$ ?**`,
        answer: this._h3b_num(V * k ** 3, 4),
        hint1: "Un volume dépend de trois dimensions, chacune multipliée par le coefficient.",
        hint2: "Rappel : si les longueurs sont multipliées par $k$, les volumes sont multipliés par $k^3$.",
        solution: `Coefficient $k = ${f(k)}$ ; les volumes sont multipliés par $k^3 = ${f(k ** 3)}$ :\n$$${V} \\times ${f(k ** 3)} = ${f(V * k ** 3)}$$\nLe volume de la seconde maquette est $${f(V * k ** 3)}\\text{ cm}^3$.`,
        _v: { k: 'G7.vol', kk: k, V }
      });
    };
    const fam = {
      1: [third, semAngles(false), homol, coefK],
      2: [calcSide, propSides, perim, homol, semAngles(true)],
      3: [anti, hauteurRect, aire(false), aire(true)],
      4: [miroir, rectSim, xEq, vol]
    };
    const q = this._h3b_pick(fam[t]);
    q.chapterId = 'G7'; q.tier = t;
    return q;
  },
_h3b_figSim(n1, n2, k, s1 = {}, s2 = {}, flip = false) {
    const base = [{ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 1.3, y: 2.4 }];
    const kk = Math.min(Math.max(k, 0.7), 1.6);
    const T2 = base.map(p => ({ x: 6 + (flip ? (4 - p.x) : p.x) * kk, y: p.y * kk }));
    const all = [...base, ...T2];
    const fit = this._h3b_fit(all, 330, 190, 30); const P = base.map(p => fit(p.x, p.y)), Q = T2.map(p => fit(p.x, p.y));
    const cols = ['#e11d48', '#2563eb', '#16a34a'];
    const arcs = [0, 1, 2].map(i => ({ i, n: i + 1, c: cols[i], r: 13 }));
    let s = this._h3b_triFig(P, n1, { sides: s1, arcs }) + this._h3b_triFig(Q, n2, { sides: s2, arcs, fill: 'rgba(225, 29, 72, 0.05)' });
    return this._h3b_svg(330, 190, s, 330);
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
erreur_G7() {
      const k = pick([1.5, 2.5, 2]), a = 2 * rnd(2, 5), b = a + 2 * rnd(1, 4), A = a * k, d = A - a;
      if (b + d === b * k) return this.erreur_G7();
      return {
        type: 'relations', sujet: 'triangles semblables', intro: `Deux triangles sont semblables. Le côté de $${a}$ cm du premier correspond au côté de $${dec(A)}$ cm du second. ${nom()} cherche le côté du second qui correspond au côté de $${b}$ cm du premier.`, fausse: 2, v: { x: b * k },
        lignes: [`$${dec(A)} - ${a} = ${dec(d)}$`, { t: `Chaque côté du second triangle mesure $${dec(d)}$ cm de plus que son correspondant.`, c: `x = ${b}+${d}` }, `$x = ${b} + ${dec(d)} = ${dec(b + d)}$`],
        pourquoi: 'Les longueurs de deux triangles semblables sont **proportionnelles** : on multiplie, on n\'ajoute pas.',
        correction: `Le coefficient est $${dec(A)} \\div ${a} = ${dec(k)}$, et $x = ${b} \\times ${dec(k)} = ${dec(b * k)}$ cm.`,
        demande: 'Combien mesure le côté cherché, en centimètres ?', reponse: txt(b * k), cible: 'x',
        indice: 'Dans un agrandissement, un grand côté et un petit côté augmentent-ils du même nombre de centimètres ?', indice2: 'Cherche par quel nombre on multiplie $' + a + '$ pour obtenir $' + dec(A) + '$.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["G7"] = "16bca6";

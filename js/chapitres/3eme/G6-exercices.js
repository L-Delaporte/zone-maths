// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateG6(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    const f = (x, d = 6) => this._h3b_f(x, d);
    const H2Rot = "Rappel : pour placer l'image $A'$ de $A$ par la rotation de centre $O$ et d'angle $\\alpha$, on trace au rapporteur l'angle $\\widehat{AOA'} = \\alpha$ dans le sens indiqué (anti-horaire = sens inverse des aiguilles d'une montre), puis on reporte au compas $OA' = OA$.";
    const H2Cons = "Rappel : une rotation (comme une symétrie ou une translation) conserve les longueurs, les mesures d'angles, les aires, l'alignement et le parallélisme : la figure image est superposable à la figure de départ.";
    const L = 'ABCDEFGH'.split('');
    const sens = (a) => (a ? "dans le sens anti-horaire (sens inverse des aiguilles d'une montre)" : "dans le sens horaire (sens des aiguilles d'une montre)");
    const polyRot = (hard) => () => {
      const n = hard ? this.randChoice([5, 6, 8]) : 6; const step = 360 / n;
      const m = hard ? this.randInt(2, n - 2) : this.randChoice([1, 2]); const anti = Math.random() < 0.6;
      const i = this.randInt(0, n - 1); const j = ((i + (anti ? m : -m)) % n + n) % n;
      const names = L.slice(0, n);
      const wrongDir = names[((i + (anti ? -m : m)) % n + n) % n];
      const pool = [names[j], ...(wrongDir !== names[j] ? [wrongDir] : []), ...this.shuffle(names.filter(x => x !== names[j] && x !== wrongDir))];
      const opts = pool.slice(0, 4).map(x => `$${x}$`);
      const nom = { 5: 'pentagone', 6: 'hexagone', 8: 'octogone' }[n];
      return this._h3b_mk({
        title: hard ? "Image par rotation dans un polygone régulier" : "Image d'un point par rotation (hexagone)", type: 'mcq',
        statement: `${this._h3b_figPolyReg(n, names)}$${names.join('')}$ est un ${nom} régulier de centre $O$ (les sommets sont nommés dans le sens anti-horaire, voir la flèche).\n**Quelle est l'image du point $${names[i]}$ par la rotation de centre $O$ et d'angle $${step * m}^\\circ$ ${sens(anti)} ?**`,
        options: opts,
        hint1: `Les sommets partagent le tour complet en ${n} angles au centre égaux : calcule cet angle, puis compte de combien de sommets il faut tourner, dans le bon sens.`,
        hint2: H2Rot,
        solution: `L'angle au centre entre deux sommets consécutifs est $\\frac{360^\\circ}{${n}} = ${f(step)}^\\circ$. Une rotation de $${step * m}^\\circ$ fait donc avancer de $${m}$ sommet${m > 1 ? 's' : ''}, ${anti ? 'dans le sens anti-horaire' : 'dans le sens horaire'}.\nEn partant de $${names[i]}$, on arrive en $${names[j]}$ : l'image de $${names[i]}$ est $${names[j]}$.`,
        _v: { k: 'G6.polyRot', n, i, m, anti }
      });
    };
    const conserv = () => {
      const what = this.randChoice(['aire', 'angle', 'long', 'perim']);
      const tr = this.randChoice(['la rotation de centre $O$ et d\'angle $70^\\circ$', 'la rotation de centre $O$ et d\'angle $120^\\circ$ dans le sens horaire', 'une rotation d\'angle $45^\\circ$', 'la rotation de centre $A$ et d\'angle $90^\\circ$']);
      const v = what === 'angle' ? this.randInt(20, 150) : this.randInt(4, 60);
      const st = { aire: `Un triangle $ABC$ a une aire de $${v}\\text{ cm}^2$. On construit son image $A'B'C'$ par ${tr}.\n**Quelle est l'aire du triangle $A'B'C'$, en $\\text{cm}^2$ ?**`, angle: `Dans le triangle $ABC$, $\\widehat{ABC} = ${v}^\\circ$. On construit son image $A'B'C'$ par ${tr}.\n**Quelle est la mesure de l'angle $\\widehat{A'B'C'}$, en degrés ?**`, long: `Le segment $[AB]$ mesure $${v}\\text{ cm}$. On construit son image $[A'B']$ par ${tr}.\n**Quelle est la longueur $A'B'$, en cm ?**`, perim: `Un quadrilatère $ABCD$ a un périmètre de $${v}\\text{ cm}$. On construit son image $A'B'C'D'$ par ${tr}.\n**Quel est le périmètre de $A'B'C'D'$, en cm ?**` }[what];
      return this._h3b_mk({
        title: "Propriétés de conservation d'une rotation",
        statement: st, answer: String(v), _hintLeakOk: true,
        hint1: "La rotation fait « tourner » la figure sans la déformer : l'angle de la rotation ne change pas les dimensions de la figure.",
        hint2: H2Cons,
        solution: `Une rotation conserve ${({ aire: 'les aires', angle: 'les mesures des angles', long: 'les longueurs', perim: 'les longueurs, donc les périmètres' })[what]}.\nLa réponse est donc la même que pour la figure de départ : $${v}$.`,
        _v: { k: 'G6.conserv', v }
      });
    };
    const rotCoord = (ang) => () => {
      let a, b; do { a = this.randInt(-4, 4); b = this.randInt(-4, 4); } while (a === 0 || b === 0 || Math.abs(a) === Math.abs(b));
      const anti = Math.random() < 0.5;
      const [X, Y] = ang === 180 ? [-a, -b] : (anti ? [-b, a] : [b, -a]);
      const fig = this._h3b_grid({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, u: 20, pts: [{ x: a, y: b, l: 'A' }] });
      return this._h3b_mk({
        title: ang === 180 ? 'Rotation de 180° dans un repère' : 'Rotation de 90° dans un repère',
        statement: `${fig}Dans un repère orthonormé d'origine $O$, on considère le point $A(${a} ; ${b})$.\n**Quelles sont les coordonnées de l'image $A'$ de $A$ par la rotation de centre $O$ et d'angle $${ang}^\\circ$${ang === 90 ? ' ' + sens(anti) : ''} ?** (réponse sous la forme $(x ; y)$)`,
        answer: `(${X};${Y})`,
        hint1: ang === 180 ? "Une rotation de $180^\\circ$ est une transformation que tu connais déjà : $O$ est alors le milieu de $[AA']$." : "Sur le quadrillage, trace le segment $[OA]$ et fais-le tourner d'un quart de tour : les déplacements horizontal et vertical s'échangent.",
        hint2: ang === 180 ? "Rappel : la rotation de centre $O$ et d'angle $180^\\circ$ est la symétrie centrale de centre $O$." : H2Rot,
        solution: ang === 180
          ? `La rotation d'angle $180^\\circ$ est la symétrie de centre $O$ : $O$ est le milieu de $[AA']$, donc les coordonnées sont changées en leurs opposées.\n$A'(${X} ; ${Y})$.`
          : `Pour aller de $O$ à $A$ : $${a}$ horizontalement et $${b}$ verticalement. Un quart de tour ${anti ? 'anti-horaire' : 'horaire'} transforme ce déplacement en $${X}$ horizontalement et $${Y}$ verticalement (on peut vérifier sur le quadrillage que $OA' = OA$ et que $(OA) \\perp (OA')$).\n$A'(${X} ; ${Y})$.`,
        _v: { k: 'G6.rotCoord', a, b, ang, anti, cx: 0, cy: 0 }
      });
    };
    const ident = (hard) => () => {
      const shapes = [[[1, 1], [2, 1], [2, 2], [3, 2], [3, 4], [1, 4]], [[1, 1], [4, 1], [4, 2], [2, 2], [2, 3], [1, 3]], [[1, 1], [3, 1], [1, 4]], [[1, 1], [3, 1], [4, 3], [1, 2]], [[1, 1], [2, 1], [2, 2], [4, 2], [4, 3], [1, 3]], [[1, 2], [3, 1], [4, 1], [4, 2], [2, 4]]];
      const s0 = this.randChoice(shapes); const mx = Math.max(...s0.map(p => p[0])), my = Math.max(...s0.map(p => p[1]));
      const ox = this.randInt(0, 5 - mx), oy = this.randInt(0, 5 - my); const F = s0.map(p => [p[0] + ox, p[1] + oy]);
      const vx = -this.randInt(Math.min(...F.map(p => p[0])) + 1, Math.min(...F.map(p => p[0])) + 5), vy = -this.randInt(2, Math.min(...F.map(p => p[1])) + 5);
      const kinds = hard ? ['rotA', 'rotH', 'symC', 'symY', 'symX', 'trans'] : ['trans', 'symY', 'symC', 'rotA'];
      const k = this.randChoice(kinds);
      const TF = { trans: p => [p[0] + vx, p[1] + vy], symY: p => [-p[0], p[1]], symX: p => [p[0], -p[1]], symC: p => [-p[0], -p[1]], rotA: p => [-p[1], p[0]], rotH: p => [p[1], -p[0]] };
      const tf = TF[k];
      const img = F.map(tf);
      if (img.some(p => Math.abs(p[0]) > 5 || Math.abs(p[1]) > 5) || -vx - vy < 4) return ident(hard)();
      const norm = P => { const a = Math.min(...P.map(p => p[0])), b = Math.min(...P.map(p => p[1])); return P.map(p => `${p[0] - a},${p[1] - b}`).sort().join(' '); };
      const G = [p => [-p[1], p[0]], p => [-p[0], -p[1]], p => [p[1], -p[0]], p => [-p[0], p[1]], p => [p[0], -p[1]], p => [p[1], p[0]], p => [-p[1], -p[0]]];
      if (G.some(g => norm(F.map(g)) === norm(F))) return ident(hard)();
      const fig = this._h3b_grid({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, u: 20, polys: [{ pts: F }, { pts: img, c: '#e11d48', fill: 'rgba(225, 29, 72, 0.15)' }], pts: [{ x: 0, y: 0, l: 'O', c: '#0f172a', dx: -14, dy: -16 }] });
      const lab = hard
        ? { rotA: "La rotation de centre $O$ d'angle $90^\\circ$ dans le sens anti-horaire", rotH: "La rotation de centre $O$ d'angle $90^\\circ$ dans le sens horaire", symC: 'La symétrie de centre $O$', symY: "La symétrie d'axe l'axe des ordonnées", symX: "La symétrie d'axe l'axe des abscisses", trans: 'Une translation' }
        : { trans: 'Une translation', symY: 'Une symétrie axiale', symC: 'Une symétrie centrale', rotA: "Une rotation d'angle $90^\\circ$" };
      const good = lab[k]; const others = this.shuffle(Object.keys(lab).filter(x => x !== k)).slice(0, 3).map(x => lab[x]);
      return this._h3b_mk({
        title: hard ? 'Identifier précisément une transformation' : 'Reconnaître une transformation', type: 'mcq',
        statement: `${fig}La figure rouge est l'image de la figure bleue par une transformation.\n**Laquelle ?**`,
        options: [good, ...others],
        hint1: "Regarde si la figure a été « retournée » (comme dans un miroir) ou seulement déplacée / tournée, puis repère où est passé un sommet particulier par rapport à $O$.",
        hint2: "Rappels : une translation fait glisser la figure sans la tourner ; une symétrie axiale la retourne ; une symétrie centrale (rotation de $180^\\circ$) la fait tourner d'un demi-tour autour du centre ; une rotation de $90^\\circ$ la fait tourner d'un quart de tour.",
        solution: { trans: `La figure a glissé sans tourner ni se retourner (chaque point s'est déplacé de ${-vx} carreaux vers la gauche et ${-vy} vers le bas) : c'est une **translation**.`, symY: "La figure est retournée, comme dans un miroir placé sur l'axe des ordonnées : c'est la **symétrie axiale** d'axe l'axe des ordonnées.", symX: "La figure est retournée, comme dans un miroir placé sur l'axe des abscisses : c'est la **symétrie axiale** d'axe l'axe des abscisses.", symC: "La figure a fait un demi-tour autour de $O$ ($O$ est le milieu de chaque segment joignant un point à son image) : c'est la **symétrie centrale** de centre $O$ (rotation de $180^\\circ$).", rotA: "La figure a tourné d'un quart de tour autour de $O$, dans le sens anti-horaire : c'est la **rotation de centre $O$ d'angle $90^\\circ$** (sens anti-horaire).", rotH: "La figure a tourné d'un quart de tour autour de $O$, dans le sens horaire : c'est la **rotation de centre $O$ d'angle $90^\\circ$ dans le sens horaire**." }[k],
        _v: { k: 'G6.ident', kind: k, hard: !!hard }
      });
    };
    const angleRot = () => {
      const n = this.randChoice([5, 6, 8, 9, 10, 12]); const m = this.randInt(1, Math.floor(n / 2));
      const names = n <= 8 ? L.slice(0, n) : null;
      const i = this.randInt(0, n - 1); const j = (i + m) % n;
      const a = 360 * m / n;
      const nom = { 5: 'pentagone', 6: 'hexagone', 8: 'octogone', 9: 'ennéagone', 10: 'décagone', 12: 'dodécagone' }[n];
      return this._h3b_mk({
        title: "Trouver l'angle d'une rotation",
        statement: names
          ? `${this._h3b_figPolyReg(n, names)}$${names.join('')}$ est un ${nom} régulier de centre $O$, sommets nommés dans le sens anti-horaire.\n**Quel est l'angle (en degrés) de la rotation de centre $O$, dans le sens anti-horaire, qui transforme $${names[i]}$ en $${names[j]}$ ?**`
          : `Un ${nom} régulier (${n} côtés) a pour centre $O$ ; ses sommets sont numérotés de 1 à ${n} dans le sens anti-horaire.\n**Quel est l'angle (en degrés) de la plus petite rotation de centre $O$, dans le sens anti-horaire, qui envoie le sommet ${i + 1} sur le sommet ${j + 1} ?**`,
        answer: this._h3b_num(a, 4),
        hint1: "Calcule d'abord l'angle au centre entre deux sommets consécutifs, puis compte de combien de « crans » on avance.",
        hint2: "Rappel : les sommets d'un polygone régulier à $n$ côtés partagent le tour complet ($360^\\circ$) en $n$ angles au centre égaux.",
        solution: `Angle au centre entre deux sommets consécutifs : $\\frac{360^\\circ}{${n}} = ${f(360 / n)}^\\circ$. On avance de $${m}$ cran${m > 1 ? 's' : ''} : $${m} \\times ${f(360 / n)} = ${f(a)}$.\nL'angle de la rotation est $${f(a)}^\\circ$.`,
        _v: { k: 'G6.angleRot', n, m }
      });
    };
    const AAp = () => {
      const ang = this.randChoice([60, 90, 180, 60]); const OA = this.randChoice([3, 4, 5, 6, 7, 8, 2.5]);
      const d = ang === 60 ? OA : ang === 90 ? OA * Math.SQRT2 : 2 * OA;
      if (this._h3b_edge(d, 1)) return AAp();
      return this._h3b_mk({
        title: "Distance entre un point et son image par rotation",
        statement: `Le point $A$ est à $${f(OA)}\\text{ cm}$ du point $O$. On note $A'$ l'image de $A$ par la rotation de centre $O$ et d'angle $${ang}^\\circ$.\n**Calculer la distance $AA'$, en cm${ang === 90 ? ', arrondie au dixième' : ''}.**`,
        answer: this._h3b_num(d, 1),
        hint1: `Le triangle $OAA'$ a deux côtés de même longueur (pourquoi ?) et un angle connu en $O$ : quelle est sa nature ?`,
        hint2: H2Rot,
        solution: ang === 60 ? `On a $OA' = OA$ et $\\widehat{AOA'} = 60^\\circ$ : le triangle $OAA'$ est isocèle en $O$ avec un angle de $60^\\circ$, il est donc **équilatéral**. Donc $AA' = OA = ${f(OA)}\\text{ cm}$.`
          : ang === 90 ? `On a $OA' = OA = ${f(OA)}$ et $\\widehat{AOA'} = 90^\\circ$ : le triangle $OAA'$ est rectangle isocèle en $O$. D'après le théorème de Pythagore :\n$$AA'^2 = ${f(OA)}^2 + ${f(OA)}^2 = ${f(2 * OA * OA)}$$ donc $AA' = \\sqrt{${f(2 * OA * OA)}} \\approx ${f(+d.toFixed(1))}\\text{ cm}$.`
            : `La rotation d'angle $180^\\circ$ est la symétrie de centre $O$ : $O$ est le milieu de $[AA']$, donc $AA' = 2 \\times ${f(OA)} = ${f(d)}\\text{ cm}$.`,
        _v: { k: 'G6.AAp', ang, OA }
      });
    };
    const invTri = () => {
      const tr = this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]); const what = this.randChoice(['hyp', 'aire']);
      const ang = this.randChoice([50, 75, 110, 130]);
      const ans = what === 'hyp' ? tr[2] : tr[0] * tr[1] / 2;
      return this._h3b_mk({
        title: 'Rotation et triangle rectangle',
        statement: `Le triangle $ABC$ est rectangle en $A$ avec $AB = ${tr[0]}\\text{ cm}$ et $AC = ${tr[1]}\\text{ cm}$. Le triangle $A'B'C'$ est son image par la rotation de centre $O$ et d'angle $${ang}^\\circ$.\n**Calculer ${what === 'hyp' ? "la longueur $B'C'$, en cm" : "l'aire du triangle $A'B'C'$, en $\\text{cm}^2$"}.**`,
        answer: String(ans),
        hint1: what === 'hyp' ? "Calcule la longueur correspondante dans le triangle $ABC$ (il est rectangle), puis utilise une propriété de la rotation." : "Calcule l'aire du triangle $ABC$, puis utilise une propriété de la rotation.",
        hint2: H2Cons,
        solution: what === 'hyp'
          ? `Étape 1 : $ABC$ est rectangle en $A$ ; d'après le théorème de Pythagore, $BC^2 = ${tr[0]}^2 + ${tr[1]}^2 = ${tr[0] ** 2} + ${tr[1] ** 2} = ${tr[2] ** 2}$, donc $BC = ${tr[2]}\\text{ cm}$.\nÉtape 2 : la rotation conserve les longueurs, donc $B'C' = BC = ${tr[2]}\\text{ cm}$.`
          : `Étape 1 : aire de $ABC$ : $\\frac{${tr[0]} \\times ${tr[1]}}{2} = ${ans}\\text{ cm}^2$.\nÉtape 2 : la rotation conserve les aires, donc l'aire de $A'B'C'$ est $${ans}\\text{ cm}^2$.`,
        _v: { k: 'G6.invTri', a: tr[0], b: tr[1], what }
      });
    };
    const rotCentre = () => {
      const cx = this.randInt(-2, 2), cy = this.randInt(-2, 2); const anti = Math.random() < 0.5;
      let a, b, X, Y;
      do { a = this.randInt(-4, 4); b = this.randInt(-4, 4); const dx = a - cx, dy = b - cy; [X, Y] = anti ? [cx - dy, cy + dx] : [cx + dy, cy - dx]; }
      while ((a === cx && b === cy) || Math.abs(X) > 5 || Math.abs(Y) > 5 || (a === cx || b === cy) && Math.random() < 0.7);
      const fig = this._h3b_grid({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, u: 20, pts: [{ x: a, y: b, l: 'A' }, { x: cx, y: cy, l: 'Ω', c: '#0f172a' }] });
      return this._h3b_mk({
        title: 'Rotation de 90° de centre quelconque (repère)',
        statement: `${fig}Dans un repère orthonormé, on considère les points $\\Omega(${cx} ; ${cy})$ et $A(${a} ; ${b})$.\n**Quelles sont les coordonnées de l'image $A'$ de $A$ par la rotation de centre $\\Omega$ et d'angle $90^\\circ$ ${sens(anti)} ?** (réponse sous la forme $(x ; y)$)`,
        answer: `(${X};${Y})`,
        hint1: "Lis le déplacement de $\\Omega$ vers $A$ sur le quadrillage, fais-le tourner d'un quart de tour (les déplacements horizontal et vertical s'échangent, avec un changement de signe), puis repars de $\\Omega$.",
        hint2: H2Rot.replace(/\$O\$/g, '$\\Omega$').replace("$OA' = OA$", "$\\Omega A' = \\Omega A$").replace("$\\widehat{AOA'}", "$\\widehat{A\\Omega A'}"),
        solution: `De $\\Omega$ à $A$ : $${a - cx}$ horizontalement et $${b - cy}$ verticalement. Après un quart de tour ${anti ? 'anti-horaire' : 'horaire'}, ce déplacement devient $${X - cx}$ horizontalement et $${Y - cy}$ verticalement.\nOn repart de $\\Omega$ : $x = ${cx} + (${X - cx}) = ${X}$ et $y = ${cy} + (${Y - cy}) = ${Y}$.\n$A'(${X} ; ${Y})$.`,
        _v: { k: 'G6.rotCoord', a, b, ang: 90, anti, cx, cy }
      });
    };
    const compose = () => {
      const a1 = this.randChoice([30, 40, 50, 60, 70, 80, 100, 120]), a2 = this.randChoice([20, 45, 90, 110, 130, 150]);
      const s1 = Math.random() < 0.5, s2 = Math.random() < 0.5;
      let tot = (s1 ? a1 : -a1) + (s2 ? a2 : -a2); tot = ((tot % 360) + 360) % 360;
      if (tot === 0) return compose();
      return this._h3b_mk({
        title: 'Enchaîner deux rotations de même centre',
        statement: `On applique à une figure la rotation de centre $O$ d'angle $${a1}^\\circ$ ${s1 ? 'dans le sens anti-horaire' : 'dans le sens horaire'}, puis la rotation de centre $O$ d'angle $${a2}^\\circ$ ${s2 ? 'dans le sens anti-horaire' : 'dans le sens horaire'}.\nOn obtient le même résultat avec une seule rotation de centre $O$ dans le sens anti-horaire.\n**Quel est son angle, en degrés, entre 0 et 360 ?**`,
        answer: String(tot),
        hint1: "Compte positivement les rotations dans le sens anti-horaire et négativement celles dans le sens horaire, puis ajoute un tour complet si le résultat est négatif.",
        hint2: "Rappel : deux rotations de même centre s'enchaînent en une rotation de même centre dont l'angle est la somme des angles (comptés avec leur sens) ; tourner de $360^\\circ$ ramène au point de départ.",
        solution: `En comptant le sens anti-horaire positivement : $${s1 ? a1 : -a1} + (${s2 ? a2 : -a2}) = ${(s1 ? a1 : -a1) + (s2 ? a2 : -a2)}$.\n${(s1 ? a1 : -a1) + (s2 ? a2 : -a2) < 0 ? `Le résultat est négatif : on ajoute un tour, $${(s1 ? a1 : -a1) + (s2 ? a2 : -a2)} + 360 = ${tot}$.\n` : ''}La rotation équivalente a pour angle $${tot}^\\circ$ (sens anti-horaire).`,
        _v: { k: 'G6.compose', a1, a2, s1, s2 }
      });
    };
    const rosace = () => {
      const n = this.randChoice([5, 6, 8, 9, 10, 12, 15, 18, 20, 24]); const back = Math.random() < 0.5;
      const a = 360 / n;
      return this._h3b_mk({
        title: 'Problème type brevet : construire une rosace',
        statement: back
          ? `Pour dessiner une rosace avec un logiciel, Tom trace un motif puis répète l'instruction « tourner le motif de $${f(a)}^\\circ$ autour du centre $O$ » jusqu'à revenir exactement au motif de départ.\n**Combien de motifs différents compte la rosace ?**`
          : `Pour dessiner une rosace de ${n} motifs identiques régulièrement répartis autour d'un centre $O$, Tom trace un premier motif puis applique plusieurs fois la même rotation de centre $O$.\n**Quel doit être l'angle de cette rotation, en degrés ?**`,
        answer: back ? String(n) : this._h3b_num(a, 4),
        hint1: back ? "Combien de fois faut-il tourner de cet angle pour faire exactement un tour complet ?" : "Les motifs se répartissent régulièrement sur un tour complet.",
        hint2: "Rappel : un tour complet mesure $360^\\circ$ ; $n$ rotations successives d'angle $\\alpha$ correspondent à une rotation d'angle $n \\times \\alpha$.",
        solution: back ? `Il faut $n$ rotations de $${f(a)}^\\circ$ pour faire un tour : $n \\times ${f(a)} = 360$, donc $n = \\frac{360}{${f(a)}} = ${n}$.\nLa rosace compte ${n} motifs.` : `Les ${n} motifs partagent le tour en ${n} angles égaux : $\\frac{360^\\circ}{${n}} = ${f(a)}^\\circ$.\nL'angle de la rotation est $${f(a)}^\\circ$.`,
        _v: { k: 'G6.rosace', n, back }
      });
    };
    const corde = () => {
      const OA = this.randChoice([3, 4, 5, 6, 8, 10]); const ang = this.randChoice([40, 50, 70, 80, 100, 110, 140]);
      const d = 2 * OA * Math.sin(ang / 2 * Math.PI / 180); if (this._h3b_edge(d, 1)) return corde();
      return this._h3b_mk({
        title: 'Défi : rotation et trigonométrie',
        statement: `Le point $A$ est à $${OA}\\text{ cm}$ de $O$ et $A'$ est son image par la rotation de centre $O$ et d'angle $${ang}^\\circ$. On note $I$ le milieu de $[AA']$.\n**Calculer $AA'$, en cm, arrondie au dixième.**`,
        answer: this._h3b_num(d, 1),
        hint1: "Le triangle $OAA'$ est isocèle en $O$ : la droite $(OI)$ est à la fois médiane, hauteur et bissectrice. Travaille dans le triangle $OIA$, rectangle en $I$.",
        hint2: H2Rot + " Dans un triangle rectangle, $\\sin = \\frac{\\text{côté opposé}}{\\text{hypoténuse}}$.",
        solution: `Étape 1 : $OA' = OA$, donc $OAA'$ est isocèle en $O$ ; la médiane $(OI)$ est aussi hauteur et bissectrice : $OIA$ est rectangle en $I$ et $\\widehat{AOI} = \\frac{${ang}^\\circ}{2} = ${ang / 2}^\\circ$.\nÉtape 2 : $\\sin(${ang / 2}^\\circ) = \\frac{AI}{OA}$, donc $AI = ${OA} \\times \\sin(${ang / 2}^\\circ) \\approx ${f(+(d / 2).toFixed(3), 3)}$.\nÉtape 3 : $AA' = 2 \\times AI \\approx ${f(+d.toFixed(1))}\\text{ cm}$.`,
        _v: { k: 'G6.corde', OA, ang }
      });
    };
    const roue = () => {
      const n = this.randChoice([8, 10, 12, 16, 18, 20, 24]); const st = 360 / n; const s = this.randInt(2, n - 2); const a = st * s;
      const k = this.randInt(1, n); const j = ((k - 1 - s) % n + n) % n + 1;
      return this._h3b_mk({
        title: 'Problème type brevet : la grande roue',
        statement: `Une grande roue porte ${n} nacelles régulièrement réparties, numérotées de 1 à ${n} dans le sens anti-horaire. La roue tourne de $${f(a)}^\\circ$ dans le sens anti-horaire autour de son centre.\n**Quel est le numéro de la nacelle qui se trouve maintenant à l'emplacement qu'occupait la nacelle n° ${k} ?**`,
        answer: String(j),
        hint1: `Calcule l'angle entre deux nacelles voisines, puis de combien de « places » chaque nacelle a avancé. La nacelle cherchée était donc ce nombre de places « avant » la n° ${k}.`,
        hint2: "Rappel : les nacelles partagent le tour complet ($360^\\circ$) en angles égaux ; une rotation conserve l'écart entre les nacelles.",
        solution: `Étape 1 : angle entre deux nacelles voisines : $\\frac{360^\\circ}{${n}} = ${f(st)}^\\circ$.\nÉtape 2 : $\\frac{${f(a)}}{${f(st)}} = ${s}$ : chaque nacelle avance de ${s} places (numéros croissants).\nÉtape 3 : la nacelle arrivée à la place n° ${k} est partie ${s} places avant : ${k} − ${s}${k - s <= 0 ? ` + ${n}` : ''} = ${j}.\nC'est la nacelle n° ${j}.`,
        _v: { k: 'G6.roue', n, s, kk: k }
      });
    };
    const MOTIFS = [
      [[0.2, 0.1], [0.4, 0.1], [0.4, 0.5], [0.8, 0.5], [0.8, 0.9], [0.2, 0.9]],
      [[0.2, 0.1], [0.35, 0.1], [0.35, 0.55], [0.85, 0.7], [0.2, 0.9]],
      [[0.1, 0.85], [0.9, 0.85], [0.9, 0.65], [0.4, 0.65], [0.4, 0.1], [0.2, 0.1], [0.2, 0.65], [0.1, 0.65]],
      [[0.12, 0.2], [0.72, 0.62], [0.25, 0.9]]
    ];
    const coulA = { c: 'var(--primary, #2563eb)', fill: 'rgba(37, 99, 235, 0.5)', w: 1.6 };
    const coulB = { c: '#059669', fill: 'rgba(16, 185, 129, 0.55)', w: 1.6 };
    const coulN = { c: 'var(--text-main, #334155)', fill: 'rgba(100, 116, 139, 0.25)', w: 1.2 };
    const figFrise = (M, kind, n, hl) => {
      const c = 44, x0 = 8, y0 = 26; let s = '';
      for (let i = 0; i < n; i++) {
        const odd = i % 2 === 1;
        const pts = M.map(([u, v]) => ({ x: x0 + (i + (kind !== 'T' && odd ? 1 - u : u)) * c, y: y0 + (kind === 'R' && odd ? v : 1 - v) * c }));
        s += this._h3b_pg(pts, hl[0] === i + 1 ? coulA : hl[1] === i + 1 ? coulB : coulN) + this._h3b_tx(x0 + (i + 0.5) * c, 17, String(i + 1), { fs: 13 });
      }
      for (const y of [y0 - 3, y0 + c + 3]) s += this._h3b_ln({ x: x0, y }, { x: x0 + n * c, y }, { w: 1, c: '#94a3b8' });
      return this._h3b_svg(2 * x0 + n * c, y0 + c + 10, s);
    };
    const figPavage = (M, b0, hl) => {
      const c = 48, x0 = 10, y0 = 10; let s = '';
      const BL = [[1, 3], [3, 3], [1, 1], [3, 1]];
      const pt = (b, q, u, v) => { const [X, Y] = [[u, v], [-v, u], [-u, -v], [v, -u]][q]; return { x: x0 + (BL[b][0] + X) * c, y: y0 + (4 - BL[b][1] - Y) * c }; };
      for (let b = 0; b < 4; b++) for (let q = 0; q < 4; q++) {
        const num = 4 * b + q + 1;
        s += this._h3b_pg([[0, 0], [1, 0], [1, 1], [0, 1]].map(([u, v]) => pt(b, q, u, v)), { c: '#94a3b8', fill: 'none', w: 1 });
        s += this._h3b_pg(M.map(([u, v]) => pt(b, q, u, v)), hl[0] === num ? coulA : hl[1] === num ? coulB : coulN);
        const p = pt(b, q, 0.82, 0.18);
        s += `<circle cx="${Math.round(p.x * 10) / 10}" cy="${Math.round(p.y * 10) / 10}" r="8" fill="#ffffff" stroke="#64748b" stroke-width="1" />` + this._h3b_tx(p.x, p.y + 3.8, String(num), { fs: 10.5, c: '#0f172a' });
      }
      const O = { x: x0 + BL[b0][0] * c, y: y0 + (4 - BL[b0][1]) * c };
      s += `<circle cx="${O.x}" cy="${O.y}" r="9" fill="#ffffff" stroke="#b91c1c" stroke-width="1.4" />` + this._h3b_tx(O.x, O.y + 4.3, 'O', { fs: 12, c: '#b91c1c' });
      return this._h3b_svg(2 * x0 + 4 * c, 2 * y0 + 4 * c, s, 280);
    };
    const ROSM = [[0.25, 0.1], [1, 0.2], [0.75, 0.85], [0.45, 0.7]];
    const figRosace = (n, hl) => {
      const R = 76, cx = 112, cy = 112, step = 360 / n, dep = 90 - step * 0.4; let s = '';
      const P = (r, ang) => ({ x: cx + R * r * Math.cos(ang * Math.PI / 180), y: cy - R * r * Math.sin(ang * Math.PI / 180) });
      for (let i = 0; i < n; i++) {
        const th = dep + i * step;
        s += this._h3b_pg(ROSM.map(([r, f]) => P(r, th + f * step * 0.9)), i + 1 === hl ? coulA : coulN);
        const q = P(1.22, th + 0.45 * step * 0.9);
        s += this._h3b_tx(q.x, q.y + 4.5, String(i + 1), { fs: 13 });
      }
      s += `<circle cx="${cx}" cy="${cy}" r="9" fill="#ffffff" stroke="#b91c1c" stroke-width="1.4" />` + this._h3b_tx(cx, cy + 4.3, 'O', { fs: 12, c: '#b91c1c' });
      return this._h3b_svg(224, 224, s, 260);
    };
    const friseIdent = (hard) => () => {
      const M = this.randChoice(MOTIFS); const kind = this.randChoice(hard ? ['S', 'R', 'S', 'R', 'T'] : ['T', 'S', 'R']);
      const n = this.randInt(5, 7);
      let a, b;
      if (hard) { do { a = this.randInt(1, n); b = this.randInt(1, n); } while (Math.abs(a - b) < 2); }
      else { a = this.randInt(1, n - 1); b = a + 1; if (Math.random() < 0.3) [a, b] = [b, a]; }
      const nat = kind === 'T' || Math.abs(a - b) % 2 === 0 ? 'T' : kind;
      const OPT = { T: 'Une translation', S: 'Une symétrie axiale', R: 'Une rotation de $180^\\circ$ (demi-tour)' };
      const sol = {
        T: `Les motifs ${a} et ${b} ont la même taille et la même orientation : on passe de l'un à l'autre en glissant, sans tourner ni retourner.${kind !== 'T' ? ' Les motifs intercalés sont orientés autrement, mais seuls les motifs comparés comptent.' : ''}\nC'est une **translation**.`,
        S: `Le motif ${b} est le motif ${a} retourné, comme dans un miroir. L'axe est la droite verticale située à égale distance des deux motifs.\nC'est une **symétrie axiale**.`,
        R: `Le motif ${b} est le motif ${a} tête en bas, sans effet miroir : il a fait un demi-tour autour du point situé au milieu des deux motifs.\nC'est une **rotation de $180^\\circ$**, autrement dit une symétrie centrale.`
      };
      return this._h3b_mk({
        title: hard ? 'Identifier une transformation dans une frise (motifs éloignés)' : 'Identifier une transformation dans une frise', type: 'mcq',
        statement: `${figFrise(M, kind, n, [a, b])}Les motifs de cette frise sont numérotés de 1 à ${n} (motif ${a} en bleu, motif ${b} en vert).\n**Quelle transformation permet de passer du motif ${a} au motif ${b} ?**`,
        options: [OPT[nat], ...Object.values(OPT).filter(x => x !== OPT[nat]), 'Une homothétie de rapport $2$'],
        hint1: "Compare l'orientation des deux motifs : le second est-il simplement déplacé, retourné comme dans un miroir, ou tête en bas ?",
        hint2: "Rappel : même orientation, on glisse le motif ; effet miroir, on le retourne autour d'un axe ; tête en bas, on lui fait faire un demi-tour autour d'un point.",
        solution: sol[nat],
        _v: { k: 'G6.friseId', kind, a, b }
      });
    };
    const friseImage = () => {
      const M = this.randChoice(MOTIFS); const kind = this.randChoice(['T', 'S']); const n = this.randInt(7, 8);
      if (kind === 'T') {
        const s = this.randInt(1, 3); const p = this.randInt(1, n - s); let a; do { a = this.randInt(1, n - s); } while (a === p);
        return this._h3b_mk({
          title: 'Image d\'un motif par une translation dans une frise',
          statement: `${figFrise(M, kind, n, [p, p + s])}Les motifs de cette frise sont numérotés de 1 à ${n}. On considère la translation qui transforme le motif ${p} en le motif ${p + s}.\n**Quel est le numéro de l'image du motif ${a} par cette translation ?**`,
          answer: String(a + s),
          hint1: "Une translation déplace tous les motifs de la même façon : compte de combien de motifs on avance.",
          hint2: `Compte les motifs entre le motif ${p} et son image, puis fais le même déplacement en partant du motif ${a}.`,
          solution: `Du motif ${p} au motif ${p + s}, on avance de $${s}$ motif${s > 1 ? 's' : ''}. Tous les motifs avancent de la même façon, donc l'image du motif ${a} est le motif $${a} + ${s} = ${a + s}$.`,
          _v: { k: 'G6.friseImg', kind, a, s }
        });
      }
      let p, q, a;
      do {
        p = this.randInt(1, n - 1); q = p + this.randChoice([1, 3, 5]); a = this.randInt(1, n);
      } while (q > n || a === p || a === q || p + q - a < 1 || p + q - a > n);
      const m = (p + q - 1) / 2;
      return this._h3b_mk({
        title: 'Image d\'un motif par une symétrie axiale dans une frise',
        statement: `${figFrise(M, kind, n, [p, q])}Les motifs de cette frise sont numérotés de 1 à ${n}. On considère la symétrie axiale qui transforme le motif ${p} en le motif ${q}.\n**Quel est le numéro de l'image du motif ${a} par cette symétrie ?**`,
        answer: String(p + q - a),
        hint1: "L'axe est la droite verticale à égale distance des deux motifs donnés : repère-le, puis cherche le motif situé à la même distance de l'axe, de l'autre côté.",
        hint2: `L'axe passe entre les motifs ${m} et ${m + 1}. Compte de combien de motifs le motif ${a} est éloigné de cet axe.`,
        solution: `L'axe de la symétrie est vertical : il passe entre les motifs ${m} et ${m + 1}${q - p > 1 ? `, à égale distance des motifs ${p} et ${q}` : ''}.\nDeux motifs symétriques sont à la même distance de l'axe, donc la somme de leurs numéros est toujours $${p} + ${q} = ${p + q}$.\nL'image du motif ${a} est le motif $${p + q} - ${a} = ${p + q - a}$.`,
        _v: { k: 'G6.friseImg', kind, a, p, q }
      });
    };
    const rosaceFig = (hard) => () => {
      const n = this.randChoice([3, 4, 5, 6, 8, 9, 10, 12]); const step = 360 / n;
      if (!hard) {
        const fig = figRosace(n, 1);
        return this._h3b_mk({
          title: "Lire l'angle d'une rosace",
          statement: `${fig}Cette rosace est formée de motifs identiques, régulièrement répartis autour du point $O$ et numérotés dans le sens anti-horaire.\n**Quel est l'angle, en degrés, de la rotation de centre $O$ qui transforme le motif 1 en le motif 2 ?**`,
          answer: this._h3b_num(step, 2), _hintLeakOk: true,
          hint1: "Compte les motifs : ils partagent le tour complet en angles égaux.",
          hint2: "Rappel : un tour complet mesure $360^\\circ$ ; on le partage en autant d'angles égaux qu'il y a de motifs.",
          solution: `La rosace compte ${n} motifs, régulièrement répartis sur un tour complet : l'angle cherché est $\\frac{360^\\circ}{${n}} = ${f(step)}^\\circ$.`,
          _v: { k: 'G6.rosFig', hard: false, n }
        });
      }
      const a = this.randInt(1, n); const cr = this.randInt(2, n - 1 > 2 ? n - 2 : 2);
      const demiTour = cr * step === 180; const anti = demiTour || Math.random() < 0.6;
      const img = ((a - 1 + (anti ? cr : -cr)) % n + n) % n + 1;
      return this._h3b_mk({
        title: "Image d'un motif dans une rosace",
        statement: `${figRosace(n, a)}Cette rosace est formée de ${n} motifs identiques, régulièrement répartis autour du point $O$ et numérotés dans le sens anti-horaire.\n**Quel est le numéro de l'image du motif ${a} par la rotation de centre $O$ et d'angle $${f(cr * step)}^\\circ$${demiTour ? '' : ' ' + sens(anti)} ?**`,
        answer: String(img), _hintLeakOk: true,
        hint1: "Calcule l'angle entre deux motifs voisins, puis cherche de combien de motifs la rotation fait avancer.",
        hint2: `Rappel : un tour complet mesure $360^\\circ$ et il y a ${n} motifs. Attention au sens : les numéros augmentent dans le sens anti-horaire.`,
        solution: `L'angle entre deux motifs voisins est $\\frac{360^\\circ}{${n}} = ${f(step)}^\\circ$. La rotation de $${f(cr * step)}^\\circ$ fait donc avancer de $\\frac{${f(cr * step)}}{${f(step)}} = ${cr}$ motifs ${anti ? 'dans le sens anti-horaire (les numéros augmentent)' : 'dans le sens horaire (les numéros diminuent)'}.\nEn partant du motif ${a}, on arrive au motif ${img}${(anti ? a + cr > n : a - cr < 1) ? (anti ? ` (après le motif ${n}, on repart du motif 1)` : ` (après le motif 1, on repart du motif ${n})`) : ''}.`,
        _v: { k: 'G6.rosFig', hard: true, n, a, cr, anti }
      });
    };
    const pavImage = () => {
      const M = this.randChoice(MOTIFS); const b = this.randInt(0, 3); const q = this.randInt(0, 3);
      const rot = this.randChoice([
        { d: 1, ang: 90, txt: `d'angle $90^\\circ$ ${sens(true)}`, how: 'fait passer au carreau suivant dans le sens anti-horaire' },
        { d: 3, ang: 90, txt: `d'angle $90^\\circ$ ${sens(false)}`, how: 'fait passer au carreau suivant dans le sens horaire' },
        { d: 2, ang: 180, txt: "d'angle $180^\\circ$", how: 'fait passer au carreau opposé par rapport à $O$' }
      ]);
      const from = 4 * b + q + 1; const to = 4 * b + (q + rot.d) % 4 + 1;
      const list = [0, 1, 2, 3].map(i => 4 * b + i + 1).join(', ');
      return this._h3b_mk({
        title: "Image d'un carreau par une rotation dans un pavage",
        statement: `${figPavage(M, b, [from, 0])}Ce pavage est formé de 16 carreaux numérotés. Les quatre carreaux qui se touchent au point $O$ sont obtenus en faisant tourner un même motif autour de $O$.\n**Quel est le numéro de l'image du carreau ${from} par la rotation de centre $O$ ${rot.txt} ?**`,
        answer: String(to), _hintLeakOk: true,
        hint1: "Repère les quatre carreaux qui touchent $O$, puis regarde dans quel ordre ils se suivent quand on tourne autour de $O$.",
        hint2: "Rappel : un quart de tour mesure $90^\\circ$ et un demi-tour $180^\\circ$. Le sens anti-horaire est le sens inverse des aiguilles d'une montre.",
        solution: `Autour de $O$, les carreaux se suivent dans le sens anti-horaire : ${list}.\nLa rotation de centre $O$ et d'angle $${rot.ang}^\\circ$ ${rot.how}.\nL'image du carreau ${from} est donc le carreau ${to}.`,
        _v: { k: 'G6.pavImg', b, q, d: rot.d }
      });
    };
    const pavIdent = () => {
      const M = this.randChoice(MOTIFS); const b = this.randInt(0, 3); const q = this.randInt(0, 3);
      const trans = Math.random() < 0.3;
      let bB = b, qB = q;
      if (trans) { do { bB = this.randInt(0, 3); } while (bB === b); } else qB = (q + this.randInt(1, 3)) % 4;
      const from = 4 * b + q + 1; const to = 4 * bB + qB + 1; const d = (qB - q + 4) % 4;
      const OPT = {
        anti: "La rotation de centre $O$ et d'angle $90^\\circ$ dans le sens anti-horaire",
        hor: "La rotation de centre $O$ et d'angle $90^\\circ$ dans le sens horaire",
        sym: 'La symétrie de centre $O$', tr: 'Une translation', ax: 'Une symétrie axiale'
      };
      const key = trans ? 'tr' : d === 1 ? 'anti' : d === 3 ? 'hor' : 'sym';
      const sol = {
        tr: `Les carreaux ${from} et ${to} ont la même orientation : on passe de l'un à l'autre en glissant, sans tourner ni retourner.\nC'est une **translation**.`,
        anti: `Le carreau ${to} est le carreau ${from} tourné d'un quart de tour autour de $O$, sans effet miroir, dans le sens inverse des aiguilles d'une montre.\nC'est la **rotation de centre $O$ et d'angle $90^\\circ$ dans le sens anti-horaire**.`,
        hor: `Le carreau ${to} est le carreau ${from} tourné d'un quart de tour autour de $O$, sans effet miroir, dans le sens des aiguilles d'une montre.\nC'est la **rotation de centre $O$ et d'angle $90^\\circ$ dans le sens horaire**.`,
        sym: `Le carreau ${to} est le carreau ${from} tête en bas, sans effet miroir, et $O$ est au milieu des deux carreaux : c'est un demi-tour autour de $O$.\nC'est la **symétrie de centre $O$**.`
      };
      return this._h3b_mk({
        title: 'Identifier une transformation dans un pavage', type: 'mcq',
        statement: `${figPavage(M, b, [from, to])}Dans ce pavage, le carreau ${from} est en bleu et le carreau ${to} en vert.\n**Quelle transformation envoie le carreau ${from} sur le carreau ${to} ?**`,
        options: [OPT[key], ...this.shuffle(Object.keys(OPT).filter(x => x !== key)).slice(0, 3).map(x => OPT[x])],
        hint1: "Compare l'orientation des deux carreaux : le motif est-il simplement déplacé, retourné comme dans un miroir, ou a-t-il tourné ?",
        hint2: "Si le motif a tourné, cherche d'un quart de tour ou d'un demi-tour, puis dans quel sens, en imaginant une épingle plantée en $O$.",
        solution: sol[key],
        _v: { k: 'G6.pavId', bA: b, qA: q, bB, qB }
      });
    };
    const fam = {
      1: [polyRot(false), conserv, rotCoord(180), ident(false), friseIdent(false)],
      2: [rotCoord(90), polyRot(true), angleRot, ident(true), friseIdent(true), rosaceFig(false), pavImage],
      3: [AAp, invTri, rotCentre, compose, ident(true), pavIdent, rosaceFig(true), friseImage],
      4: [rosace, corde, roue, rotCentre]
    };
    const q = this._h3b_pick(fam[t]);
    q.chapterId = 'G6'; q.tier = t;
    return q;
  },
_h3b_grid(o) {
    const u = o.u || 22, pad = 18;
    const W = (o.xmax - o.xmin) * u + 2 * pad, H = (o.ymax - o.ymin) * u + 2 * pad;
    const P = (x, y) => ({ x: pad + (x - o.xmin) * u, y: H - pad - (y - o.ymin) * u });
    let s = '';
    for (let x = o.xmin; x <= o.xmax; x++) s += this._h3b_ln(P(x, o.ymin), P(x, o.ymax), { c: '#cbd5e1', w: x === 0 ? 1.6 : 0.8 });
    for (let y = o.ymin; y <= o.ymax; y++) s += this._h3b_ln(P(o.xmin, y), P(o.xmax, y), { c: '#cbd5e1', w: y === 0 ? 1.6 : 0.8 });
    if (o.axes !== false && o.xmin <= 0 && o.xmax >= 0 && o.ymin <= 0 && o.ymax >= 0) {
      s += this._h3b_ln(P(o.xmin, 0), P(o.xmax, 0), { c: '#64748b', w: 1.4 }) + this._h3b_ln(P(0, o.ymin), P(0, o.ymax), { c: '#64748b', w: 1.4 });
      s += this._h3b_tx(P(1, 0).x, P(1, 0).y + 14, '1', { fs: 11, fw: 600, c: '#64748b' }) + this._h3b_tx(P(0, 1).x - 9, P(0, 1).y + 4, '1', { fs: 11, fw: 600, c: '#64748b' });
    }
    for (const pl of (o.polys || [])) s += this._h3b_pg(pl.pts.map(p => P(p[0], p[1])), { c: pl.c || 'var(--primary, #2563eb)', fill: pl.fill || 'rgba(37, 99, 235, 0.15)', w: 2, dash: pl.dash });
    for (const sg of (o.segs || [])) s += this._h3b_ln(P(sg[0][0], sg[0][1]), P(sg[1][0], sg[1][1]), { c: sg[2] || '#94a3b8', w: 1.4, dash: '4,3' });
    for (const p of (o.pts || [])) {
      const q = P(p.x, p.y);
      s += this._h3b_dot(q, { c: p.c || '#e11d48', r: 3.5 }) + this._h3b_tx(q.x + (p.dx || 9), q.y - (p.dy || 7), p.l, { a: 'start', c: p.c || '#e11d48', fs: 13 });
    }
    return this._h3b_svg(Math.round(W), Math.round(H), s, Math.min(320, Math.round(W)));
  },
_h3b_figPolyReg(n, names) {
    const c = { x: 150, y: 105 }, R = 78; const P = [];
    for (let i = 0; i < n; i++) { const a = Math.PI / 2 + 2 * Math.PI * i / n; P.push({ x: c.x + R * Math.cos(a), y: c.y - R * Math.sin(a) }); }
    let s = this._h3b_pg(P);
    for (const p of P) s += this._h3b_ln(c, p, { c: '#cbd5e1', w: 1, dash: '3,3' });
    P.forEach((p, i) => { s += this._h3b_dot(p, { r: 2.5 }) + this._h3b_lbl(p, c, names[i], { d: 13 }); });
    s += this._h3b_dot(c, { c: '#0f172a' }) + this._h3b_tx(c.x + 10, c.y + 16, 'O');
    s += `<path d="M ${c.x + 26} ${c.y} A 26 26 0 0 0 ${(c.x + 26 * Math.cos(1)).toFixed(1)} ${(c.y - 26 * Math.sin(1)).toFixed(1)}" fill="none" stroke="#e11d48" stroke-width="1.4" marker-end="url(#h3bArr)" />`;
    const defs = `<defs><marker id="h3bArr" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#e11d48" /></marker></defs>`;
    return this._h3b_svg(300, 210, defs + s, 280);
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
erreur_G6() {
      const [n, nomPoly] = pick([[5, 'pentagone'], [6, 'hexagone'], [8, 'octogone'], [9, 'ennéagone'], [10, 'décagone']]), a = 360 / n, s = rnd(2, 3);
      return {
        type: 'relations', sujet: 'rotation et polygone régulier', intro: `Un ${nomPoly} régulier de centre $O$ a ses sommets sur un cercle. ${nom()} cherche l'angle de la rotation de centre $O$ qui avance chaque sommet de $${s}$ rangs.`, fausse: 2,
        lignes: [{ t: `Avancer d'un rang, c'est tourner de $360 \\div ${n} = ${a}^\\circ$.`, c: `360/${n} = ${a}` }, { t: `Avancer de $${s}$ rangs, c'est tourner de $${a} + ${s} = ${a + s}^\\circ$.`, c: `${a + s} = ${a * s}` }],
        pourquoi: `Chaque rang ajoute un angle de $${a}^\\circ$ : on répète $${s}$ fois la même rotation.`,
        correction: `$${s} \\times ${a} = ${s * a}^\\circ$.`,
        demande: 'Quel est l\'angle de cette rotation, en degrés ?', reponse: s * a, cible: `${s}*360/${n}`,
        indice: 'Fais une figure et avance d\'un sommet à la fois.', indice2: 'Les angles au centre qui séparent deux sommets voisins sont tous égaux.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["G6"] = "16bca6";

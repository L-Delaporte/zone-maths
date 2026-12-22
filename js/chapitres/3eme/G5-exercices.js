// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateG5(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    const f = (x, d = 6) => this._h3b_f(x, d);
    const H2V = "Rappels : volume d'un prisme droit ou d'un cylindre = aire de la base × hauteur ; volume d'une pyramide ou d'un cône = $\\frac{1}{3}$ × aire de la base × hauteur.";
    const H2S = "Rappel : la section d'une pyramide ou d'un cône par un plan parallèle à la base est une réduction de la base, de rapport $k = \\frac{\\text{distance du sommet au plan}}{\\text{hauteur}}$ ; les longueurs sont multipliées par $k$, les aires par $k^2$, les volumes par $k^3$.";
    const H2R = "Rappel : dans le repère $(A ; x, y, z)$ d'un pavé droit, chaque sommet est repéré par trois nombres $(x ; y ; z)$ : abscisse le long de $[AB]$, ordonnée le long de $[AD]$, altitude le long de $[AE]$.";
    const natSection = () => {
      const items = [
        ['un pavé droit', 'parallèle à une face', 'Un rectangle', ['Un triangle', 'Un disque', 'Un trapèze']],
        ['un cube', 'parallèle à une face', 'Un carré', ['Un rectangle non carré', 'Un triangle', 'Un disque']],
        ['un cylindre de révolution', "perpendiculaire à son axe (parallèle aux bases)", 'Un disque de même rayon que la base', ['Un rectangle', 'Une ellipse', 'Un disque plus petit que la base']],
        ['un cylindre de révolution', 'parallèle à son axe', 'Un rectangle', ['Un disque', 'Un triangle', 'Un carré dans tous les cas']],
        ['un cône de révolution', 'parallèle à sa base', 'Un disque, réduction de la base', ['Un triangle', 'Un disque de même rayon que la base', 'Un rectangle']],
        ['une pyramide à base carrée', 'parallèle à sa base', 'Un carré, réduction de la base', ['Un triangle', 'Un rectangle non carré', 'Un carré de même côté que la base']],
        ['une sphère', 'qui la coupe', 'Un cercle', ['Un disque', 'Une sphère plus petite', 'Un carré']],
        ['un pavé droit', 'parallèle à une arête', 'Un rectangle', ['Un triangle', 'Un cercle', 'Un pentagone']],
        ['un prisme droit à base triangulaire', 'parallèle à ses bases', 'Un triangle superposable à la base', ['Un rectangle', 'Un triangle plus petit que la base', 'Un disque']],
        ['une pyramide à base triangulaire', 'parallèle à sa base', 'Un triangle, réduction de la base', ['Un triangle superposable à la base', 'Un carré', 'Un rectangle']],
        ['une boule', 'qui la coupe', 'Un disque', ['Un cercle', 'Une boule plus petite', 'Un carré']],
        ['un prisme droit à base triangulaire', 'parallèle à une arête latérale', 'Un rectangle', ['Un triangle', 'Un disque', 'Un trapèze']]
      ];
      if (this.randInt(0, 1)) {
        const kind = this.randChoice(['pave', 'cylB', 'cylA']);
        if (kind === 'pave') {
          const [L, l, h] = this.shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10, 12]).slice(0, 3).sort((x, y) => y - x);
          const face = this.randChoice(['ABCD', 'ABFE', 'ADHE']); const d = { ABCD: [L, l], ABFE: [L, h], ADHE: [l, h] }[face];
          const others = [[L, l], [L, h], [l, h]].filter(p => p[0] !== d[0] || p[1] !== d[1]);
          return this._h3b_mk({
            title: "Nature et dimensions d'une section plane", type: 'mcq',
            statement: `${this._h3b_figPave(L, l, h, { dims: [`${L} cm`, `${l} cm`, `${h} cm`] })}Le pavé droit $ABCDEFGH$ a pour dimensions $AB = ${L}\\text{ cm}$, $AD = ${l}\\text{ cm}$ et $AE = ${h}\\text{ cm}$. On le coupe par un plan parallèle à la face $${face}$.\n**Quelle est la section obtenue ?**`,
            options: [`Un rectangle de ${d[0]} cm sur ${d[1]} cm`, ...others.map(p => `Un rectangle de ${p[0]} cm sur ${p[1]} cm`), `Un triangle rectangle de côtés ${d[0]} cm et ${d[1]} cm`],
            hint1: `La section d'un pavé droit par un plan parallèle à une face est un rectangle superposable à cette face.`,
            hint2: `Repère les deux arêtes qui forment la face $${face}$.`,
            solution: `La section est un rectangle superposable à la face $${face}$, donc de dimensions $${d[0]}\\text{ cm}$ et $${d[1]}\\text{ cm}$ : **un rectangle de ${d[0]} cm sur ${d[1]} cm**.`,
            _v: { k: 'G5.natNum', kind, L, l, h, face }
          });
        }
        const r = this.randInt(2, 9); let h = this.randInt(4, 15); if (h === 2 * r || h === r) h += 1;
        const axe = kind === 'cylA';
        const good = axe ? `Un rectangle de ${2 * r} cm sur ${h} cm` : `Un disque de rayon ${r} cm`;
        const bad = axe ? [`Un rectangle de ${r} cm sur ${h} cm`, `Un disque de rayon ${r} cm`, `Un triangle de base ${2 * r} cm et de hauteur ${h} cm`]
          : [`Un disque de rayon ${2 * r} cm`, `Un rectangle de ${2 * r} cm sur ${h} cm`, `Un cercle de rayon ${r} cm`];
        return this._h3b_mk({
          title: "Nature et dimensions d'une section plane", type: 'mcq',
          statement: `Un cylindre de révolution a pour rayon de base $${r}\\text{ cm}$ et pour hauteur $${h}\\text{ cm}$. On le coupe par un plan ${axe ? 'qui contient son axe' : 'parallèle à ses bases'}.\n**Quelle est la section obtenue ?**`,
          options: [good, ...bad],
          hint1: axe ? "Un plan qui contient l'axe coupe chaque base selon un diamètre." : 'Une section parallèle aux bases est superposable à une base.',
          hint2: 'Attention à ne pas confondre rayon et diamètre, ni disque (surface) et cercle (ligne).',
          solution: axe ? `Le plan contient l'axe : il coupe chaque base selon un diamètre de longueur $2 \\times ${r} = ${2 * r}\\text{ cm}$ et les côtés de la section sont des génératrices de longueur $${h}\\text{ cm}$. La section est **un rectangle de ${2 * r} cm sur ${h} cm**.`
            : `Le plan est parallèle aux bases : la section est un disque superposable à une base, donc **un disque de rayon ${r} cm** (la section est pleine : c'est un disque et non un cercle).`,
          _v: { k: 'G5.natNum', kind, r, h }
        });
      }
      const i = this.randInt(0, items.length - 1); const [sol, pl, good, bad] = items[i];
      return this._h3b_mk({
        title: "Nature d'une section plane", type: 'mcq',
        statement: `On coupe ${sol} par un plan ${pl}.\n**Quelle est la nature de la section obtenue ?**`,
        options: [good, ...bad],
        hint1: "Imagine le solide coupé « en tranche » dans la direction indiquée : quelle forme a la tranche ?",
        hint2: "Rappels : pavé (ou cube) coupé parallèlement à une face ou à une arête : rectangle ; cylindre : disque (perpendiculairement à l'axe) ou rectangle (parallèlement à l'axe) ; pyramide ou cône coupé parallèlement à la base : réduction de la base ; prisme droit coupé parallèlement aux bases : base superposable ; sphère : cercle ; boule : disque.",
        solution: `En coupant ${sol} par un plan ${pl}, on obtient : **${good.toLowerCase()}**.`,
        _v: { k: 'G5.natSection', i }
      });
    };
    const volSolide = () => {
      const kind = this.randChoice(['pave', 'prisme', 'cyl', 'pyr', 'cone']);
      let st, ans, sol, hint1, vp;
      if (kind === 'pave') {
        const a = this.randInt(2, 12), b = this.randInt(2, 10), c = this.randInt(2, 9); ans = a * b * c; vp = [a, b, c];
        st = `Un pavé droit a pour dimensions $${a}\\text{ cm}$, $${b}\\text{ cm}$ et $${c}\\text{ cm}$.\n**Calculer son volume, en $\\text{cm}^3$.**`;
        hint1 = "Le volume d'un pavé droit est le produit de ses trois dimensions.";
        sol = `$$\\mathcal{V} = ${a} \\times ${b} \\times ${c} = ${ans}$$\nLe volume est $${ans}\\text{ cm}^3$.`;
      } else if (kind === 'prisme') {
        const a = this.randInt(3, 10), b = this.randInt(2, 8) * 2, h = this.randInt(4, 15); ans = a * b / 2 * h; vp = [a, b, h];
        st = `Un prisme droit a pour base un triangle rectangle dont les côtés de l'angle droit mesurent $${a}\\text{ cm}$ et $${b}\\text{ cm}$ ; sa hauteur est $${h}\\text{ cm}$.\n**Calculer son volume, en $\\text{cm}^3$.**`;
        hint1 = "Calcule d'abord l'aire de la base (un triangle rectangle), puis multiplie par la hauteur du prisme.";
        sol = `Aire de la base : $\\frac{${a} \\times ${b}}{2} = ${a * b / 2}\\text{ cm}^2$.\n$$\\mathcal{V} = ${a * b / 2} \\times ${h} = ${ans}$$\nLe volume est $${ans}\\text{ cm}^3$.`;
      } else if (kind === 'cyl') {
        const r = this.randInt(2, 9), h = this.randInt(3, 15); ans = r * r * h; vp = [r, h, 0];
        st = `Un cylindre de révolution a un rayon de $${r}\\text{ cm}$ et une hauteur de $${h}\\text{ cm}$.\n**Son volume s'écrit $n\\pi\\text{ cm}^3$ : donner $n$.**`;
        hint1 = "La base est un disque : calcule son aire en gardant $\\pi$, puis multiplie par la hauteur.";
        sol = `$$\\mathcal{V} = \\pi \\times ${r}^2 \\times ${h} = ${ans}\\pi$$\nDonc $n = ${ans}$.`;
      } else if (kind === 'pyr') {
        const a = this.randInt(2, 10), b = this.randInt(2, 10), h = this.randInt(1, 6) * 3; ans = a * b * h / 3; vp = [a, b, h];
        st = `Une pyramide a pour base un rectangle de $${a}\\text{ cm}$ sur $${b}\\text{ cm}$ et pour hauteur $${h}\\text{ cm}$.\n**Calculer son volume, en $\\text{cm}^3$.**`;
        hint1 = "Calcule l'aire du rectangle de base, multiplie par la hauteur, et n'oublie pas le facteur propre aux pyramides.";
        sol = `$$\\mathcal{V} = \\frac{1}{3} \\times ${a} \\times ${b} \\times ${h} = ${ans}$$\nLe volume est $${ans}\\text{ cm}^3$.`;
      } else {
        const r = this.randInt(2, 9), h = this.randInt(1, 6) * 3; ans = r * r * h / 3; vp = [r, h, 0];
        st = `Un cône de révolution a un rayon de base de $${r}\\text{ cm}$ et une hauteur de $${h}\\text{ cm}$.\n**Son volume s'écrit $n\\pi\\text{ cm}^3$ : donner $n$.**`;
        hint1 = "Calcule l'aire du disque de base (en gardant $\\pi$), multiplie par la hauteur, puis applique le facteur propre aux cônes.";
        sol = `$$\\mathcal{V} = \\frac{1}{3} \\times \\pi \\times ${r}^2 \\times ${h} = ${ans}\\pi$$\nDonc $n = ${ans}$.`;
      }
      return this._h3b_mk({
        title: { pave: "Volume d'un pavé droit", prisme: "Volume d'un prisme droit", cyl: "Volume d'un cylindre", pyr: "Volume d'une pyramide", cone: "Volume d'un cône" }[kind],
        statement: st, answer: String(ans), hint1, hint2: H2V, solution: sol,
        _v: { k: 'G5.vol', kind, a: vp[0], b: vp[1], c: vp[2] }
      });
    };
    const repere = () => {
      const L = this.randInt(2, 8), l = this.randInt(2, 6), h = this.randInt(2, 6);
      const c = { B: [L, 0, 0], C: [L, l, 0], D: [0, l, 0], E: [0, 0, h], F: [L, 0, h], G: [L, l, h], H: [0, l, h] };
      const n = this.randChoice(Object.keys(c)); const v = c[n];
      return this._h3b_mk({
        title: "Se repérer dans un pavé droit",
        statement: `${this._h3b_figPave(L, l, h, { dims: [`${L}`, `${l}`, `${h}`], axes: true })}Le pavé droit $ABCDEFGH$ a pour dimensions $AB = ${L}$, $AD = ${l}$ et $AE = ${h}$ (en unités). On se place dans le repère d'origine $A$, l'axe des abscisses suivant $[AB]$, celui des ordonnées suivant $[AD]$ et celui des altitudes suivant $[AE]$.\n**Quelles sont les coordonnées du sommet $${n}$ ?** (réponse sous la forme $(x ; y ; z)$)`,
        answer: `(${v[0]};${v[1]};${v[2]})`,
        hint1: `Pour aller de $A$ à $${n}$ en suivant les arêtes, de combien avance-t-on dans la direction de $[AB]$, puis de $[AD]$, puis de $[AE]$ ?`,
        hint2: H2R,
        solution: `Depuis $A$ : on avance de $${v[0]}$ selon $[AB]$, de $${v[1]}$ selon $[AD]$ et de $${v[2]}$ selon $[AE]$.\nDonc $${n}(${v[0]} ; ${v[1]} ; ${v[2]})$.`,
        _v: { k: 'G5.repere', n, L, l, h }
      });
    };
    const fas = () => {
      const n = this.randChoice([3, 4, 5, 6, 8]); const kind = this.randChoice(['prisme', 'pyr']); const what = this.randChoice(['faces', 'arêtes', 'sommets']);
      const nomBase = { 3: 'triangulaire', 4: 'quadrilatère', 5: 'pentagonale', 6: 'hexagonale', 8: 'octogonale' }[n];
      const nb = kind === 'prisme' ? { faces: n + 2, 'arêtes': 3 * n, sommets: 2 * n }[what] : { faces: n + 1, 'arêtes': 2 * n, sommets: n + 1 }[what];
      const sol = kind === 'prisme'
        ? { faces: `deux bases et ${n} faces latérales (rectangles) : $2 + ${n} = ${nb}$ faces`, 'arêtes': `${n} arêtes par base et ${n} arêtes latérales : $${n} + ${n} + ${n} = ${nb}$ arêtes`, sommets: `${n} sommets par base : $2 \\times ${n} = ${nb}$ sommets` }[what]
        : { faces: `une base et ${n} faces latérales (triangles) : $1 + ${n} = ${nb}$ faces`, 'arêtes': `${n} arêtes pour la base et ${n} arêtes reliant la base au sommet : $${n} + ${n} = ${nb}$ arêtes`, sommets: `${n} sommets de la base et le sommet principal : $${n} + 1 = ${nb}$ sommets` }[what];
      return this._h3b_mk({
        title: 'Patrons et solides : compter faces, arêtes, sommets',
        statement: `On considère ${kind === 'prisme' ? 'un prisme droit' : 'une pyramide'} à base ${nomBase === 'quadrilatère' ? 'quadrilatère' : nomBase} (la base a ${n} côtés).\n**Combien ce solide a-t-il ${what === 'arêtes' ? "d'arêtes" : 'de ' + what} ?**`,
        answer: String(nb),
        hint1: kind === 'prisme' ? "Dessine (ou imagine) le patron : deux bases superposables reliées par des rectangles." : "Imagine le patron : une base et des triangles qui se rejoignent au sommet.",
        hint2: "Rappel : un prisme droit a deux bases parallèles et superposables et des faces latérales rectangulaires ; une pyramide a une seule base et des faces latérales triangulaires qui ont un sommet commun.",
        solution: `Ce solide a ${sol}.`,
        _v: { k: 'G5.fas', n, kind, what }
      });
    };
    const secPave = () => {
      const L = this.randInt(3, 12), l = this.randInt(2, 9), h = this.randInt(2, 8);
      const face = this.randChoice(['ABFE', 'BCGF', 'ABCD']);
      const dims = { ABFE: [L, h, 'parallèle à la face $ABFE$'], BCGF: [l, h, 'parallèle à la face $BCGF$'], ABCD: [L, l, 'parallèle à la base $ABCD$'] }[face];
      const A = dims[0] * dims[1];
      return this._h3b_mk({
        title: "Aire de la section d'un pavé droit",
        statement: `${this._h3b_figPave(L, l, h, { dims: [`${L} cm`, `${l} cm`, `${h} cm`] })}Le pavé droit $ABCDEFGH$ a pour dimensions $AB = ${L}\\text{ cm}$, $BC = ${l}\\text{ cm}$ et $AE = ${h}\\text{ cm}$. On le coupe par un plan ${dims[2]}.\n**Quelle est l'aire de la section, en $\\text{cm}^2$ ?**`,
        answer: String(A),
        hint1: "Une section parallèle à une face a exactement la même forme et les mêmes dimensions que cette face.",
        hint2: "Rappel : la section d'un pavé droit par un plan parallèle à une face est un rectangle superposable à cette face.",
        solution: `La section est un rectangle de mêmes dimensions que la face $${face}$ : $${dims[0]}\\text{ cm}$ sur $${dims[1]}\\text{ cm}$.\nAire : $${dims[0]} \\times ${dims[1]} = ${A}$, soit $${A}\\text{ cm}^2$.`,
        _v: { k: 'G5.secPave', face, L, l, h }
      });
    };
    const secCyl = () => {
      const r = this.randInt(2, 9), h = this.randInt(4, 15); const axe = Math.random() < 0.5;
      return this._h3b_mk({
        title: axe ? "Section d'un cylindre par un plan contenant l'axe" : "Section d'un cylindre perpendiculaire à l'axe",
        statement: axe
          ? `Un cylindre de révolution a un rayon de $${r}\\text{ cm}$ et une hauteur de $${h}\\text{ cm}$. On le coupe par un plan qui contient son axe.\n**Quelle est l'aire de la section, en $\\text{cm}^2$ ?**`
          : `Un cylindre de révolution a un rayon de $${r}\\text{ cm}$ et une hauteur de $${h}\\text{ cm}$. On le coupe par un plan perpendiculaire à son axe.\n**L'aire de la section s'écrit $n\\pi\\text{ cm}^2$ : donner $n$.**`,
        answer: String(axe ? 2 * r * h : r * r),
        hint1: axe ? "La section est un rectangle : sa largeur traverse tout le cylindre en passant par l'axe, sa longueur est la hauteur." : "La section est un disque : quel est son rayon ?",
        hint2: "Rappel : un plan parallèle à l'axe coupe un cylindre selon un rectangle ; un plan perpendiculaire à l'axe le coupe selon un disque de même rayon que les bases.",
        solution: axe ? `La section est un rectangle de largeur le diamètre $2 \\times ${r} = ${2 * r}\\text{ cm}$ et de longueur la hauteur $${h}\\text{ cm}$.\nAire : $${2 * r} \\times ${h} = ${2 * r * h}\\text{ cm}^2$.` : `La section est un disque de rayon $${r}\\text{ cm}$ : aire $= \\pi \\times ${r}^2 = ${r * r}\\pi\\text{ cm}^2$.\nDonc $n = ${r * r}$.`,
        _v: { k: 'G5.secCyl', r, h, axe }
      });
    };
    const quelSommet = () => {
      const L = this.randInt(2, 8), l = this.randInt(2, 6, [L]), h = this.randInt(2, 7, [L, l]);
      const c = { B: [L, 0, 0], C: [L, l, 0], D: [0, l, 0], E: [0, 0, h], F: [L, 0, h], G: [L, l, h], H: [0, l, h] };
      const n = this.randChoice(Object.keys(c)); const v = c[n];
      const others = this.shuffle(Object.keys(c).filter(x => x !== n)).slice(0, 3);
      return this._h3b_mk({
        title: 'Retrouver un sommet à partir de ses coordonnées', type: 'mcq',
        statement: `${this._h3b_figPave(L, l, h, { dims: [`${L}`, `${l}`, `${h}`], axes: true })}Dans le repère d'origine $A$ du pavé droit $ABCDEFGH$ (abscisses suivant $[AB]$, ordonnées suivant $[AD]$, altitudes suivant $[AE]$), on a $AB = ${L}$, $AD = ${l}$ et $AE = ${h}$.\n**Quel sommet a pour coordonnées $(${v[0]} ; ${v[1]} ; ${v[2]})$ ?**`,
        options: [`$${n}$`, ...others.map(x => `$${x}$`)],
        hint1: "Pars de $A$ : avance de la première coordonnée suivant $[AB]$, puis de la deuxième suivant $[AD]$, puis monte de la troisième suivant $[AE]$.",
        hint2: H2R,
        solution: `En partant de $A$ : $${v[0]}$ suivant $[AB]$, $${v[1]}$ suivant $[AD]$, $${v[2]}$ suivant $[AE]$ : on arrive au sommet $${n}$.`,
        _v: { k: 'G5.quelSommet', L, l, h, x: v[0], y: v[1], z: v[2] }
      });
    };
    const patronCyl = () => {
      const r = this.randChoice([2, 2.5, 3, 4, 5, 6, 7]); const h = this.randInt(5, 15);
      const Lr = 2 * Math.PI * r; if (this._h3b_edge(Lr, 1)) return patronCyl();
      return this._h3b_mk({
        title: "Patron d'un cylindre",
        statement: `On construit le patron d'un cylindre de révolution de rayon $${f(r)}\\text{ cm}$ et de hauteur $${h}\\text{ cm}$. La surface latérale se déroule en un rectangle dont une dimension est la hauteur.\n**Quelle est la longueur de l'autre côté de ce rectangle, en cm, arrondie au dixième ?**`,
        answer: this._h3b_num(Lr, 1),
        hint1: "En s'enroulant, ce côté du rectangle fait exactement le tour d'une base du cylindre.",
        hint2: "Rappel : le périmètre d'un cercle de rayon $r$ est $2\\pi r$.",
        solution: `Le côté cherché s'enroule autour du disque de base : sa longueur est le périmètre de la base.\n$$2 \\times \\pi \\times ${f(r)} = ${f(2 * r)}\\pi \\approx ${f(+Lr.toFixed(1))}$$\nLe rectangle mesure environ $${f(+Lr.toFixed(1))}\\text{ cm}$ sur $${h}\\text{ cm}$.`,
        _v: { k: 'G5.patronCyl', r }
      });
    };
    const maison = () => {
      const c = this.randInt(2, 8) * (Math.random() < 0.3 ? 1 : 1), h = this.randInt(1, 4) * 3;
      const V = c ** 3 + c * c * h / 3;
      return this._h3b_mk({
        title: 'Volume d\'un solide composé (cube et pyramide)',
        statement: `Une cabane est modélisée par un cube d'arête $${c}\\text{ m}$ surmonté d'une pyramide dont la base est la face supérieure du cube et dont la hauteur est $${h}\\text{ m}$.\n**Calculer le volume de la cabane, en $\\text{m}^3$.**`,
        answer: String(V),
        hint1: "Calcule séparément le volume du cube et celui de la pyramide (même base carrée), puis additionne.",
        hint2: H2V,
        solution: `Étape 1 : cube : $${c}^3 = ${c ** 3}\\text{ m}^3$.\nÉtape 2 : pyramide : $\\frac{1}{3} \\times ${c}^2 \\times ${h} = ${c * c * h / 3}\\text{ m}^3$.\nÉtape 3 : total : $${c ** 3} + ${c * c * h / 3} = ${V}$.\nLe volume de la cabane est $${V}\\text{ m}^3$.`,
        _v: { k: 'G5.maison', c, h }
      });
    };
    const secRed = (kind) => () => {
      const H = this.randChoice([8, 10, 12, 15, 20]); const kk = this.randChoice([0.25, 0.4, 0.5, 0.6, 0.75, 0.8]);
      const hp = +(H * kk).toFixed(4); const base = this.randChoice([4, 5, 6, 8, 10]);
      const r = base * kk;
      const isCone = kind === 'cone';
      return this._h3b_mk({
        title: isCone ? "Section d'un cône parallèle à la base" : "Section d'une pyramide parallèle à la base",
        statement: `${this._h3b_figCone(isCone ? 'cone' : 'pyr', kk, { R: `${base} cm`, r: '? cm' })}${isCone ? `Un cône de révolution de sommet $S$ a une hauteur $SO = ${H}\\text{ cm}$ et un rayon de base $${base}\\text{ cm}$. On le coupe par un plan parallèle à la base, à $${f(hp)}\\text{ cm}$ du sommet $S$ : la section est un disque de centre $O'$.\n**Quel est le rayon de ce disque, en cm ?**` : `Une pyramide $SABCD$ à base carrée de côté $${base}\\text{ cm}$ a une hauteur de $${H}\\text{ cm}$. On la coupe par un plan parallèle à la base, à $${f(hp)}\\text{ cm}$ du sommet $S$.\n**Quelle est la longueur du côté de la section (un carré), en cm ?**`}`,
        answer: this._h3b_num(r, 4),
        hint1: "Le petit solide au-dessus de la section est une réduction du grand : calcule le rapport de réduction à partir des hauteurs.",
        hint2: H2S,
        solution: `Étape 1 : rapport de réduction $k = \\frac{${f(hp)}}{${H}} = ${f(kk)}$.\nÉtape 2 : la section est une réduction de la base de rapport $k$ : $${base} \\times ${f(kk)} = ${f(r)}$.\nConclusion : ${isCone ? 'le rayon du disque' : 'le côté du carré'} mesure $${f(r)}\\text{ cm}$.`,
        _v: { k: 'G5.secRed', H, hp, base }
      });
    };
    const secDiag = () => {
      const tr = this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]);
      const L = tr[0], l = tr[1], d = tr[2], h = this.randInt(3, 12); const A = d * h;
      return this._h3b_mk({
        title: "Section d'un pavé par un plan contenant deux arêtes opposées",
        statement: `${this._h3b_figPave(L, l, h, { dims: [`${L} cm`, `${l} cm`, `${h} cm`], poly: ['A', 'C', 'G', 'E'] })}Le pavé droit $ABCDEFGH$ a pour dimensions $AB = ${L}\\text{ cm}$, $BC = ${l}\\text{ cm}$ et $AE = ${h}\\text{ cm}$. On le coupe par le plan qui contient les arêtes $[AE]$ et $[CG]$ : la section est le rectangle $ACGE$.\n**Calculer l'aire de cette section, en $\\text{cm}^2$.**`,
        answer: String(A),
        hint1: "Une dimension du rectangle $ACGE$ est connue ($AE$) ; l'autre, $AC$, est la diagonale de la base : utilise le triangle $ABC$ rectangle en $B$.",
        hint2: "Rappels : un plan parallèle à une arête coupe le pavé selon un rectangle ; théorème de Pythagore pour la diagonale de la face $ABCD$.",
        solution: `Étape 1 : $ABC$ est rectangle en $B$ ; d'après le théorème de Pythagore, $AC^2 = ${L}^2 + ${l}^2 = ${L * L} + ${l * l} = ${d * d}$, donc $AC = ${d}\\text{ cm}$.\nÉtape 2 : aire de $ACGE$ : $AC \\times AE = ${d} \\times ${h} = ${A}$.\nL'aire de la section est $${A}\\text{ cm}^2$.`,
        _v: { k: 'G5.secDiag', L, l, h }
      });
    };
    const coneCl = () => {
      const r = this.randChoice([2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6]); const h = this.randInt(5, 12);
      const u = this.randChoice(['cL', 'mL']); const dia = this.randInt(0, 1) === 1;
      const ctx = this.randChoice([
        ['Un verre à pied a un récipient', "d'ouverture", 'profondeur', 'Le verre'],
        ['Un cornet de glace', "d'ouverture", 'hauteur', 'Le cornet'],
        ['Un entonnoir, dont on a bouché le bec, a une partie supérieure', "d'ouverture", 'profondeur', "L'entonnoir"],
        ['Une flûte à champagne a un récipient', "d'ouverture", 'profondeur', 'La flûte']
      ]);
      const V = Math.PI * r * r * h / 3; const c = u === 'cL' ? V / 10 : V; const d = u === 'cL' ? 1 : 0;
      if (this._h3b_edge(c, d)) return coneCl();
      const dimTxt = dia ? `diamètre ${ctx[1]} $${f(2 * r)}\\text{ cm}$` : `rayon ${ctx[1]} $${f(r)}\\text{ cm}$`;
      return this._h3b_mk({
        title: 'Contenance d\'un récipient conique',
        statement: `${ctx[0]} en forme de cône de révolution : ${dimTxt} et ${ctx[2]} $${h}\\text{ cm}$.\n**Quelle est sa contenance, en ${u === 'cL' ? 'centilitres, arrondie au dixième' : "millilitres, arrondie à l'unité"} ?** (rappel : ${u === 'cL' ? '$1\\text{ cL} = 10\\text{ cm}^3$' : '$1\\text{ mL} = 1\\text{ cm}^3$'})`,
        answer: this._h3b_num(c, d),
        hint1: `Calcule le volume du cône en $\\text{cm}^3$${dia ? ' (attention : on donne le diamètre, il faut le rayon)' : ''}, puis convertis${u === 'cL' ? ' : il y a 10 $\\text{cm}^3$ dans un centilitre' : ''}.`,
        hint2: H2V,
        solution: `${dia ? `Étape 0 : le rayon vaut $${f(2 * r)} \\div 2 = ${f(r)}\\text{ cm}$.\n` : ''}Étape 1 : $\\mathcal{V} = \\frac{1}{3} \\times \\pi \\times ${f(r)}^2 \\times ${h} \\approx ${f(+V.toFixed(2))}\\text{ cm}^3$.\n${u === 'cL' ? `Étape 2 : $${f(+V.toFixed(2))} \\div 10 \\approx ${f(+c.toFixed(1))}$.` : `Étape 2 : $1\\text{ cm}^3 = 1\\text{ mL}$, donc on arrondit à l'unité : $${Math.round(V)}$.`}\n${ctx[3]} contient environ $${f(+c.toFixed(d))}\\text{ ${u}}$.`,
        _v: { k: 'G5.coneCl', r, h, u }
      });
    };
    const verre = () => {
      if (this.randInt(0, 1)) {
        const H = this.randChoice([8, 9, 10, 12, 15]); const hp = this.randInt(Math.ceil(0.3 * H), Math.floor(0.9 * H));
        const V = this.randChoice([12, 15, 18, 20, 24, 25, 30]); const kk = hp / H; const w = V * kk ** 3;
        if (this._h3b_edge(w, 1)) return verre();
        return this._h3b_mk({
          title: 'Problème type brevet : verre conique rempli en partie',
          statement: `${this._h3b_figCone('cone', kk, {})}Un verre a la forme d'un cône de révolution, pointe en bas, de hauteur $${H}\\text{ cm}$ ; plein, il contient $${V}\\text{ cL}$. On y verse de l'eau jusqu'à une hauteur de $${hp}\\text{ cm}$ (mesurée depuis la pointe).\n**Quel volume d'eau contient-il, en centilitres, arrondi au dixième ?**`,
          answer: this._h3b_num(w, 1),
          hint1: "Le cône d'eau est une réduction du cône du verre : quel est le rapport de réduction ? Quel est l'effet d'une réduction sur un volume ?",
          hint2: H2S,
          solution: `Étape 1 : le cône d'eau est une réduction du verre de rapport $k = \\frac{${hp}}{${H}}$ (rapport des hauteurs).\nÉtape 2 : les volumes sont multipliés par $k^3$ : $${V} \\times \\left(\\frac{${hp}}{${H}}\\right)^3 \\approx ${f(+w.toFixed(1))}$.\nLe verre contient environ $${f(+w.toFixed(1))}\\text{ cL}$ d'eau (et non $${V} \\times \\frac{${hp}}{${H}}$ : le volume n'est pas proportionnel à la hauteur).`,
          _v: { k: 'G5.verre', kk, V }
        });
      }
      const pc = this.randInt(6, 19) * 5; const kk = pc / 100; const p = kk ** 3 * 100;
      if (this._h3b_edge(p, 1)) return verre();
      return this._h3b_mk({
        title: 'Problème type brevet : verre conique rempli en partie',
        statement: `${this._h3b_figCone('cone', kk, {})}Un verre a la forme d'un cône de révolution, pointe en bas. On le remplit d'eau jusqu'à ${pc} % de sa hauteur.\n**Quel pourcentage du volume du verre l'eau occupe-t-elle ? Arrondir au dixième.**`,
        answer: this._h3b_num(p, 1),
        hint1: "Le cône d'eau est une réduction du cône du verre : quel est le rapport de réduction ? Quel est l'effet d'une réduction sur un volume ?",
        hint2: H2S,
        solution: `Étape 1 : le cône d'eau est une réduction du verre de rapport $k = ${f(kk)}$ (rapport des hauteurs).\nÉtape 2 : les volumes sont multipliés par $k^3 = ${f(kk)}^3 = ${f(kk ** 3)}$.\nÉtape 3 : $${f(kk ** 3)} = ${f(+p.toFixed(1))}\\,\\%$ environ.\nL'eau occupe environ ${this.formatDecimal(+p.toFixed(1), { text: true })} % du volume du verre (et non ${pc} % !).`,
        _v: { k: 'G5.verre', kk }
      });
    };
    const aquarium = () => {
      const L = this.randChoice([40, 50, 60, 80]), l = this.randChoice([25, 30, 40]); const r = this.randChoice([3, 4, 5, 6, 7.5]);
      const Vb = 4 / 3 * Math.PI * r ** 3; const dh = Vb / (L * l);
      if (this._h3b_edge(dh, 2)) return aquarium();
      return this._h3b_mk({
        title: "Problème type brevet : montée de l'eau dans un aquarium",
        statement: `Un aquarium a la forme d'un pavé droit dont le fond mesure $${L}\\text{ cm}$ sur $${l}\\text{ cm}$ ; il est partiellement rempli d'eau. On y plonge entièrement une boule pleine de rayon $${f(r)}\\text{ cm}$ (l'eau ne déborde pas).\n**De combien de centimètres le niveau de l'eau monte-t-il ? Arrondir au centième.**`,
        answer: this._h3b_num(dh, 2),
        hint1: "Le volume d'eau « déplacé » est égal au volume de la boule ; ce volume forme une couche de hauteur inconnue au-dessus de l'ancien niveau, sur toute la surface du fond.",
        hint2: "Rappels : volume d'une boule $\\frac{4}{3}\\pi r^3$ ; volume d'un pavé droit = aire de la base × hauteur.",
        solution: `Étape 1 : volume de la boule : $\\frac{4}{3} \\times \\pi \\times ${f(r)}^3 \\approx ${f(+Vb.toFixed(2))}\\text{ cm}^3$.\nÉtape 2 : ce volume est une couche d'eau de base $${L} \\times ${l} = ${L * l}\\text{ cm}^2$ et de hauteur $h$ : $${L * l} \\times h \\approx ${f(+Vb.toFixed(2))}$.\nÉtape 3 : $h \\approx \\frac{${f(+Vb.toFixed(2))}}{${L * l}} \\approx ${f(+dh.toFixed(2))}$.\nLe niveau monte d'environ $${f(+dh.toFixed(2))}\\text{ cm}$.`,
        _v: { k: 'G5.aquarium', L, l, r }
      });
    };
    const petitePyr = () => {
      const c = this.randChoice([6, 8, 9, 10, 12]); const H = this.randChoice([9, 12, 15, 18]); const kk = this.randChoice([1 / 3, 0.5, 2 / 3]);
      const hp = H * kk; const V = c * c * H / 3; const v = V * kk ** 3;
      return this._h3b_mk({
        title: 'Problème type brevet : volume de la petite pyramide',
        statement: `${this._h3b_figCone('pyr', kk, { R: `${c} cm` })}Une pyramide $SABCD$ a pour base un carré de côté $${c}\\text{ cm}$ et pour hauteur $${H}\\text{ cm}$. On la coupe par un plan parallèle à la base, à $${f(hp)}\\text{ cm}$ du sommet $S$.\n**Calculer le volume de la petite pyramide obtenue au sommet, en $\\text{cm}^3$ (valeur exacte ou arrondie au dixième).**`,
        answer: this._h3b_num(v, 1),
        hint1: "Calcule le volume de la grande pyramide, puis le rapport de réduction $k$ (rapport des hauteurs) ; les volumes sont multipliés par un nombre lié à $k$.",
        hint2: H2S,
        solution: `Étape 1 : $\\mathcal{V} = \\frac{1}{3} \\times ${c}^2 \\times ${H} = ${f(V)}\\text{ cm}^3$.\nÉtape 2 : $k = \\frac{${f(hp)}}{${H}} = ${kk === 0.5 ? '0{,}5' : kk < 0.5 ? '\\frac{1}{3}' : '\\frac{2}{3}'}$.\nÉtape 3 : $\\mathcal{V}' = k^3 \\times \\mathcal{V} = ${kk === 0.5 ? '0{,}125' : kk < 0.5 ? '\\frac{1}{27}' : '\\frac{8}{27}'} \\times ${f(V)} ${Math.abs(v - +v.toFixed(1)) < 1e-9 ? '=' : '\\approx'} ${f(+v.toFixed(1))}$.\nLa petite pyramide a un volume ${Math.abs(v - +v.toFixed(1)) < 1e-9 ? 'de' : "d'environ"} $${f(+v.toFixed(1))}\\text{ cm}^3$.`,
        _v: { k: 'G5.petitePyr', c, H, kk }
      });
    };
    const vide = () => {
      if (this.randInt(0, 1)) {
        const L = this.randInt(4, 15), l = this.randInt(3, 12), h = this.randInt(3, 12); const unit = this.randChoice(['cm', 'dm']);
        if (L === l || (L * l * h) % 3) return vide();
        const Vc = L * l * h, Vp = Vc / 3, Vv = Vc - Vp;
        return this._h3b_mk({
          title: 'Problème type brevet : pyramide dans un pavé',
          statement: `${this._h3b_figPave(L, l, h, { dims: [`${L} ${unit}`, `${l} ${unit}`, `${h} ${unit}`] })}Une pyramide est posée à l'intérieur d'une boîte en forme de pavé droit de dimensions $${L}\\text{ ${unit}}$, $${l}\\text{ ${unit}}$ et $${h}\\text{ ${unit}}$ (hauteur) : sa base est le fond de la boîte et son sommet est un point du couvercle.\n**Quel volume reste libre dans la boîte autour de la pyramide, en $\\text{${unit}}^3$ ?**`,
          answer: String(Vv),
          hint1: "La pyramide a la même base que la boîte et une hauteur égale à celle de la boîte (le sommet est sur le couvercle) : compare les deux volumes, puis fais la différence.",
          hint2: H2V,
          solution: `Étape 1 : volume de la boîte : $${L} \\times ${l} \\times ${h} = ${Vc}$.\nÉtape 2 : volume de la pyramide : $\\frac{1}{3} \\times (${L} \\times ${l}) \\times ${h} = ${Vp}$ (sa hauteur est la distance du sommet au fond, soit $${h}\\text{ ${unit}}$, où que soit le sommet sur le couvercle).\nÉtape 3 : volume libre : $${Vc} - ${Vp} = ${Vv}$.\nIl reste $${Vv}\\text{ ${unit}}^3$ de libre (les deux tiers de la boîte).`,
          _v: { k: 'G5.vide', L, l, h }
        });
      }
      const c = 3 * this.randInt(1, 10); const unit = c >= 21 ? 'cm' : this.randChoice(['cm', 'dm']);
      const Vc = c ** 3, Vp = c ** 3 / 3, Vv = Vc - Vp;
      return this._h3b_mk({
        title: 'Problème type brevet : pyramide dans un cube',
        statement: `Une pyramide est posée à l'intérieur d'une boîte cubique d'arête $${c}\\text{ ${unit}}$ : sa base est le fond de la boîte et son sommet est le centre du couvercle.\n**Quel volume reste libre dans la boîte autour de la pyramide, en $\\text{${unit}}^3$ ?**`,
        answer: String(Vv),
        hint1: "La pyramide a la même base que le cube et une hauteur égale à l'arête : compare son volume à celui du cube, puis fais la différence.",
        hint2: H2V,
        solution: `Étape 1 : volume du cube : $${c}^3 = ${Vc}$.\nÉtape 2 : volume de la pyramide : $\\frac{1}{3} \\times ${c}^2 \\times ${c} = ${Vp}$.\nÉtape 3 : volume libre : $${Vc} - ${Vp} = ${Vv}$.\nIl reste $${Vv}\\text{ ${unit}}^3$ de libre (les deux tiers de la boîte).`,
        _v: { k: 'G5.vide', c }
      });
    };
    const vueNature = () => {
      const solides = {
        cyl: 'un cylindre de révolution posé sur une de ses bases',
        cone: 'un cône de révolution posé sur sa base',
        pyr: 'une pyramide régulière à base carrée posée sur sa base',
        cube: 'un cube posé sur une de ses faces',
        pave: 'un pavé droit, posé sur une de ses faces, dont les trois dimensions sont différentes',
        prisme: 'un prisme droit à base triangulaire posé sur une de ses bases triangulaires',
        boule: 'une boule'
      };
      const items = [
        ['cyl', 'face', 'Un rectangle', ['Un disque', 'Un triangle isocèle', 'Un trapèze'], 'on voit la hauteur du cylindre et le diamètre de sa base'],
        ['cyl', 'dessus', 'Un disque', ['Un rectangle', 'Un triangle isocèle', 'Un carré'], 'on voit la base du cylindre'],
        ['cone', 'face', 'Un triangle isocèle', ['Un disque', 'Un rectangle', 'Un trapèze'], 'on voit la hauteur du cône, le diamètre de sa base et deux génératrices de même longueur'],
        ['cone', 'dessus', 'Un disque', ['Un triangle isocèle', 'Un rectangle', 'Un carré'], 'on voit la base du cône, et son centre marque le sommet'],
        ['pyr', 'face', 'Un triangle isocèle', ['Un carré', 'Un disque', 'Un rectangle'], 'on voit un côté de la base et la hauteur de la pyramide, le sommet étant au-dessus du milieu de ce côté'],
        ['pyr', 'dessus', 'Un carré et ses deux diagonales', ['Un triangle isocèle', 'Un disque', 'Un carré sans aucun segment intérieur'], 'on voit la base carrée, et les arêtes qui montent au sommet se projettent sur ses diagonales'],
        ['cube', 'face', 'Un carré', ['Un triangle isocèle', 'Un disque', 'Un trapèze'], 'on voit une face du cube'],
        ['cube', 'dessus', 'Un carré', ['Un triangle isocèle', 'Un disque', 'Un trapèze'], 'on voit la face supérieure du cube'],
        ['pave', 'face', 'Un rectangle', ['Un triangle isocèle', 'Un disque', 'Un trapèze'], 'on voit une face du pavé'],
        ['pave', 'dessus', 'Un rectangle', ['Un triangle isocèle', 'Un disque', 'Un trapèze'], 'on voit la face supérieure du pavé'],
        ['prisme', 'face', 'Un rectangle', ['Un triangle', 'Un disque', 'Un trapèze'], 'on voit une face latérale du prisme, qui est un rectangle'],
        ['prisme', 'dessus', 'Un triangle', ['Un rectangle', 'Un disque', 'Un carré'], 'on voit la base triangulaire du prisme'],
        ['boule', 'face', 'Un disque', ['Un rectangle', 'Un triangle isocèle', 'Un carré'], 'une boule a le même contour dans toutes les directions']
      ];
      const it = this.randChoice(items); const [s, vu, good, wrong, expl] = it;
      const vuTxt = vu === 'dessus' ? 'de dessus ' : s === 'boule' ? '' : 'de face ';
      const precis = vu === 'dessus' ? '' : s === 'pyr' ? " (on se place en face d'un côté de sa base)" : s === 'prisme' ? " (on se place en face d'une de ses faces rectangulaires)" : s === 'boule' ? ', dans une direction quelconque' : '';
      return this._h3b_mk({
        title: "Vue d'un solide", type: 'mcq',
        statement: `On regarde ${vuTxt}${solides[s]}${precis}.\n**Quelle figure voit-on ?**`,
        options: [good, ...wrong],
        hint1: 'Imagine que tu dessines le contour du solide sur une vitre placée bien en face de lui.',
        hint2: s === 'boule' ? 'Rappel : le contour d\'une boule ne dépend pas de la direction du regard.' : vu === 'dessus' ? 'Rappel : de dessus, on voit la base du solide posé sur la table ou sa face supérieure, et éventuellement les arêtes qui montent vers un sommet.' : 'Rappel : de face, on voit la largeur de la base et la hauteur du solide.',
        solution: `Dans cette position, ${expl}. La figure vue est : **${good.charAt(0).toLowerCase() + good.slice(1)}**.`,
        _v: { k: 'G5.vueNat', s, vu }
      });
    };
    const vueAire = (hard) => () => {
      if (hard) {
        const r = this.randChoice([2, 3, 4, 5, 6, 1.5, 2.5]); const H = this.randInt(4, 12); const h = this.randChoice([2, 3, 4, 6, 1.5, 2.5, 3.5]);
        const A = 2 * r * H + r * h;
        return this._h3b_mk({
          title: "Vue de face d'un solide composé",
          statement: `Un silo, posé sur le sol, est formé d'un cylindre de rayon $${f(r)}\\text{ m}$ et de hauteur $${H}\\text{ m}$, surmonté d'un cône de même base et de hauteur $${f(h)}\\text{ m}$.\n**Quelle est l'aire de sa vue de face, en $\\text{m}^2$ ?**`,
          answer: this._h3b_num(A, 4),
          hint1: 'La vue de face est formée d\'un rectangle (le cylindre) surmonté d\'un triangle isocèle (le cône) : additionne leurs aires.',
          hint2: `Le rectangle a pour dimensions $${f(2 * r)}\\text{ m}$ (le diamètre) et $${H}\\text{ m}$ ; le triangle a pour base $${f(2 * r)}\\text{ m}$ et pour hauteur $${f(h)}\\text{ m}$.`,
          solution: `La vue de face est un rectangle de largeur $2 \\times ${f(r)} = ${f(2 * r)}\\text{ m}$ et de hauteur $${H}\\text{ m}$, surmonté d'un triangle isocèle de base $${f(2 * r)}\\text{ m}$ et de hauteur $${f(h)}\\text{ m}$.\n$$\\mathcal{A} = ${f(2 * r)} \\times ${H} + \\frac{${f(2 * r)} \\times ${f(h)}}{2} = ${f(2 * r * H)} + ${f(r * h)} = ${f(A)}$$\nL'aire de la vue de face est $${f(A)}\\text{ m}^2$.`,
          _v: { k: 'G5.vueAire', kind: 'comp', r, H, h }
        });
      }
      const kind = this.randChoice(['cyl', 'cone', 'pyr']);
      if (kind === 'pyr') {
        const c = this.randInt(3, 12); const h = this.randChoice([4, 5, 6, 7, 8, 9, 10, 12]); const A = c * h / 2;
        return this._h3b_mk({
          title: "Aire de la vue de face d'une pyramide",
          statement: `Une pyramide régulière à base carrée de côté $${c}\\text{ cm}$ et de hauteur $${h}\\text{ cm}$ est posée sur sa base. On la regarde de face, en se plaçant en face d'un côté de sa base.\n**Quelle est l'aire de cette vue de face, en $\\text{cm}^2$ ?**`,
          answer: this._h3b_num(A, 2),
          hint1: 'La vue de face est un triangle isocèle : sa base est un côté du carré, sa hauteur est celle de la pyramide.',
          hint2: 'Rappel : l\'aire d\'un triangle s\'obtient en multipliant une base par la hauteur associée, puis en divisant par $2$.',
          solution: `La vue de face est un triangle isocèle de base $${c}\\text{ cm}$ et de hauteur $${h}\\text{ cm}$.\n$$\\mathcal{A} = \\frac{${c} \\times ${h}}{2} = ${f(A)}$$\nL'aire de la vue de face est $${f(A)}\\text{ cm}^2$.`,
          _v: { k: 'G5.vueAire', kind, c, h }
        });
      }
      const r = this.randChoice([2, 3, 4, 5, 6, 7, 8, 2.5, 3.5, 4.5]); const h = this.randInt(4, 15);
      const A = kind === 'cyl' ? 2 * r * h : r * h;
      return this._h3b_mk({
        title: kind === 'cyl' ? "Aire de la vue de face d'un cylindre" : "Aire de la vue de face d'un cône",
        statement: `${kind === 'cyl' ? 'Un cylindre de révolution' : 'Un cône de révolution'} de rayon de base $${f(r)}\\text{ cm}$ et de hauteur $${h}\\text{ cm}$ est posé sur sa base.\n**Quelle est l'aire de sa vue de face, en $\\text{cm}^2$ ?**`,
        answer: this._h3b_num(A, 2),
        hint1: kind === 'cyl' ? 'La vue de face d\'un cylindre posé sur sa base est un rectangle : quelle est sa largeur ?' : 'La vue de face d\'un cône posé sur sa base est un triangle isocèle : quelle est sa base ?',
        hint2: kind === 'cyl' ? `La largeur du rectangle est le diamètre de la base, soit $${f(2 * r)}\\text{ cm}$.` : `La base du triangle est le diamètre de la base du cône, soit $${f(2 * r)}\\text{ cm}$ ; n'oublie pas de diviser par $2$.`,
        solution: kind === 'cyl'
          ? `La vue de face est un rectangle de largeur $2 \\times ${f(r)} = ${f(2 * r)}\\text{ cm}$ et de hauteur $${h}\\text{ cm}$.\n$$\\mathcal{A} = ${f(2 * r)} \\times ${h} = ${f(A)}$$\nL'aire de la vue de face est $${f(A)}\\text{ cm}^2$.`
          : `La vue de face est un triangle isocèle de base $2 \\times ${f(r)} = ${f(2 * r)}\\text{ cm}$ et de hauteur $${h}\\text{ cm}$.\n$$\\mathcal{A} = \\frac{${f(2 * r)} \\times ${h}}{2} = ${f(A)}$$\nL'aire de la vue de face est $${f(A)}\\text{ cm}^2$.`,
        _v: { k: 'G5.vueAire', kind, r, h }
      });
    };
    const patronConeArc = () => {
      const r = this.randChoice([2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9]); const g = Math.ceil(r) + this.randInt(1, 8);
      const La = 2 * Math.PI * r; if (this._h3b_edge(La, 1)) return patronConeArc();
      return this._h3b_mk({
        title: "Patron d'un cône : longueur de l'arc",
        statement: `On construit le patron d'un cône de révolution de rayon de base $${f(r)}\\text{ cm}$ et de génératrice $${g}\\text{ cm}$. La surface latérale se déroule en un secteur de disque.\n**Quelle est la longueur de l'arc de ce secteur, en cm, arrondie au dixième ?**`,
        answer: this._h3b_num(La, 1),
        hint1: "En s'enroulant, l'arc du secteur fait exactement le tour de la base du cône.",
        hint2: "Rappel : le périmètre d'un cercle de rayon $r$ est $2\\pi r$. Attention : le rayon du secteur (la génératrice) ne sert pas ici.",
        solution: `L'arc s'enroule autour du cercle de base : sa longueur est le périmètre de la base.\n$$2 \\times \\pi \\times ${f(r)} = ${f(2 * r)}\\pi \\approx ${La.toFixed(1).replace('.', '{,}')}$$\nL'arc mesure environ $${La.toFixed(1).replace('.', '{,}')}\\text{ cm}$.`,
        _v: { k: 'G5.patronConeArc', r }
      });
    };
    const patronConeAngle = () => {
      if (Math.random() < 0.5) {
        const pairs = []; for (let gg = 5; gg <= 20; gg++) for (let rr = 2; rr < gg; rr++) if ((360 * rr) % gg === 0) pairs.push([rr, gg]);
        const [r, g] = this.randChoice(pairs); const a = 360 * r / g;
        return this._h3b_mk({
          title: "Patron d'un cône : angle du secteur",
          statement: `Un cône de révolution a pour rayon de base $${r}\\text{ cm}$ et pour génératrice $${g}\\text{ cm}$. Dans son patron, la surface latérale est un secteur de disque de rayon $${g}\\text{ cm}$.\n**Quelle est la mesure de l'angle de ce secteur, en degrés ?**`,
          answer: this._h3b_num(a, 2),
          hint1: "L'arc du secteur a pour longueur le périmètre de la base : il représente une fraction du cercle dont le rayon est la génératrice.",
          hint2: `Ici, la fraction de cercle est $\\dfrac{${r}}{${g}}$ : multiplie-la par $360^\\circ$.`,
          solution: `L'arc mesure le périmètre de la base : $2\\pi \\times ${r} = ${2 * r}\\pi$. Le cercle de rayon $${g}$ a pour périmètre $${2 * g}\\pi$. L'arc en représente donc $\\dfrac{${2 * r}\\pi}{${2 * g}\\pi} = \\dfrac{${r}}{${g}}$.\n$$\\dfrac{${r}}{${g}} \\times 360^\\circ = ${f(a)}^\\circ$$\nL'angle du secteur mesure $${f(a)}^\\circ$.`,
          _v: { k: 'G5.patronConeAng', r, g }
        });
      }
      const [r, h, g] = this.randChoice([[3, 4, 5], [6, 8, 10], [9, 12, 15], [4, 3, 5], [8, 6, 10], [12, 9, 15], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]);
      const a = 360 * r / g; const entier = Number.isInteger(a); const aR = Math.round(a);
      return this._h3b_mk({
        title: "Patron d'un cône : génératrice et angle du secteur",
        statement: `Un cône de révolution a pour rayon de base $${r}\\text{ cm}$ et pour hauteur $${h}\\text{ cm}$. On construit son patron.\n**Quelle est la mesure de l'angle du secteur de disque${entier ? ', en degrés' : ', arrondie au degré'} ?**`,
        answer: String(aR),
        hint1: "Calcule d'abord la génératrice avec le théorème de Pythagore, puis compare le rayon de la base à la génératrice.",
        hint2: `La génératrice $g$ vérifie $g^2 = ${r}^2 + ${h}^2$. L'angle du secteur vaut ensuite $\\dfrac{r}{g} \\times 360^\\circ$, où $r$ est le rayon de la base.`,
        solution: `Dans le triangle rectangle formé par la hauteur, le rayon et la génératrice, d'après le théorème de Pythagore : $g^2 = ${r}^2 + ${h}^2 = ${r * r + h * h}$, donc $g = ${g}\\text{ cm}$.\nL'arc du secteur a pour longueur le périmètre de la base : il représente la fraction $\\dfrac{2\\pi \\times ${r}}{2\\pi \\times ${g}} = \\dfrac{${r}}{${g}}$ du cercle de rayon $${g}$.\n$$\\dfrac{${r}}{${g}} \\times 360^\\circ ${entier ? '=' : '\\approx'} ${aR}^\\circ$$\nL'angle du secteur mesure ${entier ? '' : 'environ '}$${aR}^\\circ$.`,
        _v: { k: 'G5.patronConeAng', r, h }
      });
    };
    const fam = {
      1: [natSection, volSolide, repere, fas, vueNature],
      2: [secPave, secCyl, quelSommet, patronCyl, maison, vueAire(false), patronConeArc],
      3: [secRed('pyr'), secRed('cone'), secDiag, coneCl, vueAire(true), patronConeAngle],
      4: [verre, aquarium, petitePyr, vide]
    };
    const q = this._h3b_pick(fam[t]);
    q.chapterId = 'G5'; q.tier = t;
    return q;
  },
_h3b_figPave(L, l, h, o = {}) {
    const c = { A: [0, 0, 0], B: [L, 0, 0], C: [L, l, 0], D: [0, l, 0], E: [0, 0, h], F: [L, 0, h], G: [L, l, h], H: [0, l, h] };
    const k = 0.55, ang = Math.PI / 6;
    const pr = p => ({ x: p[0] + k * p[1] * Math.cos(ang), y: p[2] + k * p[1] * Math.sin(ang) });
    const pts = Object.values(c).map(pr);
    const fit = this._h3b_fit(pts, 300, 200, 34); const P = {}; for (const n in c) { const q = pr(c[n]); P[n] = fit(q.x, q.y); }
    const vis = [['A', 'B'], ['B', 'C'], ['B', 'F'], ['C', 'G'], ['E', 'F'], ['F', 'G'], ['G', 'H'], ['H', 'E'], ['A', 'E']];
    const hid = [['A', 'D'], ['D', 'C'], ['D', 'H']];
    let s = '';
    if (o.poly) s += this._h3b_pg(o.poly.map(n => P[n]), { c: '#e11d48', fill: 'rgba(225, 29, 72, 0.18)', w: 1.6 });
    for (const [a, b] of hid) s += this._h3b_ln(P[a], P[b], { c: '#94a3b8', w: 1.3, dash: '4,3' });
    for (const [a, b] of vis) s += this._h3b_ln(P[a], P[b], { w: 1.8 });
    const G = { x: (P.A.x + P.G.x) / 2, y: (P.A.y + P.G.y) / 2 };
    for (const n in P) s += this._h3b_lbl(P[n], G, n, { d: 11, fs: 12 });
    if (o.dims) s += this._h3b_side(P.A, P.B, G, o.dims[0]) + this._h3b_side(P.B, P.C, G, o.dims[1]) + this._h3b_side(P.B, P.F, { x: G.x + 60, y: G.y }, o.dims[2]);
    if (o.axes) s += this._h3b_tx((P.A.x + P.B.x) / 2, P.A.y + 30, 'x →', { fs: 11, c: '#64748b' }) + this._h3b_tx(P.A.x - 18, (P.A.y + P.E.y) / 2, 'z', { fs: 11, c: '#64748b' }) + this._h3b_tx((P.A.x + P.D.x) / 2 - 10, (P.A.y + P.D.y) / 2 - 2, 'y', { fs: 11, c: '#64748b' });
    return this._h3b_svg(300, 200, s, 300);
  },
_h3b_figCone(kind, frac, lab = {}) {
    const S = { x: 150, y: 22 }, by = 168; let s = '';
    if (kind === 'cone') {
      const R = 82; const yy = S.y + frac * (by - S.y), rr = R * frac;
      s += `<ellipse cx="150" cy="${by}" rx="${R}" ry="18" fill="rgba(59, 130, 246, 0.06)" stroke="var(--text-main, #334155)" stroke-width="1.8" />`;
      s += this._h3b_ln(S, { x: 150 - R, y: by }, { w: 1.8 }) + this._h3b_ln(S, { x: 150 + R, y: by }, { w: 1.8 });
      s += `<ellipse cx="150" cy="${yy.toFixed(1)}" rx="${rr.toFixed(1)}" ry="${(18 * frac).toFixed(1)}" fill="rgba(225, 29, 72, 0.15)" stroke="#e11d48" stroke-width="1.8" />`;
      s += this._h3b_ln(S, { x: 150, y: by }, { dash: '4,3', c: 'var(--primary, #2563eb)', w: 1.4 }) + this._h3b_ln({ x: 150, y: by }, { x: 150 + R, y: by }, { dash: '4,3', c: '#64748b', w: 1.2 });
      s += this._h3b_ln({ x: 150, y: yy }, { x: 150 + rr, y: yy }, { dash: '3,3', c: '#e11d48', w: 1.2 });
      s += this._h3b_tx(150, S.y - 6, 'S') + this._h3b_tx(140, by + 4, 'O', { fs: 12 }) + this._h3b_tx(141, yy + 4, "O'", { fs: 12, c: '#e11d48' });
      if (lab.R) s += this.buildSvgPill(150 + R / 2, by + 26, lab.R);
      if (lab.r) s += this.buildSvgPill(150 + rr / 2 + 26, yy - 12, lab.r, lab.r.startsWith('?'));
    } else {
      const B = [{ x: 62, y: 168 }, { x: 196, y: 168 }, { x: 246, y: 128 }, { x: 112, y: 128 }];
      const top = { x: 154, y: 22 }; const sec = B.map(p => ({ x: top.x + frac * (p.x - top.x), y: top.y + frac * (p.y - top.y) }));
      s += this._h3b_pg(sec, { c: '#e11d48', fill: 'rgba(225, 29, 72, 0.15)', w: 1.6 });
      s += this._h3b_ln(B[0], B[1], { w: 1.8 }) + this._h3b_ln(B[1], B[2], { w: 1.8 }) + this._h3b_ln(B[2], B[3], { c: '#94a3b8', w: 1.2, dash: '4,3' }) + this._h3b_ln(B[3], B[0], { c: '#94a3b8', w: 1.2, dash: '4,3' });
      s += this._h3b_ln(top, B[0], { w: 1.8 }) + this._h3b_ln(top, B[1], { w: 1.8 }) + this._h3b_ln(top, B[2], { w: 1.8 }) + this._h3b_ln(top, B[3], { c: '#94a3b8', w: 1.2, dash: '4,3' });
      s += this._h3b_tx(top.x, top.y - 6, 'S');
      ['A', 'B', 'C', 'D'].forEach((n, i) => { s += this._h3b_lbl(B[i], { x: 154, y: 148 }, n, { fs: 12 }); });
      if (lab.R) s += this.buildSvgPill(129, 186, lab.R);
      if (lab.r) s += this.buildSvgPill((sec[0].x + sec[1].x) / 2 - 40, (sec[0].y + sec[1].y) / 2 + 2, lab.r, lab.r.startsWith('?'));
    }
    return this._h3b_svg(300, 200, s, 280);
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_G5() {
      const n = pick([2, 3]), W = rnd(2, 9), V = W * n ** 3;
      return {
        type: 'relations', sujet: 'réduction et volume', intro: `Une pyramide a un volume de $${V}$ cm³. On la coupe par un plan parallèle à la base, ${n === 2 ? 'à mi-hauteur' : 'au tiers de la hauteur en partant du sommet'}. ${nom()} calcule le volume de la petite pyramide.`, fausse: 2,
        lignes: [{ t: `La petite pyramide est une réduction de rapport $${fr(1, n)}$.`, c: `1/${n} = 1/${n}` }, { t: `Son volume est $${V} \\times ${fr(1, n)}$ cm³.`, c: `${V}/${n} = ${W}` }, { t: `Son volume est $${G.formatFraction(V, n)}$ cm³.`, c: `${V}/${n} = ${W}` }],
        pourquoi: `Les trois dimensions sont réduites : le volume est multiplié par $\\left(${fr(1, n)}\\right)^3 = ${fr(1, n ** 3)}$.`,
        correction: `$${V} \\times ${fr(1, n ** 3)} = ${W}$ cm³.`,
        demande: 'Quel est le volume de la petite pyramide, en cm³ ?', reponse: W, cible: `${V}/${n}^3`,
        indice: 'Combien de dimensions la réduction change-t-elle ?', indice2: 'Dans une réduction de rapport $k$, les volumes sont multipliés par $k^3$.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["G5"] = "16bca6";

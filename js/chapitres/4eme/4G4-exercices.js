// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate4G4(tier = 1, mastery = 0) {
    return this._h4_run('4G4', tier, mastery);
  },
_h4_base4G4(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['pave', 'cube', 'prisme_tri']);
      if (subType === 'pave') {
        const L = this.randInt(4, 8);
        const l = this.randInt(3, 5);
        const h = this.randInt(2, 6);
        const v = L * l * h;
        return {
          chapterId: '4G4',
          tier: 1,
          title: "Volume d'un pavé droit",
          statement: `Calculer le volume d'un pavé droit de longueur $L = ${L}\\text{ cm}$, de largeur $l = ${l}\\text{ cm}$ et de hauteur $h = ${h}\\text{ cm}$.`,
          type: "exact",
          answer: String(v),
          hint1: "Formule : $\\mathcal{V} = L \\times l \\times h$.",
          solution: `$$\\mathcal{V} = ${L} \\times ${l} \\times ${h} = ${v}\\text{ cm}^3$$`
        };
      } else if (subType === 'cube') {
        const c = this.randInt(3, 8);
        const v = c * c * c;
        return {
          chapterId: '4G4',
          tier: 1,
          title: "Volume d'un cube",
          statement: `Calculer le volume d'un cube d'arête $c = ${c}\\text{ cm}$ :`,
          type: "exact",
          answer: String(v),
          hint1: "Formule du cube : $\\mathcal{V} = c^3 = c \\times c \\times c$.",
          solution: `$$\\mathcal{V} = ${c}^3 = ${c} \\times ${c} \\times ${c} = ${v}\\text{ cm}^3$$`
        };
      } else {
        const a = this.randInt(3, 6);
        const b = this.randChoice([4, 6, 8]);
        const h = this.randInt(4, 10);
        const aireBase = (a * b) / 2;
        const v = aireBase * h;
        return {
          chapterId: '4G4',
          tier: 1,
          title: "Volume d'un prisme droit à base triangulaire",
          statement: `Un prisme droit a pour base un triangle rectangle de côtés de l'angle droit $a = ${a}\\text{ cm}$ et $b = ${b}\\text{ cm}$, et une hauteur $h = ${h}\\text{ cm}$.\n**Calculer son volume en $\\text{cm}^3$ :**`,
          type: "exact",
          answer: String(v),
          hint1: `1. Aire de la base : $\\mathcal{B} = \\frac{${a} \\times ${b}}{2} = ${aireBase}\\text{ cm}^2$.\n2. Volume : $\\mathcal{V} = \\mathcal{B} \\times h$.`,
          solution: `$$\\mathcal{B} = \\frac{${a} \\times ${b}}{2} = ${aireBase}\\text{ cm}^2$$\n$$\\mathcal{V} = \\mathcal{B} \\times h = ${aireBase} \\times ${h} = ${v}\\text{ cm}^3$$`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['cylindre_vol', 'cylindre_h', 'cylindre_base']);
      if (subType === 'cylindre_vol') {
        const r = this.randInt(2, 6);
        const h = this.randInt(3, 10);
        const coeff = r * r * h;
        return {
          chapterId: '4G4',
          tier: 2,
          title: "Volume d'un cylindre de révolution",
          statement: `Un cylindre a pour rayon de base $R = ${r}\\text{ cm}$ et pour hauteur $h = ${h}\\text{ cm}$.\nDonner la valeur exacte de son volume sous la forme $n\\pi\\text{ cm}^3$ (saisir le nombre $n$).`,
          type: "exact",
          answer: String(coeff),
          hint1: "Formule : $\\mathcal{V} = \\pi R^2 h$. Calcule $R^2 \\times h$.",
          solution: `$$\\mathcal{V} = \\pi \\times ${r}^2 \\times ${h} = ${r*r} \\times ${h} \\times \\pi = ${coeff}\\pi\\text{ cm}^3$$`
        };
      } else if (subType === 'cylindre_h') {
        const r = this.randInt(2, 5);
        const h = this.randInt(3, 9);
        const coeff = r * r * h;
        return {
          chapterId: '4G4',
          tier: 2,
          title: "Hauteur d'un cylindre connaissant son volume",
          statement: `Un cylindre de rayon $R = ${r}\\text{ cm}$ a un volume de $${coeff}\\pi\\text{ cm}^3$.\n**Quelle est sa hauteur $h$ en cm ?**`,
          type: "exact",
          answer: String(h),
          hint1: `L'aire de base est $\\mathcal{B} = \\pi \\times ${r}^2 = ${r*r}\\pi$. La hauteur vaut $\\frac{\\mathcal{V}}{\\mathcal{B}}$.`,
          solution: `$$\\mathcal{B} = \\pi \\times ${r}^2 = ${r*r}\\pi\\text{ cm}^2$$\n$$h = \\frac{${coeff}\\pi}{${r*r}\\pi} = ${h}\\text{ cm}$$`
        };
      } else {
        const r = this.randInt(3, 8);
        const aire = r * r;
        return {
          chapterId: '4G4',
          tier: 2,
          title: "Aire de la base d'un cylindre",
          statement: `La base d'un cylindre est un disque de rayon $R = ${r}\\text{ cm}$.\nDonner la valeur exacte de son aire sous la forme $n\\pi\\text{ cm}^2$ (saisir le nombre $n$) :`,
          type: "exact",
          answer: String(aire),
          hint1: "Formule de l'aire d'un disque : $\\mathcal{A} = \\pi R^2$.",
          solution: `$$\\mathcal{A} = \\pi \\times ${r}^2 = ${aire}\\pi\\text{ cm}^2$$`
        };
      }
    } else if (t === 3) {
      const subType = this.randChoice(['cone', 'pyramide_carree']);
      if (subType === 'cone') {
        const r = this.randChoice([3, 6]);
        const h = this.randChoice([4, 5, 7, 8, 10, 11, 12]);
        const coeff = (r * r * h) / 3;
        return {
          chapterId: '4G4',
          tier: 3,
          title: "Volume d'un cône de révolution",
          statement: `Un cône de révolution a un rayon de base $R = ${r}\\text{ cm}$ et une hauteur $h = ${h}\\text{ cm}$.\nDonner la valeur exacte de son volume sous la forme $n\\pi\\text{ cm}^3$ (saisir le nombre $n$).`,
          type: "exact",
          answer: String(coeff),
          hint1: "Formule du cône : $\\mathcal{V} = \\frac{1}{3}\\pi R^2 h$.",
          solution: `$$\\mathcal{V} = \\frac{1}{3} \\times \\pi \\times ${r}^2 \\times ${h} = \\frac{${r*r * h}}{3}\\pi = ${coeff}\\pi\\text{ cm}^3$$`
        };
      } else {
        const c = this.randInt(3, 8);
        const h = this.randChoice([3, 6, 9, 12]);
        const v = (c * c * h) / 3;
        return {
          chapterId: '4G4',
          tier: 3,
          title: "Volume d'une pyramide à base carrée",
          statement: `Une pyramide a pour base un carré de côté $c = ${c}\\text{ cm}$ et pour hauteur $h = ${h}\\text{ cm}$.\n**Calculer son volume en $\\text{cm}^3$ :**`,
          type: "exact",
          answer: String(v),
          hint1: "Formule de la pyramide : $\\mathcal{V} = \\frac{1}{3} \\times \\text{Aire de base} \\times h = \\frac{c^2 \\times h}{3}$.",
          solution: `$$\\mathcal{V} = \\frac{${c}^2 \\times ${h}}{3} = \\frac{${c*c} \\times ${h}}{3} = ${v}\\text{ cm}^3$$`
        };
      }
    } else {
      const aDm = this.randInt(2, 6);
      const bDm = this.randChoice([2, 4, 6]);
      const hDm = this.randInt(3, 8);
      const a = aDm * 10;
      const b = bDm * 10;
      const h = hDm * 10;
      const vLitre = ((aDm * bDm) / 2) * hDm;
      return {
        chapterId: '4G4',
        tier: 4,
        title: "Défi : Contenance d'un prisme droit et conversion en Litres",
        statement: `Un bac d'eau a la forme d'un prisme droit à base triangulaire rectangle.\nLes côtés de l'angle droit de la base mesurent $a = ${a}\\text{ cm}$ et $b = ${b}\\text{ cm}$.\nLa hauteur du bac est de $h = ${h}\\text{ cm}$.\n\n**Quelle est la capacité maximale de ce bac en Litres ?**\n*(Rappel : $1\\text{ L} = 1\\text{ dm}^3$)*`,
        type: "exact",
        answer: String(vLitre),
        hint1: `1. Convertis les dimensions en décimètres : $a = ${aDm}\\text{ dm}$, $b = ${bDm}\\text{ dm}$, $h = ${hDm}\\text{ dm}$.\n2. Aire de la base : $\\mathcal{B} = \\frac{a \\times b}{2}$.\n3. Volume : $\\mathcal{V} = \\mathcal{B} \\times h$ en $\\text{dm}^3$ (Litres).`,
        solution: `1. En décimètres : $a = ${aDm}\\text{ dm}$, $b = ${bDm}\\text{ dm}$, $h = ${hDm}\\text{ dm}$.\n2. Aire de la base triangulaire :\n$$\\mathcal{B} = \\frac{${aDm} \\times ${bDm}}{2} = ${(aDm * bDm)/2}\\text{ dm}^2$$\n3. Volume en litres :\n$$\\mathcal{V} = \\mathcal{B} \\times h = ${(aDm * bDm)/2} \\times ${hDm} = ${vLitre}\\text{ dm}^3 = ${vLitre}\\text{ L}$$`
      };
    }
  },
_h4_fams4G4(t) {
    const Q = o => this._h4_Q('4G4', t, o);
    const fd = v => this.formatDecimal(v);
    const VPYR = 'Volume d\'une pyramide : $\\mathcal{V} = \\frac{1}{3} \\times \\mathcal{B} \\times h$, où $\\mathcal{B}$ est l\'aire de la base et $h$ la hauteur.';
    const VCONE = 'Volume d\'un cône de révolution de rayon $r$ et de hauteur $h$ : $\\mathcal{V} = \\frac{1}{3} \\times \\pi r^2 \\times h$ (l\'aire de la base est celle d\'un disque : $\\pi r^2$).';
    const POLY = { 3: 'triangulaire', 4: 'carrée', 5: 'pentagonale', 6: 'hexagonale', 8: 'octogonale' };
    const T = {
      1: [
        () => {
          const n = this.randChoice([3, 4, 5, 6, 8]); const ask = this.randChoice(['faces', 'arêtes', 'sommets']);
          const v = ask === 'faces' ? n + 1 : ask === 'arêtes' ? 2 * n : n + 1;
          return Q({
            title: 'Décrire une pyramide',
            statement: `Combien une pyramide à base ${POLY[n]} possède-t-elle ${ask === 'arêtes' ? 'd\'' : 'de '}**${ask}** ?`,
            answer: String(v),
            hint1: ask === 'arêtes' ? 'Compte séparément les arêtes de la base et les arêtes qui partent du sommet principal.' : ask === 'faces' ? 'Compte la base, puis les faces latérales (une par côté de la base).' : 'Compte les sommets de la base, puis ajoute le sommet principal de la pyramide.',
            hint2: 'Une pyramide est formée d\'une base polygonale et de faces latérales triangulaires qui ont toutes un sommet commun : le sommet principal. Chaque côté de la base porte une face latérale.',
            solution: `La base est un polygone à $${n}$ côtés.\n${ask === 'faces' ? `Faces : la base + $${n}$ faces latérales triangulaires, soit $${n} + 1 = ${v}$.` : ask === 'arêtes' ? `Arêtes : $${n}$ arêtes de la base + $${n}$ arêtes latérales, soit $${n} + ${n} = ${v}$.` : `Sommets : $${n}$ sommets de la base + le sommet principal, soit $${n} + 1 = ${v}$.`}\n**Conclusion :** la pyramide possède $${v}$ ${ask}.`,
            _v: { k: '4G4.elements', n, ask }
          });
        },
        () => {
          const s = this.randInt(0, 3);
          if (s > 0) {
            const n = this.randChoice([3, 4, 5, 6]), NB = { 3: 'trois', 4: 'quatre', 5: 'cinq', 6: 'six' }, PL = { 3: 'triangles', 4: 'carrés', 5: 'pentagones', 6: 'hexagones' };
            const SG = { 3: 'Un triangle', 4: 'Un carré', 5: 'Un pentagone', 6: 'Un hexagone' };
            const sol = s === 1 ? `une pyramide à base ${POLY[n]}` : s === 2 ? `un prisme droit à base ${POLY[n]}` : 'un cylindre de révolution';
            const good = s === 1 ? `${SG[n]} et ${NB[n]} triangles` : s === 2 ? `Deux ${PL[n]} et ${NB[n]} rectangles` : 'Deux disques et un rectangle';
            const dis = s === 1 ? [`Deux ${PL[n]} et ${NB[n]} triangles`, `${SG[n]} et ${NB[n]} rectangles`, `${SG[n]} et ${NB[n === 6 ? 5 : n + 1]} triangles`]
              : s === 2 ? [`${SG[n]} et ${NB[n]} triangles`, `Deux ${PL[n]} et ${NB[n === 6 ? 5 : n + 1]} rectangles`, `Deux ${PL[n]} et ${NB[n]} triangles`]
                : ['Un disque et une portion de disque', 'Deux disques et un triangle', 'Un disque et un rectangle'];
            return this._h4_mcq('4G4', t, {
              title: 'Patron d\'un solide',
              statement: `De quelles figures se compose le **patron d'${sol}** ?`,
              hint1: 'Compte les bases (une ou deux ?) puis les faces latérales (une par côté de la base).',
              hint2: 'Une pyramide a **une** base et des faces latérales triangulaires ; un prisme droit a **deux** bases superposables et des faces latérales rectangulaires ; la surface latérale d\'un cylindre, déroulée, est un rectangle.',
              solution: s === 3 ? 'Un cylindre de révolution a deux bases qui sont des **disques** de même rayon ; sa surface latérale, une fois déroulée, est un **rectangle** dont une dimension est la hauteur et l\'autre le périmètre de la base.\n**Conclusion :** deux disques et un rectangle.'
                : `Le solide est ${sol}. ${s === 1 ? `Il a une base (${SG[n].toLowerCase()}) et une face latérale triangulaire par côté de la base, soit ${n} triangles.` : `Il a deux bases (des ${PL[n]} superposables) et une face latérale rectangulaire par côté de la base, soit ${n} rectangles.`}\n**Conclusion :** ${good.charAt(0).toLowerCase() + good.slice(1)}.`,
              _v: { k: '4G4.patron', good }
            }, good, dis);
          }
          const good = 'Un disque et une portion de disque';
          return this._h4_mcq('4G4', t, {
            title: 'Patron d\'un cône de révolution',
            statement: 'De quelles figures se compose le **patron d\'un cône de révolution** ?',
            hint1: 'Imagine un chapeau de fête pointu que l\'on découpe et que l\'on aplatit : quelle forme a la partie latérale ? Et la base ?',
            hint2: 'Un cône de révolution a pour base un disque ; sa surface latérale, une fois mise à plat, n\'est ni un triangle ni un rectangle (son bord est un arc de cercle).',
            solution: 'La base d\'un cône de révolution est un **disque**. La surface latérale, une fois déroulée, est une **portion de disque** (un secteur circulaire) dont l\'arc a la même longueur que le périmètre de la base.\n**Conclusion :** un disque et une portion de disque.',
            _v: { k: '4G4.patron' }
          }, good, ['Deux disques et un rectangle', 'Un disque et un triangle', 'Un carré et quatre triangles']);
        },
        () => {
          const B = this.randInt(2, 20) * 3, h = this.randInt(2, 12);
          return Q({
            title: 'Volume d\'une pyramide connaissant l\'aire de sa base',
            statement: `Une pyramide a une base d'aire $${B}$ cm² et une hauteur de $${h}$ cm.\n**Calculer son volume (en cm³).**`,
            answer: String(B * h / 3),
            hint1: 'L\'aire de la base est déjà donnée : il suffit d\'appliquer la formule du volume d\'une pyramide.',
            hint2: VPYR,
            solution: `$$\\mathcal{V} = \\frac{1}{3} \\times ${B} \\times ${h} = \\frac{${B * h}}{3} = ${B * h / 3}$$\n**Conclusion :** le volume est $${B * h / 3}$ cm³.`,
            _v: { k: '4G4.pyrB', B, h }
          });
        }
      ],
      2: [
        () => {
          let L, l, h; do { L = this.randInt(2, 12); l = this.randInt(2, 10); h = this.randInt(2, 15); } while ((L * l * h) % 3 !== 0);
          return Q({
            title: 'Volume d\'une pyramide à base rectangulaire',
            statement: `Une pyramide a pour base un rectangle de $${L}$ cm sur $${l}$ cm, et pour hauteur $${h}$ cm.\n**Calculer son volume (en cm³).**`,
            answer: String(L * l * h / 3),
            hint1: 'Calcule d\'abord l\'aire de la base rectangulaire, puis applique la formule du volume d\'une pyramide.',
            hint2: `${VPYR} Aire d'un rectangle : longueur $\\times$ largeur.`,
            solution: `**Étape 1 (base).** $\\mathcal{B} = ${L} \\times ${l} = ${L * l}$ cm².\n**Étape 2 (volume).** $\\mathcal{V} = \\frac{1}{3} \\times ${L * l} \\times ${h} = \\frac{${L * l * h}}{3} = ${L * l * h / 3}$.\n**Conclusion :** $\\mathcal{V} = ${L * l * h / 3}$ cm³.`,
            _v: { k: '4G4.pyrRect', L, l, h }
          });
        },
        () => {
          let r, h; do { r = this.randInt(1, 6); h = this.randInt(2, 15); } while ((r * r * h) % 3 !== 0);
          const k = r * r * h / 3;
          return Q({
            title: 'Volume d\'un cône connaissant le diamètre',
            statement: `Un cône de révolution a une base de **diamètre** $${2 * r}$ cm et une hauteur de $${h}$ cm.\nSon volume exact s'écrit $k\\pi$ cm³. **Donner $k$.**`,
            answer: String(k),
            hint1: 'La formule utilise le rayon, pas le diamètre : commence par calculer le rayon.',
            hint2: VCONE,
            solution: `**Étape 1 (rayon).** $r = \\frac{${2 * r}}{2} = ${r}$ cm.\n**Étape 2 (volume).** $\\mathcal{V} = \\frac{1}{3} \\times \\pi \\times ${r}^2 \\times ${h} = \\frac{${r * r * h}}{3}\\pi = ${k}\\pi$ cm³.\n**Conclusion :** $k = ${k}$.`,
            _v: { k: '4G4.coneD', r, h }
          });
        }
      ],
      3: [
        () => {
          const r = this.randInt(2, 9), h = this.randInt(3, 20);
          const v = Math.round(Math.PI * r * r * h / 3);
          return Q({
            title: 'Volume d\'un cône : valeur arrondie',
            statement: `Un cône de révolution a un rayon de $${r}$ cm et une hauteur de $${h}$ cm.\n**Calculer son volume, arrondi au cm³.**`,
            answer: String(v),
            hint1: 'Applique la formule avec la touche $\\pi$ de la calculatrice, puis arrondis à l\'unité seulement à la fin.',
            hint2: VCONE,
            solution: `$$\\mathcal{V} = \\frac{1}{3} \\times \\pi \\times ${r}^2 \\times ${h} = \\frac{${r * r * h}\\pi}{3} \\approx ${v}$$\n**Conclusion :** le volume est d'environ $${v}$ cm³.`,
            _v: { k: '4G4.coneArr', r, h }
          });
        },
        () => {
          let c, h; do { c = this.randInt(2, 10); h = this.randInt(2, 15); } while ((c * c * h) % 3 !== 0);
          const V = c * c * h / 3;
          return Q({
            title: 'Hauteur d\'une pyramide connaissant son volume',
            statement: `Une pyramide à base carrée de côté $${c}$ cm a un volume de $${V}$ cm³.\n**Quelle est sa hauteur (en cm) ?**`,
            answer: String(h),
            hint1: 'Écris la formule du volume avec l\'aire de la base connue : il reste une équation d\'inconnue $h$ à résoudre.',
            hint2: `${VPYR} Donc $h = \\frac{3 \\times \\mathcal{V}}{\\mathcal{B}}$.`,
            solution: `**Étape 1 (base).** $\\mathcal{B} = ${c}^2 = ${c * c}$ cm².\n**Étape 2 (équation).** $\\frac{1}{3} \\times ${c * c} \\times h = ${V}$, donc $${c * c} \\times h = ${3 * V}$.\n**Étape 3.** $h = \\frac{${3 * V}}{${c * c}} = ${h}$.\n**Conclusion :** la hauteur est $${h}$ cm.`,
            _v: { k: '4G4.pyrH', c, V }
          });
        }
      ],
      4: [
        () => {
          const [r, h, g] = this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 9, 15], [4, 3, 5], [12, 5, 13]]);
          const k = r * r * h / 3;
          if (!Number.isInteger(k)) return null;
          return Q({
            title: 'Défi : cône connaissant sa génératrice',
            statement: `Un cône de révolution a pour rayon de base $${r}$ cm et ses génératrices (segments reliant le sommet au cercle de base) mesurent $${g}$ cm.\nSon volume exact s'écrit $k\\pi$ cm³. **Donner $k$.**`,
            answer: String(k),
            hint1: 'La hauteur manque : le sommet, le centre de la base et un point du cercle de base forment un triangle rectangle dont la génératrice est l\'hypoténuse.',
            hint2: `${VCONE} Théorème de Pythagore : $g^2 = r^2 + h^2$.`,
            solution: `**Étape 1 (hauteur).** Dans le triangle rectangle formé par la hauteur, un rayon et une génératrice : $h^2 = ${g}^2 - ${r}^2 = ${g * g} - ${r * r} = ${h * h}$, donc $h = ${h}$ cm.\n**Étape 2 (volume).** $\\mathcal{V} = \\frac{1}{3} \\times \\pi \\times ${r}^2 \\times ${h} = \\frac{${r * r * h}}{3}\\pi = ${k}\\pi$.\n**Conclusion :** $k = ${k}$.`,
            _v: { k: '4G4.coneG', r, g }
          });
        },
        () => {
          const c = this.randChoice([3, 6, 9, 12, 15]);
          return Q({
            title: 'Défi : pyramide dans un cube',
            statement: `Un cube a pour arête $${c}$ cm. On construit la pyramide qui a pour base une face du cube et pour sommet le centre de la face opposée.\n**Calculer le volume de cette pyramide (en cm³).**`,
            answer: String(c * c * c / 3),
            hint1: 'Identifie l\'aire de la base de la pyramide (une face du cube) et sa hauteur (la distance entre deux faces opposées).',
            hint2: VPYR,
            solution: `**Étape 1 (base).** C'est une face du cube : $\\mathcal{B} = ${c}^2 = ${c * c}$ cm².\n**Étape 2 (hauteur).** Le sommet est sur la face opposée : $h = ${c}$ cm.\n**Étape 3 (volume).** $\\mathcal{V} = \\frac{1}{3} \\times ${c * c} \\times ${c} = ${c * c * c / 3}$.\n**Conclusion :** $${c * c * c / 3}$ cm³, soit le tiers du volume du cube.`,
            _v: { k: '4G4.pyrCube', c }
          });
        },
        () => {
          const r = this.randInt(3, 5), h = this.randInt(8, 14);
          const cm3 = Math.PI * r * r * h / 3, cl = Math.round(cm3 / 10);
          return Q({
            title: 'Défi : contenance d\'un verre conique',
            statement: `Un verre a la forme d'un cône de révolution (pointe en bas) de rayon $${r}$ cm et de hauteur $${h}$ cm.\n**Quelle est sa contenance, arrondie au centilitre ?** (Rappel : $1\\text{ L} = 1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$.)`,
            answer: String(cl),
            hint1: 'Calcule le volume en cm³, puis convertis : combien de cm³ y a-t-il dans un centilitre ?',
            hint2: `${VCONE} Conversion : $1\\text{ cL} = 10\\text{ cm}^3$.`,
            solution: `**Étape 1 (volume).** $\\mathcal{V} = \\frac{1}{3} \\times \\pi \\times ${r}^2 \\times ${h} \\approx ${fd(Math.round(cm3 * 10) / 10)}$ cm³.\n**Étape 2 (conversion).** $1\\text{ L} = 1\\,000\\text{ cm}^3$ et $1\\text{ L} = 100\\text{ cL}$, donc $1\\text{ cL} = 10\\text{ cm}^3$ : $${fd(Math.round(cm3 * 10) / 10)} \\div 10 \\approx ${cl}$.\n**Conclusion :** le verre contient environ $${cl}$ cL.`,
            _v: { k: '4G4.verre', r, h }
          });
        }
      ]
    };
    return T[t].concat(this._h4_fams4G4b(t));
  },
_h4_svgPave4G4() {
    const s = 'var(--text-main, #334155)';
    const f = 'rgba(37, 99, 235, 0.07)';
    const L = [['A', 49, 182], ['B', 224, 184], ['C', 286, 133], ['D', 125, 139], ['E', 47, 76], ['F', 208, 75], ['G', 285, 32], ['H', 108, 30]];
    return `<svg viewBox="0 0 310 195" width="260" style="max-width:100%;display:block;margin:0.5rem auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pavé droit ABCDEFGH en perspective cavalière"><polygon points="60,170 220,170 220,80 60,80" fill="${f}" stroke="${s}" stroke-width="1.6" stroke-linejoin="round"/><polygon points="220,170 280,125 280,35 220,80" fill="${f}" stroke="${s}" stroke-width="1.6" stroke-linejoin="round"/><polygon points="60,80 220,80 280,35 120,35" fill="${f}" stroke="${s}" stroke-width="1.6" stroke-linejoin="round"/><g stroke="${s}" stroke-width="1.3" stroke-dasharray="5 4"><line x1="60" y1="170" x2="120" y2="125"/><line x1="120" y1="125" x2="280" y2="125"/><line x1="120" y1="125" x2="120" y2="35"/></g><g font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="${s}">${L.map(([n, x, y]) => `<text x="${x}" y="${y}">${n}</text>`).join('')}</g></svg>`;
  },
_h4_fams4G4b(t) {
    const Q = o => this._h4_Q('4G4', t, o);
    const txt = v => this.formatDecimal(v, { text: true });
    const fd = v => this.formatDecimal(v);
    const kT = (n, d) => (d === 1 ? String(n) : `\\dfrac{${n}}{${d}}`);
    const kA = (n, d) => (d === 1 ? String(n) : `${n}/${d}`);
    const puis = (n, d, e) => (d === 1 ? `${n}^${e}` : `\\left(\\dfrac{${n}}{${d}}\\right)^${e}`);
    const pts = (L, l, h) => ({ A: [0, 0, 0], B: [L, 0, 0], C: [L, l, 0], D: [0, l, 0], E: [0, 0, h], F: [L, 0, h], G: [L, l, h], H: [0, l, h] });
    const REP = 'on prend $A$ comme origine, avec les abscisses sur $(AB)$, les ordonnées sur $(AD)$ et les altitudes sur $(AE)$';
    const dims = () => {
      let L, l, h;
      do { L = this.randInt(3, 9); l = this.randInt(2, 8); h = this.randInt(2, 8); } while (L === l || L === h || l === h);
      return [L, l, h];
    };
    const pave = (L, l, h) => `${this._h4_svgPave4G4()}Dans le pavé droit $ABCDEFGH$, ${REP}. On donne $AB = ${L}$, $AD = ${l}$ et $AE = ${h}$.`;
    const paveG = (L, l, h) => `${this._h4_svgPave4G4()}Dans le pavé droit $ABCDEFGH$, ${REP}. Le point $G$ a pour coordonnées $(${L} ; ${l} ; ${h})$.`;
    const ORDRE = 'dans l\'ordre (abscisse ; ordonnée ; altitude), séparées par des points-virgules';
    const COTE = 'Un cône de révolution';
    const ANGLE = 'L\'arc du secteur a la même longueur que le périmètre de la base, ce qui donne $\\alpha = 360^\\circ \\times \\dfrac{r}{g}$.';
    const TRIPLES = [[3, 4, 5], [6, 8, 10], [9, 12, 15], [12, 9, 15], [4, 3, 5], [8, 6, 10], [12, 16, 20], [16, 12, 20], [15, 20, 25], [20, 15, 25]];
    const T = {
      1: [
        () => {
          const [L, l, h] = dims();
          const n = this.randChoice(['B', 'C', 'D', 'E', 'F', 'G', 'H']);
          const ask = this.randChoice(['coordonnées', 'coordonnées', 'abscisse', 'ordonnée', 'altitude']);
          const [x, y, z] = pts(L, l, h)[n];
          const tuple = ask === 'coordonnées';
          const value = ask === 'abscisse' ? x : ask === 'ordonnée' ? y : z;
          const mv = (v, ax, verbe) => (v === 0 ? `on ne se déplace pas le long de $(${ax})$` : `on ${verbe} de $${v}$ le long de $(${ax})$`);
          return Q({
            title: 'Se repérer dans un pavé droit',
            statement: `${pave(L, l, h)}\n\n${tuple ? `Donner les **coordonnées** du point $${n}$, ${ORDRE}.` : `Quelle est l'**${ask}** du point $${n}$ ?`}`,
            answer: tuple ? `(${x};${y};${z})` : String(value),
            hint1: 'Pars de $A$ et regarde de combien il faut avancer le long de chaque axe pour arriver à ce point.',
            hint2: 'L\'abscisse se lit le long de $(AB)$, l\'ordonnée le long de $(AD)$ et l\'altitude le long de $(AE)$. Si on ne se déplace pas le long d\'un axe, la coordonnée correspondante est nulle.',
            solution: `Pour aller de $A$ à $${n}$ : ${mv(x, 'AB', 'avance')}, ${mv(y, 'AD', 'avance')} et ${mv(z, 'AE', 'monte')}.\n**Conclusion :** $${n}(${x} ; ${y} ; ${z})$${tuple ? '' : `, donc son ${ask} vaut $${value}$`}.`,
            _v: { k: '4G4.repLire', L, l, h, n, ask }
          });
        },
        () => {
          const it = this.randChoice([
            { q: 'Une pyramide à base carrée est posée sur une table. En perspective cavalière, quelle figure dessine-t-on pour sa base ?', good: 'Un parallélogramme', bad: ['Un carré', 'Un cercle', 'Un triangle'], h1: 'La base est horizontale : deux de ses côtés partent vers l\'arrière.', h2: 'Les côtés qui partent vers l\'arrière suivent des fuyantes, inclinées et réduites : ils restent parallèles deux à deux, mais les angles droits ne se voient plus.', sol: 'La base est horizontale : deux côtés sont dessinés sur des fuyantes, inclinées et réduites. Les côtés restent parallèles deux à deux, mais les angles droits disparaissent.\n**Conclusion :** on dessine un parallélogramme.' },
            { q: 'En perspective cavalière, comment dessine-t-on les arêtes **cachées** d\'une pyramide ?', good: 'En pointillés', bad: ['En trait plein', 'On ne les dessine pas', 'En trait plus épais'], h1: 'Le dessin doit montrer tout le solide, y compris ce qu\'on ne voit pas de face.', h2: 'On distingue sur le dessin les arêtes visibles des arêtes cachées par un type de trait différent.', sol: 'Les arêtes visibles sont en trait plein. Les arêtes cachées sont dessinées, mais avec un autre trait.\n**Conclusion :** on les dessine en pointillés.' },
            { q: 'Un cône de révolution est posé sur une table. En perspective cavalière, quelle figure dessine-t-on pour sa base ?', good: 'Un ovale aplati', bad: ['Un cercle', 'Un carré', 'Un triangle'], h1: 'La base est un disque horizontal, vu en biais.', h2: 'Vu en biais, un disque paraît écrasé : sa largeur reste égale au diamètre, mais sa profondeur est réduite.', sol: 'La base est un disque horizontal, vu en biais : sa largeur est le diamètre en vraie grandeur et sa profondeur est réduite.\n**Conclusion :** on dessine un ovale aplati, dont la moitié arrière est en pointillés.' },
            { q: 'Le sommet d\'une pyramide à base carrée est à la verticale du centre de sa base. Sur un dessin en perspective cavalière, où placer le pied de la hauteur ?', good: 'À l\'intersection des diagonales de la base', bad: ['Au milieu d\'un côté de la base', 'Sur un sommet de la base', 'À l\'extérieur de la base'], h1: 'Le pied de la hauteur est ici le centre de la base. Comment retrouver le centre d\'un carré sur le dessin ?', h2: 'La base est dessinée comme un parallélogramme. Le centre d\'un parallélogramme est le milieu de ses diagonales.', sol: 'Le pied de la hauteur est le centre de la base. Dessinée en perspective, la base est un parallélogramme, et son centre est le point où se coupent ses diagonales.\n**Conclusion :** on place le pied de la hauteur à l\'intersection des diagonales de la base.' },
            { q: 'En perspective cavalière, comment sont dessinées deux arêtes parallèles d\'un solide ?', good: 'Par deux segments parallèles', bad: ['Par deux segments perpendiculaires', 'Par deux segments sécants', 'Par deux segments confondus'], h1: 'Pense à ce que tu sais sur les fuyantes.', h2: 'Toutes les fuyantes ont la même direction : la perspective cavalière conserve cette propriété pour toutes les arêtes.', sol: 'La perspective cavalière conserve le parallélisme : les fuyantes sont toutes parallèles, comme les arêtes qu\'elles représentent.\n**Conclusion :** deux arêtes parallèles sont dessinées par deux segments parallèles.' }
          ]);
          return this._h4_mcq('4G4', t, {
            title: 'Représenter un solide en perspective',
            statement: it.q,
            hint1: it.h1,
            hint2: it.h2,
            solution: it.sol,
            _v: { k: '4G4.perspQ', good: it.good }
          }, it.good, it.bad);
        },
        () => {
          const [n, d] = this.randChoice([[2, 1], [3, 1], [4, 1], [5, 1], [1, 2], [1, 3], [3, 2], [2, 3], [3, 4]]);
          const agr = n > d;
          if (this.randInt(0, 2) === 0) {
            const good = agr ? 'Un agrandissement' : 'Une réduction';
            return this._h4_mcq('4G4', t, {
              title: 'Agrandissement ou réduction ?',
              statement: `On multiplie toutes les longueurs d'une figure par $k = ${kT(n, d)}$.\nQu'obtient-on ?`,
              hint1: 'Compare le rapport $k$ au nombre $1$.',
              hint2: 'Si toutes les longueurs sont multipliées par un nombre plus grand que $1$, la figure grandit ; si ce nombre est compris entre $0$ et $1$, elle rétrécit.',
              solution: `Ici $k = ${kT(n, d)}$ et $k ${agr ? '>' : '<'} 1$.\n**Conclusion :** on obtient ${agr ? 'un agrandissement' : 'une réduction'}.`,
              _v: { k: '4G4.agrNat', n, d }
            }, good, [agr ? 'Une réduction' : 'Un agrandissement', 'Ni l\'un ni l\'autre']);
          }
          const L = d * this.randInt(2, 7);
          const v = L * n / d;
          return Q({
            title: agr ? 'Longueur après un agrandissement' : 'Longueur après une réduction',
            statement: `Une arête d'une pyramide mesure $${L}$ cm. On applique à cette pyramide ${agr ? 'un agrandissement' : 'une réduction'} de rapport $k = ${kT(n, d)}$.\nQuelle est la longueur de l'arête obtenue, en cm ?`,
            answer: String(v),
            hint1: 'Dans un agrandissement ou une réduction, toutes les longueurs sont multipliées par le rapport $k$.',
            hint2: d === 1 ? 'Multiplie la longueur de l\'arête par le rapport.' : `Multiplie $${L}$ par $${kT(n, d)}$ : divise d'abord par le dénominateur, puis multiplie par le numérateur.`,
            solution: `La longueur est multipliée par $k$ : $${L} \\times ${kT(n, d)} = ${v}$.\n**Conclusion :** l'arête obtenue mesure $${v}$ cm.`,
            _v: { k: '4G4.agrLong', L, n, d }
          });
        }
      ],
      2: [
        () => {
          const L = 2 * this.randInt(2, 6), l = 2 * this.randInt(1, 5), h = 2 * this.randInt(1, 5);
          const c = this.randChoice([
            { nom: 'du milieu $M$ de l\'arête $[AB]$', a: 'A', b: 'B', hn: 'Ces deux extrémités sont $A$ et $B$.' },
            { nom: 'du milieu $M$ de l\'arête $[EF]$', a: 'E', b: 'F', hn: 'Ces deux extrémités sont $E$ et $F$.' },
            { nom: 'du milieu $M$ de l\'arête $[DH]$', a: 'D', b: 'H', hn: 'Ces deux extrémités sont $D$ et $H$.' },
            { nom: 'du milieu $M$ de l\'arête $[BF]$', a: 'B', b: 'F', hn: 'Ces deux extrémités sont $B$ et $F$.' },
            { nom: 'du centre $M$ de la face du haut $EFGH$', a: 'E', b: 'G', hn: 'Le centre d\'une face rectangulaire est le milieu d\'une de ses diagonales.' },
            { nom: 'du centre $M$ de la face du bas $ABCD$', a: 'A', b: 'C', hn: 'Le centre d\'une face rectangulaire est le milieu d\'une de ses diagonales.' },
            { nom: 'du centre $M$ de la face avant $ABFE$', a: 'A', b: 'F', hn: 'Le centre d\'une face rectangulaire est le milieu d\'une de ses diagonales.' },
            { nom: 'du centre $M$ du pavé, milieu de la diagonale $[AG]$', a: 'A', b: 'G', hn: 'Ces deux extrémités sont $A$ et $G$.' }
          ]);
          const P = pts(L, l, h), [xa, ya, za] = P[c.a], [xb, yb, zb] = P[c.b];
          const [x, y, z] = [(xa + xb) / 2, (ya + yb) / 2, (za + zb) / 2];
          return Q({
            title: 'Milieu ou centre dans un pavé droit',
            statement: `${pave(L, l, h)}\n\nDonner les coordonnées ${c.nom}, ${ORDRE}.`,
            answer: `(${x};${y};${z})`,
            hint1: 'Chaque coordonnée du milieu d\'un segment est la moyenne des coordonnées correspondantes de ses deux extrémités.',
            hint2: `${c.hn} Écris leurs coordonnées, puis fais la moyenne axe par axe.`,
            solution: `Extrémités : $${c.a}(${xa} ; ${ya} ; ${za})$ et $${c.b}(${xb} ; ${yb} ; ${zb})$.\nMoyennes : $\\dfrac{${xa} + ${xb}}{2} = ${x}$, $\\dfrac{${ya} + ${yb}}{2} = ${y}$ et $\\dfrac{${za} + ${zb}}{2} = ${z}$.\n**Conclusion :** $M(${x} ; ${y} ; ${z})$.`,
            _v: { k: '4G4.repMilieu', L, l, h, a: c.a, b: c.b }
          });
        },
        () => {
          const [n, d] = this.randChoice([[2, 1], [3, 1], [4, 1], [3, 2], [5, 2], [1, 2], [1, 3], [2, 3], [3, 4]]);
          const a = d * this.randInt(2, 8), b = a * n / d, agr = n > d;
          const ctx = this.randChoice(['la hauteur d\'une pyramide', 'le rayon de la base d\'un cône', 'un côté d\'un triangle', 'une arête d\'un solide']);
          return Q({
            title: 'Trouver le rapport',
            statement: `Lors ${agr ? 'd\'un agrandissement' : 'd\'une réduction'}, ${ctx} passe de $${a}$ cm à $${b}$ cm.\nQuel est le rapport $k$ de ${agr ? 'cet agrandissement' : 'cette réduction'} ? (Donner un nombre entier ou une fraction.)`,
            answer: kA(n, d),
            hint1: 'Le rapport est le quotient de la longueur obtenue par la longueur de départ.',
            hint2: `Écris le quotient $\\dfrac{${b}}{${a}}$, puis simplifie-le.`,
            solution: `$k = \\dfrac{\\text{longueur obtenue}}{\\text{longueur de départ}} = \\dfrac{${b}}{${a}} = ${kT(n, d)}$.\n**Conclusion :** le rapport vaut $${kT(n, d)}$${agr ? ', et $k > 1$ : c\'est bien un agrandissement' : ', et $k < 1$ : c\'est bien une réduction'}.`,
            _v: { k: '4G4.agrRapport', a, b }
          });
        },
        () => {
          const [n, d] = this.randChoice([[2, 1], [3, 1], [4, 1], [5, 1], [1, 2], [3, 2], [1, 3], [2, 3]]);
          const A = d * d * this.randInt(1, 9), v = A * n * n / (d * d), agr = n > d;
          return Q({
            title: 'Effet sur une aire',
            statement: `La base d'une pyramide a une aire de $${A}$ cm². On applique à cette pyramide ${agr ? 'un agrandissement' : 'une réduction'} de rapport $k = ${kT(n, d)}$.\nQuelle est l'aire de la nouvelle base, en cm² ?`,
            answer: String(v),
            hint1: 'Une aire n\'est pas multipliée par $k$, mais par $k^2$.',
            hint2: `Calcule d'abord $${puis(n, d, 2)}$, puis multiplie l'aire par ce nombre.`,
            solution: `Une aire est multipliée par $k^2$ : $${A} \\times ${puis(n, d, 2)} = ${A} \\times ${kT(n * n, d * d)} = ${v}$.\n**Conclusion :** la nouvelle base a une aire de $${v}$ cm².`,
            _v: { k: '4G4.agrAire', A, n, d }
          });
        },
        () => {
          let r, g;
          do { r = this.randInt(2, 12); g = this.randInt(r + 1, 20); } while ((360 * r) % g !== 0);
          const a = 360 * r / g;
          return Q({
            title: 'Angle du secteur d\'un cône',
            statement: `${COTE} a pour rayon de base $${r}$ cm et pour génératrice $${g}$ cm.\nQuelle est la mesure, en degrés, de l'angle au centre du secteur circulaire de son patron ?`,
            answer: String(a),
            hint1: ANGLE,
            hint2: `Ici, $\\dfrac{r}{g} = \\dfrac{${r}}{${g}}$. Multiplie cette fraction par $360$ en simplifiant si possible.`,
            solution: `$\\alpha = 360^\\circ \\times \\dfrac{${r}}{${g}} = ${a}^\\circ$.\n**Conclusion :** l'angle du secteur mesure $${a}^\\circ$.`,
            _v: { k: '4G4.patAngle', r, g }
          });
        },
        () => {
          const c = this.randChoice([0.5, 0.5, 0.6, 0.7, 0.8]);
          const l = c === 0.5 ? this.randChoice([4, 5, 6, 7, 9, 12]) : this.randChoice([5, 10, 15, 20]);
          const L = l + this.randInt(2, 8), h = this.randInt(4, 12);
          const vert = this.randInt(0, 3) === 0;
          const v = vert ? h : Math.round(l * c * 10) / 10;
          return Q({
            title: 'Longueur sur un dessin en perspective',
            statement: `On dessine en perspective cavalière une pyramide à base rectangulaire, de longueur $${L}$ cm, de largeur $${l}$ cm et de hauteur $${h}$ cm. La longueur de la base est dessinée de face, en vraie grandeur. La largeur est sur une fuyante, avec un coefficient de réduction de $${fd(c)}$.\n${vert ? 'Quelle est, sur le dessin, la longueur du segment qui représente la **hauteur** de la pyramide, en cm ?' : 'Quelle est, sur le dessin, la longueur du segment qui représente la **largeur** de la base, en cm ?'}`,
            answer: txt(v),
            hint1: 'Une longueur verticale ou placée de face reste en vraie grandeur ; une longueur placée sur une fuyante est multipliée par le coefficient de réduction.',
            hint2: vert ? 'La hauteur de la pyramide est verticale : demande-toi si le coefficient s\'applique.' : `La largeur est sur une fuyante : multiplie-la par $${fd(c)}$.`,
            solution: vert ? `La hauteur est verticale, donc dessinée en vraie grandeur.\n**Conclusion :** sur le dessin, elle mesure $${h}$ cm.` : `La largeur est sur une fuyante : $${l} \\times ${fd(c)} = ${fd(v)}$.\n**Conclusion :** sur le dessin, elle mesure $${fd(v)}$ cm.`,
            _v: { k: '4G4.fuyante', l, c, h, vert }
          });
        }
      ],
      3: [
        () => {
          const [r, h, g, ex] = this.randChoice([...TRIPLES.map(x => [...x, true]), [5, 12, 13, false], [12, 5, 13, false], [8, 15, 17, false], [7, 24, 25, false]]);
          const a = 360 * r / g, v = Math.round(a);
          return Q({
            title: 'Angle du secteur à partir du rayon et de la hauteur',
            statement: `${COTE} a pour rayon de base $${r}$ cm et pour hauteur $${h}$ cm.\nCalculer la mesure, en degrés, de l'angle au centre du secteur circulaire de son patron${ex ? '' : ', arrondie au degré'}.`,
            answer: String(v),
            hint1: 'Il te faut d\'abord la génératrice : le rayon, la hauteur et la génératrice forment un triangle rectangle.',
            hint2: 'Avec Pythagore, $g^2 = r^2 + h^2$. L\'angle vaut ensuite $\\alpha = 360^\\circ \\times \\dfrac{r}{g}$.',
            solution: `**Génératrice.** $g^2 = ${r}^2 + ${h}^2 = ${r * r} + ${h * h} = ${g * g}$, donc $g = ${g}$ cm.\n**Angle.** $\\alpha = 360^\\circ \\times \\dfrac{${r}}{${g}} ${ex ? '=' : '\\approx'} ${v}^\\circ$.\n**Conclusion :** l'angle du secteur mesure ${ex ? '' : 'environ '}$${v}^\\circ$.`,
            _v: { k: '4G4.patGAngle', r, h, g, ex }
          });
        },
        () => {
          const [c, a, f] = this.randChoice([[6, 5, 4], [12, 10, 8], [18, 15, 12], [24, 20, 16], [30, 25, 20], [10, 13, 12], [20, 26, 24], [16, 17, 15], [14, 25, 24]]);
          const lat = 2 * c * f, tot = c * c + lat, late = this.randInt(0, 2) === 0;
          return Q({
            title: 'Aire du patron d\'une pyramide',
            statement: `Une pyramide a pour base un carré de côté $${c}$ cm. Ses quatre faces latérales sont des triangles isocèles identiques, dont les deux côtés égaux mesurent $${a}$ cm.\nCalculer ${late ? 'l\'aire totale des quatre faces latérales' : 'l\'aire totale du patron de cette pyramide'}, en cm².`,
            answer: String(late ? lat : tot),
            hint1: 'Pour l\'aire d\'un triangle, il te manque sa hauteur : utilise Pythagore dans la moitié du triangle isocèle.',
            hint2: `La hauteur issue du sommet principal coupe le côté de $${c}$ cm en son milieu. Elle forme un triangle rectangle d'hypoténuse $${a}$ cm.`,
            solution: `**Hauteur d'une face.** $h^2 = ${a}^2 - ${c / 2}^2 = ${a * a} - ${c * c / 4} = ${f * f}$, donc $h = ${f}$ cm.\n**Aire d'une face.** $\\dfrac{${c} \\times ${f}}{2} = ${c * f / 2}$ cm².\n**Faces latérales.** $4 \\times ${c * f / 2} = ${lat}$ cm².${late ? '' : `\n**Base.** $${c}^2 = ${c * c}$ cm².`}\n**Conclusion :** l'aire ${late ? 'des faces latérales' : 'du patron'} vaut $${late ? lat : tot}$ cm².`,
            _v: { k: '4G4.patPyrAire', c, f, late }
          });
        },
        () => {
          const [n, d] = this.randChoice([[2, 1], [3, 1], [1, 2], [3, 2], [1, 3], [2, 3]]);
          const m = this.randInt(2, 9);
          const V = d === 1 ? this.randInt(4, 30) : d * d * d * m;
          const v = V * n * n * n / (d * d * d), agr = n > d;
          return Q({
            title: 'Effet sur un volume',
            statement: `Une pyramide a un volume de $${V}$ cm³. On multiplie toutes ses longueurs par $k = ${kT(n, d)}$.\nQuel est le volume de la pyramide obtenue, en cm³ ?`,
            answer: String(v),
            hint1: 'Quand les longueurs sont multipliées par $k$, un volume est multiplié par $k^3$.',
            hint2: `Calcule d'abord $${puis(n, d, 3)}$, puis multiplie le volume par ce nombre.`,
            solution: `Un volume est multiplié par $k^3$ : $${V} \\times ${puis(n, d, 3)} = ${V} \\times ${kT(n * n * n, d * d * d)} = ${v}$.\n**Conclusion :** ${agr ? 'la pyramide agrandie' : 'la pyramide réduite'} a un volume de $${v}$ cm³.`,
            _v: { k: '4G4.agrVol', V, n, d }
          });
        },
        () => {
          let L, l, h;
          do { [L, l, h] = dims(); } while ((L * l * h) % 3 !== 0);
          const S = this.randChoice(['E', 'F', 'G', 'H']);
          const v = L * l * h / 3;
          return Q({
            title: 'Pyramide dans un pavé repéré',
            statement: `${paveG(L, l, h)}\n\nCalculer le volume de la pyramide de sommet $${S}$ et de base $ABCD$.`,
            answer: String(v),
            hint1: 'Les coordonnées de $G$ donnent les trois dimensions du pavé.',
            hint2: 'La base est le rectangle $ABCD$, et la hauteur de la pyramide est l\'altitude de son sommet. Utilise ensuite $\\mathcal{V} = \\frac{1}{3} \\times \\mathcal{B} \\times h$.',
            solution: `Les coordonnées de $G$ donnent $AB = ${L}$, $AD = ${l}$ et $AE = ${h}$.\nBase : $${L} \\times ${l} = ${L * l}$. Hauteur : l'altitude de $${S}$, soit $${h}$.\n$\\mathcal{V} = \\dfrac{${L * l} \\times ${h}}{3} = ${v}$.\n**Conclusion :** le volume de la pyramide vaut $${v}$.`,
            _v: { k: '4G4.repVol', L, l, h }
          });
        }
      ],
      4: [
        () => {
          const [n, d] = this.randChoice([[2, 1], [3, 1], [4, 1], [1, 2], [1, 3], [2, 3], [3, 2]]);
          const m = this.randInt(2, 6), V1 = d * d * d * m, V2 = n * n * n * m, agr = n > d;
          return Q({
            title: 'Défi : retrouver le rapport à partir des volumes',
            statement: `Une pyramide a un volume de $${V1}$ cm³. Après ${agr ? 'un agrandissement' : 'une réduction'}, son volume est de $${V2}$ cm³.\n**Quel est le rapport $k$ de ${agr ? 'cet agrandissement' : 'cette réduction'} ?** (Donner un nombre entier ou une fraction.)`,
            answer: kA(n, d),
            hint1: 'Les volumes sont multipliés par $k^3$ : commence par calculer $k^3$ à partir des deux volumes.',
            hint2: `Simplifie le quotient $\\dfrac{${V2}}{${V1}}$, puis cherche un nombre dont le cube donne ce résultat.`,
            solution: `$k^3 = \\dfrac{${V2}}{${V1}} = ${kT(n * n * n, d * d * d)}$.\nOr $${puis(n, d, 3)} = ${kT(n * n * n, d * d * d)}$.\n**Conclusion :** $k = ${kT(n, d)}$.`,
            _v: { k: '4G4.agrK', V1, V2 }
          });
        },
        () => {
          const [n, d] = this.randChoice([[1, 2], [1, 3], [2, 3]]);
          const m = this.randInt(2, 9), V = d * d * d * m, p = n * n * n * m, v = V - p;
          return Q({
            title: 'Pour aller plus loin : volume d\'un tronc de pyramide',
            statement: `**Pour aller plus loin** (section d'une pyramide par un plan parallèle à sa base, notion étudiée en 3e).\nUne pyramide a un volume de $${V}$ cm³. On la coupe par un plan parallèle à sa base : la petite pyramide enlevée au sommet est une réduction de la pyramide de départ, de rapport $k = ${kT(n, d)}$.\n**Quel est le volume du morceau restant, en cm³ ?**`,
            answer: String(v),
            hint1: 'Calcule d\'abord le volume de la petite pyramide, puis retranche-le du volume de départ.',
            hint2: `Le volume de la petite pyramide est égal à $${V} \\times ${puis(n, d, 3)}$.`,
            solution: `**Petite pyramide.** $${V} \\times ${puis(n, d, 3)} = ${V} \\times ${kT(n * n * n, d * d * d)} = ${p}$ cm³.\n**Morceau restant.** $${V} - ${p} = ${v}$ cm³.\n**Conclusion :** le morceau restant a un volume de $${v}$ cm³.`,
            _v: { k: '4G4.tronc', V, n, d }
          });
        },
        () => {
          const [r, h, g] = this.randChoice(TRIPLES);
          const a = 360 * r / g, n = r * r * h / 3;
          return Q({
            title: 'Défi : retrouver un cône à partir de son patron',
            statement: `Le patron d'un cône de révolution est formé d'un disque et d'un secteur circulaire de rayon $${g}$ cm et d'angle $${a}^\\circ$.\n**Déterminer la valeur exacte du volume de ce cône sous la forme $n\\pi$ cm³ (saisir le nombre $n$).**`,
            answer: String(n),
            hint1: 'L\'angle du secteur donne le rayon de la base, car $\\dfrac{\\alpha}{360^\\circ} = \\dfrac{r}{g}$. Cherche ensuite la hauteur.',
            hint2: 'Le rayon, la hauteur et la génératrice forment un triangle rectangle dont l\'hypoténuse est $g$ : $h^2 = g^2 - r^2$. Termine avec $\\mathcal{V} = \\frac{1}{3} \\pi r^2 h$.',
            solution: `**Rayon.** $\\dfrac{r}{${g}} = \\dfrac{${a}}{360}$, donc $r = ${g} \\times \\dfrac{${a}}{360} = ${r}$ cm.\n**Hauteur.** $h^2 = ${g}^2 - ${r}^2 = ${g * g} - ${r * r} = ${h * h}$, donc $h = ${h}$ cm.\n**Volume.** $\\mathcal{V} = \\dfrac{\\pi \\times ${r}^2 \\times ${h}}{3} = ${n}\\pi$ cm³.\n**Conclusion :** $n = ${n}$.`,
            _v: { k: '4G4.patInverse', r, h }
          });
        },
        () => {
          const [L, l, h] = this.shuffle(this.randChoice([[2, 3, 6], [1, 2, 2], [1, 4, 8], [4, 4, 7], [2, 6, 9], [6, 6, 7], [3, 4, 12], [2, 5, 14], [2, 10, 11], [8, 9, 12], [1, 12, 12]]));
          const q = L * L + l * l, d = Math.sqrt(q + h * h);
          return Q({
            title: 'Défi : longueur de la grande diagonale',
            statement: `${paveG(L, l, h)} On admet que les triangles $ABC$ et $ACG$ sont rectangles, respectivement en $B$ et en $C$.\n\n**Calculer la longueur $AG$.**`,
            answer: String(d),
            hint1: 'Procède en deux temps : calcule d\'abord $AC$ dans la face du bas, puis $AG$ dans le triangle rectangle en $C$.',
            hint2: 'Avec Pythagore : $AC^2 = AB^2 + BC^2$, puis $AG^2 = AC^2 + CG^2$. Inutile de calculer $AC$ sous forme décimale : garde $AC^2$.',
            solution: `Les coordonnées de $G$ donnent $AB = ${L}$, $BC = ${l}$ et $CG = ${h}$.\n$AC^2 = ${L}^2 + ${l}^2 = ${q}$.\n$AG^2 = AC^2 + CG^2 = ${q} + ${h}^2 = ${q + h * h}$, donc $AG = \\sqrt{${q + h * h}} = ${d}$.\n**Conclusion :** $AG = ${d}$.`,
            _v: { k: '4G4.repDiag', L, l, h }
          });
        }
      ]
    };
    return T[t];
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_4G4() {
      const c = rnd(3, 9), h = 3 * rnd(2, 5), B = c * c;
      return {
        type: 'relations', sujet: 'volume d\'une pyramide', intro: `Une pyramide de hauteur $${h}$ cm a pour base un carré de côté $${c}$ cm. ${nom()} calcule son volume.`, fausse: 2, v: { B, V: B * h / 3 },
        lignes: [{ t: `L'aire de la base est $B = ${c} \\times ${c} = ${B}$ cm².`, c: `B = ${B}` }, { t: `Le volume est $V = B \\times h = ${B} \\times ${h}$.`, c: `V = ${B}*${h}` }, { t: `$V = ${B * h}$ cm³`, c: `V = ${B * h}` }],
        pourquoi: '$B \\times h$ est le volume du **prisme** de même base et de même hauteur. La pyramide en occupe le tiers.',
        correction: `$V = ${fr(1, 3)} \\times ${B} \\times ${h} = ${B * h / 3}$ cm³.`,
        demande: 'Quel est le volume, en cm³ ?', reponse: B * h / 3, cible: 'V',
        indice: 'Compare la pyramide avec la boîte qui la contient juste.', indice2: 'La formule du volume d\'une pyramide comporte un coefficient $\\frac{1}{3}$.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4G4"] = "004ebf";

// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
gen_capes_15(t) {
    if (this._cp_static()) return null;
    const C = 'capes-15';
    const binom = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
    if (t === 1) {
      const n = this.randInt(3, 12); const k = this.randInt(2, Math.min(5, n));
      const br15 = this.randInt(0, 2);
      if (br15 === 2) {
        const m = this.randInt(4, 10), kind = this.randInt(0, 2);
        const E = `\\{1, 2, \\dots, ${m}\\}`;
        const q = kind === 0 ? `Combien l'ensemble $E = ${E}$ possède-t-il de parties (en comptant $\\varnothing$ et $E$) ?`
          : kind === 1 ? `Combien de parties de $E = ${E}$ contiennent l'élément $1$ ?`
            : `Combien de parties de $E = ${E}$ contiennent l'élément $1$ mais pas l'élément $2$ ?`;
        const e = m - kind;
        return this.makeExact(C, 1, 'Nombre de parties d\'un ensemble',
          'Dénombrer des parties à l\'aide du principe multiplicatif',
          q,
          String(2 ** e),
          'Pour construire une partie, tu décides pour chaque élément s\'il y appartient ou non : deux possibilités par élément.',
          kind === 0 ? `Il y a $${m}$ éléments, chacun offrant $2$ choix.` : kind === 1 ? `L'élément $1$ est imposé : seuls les $${m - 1}$ autres éléments offrent $2$ choix.` : `Les éléments $1$ et $2$ sont fixés : seuls les $${m - 2}$ autres éléments offrent $2$ choix.`,
          kind === 0 ? `Par le principe multiplicatif, $E$ possède $2^{${m}} = ${2 ** m}$ parties.`
            : kind === 1 ? `Une telle partie s'écrit $\\{1\\} \\cup B$ avec $B$ partie quelconque de $\\{2, \\dots, ${m}\\}$ : il y en a $2^{${m - 1}} = ${2 ** (m - 1)}$.`
              : `Une telle partie s'écrit $\\{1\\} \\cup B$ avec $B$ partie quelconque de $\\{3, \\dots, ${m}\\}$ : il y en a $2^{${m - 2}} = ${2 ** (m - 2)}$.`,
          { instruction: 'Saisir un nombre entier.' });
      }
      if (br15 === 1) {
        return this.makeExact(C, 1, 'Nombre de k-uplets',
          'Appliquer le principe multiplicatif',
          `Un code est formé de $${k}$ symboles choisis parmi $${n}$ symboles distincts, les répétitions étant autorisées et l'ordre comptant. Combien de codes peut-on former ?`,
          String(n ** k),
          'Pour chaque position, compter le nombre de choix possibles.',
          `Chaque position offre $${n}$ choix.`,
          `Il s'agit de $${k}$-uplets d'un ensemble à $${n}$ éléments : $${n}^{${k}} = ${n ** k}$ codes.`);
      }
      let A = 1; for (let i = 0; i < k; i++) A *= n - i;
      return this.makeExact(C, 1, 'Classements et arrangements',
        'Dénombrer des $k$-uplets d\'éléments distincts',
        `$${n}$ concurrents participent à une course. Combien y a-t-il de classements possibles des $${k}$ premiers (sans ex aequo) ?`,
        String(A),
        'L\'ordre compte et un concurrent ne peut occuper qu\'une seule place.',
        `Il y a $${n}$ choix pour la première place, puis $${n - 1}$ pour la deuxième.`,
        `On compte les $${k}$-uplets d'éléments distincts : $${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')} = ${A}$.`);
    }
    if (t === 2) {
      if (this.randInt(0, 1)) {
        const n = this.randInt(5, 20); const k = this.randInt(2, Math.min(5, n - 1));
        return this.makeExact(C, 2, 'Nombre de combinaisons',
          'Dénombrer des parties à $k$ éléments',
          `De combien de façons peut-on choisir un groupe de $${k}$ personnes parmi $${n}$ (l'ordre ne compte pas) ?`,
          String(binom(n, k)),
          'L\'ordre ne compte pas et il n\'y a pas de répétition : on dénombre des parties.',
          `$\\binom{n}{k} = \\frac{n!}{k!\\,(n - k)!}$.`,
          `$\\binom{${n}}{${k}} = \\frac{${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')}}{${k}!} = ${binom(n, k)}$.`);
      }
      const f = this.randInt(3, 10); const h = this.randInt(3, 10); const k = this.randInt(3, 5); const j = this.randInt(1, k - 1);
      const res = binom(f, j) * binom(h, k - j);
      return this.makeExact(C, 2, 'Comité avec contrainte',
        'Combiner principe multiplicatif et combinaisons',
        `Une association compte $${f}$ femmes et $${h}$ hommes. Combien de comités de $${k}$ personnes comportant exactement $${j}$ femme${j > 1 ? 's' : ''} peut-on former ?`,
        String(res),
        'Choisir séparément les femmes et les hommes, puis appliquer le principe multiplicatif.',
        `Il faut choisir $${k - j}$ homme${k - j > 1 ? 's' : ''} parmi $${h}$.`,
        `$\\binom{${f}}{${j}} \\times \\binom{${h}}{${k - j}} = ${binom(f, j)} \\times ${binom(h, k - j)} = ${res}$.`);
    }
    if (t === 3) {
      if (Math.random() < 0.4) {
        const w = this.randChoice(['ANANAS', 'BANANE', 'PAPAYE', 'TOMATE', 'CERCLE', 'ENTIER', 'MATHS', 'RADAR', 'NOMBRE', 'PARALLELE', 'COLLEGE', 'SOMME', 'CARRE', 'DIVISEUR', 'POLYGONE', 'ENSEMBLE', 'PARABOLE', 'ELLIPSE', 'RECTANGLE', 'TANGENTE', 'ADDITION', 'FRACTION', 'VECTEUR', 'DROITE', 'MEDIANE', 'MOYENNE', 'PYRAMIDE', 'CYLINDRE', 'SECANTE', 'SOMMET', 'ALGEBRE', 'PREMIER', 'RACINE', 'PUISSANCE', 'LOSANGE', 'TRAPEZE', 'HAUTEUR', 'PRISME', 'ARETE', 'CENTRE']);
        const cnt = {}; for (const ch of w) cnt[ch] = (cnt[ch] || 0) + 1;
        const rep = Object.values(cnt).filter((v) => v > 1);
        let res = this._cp_fact(w.length); for (const v of rep) res /= this._cp_fact(v);
        const repTxt = Object.entries(cnt).filter(([, v]) => v > 1).map(([c, v]) => `${v} lettres ${c}`).join(', ');
        return this.makeExact(C, 3, 'Anagrammes',
          'Dénombrer des permutations avec répétitions',
          `Combien le mot ${w} possède-t-il d'anagrammes (ayant un sens ou non, le mot lui-même compris) ?`,
          String(res),
          'Compter les rangements des lettres comme si elles étaient distinctes, puis tenir compte des lettres identiques.',
          `Le mot comporte $${w.length}$ lettres${rep.length ? ', dont certaines répétées' : ', toutes distinctes'}.`,
          `${rep.length ? `Le mot comporte ${repTxt}. ` : ''}Le nombre d'anagrammes est $${rep.length ? `\\frac{${w.length}!}{${rep.map((v) => `${v}!`).join('\\,')}}` : `${w.length}!`} = ${res}$.`);
      }
      const p = this.randInt(2, 12); const q = this.randInt(2, 10);
      return this.makeExact(C, 3, 'Chemins dans un quadrillage',
        'Coder un chemin par un mot et dénombrer',
        `Dans un quadrillage, on va du point $(0 ; 0)$ au point $(${p} ; ${q})$ par des pas unitaires vers la droite ou vers le haut. Combien y a-t-il de chemins ?`,
        String(binom(p + q, q)),
        'Un chemin est une suite de pas « droite » et « haut » ; il est déterminé par la position des pas « haut ».',
        `Un chemin comporte $${p + q}$ pas, dont $${q}$ vers le haut.`,
        `On choisit les positions des $${q}$ pas vers le haut parmi les $${p + q}$ pas : $\\binom{${p + q}}{${q}} = ${binom(p + q, q)}$ chemins.`);
    }
    if (this.randInt(0, 1)) {
      const n = this.randInt(4, 8); const k = this.randInt(2, n - 2);
      const a = this.randChoice([1, 2, 3, -1, -2]); const b = this.randChoice([1, 2, 3, -1, -2, -3]);
      const coef = binom(n, k) * a ** k * b ** (n - k);
      const ax = a === 1 ? 'x' : a === -1 ? '-x' : `${a}x`;
      return this.makeExact(C, 4, 'Coefficient d\'un développement',
        'Appliquer la formule du binôme',
        `Quel est le coefficient de $x^{${k}}$ dans le développement de $(${ax} ${b > 0 ? '+' : '-'} ${Math.abs(b)})^{${n}}$ ?`,
        String(coef),
        'Formule du binôme : $(u + v)^n = \\sum_{k=0}^{n}\\binom{n}{k}u^kv^{n-k}$.',
        `Le terme en $x^{${k}}$ est $\\binom{${n}}{${k}}${a === 1 ? 'x' : `(${ax})`}^{${k}} \\times ${this.paren(b)}^{${n - k}}$.`,
        `$\\binom{${n}}{${k}} \\times ${this.paren(a)}^{${k}} \\times ${this.paren(b)}^{${n - k}} = ${binom(n, k)} \\times ${this.paren(a ** k)} \\times ${this.paren(b ** (n - k))} = ${coef}$.`);
    }
    const f = this.randInt(3, 9); const h = this.randInt(3, 9); const k = this.randInt(3, Math.min(5, h));
    const res = binom(f + h, k) - binom(h, k);
    return this.makeExact(C, 4, 'Au moins un élément d\'une catégorie',
      'Passer au complémentaire dans un dénombrement',
      `Une classe compte $${f}$ filles et $${h}$ garçons. Combien de groupes de $${k}$ élèves comportant au moins une fille peut-on former ?`,
      String(res),
      'Dénombrer plutôt le complémentaire : les groupes sans aucune fille.',
      `Il y a $\\binom{${f + h}}{${k}}$ groupes au total.`,
      `$\\binom{${f + h}}{${k}} - \\binom{${h}}{${k}} = ${binom(f + h, k)} - ${binom(h, k)} = ${res}$. Additionner des cas « choisir une fille puis le reste » compterait plusieurs fois les mêmes groupes.`);
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["capes-15"] = "263852";

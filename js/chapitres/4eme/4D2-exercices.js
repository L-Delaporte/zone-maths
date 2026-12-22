// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate4D2(tier = 1, mastery = 0) {
    return this._h4_run('4D2', tier, mastery);
  },
_h4_apl4D2(q) {
    const t = String(q.title).replace(/\s*\(4ème\)\s*$/, '').replace(/^Défi\s*:\s*/, '').replace(/ : /g, ', ');
    q.title = 'Pour aller plus loin : ' + t.charAt(0).toLowerCase() + t.slice(1);
    q.statement = '**Pour aller plus loin** (deux épreuves).\n' + q.statement;
    return q;
  },
_h4_base4D2(tier = 1, mastery = 0) {
    const q = this._h4_baseCore4D2(tier, mastery);
    return this.resolveTier(tier) >= 3 ? this._h4_apl4D2(q) : q;
  },
_h4_baseCore4D2(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const vtype = this.randChoice(['contrary_dec', 'contrary_frac', 'sum_probs']);
      if (vtype === 'contrary_dec') {
        const pStep = this.randInt(1, 19);
        const p = +(pStep * 0.05).toFixed(2);
        const ans = +(1 - p).toFixed(2);
        return {
          chapterId: '4D2',
          tier: 1,
          title: "Calcul de l'événement contraire (4ème)",
          statement: `La probabilité d'un événement $A$ est $P(A) = ${p}$.\n**Quelle est la probabilité de l'événement contraire $\\bar{A}$ ?**`,
          type: "exact",
          answer: this.formatDecimal(ans, { text: true }),
          hint1: "Formule fondamentale : $P(\\bar{A}) = 1 - P(A)$.",
          solution: `$$P(\\bar{A}) = 1 - ${p} = ${ans}$$`
        };
      } else if (vtype === 'contrary_frac') {
        const den = this.randInt(3, 15);
        const num = this.randInt(1, den - 1);
        const ansNum = den - num;
        const [sN, sD] = this.simplifyFraction(ansNum, den);
        const ans = sD === 1 ? `${sN}` : `${sN}/${sD}`;
        const needSimp = (sN !== ansNum || sD !== den);
        return {
          chapterId: '4D2',
          tier: 1,
          title: "Événement contraire sous forme de fraction (4ème)",
          statement: `La probabilité d'un événement $E$ est $P(E) = \\frac{${num}}{${den}}$.\n**Quelle est la probabilité de l'événement contraire $\\bar{E}$ ?**\n*(Réponse sous forme de fraction)*`,
          type: "exact",
          answer: ans,
          hint1: `Calcule $1 - \\frac{${num}}{${den}} = \\frac{${den}}{${den}} - \\frac{${num}}{${den}}$.`,
          solution: needSimp
            ? `$$P(\\bar{E}) = 1 - \\frac{${num}}{${den}} = \\frac{${den} - ${num}}{${den}} = \\frac{${ansNum}}{${den}} = ${this.formatFraction(ansNum, den)}$$`
            : `$$P(\\bar{E}) = 1 - \\frac{${num}}{${den}} = \\frac{${den} - ${num}}{${den}} = \\frac{${ansNum}}{${den}}$$`
        };
      } else {
        const n = this.randInt(3, 20), q = this.randChoice(['sum', 'sum', 'each']);
        const ctx = this.randChoice([
          `On lance un dé équilibré à $${n}$ faces numérotées de 1 à $${n}$.`,
          `Une roue est partagée en $${n}$ secteurs identiques, numérotés de 1 à $${n}$ ; on la fait tourner.`,
          `Une urne contient $${n}$ boules indiscernables au toucher, numérotées de 1 à $${n}$ ; on en tire une au hasard.`,
          `On écrit les prénoms de $${n}$ amis sur des papiers identiques et on en tire un au sort.`
        ]);
        const fr1 = `1/${n}`;
        const [ans, bad] = q === 'sum' ? ['1', ['0', '100', String(n), fr1]] : [fr1, ['1', String(n), `1/${n - 1}`, '1/2']];
        const opts = this.shuffle([ans, ...this.shuffle(bad.filter((x, i, l) => x !== ans && l.indexOf(x) === i)).slice(0, 3)]);
        return {
          chapterId: '4D2',
          tier: 1,
          title: q === 'sum' ? "Somme des probabilités de toutes les issues (4ème)" : "Probabilité d'une issue en situation d'équiprobabilité (4ème)",
          statement: q === 'sum' ? `${ctx}\n**Que vaut la somme des probabilités de toutes les issues possibles de cette expérience ?**` : `${ctx}\nToutes les issues ont la même probabilité.\n**Quelle est la probabilité de chacune des issues ?**`,
          type: "mcq",
          options: opts,
          answer: ans,
          correctIndex: opts.indexOf(ans),
          hint1: q === 'sum' ? 'Il est certain que l\'une des issues se produira : quelle est la probabilité d\'un événement certain ?' : 'Les probabilités de toutes les issues ont pour somme 1 et elles sont toutes égales.',
          hint2: 'Une probabilité est comprise entre 0 et 1 ; la somme des probabilités de toutes les issues d\'une expérience vaut 1 (événement certain).',
          solution: q === 'sum'
            ? `L'événement « obtenir l'une des $${n}$ issues » est certain : la somme des probabilités de toutes les issues vaut toujours **1** (et non le nombre d'issues, ni 100 : 100 % correspond à 1).`
            : `Les $${n}$ issues sont équiprobables et leurs probabilités ont pour somme 1, donc chacune a pour probabilité $\\frac{1}{${n}}$.`,
          _v: { k: '4D2.sum', q, n }
        };
      }
    } else if (t === 2) {
      const vtype = this.randChoice(['lottery_loss', 'not_red_urn', 'die_not_value']);
      if (vtype === 'lottery_loss') {
        const tot = this.randChoice([100, 1000]);
        const gag = tot === 100 ? this.randInt(5, 45) : this.randInt(20, 250);
        const perd = +((tot - gag) / tot).toFixed(3);
        return {
          chapterId: '4D2',
          tier: 2,
          title: "Tirage sans succès (4ème)",
          statement: `Une loterie compte $${tot}$ billets dont $${gag}$ sont gagnants. Quelle est la probabilité de tirer un billet perdant sous forme décimale ?`,
          type: "exact",
          answer: this.formatDecimal(perd, { text: true }),
          hint1: `Il y a $${tot} - ${gag}$ billets perdants sur $${tot}$.`,
          solution: `$$P(\\text{Perdant}) = 1 - \\frac{${gag}}{${tot}} = \\frac{${tot - gag}}{${tot}} = ${perd}$$`
        };
      } else if (vtype === 'not_red_urn') {
        const colors = [
          { name: 'rouges', single: 'rouge', count: this.randInt(2, 8) },
          { name: 'vertes', single: 'verte', count: this.randInt(2, 8) },
          { name: 'bleues', single: 'bleue', count: this.randInt(2, 8) }
        ];
        if (Math.random() < 0.35) {
          colors.push({ name: 'jaunes', single: 'jaune', count: this.randInt(2, 6) });
        }
        const tot = colors.reduce((acc, c) => acc + c.count, 0);
        const targetColor = this.randChoice(colors);
        const notCount = tot - targetColor.count;
        const [sN, sD] = this.simplifyFraction(notCount, tot);
        const ans = `${sN}/${sD}`;
        const descList = colors.map(c => `$${c.count}$ boules ${c.name}`).join(', ');
        return {
          chapterId: '4D2',
          tier: 2,
          title: "Probabilité de ne pas tirer une couleur (4ème)",
          statement: `Une boîte contient ${descList} (soit $${tot}$ boules au total).\n**Quelle est la probabilité de tirer une boule qui NE soit PAS ${targetColor.single} ?**\n*(Réponse sous forme de fraction)*`,
          type: "exact",
          answer: ans,
          hint1: `Les boules non ${targetColor.name} sont au nombre de $${tot} - ${targetColor.count} = ${notCount}$ boules sur $${tot}$.`,
          solution: `$$P(\\text{non ${targetColor.single}}) = \\frac{${tot} - ${targetColor.count}}{${tot}} = \\frac{${notCount}}{${tot}} = ${this.formatFraction(notCount, tot)}$$`
        };
      } else {
        const faces = this.randChoice([6, 8, 10, 12]);
        const target = this.randInt(1, faces);
        const notCount = faces - 1;
        const [sN, sD] = this.simplifyFraction(notCount, faces);
        const ans = `${sN}/${sD}`;
        return {
          chapterId: '4D2',
          tier: 2,
          title: "Ne pas obtenir un résultat donné au dé (4ème)",
          statement: `On lance un dé équilibré à $${faces}$ faces numérotées de 1 à $${faces}$.\n**Quelle est la probabilité de NE PAS obtenir le nombre ${target} ?**\n*(Réponse sous forme de fraction)*`,
          type: "exact",
          answer: ans,
          hint1: `Il y a $${faces} - 1 = ${notCount}$ faces différentes de ${target} sur ${faces} faces au total.`,
          solution: `$$P(\\text{non } ${target}) = 1 - P(${target}) = 1 - \\frac{1}{${faces}} = \\frac{${notCount}}{${faces}} = ${this.formatFraction(notCount, faces)}$$`
        };
      }
    } else if (t === 3) {
      const vtype = this.randChoice(['two_coins', 'coin_and_die']);
      const FR = (a, b) => { const [p, q] = this.simplifyFraction(a, b); return q === 1 ? String(p) : `${p}/${q}`; };
      const ARBRE = 'Dans un arbre de probabilités, la probabilité d\'une issue (un chemin) est le **produit** des probabilités rencontrées sur les branches de ce chemin ; la probabilité d\'un événement est la **somme** des probabilités des chemins qui le réalisent.';
      if (vtype === 'two_coins') {
        const obj = this.randChoice([
          { txt: 'On lance consécutivement deux pièces de monnaie équilibrées.', a: 'Pile', b: 'Face', sa: 'P', sb: 'F' },
          { txt: 'On lance deux fois de suite une pièce de monnaie équilibrée.', a: 'Pile', b: 'Face', sa: 'P', sb: 'F' },
          { txt: 'Un jeton a une face rouge et une face bleue ; on le lance deux fois de suite (chaque face a autant de chances d\'apparaître).', a: 'rouge', b: 'bleu', sa: 'R', sb: 'B' },
          { txt: 'Une roue est partagée en deux secteurs égaux, l\'un blanc et l\'autre noir ; on la fait tourner deux fois.', a: 'blanc', b: 'noir', sa: 'B', sb: 'N' }
        ]);
        const [A, B] = [obj.sa, obj.sb];
        const E = [
          { id: 'aa', txt: `obtenir deux fois « ${obj.a} »`, f: 1, bad: 3 },
          { id: 'bb', txt: `obtenir deux fois « ${obj.b} »`, f: 1, bad: 3 },
          { id: 'ab', txt: `obtenir exactement une fois « ${obj.a} » (dans n'importe quel ordre)`, f: 2, bad: 3 },
          { id: 'a+', txt: `obtenir au moins une fois « ${obj.a} »`, f: 3, bad: 1.5 },
          { id: 'b+', txt: `obtenir au moins une fois « ${obj.b} »`, f: 3, bad: 1.5 },
          { id: 'eq', txt: 'obtenir deux fois le même résultat', f: 2, bad: 1.5 },
          { id: 'ne', txt: 'obtenir deux résultats différents', f: 2, bad: 3 }
        ];
        const ev = this.randChoice(E), ans = FR(ev.f, 4);
        const dal = ev.bad === 3 ? '1/3' : '2/3';
        const opts = this.shuffle([ans, dal, ...this.shuffle(['1/4', '1/2', '3/4'].filter(x => x !== ans)).slice(0, 2)]);
        const paths = [[A, A], [A, B], [B, A], [B, B]];
        const ok = { aa: p => p[0] === A && p[1] === A, bb: p => p[0] === B && p[1] === B, ab: p => p[0] !== p[1], 'a+': p => p.includes(A), 'b+': p => p.includes(B), eq: p => p[0] === p[1], ne: p => p[0] !== p[1] }[ev.id];
        const good = paths.filter(ok).map(p => `(${p[0]} ; ${p[1]})`);
        return {
          chapterId: '4D2',
          tier: 3,
          title: obj.sa === 'P' ? "Deux lancers de pièces (4ème)" : obj.sa === 'R' ? "Deux lancers d'un jeton bicolore (4ème)" : "Deux tours de roue (4ème)",
          statement: `${obj.txt}\n**Quelle est la probabilité d'${ev.txt} ?**`,
          type: "mcq",
          options: opts,
          answer: ans,
          correctIndex: opts.indexOf(ans),
          hint1: 'Dessine l\'arbre des deux lancers : combien y a-t-il de chemins, et lesquels conviennent ?',
          hint2: `${ARBRE} Chaque chemin a ici la même probabilité.`,
          solution: `**Étape 1 (arbre).** Notons ${A} pour « ${obj.a} » et ${B} pour « ${obj.b} ». L'arbre a $4$ chemins équiprobables : $(${A} ; ${A})$, $(${A} ; ${B})$, $(${B} ; ${A})$, $(${B} ; ${B})$, chacun de probabilité $\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$.\n**Étape 2.** Chemins favorables : $${good.join(' ~;~ ')}$, soit $${ev.f}$ chemin${ev.f > 1 ? 's' : ''}.\n**Conclusion :** $P = \\frac{${ev.f}}{4}${ev.f === 2 ? ' = \\frac{1}{2}' : ''}$.\n**Attention :** « ${obj.a} puis ${obj.b} » et « ${obj.b} puis ${obj.a} » sont deux issues distinctes ; compter seulement trois cas (deux « ${obj.a} », deux « ${obj.b} », un de chaque) est faux car ces trois cas ne sont pas équiprobables.`,
          _v: { k: '4D2.pp', id: ev.id }
        };
      } else {
        const n = this.randChoice([4, 6, 8, 10, 12]), side = this.randChoice(['Pile', 'Face']);
        const ty = this.randChoice(['pair', 'impair', 'multiple', 'face', 'sup_eg', 'inf_eg']);
        const m = this.randChoice([3, 4, 5].filter(d => d < n)), s = ty === 'face' ? this.randInt(1, n) : this.randInt(2, n - 1);
        const txt = { pair: 'un nombre pair', impair: 'un nombre impair', multiple: `un multiple de $${m}$`, face: `le nombre $${s}$`, sup_eg: `un nombre supérieur ou égal à $${s}$`, inf_eg: `un nombre inférieur ou égal à $${s}$` }[ty];
        const L = []; for (let x = 1; x <= n; x++) if ({ pair: x % 2 === 0, impair: x % 2 === 1, multiple: x % m === 0, face: x === s, sup_eg: x >= s, inf_eg: x <= s }[ty]) L.push(x);
        const fav = L.length, ans = FR(fav, 2 * n);
        const bad = [FR(fav, n), FR(n + 2 * fav, 2 * n), FR(fav + 1, n + 2), FR(1, 2 * n), FR(fav + 1, 2 * n)]
          .filter((d, i, a) => d !== ans && a.indexOf(d) === i && this._h5_pval(d) < 1).slice(0, 3);
        const opts = this.shuffle([ans, ...bad]);
        return {
          chapterId: '4D2',
          tier: 3,
          title: "Événement à deux épreuves successives (4ème)",
          statement: `On lance une pièce de monnaie équilibrée, puis un dé équilibré à $${n}$ faces numérotées de 1 à $${n}$.\n**Quelle est la probabilité d'obtenir « ${side} » et ${txt} ?**`,
          type: "mcq",
          options: opts,
          answer: ans,
          correctIndex: opts.indexOf(ans),
          hint1: 'Fais un arbre : première épreuve la pièce, deuxième épreuve le dé. Cherche la probabilité de chaque branche du chemin demandé.',
          hint2: ARBRE,
          solution: `**Étape 1 (pièce).** $P(\\text{${side}}) = \\frac{1}{2}$.\n**Étape 2 (dé).** Faces qui conviennent : $${L.join(' ; ')}$, soit $${fav}$ sur $${n}$ : probabilité $\\frac{${fav}}{${n}}$.\n**Étape 3 (chemin).** On **multiplie** les probabilités le long du chemin : $P = \\frac{1}{2} \\times \\frac{${fav}}{${n}} = \\frac{${fav}}{${2 * n}}${this.gcd(fav, 2 * n) > 1 ? ` = ${this._h4_fr(fav, 2 * n)}` : ''}$.\n**Attention :** il ne faut pas additionner les deux probabilités : « ${side} » **et** ${txt.replace(/\$/g, '')} est un seul chemin de l'arbre.`,
          _v: { k: '4D2.pd', n, ty, s, m }
        };
      }
    } else {
      const vtype = this.randChoice(['same_color_replace', 'diff_color_replace']);
      const c1 = this.randInt(2, 7);
      const c2 = this.randInt(2, 7);
      const tot = c1 + c2;
      if (vtype === 'same_color_replace') {
        const colorName = this.randChoice(['vertes', 'rouges', 'blanches', 'bleues']);
        const num = c1 * c1;
        const den = tot * tot;
        const [sN, sD] = this.simplifyFraction(num, den);
        const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
        return {
          chapterId: '4D2',
          tier: 4,
          title: "Défi : Tirage successif avec remise (4ème)",
          statement: `Dans une urne contenant $${c1}$ boules ${colorName} et $${c2}$ boules noires (soit $${tot}$ boules au total), on tire $2$ boules successivement **avec remise**.\n**Quelle est la probabilité de tirer $2$ boules ${colorName} ?**\n*(Réponse sous forme de fraction)*`,
          type: "exact",
          answer: ansStr,
          hint1: `À chaque tirage, la probabilité est $\\frac{${c1}}{${tot}}$. Les deux tirages étant indépendants avec remise, multiplie les probabilités.`,
          solution: `$$P = \\frac{${c1}}{${tot}} \\times \\frac{${c1}}{${tot}} = \\frac{${num}}{${den}} = ${this.formatFraction(num, den)}$$`
        };
      } else {
        const num = 2 * c1 * c2;
        const den = tot * tot;
        const [sN, sD] = this.simplifyFraction(num, den);
        const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
        return {
          chapterId: '4D2',
          tier: 4,
          title: "Défi : Deux boules de couleurs distinctes avec remise (4ème)",
          statement: `Une boîte contient $${c1}$ boules blanches et $${c2}$ boules noires ($${tot}$ au total). On tire deux boules successivement **avec remise**.\n**Quelle est la probabilité de tirer une boule blanche et une boule noire (dans n'importe quel ordre) ?**\n*(Réponse sous forme de fraction)*`,
          type: "exact",
          answer: ansStr,
          hint1: `Deux chemins réalisent cet événement : $(B, N)$ et $(N, B)$. Calcule $2 \\times \\left(\\frac{${c1}}{${tot}} \\times \\frac{${c2}}{${tot}}\\right)$.`,
          solution: `$$P = 2 \\times \\left(\\frac{${c1}}{${tot}} \\times \\frac{${c2}}{${tot}}\\right) = \\frac{${num}}{${den}} = ${this.formatFraction(num, den)}$$`
        };
      }
    }
  },
_h4_fams4D2(t) {
    const Q = o => this._h4_Q('4D2', t, o);
    const fd = v => this.formatDecimal(v);
    const F = (n, d) => this._h4_fr(n, d);
    const A = (n, d) => this.fracAnswer(n, d);
    const ARBRE = 'Dans un arbre de probabilités, la probabilité d\'une issue (un chemin) est le **produit** des probabilités rencontrées sur les branches de ce chemin ; la probabilité d\'un événement est la **somme** des probabilités des chemins qui le réalisent.';
    const CONTR = 'Événement contraire : $P(\\text{non } A) = 1 - P(A)$. La somme des probabilités de toutes les issues d\'une expérience vaut 1.';
    const EQUI = 'Dans une situation d\'équiprobabilité : $P = \\frac{\\text{nombre d\'issues favorables}}{\\text{nombre total d\'issues}}$.';
    const FS = (n, d) => this.gcd(n, d) > 1 ? `\\frac{${n}}{${d}} = ${F(n, d)}` : `\\frac{${n}}{${d}}`;
    const dt = v => this.formatDecimal(v, { text: true });
    const T = {
      1: [
        () => {
          let a, b; do { a = this.randInt(5, 60); b = this.randInt(5, 60); } while (a + b >= 95);
          const c = 100 - a - b;
          const col = this.randChoice([['rouge', 'vert', 'bleu'], ['A', 'B', 'C'], ['pique', 'cœur', 'trèfle']]);
          return Q({
            title: 'Probabilité de la dernière issue',
            statement: `Une roue de loterie a trois secteurs : ${col[0]}, ${col[1]} et ${col[2]}. La probabilité d'obtenir ${col[0]} est $${fd(a / 100)}$ et celle d'obtenir ${col[1]} est $${fd(b / 100)}$.\n**Quelle est la probabilité d'obtenir ${col[2]} ?** (écriture décimale)`,
            answer: dt(c / 100),
            hint1: 'Les trois issues sont les seules possibles : que vaut la somme de leurs probabilités ?',
            hint2: CONTR,
            solution: `La somme des probabilités des trois issues vaut 1, donc :\n$$P(\\text{${col[2]}}) = 1 - ${fd(a / 100)} - ${fd(b / 100)} = ${fd(c / 100)}$$`,
            _v: { k: '4D2.derniere', a, b }
          });
        },
        () => {
          const parts = this.shuffle(this.randChoice([[1, 2, 9], [1, 3, 8], [1, 4, 7], [1, 5, 6], [2, 3, 7], [2, 4, 6], [3, 4, 5], [1, 2, 3, 6], [1, 2, 4, 5]]));
          const coul = ['rouge', 'bleu', 'vert', 'jaune'].slice(0, parts.length);
          const i = this.randInt(0, parts.length - 1), ang = parts[i] * 30;
          const liste = coul.map((c, j) => `${c} ($${parts[j] * 30}^\\circ$)`).join(', ');
          return Q({
            title: 'Probabilité sur une roue à secteurs inégaux',
            statement: `Une roue bien équilibrée est partagée en secteurs de tailles différentes : ${liste}.\n**Quelle est la probabilité que la roue s'arrête sur le secteur ${coul[i]} ?** (Réponse sous forme de fraction)`,
            answer: A(ang, 360),
            hint1: 'Les secteurs n\'ont pas la même taille : la probabilité de s\'arrêter sur un secteur est le quotient de son angle par l\'angle d\'un tour complet.',
            hint2: `Un tour complet mesure $360^\\circ$ : écris le quotient $\\frac{${ang}}{360}$, puis simplifie-le.`,
            solution: `Le secteur ${coul[i]} mesure $${ang}^\\circ$ sur $360^\\circ$, donc :\n$$P(\\text{${coul[i]}}) = ${FS(ang, 360)}$$\n**Attention :** les secteurs n'ont pas la même taille : c'est l'angle qui compte, pas le nombre de secteurs.`,
            _v: { k: '4D2.secteur', ang }
          });
        },
        () => {
          let a, b, c, d;
          do { a = this.randInt(25, 45); b = this.randInt(25, 45); c = this.randInt(5, 15); d = 100 - a - b - c; } while (d < 5);
          const mode = this.randChoice(['last', 'contraire', 'ou']);
          const val = mode === 'last' ? d : mode === 'contraire' ? 100 - a : a + b;
          const quest = { last: 'retombe sur la face D', contraire: 'ne retombe pas sur la face A', ou: 'retombe sur la face A ou sur la face B' }[mode];
          return Q({
            title: 'Probabilités d\'un osselet',
            statement: `Un osselet peut retomber sur quatre faces notées A, B, C et D, qui ne sont pas équiprobables. Après un très grand nombre de lancers, on a estimé : $P(A) = ${fd(a / 100)}$, $P(B) = ${fd(b / 100)}$ et $P(C) = ${fd(c / 100)}$.\n**Quelle est la probabilité que l'osselet ${quest} ?** (écriture décimale)`,
            answer: dt(val / 100),
            hint1: { last: 'Les quatre faces sont les seules issues possibles : que vaut la somme de leurs probabilités ?', contraire: 'Ne pas retomber sur la face A est l\'événement contraire de « retomber sur la face A ».', ou: 'La probabilité d\'un événement est la somme des probabilités des issues qui le réalisent.' }[mode],
            hint2: { last: 'Additionne d\'abord les trois probabilités données, puis regarde ce qu\'il manque pour atteindre 1.', contraire: `Ici $P(A) = ${fd(a / 100)}$ : cherche ce qu'il manque à ce nombre pour atteindre 1.`, ou: 'Repère dans l\'énoncé les deux probabilités concernées, puis additionne-les.' }[mode],
            solution: {
              last: `La somme des probabilités des quatre faces vaut 1, donc :\n$$P(D) = 1 - ${fd(a / 100)} - ${fd(b / 100)} - ${fd(c / 100)} = ${fd(val / 100)}$$`,
              contraire: `« Ne pas retomber sur A » est l'événement contraire de « retomber sur A » :\n$$P(\\text{non } A) = 1 - ${fd(a / 100)} = ${fd(val / 100)}$$`,
              ou: `La probabilité de l'événement est la somme des probabilités de ses issues :\n$$P(A \\text{ ou } B) = ${fd(a / 100)} + ${fd(b / 100)} = ${fd(val / 100)}$$`
            }[mode],
            _v: { k: '4D2.osselet', a, b, c, mode }
          });
        }
      ],
      2: [
        () => {
          const kind = this.randChoice(['pd', 'dd', 'pp', 'urne']);
          const n = this.randChoice([4, 6, 8, 10, 12]), m = this.randChoice([4, 6, 8]), k = this.randInt(3, 5);
          const [txt, N, how] = kind === 'pd' ? [`on lance une pièce de monnaie, puis un dé équilibré à $${n}$ faces`, 2 * n, `$2$ issues pour la pièce et $${n}$ pour le dé : $2 \\times ${n} = ${2 * n}$`]
            : kind === 'dd' ? [`on lance un dé à $${n}$ faces puis un dé à $${m}$ faces`, n * m, `$${n} \\times ${m} = ${n * m}$`]
              : kind === 'pp' ? ['on lance trois fois de suite une pièce de monnaie', 8, '$2 \\times 2 \\times 2 = 8$']
                : [`une urne contient $${k}$ boules numérotées de 1 à $${k}$ ; on tire une boule, on note son numéro, on la remet, puis on tire une seconde boule`, k * k, `$${k} \\times ${k} = ${k * k}$`];
          return Q({
            title: 'Pour aller plus loin : nombre d\'issues d\'une expérience à plusieurs épreuves',
            statement: `**Pour aller plus loin** (plusieurs épreuves).\nOn réalise l'expérience suivante : ${txt}.\n**Combien y a-t-il d'issues possibles ?**`,
            answer: String(N),
            hint1: 'Représente l\'expérience par un arbre (ou un tableau à double entrée) : chaque issue de la première épreuve se combine avec chaque issue de la suivante.',
            hint2: 'Dans un arbre, chaque branche de la première épreuve se divise en autant de branches qu\'il y a d\'issues pour l\'épreuve suivante ; le nombre total d\'issues est le nombre de chemins.',
            solution: `Chaque issue d'une épreuve se combine avec chaque issue de l'autre : le nombre de chemins de l'arbre est ${how}.\n**Conclusion :** il y a $${N}$ issues possibles.`,
            _v: { k: '4D2.issues', N }
          });
        },
        () => {
          const p = this.randChoice([0.1, 0.2, 0.3, 0.4, 0.15, 0.25, 0.35, 0.05, 0.45]);
          const q = this.roundNum(1 - p);
          const ctx = this.randChoice(['qu\'un bus soit en retard un jour donné', 'qu\'une graine plantée ne germe pas', 'qu\'un tir au but soit raté']);
          return Q({
            title: 'Événement contraire en pourcentage',
            statement: `On estime à $${Math.round(p * 100)}$ % la probabilité ${ctx}.\n**Quelle est la probabilité de l'événement contraire ?** (écriture décimale)`,
            answer: dt(q),
            hint1: 'Écris d\'abord le pourcentage sous forme décimale (division par 100), puis utilise l\'événement contraire.',
            hint2: `${CONTR} Et $p\\,\\% = \\frac{p}{100}$.`,
            solution: `**Étape 1.** $${Math.round(p * 100)}\\,\\% = ${fd(p)}$.\n**Étape 2.** $P(\\text{contraire}) = 1 - ${fd(p)} = ${fd(q)}$.\n**Conclusion :** la probabilité de l'événement contraire est $${fd(q)}$ (soit $${Math.round(q * 100)}$ %).`,
            _v: { k: '4D2.pct', p }
          });
        },
        () => {
          const [W, H] = this.randChoice([[10, 10], [12, 12], [20, 20], [30, 30], [20, 10], [30, 20], [40, 30], [50, 40], [24, 18]]);
          const a = this.randInt(2, W - 2), b = this.randInt(2, H - 2), mode = this.randChoice(['dedans', 'dedans', 'dehors']);
          const z = a * b, S = W * H, rep = mode === 'dedans' ? z : S - z;
          const cible = W === H ? `carrée de côté $${W}$ cm` : `rectangulaire de $${W}$ cm sur $${H}$ cm`;
          const zone = a === b ? `carrée de côté $${a}$ cm` : `rectangulaire de $${a}$ cm sur $${b}$ cm`;
          return Q({
            title: mode === 'dedans' ? 'Probabilité sur une cible : rapport d\'aires' : 'Cible : ne pas atteindre la zone',
            statement: `Une cible ${cible} contient une zone ${zone}. Une fléchette atteint la cible en un point pris au hasard.\n**Quelle est la probabilité ${mode === 'dedans' ? 'd\'atteindre la zone' : 'de ne pas atteindre la zone'} ?** (Réponse sous forme de fraction)`,
            answer: A(rep, S),
            hint1: 'La probabilité d\'atteindre une zone est le quotient de l\'aire de cette zone par l\'aire totale de la cible.',
            hint2: `Aire de la zone : $${a} \\times ${b}$ cm². Aire de la cible : $${W} \\times ${H}$ cm². Écris le quotient${mode === 'dehors' ? ', puis passe à l\'événement contraire' : ''}, et simplifie.`,
            solution: `**Étape 1 (aires).** Aire de la zone : $${a} \\times ${b} = ${z}$ cm². Aire de la cible : $${W} \\times ${H} = ${S}$ cm².\n` + (mode === 'dedans'
              ? `**Étape 2 (probabilité).** $$P = ${FS(z, S)}$$`
              : `**Étape 2 (probabilité d'atteindre la zone).** $P(\\text{zone}) = \\frac{${z}}{${S}}$.\n**Étape 3 (contraire).** $$P(\\text{hors zone}) = 1 - \\frac{${z}}{${S}} = ${FS(S - z, S)}$$`),
            _v: { k: '4D2.cibleRect', W, H, a, b, mode }
          });
        },
        () => {
          const N = this.randChoice([12, 20, 24, 30]);
          let p1, p2; do { p1 = this.randInt(2, N / 2 - 1); p2 = this.randInt(2, N / 2 - 1); } while (p1 === p2);
          const mode = this.randChoice(['dernier', 'nonA', 'ouAB']);
          const rep = mode === 'dernier' ? N - p1 - p2 : mode === 'nonA' ? N - p1 : p1 + p2;
          const quest = { dernier: 'd\'obtenir vert', nonA: 'de ne pas obtenir rouge', ouAB: 'd\'obtenir rouge ou bleu' }[mode];
          return Q({
            title: 'Roue à secteurs inégaux : calculs avec des fractions',
            statement: `Une roue a trois secteurs qui n'ont pas tous la même taille : rouge, bleu et vert. On sait que $P(\\text{rouge}) = ${F(p1, N)}$ et $P(\\text{bleu}) = ${F(p2, N)}$.\n**Quelle est la probabilité ${quest} ?** (Réponse sous forme de fraction)`,
            answer: A(rep, N),
            hint1: 'La somme des probabilités de toutes les issues vaut 1, et la probabilité d\'un événement est la somme des probabilités des issues qui le réalisent.',
            hint2: { dernier: 'Réduis les deux fractions au même dénominateur, additionne-les, puis regarde ce qu\'il manque pour atteindre 1.', nonA: 'Écris 1 sous la forme d\'une fraction de même dénominateur que $P(\\text{rouge})$, puis soustrais.', ouAB: 'Réduis les deux fractions au même dénominateur, puis additionne-les.' }[mode],
            solution: `On écrit les probabilités avec le dénominateur $${N}$ : $P(\\text{rouge}) = \\frac{${p1}}{${N}}$ et $P(\\text{bleu}) = \\frac{${p2}}{${N}}$.\n` + {
              dernier: `La somme des probabilités des trois secteurs vaut 1, donc :\n$$P(\\text{vert}) = 1 - \\frac{${p1}}{${N}} - \\frac{${p2}}{${N}} = ${FS(rep, N)}$$`,
              nonA: `Avec l'événement contraire :\n$$P(\\text{non rouge}) = 1 - \\frac{${p1}}{${N}} = ${FS(rep, N)}$$`,
              ouAB: `On additionne les probabilités des deux issues :\n$$P(\\text{rouge ou bleu}) = \\frac{${p1}}{${N}} + \\frac{${p2}}{${N}} = ${FS(rep, N)}$$`
            }[mode],
            _v: { k: '4D2.roueFrac', p1, p2, N, mode }
          });
        }
      ],
      3: [
        () => {
          const R = this.randChoice([5, 6, 8, 10, 12, 15, 20]), r = this.randInt(2, R - 1), mode = this.randChoice(['centre', 'couronne']);
          const S = R * R, c = r * r, D = S - c, rep = mode === 'centre' ? c : D;
          return Q({
            title: mode === 'centre' ? 'Cible circulaire : atteindre le disque central' : 'Cible circulaire : rester hors du disque central',
            statement: `Une cible circulaire de rayon $${R}$ cm contient, en son centre, un disque rouge de rayon $${r}$ cm. Une fléchette atteint la cible en un point pris au hasard.\n**Quelle est la probabilité ${mode === 'centre' ? 'd\'atteindre le disque rouge' : 'd\'atteindre la cible en dehors du disque rouge'} ?** (Réponse sous forme de fraction)`,
            answer: A(rep, S),
            hint1: 'La probabilité d\'atteindre une zone est le quotient de son aire par l\'aire totale. L\'aire d\'un disque de rayon $r$ est $\\pi r^2$.',
            hint2: `Aire totale : $\\pi \\times ${R}^2$ ; aire du disque rouge : $\\pi \\times ${r}^2$. Dans le quotient, $\\pi$ se simplifie.${mode === 'couronne' ? ' Pense ensuite à l\'événement contraire.' : ''}`,
            solution: `**Étape 1 (aires).** Aire de la cible : $\\pi \\times ${R}^2 = ${S}\\pi$ cm². Aire du disque rouge : $\\pi \\times ${r}^2 = ${c}\\pi$ cm².\n` + (mode === 'centre'
              ? `**Étape 2 (probabilité).** $$P = \\frac{${c}\\pi}{${S}\\pi} = ${FS(c, S)}$$`
              : `**Étape 2 (zone hors du disque).** $${S}\\pi - ${c}\\pi = ${D}\\pi$ cm².\n**Étape 3 (probabilité).** $$P = \\frac{${D}\\pi}{${S}\\pi} = ${FS(D, S)}$$`),
            _v: { k: '4D2.cibleDisque', R, r, mode }
          });
        },
        () => {
          let a, b, c, d;
          do { a = 2 * this.randInt(13, 22); b = 2 * this.randInt(13, 22); c = 2 * this.randInt(3, 7); d = 100 - a - b - c; } while (d < 6);
          const N = this.randChoice([100, 200, 250, 400, 500, 1000]);
          const [na, nb, nc, nd] = [a, b, c, d].map(x => x * N / 100);
          const mode = this.randChoice(['une', 'ni', 'ou']), X = this.randChoice(['A', 'B', 'C', 'D']);
          const eff = { A: na, B: nb, C: nc, D: nd }[X];
          const s = mode === 'une' ? eff : mode === 'ni' ? nc + nd : na + nc;
          const quest = { une: `que l'osselet retombe sur la face ${X}`, ni: 'que l\'osselet ne retombe ni sur la face A ni sur la face B', ou: 'que l\'osselet retombe sur la face A ou sur la face C' }[mode];
          return Q({
            title: 'Osselet : estimer une probabilité par la fréquence',
            statement: `On lance un osselet $${N}$ fois et on note la face sur laquelle il retombe :\n\n| Face | A | B | C | D |\n|:-:|:-:|:-:|:-:|:-:|\n| Effectif | $${na}$ | $${nb}$ | $${nc}$ | $${nd}$ |\n\nOn prend les fréquences observées comme estimations des probabilités.\n**Estimer la probabilité ${quest}.** (écriture décimale)`,
            answer: dt(s / N),
            hint1: 'Les faces d\'un osselet ne sont pas équiprobables : on estime la probabilité d\'un événement par sa fréquence, c\'est-à-dire l\'effectif concerné divisé par le nombre total de lancers.',
            hint2: { une: `Repère l'effectif de la face ${X} et divise-le par $${N}$.`, ni: `« Ni A ni B » signifie que l'osselet retombe sur C ou sur D : additionne ces deux effectifs, puis divise par $${N}$.`, ou: `Additionne les effectifs des faces A et C, puis divise par $${N}$.` }[mode],
            solution: { une: `La face ${X} a été obtenue $${eff}$ fois sur $${N}$ lancers, donc :`, ni: `« Ni A ni B » correspond aux faces C et D, soit $${nc} + ${nd} = ${s}$ lancers sur $${N}$, donc :`, ou: `Les faces A et C ont été obtenues $${na} + ${nc} = ${s}$ fois sur $${N}$ lancers, donc :` }[mode] + `\n$$P \\approx \\frac{${s}}{${N}} = ${fd(s / N)}$$`,
            _v: { k: '4D2.osseletFreq', N, na, nb, nc, nd, mode, X }
          });
        },
        () => {
          const k = this.randChoice([2, 3, 4, 5, 7]), j = this.randInt(1, 6), D = 5 + k;
          const mode = this.randChoice(['ordinaire', 'speciale', 'nonSpeciale', 'pair', 'impair']);
          const o = this.randChoice([1, 2, 3, 4, 5, 6].filter(x => x !== j));
          const par = mode === 'pair' ? 0 : 1, faces = [1, 2, 3, 4, 5, 6].filter(x => x % 2 === par), avec = faces.includes(j);
          const num = { ordinaire: 1, speciale: k, nonSpeciale: 5 }[mode] || (avec ? k + 2 : 3);
          const quest = { ordinaire: `d'obtenir la face $${o}$`, speciale: `d'obtenir la face $${j}$`, nonSpeciale: `de ne pas obtenir la face $${j}$`, pair: 'd\'obtenir un nombre pair', impair: 'd\'obtenir un nombre impair' }[mode];
          const nom = mode === 'pair' ? 'paires' : 'impaires';
          const fin = {
            ordinaire: `La face $${o}$ est une face ordinaire : $P(${o}) = p = ${F(1, D)}$.`,
            speciale: `$P(${j}) = ${k}p = ${FS(k, D)}$.`,
            nonSpeciale: `Avec l'événement contraire : $P(\\text{non } ${j}) = 1 - \\frac{${k}}{${D}} = ${FS(5, D)}$.`
          }[mode] || (avec
            ? `Les faces ${nom} sont $${faces.join(' ; ')}$, dont la face truquée : $P = ${k}p + 2p = ${FS(k + 2, D)}$.`
            : `Les faces ${nom} sont $${faces.join(' ; ')}$, toutes ordinaires : $P = 3p = ${FS(3, D)}$.`);
          return Q({
            title: 'Dé truqué : une situation non équiprobable',
            statement: `Un dé à six faces est truqué : la face $${j}$ a $${k}$ fois plus de chances de sortir que chacune des cinq autres faces, qui sont équiprobables entre elles.\n**Quelle est la probabilité ${quest} ?** (Réponse sous forme de fraction)`,
            answer: A(num, D),
            hint1: 'Note $p$ la probabilité d\'une face ordinaire. Exprime la probabilité de la face truquée en fonction de $p$, puis utilise le fait que la somme des six probabilités vaut 1.',
            hint2: `On obtient $5p + ${k}p = 1$ : déduis-en $p$, puis ${{ ordinaire: 'regarde si la face demandée est ordinaire ou truquée', speciale: 'regarde si la face demandée est ordinaire ou truquée', nonSpeciale: 'passe par l\'événement contraire' }[mode] || 'additionne les probabilités des faces qui conviennent'}.`,
            solution: `**Étape 1.** Soit $p$ la probabilité d'une face ordinaire : la face $${j}$ a pour probabilité $${k}p$. La somme des six probabilités vaut 1, donc $5p + ${k}p = 1$, soit $${D}p = 1$ et $p = ${F(1, D)}$.\n**Étape 2.** ${fin}`,
            _v: { k: '4D2.dePipe', kk: k, j, mode, o }
          });
        },
        () => this._h4_apl4D2(this.randChoice([
        () => {
          const [c1, c2] = this.randChoice([['rouge', 'bleu'], ['vert', 'jaune'], ['blanc', 'noir']]);
          const mode = this.randChoice(['eq', 'eq', 'ge', 'le', 'ecart', 'double']);
          const s = mode === 'eq' ? this.randInt(2, 12) : mode === 'ge' ? this.randInt(8, 12) : mode === 'le' ? this.randInt(2, 6) : mode === 'ecart' ? this.randInt(1, 5) : 0;
          const test = { eq: (i, j) => i + j === s, ge: (i, j) => i + j >= s, le: (i, j) => i + j <= s, ecart: (i, j) => Math.abs(i - j) === s, double: (i, j) => i === j }[mode];
          const fav = []; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (test(i, j)) fav.push(`(${i};${j})`);
          const [what, lab] = {
            eq: [`on additionne les deux nombres obtenus.\n**Quelle est la probabilité que la somme soit égale à $${s}$ ?**`, `Somme $${s}$`],
            ge: [`on additionne les deux nombres obtenus.\n**Quelle est la probabilité que la somme soit supérieure ou égale à $${s}$ ?**`, `Somme $\\geqslant ${s}$`],
            le: [`on additionne les deux nombres obtenus.\n**Quelle est la probabilité que la somme soit inférieure ou égale à $${s}$ ?**`, `Somme $\\leqslant ${s}$`],
            ecart: [`on calcule l'écart entre les deux nombres obtenus (le plus grand moins le plus petit).\n**Quelle est la probabilité que cet écart soit égal à $${s}$ ?**`, `Écart $${s}$`],
            double: ['on regarde si les deux dés donnent le même nombre (un « double »).\n**Quelle est la probabilité d\'obtenir un double ?**', 'Doubles']
          }[mode];
          return Q({
            title: mode === 'ecart' ? 'Écart entre deux dés' : mode === 'double' ? 'Obtenir un double avec deux dés' : 'Somme de deux dés',
            statement: `On lance deux dés équilibrés à six faces (un ${c1} et un ${c2}) et ${what} (Réponse sous forme de fraction)`,
            answer: A(fav.length, 36),
            hint1: `Construis un tableau à double entrée (dé ${c1} en ligne, dé ${c2} en colonne) et compte les cases qui conviennent.`,
            hint2: `${EQUI} Avec deux dés, les issues sont les couples (dé ${c1} ; dé ${c2}), tous équiprobables.`,
            solution: `**Étape 1 (issues).** Le tableau compte $6 \\times 6 = 36$ issues équiprobables (couples (dé ${c1} ; dé ${c2})).\n**Étape 2 (favorables).** ${lab} : $${fav.join(' ~;~ ')}$, soit $${fav.length}$ issue${fav.length > 1 ? 's' : ''}.\n**Étape 3.** $P = \\frac{${fav.length}}{36} = ${F(fav.length, 36)}$.\n**Conclusion :** la probabilité est $${F(fav.length, 36)}$.`,
            _v: { k: '4D2.somme', s, mode }
          });
        },
        () => {
          const n = this.randChoice([4, 6, 8, 10, 12, 20]);
          const ty = this.randChoice(['le', 'ge', 'face', 'pair']);
          const k = ty === 'face' ? 1 : ty === 'pair' ? n / 2 : this.randInt(1, Math.min(4, n / 2));
          const j = this.randInt(1, n);
          const cond = { le: `un numéro inférieur ou égal à $${k}$`, ge: `un numéro supérieur ou égal à $${n - k + 1}$`, face: `le numéro $${j}$`, pair: 'un numéro pair' }[ty];
          const bad = { le: `supérieur à $${k}$`, ge: `inférieur à $${n - k + 1}$`, face: `différent de $${j}$`, pair: 'impair' }[ty];
          const ctx = this.randChoice([`On lance deux fois un dé équilibré à $${n}$ faces numérotées de 1 à $${n}$.`, `On fait tourner deux fois une roue partagée en $${n}$ secteurs identiques numérotés de 1 à $${n}$.`]);
          const N = n * n, notK = (n - k) * (n - k);
          return Q({
            title: 'Au moins une fois : passer par le contraire',
            statement: `${ctx} On gagne si l'on obtient **au moins une fois** ${cond}.\n**Quelle est la probabilité de gagner ?** (Réponse sous forme de fraction)`,
            answer: A(N - notK, N),
            hint1: '« Au moins une fois » est difficile à compter directement : décris l\'événement contraire (ne jamais obtenir un tel numéro) et calcule sa probabilité avec un arbre.',
            hint2: `${CONTR} ${ARBRE}`,
            solution: `**Étape 1 (contraire).** Perdre, c'est obtenir aux deux essais un numéro ${bad} : $${n - k}$ numéros sur $${n}$, soit une probabilité $\\frac{${n - k}}{${n}}$ à chaque essai.\n**Étape 2 (arbre).** $P(\\text{perdre}) = \\frac{${n - k}}{${n}} \\times \\frac{${n - k}}{${n}} = \\frac{${notK}}{${N}}$.\n**Étape 3.** $P(\\text{gagner}) = 1 - \\frac{${notK}}{${N}} = ${this.gcd(N - notK, N) > 1 ? `\\frac{${N - notK}}{${N}} = ` : ''}${F(N - notK, N)}$.\n**Conclusion :** la probabilité de gagner est $${F(N - notK, N)}$.\n**Attention :** additionner les probabilités des deux essais ($\\frac{${k}}{${n}} + \\frac{${k}}{${n}}$) est faux, car le cas où l'on gagne aux deux essais serait compté deux fois.`,
            _v: { k: '4D2.auMoins', n, kk: k, ty, j }
          });
        },
        () => {
          const r1 = this.randInt(1, 6), b1 = this.randInt(1, 6), r2 = this.randInt(1, 6), b2 = this.randInt(1, 6);
          const N1 = r1 + b1, N2 = r2 + b2;
          return Q({
            title: 'Deux urnes : probabilité d\'un chemin',
            statement: `L'urne n° 1 contient $${r1}$ boule${r1 > 1 ? 's' : ''} rouge${r1 > 1 ? 's' : ''} et $${b1}$ boule${b1 > 1 ? 's' : ''} verte${b1 > 1 ? 's' : ''} ; l'urne n° 2 contient $${r2}$ boule${r2 > 1 ? 's' : ''} rouge${r2 > 1 ? 's' : ''} et $${b2}$ boule${b2 > 1 ? 's' : ''} verte${b2 > 1 ? 's' : ''}. On tire au hasard une boule dans chaque urne.\n**Quelle est la probabilité d'obtenir deux boules rouges ?** (Réponse sous forme de fraction)`,
            answer: A(r1 * r2, N1 * N2),
            hint1: 'Construis l\'arbre : première épreuve l\'urne n° 1, deuxième épreuve l\'urne n° 2. Un seul chemin correspond à « deux rouges ».',
            hint2: ARBRE,
            solution: `**Étape 1.** $P(\\text{rouge dans l'urne 1}) = \\frac{${r1}}{${N1}}$ et $P(\\text{rouge dans l'urne 2}) = \\frac{${r2}}{${N2}}$.\n**Étape 2 (chemin R-R).** $\\frac{${r1}}{${N1}} \\times \\frac{${r2}}{${N2}} = \\frac{${r1 * r2}}{${N1 * N2}}${this.gcd(r1 * r2, N1 * N2) > 1 ? ` = ${F(r1 * r2, N1 * N2)}` : ''}$.\n**Conclusion :** la probabilité est $${F(r1 * r2, N1 * N2)}$.`,
            _v: { k: '4D2.urnes', r1, b1, r2, b2 }
          });
        }
        ])())
      ],
      4: [
        () => {
          const r1 = this.randInt(2, 6), r2 = this.randInt(r1 + 1, 10), r3 = this.randInt(r2 + 1, 15);
          const mode = this.randChoice(['milieu', 'ext', 'centreOuMilieu']);
          const S = r3 * r3, Z = mode === 'milieu' ? r2 * r2 - r1 * r1 : mode === 'ext' ? S - r2 * r2 : r2 * r2;
          const quest = { milieu: 'd\'atteindre l\'anneau du milieu', ext: 'd\'atteindre l\'anneau extérieur', centreOuMilieu: 'd\'atteindre le disque central ou l\'anneau du milieu' }[mode];
          return Q({
            title: 'Défi : cible à trois zones',
            statement: `Une cible est formée de trois disques de même centre, de rayons $${r1}$ cm, $${r2}$ cm et $${r3}$ cm : elle comporte un disque central, un anneau du milieu et un anneau extérieur. Une fléchette atteint la cible en un point pris au hasard.\n**Quelle est la probabilité ${quest} ?** (Réponse sous forme de fraction)`,
            answer: A(Z, S),
            hint1: 'La probabilité est le quotient de l\'aire de la zone par l\'aire totale. Un anneau a pour aire la différence des aires de deux disques, et l\'aire d\'un disque de rayon $r$ est $\\pi r^2$.',
            hint2: `L'aire totale est $\\pi \\times ${r3}^2$. ` + { milieu: `Pour l'anneau du milieu, calcule $\\pi \\times ${r2}^2 - \\pi \\times ${r1}^2$.`, ext: `Pour l'anneau extérieur, calcule $\\pi \\times ${r3}^2 - \\pi \\times ${r2}^2$.`, centreOuMilieu: `Le disque central et l'anneau du milieu forment ensemble le disque de rayon $${r2}$ cm.` }[mode],
            solution: `**Étape 1 (aire totale).** $\\pi \\times ${r3}^2 = ${S}\\pi$ cm².\n**Étape 2 (zone).** ` + { milieu: `Aire de l'anneau du milieu : $${r2 * r2}\\pi - ${r1 * r1}\\pi = ${Z}\\pi$ cm².`, ext: `Aire de l'anneau extérieur : $${S}\\pi - ${r2 * r2}\\pi = ${Z}\\pi$ cm².`, centreOuMilieu: `Le disque central et l'anneau du milieu forment le disque de rayon $${r2}$ cm, d'aire $${Z}\\pi$ cm².` }[mode] + `\n**Étape 3 (probabilité).** $$P = \\frac{${Z}\\pi}{${S}\\pi} = ${FS(Z, S)}$$`,
            _v: { k: '4D2.cibleAnneau', r1, r2, r3, mode }
          });
        },
        () => {
          let P, c1, c2, J;
          do { P = this.randChoice([5, 10, 15]); c1 = this.randChoice([2, 3]); c2 = this.randChoice([2, 3, 4]); J = 100 - P * (1 + c1 + c2); } while (c1 === c2 || J <= 0);
          const R = c1 * P, V = c2 * P, mode = this.randChoice(['jaune', 'nonRouge', 'rougeOuJaune']);
          const val = mode === 'jaune' ? J : mode === 'nonRouge' ? 100 - R : R + J;
          const mot = { 2: 'le double', 3: 'le triple', 4: 'le quadruple' };
          const quest = { jaune: 'd\'obtenir jaune', nonRouge: 'de ne pas obtenir rouge', rougeOuJaune: 'd\'obtenir rouge ou jaune' }[mode];
          const calcJ = `$P(\\text{jaune}) = 1 - ${fd(P / 100)} - ${fd(R / 100)} - ${fd(V / 100)} = ${fd(J / 100)}$`;
          return Q({
            title: 'Défi : roue à quatre secteurs inégaux',
            statement: `Une roue a quatre secteurs : bleu, rouge, vert et jaune. La probabilité d'obtenir bleu est $${fd(P / 100)}$. Celle d'obtenir rouge est ${mot[c1]} de celle d'obtenir bleu, et celle d'obtenir vert est ${mot[c2]} de celle d'obtenir bleu.\n**Quelle est la probabilité ${quest} ?** (écriture décimale)`,
            answer: dt(val / 100),
            hint1: 'Exprime la probabilité de chaque couleur à partir de celle du bleu, puis utilise le fait que la somme des probabilités des quatre secteurs vaut 1.',
            hint2: { jaune: `$P(\\text{rouge}) = ${c1} \\times ${fd(P / 100)}$ et $P(\\text{vert}) = ${c2} \\times ${fd(P / 100)}$ : calcule-les, puis regarde ce qu'il manque pour atteindre 1.`, nonRouge: `$P(\\text{rouge}) = ${c1} \\times ${fd(P / 100)}$ : calcule-la, puis pense à l'événement contraire.`, rougeOuJaune: 'Calcule d\'abord les probabilités du rouge et du vert, puis celle du jaune grâce à la somme égale à 1.' }[mode],
            solution: `**Étape 1.** $P(\\text{rouge}) = ${c1} \\times ${fd(P / 100)} = ${fd(R / 100)}$ et $P(\\text{vert}) = ${c2} \\times ${fd(P / 100)} = ${fd(V / 100)}$.\n**Étape 2.** ` + {
              jaune: `La somme des probabilités vaut 1, donc ${calcJ}.`,
              nonRouge: `Avec l'événement contraire : $P(\\text{non rouge}) = 1 - ${fd(R / 100)} = ${fd(val / 100)}$.`,
              rougeOuJaune: `La somme des probabilités vaut 1, donc ${calcJ}.\n**Étape 3.** $P(\\text{rouge ou jaune}) = ${fd(R / 100)} + ${fd(J / 100)} = ${fd(val / 100)}$.`
            }[mode],
            _v: { k: '4D2.rouePart', P, c1, c2, mode }
          });
        },
        () => {
          const [W, H, a, b] = this.randChoice([[20, 20, 4, 5], [25, 20, 10, 10], [30, 20, 12, 10], [40, 20, 16, 15], [40, 30, 20, 18], [50, 40, 25, 16], [25, 16, 10, 8], [40, 25, 10, 10], [20, 15, 10, 9], [30, 30, 12, 15], [50, 20, 25, 12], [40, 40, 10, 8]]);
          const z = a * b, S = W * H, g = this.gcd(z, S), den = S / g, num = z / g;
          const k = this.randChoice([10, 20, 25, 30, 40, 50]), N = den * k, res = num * k;
          const cible = W === H ? `carrée de côté $${W}$ cm` : `rectangulaire de $${W}$ cm sur $${H}$ cm`;
          const zone = a === b ? `carrée de côté $${a}$ cm` : `rectangulaire de $${a}$ cm sur $${b}$ cm`;
          return Q({
            title: 'Défi : nombre de réussites attendu sur une cible',
            statement: `Une cible ${cible} contient une zone ${zone}. On lance $${N}$ fléchettes, et chacune atteint la cible en un point pris au hasard.\n**Environ combien de fléchettes peut-on s'attendre à voir atteindre la zone ?**`,
            answer: String(res),
            hint1: 'Calcule d\'abord la probabilité d\'atteindre la zone (rapport des aires), puis multiplie-la par le nombre de lancers.',
            hint2: `Aire de la zone : $${a} \\times ${b}$ cm². Aire de la cible : $${W} \\times ${H}$ cm². Simplifie le quotient avant de le multiplier par $${N}$.`,
            solution: `**Étape 1 (aires).** Aire de la zone : $${a} \\times ${b} = ${z}$ cm². Aire de la cible : $${W} \\times ${H} = ${S}$ cm².\n**Étape 2 (probabilité).** $P = ${FS(z, S)}$.\n**Étape 3 (estimation).** Sur un grand nombre de lancers, la fréquence se rapproche de la probabilité : $${N} \\times ${F(z, S)} = ${res}$.\n**Conclusion :** on peut s'attendre à environ $${res}$ fléchettes dans la zone.`,
            _v: { k: '4D2.attendu', W, H, a, b, N }
          });
        },
        () => this._h4_apl4D2(this.randChoice([
        () => {
          const r = this.randInt(2, 6), b = this.randInt(2, 6), N = r + b;
          const same = r * (r - 1) + b * (b - 1), tot = N * (N - 1);
          return Q({
            title: 'Défi : deux tirages sans remise',
            statement: `Une urne contient $${r}$ boules rouges et $${b}$ boules bleues. On tire une boule, on **ne la remet pas**, puis on tire une seconde boule.\n**Quelle est la probabilité d'obtenir deux boules de la même couleur ?** (Réponse sous forme de fraction)`,
            answer: A(same, tot),
            hint1: 'Fais un arbre : au second tirage, il reste une boule de moins dans l\'urne, et une boule de moins de la couleur déjà tirée. Deux chemins réalisent l\'événement.',
            hint2: ARBRE,
            solution: `**Étape 1 (chemin R-R).** $\\frac{${r}}{${N}} \\times \\frac{${r - 1}}{${N - 1}} = \\frac{${r * (r - 1)}}{${tot}}$.\n**Étape 2 (chemin B-B).** $\\frac{${b}}{${N}} \\times \\frac{${b - 1}}{${N - 1}} = \\frac{${b * (b - 1)}}{${tot}}$.\n**Étape 3 (somme).** $\\frac{${r * (r - 1)}}{${tot}} + \\frac{${b * (b - 1)}}{${tot}} = \\frac{${same}}{${tot}} = ${F(same, tot)}$.\n**Conclusion :** la probabilité est $${F(same, tot)}$.`,
            _v: { k: '4D2.sansRemise', r, b }
          });
        },
        () => {
          const n1 = this.randChoice([4, 6, 8, 10, 12]), n2 = this.randChoice([4, 6, 8, 10, 12]);
          const o1 = n1 / 2, o2 = n2 / 2, N = n1 * n2, odd = o1 * o2;
          return Q({
            title: 'Défi : produit pair avec deux dés',
            statement: `On lance un dé équilibré à $${n1}$ faces et un dé équilibré à $${n2}$ faces (faces numérotées à partir de 1), puis on **multiplie** les deux numéros obtenus.\n**Quelle est la probabilité que le produit soit pair ?** (Réponse sous forme de fraction)`,
            answer: A(N - odd, N),
            hint1: 'Un produit est impair seulement dans un cas précis : lequel ? Calcule la probabilité de ce cas, puis passe à l\'événement contraire.',
            hint2: `Un produit de deux entiers est impair si et seulement si les deux facteurs sont impairs. ${CONTR}`,
            solution: `**Étape 1.** Produit impair $\\iff$ les deux numéros sont impairs : probabilités $\\frac{${o1}}{${n1}}$ et $\\frac{${o2}}{${n2}}$.\n**Étape 2.** $P(\\text{impair}) = \\frac{${o1}}{${n1}} \\times \\frac{${o2}}{${n2}} = \\frac{${odd}}{${N}}$.\n**Étape 3.** $P(\\text{pair}) = 1 - \\frac{${odd}}{${N}} = \\frac{${N - odd}}{${N}} = ${F(N - odd, N)}$.\n**Conclusion :** la probabilité est $${F(N - odd, N)}$.`,
            _v: { k: '4D2.prodPair', n1, n2 }
          });
        }
        ])())
      ]
    };
    return T[t];
  },
_h5_pval(s) {
    const [a, b] = String(s).split('/').map(Number);
    return a / (b || 1);
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_4D2() {
      const a = rnd(12, 38), b = rnd(1, 4), faux = Math.round((a + b)) / 100, juste = Math.round(a + 10 * b) / 100;
      return {
        type: 'relations', sujet: 'somme des probabilités', intro: `Une roue a trois couleurs. La probabilité d'obtenir rouge est $0{,}${a}$ et celle d'obtenir bleu est $0{,}${b}$. ${nom()} cherche celle d'obtenir vert.`, fausse: 2, v: { p: Math.round((1 - juste) * 100) / 100 },
        lignes: [{ t: 'La somme des trois probabilités est égale à $1$.', c: '1 = 1' }, `$0{,}${a} + 0{,}${b} = ${dec(faux)}$`, { t: `La probabilité d'obtenir vert est $1 - ${dec(faux)} = ${dec(1 - faux)}$.`, c: `p = ${Math.round((1 - faux) * 100) / 100}` }],
        pourquoi: `$0{,}${b} = 0{,}${b}0$ : on ajoute $${b}0$ centièmes, et non $${b}$.`,
        correction: `$0{,}${a} + 0{,}${b}0 = ${dec(juste)}$, donc la probabilité cherchée est $1 - ${dec(juste)} = ${dec(1 - juste)}$.`,
        demande: 'Quelle est la probabilité d\'obtenir vert ?', reponse: txt(Math.round((1 - juste) * 100) / 100), cible: 'p',
        indice: 'Vérifie chaque calcul sur les décimaux.', indice2: 'Écris les probabilités avec le même nombre de chiffres après la virgule.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const ff = (n, d) => G.formatFraction(n, d);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const INK = 'var(--text-main, #0f172a)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--danger, #dc2626)';
const FRACTION = '\n\n*Écrire une fraction irréductible, par exemple 3/4.*';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const sector = (cx, cy, r, a, b, fill, f) => {
    const P = (t) => `${R(cx + r * Math.sin(t * Math.PI / 180))} ${R(cy - r * Math.cos(t * Math.PI / 180))}`;
    return `<path d="M ${cx} ${cy} L ${P(a)} A ${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${P(b)} Z" fill="${fill}" fill-opacity="${f}" stroke="${INK}" stroke-width="1.6"/>`;
  };
const polar = (cx, cy, r, t) => [cx + r * Math.sin(t * Math.PI / 180), cy - r * Math.cos(t * Math.PI / 180)];
const exo = (o) => Object.assign({ type: 'exact' }, o);
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_4D2(tier) {
      if (tier > 3) return null;
      const [a, b] = pick([[90, 120], [60, 120], [90, 180], [45, 135], [60, 90], [72, 108], [120, 150], [40, 140], [80, 100], [30, 150]]), c = 360 - a - b;
      const parts = [['rouge', a], ['bleu', b], ['vert', c]], cache = tier === 1 ? '' : 'vert', q = tier === 1 ? pick(['rouge', 'bleu', 'vert']) : 'vert';
      let t = 0, body = '';
      parts.forEach(([name, w], i) => {
        const [x, y] = polar(120, 105, 58, t + w / 2);
        body += sector(120, 105, 90, t, t + w, [RED, BLUE, 'var(--success, #16a34a)'][i], 0.3) + T(x, y, name, { s: 13 }) + T(x, y + 15, name === cache ? '?' : `${w}°`, { s: 13 });
        t += w;
      });
      const val = { rouge: a, bleu: b, vert: c }[q];
      return exo({
        title: 'Roue à secteurs inégaux : lire les angles', skill: 'Relier l\'angle d\'un secteur et une probabilité',
        statement: `${svg(240, 205, `Roue à trois secteurs. rouge : ${a} degrés ; bleu : ${b} degrés ; vert : ${cache ? '?' : `${c} degrés`}.`, body)}La probabilité d'obtenir une couleur est proportionnelle à l'angle de son secteur. Quelle est la probabilité d'obtenir ${q} ?${FRACTION}`, answer: qa(val, 360),
        hint1: 'Quelle fraction du disque ce secteur occupe-t-il ?', hint2: 'Un tour complet mesure $360^\\circ$.',
        solution: `${cache ? `Le secteur vert mesure $360 - ${a} - ${b} = ${c}^\\circ$.\n\n` : ''}Le secteur ${q} occupe $${val}^\\circ$ sur $360^\\circ$ : la probabilité est $${fr(val, 360)} = ${ff(val, 360)}$.`
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4D2"] = "004ebf";

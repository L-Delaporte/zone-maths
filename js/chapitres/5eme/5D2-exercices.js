// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5D2(tier = 1, mastery = 0) {
    return this._h5_run('5D2', tier, mastery);
  },
_h5_pval(s) {
    const [a, b] = String(s).split('/').map(Number);
    return a / (b || 1);
  },
_h5_fr(n, d) {
    return `\\frac{${n}}{${d}}`;
  },
_h5_old5D2(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const vtype = this.randChoice(['face_unique', 'face_even', 'face_multiple3', 'face_at_least_5', 'card_color']);
      if (vtype === 'face_unique') {
        const face = this.randInt(1, 6);
        const wrongChoice = this.randChoice(["1/5", "5/6", "1/4", "2/3"]);
        const opts = this.shuffle(["1/6", "1/3", "1/2", wrongChoice]);
        return {
          chapterId: '5D2',
          tier: 1,
          title: "Tirage d'un dé à 6 faces (5ème)",
          statement: `On lance un dé équilibré à 6 faces numérotées de 1 à 6.\n**Quelle est la probabilité d'obtenir la face ${face} ?**`,
          type: "mcq",
          options: opts,
          answer: "1/6",
          correctIndex: opts.indexOf("1/6"),
          hint1: `Il y a 1 seule face avec le nombre ${face} sur un total de 6 faces équiprobables.`,
          solution: `Il y a 1 issue favorable sur 6 issues possibles :\n$$P(${face}) = \\frac{1}{6}$$`
        };
      } else if (vtype === 'face_even') {
        const opts = this.shuffle(["1/2", "1/3", "1/6", "2/3"]);
        return {
          chapterId: '5D2',
          tier: 1,
          title: "Obtenir un nombre pair (5ème)",
          statement: `On lance un dé équilibré à 6 faces numérotées de 1 à 6.\n**Quelle est la probabilité d'obtenir un nombre pair ?**`,
          type: "mcq",
          options: opts,
          answer: "1/2",
          correctIndex: opts.indexOf("1/2"),
          hint1: "Les faces paires sont {2, 4, 6}, soit 3 faces sur 6.",
          solution: `Les issues favorables sont 2, 4 et 6 (3 issues sur 6) :\n$$P(\\text{pair}) = \\frac{3}{6} = \\frac{1}{2}$$`
        };
      } else if (vtype === 'face_multiple3') {
        const opts = this.shuffle(["1/3", "1/2", "1/6", "2/5"]);
        return {
          chapterId: '5D2',
          tier: 1,
          title: "Obtenir un multiple de 3 (5ème)",
          statement: `On lance un dé équilibré à 6 faces numérotées de 1 à 6.\n**Quelle est la probabilité d'obtenir un multiple de 3 ?**`,
          type: "mcq",
          options: opts,
          answer: "1/3",
          correctIndex: opts.indexOf("1/3"),
          hint1: "Les multiples de 3 entre 1 et 6 sont 3 et 6 (2 faces sur 6).",
          solution: `Les multiples de 3 sont 3 et 6 (soit 2 issues sur 6) :\n$$P = \\frac{2}{6} = \\frac{1}{3}$$`
        };
      } else if (vtype === 'face_at_least_5') {
        const opts = this.shuffle(["1/3", "1/6", "1/2", "2/3"]);
        return {
          chapterId: '5D2',
          tier: 1,
          title: "Nombre supérieur ou égal à 5 (5ème)",
          statement: `On lance un dé équilibré à 6 faces numérotées de 1 à 6.\n**Quelle est la probabilité d'obtenir un résultat supérieur ou égal à 5 ?**`,
          type: "mcq",
          options: opts,
          answer: "1/3",
          correctIndex: opts.indexOf("1/3"),
          hint1: "Les résultats possibles supérieurs ou égaux à 5 sont 5 et 6.",
          solution: `Les issues favorables sont 5 et 6 (2 issues sur 6) :\n$$P = \\frac{2}{6} = \\frac{1}{3}$$`
        };
      } else {
        const opts = this.shuffle(["1/2", "1/4", "1/8", "1/16"]);
        return {
          chapterId: '5D2',
          tier: 1,
          title: "Tirage d'une carte rouge (5ème)",
          statement: `Dans un jeu classique de 32 cartes bien mélangé, on tire une carte au hasard.\n**Quelle est la probabilité d'obtenir une carte rouge (Cœur ou Carreau) ?**`,
          type: "mcq",
          options: opts,
          answer: "1/2",
          correctIndex: opts.indexOf("1/2"),
          hint1: "Un jeu de 32 cartes compte 16 cartes rouges et 16 cartes noires.",
          solution: `Il y a 16 cartes rouges sur un total de 32 cartes :\n$$P = \\frac{16}{32} = \\frac{1}{2}$$`
        };
      }
    } else if (t === 2) {
      const vtype = this.randChoice(['pct_urn_10', 'pct_urn_20', 'fraction_spinner', 'tokens_primes']);
      if (vtype === 'pct_urn_10') {
        const r = this.randInt(2, 8);
        const v = 10 - r;
        const pct = r * 10;
        return {
          chapterId: '5D2',
          tier: 2,
          title: "Probabilité en pourcentage dans une urne (5ème)",
          statement: `Une boîte contient $${r}$ boules rouges et $${v}$ boules vertes (soit 10 boules au total).\n**Quelle est la probabilité en pourcentage de tirer une boule rouge ?** *(Indiquer uniquement le nombre)*`,
          type: "exact",
          answer: String(pct),
          hint1: `Fraction : $\\frac{${r}}{10}$. Multiplie par 10 pour l'écrire sur 100.`,
          solution: `$$P(\\text{Rouge}) = \\frac{${r}}{10} = \\frac{${pct}}{100} = ${pct}\\%$$`
        };
      } else if (vtype === 'pct_urn_20') {
        const b = this.randInt(3, 15);
        const j = 20 - b;
        const pct = b * 5;
        return {
          chapterId: '5D2',
          tier: 2,
          title: "Probabilité en pourcentage sur 20 boules (5ème)",
          statement: `Un sac contient $${b}$ jetons bleus et $${j}$ jetons jaunes (soit $20$ jetons au total).\n**Quelle est la probabilité en pourcentage de tirer un jeton bleu ?** *(Indiquer uniquement le nombre)*`,
          type: "exact",
          answer: String(pct),
          hint1: `Fraction : $\\frac{${b}}{20}$. Pour passer sur 100, multiplie le numérateur et le dénominateur par 5.`,
          solution: `$$P(\\text{Bleu}) = \\frac{${b}}{20} = \\frac{${b} \\times 5}{100} = \\frac{${pct}}{100} = ${pct}\\%$$`
        };
      } else if (vtype === 'fraction_spinner') {
        const totalSect = 8;
        const win = this.randChoice([2, 4, 6]);
        const [sN, sD] = this.simplifyFraction(win, totalSect);
        const ans = sD === 1 ? String(sN) : `${sN}/${sD}`;
        return {
          chapterId: '5D2',
          tier: 2,
          title: "Roue de loterie à 8 secteurs (5ème)",
          statement: `Une roue de loterie est partagée en $8$ secteurs identiques, dont $${win}$ secteurs gagnants.\n**Quelle est la probabilité de tomber sur un secteur gagnant ?**\n*(Donner le résultat sous forme d'une fraction)*`,
          type: "exact",
          answer: ans,
          hint1: "Compte les secteurs favorables et le nombre total de secteurs : la probabilité est le quotient des deux.",
          solution: `$$P = \\frac{${win}}{8} = ${ans}$$`
        };
      } else {
        const primes = [2, 3, 5];
        return {
          chapterId: '5D2',
          tier: 2,
          title: "Tirage d'un nombre premier de 1 à 5 (5ème)",
          statement: `Une urne contient 5 jetons numérotés de 1 à 5.\n**Quelle est la probabilité de tirer un jeton portant un nombre premier ?**\n*(Donner une fraction)*`,
          type: "exact",
          answer: "3/5",
          placeholder: "Ex: 3/5",
          hint1: "Parmi 1, 2, 3, 4, 5, les nombres premiers sont 2, 3 et 5 (1 n'est pas premier).",
          solution: `Les nombres premiers sont 2, 3 et 5 (3 jetons sur 5) :\n$$P = \\frac{3}{5}$$`
        };
      }
    } else {
      const vtype = this.randChoice(['faces_gt', 'faces_div']);
      if (vtype === 'faces_gt') {
        const facesCount = this.randChoice([8, 10, 12]);
        const seuil = this.randInt(2, facesCount - 3);
        const nbIssues = facesCount - seuil;
        const [sN, sD] = this.simplifyFraction(nbIssues, facesCount);
        const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
        return {
          chapterId: '5D2',
          tier: 4,
          title: `Défi : Dé à ${facesCount} faces (5ème)`,
          statement: `On lance un dé équilibré à $${facesCount}$ faces numérotées de $1$ à $${facesCount}$.\n**Quelle est la probabilité d'obtenir un nombre strictement supérieur à $${seuil}$ ?**\n*(Donner le résultat sous forme d'une fraction)*`,
          type: "exact",
          answer: ansStr,
          hint1: `Le dé est équilibré : $P = \\dfrac{\\text{nombre d'issues favorables}}{\\text{nombre d'issues possibles}}$. Compte les faces qui conviennent.`,
          hint2: `Les issues favorables sont les nombres de $${seuil + 1}$ à $${facesCount}$ ($${seuil}$ ne convient pas : « strictement supérieur »).`,
          solution: `Les issues favorables vont de $${seuil + 1}$ à $${facesCount}$ : il y en a $${facesCount} - ${seuil} = ${nbIssues}$ sur $${facesCount}$ issues possibles.\n$$P = \\frac{${nbIssues}}{${facesCount}}${sN !== nbIssues ? ` = \\frac{${sN}}{${sD}}` : ''}$$`
        };
      } else {
        const facesCount = 12;
        const div = this.randChoice([3, 4]);
        const count = facesCount / div;
        const [sN, sD] = this.simplifyFraction(count, facesCount);
        const ansStr = `${sN}/${sD}`;
        return {
          chapterId: '5D2',
          tier: 4,
          title: `Défi : Multiple sur un dodécaèdre (5ème)`,
          statement: `On lance un dé équilibré à $12$ faces numérotées de $1$ à $12$.\n**Quelle est la probabilité d'obtenir un multiple de $${div}$ ?**\n*(Donner le résultat sous forme d'une fraction)*`,
          type: "exact",
          answer: ansStr,
          hint1: `Le dé est équilibré : $P = \\dfrac{\\text{nombre d'issues favorables}}{\\text{nombre d'issues possibles}}$. Liste les multiples de $${div}$ inférieurs ou égaux à $12$.`,
          hint2: `Les premiers multiples de $${div}$ sont $${div}$, $${2 * div}$, … ; continue jusqu'à $12$ puis compte-les.`,
          solution: `Les multiples de $${div}$ entre $1$ et $12$ sont : ${Array.from({length: count}, (_, i) => (i+1)*div).join(', ')} ($${count}$ issues sur $12$).\n$$P = \\frac{${count}}{12} = \\frac{${sN}}{${sD}}$$`
        };
      }
    }
  },
_h5_cfg5D2() {
    const EQ = "**Équiprobabilité** : lorsque toutes les issues ont la même chance de se produire, $P(\\text{événement}) = \\dfrac{\\text{nombre d'issues favorables}}{\\text{nombre d'issues possibles}}$.";
    return {
      old: [0, 2, 0, 1],
      h1: [
        [/dé à/, "Compte le nombre de faces du dé, puis le nombre de faces qui conviennent."],
        [/carte rouge/, "Combien de cartes rouges compte un jeu de 32 cartes ?"],
        [/supérieur ou égal/, "Écris la liste des résultats qui conviennent, puis compte-les."],
        [/multiple/, "Écris la liste des multiples qui figurent parmi les issues possibles, puis compte-les."],
        [/nombre pair/, "Écris la liste des faces paires, puis compte-les."],
        [/pourcentage sur/, "Écris la probabilité sous forme de fraction, puis transforme-la en fraction de dénominateur 100."],
        [/nombre premier/, "Liste les nombres premiers parmi les numéros (rappel : 1 n'est pas premier)."],
        [/pourcentage dans une urne/, "Écris la probabilité sous forme de fraction, puis transforme-la en fraction de dénominateur 100."],
        [/Roue de loterie/, "Compte les secteurs gagnants et le nombre total de secteurs, puis simplifie la fraction."],
        [/dodécaèdre|Multiple sur/, "Écris la liste des multiples parmi les numéros des faces, puis compte-les."],
        [/Dé à # faces|Défi : Dé/, "Compte les issues favorables (les nombres qui conviennent) sur le nombre total de faces."]
      ],
      h2def: [EQ, EQ, EQ, EQ],
      f: {
        1: ['echelle', 'nb_issues', 'urne_simple', 'de_n', 'de_n', 'cartes', 'certain_impossible'],
        2: ['mot_lettres', 'urne_couleurs', 'issues_favorables'],
        3: ['comparer_urnes', 'roue_restant', 'tombola_perdants', 'pari_compare', 'intervalle_entiers'],
        4: ['urne_ajout', 'proba_inverse', 'deux_conditions']
      }
    };
  },
_h5_gen5D2(t, fam) {
    const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x), F = (n, d) => this._h5_fr(n, d);
    const FT = (n, d) => { const [a, b] = this.simplifyFraction(n, d); return b === 1 ? String(a) : F(a, b); };
    const EQ = "**Équiprobabilité** : lorsque toutes les issues ont la même chance de se produire, $P(\\text{événement}) = \\dfrac{\\text{nombre d'issues favorables}}{\\text{nombre d'issues possibles}}$.";
    if (fam === 'echelle') {
      const CAT = ['Impossible', 'Peu probable', 'Une chance sur deux', 'Très probable', 'Certain'];
      const k = R(0, 4), sac = Math.random() < 0.5;
      let ev, fav, tot, ctx;
      if (sac) {
        tot = k === 2 ? 2 * R(5, 20) : R(10, 40);
        const few = R(1, Math.floor(tot / 8));
        fav = [0, few, tot / 2, tot - few, tot][k];
        const [c1, c2] = this.randChoice([['rouges', 'bleues'], ['vertes', 'jaunes'], ['blanches', 'noires']]);
        ctx = fav === 0 ? `Un sac contient $${tot}$ boules ${c2}.` : fav === tot ? `Un sac contient $${tot}$ boules ${c1}.` : `Un sac contient $${fav}$ boule${fav > 1 ? 's' : ''} ${fav > 1 ? c1 : c1.slice(0, -1)} et $${tot - fav}$ boule${tot - fav > 1 ? 's' : ''} ${tot - fav > 1 ? c2 : c2.slice(0, -1)}, indiscernables au toucher.`;
        ev = `tirer au hasard une boule ${c1.slice(0, -1)}`;
      } else {
        tot = k === 1 || k === 3 ? this.randChoice([8, 10, 12, 20]) : this.randChoice([6, 8, 10, 12, 20]);
        const f = R(1, tot), s = tot / 2;
        ctx = `On lance un dé équilibré à $${tot}$ faces numérotées de 1 à $${tot}$.`;
        [ev, fav] = [
          this.randChoice([[`obtenir $${tot + R(1, 5)}$`, 0], ['obtenir $0$', 0], [`obtenir un nombre strictement supérieur à $${tot}$`, 0]]),
          [`obtenir $${f}$`, 1],
          this.randChoice([['obtenir un nombre pair', s], ['obtenir un nombre impair', s], [`obtenir un nombre strictement supérieur à $${s}$`, s], [`obtenir un nombre inférieur ou égal à $${s}$`, s]]),
          [`obtenir un nombre différent de $${f}$`, tot - 1],
          this.randChoice([[`obtenir un nombre inférieur ou égal à $${tot}$`, tot], ['obtenir un nombre entier', tot]])
        ][k];
      }
      const dist = CAT.map((c, i) => [c, Math.abs(i - k) + Math.random() / 2]).filter(x => x[0] !== CAT[k]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
      return this._h5_mcq({
        title: 'Placer un événement sur l\'échelle des probabilités',
        statement: `${ctx}\nOn considère l'événement : « ${ev} ».\n**Où se place-t-il sur l'échelle des probabilités ?**`,
        hint1: 'Compare le nombre de cas favorables au nombre total de cas : aucun, peu, la moitié, presque tous, tous ?',
        hint2: "**Échelle des probabilités** : de 0 (impossible) à 1 (certain) ; $\\frac{1}{2}$ correspond à « une chance sur deux ». Plus la probabilité est proche de 1, plus l'événement a de chances de se produire.",
        solution: `Il y a $${tot}$ issues, supposées équiprobables, dont $${fav}$ réalise${fav > 1 ? 'nt' : ''} l'événement : $P = ${fav === 0 ? '0' : fav === tot ? '1' : `\\dfrac{${fav}}{${tot}}`}$${k === 2 ? ` $= \\dfrac{1}{2}$` : ''}.\n${k === 0 ? 'Aucune issue ne convient : la probabilité est 0' : k === 4 ? 'Toutes les issues conviennent : la probabilité est 1' : k === 2 ? 'La moitié des issues conviennent' : k === 1 ? 'Très peu d\'issues conviennent : la probabilité est proche de 0' : 'Presque toutes les issues conviennent : la probabilité est proche de 1'}.\n**Conclusion** : ${CAT[k].toLowerCase()}.`,
        _v: { k: '5D2.ech2', fav, tot }
      }, CAT[k], dist.slice(0, 3));
    }
    if (fam === 'certain_impossible') {
      const certain = Math.random() < 0.5, mot = certain ? 'certain' : 'impossible', n = this.randChoice([6, 8, 10, 12, 20]);
      const ev = Math.random() < 0.3 ? null : this.randChoice(certain
        ? [`obtenir un nombre inférieur ou égal à $${n}$`, 'obtenir un nombre entier', 'obtenir un nombre strictement positif']
        : [`obtenir $${n + R(1, 5)}$`, 'obtenir $0$', `obtenir un nombre strictement supérieur à $${n}$`]);
      return this._h5_q({
        title: ev ? 'Événement certain ou impossible' : `Événement ${mot}`,
        statement: ev ? `On lance un dé équilibré à $${n}$ faces numérotées de 1 à $${n}$.\n**Quelle est la probabilité d'${ev} ?**` : `**Quelle est la probabilité d'un événement ${mot} ?**`,
        answer: certain ? '1' : '0',
        hint1: ev ? 'Écris la liste des faces qui conviennent : toutes, quelques-unes ou aucune ?' : `Un événement ${mot} ${certain ? 'se réalise à chaque fois' : 'ne se réalise jamais'} : quelle est sa place sur l'échelle des probabilités ?`,
        hint2: "L'**échelle des probabilités** va de $0$ à $1$ : plus un événement a de chances de se réaliser, plus sa probabilité est proche de $1$.",
        solution: ev
          ? `**Étape 1** : le dé est équilibré : on suppose que les $${n}$ faces ont la même chance d'apparaître.\n**Étape 2** : ${certain ? `toutes les faces conviennent : $${n}$ issues favorables sur $${n}$` : `aucune face ne convient : $0$ issue favorable sur $${n}$`}.\n**Conclusion** : $P = ${certain ? F(n, n) : F(0, n)} = ${certain ? 1 : 0}$ : l'événement est ${mot}.`
          : `Un événement ${mot} ${certain ? 'se réalise à chaque fois' : 'ne se réalise jamais'}.\n**Conclusion** : sa probabilité est égale à $${certain ? 1 : 0}$.`,
        _v: { k: '5D2.cert', n, mot, ev }
      });
    }
    if (fam === 'de_n') {
      const n = this.randChoice([4, 6, 8, 10, 12, 20]), ty = this.randChoice(['face', 'pair', 'multiple', 'sup_eg', 'sup', 'inf_eg']);
      const FR = (a, b) => { const [p, q] = this.simplifyFraction(a, b); return q === 1 ? String(p) : `${p}/${q}`; };
      let txt, test, near = null, m = 0, s = 0;
      if (ty === 'face') { s = R(1, n); txt = `obtenir la face $${s}$`; test = x => x === s; }
      else if (ty === 'pair') { txt = 'obtenir un nombre pair'; test = x => x % 2 === 0; }
      else if (ty === 'multiple') { m = this.randChoice([3, 4, 5].filter(d => d < n)); txt = `obtenir un multiple de $${m}$`; test = x => x % m === 0; }
      else if (ty === 'sup_eg') { s = R(2, n - 1); txt = `obtenir un nombre supérieur ou égal à $${s}$`; test = x => x >= s; near = FR(n - s, n); }
      else if (ty === 'sup') { s = R(2, n - 2); txt = `obtenir un nombre strictement supérieur à $${s}$`; test = x => x > s; near = FR(n - s + 1, n); }
      else { s = R(2, n - 1); txt = `obtenir un nombre inférieur ou égal à $${s}$`; test = x => x <= s; near = FR(s - 1, n); }
      const L = []; for (let x = 1; x <= n; x++) if (test(x)) L.push(x);
      const fav = L.length, good = FR(fav, n);
      const dist = [fav < n ? FR(fav, n - fav) : null, near, FR(n - fav, n), fav > 1 ? FR(1, n) : FR(1, n - 1), FR(fav + 1, n)].filter(d => d && d !== good && this._h5_pval(d) > 0 && this._h5_pval(d) < 1);
      return this._h5_mcq({
        title: `Lancer d'un dé à ${n} faces`,
        statement: `On lance un dé équilibré à $${n}$ faces numérotées de 1 à $${n}$.\n**Quelle est la probabilité d'${txt} ?**`,
        hint1: 'Écris la liste des faces qui conviennent, puis compte-les ; le dénominateur est le nombre total de faces.',
        hint2: EQ,
        solution: `**Étape 1** : le dé est équilibré : on suppose que les $${n}$ faces ont la même chance d'apparaître.\n**Étape 2** : issues favorables : $${L.join(' ; ')}$, soit $${fav}$ issue${fav > 1 ? 's' : ''}${ty === 'sup_eg' || ty === 'inf_eg' ? ` (la valeur $${s}$ est comprise)` : ty === 'sup' ? ` (la valeur $${s}$ est exclue)` : ''}.\n**Étape 3** : $P = ${F(fav, n)}${this.gcd(fav, n) > 1 ? ` = ${FT(fav, n)}` : ''}$.`,
        _v: { k: '5D2.de', n, ty, s, m }
      }, good, dist);
    }
    if (fam === 'cartes') {
      const n = this.randChoice([32, 52]), FR = (a, b) => { const [p, q] = this.simplifyFraction(a, b); return `${p}/${q}`; };
      const coul = this.randChoice([['cœur', 'rouge'], ['carreau', 'rouge'], ['pique', 'noire'], ['trèfle', 'noire']]);
      const val = this.randChoice([['as', 'un as'], ['roi', 'un roi'], ['dame', 'une dame'], ['valet', 'un valet']]);
      const E = [[`une carte ${coul[1]}`, n / 2, `il y a deux couleurs ${coul[1]}s sur quatre, soit $${n / 2}$ cartes ${coul[1]}s`],
        [`un ${coul[0]}`, n / 4, `chacune des quatre couleurs compte $${n / 4}$ cartes`],
        [val[1], 4, `il y a ${val[1]} dans chacune des quatre couleurs, soit $4$ cartes`],
        ['une figure (valet, dame ou roi)', 12, 'il y a $3$ figures dans chacune des quatre couleurs, soit $12$ figures'],
        [`${val[1]} ${coul[1] === 'noire' && !val[1].startsWith('une') ? 'noir' : coul[1]}`, 2, `il y a deux couleurs ${coul[1]}s, donc deux cartes de ce type`],
        [`${val[1].replace(/^une? /, val[1].startsWith('une') ? 'la ' : 'le ')} de ${coul[0]}`.replace('le as', 'l\'as'), 1, 'il n\'y a qu\'une seule carte de ce type']];
      const [ev0, fav0, why] = this.randChoice(E), neg = Math.random() < 0.3;
      const ev = neg ? `ne pas obtenir ${ev0}` : `obtenir ${ev0}`, fav = neg ? n - fav0 : fav0, good = FR(fav, n);
      const dist = [FR(fav, n - fav), FR(1, n), FR(fav0, n), FR(fav, 32 + 52 - n), FR(1, 4), FR(1, 2), FR(1, 13)].filter(d => d !== good && this._h5_pval(d) < 1);
      return this._h5_mcq({
        title: `Tirage d'une carte dans un jeu de ${n} cartes`,
        statement: `On tire une carte au hasard dans un jeu de $${n}$ cartes bien mélangé (quatre couleurs : cœur et carreau sont rouges, pique et trèfle sont noirs).\n**Quelle est la probabilité ${neg ? 'de ' : 'd\''}${ev} ?**`,
        hint1: neg ? `Compte d'abord les cartes qui correspondent à « ${ev0} » : celles qui conviennent sont toutes les autres.` : 'Compte les cartes qui conviennent dans le jeu, puis divise par le nombre total de cartes.',
        hint2: EQ,
        solution: `**Étape 1** : le jeu est bien mélangé : on suppose que les $${n}$ cartes ont la même chance d'être tirées.\n**Étape 2** : pour « ${ev0} », ${why}${neg ? ` ; les cartes qui conviennent sont les autres : $${n} - ${fav0} = ${fav}$` : ''}.\n**Étape 3** : $P = ${F(fav, n)}${this.gcd(fav, n) > 1 ? ` = ${F(...this.simplifyFraction(fav, n))}` : ''}$.`,
        _v: { k: '5D2.carte', n, ev }
      }, good, dist);
    }
    if (fam === 'nb_issues') {
      const v = R(0, 2), n = R(4, 20), w = 'MATHEMATIQUES|CHOCOLAT|BIBLIOTHEQUE|ORDINATEUR'.split('|')[R(0, 3)];
      const C = [[`On lance un dé équilibré à $${n}$ faces numérotées de 1 à $${n}$.`, n, `les entiers de 1 à $${n}$`], [`Une roue est partagée en $${n}$ secteurs identiques numérotés.`, n, `les $${n}$ secteurs`], [`On tire au hasard une lettre parmi les lettres (avec répétitions) du mot **${w}**, écrites chacune sur un carton.`, w.length, `les $${w.length}$ cartons`]][v];
      return this._h5_q({
        title: 'Compter les issues d\'une expérience',
        statement: `${C[0]}\n**Combien y a-t-il d'issues possibles ?**`,
        answer: String(C[1]),
        hint1: v === 2 ? 'Chaque carton est une issue : compte toutes les lettres du mot, même celles qui se répètent.' : 'Chaque résultat possible de l\'expérience est une issue : compte-les.',
        hint2: "**Issue** : résultat possible d'une expérience aléatoire. Un **événement** est un ensemble d'issues.",
        solution: `Les issues possibles sont ${C[2]}.\n**Conclusion** : il y a $${C[1]}$ issues.`,
        _v: { k: '5D2.iss', v, n, w }
      });
    }
    if (fam === 'urne_simple' || fam === 'urne_couleurs') {
      const r = R(1, 9), b = R(1, 9), v = R(1, 9), tot = r + b + v, not = fam === 'urne_couleurs';
      return this._h5_q({
        title: not ? 'Urne : probabilité de « ne pas obtenir »' : 'Probabilité dans une urne',
        statement: `Un sac contient $${r}$ boule${r > 1 ? 's' : ''} rouge${r > 1 ? 's' : ''}, $${b}$ boule${b > 1 ? 's' : ''} bleue${b > 1 ? 's' : ''} et $${v}$ boule${v > 1 ? 's' : ''} verte${v > 1 ? 's' : ''}, indiscernables au toucher. On tire une boule au hasard.\n**Quelle est la probabilité d'obtenir ${not ? '**une boule qui n\'est pas rouge**' : 'une boule bleue'} ?** (fraction, sous la forme $a/b$)`,
        answer: this.fracAnswer(not ? b + v : b, tot),
        hint1: not ? 'Compte toutes les boules qui ne sont pas rouges, puis le nombre total de boules.' : 'Compte les boules bleues (issues favorables) et le nombre total de boules (issues possibles).',
        hint2: EQ,
        solution: `**Étape 1** : les boules sont indiscernables au toucher : on suppose qu'elles ont toutes la même chance d'être tirées. Nombre total de boules : $${r} + ${b} + ${v} = ${tot}$.\n**Étape 2** : issues favorables : $${not ? `${b} + ${v} = ${b + v}` : b}$.\n**Étape 3** : $P = ${F(not ? b + v : b, tot)}${this.gcd(not ? b + v : b, tot) > 1 ? ` = ${FT(not ? b + v : b, tot)}` : ''}$.`,
        _v: { k: '5D2.urne', r, b, v, not }
      });
    }
    if (fam === 'mot_lettres') {
      const w = this.randChoice(['MATHEMATIQUES', 'PROBABILITE', 'COLLEGE', 'GEOMETRIE', 'FRACTION', 'TRIANGLE', 'PARALLELE']);
      const voy = [...w].filter(c => 'AEIOUY'.includes(c)).length;
      return this._h5_q({
        title: 'Probabilité : lettres d\'un mot',
        statement: `Chaque lettre du mot **${w}** est écrite sur un carton. On tire un carton au hasard.\n**Quelle est la probabilité d'obtenir une voyelle ?** (fraction, sous la forme $a/b$)`,
        answer: this.fracAnswer(voy, w.length),
        hint1: 'Compte le nombre total de cartons (toutes les lettres, même répétées), puis le nombre de voyelles (A, E, I, O, U, Y).',
        hint2: EQ,
        solution: `**Étape 1** : le mot compte $${w.length}$ lettres, donc $${w.length}$ issues, que l'on suppose équiprobables.\n**Étape 2** : voyelles : ${[...w].filter(c => 'AEIOUY'.includes(c)).join(', ')}, soit $${voy}$ issues favorables.\n**Étape 3** : $P = ${F(voy, w.length)}${this.gcd(voy, w.length) > 1 ? ` = ${FT(voy, w.length)}` : ''}$.`,
        _v: { k: '5D2.mot', w }
      });
    }
    if (fam === 'issues_favorables') {
      const n = this.randChoice([10, 12, 20]), k = this.randChoice([2, 3, 4, 5]), s = R(2, 6);
      const fav = []; for (let i = 1; i <= n; i++) if (i % k === 0 && i > s) fav.push(i);
      return this._h5_q({
        title: 'Lister les issues favorables',
        statement: `On tire au hasard un jeton dans une boîte contenant $${n}$ jetons numérotés de 1 à $${n}$.\nOn considère l'événement $A$ : « le numéro est un multiple de $${k}$ **et** il est strictement supérieur à $${s}$ ».\n**Combien d'issues réalisent l'événement $A$ ?**`,
        answer: String(fav.length),
        hint1: `Liste d'abord les multiples de $${k}$ jusqu'à $${n}$, puis garde seulement ceux qui sont strictement supérieurs à $${s}$.`,
        hint2: "Une issue **réalise** un événement si elle vérifie toutes les conditions de cet événement (« et » : les deux conditions à la fois).",
        solution: `Issues réalisant $A$ : ${fav.length ? fav.join(', ') : 'aucune'}.\n**Conclusion** : $${fav.length}$ issue${fav.length > 1 ? 's' : ''}.`,
        _v: { k: '5D2.fav', n, kk: k, s }
      });
    }
    if (fam === 'roue_restant') {
      const n = this.randChoice([8, 10, 12, 16, 20, 24]), r = R(1, Math.floor(n / 2)), b = R(1, n - r - 1), v = n - r - b;
      return this._h5_q({
        title: 'Roue de loterie : compter les secteurs',
        statement: `Une roue de loterie est partagée en $${n}$ secteurs identiques : $${r}$ secteur${r > 1 ? 's' : ''} rouge${r > 1 ? 's' : ''}, $${b}$ secteur${b > 1 ? 's' : ''} bleu${b > 1 ? 's' : ''} et les autres verts. On fait tourner la roue.\n**Quelle est la probabilité d'obtenir un secteur vert ?** (fraction, sous la forme $a/b$)`,
        answer: this.fracAnswer(v, n),
        hint1: 'Commence par trouver combien de secteurs sont verts, puis écris la fraction : secteurs qui conviennent sur nombre total de secteurs.',
        hint2: `Pour obtenir le nombre de secteurs verts, retire du total de $${n}$ les secteurs rouges et les secteurs bleus.`,
        solution: `**Étape 1** : les secteurs étant identiques, on suppose que chacun a la même chance d'être obtenu.\n**Étape 2** : secteurs verts : $${n} - ${r} - ${b} = ${v}$.\n**Étape 3** : $P = ${F(v, n)}${this.gcd(v, n) > 1 ? ` = ${FT(v, n)}` : ''}$.`,
        _v: { k: '5D2.rest', n, r, b }
      });
    }
    if (fam === 'tombola_perdants') {
      const tot = this.randChoice([50, 100, 200, 300, 400, 500, 1000]), pct = this.randChoice([2, 4, 5, 10, 12, 15, 20, 25, 30].filter(p => tot * p % 100 === 0));
      const G = tot * pct / 100, L = tot - G, pctForm = Math.random() < 0.4;
      return this._h5_q({
        title: 'Tombola : compter les billets perdants',
        statement: `Une tombola comporte $${N(tot)}$ billets, dont $${N(G)}$ billet${G > 1 ? 's' : ''} gagnant${G > 1 ? 's' : ''} ; les autres sont perdants. On choisit un billet au hasard.\n**Quelle est${pctForm ? ', en pourcentage,' : ''} la probabilité que ce billet soit perdant ?** ${pctForm ? '*(Indiquer uniquement le nombre)*' : '(fraction, sous la forme $a/b$)'}`,
        answer: pctForm ? String(100 - pct) : this.fracAnswer(L, tot),
        hint1: 'Commence par compter les billets perdants : ce sont tous ceux qui ne sont pas gagnants.',
        hint2: `Nombre de billets perdants : le total moins les billets gagnants. ${pctForm ? 'Écris ensuite la fraction obtenue avec le dénominateur $100$.' : 'Écris ensuite la fraction (perdants sur total).'}`,
        solution: `**Étape 1** : on suppose que chaque billet a la même chance d'être choisi.\n**Étape 2** : billets perdants : $${N(tot)} - ${N(G)} = ${N(L)}$.\n**Étape 3** : ${pctForm ? `$P = ${F(N(L), N(tot))}${tot === 100 ? '' : ` = ${F(100 - pct, 100)}`}$, soit $${100 - pct}\\,\\%$.` : `$P = ${F(N(L), N(tot))}${this.gcd(L, tot) > 1 ? ` = ${FT(L, tot)}` : ''}$.`}`,
        _v: { k: '5D2.tomb', tot, G, pctForm }
      });
    }
    if (fam === 'pari_compare') {
      const [p1, p2] = this.randChoice([['Lina', 'Hugo'], ['Inès', 'Malik'], ['Sarah', 'Tom'], ['Emma', 'Yanis']]);
      const n = this.randChoice([12, 15, 16, 18, 20, 24]), k = this.randChoice([2, 3, 4, 5]);
      const M = []; for (let i = k; i <= n; i += k) M.push(i);
      const c1 = M.length; let s;
      if (Math.random() < 0.3) s = n - c1; else do { s = R(2, n - 2); } while (n - s === c1);
      const c2 = n - s, DEUX = 'Les deux ont autant de chances', res = c1 > c2 ? p1 : c2 > c1 ? p2 : DEUX;
      return this._h5_mcq({
        title: 'Comparer les chances de deux joueurs',
        statement: `On tire au hasard une carte parmi $${n}$ cartes numérotées de 1 à $${n}$.\n${p1} gagne si le numéro est un multiple de $${k}$ ; ${p2} gagne si le numéro est strictement supérieur à $${s}$.\n**Qui a le plus de chances de gagner ?**`,
        hint1: 'Pour chacun des deux joueurs, compte les numéros qui le font gagner.',
        hint2: `Les deux probabilités ont le même dénominateur $${n}$ : il suffit de comparer les nombres d'issues favorables.`,
        solution: `**Étape 1** : on suppose que les $${n}$ cartes ont la même chance d'être tirées.\n**Étape 2** : ${p1} gagne avec $${M.join(' ; ')}$, soit $${c1}$ issues : $P = ${F(c1, n)}$.\n**Étape 3** : ${p2} gagne avec les numéros de $${s + 1}$ à $${n}$, soit $${n} - ${s} = ${c2}$ issues : $P = ${F(c2, n)}$.\n**Conclusion** : ${c1 === c2 ? 'les deux ont autant de chances de gagner' : `${res} a le plus de chances de gagner, car $${Math.max(c1, c2)} > ${Math.min(c1, c2)}$`}.`,
        _v: { k: '5D2.pari', n, kk: k, s, p1, p2 }
      }, res, [p1, p2, DEUX].filter(x => x !== res), 3);
    }
    if (fam === 'intervalle_entiers') {
      const a = R(3, 15), n = R(10, 24), b = a + n - 1, m = this.randChoice([2, 3, 4, 5]);
      const L = []; for (let x = a; x <= b; x++) if (x % m === 0) L.push(x);
      return this._h5_q({
        title: 'Nombre choisi entre deux bornes',
        statement: `Un logiciel choisit au hasard un nombre entier compris entre $${a}$ et $${b}$, ces deux nombres inclus. Chaque nombre a la même chance d'être choisi.\n**Quelle est la probabilité d'obtenir un multiple de $${m}$ ?** (fraction, sous la forme $a/b$)`,
        answer: this.fracAnswer(L.length, n),
        hint1: 'Compte d\'abord tous les nombres possibles (attention : les deux bornes sont incluses), puis liste les multiples.',
        hint2: `De $${a}$ à $${b}$ inclus, le nombre d'entiers se calcule par $${b} - ${a} + 1$.`,
        solution: `**Étape 1** : nombre d'issues : $${b} - ${a} + 1 = ${n}$ (les deux bornes comptent).\n**Étape 2** : multiples de $${m}$ : $${L.join(' ; ')}$, soit $${L.length}$ issue${L.length > 1 ? 's' : ''} favorable${L.length > 1 ? 's' : ''}.\n**Étape 3** : $P = ${F(L.length, n)}${this.gcd(L.length, n) > 1 ? ` = ${FT(L.length, n)}` : ''}$.`,
        _v: { k: '5D2.inter', a, b, m }
      });
    }
    if (fam === 'comparer_urnes') {
      let a, n, b, m; do { n = R(5, 15); m = R(5, 15); a = R(1, n - 1); b = R(1, m - 1); } while (n === m || Math.random() < 0.7 && a * m === b * n);
      const res = a * m > b * n ? 'Le sac A' : a * m < b * n ? 'Le sac B' : 'Les deux sacs donnent la même probabilité';
      return this._h5_mcq({
        title: 'Comparer deux probabilités',
        statement: `Le sac A contient $${n}$ boules dont $${a}$ rouge${a > 1 ? 's' : ''} ; le sac B contient $${m}$ boules dont $${b}$ rouge${b > 1 ? 's' : ''}. Dans chaque sac, les boules sont indiscernables au toucher. On tire au hasard une boule dans l'un des sacs et on veut obtenir une boule rouge.\n**Dans quel sac a-t-on le plus de chances de réussir ?**`,
        hint1: 'Ce n\'est pas le nombre de boules rouges qui compte, mais la proportion de boules rouges dans chaque sac : calcule les deux probabilités.',
        hint2: EQ + ' Pour comparer deux fractions, on peut les écrire avec le même dénominateur ou calculer leurs écritures décimales.',
        solution: `On suppose que, dans chaque sac, toutes les boules ont la même chance d'être tirées.\n**Étape 1** : $P_A = ${F(a, n)} ${Number.isInteger(a * 1000 / n) ? '=' : '\\approx'} ${N(Math.round(a / n * 1000) / 1000)}$ et $P_B = ${F(b, m)} ${Number.isInteger(b * 1000 / m) ? '=' : '\\approx'} ${N(Math.round(b / m * 1000) / 1000)}$.\n**Étape 2** : avec le même dénominateur : $${F(a * m, n * m)}$ et $${F(b * n, n * m)}$.\n**Conclusion** : ${a * m === b * n ? 'les deux sacs donnent la même probabilité' : `on a le plus de chances de réussir avec le sac ${res.slice(-1)}`}.`,
        _v: { k: '5D2.cmp', a, n, b, m }
      }, res, ['Le sac A', 'Le sac B', 'Les deux sacs donnent la même probabilité'].filter(x => x !== res), 3);
    }
    if (fam === 'urne_ajout') {
      const r = R(2, 8), b = r + R(2, 10), half = Math.random() < 0.6;
      const add = half ? b - r : (2 * b - r);
      return this._h5_q({
        title: 'Défi : combien de boules ajouter ?',
        statement: `Un sac contient $${r}$ boules rouges et $${b}$ boules bleues, indiscernables au toucher. Avant de tirer une boule au hasard, on ajoute dans le sac uniquement des boules rouges, du même modèle.\n**Combien faut-il en ajouter pour que la probabilité de tirer une boule rouge soit égale à $${half ? F(1, 2) : F(2, 3)}$ ?**`,
        answer: String(add),
        hint1: half ? 'Pour avoir une chance sur deux, il faut autant de boules rouges que de boules bleues.' : 'Pour avoir une probabilité de deux tiers, il faut deux fois plus de boules rouges que de boules bleues.',
        hint2: EQ,
        solution: half ? `On suppose que toutes les boules ont la même chance d'être tirées : la probabilité est la proportion de boules rouges.\n**Étape 1** : il faut autant de rouges que de bleues, soit $${b}$ rouges.\n**Étape 2** : $${b} - ${r} = ${add}$ boules à ajouter.\n**Vérification** : $P = ${F(b, 2 * b)} = ${F(1, 2)}$.` : `On suppose que toutes les boules ont la même chance d'être tirées : la probabilité est la proportion de boules rouges.\n**Étape 1** : il faut deux fois plus de rouges que de bleues : $2 \\times ${b} = ${2 * b}$ rouges.\n**Étape 2** : $${2 * b} - ${r} = ${add}$ boules à ajouter.\n**Vérification** : $P = ${F(2 * b, 3 * b)} = ${F(2, 3)}$.`,
        _v: { k: '5D2.add', r, b, half }
      });
    }
    if (fam === 'proba_inverse') {
      const d = this.randChoice([3, 4, 5, 6, 8]), a = R(1, d - 1), k = R(2, 6), fav = a * k;
      const [na, nd] = this.simplifyFraction(a, d);
      return this._h5_q({
        title: 'Défi : retrouver le nombre total',
        statement: `Un sac contient des jetons jaunes et des jetons noirs, indiscernables au toucher ; on tire un jeton au hasard. Il y a $${fav}$ jetons jaunes, et la probabilité de tirer un jeton jaune est $${F(na, nd)}$.\n**Combien y a-t-il de jetons au total dans le sac ?**`,
        answer: String(fav * nd / na),
        hint1: `La probabilité indique la proportion de jetons jaunes : $${na}$ ${na > 1 ? 'jetons jaunes' : 'jeton jaune'} pour $${nd}$ jetons. Combien de « paquets » de cette taille y a-t-il ?`,
        hint2: EQ + ' Donc nombre total $=$ nombre de jetons jaunes $\\div$ probabilité.',
        solution: `On suppose que tous les jetons ont la même chance d'être tirés.\n**Étape 1** : $${F(fav, 'N')} = ${F(na, nd)}$, où $N$ est le nombre total de jetons.\n**Étape 2** : $N = ${fav} \\times ${nd} \\div ${na} = ${fav * nd / na}$.\n**Conclusion** : il y a $${fav * nd / na}$ jetons.`,
        _v: { k: '5D2.inv', fav, na, nd }
      });
    }
    const n = this.randChoice([20, 24, 30]), k1 = this.randChoice([2, 3]), k2 = this.randChoice([5, 4]), ou = Math.random() < 0.5;
    const fav = []; for (let i = 1; i <= n; i++) if (ou ? (i % k1 === 0 || i % k2 === 0) : (i % k1 === 0 && i % k2 === 0)) fav.push(i);
    return this._h5_q({
      title: ou ? 'Défi : événement « ou »' : 'Défi : événement « et »',
      statement: `On tire au hasard une carte parmi $${n}$ cartes numérotées de 1 à $${n}$.\n**Quelle est la probabilité que le numéro soit un multiple de $${k1}$ ${ou ? '**ou**' : '**et**'} un multiple de $${k2}$ ?** (fraction, sous la forme $a/b$)`,
      answer: this.fracAnswer(fav.length, n),
      hint1: ou ? `Liste les multiples de $${k1}$, puis ajoute les multiples de $${k2}$ qui ne sont pas déjà dans la liste.` : `Liste les multiples de $${k1}$ et garde ceux qui sont aussi multiples de $${k2}$.`,
      hint2: ou
        ? `Ici, il y a $${Math.floor(n / k1)}$ multiples de $${k1}$ entre $1$ et $${n}$ ; ajoute les multiples de $${k2}$ qui ne sont pas multiples de $${k1}$ (« ou » : on ne compte pas deux fois une même carte), puis divise par $${n}$.`
        : `Ici, les multiples de $${k1}$ sont $${k1}$, $${2 * k1}$, $${3 * k1}$, … ; garde seulement ceux qui sont aussi multiples de $${k2}$ (« et » : les deux conditions à la fois), puis divise leur nombre par $${n}$.`,
      solution: `On suppose que les $${n}$ cartes ont la même chance d'être tirées.\n**Étape 1** : issues favorables : ${fav.join(', ')} ($${fav.length}$ issue${fav.length > 1 ? 's' : ''}).\n**Étape 2** : $P = ${F(fav.length, n)}${this.gcd(fav.length, n) > 1 ? ` = ${FT(fav.length, n)}` : ''}$.\n\n**Rappel de cours :** ${EQ}`,
      _v: { k: '5D2.two', n, k1, k2, ou }
    });
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5D2() {
      const r = rnd(2, 6), b = rnd(3, 9, [r]), t = r + b;
      return {
        type: 'relations', sujet: 'issues possibles', intro: `Une urne contient $${r}$ boules rouges et $${b}$ boules vertes. On en tire une au hasard. ${nom()} cherche la probabilité d'obtenir une rouge.`, fausse: 2,
        lignes: [{ t: `Il y a $${r}$ boules rouges, donc $${r}$ issues favorables.`, c: `${r} = ${r}` }, { t: `Il y a $${b}$ autres boules, donc $${b}$ issues possibles.`, c: `${b} = ${t}` }, { t: `La probabilité d'obtenir une rouge est $${fr(r, b)}$.`, c: `${r}/${b} = ${r}/${t}` }],
        pourquoi: `Les boules rouges font aussi partie des issues possibles : $${r} + ${b} = ${t}$.`,
        correction: `Il y a $${r}$ issues favorables sur $${t}$ issues possibles : la probabilité est $${fr(r, t)}$.`,
        demande: 'Quelle est la probabilité d\'obtenir une rouge ?\n\n*Écrire une fraction irréductible, par exemple 3/4.*', reponse: qa(r, t), cible: `${r}/${t}`,
        indice: 'Imagine que tu tires une boule : lesquelles peux-tu obtenir ?', indice2: 'Compte les boules qui conviennent, puis toutes les boules.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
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
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_5D2(tier) {
      if (tier > 2) return null;
      const n = pick([6, 8, 10, 12]), k = rnd(2, n - 2), set = G.shuffle(Array.from({ length: n }, (_, i) => i)).slice(0, k);
      let body = '';
      for (let i = 0; i < n; i++) {
        const g = set.includes(i), [x, y] = polar(110, 100, 60, 360 * (i + 0.5) / n);
        body += sector(110, 100, 85, 360 * i / n, 360 * (i + 1) / n, g ? BLUE : 'none', g ? 0.4 : 0) + T(x, y + 5, g ? 'G' : 'P', { s: 14 });
      }
      const non = tier === 2, f = non ? n - k : k;
      return exo({
        title: non ? 'Roue équilibrée : probabilité de perdre' : 'Roue équilibrée : probabilité de gagner', skill: 'Calculer une probabilité en comptant des secteurs',
        statement: `${svg(220, 205, `Roue partagée en ${n} secteurs égaux : ${Array.from({ length: n }, (_, i) => (set.includes(i) ? 'G' : 'P')).join(' ')}.`, body + `<polygon points="110,8 103,-4 117,-4" fill="${RED}"/>`)}On fait tourner cette roue : tous les secteurs sont égaux. $G$ signifie « gagné » et $P$ « perdu ». Quelle est la probabilité de ${non ? 'perdre' : 'gagner'} ?${FRACTION}`, answer: qa(f, n),
        hint1: 'Compte les secteurs qui conviennent, puis tous les secteurs.', hint2: 'Les secteurs ont tous la même probabilité : le nombre total va au dénominateur.',
        solution: `Il y a $${n}$ secteurs égaux, dont $${f}$ secteurs $${non ? 'P' : 'G'}$. La probabilité est $${fr(f, n)}$${G.gcd(f, n) > 1 ? ` $= ${ff(f, n)}$` : ''}.`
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
const exo = (o) => Object.assign({ type: 'exact' }, o);
const somme = (n) => String(n).split('').reduce((s, c) => s + +c, 0);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_5D2(tier) {
      const N = pick([20, 25, 40, 50, 100, 200]), gros = tier > 1 ? pick([200, 400, 500, 1000]) : N;
      if (tier === 1) {
        const n = rnd(Math.round(N * 0.2), Math.round(N * 0.7)), o = pick([['une punaise', 'elle est tombée'], ['un bouchon', 'il est tombé'], ['un gobelet en carton', 'il est tombé']]);
        return exo({
          title: 'Fréquence dans une expérience répétée', skill: 'Calculer une fréquence observée',
          statement: `On lance $${N}$ fois ${o[0]}. Sur ces lancers, ${o[1]} $${n}$ fois sur le côté. Quelle est la **fréquence** de cette issue ?\n\n*Écrire un nombre décimal.*`,
          answer: txt(n / N), hint1: 'La fréquence compare l\'effectif d\'une issue au nombre total de lancers.', hint2: `Calcule $${n} \\div ${N}$.`,
          solution: `Fréquence $= \\dfrac{\\text{effectif}}{\\text{effectif total}} = \\dfrac{${n}}{${N}} = ${dec(n / N)}$.\n\nCette fréquence peut changer si l'on recommence $${N}$ lancers : le hasard n'est pas prévisible.`
        });
      }
      if (tier === 2) {
        const c = [['rouge', rnd(5, 12)], ['bleu', rnd(5, 12)], ['vert', 0]], t = pick([40, 50]); c[2][1] = t - c[0][1] - c[1][1];
        const i = rnd(0, 2);
        return exo({
          title: 'Compléter un tableau d\'effectifs', skill: 'Organiser les résultats d\'une expérience',
          statement: `On fait tourner une roue $${t}$ fois et on note la couleur obtenue. Un effectif a été effacé.\n\n| Couleur | ${c.map((x) => x[0]).join(' | ')} |\n|---|---|---|---|\n| Effectif | ${c.map((x, j) => (j === i ? '?' : `$${x[1]}$`)).join(' | ')} |\n\nQuelle est la fréquence de la couleur ${c[i][0]} ?\n\n*Écrire un nombre décimal.*`, answer: txt(c[i][1] / t),
          hint1: 'Retrouve d\'abord l\'effectif effacé.', hint2: `La somme des trois effectifs est $${t}$.`,
          solution: `Effectif effacé : $${t} - ${c.filter((x, j) => j !== i).map((x) => x[1]).join(' - ')} = ${c[i][1]}$.\n\nFréquence : $\\dfrac{${c[i][1]}}{${t}} = ${dec(c[i][1] / t)}$.`
        });
      }
      const s = pick([[4, 1], [5, 1], [5, 2], [10, 3], [8, 3], [4, 3], [10, 1]]), n = gros, prevu = n * s[1] / s[0];
      if (!Number.isInteger(prevu)) return this.complement_5D2(tier);
      if (tier === 3) {
        return exo({
          title: 'Prévoir un effectif à partir d\'une probabilité', skill: 'Relier fréquence et probabilité',
          statement: `Une roue équilibrée a $${s[0]}$ secteurs identiques, dont $${s[1]}$ ${s[1] > 1 ? 'gagnants' : 'gagnant'}. On la fait tourner $${n}$ fois. Environ combien de fois peut-on s'attendre à gagner ?`, answer: String(prevu),
          hint1: 'Sur un grand nombre d\'essais, la fréquence est proche de la probabilité.', hint2: `La probabilité de gagner est $\\dfrac{${s[1]}}{${s[0]}}$.`,
          solution: `La probabilité de gagner est $\\dfrac{${s[1]}}{${s[0]}}$. Sur $${n}$ essais, on s'attend à environ $\\dfrac{${s[1]}}{${s[0]}} \\times ${n} = ${prevu}$ gains.\n\nLe nombre réel sera proche de $${prevu}$, rarement égal.`
        });
      }
      const total = pick([10, 12, 20]), g = rnd(2, total - 3), freq = (n / total) * g, ecart = pick([-2, -1, 1, 2]) * (n / 100);
      const obs = Math.round(freq + ecart);
      return exo({
        title: 'Défi : estimer le contenu d\'une urne', skill: 'Relier fréquence et probabilité',
        statement: `Une urne contient $${total}$ boules, rouges ou noires. On tire une boule au hasard, on note sa couleur et on la remet. Après $${n}$ tirages, on a obtenu $${obs}$ fois une rouge. Quel est le nombre de boules rouges le plus vraisemblable ?`, answer: String(Math.round(obs * total / n)),
        hint1: 'Compare la fréquence observée à la proportion de boules rouges.', hint2: `Calcule $\\dfrac{${obs}}{${n}} \\times ${total}$, puis prends l'entier le plus proche.`,
        solution: `La fréquence observée est $\\dfrac{${obs}}{${n}}$. Sur un grand nombre de tirages, elle est proche de la proportion de rouges dans l'urne.\n\n$${obs} \\times ${total} \\div ${n} \\approx ${dec(Math.round(obs * total / n * 100) / 100)}$ : l'entier le plus proche est $${Math.round(obs * total / n)}$.\n\nC'est une estimation, pas une certitude.`
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5D2"] = "4b2ba2";

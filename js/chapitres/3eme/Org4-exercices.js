// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateOrg4(tier = 1, mastery = 0) {
    return this._h3a_run('Org4', tier, mastery, {
      1: ['L', 'contr1', 'letters1', 'wheel1'],
      2: ['L', 'missing2', 'number2', 'freq2', 'simul2'],
      3: ['L', 'table3', 'dice3', 'indep3', 'simul3'],
      4: ['L', 'atleast4', 'add4', 'game4', 'tree3']
    });
  },
_h3a_treeSvg(l1, l2) {
    const W = 330, H = 40 + l1.length * l2[0].length * 36;
    const ax = 'var(--text-main, #334155)';
    const leaves = l1.length * l2[0].length;
    const yLeaf = k => 26 + k * ((H - 40) / (leaves - 1 || 1));
    let g = '', k = 0;
    const lab = (x, y, s, c = ax, fw = 700) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="${fw}" fill="${c}">${s}</text>`;
    const pr = (x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" fill="#b45309">${s}</text>`;
    const root = { x: 18, y: H / 2 };
    l1.forEach(([n1, p1], i) => {
      const ys = [];
      for (let j = 0; j < l2[i].length; j++) ys.push(yLeaf(k + j));
      const node = { x: 140, y: (ys[0] + ys[ys.length - 1]) / 2 };
      g += `<line x1="${root.x}" y1="${root.y}" x2="${node.x - 12}" y2="${node.y}" stroke="${ax}" stroke-width="1.2"/>`;
      g += pr((root.x + node.x) / 2 - 4, (root.y + node.y) / 2 - 6, p1) + lab(node.x, node.y + 4, n1);
      l2[i].forEach(([n2, p2], j) => {
        const leaf = { x: 290, y: ys[j] };
        g += `<line x1="${node.x + 12}" y1="${node.y}" x2="${leaf.x - 12}" y2="${leaf.y}" stroke="${ax}" stroke-width="1.2"/>`;
        g += pr((node.x + leaf.x) / 2, (node.y + leaf.y) / 2 - 6, p2) + lab(leaf.x, leaf.y + 4, n2);
      });
      k += l2[i].length;
    });
    return this._h3a_svgWrap(W, H, g, 340);
  },
_h3a_Org4_contr1(t) {
    const p = this.randInt(5, 95) / 100;
    const ctx = this.randChoice([['il pleuve demain', 'il ne pleuve pas demain'], ['le bus soit en retard', 'le bus ne soit pas en retard'], ['un joueur marque un panier', 'le joueur ne marque pas le panier'], ['une graine germe', 'la graine ne germe pas']]);
    const q = this.roundNum(1 - p);
    const que = txt => (/^(il|elle|on|un|une)\b/.test(txt) ? `qu'${txt}` : `que ${txt}`);
    return {
      title: 'Probabilité de l\'événement contraire',
      statement: `La probabilité ${que(ctx[0])} est estimée à $${this.formatDecimal(p)}$.\n**Quelle est la probabilité ${que(ctx[1])} ?** (nombre décimal)`,
      answer: `${q}`,
      hint1: 'Les deux événements sont contraires : l\'un se réalise exactement quand l\'autre ne se réalise pas.',
      hint2: "Rappel : $P(\\overline{A}) = 1 - P(A)$ ; la somme des probabilités de deux événements contraires vaut 1.",
      solution: `$$P(\\overline{A}) = 1 - ${this.formatDecimal(p)} = ${this.formatDecimal(q)}$$\n**Conclusion** : la probabilité cherchée est $${this.formatDecimal(q)}$.`,
      _v: { k: '3Org4.contr', p }
    };
  },
_h3a_Org4_letters1(t) {
    const w = this.randChoice(['MATHEMATIQUES', 'PROBABILITE', 'COLLEGE', 'BREVET', 'ALGORITHME', 'STATISTIQUE', 'FRACTION', 'EQUATION']);
    const ask = this.randChoice(['voyelle', 'consonne']);
    const nv = [...w].filter(c => 'AEIOUY'.includes(c)).length;
    const fav = ask === 'voyelle' ? nv : w.length - nv;
    return {
      title: 'Probabilité : tirer une lettre au hasard',
      statement: `On écrit chaque lettre du mot **${w}** sur une carte (une lettre par carte, les lettres répétées sur plusieurs cartes). On tire une carte au hasard.\n**Quelle est la probabilité de tirer une ${ask} ?** (fraction irréductible)`,
      answer: this.fracAnswer(fav, w.length),
      placeholder: 'Ex : 5/13',
      hint1: `Compte le nombre total de cartes (de lettres du mot), puis le nombre de cartes portant une ${ask}.`,
      hint2: "Rappel : en situation d'équiprobabilité, $P = \\dfrac{\\text{nombre d'issues favorables}}{\\text{nombre d'issues possibles}}$. Les voyelles sont A, E, I, O, U, Y.",
      solution: `Le mot compte ${w.length} lettres, dont ${nv} voyelles et ${w.length - nv} consonnes.\n$$P = \\dfrac{${fav}}{${w.length}}${this.gcd(fav, w.length) > 1 ? ` = ${this._h3a_fr(fav, w.length)}` : ''}$$\n**Conclusion** : la probabilité est $${this._h3a_fr(fav, w.length)}$.`,
      _v: { k: '3Org4.letters', w, ask }
    };
  },
_h3a_Org4_wheel1(t) {
    const n = this.randChoice([8, 10, 12, 15, 20]);
    const ev = this.randChoice(['m3', 'm4', 'prime', 'gt']);
    const k = this.randInt(3, n - 3);
    const test = x => ev === 'm3' ? x % 3 === 0 : ev === 'm4' ? x % 4 === 0 : ev === 'prime' ? (x > 1 && this._h3a_factors(x).length === 1) : x > k;
    const fav = []; for (let x = 1; x <= n; x++) if (test(x)) fav.push(x);
    const lab = ev === 'm3' ? 'un multiple de 3' : ev === 'm4' ? 'un multiple de 4' : ev === 'prime' ? 'un nombre premier' : `un nombre strictement supérieur à ${k}`;
    return {
      title: 'Probabilité : roue de loterie',
      statement: `Une roue de loterie équilibrée est partagée en ${n} secteurs identiques numérotés de 1 à ${n}. On fait tourner la roue.\n**Quelle est la probabilité d'obtenir ${lab} ?** (fraction irréductible)`,
      answer: this.fracAnswer(fav.length, n),
      placeholder: 'Ex : 1/4',
      hint1: `Écris la liste des numéros de 1 à ${n} qui sont ${lab.replace(/^un /, 'des ').replace('nombre', 'nombres').replace('multiple', 'multiples').replace('premier', 'premiers').replace('supérieur', 'supérieurs')}, puis compte-les.`,
      hint2: "Rappel : les secteurs étant identiques, les issues sont équiprobables : $P = \\dfrac{\\text{nombre d'issues favorables}}{\\text{nombre d'issues possibles}}$.",
      solution: `Issues favorables : ${fav.join(' ; ')}, soit ${fav.length} issues sur ${n}.\n$$P = \\dfrac{${fav.length}}{${n}}${this.gcd(fav.length, n) > 1 ? ` = ${this._h3a_fr(fav.length, n)}` : ''}$$\n**Conclusion** : $P = ${this._h3a_fr(fav.length, n)}$.`,
      _v: { k: '3Org4.wheel', n, ev, kk: k }
    };
  },
_h3a_Org4_missing2(t) {
    let pr, pb;
    do { pr = this.randInt(5, 60) / 100; pb = this.randInt(5, 60) / 100; } while (pr + pb >= 0.95);
    const pv = this.roundNum(1 - pr - pb);
    return {
      title: 'Probabilité manquante',
      statement: `Une urne contient des boules rouges, bleues et vertes, indiscernables au toucher. On tire une boule au hasard. On sait que la probabilité de tirer une boule rouge est $${this.formatDecimal(pr)}$ et celle de tirer une boule bleue est $${this.formatDecimal(pb)}$.\n**Quelle est la probabilité de tirer une boule verte ?**`,
      answer: `${pv}`,
      hint1: 'Les trois couleurs sont les seules issues possibles : que vaut la somme de leurs probabilités ?',
      hint2: "Rappel : la somme des probabilités de toutes les issues d'une expérience aléatoire est égale à 1.",
      solution: `$$P(V) = 1 - (${this.formatDecimal(pr)} + ${this.formatDecimal(pb)}) = 1 - ${this.formatDecimal(this.roundNum(pr + pb))} = ${this.formatDecimal(pv)}$$\n**Conclusion** : $P(V) = ${this.formatDecimal(pv)}$.`,
      _v: { k: '3Org4.missing', pr, pb }
    };
  },
_h3a_Org4_number2(t) {
    let p, q;
    do { q = this.randChoice([3, 4, 5, 6, 8, 10]); p = this.randInt(1, q - 1); } while (this.gcd(p, q) !== 1);
    const N = q * this.randInt(3, 12);
    const r = N * p / q;
    return {
      title: 'Retrouver une composition à partir d\'une probabilité',
      statement: `Un sac contient ${N} jetons, rouges ou noirs. On tire un jeton au hasard ; la probabilité qu'il soit rouge est $\\dfrac{${p}}{${q}}$.\n**Combien y a-t-il de jetons rouges dans le sac ?**`,
      answer: `${r}`,
      hint1: `La proportion de jetons rouges est égale à la probabilité : calcule $\\dfrac{${p}}{${q}}$ de ${N}.`,
      hint2: "Rappel : en situation d'équiprobabilité, $P(R) = \\dfrac{\\text{nombre de jetons rouges}}{\\text{nombre total de jetons}}$, donc nombre de rouges $= P(R) \\times$ total.",
      solution: `$$\\dfrac{${p}}{${q}} \\times ${N} = \\dfrac{${p * N}}{${q}} = ${r}$$\n**Conclusion** : il y a ${r} jetons rouges.`,
      _v: { k: '3Org4.number', p, q, N }
    };
  },
_h3a_Org4_freq2(t) {
    const kind = this.randChoice(['dé', 'pièce', 'roue']);
    const n = kind === 'dé' ? 6 : kind === 'pièce' ? 2 : this.randChoice([4, 5, 8]);
    const N = n * this.randInt(20, 150);
    const lab = kind === 'dé' ? 'obtenir un 6 avec un dé équilibré' : kind === 'pièce' ? 'obtenir « pile » avec une pièce équilibrée' : `obtenir le secteur n° 1 d'une roue équilibrée à ${n} secteurs`;
    return {
      title: 'Probabilité et fréquence : prévoir un résultat',
      statement: `On répète $${this.formatThousands(N)}$ fois l'expérience : « ${lab} ».\n**Combien de succès peut-on s'attendre à obtenir environ ?**`,
      answer: `${N / n}`,
      hint1: 'Sur un grand nombre de répétitions, la fréquence d\'un résultat est proche de sa probabilité : calcule d\'abord cette probabilité.',
      hint2: "Rappel : quand on répète une expérience un grand nombre de fois, la fréquence observée se rapproche de la probabilité ; nombre de succès attendu $\\approx$ probabilité $\\times$ nombre de répétitions.",
      solution: `La probabilité de succès est $\\dfrac{1}{${n}}$.\n$$\\dfrac{1}{${n}} \\times ${N} = ${N / n}$$\n**Conclusion** : on peut s'attendre à environ ${N / n} succès (le résultat réel fluctue autour de cette valeur).`,
      _v: { k: '3Org4.freq', n, N }
    };
  },
_h3a_Org4_simul2(t) {
    const de = this.randChoice([true, true, false]);
    const N = this.randChoice([200, 400, 500, 1000, 2000, 5000]);
    const nIss = de ? 6 : 2;
    const k = de ? this.randInt(1, 6) : 1;
    const pr = 1 / nIss;
    const spread = Math.max(1, Math.round(2 * Math.sqrt(N * pr * (1 - pr))));
    const m = Math.round(N / nIss) + this.randInt(-spread, spread);
    const f = +(m / N).toFixed(4);
    const formule = de ? '=ALEA.ENTRE.BORNES(1;6)' : '=ALEA.ENTRE.BORNES(0;1)';
    const exp = de ? "d'un dé équilibré" : "d'une pièce équilibrée (le nombre 1 représente Pile, le nombre 0 représente Face)";
    return {
      title: 'Simulation au tableur : calculer une fréquence',
      statement: `Pour simuler le lancer ${exp}, on recopie dans $${this.formatThousands(N)}$ cellules d'un tableur la formule \`${formule}\`.\nLe nombre ${k} apparaît dans $${this.formatThousands(m)}$ cellules.\n**Quelle est la fréquence d'apparition du nombre ${k} dans cette simulation ?** (écriture décimale)`,
      answer: String(f),
      placeholder: 'Ex : 0,25',
      hint1: 'La fréquence d\'un résultat est le quotient de son nombre d\'apparitions par le nombre total de lancers simulés.',
      hint2: `Il faut calculer $\\dfrac{${this.formatThousands(m)}}{${this.formatThousands(N)}}$, à la main ou à la calculatrice.`,
      solution: `$$f = \\dfrac{${this.formatThousands(m)}}{${this.formatThousands(N)}} = ${this.formatDecimal(f)}$$\nCette fréquence est proche de la probabilité $${de ? '\\dfrac{1}{6} \\approx 0{,}167' : '\\dfrac{1}{2} = 0{,}5'}$. Une autre simulation donnerait une fréquence un peu différente : ce n'est qu'une estimation de la probabilité.`,
      _v: { k: '3Org4.simul2', de, N, face: k, m }
    };
  },
_h3a_Org4_simul3(t) {
    const faces = this.randChoice([6, 8, 10, 12]);
    const cond = this.randChoice(['gt', 'lt', 'eq']);
    const k = cond === 'gt' ? this.randInt(1, faces - 2) : cond === 'lt' ? this.randInt(2, faces - 1) : this.randInt(1, faces);
    const nFav = cond === 'gt' ? faces - k : cond === 'lt' ? k - 1 : 1;
    const N = this.randChoice([500, 1000, 2000]);
    const sym = cond === 'gt' ? '>' : cond === 'lt' ? '<' : '=';
    const script = this.renderScratch([
      'quand drapeau cliqué',
      'mettre [compteur] à 0',
      `répéter ${N} fois`,
      `    mettre [dé] à (nombre aléatoire entre 1 et ${faces})`,
      `    si (dé ${sym} ${k}) alors`,
      '        ajouter 1 à [compteur]',
      'dire (compteur)'
    ]);
    const lab = cond === 'gt' ? `strictement supérieur à ${k}` : cond === 'lt' ? `strictement inférieur à ${k}` : `égal à ${k}`;
    const favList = []; for (let x = 1; x <= faces; x++) if (cond === 'gt' ? x > k : cond === 'lt' ? x < k : x === k) favList.push(x);
    const intro = `Le script suivant simule des lancers d'un dé équilibré à ${faces} faces numérotées de 1 à ${faces}.\n${script}\n`;
    if (this.randChoice(['proba', 'freq']) === 'proba') {
      return {
        title: 'Simulation avec Scratch : probabilité de l\'événement compté',
        statement: `${intro}**Quelle est la probabilité, pour un lancer, de l'événement que le compteur permet de dénombrer ?** (fraction irréductible)`,
        answer: this.fracAnswer(nFav, faces),
        placeholder: 'Ex : 1/4',
        hint1: 'Repère la condition du bloc « si » : elle indique quels résultats du dé font augmenter le compteur.',
        hint2: `Les résultats possibles sont les entiers de 1 à ${faces}. Compte ceux pour lesquels la condition « dé ${sym} ${k} » est vraie, puis écris la probabilité sous forme de fraction.`,
        solution: `Le compteur augmente lorsque le résultat est ${lab}, c'est-à-dire pour : ${favList.join(' ; ')}, soit ${nFav} issue${nFav > 1 ? 's' : ''} sur ${faces}, équiprobables.\n$$P = \\dfrac{${nFav}}{${faces}}${this.gcd(nFav, faces) > 1 ? ` = ${this._h3a_fr(nFav, faces)}` : ''}$$\n**Conclusion** : $P = ${this._h3a_fr(nFav, faces)}$.`,
        _v: { k: '3Org4.simul3p', faces, cond, seuil: k, N }
      };
    }
    const pf = nFav / faces;
    const spread = Math.max(1, Math.round(2 * Math.sqrt(N * pf * (1 - pf))));
    const c = Math.max(1, Math.round(N * pf) + this.randInt(-spread, spread));
    const f = +(c / N).toFixed(4);
    return {
      title: 'Simulation avec Scratch : fréquence observée',
      statement: `${intro}Lors d'une exécution, le lutin dit $${this.formatThousands(c)}$.\n**Quelle est la fréquence de l'événement « obtenir un résultat ${lab} » dans cette simulation ?** (écriture décimale)`,
      answer: String(f),
      placeholder: 'Ex : 0,25',
      hint1: 'Le compteur donne le nombre de fois où l\'événement s\'est réalisé ; la boucle indique le nombre total de lancers simulés.',
      hint2: `Il y a eu $${this.formatThousands(N)}$ lancers. Divise le nombre affiché par le lutin par ce total.`,
      solution: `$$f = \\dfrac{${this.formatThousands(c)}}{${this.formatThousands(N)}} = ${this.formatDecimal(f)}$$\nLa probabilité de cet événement vaut $${this._h3a_fr(nFav, faces)}$ : la fréquence en donne une estimation, qui change d'une exécution à l'autre.`,
      _v: { k: '3Org4.simul3f', faces, cond, seuil: k, N, c }
    };
  },
_h3a_Org4_tree3(t) {
    const pA = this.randInt(2, 8) / 10, pB_A = this.randInt(1, 9) / 10, pB_nA = this.randInt(1, 9) / 10;
    const f = x => this.formatDecimal(x, { text: true });
    const tree = this._h3a_treeSvg([['A', f(pA)], ['Ā', f(this.roundNum(1 - pA))]], [[['B', f(pB_A)], ['B̄', f(this.roundNum(1 - pB_A))]], [['B', f(pB_nA)], ['B̄', f(this.roundNum(1 - pB_nA))]]]);
    const ask = this.randChoice(['AB', 'B']);
    const pAB = this.roundNum(pA * pB_A), pnAB = this.roundNum((1 - pA) * pB_nA), pBt = this.roundNum(pAB + pnAB);
    const ctx = '**Pour aller plus loin — Complément (utile en seconde).**\nUn magasin réalise une enquête. Un client est choisi au hasard. On note $A$ : « le client a la carte de fidélité » et $B$ : « le client achète un produit en promotion ». L\'arbre suivant (probabilités décimales) modélise la situation :';
    return {
      title: ask === 'AB' ? 'Complément (utile en seconde) : arbre, probabilité d\'un chemin' : 'Complément (utile en seconde) : arbre, somme de deux chemins',
      statement: `${ctx}${tree}**${ask === 'AB' ? 'Quelle est la probabilité que le client ait la carte de fidélité ET achète un produit en promotion ?' : 'Quelle est la probabilité que le client achète un produit en promotion ?'}** (nombre décimal)`,
      answer: `${ask === 'AB' ? pAB : pBt}`,
      hint1: ask === 'AB' ? 'Suis sur l\'arbre le chemin qui passe par $A$ puis par $B$ et multiplie les probabilités rencontrées.' : 'Deux chemins de l\'arbre mènent à $B$ : calcule la probabilité de chacun, puis additionne-les.',
      hint2: "Rappel : la probabilité d'un chemin est le produit des probabilités portées par ses branches ; la probabilité d'un événement est la somme des probabilités des chemins qui y mènent.",
      solution: ask === 'AB'
        ? `$$P(A \\text{ et } B) = ${this.formatDecimal(pA)} \\times ${this.formatDecimal(pB_A)} = ${this.formatDecimal(pAB)}$$\n**Conclusion** : la probabilité est $${this.formatDecimal(pAB)}$.`
        : `Chemin $A$ puis $B$ : $${this.formatDecimal(pA)} \\times ${this.formatDecimal(pB_A)} = ${this.formatDecimal(pAB)}$.\nChemin $\\overline{A}$ puis $B$ : $${this.formatDecimal(this.roundNum(1 - pA))} \\times ${this.formatDecimal(pB_nA)} = ${this.formatDecimal(pnAB)}$.\n$$P(B) = ${this.formatDecimal(pAB)} + ${this.formatDecimal(pnAB)} = ${this.formatDecimal(pBt)}$$\n**Conclusion** : $P(B) = ${this.formatDecimal(pBt)}$.`,
      _v: { k: '3Org4.tree', pA, pB_A, pB_nA, ask }
    };
  },
_h3a_Org4_table3(t) {
    const pick = (lo, hi, n) => { const s = new Set(); while (s.size < n) s.add(this.randInt(lo, hi)); return [...s].sort((x, y) => x - y); };
    const lst = L => `${L.slice(0, -1).join(', ')} et ${L[L.length - 1]}`;
    let A, B, op, ev, s, cells, ok, fav, tot;
    for (;;) {
      A = pick(1, 6, this.randInt(2, 3));
      B = pick(1, 8, this.randInt(3, 4));
      op = this.randChoice(['somme', 'somme', 'produit']);
      cells = A.map(a => B.map(b => (op === 'somme' ? a + b : a * b)));
      ev = this.randChoice(['eq', 'ge', 'even']);
      s = ev === 'even' ? 0 : this.randChoice(cells.flat());
      ok = x => (ev === 'eq' ? x === s : ev === 'ge' ? x >= s : x % 2 === 0);
      fav = cells.flat().filter(ok).length;
      tot = A.length * B.length;
      if (fav > 0 && fav < tot) break;
    }
    const ctx = this.randChoice([
      `On tire au hasard une carte dans chacun des deux paquets suivants.\n• Paquet A : ${A.length} cartes numérotées ${lst(A)}.\n• Paquet B : ${B.length} cartes numérotées ${lst(B)}.`,
      `Deux roues équilibrées, A et B, sont partagées en secteurs de même taille.\n• Roue A : ${A.length} secteurs numérotés ${lst(A)}.\n• Roue B : ${B.length} secteurs numérotés ${lst(B)}.\nOn fait tourner les deux roues et on note le nombre obtenu sur chacune.`,
      `Deux sacs contiennent des jetons numérotés, indiscernables au toucher. On tire au hasard un jeton dans chaque sac.\n• Sac A : ${A.length} jetons numérotés ${lst(A)}.\n• Sac B : ${B.length} jetons numérotés ${lst(B)}.`
    ]);
    const given = Math.random() < 0.5;
    const array = `$$\\begin{array}{|c|${B.map(() => 'c').join('|')}|}\\hline \\text{A} \\backslash \\text{B} & ${B.join(' & ')} \\\\ \\hline ${A.map((a, i) => `${a} & ${cells[i].join(' & ')}`).join(' \\\\ \\hline ')} \\\\ \\hline \\end{array}$$`;
    const fem = op === 'somme';
    const nom = fem ? 'la somme' : 'le produit';
    const pty = ev === 'eq' ? `${fem ? 'égale' : 'égal'} à ${s}` : ev === 'ge' ? `${fem ? 'supérieure ou égale' : 'supérieur ou égal'} à ${s}` : (fem ? 'paire' : 'pair');
    const L = [];
    A.forEach((a, i) => B.forEach((b, j) => { if (ok(cells[i][j])) L.push(`(${a} ; ${b})`); }));
    return {
      title: `Tableau à double entrée : ${fem ? 'somme' : 'produit'} de deux nombres`,
      statement: `${ctx}\nOn calcule ${nom} des deux nombres obtenus.${given ? `\nLe tableau à double entrée ci-dessous donne ${nom} pour chaque issue :\n${array}` : ''}\n**Quelle est la probabilité que ${nom} soit ${pty} ?** (fraction irréductible)`,
      answer: this.fracAnswer(fav, tot),
      placeholder: 'Ex : 1/4',
      hint1: given ? 'Chaque case du tableau est une issue, et toutes les cases sont équiprobables. Compte les cases qui conviennent, puis le nombre total de cases.' : `Dresse un tableau à double entrée : une ligne par nombre de A, une colonne par nombre de B, et écris ${nom} dans chaque case. Chaque case est une issue équiprobable.`,
      hint2: `Le tableau compte $${A.length} \\times ${B.length} = ${tot}$ cases équiprobables : repère celles où ${nom} est ${pty}, puis forme le quotient.`,
      solution: `${given ? '' : `Tableau à double entrée :\n${array}\n`}Il y a $${A.length} \\times ${B.length} = ${tot}$ issues équiprobables.\nIssues favorables (A ; B) : ${L.join(', ')}, soit ${fav} issue${fav > 1 ? 's' : ''} sur ${tot}.\n$$P = \\dfrac{${fav}}{${tot}}${this.gcd(fav, tot) > 1 ? ` = ${this._h3a_fr(fav, tot)}` : ''}$$\n**Conclusion** : $P = ${this._h3a_fr(fav, tot)}$.`,
      _v: { k: '3Org4.table', A, B, op, ev, s }
    };
  },
_h3a_Org4_dice3(t) {
    const s = this.randInt(3, 11);
    const ev = this.randChoice(['eq', 'eq', 'double']);
    let fav = 0; const L = [];
    for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) {
      if (ev === 'eq' ? i + j === s : i === j) { fav++; L.push(`(${i} ; ${j})`); }
    }
    return {
      title: ev === 'eq' ? 'Deux dés : probabilité d\'une somme' : 'Deux dés : obtenir un double',
      statement: `On lance deux dés équilibrés à 6 faces, un rouge et un bleu.\n**Quelle est la probabilité ${ev === 'eq' ? `que la somme des deux faces soit égale à ${s}` : 'd\'obtenir un double (deux faces identiques)'} ?** (fraction irréductible)`,
      answer: this.fracAnswer(fav, 36),
      placeholder: 'Ex : 1/9',
      hint1: 'Construis un tableau à double entrée (dé rouge en ligne, dé bleu en colonne) : il contient toutes les issues équiprobables. Compte celles qui conviennent.',
      hint2: "Rappel : avec deux dés distincts, il y a $6 \\times 6$ issues équiprobables (couples) ; $P = \\dfrac{\\text{issues favorables}}{\\text{issues possibles}}$.",
      solution: `Issues favorables (rouge ; bleu) : ${L.join(', ')}, soit ${fav} issues sur 36.\n$$P = \\dfrac{${fav}}{36}${this.gcd(fav, 36) > 1 ? ` = ${this._h3a_fr(fav, 36)}` : ''}$$\n**Conclusion** : $P = ${this._h3a_fr(fav, 36)}$.`,
      _v: { k: '3Org4.dice', s, ev }
    };
  },
_h3a_Org4_indep3(t) {
    const ev = this.randChoice([['un nombre pair', [2, 4, 6]], ['un 6', [6]], ['un nombre supérieur ou égal à 5', [5, 6]], ['un multiple de 3', [3, 6]], ['un nombre inférieur ou égal à 4', [1, 2, 3, 4]]]);
    const coin = this.randChoice(['pile', 'face']);
    const N = ev[1].length, D = 12;
    return {
      title: 'Une pièce et un dé : tableau à double entrée',
      statement: `On lance une pièce équilibrée puis un dé équilibré à 6 faces.\n**Quelle est la probabilité d'obtenir « ${coin} » ET ${ev[0]} ?** (fraction irréductible)`,
      answer: this.fracAnswer(N, D),
      placeholder: 'Ex : 1/12',
      hint1: 'Dresse un tableau à double entrée : une ligne par côté de la pièce, une colonne par face du dé. Chaque case est une issue équiprobable.',
      hint2: `Le tableau compte $2 \\times 6$ cases équiprobables. Repère la ligne « ${coin} », puis les colonnes du dé qui conviennent.`,
      solution: `Le tableau à double entrée (pièce en ligne, dé en colonne) compte $2 \\times 6 = ${D}$ cases équiprobables.\nDans la ligne « ${coin} », les faces du dé qui conviennent sont : ${ev[1].join(' ; ')}, soit ${N} case${N > 1 ? 's' : ''}.\n$$P = \\dfrac{${N}}{${D}}${this.gcd(N, D) > 1 ? ` = ${this._h3a_fr(N, D)}` : ''}$$\n**Conclusion** : $P = ${this._h3a_fr(N, D)}$.`,
      _v: { k: '3Org4.indep', fav: N }
    };
  },
_h3a_Org4_atleast4(t) {
    if (Math.random() < 0.5) {
      const n = this.randInt(2, 4);
      const N = Math.pow(2, n) - 1, D = Math.pow(2, n);
      return {
        title: 'Défi : « au moins une fois »',
        statement: `On lance ${n} fois de suite une pièce équilibrée.\n**Quelle est la probabilité d'obtenir au moins une fois « pile » ?** (fraction irréductible)`,
        answer: this.fracAnswer(N, D),
        placeholder: 'Ex : 3/4',
        hint1: 'Plutôt que de lister tous les cas favorables, pense à l\'événement contraire de « au moins une fois pile ».',
        hint2: `Il y a $${Array(n).fill('2').join(' \\times ')}$ suites de ${n} résultats équiprobables : combien d'entre elles ne contiennent aucun « pile » ?`,
        solution: `Chaque lancer a 2 résultats possibles : il y a $${Array(n).fill('2').join(' \\times ')} = ${D}$ suites équiprobables.\nLe contraire de « au moins un pile » est « aucun pile » : une seule suite convient (« face » à chacun des ${n} lancers), donc $P(\\text{aucun pile}) = \\dfrac{1}{${D}}$.\n$$P(\\text{au moins un pile}) = 1 - \\dfrac{1}{${D}} = \\dfrac{${N}}{${D}}$$\n**Conclusion** : $P = \\dfrac{${N}}{${D}}$.`,
        _v: { k: '3Org4.atleast', p: [1, 2], n }
      };
    }
    const r = this.randInt(1, 5), v = this.randInt(2, 7);
    const T = r + v;
    const N = T * T - v * v, D = T * T;
    return {
      title: 'Défi : obtenir au moins une rouge',
      statement: `Un sac contient ${r} boule${r > 1 ? 's' : ''} rouge${r > 1 ? 's' : ''} et ${v} boules vertes. On tire une boule, on note sa couleur, on la **remet** dans le sac, puis on tire une seconde boule.\n**Quelle est la probabilité d'obtenir au moins une boule rouge ?** (fraction irréductible)`,
      answer: this.fracAnswer(N, D),
      placeholder: 'Ex : 16/25',
      hint1: 'L\'événement contraire de « au moins une rouge » est « deux vertes » : compte ses cases dans le tableau à double entrée des boules numérotées, puis conclus.',
      hint2: `Avec remise, le tableau compte $${T} \\times ${T}$ cases équiprobables : les boules vertes occupent ${v} lignes et ${v} colonnes.`,
      solution: `Avec remise, le tableau à double entrée des ${T} boules numérotées compte $${T} \\times ${T} = ${D}$ cases équiprobables. Deux vertes : $${v} \\times ${v} = ${v * v}$ cases, donc $P(\\text{deux vertes}) = \\dfrac{${v * v}}{${D}}$.\n$$P(\\text{au moins une rouge}) = 1 - \\dfrac{${v * v}}{${D}} = \\dfrac{${N}}{${D}}${this.gcd(N, D) > 1 ? ` = ${this._h3a_fr(N, D)}` : ''}$$\n**Conclusion** : $P = ${this._h3a_fr(N, D)}$.`,
      _v: { k: '3Org4.atleast', p: [v, T], n: 2 }
    };
  },
_h3a_Org4_add4(t) {
    const target = this.randChoice([[1, 2], [1, 3], [2, 3], [3, 4], [2, 5]]);
    const [p, q] = target;
    let r, v, x;
    for (;;) {
      v = this.randInt(4, 20); r = this.randInt(1, 12);
      const num = p * (r + v) - q * r;
      if (num > 0 && num % (q - p) === 0) { x = num / (q - p); break; }
    }
    return {
      title: 'Défi : modifier une urne pour atteindre une probabilité',
      statement: `Une urne contient ${r} boule${r > 1 ? 's' : ''} rouge${r > 1 ? 's' : ''} et ${v} boules noires. On souhaite ajouter des boules rouges pour que la probabilité de tirer une boule rouge devienne $\\dfrac{${p}}{${q}}$.\n**Combien de boules rouges faut-il ajouter ?**`,
      answer: `${x}`,
      hint1: `Appelle $x$ le nombre de boules rouges ajoutées, exprime la nouvelle probabilité de tirer une rouge en fonction de $x$, puis résous l'équation obtenue.`,
      hint2: "Rappel : $P(R) = \\dfrac{\\text{nombre de rouges}}{\\text{nombre total de boules}}$ ; si $\\dfrac{A}{B} = \\dfrac{p}{q}$, alors $qA = pB$ (produits en croix).",
      solution: `Après ajout : $P(R) = \\dfrac{${r} + x}{${r + v} + x}$.\n$$\\dfrac{${r} + x}{${r + v} + x} = \\dfrac{${p}}{${q}} \\iff ${q}(${r} + x) = ${p}(${r + v} + x) \\iff ${q * r} + ${q}x = ${p * (r + v)} + ${this.formatCoef(p)}x$$\n${q - p === 1 ? `Donc $x = ${p * (r + v)} - ${q * r} = ${x}$.` : `Donc $${q - p}x = ${p * (r + v) - q * r}$ et $x = ${x}$.`}\n**Vérification** : $\\dfrac{${r + x}}{${r + v + x}} = ${this._h3a_fr(r + x, r + v + x)}$.\n**Conclusion** : il faut ajouter ${x} boule${x > 1 ? 's' : ''} rouge${x > 1 ? 's' : ''}.`,
      _v: { k: '3Org4.add', r, v, p, q }
    };
  },
_h3a_Org4_game4(t) {
    const k = this.randInt(5, 11);
    const op = this.randChoice(['sum', 'prod']);
    const kk = op === 'sum' ? k : this.randChoice([6, 8, 10, 12, 15, 18, 20]);
    let fav = 0;
    for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if ((op === 'sum' ? i + j : i * j) >= kk) fav++;
    return {
      title: 'Défi : probabilité de gagner à un jeu de dés',
      statement: `Un jeu consiste à lancer deux dés équilibrés à 6 faces. On gagne si le ${op === 'sum' ? 'la somme' : 'produit'} des deux faces est supérieur${op === 'sum' ? 'e' : ''} ou égal${op === 'sum' ? 'e' : ''} à ${kk}.\n**Quelle est la probabilité de gagner ?** (fraction irréductible)`.replace('le la somme', 'la somme'),
      answer: this.fracAnswer(fav, 36),
      placeholder: 'Ex : 5/12',
      hint1: `Dresse le tableau à double entrée des ${op === 'sum' ? 'sommes' : 'produits'} des deux dés, puis compte les cases qui valent au moins ${kk}.`,
      hint2: "Rappel : avec deux dés, il y a $6 \\times 6$ issues équiprobables ; $P = \\dfrac{\\text{issues favorables}}{\\text{issues possibles}}$.",
      solution: `Dans le tableau des ${op === 'sum' ? 'sommes' : 'produits'}, ${fav} cases sur 36 valent au moins ${kk}.\n$$P(\\text{gagner}) = \\dfrac{${fav}}{36}${this.gcd(fav, 36) > 1 ? ` = ${this._h3a_fr(fav, 36)}` : ''}$$\n**Conclusion** : $P = ${this._h3a_fr(fav, 36)}$${fav * 2 === 36 ? ' : le jeu est équitable (une chance sur deux).' : fav * 2 > 36 ? ' : on a plus de chances de gagner que de perdre.' : ' : on a moins de chances de gagner que de perdre.'}`,
      _v: { k: '3Org4.game', op, kk }
    };
  },
_h3a_origOrg4(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['die_faces', 'die_condition', 'urn_simple']);
      if (subType === 'die_faces') {
        const mode = this.randChoice(['leq', 'geq', 'gt']);
        if (mode === 'leq') {
          const target = this.randInt(1, 5);
          const count = target;
          const [sN, sD] = this.simplifyFraction(count, 6);
          return {
            chapterId: 'Org4',
            tier: 1,
            title: "Probabilité d'un événement simple (Dé à 6 faces)",
            statement: `On lance un dé équilibré à 6 faces numérotées de 1 à 6.\n**Quelle est la probabilité d'obtenir un nombre inférieur ou égal à $${target}$ ?**\n*(Donner le résultat sous forme de fraction irréductible)*`,
            type: 'exact',
            answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
            placeholder: "Ex: 1/2",
            hint1: `Le nombre d'issues favorables est $${count}$ (les nombres de 1 à $${target}$). Total d'issues : 6. Forme la fraction $${count}/6$ et simplifie.`,
            solution: `$$P = \\frac{\\text{Issues favorables}}{\\text{Total issues}} = \\frac{${count}}{6} = ${this.formatFraction(count, 6)}$$`
          };
        } else if (mode === 'geq') {
          const target = this.randInt(2, 6);
          const count = 7 - target;
          const [sN, sD] = this.simplifyFraction(count, 6);
          return {
            chapterId: 'Org4',
            tier: 1,
            title: "Probabilité d'un événement simple (Dé à 6 faces)",
            statement: `On lance un dé équilibré à 6 faces numérotées de 1 à 6.\n**Quelle est la probabilité d'obtenir un nombre supérieur ou égal à $${target}$ ?**\n*(Donner le résultat sous forme de fraction irréductible)*`,
            type: 'exact',
            answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
            placeholder: "Ex: 1/2",
            hint1: `Les issues favorables sont les nombres de $${target}$ à 6, soit $${count}$ issue(s). Total : 6.`,
            solution: `$$P = \\frac{${count}}{6} = ${this.formatFraction(count, 6)}$$`
          };
        } else {
          const target = this.randInt(1, 5);
          const count = 6 - target;
          const [sN, sD] = this.simplifyFraction(count, 6);
          return {
            chapterId: 'Org4',
            tier: 1,
            title: "Probabilité d'un événement simple (Dé à 6 faces)",
            statement: `On lance un dé équilibré à 6 faces numérotées de 1 à 6.\n**Quelle est la probabilité d'obtenir un nombre strictement supérieur à $${target}$ ?**\n*(Fraction irréductible)*`,
            type: 'exact',
            answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
            placeholder: "Ex: 1/3",
            hint1: `Les issues strictement supérieures à $${target}$ sont au nombre de $${count}$ sur 6.`,
            solution: `$$P = \\frac{${count}}{6} = ${this.formatFraction(count, 6)}$$`
          };
        }
      } else if (subType === 'die_condition') {
        const condType = this.randChoice(['pair', 'impair', 'multiple3', 'premier']);
        let count = 3;
        let condText = "un nombre pair";
        let issuesList = "2, 4, 6";
        if (condType === 'impair') {
          count = 3;
          condText = "un nombre impair";
          issuesList = "1, 3, 5";
        } else if (condType === 'multiple3') {
          count = 2;
          condText = "un multiple de 3";
          issuesList = "3, 6";
        } else if (condType === 'premier') {
          count = 3;
          condText = "un nombre premier";
          issuesList = "2, 3, 5";
        }
        const [sN, sD] = this.simplifyFraction(count, 6);
        return {
          chapterId: 'Org4',
          tier: 1,
          title: "Probabilité d'un événement au dé à 6 faces",
          statement: `On lance un dé équilibré standard à 6 faces numérotées de 1 à 6.\n**Quelle est la probabilité d'obtenir ${condText} ?**\n*(Fraction irréductible)*`,
          type: 'exact',
          answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
          placeholder: "Ex: 1/2",
          hint1: `Identifie les faces qui conviennent : ${issuesList}. Il y en a $${count}$ sur 6 faces.`,
          solution: `Les issues favorables sont $\\{${issuesList.replace(/, /g, '~;~')}\\}$${condType === 'premier' ? " (1 n'est pas premier)" : ''}, soit $${count}$ issues sur 6 au total :\n$$P = \\frac{${count}}{6} = ${this.formatFraction(count, 6)}$$`
        };
      } else {
        const colors = [
          { name: 'rouges', single: 'rouge', count: this.randInt(3, 10) },
          { name: 'bleues', single: 'bleue', count: this.randInt(2, 9) },
          { name: 'vertes', single: 'verte', count: this.randInt(2, 8) }
        ];
        if (Math.random() < 0.4) {
          colors.push({ name: 'jaunes', single: 'jaune', count: this.randInt(2, 7) });
        }
        const total = colors.reduce((acc, c) => acc + c.count, 0);
        const targetColor = this.randChoice(colors);
        const [sN, sD] = this.simplifyFraction(targetColor.count, total);
        const descList = colors.map(c => `$${c.count}$ boules ${c.name}`).join(', ');
        return {
          chapterId: 'Org4',
          tier: 1,
          title: "Probabilité d'un tirage dans une urne",
          statement: `Une urne contient ${descList} (soit $${total}$ boules au total).\nOn tire une boule au hasard.\n**Quelle est la probabilité de tirer une boule ${targetColor.single} ?**\n*(Fraction irréductible)*`,
          type: 'exact',
          answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
          placeholder: "Ex: 1/3",
          hint1: `Nombre de boules ${targetColor.name} : $${targetColor.count}$. Total de boules : $${total}$. Forme le quotient $\\frac{${targetColor.count}}{${total}}$.`,
          solution: `$$P(\\text{${targetColor.single}}) = \\frac{${targetColor.count}}{${total}} = ${this.formatFraction(targetColor.count, total)}$$`
        };
      }
    } else if (t === 2) {
      const nTotal = this.randChoice([10, 12, 15, 16, 20, 24, 25, 30, 40, 50, 60, 100]);
      const nFav = this.randInt(2, nTotal - 2);
      const nContraire = nTotal - nFav;
      const [sN, sD] = this.simplifyFraction(nContraire, nTotal);
      return {
        chapterId: 'Org4',
        tier: 2,
        title: "Probabilité de l'événement contraire",
        statement: `Une urne contient $${nTotal}$ boules indiscernables au toucher dont $${nFav}$ sont gagnantes.\nOn tire une boule au hasard.\n**Quelle est la probabilité de tirer une boule perdante (non gagnante) ?**\n*(Fraction irréductible)*`,
        type: 'exact',
        answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
        placeholder: "Ex: 3/5",
        hint1: `Utilise la formule de l'événement contraire : $P(\\bar{A}) = 1 - P(A) = 1 - \\frac{${nFav}}{${nTotal}}$.`,
        solution: `Le nombre de boules perdantes est $${nTotal} - ${nFav} = ${nContraire}$.\n$$P(\\bar{A}) = 1 - \\frac{${nFav}}{${nTotal}} = \\frac{${nContraire}}{${nTotal}} = ${this.formatFraction(nContraire, nTotal)}$$`
      };
    } else if (t === 3) {
      const r = this.randInt(2, 6);
      const v = this.randInt(2, 6);
      const tot = r + v;
      const subType = this.randChoice(['two_red', 'two_green', 'one_each']);
      if (subType === 'two_red') {
        const pNum = r * r;
        const pDen = tot * tot;
        const [sN, sD] = this.simplifyFraction(pNum, pDen);
        return {
          chapterId: 'Org4',
          tier: 3,
          title: "Deux tirages avec remise : tableau à double entrée",
          statement: `Un sac contient $${r}$ billes rouges et $${v}$ billes vertes (soit $${tot}$ billes au total).\nOn tire une première bille au hasard, on note sa couleur, puis on la **remet** dans le sac avant de tirer une seconde bille.\n\n**Quelle est la probabilité d'obtenir deux billes rouges consécutives ?**\n*(Fraction irréductible)*`,
          type: 'exact',
          answer: `${sN}/${sD}`,
          placeholder: "Ex: 4/25",
          hint1: `Avec remise, toutes les cases du tableau à double entrée des billes numérotées sont possibles. Compte les cases « deux rouges », puis divise par le nombre total de cases.`,
          solution: `On numérote les $${tot}$ billes. Le tableau à double entrée des deux tirages (1er tirage en ligne, 2e tirage en colonne) compte $${tot} \\times ${tot} = ${pDen}$ cases équiprobables, car la bille est remise.\nDeux billes rouges : $${r} \\times ${r} = ${pNum}$ cases.\n$$P = \\frac{${pNum}}{${pDen}}${this.gcd(pNum, pDen) > 1 ? ` = ${this.formatFraction(pNum, pDen)}` : ''}$$\n**Conclusion** : $P = ${this.formatFraction(pNum, pDen)}$.`
        };
      } else if (subType === 'two_green') {
        const pNum = v * v;
        const pDen = tot * tot;
        const [sN, sD] = this.simplifyFraction(pNum, pDen);
        return {
          chapterId: 'Org4',
          tier: 3,
          title: "Deux tirages avec remise : tableau à double entrée",
          statement: `Un sac contient $${r}$ billes rouges et $${v}$ billes vertes (soit $${tot}$ billes au total).\nOn tire une première bille au hasard, on note sa couleur, puis on la **remet** dans le sac avant de tirer une seconde bille.\n\n**Quelle est la probabilité d'obtenir deux billes vertes consécutives ?**\n*(Fraction irréductible)*`,
          type: 'exact',
          answer: `${sN}/${sD}`,
          placeholder: "Ex: 9/25",
          hint1: `Avec remise, toutes les cases du tableau à double entrée des billes numérotées sont possibles. Compte les cases « deux vertes », puis divise par le nombre total de cases.`,
          solution: `On numérote les $${tot}$ billes. Le tableau à double entrée des deux tirages (1er tirage en ligne, 2e tirage en colonne) compte $${tot} \\times ${tot} = ${pDen}$ cases équiprobables, car la bille est remise.\nDeux billes vertes : $${v} \\times ${v} = ${pNum}$ cases.\n$$P = \\frac{${pNum}}{${pDen}}${this.gcd(pNum, pDen) > 1 ? ` = ${this.formatFraction(pNum, pDen)}` : ''}$$\n**Conclusion** : $P = ${this.formatFraction(pNum, pDen)}$.`
        };
      } else {
        const pNum = 2 * r * v;
        const pDen = tot * tot;
        const [sN, sD] = this.simplifyFraction(pNum, pDen);
        return {
          chapterId: 'Org4',
          tier: 3,
          title: "Deux tirages avec remise : deux couleurs différentes",
          statement: `Un sac contient $${r}$ billes rouges et $${v}$ billes vertes (soit $${tot}$ billes au total).\nOn tire une bille avec remise, puis une seconde.\n\n**Quelle est la probabilité d'obtenir deux billes de couleurs différentes (une rouge et une verte, peu importe l'ordre) ?**\n*(Fraction irréductible)*`,
          type: 'exact',
          answer: `${sN}/${sD}`,
          placeholder: "Ex: 12/25",
          hint1: `Avec remise, toutes les cases du tableau à double entrée des billes numérotées sont possibles. Compte les cases « rouge puis verte » et « verte puis rouge », puis divise par le nombre total de cases.`,
          solution: `On numérote les $${tot}$ billes. Le tableau à double entrée des deux tirages (1er tirage en ligne, 2e tirage en colonne) compte $${tot} \\times ${tot} = ${pDen}$ cases équiprobables, car la bille est remise.\nRouge puis verte : $${r} \\times ${v} = ${r * v}$ cases ; verte puis rouge : $${v} \\times ${r} = ${r * v}$ cases.\n$$P = \\frac{${r * v} + ${r * v}}{${pDen}} = \\frac{${pNum}}{${pDen}}${this.gcd(pNum, pDen) > 1 ? ` = ${this.formatFraction(pNum, pDen)}` : ''}$$\n**Conclusion** : $P = ${this.formatFraction(pNum, pDen)}$.`
        };
      }
    } else {
      const r = this.randInt(2, 7);
      const v = this.randInt(2, 7);
      const tot = r + v;
      const den = tot * (tot - 1);
      const targetType = this.randChoice(['same_color', 'two_red', 'diff_color']);
      if (targetType === 'same_color') {
        const num = r * (r - 1) + v * (v - 1);
        const [sN, sD] = this.simplifyFraction(num, den);
        return {
          chapterId: 'Org4',
          tier: 4,
          title: "Défi Seconde : Tirage SANS remise (Même couleur)",
          statement: `Une urne opaque contient $${r}$ boules rouges et $${v}$ boules vertes (soit $${tot}$ boules au total).\nOn tire successivement et **SANS remise** deux boules au hasard dans l'urne.\n\n**Calculer la probabilité que les deux boules tirées soient de la même couleur (deux rouges OU deux vertes).**\n*(Fraction irréductible)*`,
          type: 'exact',
          answer: `${sN}/${sD}`,
          placeholder: "Ex: 7/15",
          hint1: `Imagine le tableau à double entrée des boules numérotées, diagonale barrée. Compte les cases « deux rouges » et « deux vertes », puis divise par le nombre de cases non barrées.`,
          solution: `On numérote les $${tot}$ boules et on imagine le tableau à double entrée des deux tirages (1er tirage en ligne, 2e tirage en colonne). Une boule ne pouvant pas sortir deux fois, on barre la diagonale : il reste $${tot} \\times ${tot} - ${tot} = ${den}$ cases équiprobables.\nDeux rouges : $${r} \\times ${r - 1} = ${r * (r - 1)}$ cases.\nDeux vertes : $${v} \\times ${v - 1} = ${v * (v - 1)}$ cases.\n$$P = \\frac{${r * (r - 1)} + ${v * (v - 1)}}{${den}} = \\frac{${num}}{${den}}${this.gcd(num, den) > 1 ? ` = ${this.formatFraction(num, den)}` : ''}$$\n**Conclusion** : $P = ${this.formatFraction(num, den)}$.`
        };
      } else if (targetType === 'two_red') {
        const num = r * (r - 1);
        const [sN, sD] = this.simplifyFraction(num, den);
        return {
          chapterId: 'Org4',
          tier: 4,
          title: "Défi Seconde : Tirage SANS remise (Deux rouges)",
          statement: `Une urne opaque contient $${r}$ boules rouges et $${v}$ boules vertes (soit $${tot}$ boules au total).\nOn tire successivement et **SANS remise** deux boules au hasard.\n\n**Calculer la probabilité de tirer deux boules rouges consécutives.**\n*(Fraction irréductible)*`,
          type: 'exact',
          answer: `${sN}/${sD}`,
          placeholder: "Ex: 2/15",
          hint1: `Imagine le tableau à double entrée des boules numérotées, diagonale barrée. Compte les cases « deux rouges », puis divise par le nombre de cases non barrées.`,
          solution: `On numérote les $${tot}$ boules et on imagine le tableau à double entrée des deux tirages (1er tirage en ligne, 2e tirage en colonne). Une boule ne pouvant pas sortir deux fois, on barre la diagonale : il reste $${tot} \\times ${tot} - ${tot} = ${den}$ cases équiprobables.\nDeux rouges : $${r} \\times ${r - 1} = ${num}$ cases.\n$$P = \\frac{${num}}{${den}}${this.gcd(num, den) > 1 ? ` = ${this.formatFraction(num, den)}` : ''}$$\n**Conclusion** : $P = ${this.formatFraction(num, den)}$.`
        };
      } else {
        const num = 2 * r * v;
        const [sN, sD] = this.simplifyFraction(num, den);
        return {
          chapterId: 'Org4',
          tier: 4,
          title: "Défi Seconde : Tirage SANS remise (Couleurs différentes)",
          statement: `Une urne opaque contient $${r}$ boules rouges et $${v}$ boules vertes (soit $${tot}$ boules au total).\nOn tire successivement et **SANS remise** deux boules au hasard.\n\n**Calculer la probabilité de tirer deux boules de couleurs différentes (une rouge et une verte).**\n*(Fraction irréductible)*`,
          type: 'exact',
          answer: `${sN}/${sD}`,
          placeholder: "Ex: 8/15",
          hint1: `Imagine le tableau à double entrée des boules numérotées, diagonale barrée. Compte les cases « rouge puis verte » et « verte puis rouge », puis divise par le nombre de cases non barrées.`,
          solution: `On numérote les $${tot}$ boules et on imagine le tableau à double entrée des deux tirages (1er tirage en ligne, 2e tirage en colonne). Une boule ne pouvant pas sortir deux fois, on barre la diagonale : il reste $${tot} \\times ${tot} - ${tot} = ${den}$ cases équiprobables.\nRouge puis verte : $${r} \\times ${v} = ${r * v}$ cases ; verte puis rouge : $${v} \\times ${r} = ${r * v}$ cases.\n$$P = \\frac{${r * v} + ${r * v}}{${den}} = \\frac{${num}}{${den}}${this.gcd(num, den) > 1 ? ` = ${this.formatFraction(num, den)}` : ''}$$\n**Conclusion** : $P = ${this.formatFraction(num, den)}$.`
        };
      }
    }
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
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_Org4() {
      const r = rnd(1, 4), n = rnd(r + 1, 9);
      return {
        type: 'relations', sujet: 'deux tirages successifs', intro: `Une urne contient $${n}$ boules, dont $${r}$ ${r > 1 ? 'rouges' : 'rouge'}. On tire une boule, on la remet, puis on en tire une autre. ${nom()} cherche la probabilité d'obtenir deux fois une rouge.`, fausse: 2, v: { p: r * r / n / n },
        lignes: [{ t: `À chaque tirage, la probabilité d'obtenir une rouge est $${fr(r, n)}$.`, c: `${r}/${n} = ${r}/${n}` }, { t: `Pour deux tirages, on ajoute : $p = ${fr(r, n)} + ${fr(r, n)}$.`, c: `p = ${r}/${n}+${r}/${n}` }, `$p = ${G.formatFraction(2 * r, n)}$`],
        pourquoi: `Obtenir une rouge **et encore** une rouge est plus rare qu'en obtenir une seule. Un tableau à double entrée a $${n} \\times ${n} = ${n * n}$ cases équiprobables, dont $${r} \\times ${r} = ${r * r}$ pour « rouge, rouge ».`,
        correction: `$p = ${fr(r, n)} \\times ${fr(r, n)} = ${G.formatFraction(r * r, n * n)}$.`,
        demande: 'Quelle est cette probabilité ?\n\n*Écrire une fraction irréductible, par exemple 3/4.*', reponse: qa(r * r, n * n), cible: 'p',
        indice: 'Le résultat doit-il être plus grand ou plus petit que la probabilité d\'un seul succès ?', indice2: 'Imagine un tableau à double entrée : combien de cases en tout, et combien pour « rouge, rouge » ?'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["Org4"] = "16bca6";

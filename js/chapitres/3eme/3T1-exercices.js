// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate3T1(tier = 1, mastery = 0) {
    return this._h3a_run('3T1', tier, mastery, {
      1: ['tab1', 'prio1', 'form1'],
      2: ['stretch2', 'right2', 'si2', 'fct2'],
      3: ['somme3', 'suite3', 'abs3', 'freq3'],
      4: ['tabb4', 'tarif4', 'si4', 'moyp4']
    });
  },
_h3a_sheet(cols, rows) {
    const cell = c => (c === '' || c === null || c === undefined) ? '' : (String(c).startsWith('=') ? `\\texttt{${c}}` : (typeof c === 'number' ? this.formatDecimal(c) : `\\text{${c}}`));
    let s = `$$\\begin{array}{|c|${cols.map(() => 'c').join('|')}|}\\hline & ${cols.map(c => `\\textbf{${c}}`).join(' & ')} \\\\ \\hline `;
    for (const r of rows) s += `\\textbf{${r[0]}} & ${r.slice(1).map(cell).join(' & ')} \\\\ \\hline `;
    return s + '\\end{array}$$';
  },
_h3a_3T1_tab1(t) {
    const a = this.randInt(2, 9), b = this.randInt(1, 20), x = this.randInt(-6, 12, [0]);
    const op = this.randChoice(['+', '-']);
    const v = op === '+' ? a * x + b : a * x - b;
    const sheet = this._h3a_sheet(['A', 'B'], [[1, 'x', 'résultat'], [2, x, `=${a}*A2${op}${b}`]]);
    return {
      title: 'Tableur : calculer la valeur d\'une formule',
      statement: `Voici un extrait de feuille de calcul. La cellule B2 contient une formule.\n${sheet}\n**Quelle valeur s'affiche dans la cellule B2 ?**`,
      answer: `${v}`,
      hint1: 'Dans la formule, remplace la référence A2 par le contenu de la cellule A2, puis effectue le calcul en respectant les priorités.',
      hint2: `A2 contient $${x}$ : la formule revient à calculer $${a} \\times ${this._h3a_p(x)} ${op} ${b}$. Commence par la multiplication.`,
      solution: `A2 contient $${x}$, donc B2 calcule $${a} \\times ${this._h3a_p(x)} ${op} ${b} = ${a * x} ${op} ${b} = ${v}$.\n**Conclusion** : la cellule B2 affiche ${v}.`,
      _v: { k: '3T1.tab1', a, b, x, op }
    };
  },
_h3a_3T1_stretch2(t) {
    const a = this.randInt(1, 4), c = this.randInt(-9, 9, [0]);
    const xs = [this.randInt(-3, 2)]; for (let i = 1; i < 5; i++) xs.push(xs[0] + i);
    const r = this.randInt(3, 6);
    const x = xs[r - 2];
    const formula = `=${a === 1 ? '' : `${a}*`}A2*A2${c > 0 ? '+' : '-'}${Math.abs(c)}`;
    const v = a * x * x + c;
    const rows = xs.map((xv, i) => [i + 2, xv, i === 0 ? formula : '']);
    const sheet = this._h3a_sheet(['A', 'B'], [[1, 'x', 'f(x)'], ...rows]);
    return {
      title: 'Tableur : recopier une formule vers le bas',
      statement: `Dans la feuille de calcul ci-dessous, on a saisi une formule en B2, puis on l'a étirée (recopiée) vers le bas jusqu'à B6.\n${sheet}\n**Quelle valeur s'affiche dans la cellule B${r} ?**`,
      answer: `${v}`,
      hint1: `Quand on recopie une formule vers le bas, les références de ligne s'adaptent : écris la formule qui se trouve en B${r}, puis calcule-la.`,
      hint2: "Rappel : en recopiant vers le bas, une référence relative comme A2 devient A3, A4… (le numéro de ligne augmente de 1 à chaque ligne).",
      solution: `En B${r}, la formule devient « ${formula.replace(/A2/g, `A${r}`)} ».\nA${r} contient $${x}$, donc B${r} $= ${a === 1 ? '' : `${a} \\times `}${this._h3a_p(x)}^2 ${c > 0 ? '+' : '-'} ${Math.abs(c)} = ${v}$.\n**Conclusion** : B${r} affiche ${v}.`,
      _v: { k: '3T1.stretch2', a, c, x }
    };
  },
_h3a_3T1_somme3(t) {
    const vals = []; for (let i = 0; i < 5; i++) vals.push(this.randInt(5, 40));
    const fn = this.randChoice(['SOMME', 'MOYENNE']);
    const S = vals.reduce((a, b) => a + b, 0);
    if (fn === 'MOYENNE' && !Number.isInteger(S * 10 / 5)) return this._h3a_3T1_somme3(t);
    const v = fn === 'SOMME' ? S : this.roundNum(S / 5);
    const rows = vals.map((x, i) => [i + 2, `Jour ${i + 1}`, x]);
    rows.push([7, 'Bilan', `=${fn}(B2:B6)`]);
    const sheet = this._h3a_sheet(['A', 'B'], [[1, 'Jour', 'Visiteurs'], ...rows]);
    return {
      title: `Tableur : fonction ${fn}`,
      statement: `Un musée relève son nombre de visiteurs (en centaines) sur cinq jours :\n${sheet}\n**Quelle valeur s'affiche dans la cellule B7 ?**`,
      answer: `${v}`,
      hint1: fn === 'SOMME' ? 'La plage B2:B6 désigne les cinq cellules de B2 à B6 : additionne leurs contenus.' : 'La plage B2:B6 désigne les cinq cellules de B2 à B6 : calcule la moyenne de leurs contenus.',
      hint2: fn === 'SOMME' ? `Les deux premières cellules donnent $${vals[0]} + ${vals[1]} = ${vals[0] + vals[1]}$. Ajoute les trois suivantes.` : `Calcule d'abord la somme $${vals.join(' + ')}$, puis divise-la par le nombre de cellules de la plage.`,
      solution: `Somme : $${vals.join(' + ')} = ${S}$.${fn === 'MOYENNE' ? `\nMoyenne : $${S} \\div 5 = ${this.formatDecimal(v)}$.` : ''}\n**Conclusion** : B7 affiche ${this.formatDecimal(v, { text: true })}.`,
      _v: { k: '3T1.somme3', vals, fn }
    };
  },
_h3a_3T1_suite3(t) {
    const u0 = this.randInt(1, 6), m = this.randInt(2, 3), c = this.randInt(-4, 5, [0]);
    const r = this.randInt(4, 6);
    const seq = [u0]; for (let i = 1; i < r; i++) seq.push(m * seq[i - 1] + c);
    const formula = `=${m}*A1${c > 0 ? '+' : '-'}${Math.abs(c)}`;
    const sheet = this._h3a_sheet(['A'], [[1, u0], [2, formula], [3, ''], ['...', '']]);
    return {
      title: 'Tableur : formule qui utilise la cellule du dessus',
      statement: `On saisit $${u0}$ en A1 et la formule « ${formula} » en A2, puis on étire la formule vers le bas.\n${sheet}\n**Quelle valeur s'affiche dans la cellule A${r} ?**`,
      answer: `${seq[r - 1]}`,
      hint1: `Après recopie, la cellule A3 contient la formule « =${m}*A2${c > 0 ? '+' : '-'}${Math.abs(c)} » : chaque cellule se calcule à partir de celle du dessus. Calcule les cellules une par une.`,
      hint2: `A2 vaut $${m} \\times ${u0} ${c > 0 ? '+' : '-'} ${Math.abs(c)} = ${seq[1]}$. Calcule A3 de la même façon à partir de A2, et ainsi de suite jusqu'à A${r}.`,
      solution: `Valeurs successives : ${seq.map((v, i) => `A${i + 1} = ${v}`).join(' ; ')}.\n**Conclusion** : A${r} affiche ${seq[r - 1]}.`,
      _v: { k: '3T1.suite3', u0, m, c, r }
    };
  },
_h3a_3T1_tabb4(t) {
    const pA = this.randInt(8, 15), pB = pA + this.randInt(3, 8), ab = this.randInt(30, 120);
    const n = Math.floor(ab / (pB - pA)) + 1;
    const sheet = this._h3a_sheet(['A', 'B', 'C'], [[1, 'Nombre de mois', 'Offre 1 (euros)', 'Offre 2 (euros)'], [2, 1, `=${ab}+${pA}*A2`, `=${pB}*A2`], [3, 2, '', ''], ['...', '...', '', '']]);
    return {
      title: 'Défi type brevet : tableur et comparaison d\'offres',
      statement: `Pour comparer deux abonnements, on a préparé la feuille de calcul ci-dessous ; les formules de B2 et C2 ont été étirées vers le bas.\n${sheet}\n**À partir de quel nombre de mois l'offre 2 devient-elle strictement plus chère que l'offre 1 ?**`,
      answer: `${n}`,
      hint1: 'Traduis les formules : l\'offre 1 coûte un montant fixe plus un prix par mois, l\'offre 2 un prix par mois seulement. En notant $x$ le nombre de mois, écris l\'équation qui traduit « les deux offres ont le même prix ».',
      hint2: `Résous $${ab} + ${pA}x = ${pB}x$. L'offre 2 augmente plus vite : compare ensuite les deux offres (ou calcule les lignes du tableau) pour les nombres entiers de mois situés juste autour de la solution.`,
      solution: `Offre 1 : $${ab} + ${pA}x$ ; offre 2 : $${pB}x$.\n**Égalité des prix** : $$${ab} + ${pA}x = ${pB}x \\iff ${ab} = ${pB - pA}x \\iff x = \\dfrac{${ab}}{${pB - pA}}$$\nOr $\\dfrac{${ab}}{${pB - pA}} ${this.eqOrApprox(ab, pB - pA, 2)}$.\n**Comparaison** : l'offre 2 augmente plus vite ($${pB}$ € par mois contre $${pA}$ €), donc elle devient plus chère après cette valeur. Pour ${n - 1} mois, offre 1 : ${ab + pA * (n - 1)} € ; offre 2 : ${pB * (n - 1)} €. Pour ${n} mois, offre 1 : ${ab + pA * n} € ; offre 2 : ${pB * n} €.\n**Conclusion** : à partir de ${n} mois.`,
      _v: { k: '3T1.tabb4', pA, pB, ab }
    };
  },
_h3a_3T1_prio1(t) {
    const form = this.randInt(0, 3);
    const a = this.randInt(-9, 9, [-1, 0, 1]), b = this.randInt(-6, 6, [0, 1]), c = this.randInt(2, 9);
    const F = ['=A2+B2*C2', '=(A2+B2)*C2', '=A2-B2*C2', '=A2*A2-B2*C2'][form];
    const P = x => this._h3a_p(x);
    const calc = [
      [`${P(a)} + ${P(b)} \\times ${c}`, `${P(a)} + ${P(b * c)}`, a + b * c],
      [`(${P(a)} + ${P(b)}) \\times ${c}`, `${P(a + b)} \\times ${c}`, (a + b) * c],
      [`${P(a)} - ${P(b)} \\times ${c}`, `${P(a)} - ${P(b * c)}`, a - b * c],
      [`${P(a)} \\times ${P(a)} - ${P(b)} \\times ${c}`, `${a * a} - ${P(b * c)}`, a * a - b * c]
    ][form];
    const v = calc[2];
    const sheet = this._h3a_sheet(['A', 'B', 'C', 'D'], [[1, 'a', 'b', 'c', 'résultat'], [2, a, b, c, F]]);
    const h2 = [
      'Rappel : la multiplication est prioritaire sur l\'addition : calcule d\'abord le produit des contenus de B2 et de C2, puis ajoute le contenu de A2.',
      'Rappel : les calculs entre parenthèses sont effectués en premier : additionne d\'abord les contenus de A2 et de B2, puis multiplie par le contenu de C2.',
      'Rappel : la multiplication est prioritaire sur la soustraction : calcule d\'abord le produit des contenus de B2 et de C2, puis soustrais-le du contenu de A2. Soustraire un nombre négatif revient à ajouter son opposé.',
      'Rappel : A2*A2 est le carré du contenu de A2 (le carré d\'un nombre négatif est positif). Calcule les deux produits avant la soustraction ; soustraire un nombre négatif revient à ajouter son opposé.'
    ][form];
    return {
      title: 'Tableur : priorités et nombres relatifs dans une formule',
      statement: `Voici un extrait de feuille de calcul. La cellule D2 contient une formule.\n${sheet}\n**Quelle valeur s'affiche dans la cellule D2 ?**`,
      answer: `${v}`,
      hint1: 'Remplace chaque référence de cellule par son contenu, en écrivant les nombres négatifs entre parenthèses, puis effectue le calcul en respectant les priorités.',
      hint2: h2,
      solution: `D2 calcule $${calc[0]} = ${calc[1]} = ${v}$.\n**Conclusion** : la cellule D2 affiche ${v}.`,
      _v: { k: '3T1.prio1', form, a, b, c }
    };
  },
_h3a_3T1_form1(t) {
    const ctx = this.randChoice(['prix', 'perim', 'moy']);
    const code = s => `\`${s}\``;
    let sheet, intro, cell, good, wrongs, sol, h1, h2;
    const p = this.randInt(3, 15), f = this.randInt(2, 9);
    if (ctx === 'prix') {
      sheet = this._h3a_sheet(['A', 'B'], [[1, 'Nombre de places', 'Prix à payer (euros)'], [2, this.randInt(2, 9), '?']]);
      intro = `Un site vend des places de concert à ${p} € l'une ; chaque commande coûte en plus ${f} € de frais de dossier. On prépare la feuille de calcul suivante :`;
      cell = 'B2'; good = `=${p}*A2+${f}`;
      wrongs = [`=${p}*(A2+${f})`, `${p}*A2+${f}`, `=(${p}+${f})*A2`, `=${p}+A2*${f}`];
      h1 = 'Écris d\'abord le calcul en mots : prix d\'une place multiplié par le nombre de places, puis ajout des frais. Remplace ensuite le nombre de places par la référence de la cellule qui le contient.';
      h2 = 'Rappel : une formule commence toujours par le signe « = » ; la multiplication est prioritaire, des parenthèses ne servent que si une addition doit être faite avant une multiplication.';
      sol = `Le prix à payer est : prix d'une place × nombre de places + frais. Le nombre de places est en A2, donc on saisit ${code(good)}. Sans le signe « = », le tableur afficherait le texte au lieu de calculer ; avec des parenthèses autour de A2 et des frais, on paierait les frais pour chaque place.`;
    } else if (ctx === 'perim') {
      sheet = this._h3a_sheet(['A', 'B', 'C'], [[1, 'Longueur (cm)', 'Largeur (cm)', 'Périmètre (cm)'], [2, this.randInt(8, 30), this.randInt(2, 7), '?']]);
      intro = 'On veut calculer le périmètre d\'un rectangle à l\'aide de la feuille de calcul suivante :';
      cell = 'C2'; good = '=2*(A2+B2)';
      wrongs = ['=2*A2+B2', '2*(A2+B2)', '=A2*B2', '=A2+B2*2'];
      h1 = 'Le périmètre d\'un rectangle est le double de la somme de sa longueur et de sa largeur : traduis ce calcul avec les références des cellules.';
      h2 = 'Rappel : une formule commence toujours par le signe « = », et la multiplication est prioritaire sur l\'addition : pour doubler une somme, il faut des parenthèses.';
      sol = `Le périmètre vaut $2 \\times (\\text{longueur} + \\text{largeur})$ ; la longueur est en A2 et la largeur en B2, donc on saisit ${code(good)}. Sans parenthèses, seule la longueur serait doublée ; le produit des deux cellules donnerait l'aire.`;
    } else {
      sheet = this._h3a_sheet(['A', 'B', 'C', 'D'], [[1, 'Note 1', 'Note 2', 'Note 3', 'Moyenne'], [2, this.randInt(5, 20), this.randInt(5, 20), this.randInt(5, 20), '?']]);
      intro = 'Un élève range ses trois notes sur 20 dans la feuille de calcul suivante :';
      cell = 'D2'; good = '=(A2+B2+C2)/3';
      wrongs = ['=A2+B2+C2/3', '(A2+B2+C2)/3', '=(A2+B2+C2)*3', '=A2+B2+C2'];
      h1 = 'La moyenne de trois notes s\'obtient en divisant leur somme par le nombre de notes : traduis ce calcul avec les références des cellules.';
      h2 = 'Rappel : une formule commence toujours par le signe « = », et la division est prioritaire sur l\'addition : pour diviser une somme, il faut des parenthèses.';
      sol = `Moyenne = somme des trois notes ÷ 3. Les notes sont en A2, B2 et C2, donc on saisit ${code(good)}. Sans parenthèses, seule la troisième note serait divisée par 3.`;
    }
    const q = {
      title: 'Tableur : choisir la formule à saisir',
      statement: `${intro}\n${sheet}\n**Quelle formule faut-il saisir dans la cellule ${cell} ?**`,
      hint1: h1,
      hint2: h2,
      solution: `${sol}\n**Conclusion** : la formule à saisir en ${cell} est ${code(good)}.`,
      _v: { k: '3T1.form1', ctx, p, f }
    };
    return this._h3a_mcq(q, code(good), this.shuffle(wrongs).map(code), 4);
  },
_h3a_3T1_right2(t) {
    const a = this.randInt(2, 9), b = this.randInt(-9, 9, [0]);
    const x0 = this.randInt(-4, 2);
    const cols = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
    const xs = [0, 1, 2, 3, 4, 5].map(i => x0 + i);
    const L = this.randChoice(['D', 'E', 'F', 'G']);
    const idx = cols.indexOf(L);
    const x = xs[idx - 1];
    const sg = b > 0 ? '+' : '-', bb = Math.abs(b);
    const fx = ref => `=${a}*${ref}${sg}${bb}`;
    const mode = this.randChoice(['val', 'form']);
    const sheet = this._h3a_sheet(cols, [[1, 'x', ...xs], [2, 'f(x)', fx('B1'), '', '', '', '', '']]);
    const v = a * x + b;
    const q = {
      title: 'Tableur : recopier une formule vers la droite',
      statement: `Dans la feuille de calcul ci-dessous, on a saisi une formule en B2, puis on l'a recopiée vers la droite jusqu'à G2.\n${sheet}\n**${mode === 'val' ? `Quelle valeur s'affiche dans la cellule ${L}2 ?` : `Quelle formule contient la cellule ${L}2 ?`}**`,
      hint1: mode === 'val' ? `Écris d'abord la formule que contient la cellule ${L}2 après la recopie, puis remplace la référence par le contenu de la cellule correspondante.` : 'Compte de combien de colonnes on s\'est déplacé vers la droite depuis la cellule B2 : chaque référence relative se décale d\'autant de colonnes.',
      hint2: 'Rappel : en recopiant vers la droite, la lettre de colonne d\'une référence relative avance d\'un rang à chaque colonne (B1 devient C1, puis D1…), tandis que le numéro de ligne ne change pas.',
      solution: `En recopiant vers la droite, la lettre de colonne change mais pas le numéro de ligne : en ${L}2, la formule devient \`${fx(L + '1')}\`.${mode === 'val' ? `\n${L}1 contient $${x}$, donc ${L}2 affiche $${a} \\times ${this._h3a_p(x)} ${sg} ${bb} = ${v}$.` : ''}\n**Conclusion** : ${mode === 'val' ? `la cellule ${L}2 affiche ${v}` : `la cellule ${L}2 contient \`${fx(L + '1')}\``}.`,
      _v: { k: '3T1.right2', mode, a, b, L, x }
    };
    if (mode === 'val') { q.answer = `${v}`; return q; }
    const code = s => `\`${s}\``;
    return this._h3a_mcq(q, code(fx(L + '1')), [fx('B1'), fx(L + '2'), fx('B' + idx), fx(cols[idx - 1] + '1')].map(code), 4);
  },
_h3a_3T1_si2(t) {
    const kind = this.randChoice(['remise', 'port', 'pct']);
    let S, R, F, intro, h2;
    const vals = [];
    if (kind === 'remise') {
      S = this.randChoice([50, 60, 80, 100, 150]); R = this.randInt(5, 20);
      F = `=SI(B2>=${S};B2-${R};B2)`;
      intro = `Un magasin accorde une remise de ${R} € pour tout achat d'au moins ${S} €.`;
      for (let i = 0; i < 4; i++) vals.push(this.randInt(S - 30, S + 40));
      h2 = 'Rappel : dans =SI(condition;valeur si vrai;valeur si faux), le symbole « >= » signifie « supérieur ou égal » : un montant égal au seuil vérifie la condition.';
    } else if (kind === 'port') {
      S = this.randChoice([30, 40, 50, 60]); R = this.randInt(3, 9);
      F = `=SI(B2<${S};B2+${R};B2)`;
      intro = `Un site de vente en ligne ajoute ${R} € de frais de livraison aux commandes de moins de ${S} € ; au-delà, la livraison est gratuite.`;
      for (let i = 0; i < 4; i++) vals.push(this.randInt(S - 25, S + 30));
      h2 = 'Rappel : dans =SI(condition;valeur si vrai;valeur si faux), le symbole « < » signifie « strictement inférieur » : un montant égal au seuil ne vérifie pas la condition.';
    } else {
      S = this.randChoice([50, 80, 100, 120]); R = 10;
      F = `=SI(B2>${S};B2*0,9;B2)`;
      intro = `Un magasin accorde une remise de 10 % sur les achats de plus de ${S} € (strictement).`;
      for (let i = 0; i < 4; i++) vals.push(10 * this.randInt(S / 10 - 4, S / 10 + 6));
      h2 = 'Rappel : dans =SI(condition;valeur si vrai;valeur si faux), le symbole « > » signifie « strictement supérieur ». Multiplier un montant par 0,9 revient à lui retirer 10 %.';
    }
    const r = this.randInt(3, 5);
    if (Math.random() < 0.3) vals[r - 2] = S;
    const X = vals[r - 2];
    const ok = kind === 'remise' ? X >= S : kind === 'port' ? X < S : X > S;
    const v = !ok ? X : kind === 'remise' ? X - R : kind === 'port' ? X + R : X * 9 / 10;
    const rows = vals.map((x, i) => [i + 2, `Client ${i + 1}`, x, i === 0 ? F : '']);
    const sheet = this._h3a_sheet(['A', 'B', 'C'], [[1, 'Client', 'Montant (euros)', 'À payer (euros)'], ...rows]);
    const sym = kind === 'remise' ? '\\geqslant' : kind === 'port' ? '<' : '>';
    const calc = !ok ? `la cellule affiche le montant sans changement, soit ${X}` : kind === 'remise' ? `la cellule affiche $${X} - ${R} = ${v}$` : kind === 'port' ? `la cellule affiche $${X} + ${R} = ${v}$` : `la cellule affiche $${X} \\times 0{,}9 = ${v}$`;
    return {
      title: 'Tableur : la fonction SI',
      statement: `${intro} Pour calculer le prix à payer, on utilise la feuille ci-dessous : la formule saisie en C2 a été recopiée vers le bas jusqu'à C5.\n${sheet}\n**Quelle valeur s'affiche dans la cellule C${r} ?**`,
      answer: `${v}`,
      hint1: 'Écris la formule de la ligne demandée (les références de la ligne 2 deviennent celles de cette ligne), puis teste la condition avec le montant de cette ligne : elle indique laquelle des deux valeurs est affichée.',
      hint2: h2,
      solution: `En C${r}, la formule devient \`${F.replace(/B2/g, `B${r}`)}\`.\nB${r} contient ${X} : la condition $${X} ${sym} ${S}$ est ${ok ? 'vraie' : 'fausse'}, donc ${calc}.\n**Conclusion** : la cellule C${r} affiche ${v}.`,
      _v: { k: '3T1.si2', kind, S, R, X }
    };
  },
_h3a_3T1_fct2(t) {
    const a = this.randInt(-5, 5, [0, 1]), b = this.randInt(-9, 9, [0]);
    const x0 = this.randInt(-4, -1);
    const xs = [0, 1, 2, 3, 4, 5, 6].map(i => x0 + i);
    const ys = xs.map(x => a * x + b);
    const cols = ['B', 'C', 'D', 'E', 'F', 'G', 'H'];
    const F = `=${a}*B1${b > 0 ? '+' : '-'}${Math.abs(b)}`;
    const mode = this.randChoice(['ant', 'img']);
    const sheet = this._h3a_sheet(['A', ...cols], [[1, 'x', ...xs], [2, 'f(x)', ...ys]]);
    const intro = `On a programmé une fonction $f$ dans un tableur : la cellule B2 contient la formule \`${F}\`, recopiée vers la droite jusqu'à H2.\n${sheet}`;
    if (mode === 'ant') {
      const j = this.randInt(0, 6), v = ys[j];
      return {
        title: 'Tableur et fonction : lire un antécédent',
        statement: `${intro}\n**D'après la feuille de calcul, quel est l'antécédent de $${v}$ par la fonction $f$ ?**`,
        answer: `${xs[j]}`,
        hint1: 'Un antécédent d\'un nombre est une valeur de x dont l\'image est ce nombre : cherche ce nombre dans la ligne des images, puis lis la valeur de x dans la même colonne.',
        hint2: 'Rappel : si f(x) = y, on dit que y est l\'image de x par f et que x est un antécédent de y. Les images sont dans la ligne 2, les valeurs de x dans la ligne 1.',
        solution: `Le nombre $${v}$ apparaît dans la ligne 2, en ${cols[j]}2 ; au-dessus, ${cols[j]}1 contient $${xs[j]}$. Donc $f(${xs[j]}) = ${v}$.\n**Conclusion** : l'antécédent de $${v}$ par $f$ est $${xs[j]}$.`,
        _v: { k: '3T1.fct2', mode, a, b, v }
      };
    }
    const X = this.randInt(10, 30), v = a * X + b;
    return {
      title: 'Tableur et fonction : calculer une image',
      statement: `${intro}\nOn saisit le nombre $${X}$ dans la cellule I1, puis on recopie la formule jusqu'en I2.\n**Quelle valeur s'affiche dans la cellule I2 ?**`,
      answer: `${v}`,
      hint1: 'Retrouve d\'abord l\'expression de la fonction à partir de la formule : la référence de la ligne 1 joue le rôle de x. En I2, cette référence désigne la cellule I1.',
      hint2: 'Rappel : pour calculer l\'image d\'un nombre par une fonction affine, on remplace x par ce nombre dans l\'expression et on respecte les priorités : la multiplication d\'abord.',
      solution: `La formule traduit $f(x) = ${a === -1 ? '-' : a}x ${b > 0 ? '+' : '-'} ${Math.abs(b)}$. En I2, elle devient \`${F.replace('B1', 'I1')}\` :\n$$f(${X}) = ${a} \\times ${X} ${b > 0 ? '+' : '-'} ${Math.abs(b)} = ${v}$$\n**Conclusion** : la cellule I2 affiche ${v}.`,
      _v: { k: '3T1.fct2', mode, a, b, X }
    };
  },
_h3a_3T1_abs3(t) {
    const mode = this.randChoice(['abs', 'remise', 'nodollar']);
    const r = this.randInt(3, 6);
    if (mode === 'remise') {
      const tau = this.randChoice([10, 20, 25, 30, 40, 50]);
      const prix = []; for (let i = 0; i < 5; i++) prix.push(20 * this.randInt(1, 12));
      const F = '=A2-A2*\\$D\\$1/100';
      const rows = prix.map((x, i) => [i + 2, x, i === 0 ? F : '', '', '']);
      const sheet = this._h3a_sheet(['A', 'B', 'C', 'D'], [[1, 'Prix initial (euros)', 'Prix soldé (euros)', 'Remise en pourcentage', tau], ...rows]);
      const X = prix[r - 2], v = X - X * tau / 100;
      return {
        title: 'Tableur : référence absolue et pourcentage',
        statement: `Pendant les soldes, un magasin applique la même remise à tous ses articles. Le taux de remise est saisi dans la cellule D1 ; la formule saisie en B2 a été recopiée vers le bas jusqu'à B6.\n${sheet}\n**Quelle valeur s'affiche dans la cellule B${r} ?**`,
        answer: `${v}`,
        hint1: 'En recopiant vers le bas, les références relatives changent de ligne, mais une référence dont la lettre et le numéro sont précédés du symbole dollar reste la même : écris la formule de la cellule demandée.',
        hint2: 'Rappel : retirer un pourcentage d\'un prix, c\'est soustraire au prix le produit du prix par le taux, divisé par 100.',
        solution: `En B${r}, la formule devient \`=A${r}-A${r}*$D$1/100\` : A2 devient A${r}, mais la référence absolue \`$D$1\` ne change pas.\nA${r} contient ${X} et D1 contient ${tau}, donc B${r} affiche $${X} - ${X} \\times ${tau} \\div 100 = ${X} - ${X * tau / 100} = ${v}$.\n**Conclusion** : la cellule B${r} affiche ${v}.`,
        _v: { k: '3T1.abs3', mode, X, tau }
      };
    }
    const p = this.randChoice([1.5, 2, 2.5, 3, 3.5, 4, 4.5, 6]);
    const m = []; for (let i = 0; i < 5; i++) m.push(this.randInt(1, 12));
    const F = mode === 'abs' ? '=A2*\\$D\\$1' : '=A2*D1';
    const rows = m.map((x, i) => [i + 2, x, i === 0 ? F : '', '', '']);
    const sheet = this._h3a_sheet(['A', 'B', 'C', 'D'], [[1, 'Masse (kg)', 'Prix (euros)', 'Prix du kilogramme (euros)', p], ...rows]);
    const X = m[r - 2];
    if (mode === 'abs') {
      const v = this.roundNum(X * p);
      return {
        title: 'Tableur : référence absolue et recopie vers le bas',
        statement: `Un primeur calcule le prix de ses pommes selon la masse achetée. Le prix du kilogramme est saisi dans la cellule D1 ; la formule saisie en B2 a été recopiée vers le bas jusqu'à B6.\n${sheet}\n**Quelle valeur s'affiche dans la cellule B${r} ?**`,
        answer: `${v}`,
        hint1: 'En recopiant vers le bas, les références relatives changent de ligne, mais une référence dont la lettre et le numéro sont précédés du symbole dollar reste la même : écris la formule de la cellule demandée.',
        hint2: 'Rappel : une référence absolue désigne toujours la même cellule, quelle que soit la cellule où la formule est recopiée ; ici, elle désigne le prix du kilogramme.',
        solution: `En B${r}, la formule devient \`=A${r}*$D$1\` : A2 devient A${r}, mais la référence absolue \`$D$1\` ne change pas.\nA${r} contient ${X} et D1 contient ${this.formatDecimal(p, { text: true })}, donc B${r} affiche $${X} \\times ${this.formatDecimal(p)} = ${this.formatDecimal(v)}$.\n**Conclusion** : la cellule B${r} affiche ${this.formatDecimal(v, { text: true })}.`,
        _v: { k: '3T1.abs3', mode, X, p }
      };
    }
    return {
      title: 'Tableur : recopie d\'une formule sans référence absolue',
      statement: `Un primeur calcule le prix de ses pommes selon la masse achetée ; le prix du kilogramme est saisi dans la cellule D1. Il a saisi en B2 la formule \`=A2*D1\`, sans symbole dollar, puis l'a recopiée vers le bas jusqu'à B6.\n${sheet}\n**Quelle valeur s'affiche dans la cellule B${r} ?**`,
      answer: '0',
      hint1: 'En recopiant vers le bas, toutes les références relatives changent de ligne, y compris celle du prix du kilogramme : écris la formule de la cellule demandée, puis regarde ce que contient chacune des cellules qu\'elle utilise.',
      hint2: 'Rappel : sans symbole dollar, une référence est relative : recopiée une ligne plus bas, elle désigne la cellule située une ligne plus bas. Vérifie si la cellule désignée contient encore le prix du kilogramme.',
      solution: `En B${r}, la formule devient \`=A${r}*D${r - 1}\` : les deux références ont changé de ligne. Or la cellule D${r - 1} est vide, elle compte pour 0 : B${r} affiche $${X} \\times 0 = 0$.\nPour obtenir le bon prix, il fallait saisir \`=A2*$D$1\` en B2.\n**Conclusion** : la cellule B${r} affiche 0.`,
      _v: { k: '3T1.abs3', mode, X, p }
    };
  },
_h3a_3T1_freq3(t) {
    const N = this.randChoice([20, 25, 50]);
    const v0 = this.randInt(0, 1);
    const xs = [0, 1, 2, 3, 4].map(i => v0 + i);
    let eff;
    do {
      const cuts = [0, ...[1, 2, 3, 4].map(() => this.randInt(1, N - 1)).sort((u, w) => u - w), N];
      eff = [0, 1, 2, 3, 4].map(i => cuts[i + 1] - cuts[i]);
    } while (eff.some(e => e === 0));
    const mode = this.randChoice(['freq', 'moy']);
    if (mode === 'freq') {
      const r = this.randInt(2, 6), v = this.roundNum(eff[r - 2] / N);
      const rows = xs.map((x, i) => [i + 2, x, eff[i], i === 0 ? '=B2/\\$B\\$7' : '']);
      rows.push([7, 'Total', '=SOMME(B2:B6)', '']);
      const sheet = this._h3a_sheet(['A', 'B', 'C'], [[1, 'Livres lus', 'Effectif', 'Fréquence'], ...rows]);
      return {
        title: 'Tableur et statistiques : calculer une fréquence',
        statement: `On a demandé à des élèves combien de livres ils ont lus pendant les vacances. La formule saisie en C2 a été recopiée vers le bas jusqu'à C6.\n${sheet}\n**Quelle valeur s'affiche dans la cellule C${r} ?** (valeur décimale)`,
        answer: `${v}`,
        hint1: 'Commence par calculer la valeur affichée en B7 ; écris ensuite la formule de la cellule demandée : la référence de l\'effectif change de ligne, celle du total reste fixe.',
        hint2: 'Rappel : la fréquence d\'une valeur est le quotient de son effectif par l\'effectif total ; c\'est un nombre compris entre 0 et 1.',
        solution: `B7 affiche l'effectif total : $${eff.join(' + ')} = ${N}$.\nEn C${r}, la formule devient \`=B${r}/$B$7\`, donc C${r} affiche $${eff[r - 2]} \\div ${N} = ${this.formatDecimal(v)}$.\n**Conclusion** : la cellule C${r} affiche ${this.formatDecimal(v, { text: true })}.`,
        _v: { k: '3T1.freq3', mode, eff, v0, r }
      };
    }
    const prods = xs.map((x, i) => x * eff[i]);
    const S = prods.reduce((s, x) => s + x, 0), v = this.roundNum(S / N);
    const rows = xs.map((x, i) => [i + 2, x, eff[i], i === 0 ? '=A2*B2' : '']);
    rows.push([7, 'Total', '=SOMME(B2:B6)', '=SOMME(C2:C6)'], [8, 'Moyenne', '=C7/B7', '']);
    const sheet = this._h3a_sheet(['A', 'B', 'C'], [[1, 'Livres lus', 'Effectif', 'Produit'], ...rows]);
    return {
      title: 'Tableur et statistiques : moyenne pondérée',
      statement: `On a demandé à des élèves combien de livres ils ont lus pendant les vacances. La formule saisie en C2 a été recopiée vers le bas jusqu'à C6.\n${sheet}\n**Quelle valeur s'affiche dans la cellule B8 ?**`,
      answer: `${v}`,
      hint1: 'Calcule les produits de la colonne C (nombre de livres multiplié par l\'effectif, ligne par ligne), puis les deux totaux de la ligne 7, et enfin le quotient demandé en B8.',
      hint2: 'Rappel : la moyenne pondérée d\'une série est la somme des produits valeur × effectif, divisée par l\'effectif total.',
      solution: `Colonne C : $${prods.join(' ; ')}$.\nC7 affiche $${prods.join(' + ')} = ${S}$ et B7 affiche $${eff.join(' + ')} = ${N}$.\nB8 affiche $${S} \\div ${N} = ${this.formatDecimal(v)}$.\n**Conclusion** : la cellule B8 affiche ${this.formatDecimal(v, { text: true })} (nombre moyen de livres lus).`,
      _v: { k: '3T1.freq3', mode, eff, v0 }
    };
  },
_h3a_3T1_tarif4(t) {
    const mode = this.randChoice(['qcm', 'seuil']);
    let pA, ab, pB, F, n, costs, n0;
    for (;;) {
      pA = this.randInt(6, 12); ab = this.randInt(20, 60); pB = this.randInt(2, pA - 3); F = 5 * this.randInt(16, 50);
      if (F <= ab + 2 * pB) continue;
      if (mode === 'qcm') {
        n = this.randInt(3, 30);
        costs = [pA * n, ab + pB * n, F];
        const mn = Math.min(...costs);
        if (costs.filter(c => c === mn).length === 1) break;
      } else {
        n0 = 1; while (!(F < pA * n0 && F < ab + pB * n0)) n0++;
        if (n0 >= 4 && n0 <= 40) break;
      }
    }
    const sheet = this._h3a_sheet(['A', 'B', 'C', 'D'], [[1, 'Nombre d\'entrées', 'Tarif A (euros)', 'Tarif B (euros)', 'Tarif C (euros)'], [2, 1, `=${pA}*A2`, `=${ab}+${pB}*A2`, `=${F}`], [3, 2, '', '', ''], ['...', '...', '', '', '']]);
    const intro = `Une piscine propose trois tarifs :\n- tarif A : ${pA} € par entrée ;\n- tarif B : un abonnement annuel de ${ab} €, puis ${pB} € par entrée ;\n- tarif C : un forfait annuel de ${F} €, avec un nombre d'entrées illimité.\nPour les comparer, on a préparé la feuille de calcul suivante ; les formules de la ligne 2 ont été recopiées vers le bas.\n${sheet}`;
    if (mode === 'qcm') {
      const names = ['Le tarif A', 'Le tarif B', 'Le tarif C'];
      const best = costs.indexOf(Math.min(...costs));
      const q = {
        title: 'Type brevet : tableur et choix du tarif le plus avantageux',
        statement: `${intro}\n**Pour ${n} entrées dans l'année, quel est le tarif le plus avantageux ?**`,
        hint1: 'Calcule ce que coûterait chacun des trois tarifs pour ce nombre d\'entrées, comme le ferait la ligne correspondante de la feuille de calcul, puis compare les trois prix.',
        hint2: 'Rappel : la formule d\'une ligne s\'obtient en remplaçant la référence de la ligne 2 par celle de la ligne voulue ; le contenu de la colonne A est alors le nombre d\'entrées.',
        solution: `Pour ${n} entrées :\n- tarif A : $${pA} \\times ${n} = ${costs[0]}$ € ;\n- tarif B : $${ab} + ${pB} \\times ${n} = ${costs[1]}$ € ;\n- tarif C : ${F} €.\nLe prix le plus bas est ${costs[best]} €.\n**Conclusion** : le tarif ${'ABC'[best]} est le plus avantageux.`,
        _v: { k: '3T1.tarif4', mode, pA, ab, pB, F, n }
      };
      return this._h3a_mcq(q, names[best], names.filter((x, i) => i !== best), 3);
    }
    const nA = Math.floor(F / pA) + 1, nB = Math.floor((F - ab) / pB) + 1;
    return {
      title: 'Type brevet : tableur et seuil de rentabilité d\'un forfait',
      statement: `${intro}\n**À partir de combien d'entrées dans l'année le tarif C devient-il strictement moins cher que chacun des deux autres tarifs ?**`,
      answer: `${n0}`,
      hint1: 'Le prix du forfait ne dépend pas du nombre d\'entrées. Note n le nombre d\'entrées : écris deux inéquations, une pour comparer le forfait au tarif A, l\'autre pour le comparer au tarif B, et résous-les.',
      hint2: 'Rappel : les prix des tarifs A et B augmentent avec le nombre d\'entrées. Le nombre d\'entrées est un entier : il faut prendre le plus petit entier qui vérifie les deux inéquations à la fois.',
      solution: `**Comparaison avec le tarif A** : $${pA}n > ${F} \\iff n > \\dfrac{${F}}{${pA}}$, et $\\dfrac{${F}}{${pA}} ${this.eqOrApprox(F, pA, 2)}$ : il faut au moins ${nA} entrées.\n**Comparaison avec le tarif B** : $${ab} + ${pB}n > ${F} \\iff ${pB}n > ${F - ab} \\iff n > \\dfrac{${F - ab}}{${pB}}$, et $\\dfrac{${F - ab}}{${pB}} ${this.eqOrApprox(F - ab, pB, 2)}$ : il faut au moins ${nB} entrées.\nLes deux conditions sont vérifiées à partir de ${n0} entrées (le plus grand des deux nombres). Vérification : pour ${n0} entrées, tarif A : ${pA * n0} €, tarif B : ${ab + pB * n0} €, tarif C : ${F} €.\n**Conclusion** : à partir de ${n0} entrées.`,
      _v: { k: '3T1.tarif4', mode, pA, ab, pB, F }
    };
  },
_h3a_3T1_si4(t) {
    const N = this.randInt(2, 5), p1 = this.randInt(4, 9), p2 = this.randInt(2, p1 - 1);
    const mode = this.randChoice(['val', 'inv']);
    const F = `=SI(A2<=${N};${p1}*A2;${N}*${p1}+(A2-${N})*${p2})`;
    const h = mode === 'inv' ? this.randInt(N + 1, N + 9) : this.randInt(1, N + 8);
    const M = h <= N ? p1 * h : N * p1 + (h - N) * p2;
    const intro = `Un loueur de vélos fait payer ${p1} € par heure pour les ${N} premières heures, puis ${p2} € par heure supplémentaire. Pour calculer le prix d'une location, il utilise la feuille ci-dessous : on saisit en A2 une durée en heures entières.`;
    if (mode === 'val') {
      const sheet = this._h3a_sheet(['A', 'B'], [[1, 'Durée (h)', 'Prix (euros)'], [2, h, F]]);
      return {
        title: 'Tableur : fonction SI et tarif par tranches',
        statement: `${intro}\n${sheet}\n**Quelle valeur s'affiche dans la cellule B2 ?**`,
        answer: `${M}`,
        hint1: 'Teste d\'abord la condition de la fonction SI avec la durée saisie en A2 : elle indique laquelle des deux formules de calcul est utilisée. Remplace ensuite A2 par sa valeur.',
        hint2: 'Rappel : =SI(condition;valeur si vrai;valeur si faux) ; le symbole « <= » signifie « inférieur ou égal ». Dans la seconde formule, on calcule d\'abord la parenthèse, puis les produits.',
        solution: h <= N
          ? `A2 contient ${h} : la condition $${h} \\leqslant ${N}$ est vraie, donc B2 affiche $${p1} \\times ${h} = ${M}$.\n**Conclusion** : la cellule B2 affiche ${M}.`
          : `A2 contient ${h} : la condition $${h} \\leqslant ${N}$ est fausse, donc B2 calcule la seconde formule :\n$$${N} \\times ${p1} + (${h} - ${N}) \\times ${p2} = ${N * p1} + ${h - N} \\times ${p2} = ${N * p1} + ${(h - N) * p2} = ${M}$$\n**Conclusion** : la cellule B2 affiche ${M}.`,
        _v: { k: '3T1.si4', mode, N, p1, p2, h }
      };
    }
    const sheet = this._h3a_sheet(['A', 'B'], [[1, 'Durée (h)', 'Prix (euros)'], [2, '?', F]]);
    return {
      title: 'Tableur : retrouver la donnée saisie à partir du résultat',
      statement: `${intro}\n${sheet}\nAprès la saisie d'une durée en A2, la cellule B2 affiche ${M}.\n**Quelle durée (en heures) a-t-on saisie en A2 ?**`,
      answer: `${h}`,
      hint1: 'Calcule d\'abord le prix maximal d\'une location qui reste dans la première tranche : en le comparant au prix affiché, tu sais quelle partie de la formule SI a été utilisée. Écris puis résous l\'équation correspondante.',
      hint2: 'Rappel : =SI(condition;valeur si vrai;valeur si faux) ; le symbole « <= » signifie « inférieur ou égal ». Pour résoudre l\'équation, isole d\'abord le produit qui contient l\'inconnue, puis divise.',
      solution: `Dans la première tranche, le prix ne dépasse pas $${N} \\times ${p1} = ${N * p1}$ €. Comme ${M} > ${N * p1}, la durée dépasse ${N} h : c'est la seconde formule qui a été utilisée. En notant $x$ la durée :\n$$${N * p1} + (x - ${N}) \\times ${p2} = ${M} \\iff (x - ${N}) \\times ${p2} = ${M - N * p1} \\iff x - ${N} = ${h - N} \\iff x = ${h}$$\n**Conclusion** : on a saisi ${h} heures.`,
      _v: { k: '3T1.si4', mode, N, p1, p2, M }
    };
  },
_h3a_3T1_moyp4(t) {
    let n, c, x, C, tot;
    do {
      n = [this.randInt(6, 19), this.randInt(6, 19), this.randInt(6, 19)];
      c = [this.randInt(1, 3), this.randInt(1, 3), this.randInt(1, 3), this.randInt(1, 4)];
      x = this.randInt(4, 20);
      C = c.reduce((s, v) => s + v, 0);
      tot = n[0] * c[0] + n[1] * c[1] + n[2] * c[2] + x * c[3];
    } while ((tot * 100) % C !== 0);
    const M = this.roundNum(tot / C);
    const known = tot - x * c[3];
    const cx = c[3] === 1 ? 'x' : `${c[3]}x`;
    const rows = [[2, 'Contrôle 1', n[0], c[0]], [3, 'Contrôle 2', n[1], c[1]], [4, 'Contrôle 3', n[2], c[2]], [5, 'Contrôle 4', '?', c[3]], [6, 'Moyenne', '=(B2*C2+B3*C3+B4*C4+B5*C5)/SOMME(C2:C5)', '']];
    const sheet = this._h3a_sheet(['A', 'B', 'C'], [[1, 'Contrôle', 'Note sur 20', 'Coefficient'], ...rows]);
    return {
      title: 'Défi type brevet : tableur et moyenne pondérée',
      statement: `Inès suit ses notes de mathématiques dans une feuille de calcul. Il lui reste le contrôle 4, dont la note sera saisie en B5.\n${sheet}\n**Quelle note doit-elle obtenir au contrôle 4 pour que la cellule B6 affiche exactement ${this.formatDecimal(M, { text: true })} ?**`,
      answer: `${x}`,
      hint1: 'Note x la note cherchée : la formule de B6 donne une équation d\'inconnue x. Calcule d\'abord la somme des coefficients, puis le total des points déjà obtenus.',
      hint2: 'Rappel : moyenne pondérée = (somme des produits note × coefficient) ÷ (somme des coefficients). Multiplier la moyenne voulue par la somme des coefficients donne le total de points nécessaire.',
      solution: `Somme des coefficients : $${c.join(' + ')} = ${C}$.\nPoints déjà obtenus : $${n[0]} \\times ${c[0]} + ${n[1]} \\times ${c[1]} + ${n[2]} \\times ${c[2]} = ${known}$.\nEn notant $x$ la note du contrôle 4 :\n$$\\dfrac{${known} + ${cx}}{${C}} = ${this.formatDecimal(M)} \\iff ${known} + ${cx} = ${tot} \\iff ${cx} = ${tot - known}${c[3] === 1 ? '' : ` \\iff x = ${x}`}$$\n**Conclusion** : Inès doit obtenir ${x} sur 20.`,
      _v: { k: '3T1.moyp4', n1: n[0], n2: n[1], n3: n[2], c1: c[0], c2: c[1], c3: c[2], c4: c[3], M }
    };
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
erreur_3T1() {
      const a = rnd(2, 12), b = rnd(2, 9), k = rnd(2, 5);
      return {
        type: 'relations', sujet: 'formule de tableur', intro: `Dans un tableur, A2 contient $${a}$, B2 contient $${b}$ et C2 contient la formule **=A2+B2*${k}**. Voici le raisonnement ${de(nom())}.`, fausse: 2,
        lignes: [{ t: `Le tableur calcule $${a} + ${b} \\times ${k}$.`, c: `${a}+${b}*${k} = ${a + b * k}` }, { t: `Il commence par $${a} + ${b} = ${a + b}$.`, c: `(${a}+${b})*${k} = ${a + b * k}` }, { t: `C2 affiche $${a + b} \\times ${k} = ${(a + b) * k}$.`, c: `${(a + b) * k} = ${a + b * k}` }],
        pourquoi: 'Un tableur respecte les priorités opératoires : il effectue d\'abord la multiplication.',
        correction: `$${a} + ${b * k} = ${a + b * k}$. Pour additionner d'abord, il faudrait écrire =(A2+B2)*${k}.`,
        demande: 'Quel nombre s\'affiche dans C2 ?', reponse: a + b * k, cible: `${a}+${b}*${k}`,
        indice: 'Dans quel ordre fait-on ces deux opérations ?', indice2: 'L\'étoile représente la multiplication.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["3T1"] = "16bca6";

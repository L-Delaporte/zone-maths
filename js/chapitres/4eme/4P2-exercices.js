// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate4P2(tier = 1, mastery = 0) {
    return this._h4_run('4P2', tier, mastery);
  },
_h4_svgGrid(pts, polys = [], xmin = -6, xmax = 6, ymin = -5, ymax = 5) {
    const u = 22, W = (xmax - xmin) * u, H = (ymax - ymin) * u;
    const X = x => (x - xmin) * u, Y = y => (ymax - y) * u;
    let s = `<svg viewBox="-20 -20 ${W + 40} ${H + 40}" width="${Math.min(360, W + 40)}" style="max-width:100%;display:block;margin:0.5rem auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Repère quadrillé">`;
    for (let x = xmin; x <= xmax; x++) s += `<line x1="${X(x)}" y1="0" x2="${X(x)}" y2="${H}" stroke="#cbd5e1" stroke-width="${x === 0 ? 1.6 : 0.6}"/>`;
    for (let y = ymin; y <= ymax; y++) s += `<line x1="0" y1="${Y(y)}" x2="${W}" y2="${Y(y)}" stroke="#cbd5e1" stroke-width="${y === 0 ? 1.6 : 0.6}"/>`;
    if (xmin <= 0 && xmax >= 0 && ymin <= 0 && ymax >= 0) {
      s += `<text x="${X(0) - 10}" y="${Y(0) + 13}" font-size="11" fill="#64748b">0</text><text x="${X(1) - 3}" y="${Y(0) + 13}" font-size="11" fill="#64748b">1</text><text x="${X(0) - 10}" y="${Y(1) + 4}" font-size="11" fill="#64748b">1</text>`;
    }
    for (const pl of polys) {
      const d = pl.p.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ');
      s += `<${pl.closed ? 'polygon' : 'polyline'} points="${d}" fill="${pl.fill || 'none'}" stroke="${pl.c || '#2563eb'}" stroke-width="2"${pl.dash ? ' stroke-dasharray="5 4"' : ''}/>`;
    }
    for (const p of pts) {
      s += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3.5" fill="${p.c || '#0f172a'}"/><text x="${X(p.x) + 5}" y="${Y(p.y) - 6}" font-size="14" font-weight="bold" fill="${p.c || '#0f172a'}">${p.n}</text>`;
    }
    return s + '</svg>';
  },
_h4_svgCurve(pts, xs, ys, xLabel = 'x', yLabel = 'y') {
    const W = 300, H = 210, ml = 34, mb = 24, mt = 10, mr = 14;
    const X = x => ml + (x - xs.min) / (xs.max - xs.min) * (W - ml - mr);
    const Y = y => H - mb - (y - ys.min) / (ys.max - ys.min) * (H - mb - mt);
    const fmt = v => String(v).replace('.', ',');
    let s = `<svg viewBox="0 0 ${W} ${H}" width="320" style="max-width:100%;display:block;margin:0.5rem auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Représentation graphique">`;
    for (let x = xs.min; x <= xs.max + 1e-9; x += xs.step) s += `<line x1="${X(x)}" y1="${Y(ys.min)}" x2="${X(x)}" y2="${Y(ys.max)}" stroke="#e2e8f0"/><text x="${X(x)}" y="${H - 8}" font-size="10" text-anchor="middle" fill="#475569">${fmt(+x.toFixed(4))}</text>`;
    for (let y = ys.min; y <= ys.max + 1e-9; y += ys.step) s += `<line x1="${X(xs.min)}" y1="${Y(y)}" x2="${X(xs.max)}" y2="${Y(y)}" stroke="#e2e8f0"/><text x="${ml - 4}" y="${Y(y) + 3}" font-size="10" text-anchor="end" fill="#475569">${fmt(+y.toFixed(4))}</text>`;
    s += `<line x1="${X(xs.min)}" y1="${Y(ys.min)}" x2="${X(xs.max)}" y2="${Y(ys.min)}" stroke="#334155" stroke-width="1.4"/><line x1="${X(xs.min)}" y1="${Y(ys.min)}" x2="${X(xs.min)}" y2="${Y(ys.max)}" stroke="#334155" stroke-width="1.4"/>`;
    if (xs.min < 0 && xs.max > 0) s += `<line x1="${X(0)}" y1="${Y(ys.min)}" x2="${X(0)}" y2="${Y(ys.max)}" stroke="#334155" stroke-width="1.2"/>`;
    if (ys.min < 0 && ys.max > 0) s += `<line x1="${X(xs.min)}" y1="${Y(0)}" x2="${X(xs.max)}" y2="${Y(0)}" stroke="#334155" stroke-width="1.2"/>`;
    s += `<polyline points="${pts.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="none" stroke="#2563eb" stroke-width="2.4"/>`;
    s += `<text x="${W - 4}" y="${Y(ys.min) - 4}" font-size="11" text-anchor="end" fill="#0f172a">${xLabel}</text><text x="${ml + 4}" y="${mt + 8}" font-size="11" fill="#0f172a">${yLabel}</text>`;
    return s + '</svg>';
  },
_h4_base4P2(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const vtype = this.randChoice(['image_ax_b', 'image_ax_sub_b', 'image_neg_x', 'image_mapping']);
      if (vtype === 'image_ax_b') {
        const a = this.randInt(2, 6);
        const b = this.randInt(1, 9);
        const x = this.randInt(2, 6);
        const ans = a * x + b;
        return {
          chapterId: '4P2',
          tier: 1,
          title: "Calcul direct à partir d'une formule (4ème)",
          statement: `On donne la formule $y = ${a}x + ${b}$.\n**Calculer la valeur de $y$ pour $x = ${x}$ :**`,
          type: "exact",
          answer: String(ans),
          hint1: `Remplace $x$ par ${x} dans la formule : $${a} \\times ${x} + ${b}$.`,
          solution: `$$y = ${a} \\times ${x} + ${b} = ${a * x} + ${b} = ${ans}$$`
        };
      } else if (vtype === 'image_ax_sub_b') {
        const a = this.randInt(2, 5);
        const b = this.randInt(1, 8);
        const x = this.randInt(3, 7);
        const ans = a * x - b;
        return {
          chapterId: '4P2',
          tier: 1,
          title: "Formule avec soustraction (4ème)",
          statement: `On donne la formule $y = ${a}x - ${b}$.\n**Quelle valeur de $y$ obtient-on pour $x = ${x}$ ?**`,
          type: "exact",
          answer: String(ans),
          hint1: `Calcule d'abord $${a} \\times ${x}$, puis soustrais $${b}$.`,
          solution: `$$y = ${a} \\times ${x} - ${b} = ${a * x} - ${b} = ${ans}$$`
        };
      } else if (vtype === 'image_neg_x') {
        const a = this.randInt(2, 4);
        const b = this.randInt(5, 12);
        const x = -this.randInt(1, 4);
        const ans = a * x + b;
        return {
          chapterId: '4P2',
          tier: 1,
          title: "Formule et valeur de départ négative (4ème)",
          statement: `On donne la formule $y = ${a}x + ${b}$.\n**Quelle valeur de $y$ obtient-on si la valeur de départ est $x = ${x}$ ?**`,
          type: "exact",
          answer: String(ans),
          hint1: `Multiplie d'abord $${a}$ par $(${x})$ (attention à la règle des signes), puis ajoute $${b}$.`,
          solution: `$$y = ${a} \\times (${x}) + ${b} = ${a * x} + ${b} = ${ans}$$`
        };
      } else {
        const a = this.randInt(2, 5);
        const x = this.randInt(2, 6);
        const ans = a * x * x;
        return {
          chapterId: '4P2',
          tier: 1,
          title: "Formule avec un carré (4ème)",
          statement: `La formule $y = ${a}x^2$ donne $y$ en fonction de $x$.\n**Calculer la valeur de $y$ pour $x = ${x}$ :**`,
          type: "exact",
          answer: String(ans),
          hint1: `Calcule d'abord le carré de $${x}$ ($${x}^2 = ${x * x}$), puis multiplie par $${a}$.`,
          solution: `$$y = ${a} \\times ${x}^2 = ${a} \\times ${x * x} = ${ans}$$`
        };
      }
    } else if (t === 2) {
      const vtype = this.randChoice(['prog_add_mult', 'prog_mult_sub', 'table_reading', 'quad_neg', 'quad_sum_sq']);
      if (vtype === 'prog_add_mult') {
        const a = this.randInt(2, 5);
        const b = this.randInt(1, 6);
        const x = this.randInt(2, 6);
        const ans = (x + b) * a;
        return {
          chapterId: '4P2',
          tier: 2,
          title: "Programme de calcul : résultat obtenu (4ème)",
          statement: `On donne le programme : « Choisir un nombre, ajouter $${b}$, multiplier le résultat par $${a}$ ».\n**Quel résultat obtient-on pour le nombre de départ $${x}$ ?**`,
          type: "exact",
          answer: String(ans),
          hint1: `Calcul : $(${x} + ${b}) \\times ${a}$.`,
          solution: `$$(${x} + ${b}) \\times ${a} = ${x + b} \\times ${a} = ${ans}$$`
        };
      } else if (vtype === 'prog_mult_sub') {
        const a = this.randInt(3, 6);
        const b = this.randInt(2, 7);
        const x = this.randInt(3, 8);
        const ans = a * x - b;
        return {
          chapterId: '4P2',
          tier: 2,
          title: "Programme de calcul à deux opérations (4ème)",
          statement: `Programme de calcul : « Prendre un nombre, le multiplier par $${a}$, puis soustraire $${b}$ ».\n**Si le nombre choisi est $${x}$, quel résultat fournit le programme ?**`,
          type: "exact",
          answer: String(ans),
          hint1: `Calcul : $${a} \\times ${x} - ${b}$.`,
          solution: `$$${a} \\times ${x} - ${b} = ${a * x} - ${b} = ${ans}$$`
        };
      } else if (vtype === 'quad_neg') {
        const x = this.randInt(-5, -2);
        const c = this.randInt(2, 8);
        const ans = x * x - c;
        return {
          chapterId: '4P2',
          tier: 2,
          title: "Carré d'un nombre négatif dans une formule (4ème)",
          statement: `On donne la formule $y = x^2 - ${c}$.\n**Calculer la valeur de $y$ pour $x = ${x}$ :**`,
          type: "exact",
          answer: String(ans),
          hint1: `Attention au carré : $(${x})^2 = ${x * x}$.`,
          solution: `$$y = (${x})^2 - ${c} = ${x * x} - ${c} = ${ans}$$`
        };
      } else if (vtype === 'quad_sum_sq') {
        const a = this.randInt(1, 4);
        const x = -this.randInt(2, 6);
        const b = this.randInt(2, 7);
        const ans = (x + a) * (x + a) + b;
        return {
          chapterId: '4P2',
          tier: 2,
          title: "Formule avec parenthèse et carré (4ème)",
          statement: `On donne la formule $y = (x + ${a})^2 + ${b}$.\n**Calculer la valeur de $y$ pour $x = ${x}$ :**`,
          type: "exact",
          answer: String(ans),
          hint1: `Calcule d'abord l'intérieur de la parenthèse : $${x} + ${a} = ${x + a}$. Élève au carré, puis ajoute $${b}$.`,
          solution: `$$y = (${x} + ${a})^2 + ${b} = (${x + a})^2 + ${b} = ${(x + a) * (x + a)} + ${b} = ${ans}$$`
        };
      } else {
        const xList = [-2, 0, 1, 3, 5];
        const a = this.randInt(2, 4);
        const b = this.randInt(1, 5);
        const yList = xList.map(v => a * v + b);
        const idxTarget = this.randInt(0, xList.length - 1);
        const xTarget = xList[idxTarget];
        const yTarget = yList[idxTarget];
        return {
          chapterId: '4P2',
          tier: 2,
          title: "Lecture dans un tableau de valeurs (4ème)",
          statement: `Voici un extrait d'un tableau de valeurs :\n\n| $x$ | ${xList.join(' | ')} |\n|---|${xList.map(() => '---').join('|')}|\n| $y$ | ${yList.join(' | ')} |\n\n**Quelle valeur de $y$ correspond à $x = ${xTarget}$ ?**`,
          type: "exact",
          answer: String(yTarget),
          hint1: `Repère la colonne où $x = ${xTarget}$ et lis la valeur correspondante sur la ligne des $y$.`,
          solution: `Dans le tableau, sous $x = ${xTarget}$, on lit $y = ${yTarget}$.`
        };
      }
    } else if (t === 3) {
      const vtype = this.randChoice(['antecedent_plus', 'antecedent_minus', 'table_antecedent', 'zero_antecedent']);
      if (vtype === 'antecedent_plus') {
        const a = this.randInt(2, 5);
        const x = this.randInt(2, 7);
        const b = this.randInt(1, 8);
        const res = a * x + b;
        return {
          chapterId: '4P2',
          tier: 3,
          title: "Retrouver une valeur de départ (4ème)",
          statement: `On donne la formule $y = ${a}x + ${b}$.\n**Pour quelle valeur de $x$ obtient-on $y = ${res}$ ?**`,
          type: "exact",
          answer: String(x),
          hint1: `Résous l'équation : $${a}x + ${b} = ${res}$.`,
          solution: `$$${a}x + ${b} = ${res} \\implies ${a}x = ${res - b} \\implies x = \\frac{${res - b}}{${a}} = ${x}$$`
        };
      } else if (vtype === 'antecedent_minus') {
        const a = this.randInt(2, 5);
        const x = this.randInt(2, 6);
        const b = this.randInt(2, 9);
        const res = a * x - b;
        return {
          chapterId: '4P2',
          tier: 3,
          title: "Valeur de départ avec soustraction (4ème)",
          statement: `On donne la formule $y = ${a}x - ${b}$.\n**Quelle valeur de $x$ donne $y = ${res}$ ?**`,
          type: "exact",
          answer: String(x),
          hint1: `Résous l'équation : $${a}x - ${b} = ${res} \\iff ${a}x = ${res} + ${b}$.`,
          solution: `$$${a}x - ${b} = ${res} \\implies ${a}x = ${res + b} \\implies x = \\frac{${res + b}}{${a}} = ${x}$$`
        };
      } else if (vtype === 'zero_antecedent') {
        const a = this.randChoice([2, 3, 4, 5]);
        const sol = this.randInt(2, 8);
        const b = a * sol;
        return {
          chapterId: '4P2',
          tier: 3,
          title: "Valeur de départ qui donne 0 (4ème)",
          statement: `On donne la formule $y = ${a}x - ${b}$.\n**Pour quelle valeur de $x$ obtient-on $y = 0$ ?**`,
          type: "exact",
          answer: String(sol),
          hint1: `Résous l'équation $${a}x - ${b} = 0$.`,
          solution: `$$${a}x - ${b} = 0 \\implies ${a}x = ${b} \\implies x = \\frac{${b}}{${a}} = ${sol}$$`
        };
      } else {
        const xList = [-3, -1, 0, 2, 4];
        const a = this.randInt(2, 3);
        const b = this.randInt(2, 6);
        const yList = xList.map(v => a * v + b);
        const idxTarget = this.randInt(0, xList.length - 1);
        const xTarget = xList[idxTarget];
        const yTarget = yList[idxTarget];
        return {
          chapterId: '4P2',
          tier: 3,
          title: "Lire une valeur de départ dans un tableau (4ème)",
          statement: `On donne ce tableau de valeurs :\n\n| $x$ | ${xList.join(' | ')} |\n|---|${xList.map(() => '---').join('|')}|\n| $y$ | ${yList.join(' | ')} |\n\n**Pour quelle valeur de $x$ a-t-on $y = ${yTarget}$ ?**`,
          type: "exact",
          answer: String(xTarget),
          hint1: `Cherche la valeur $${yTarget}$ sur la ligne des $y$, puis lis la valeur de $x$ au-dessus.`,
          solution: `Sur la ligne des $y$, on repère la valeur $${yTarget}$. La valeur correspondante au-dessus est $x = ${xTarget}$.`
        };
      }
    } else {
      const vtype = this.randChoice(['equiv_k', 'equiv_qcm', 'tarif', 'perimetre']);
      if (vtype === 'equiv_k') {
        let l, m, p, n, k;
        do {
          l = this.randInt(2, 3); m = this.randInt(2, 4); p = this.randInt(1, 9); n = this.randInt(1, 9);
          k = l * m * p - l * n;
        } while (k === 0);
        const q = l * m;
        return this._h4_Q('4P2', 4, {
          title: 'Défi : rendre deux programmes équivalents',
          statement: `Programme A : « Choisir un nombre ; ajouter $${p}$ ; multiplier le résultat par $${q}$. »\nProgramme B : « Choisir un nombre ; multiplier par $${m}$ ; ajouter $${n}$ ; multiplier le résultat par $${l}$ ; ajouter $k$. »\n**Quelle valeur faut-il donner à $k$ pour que les deux programmes donnent le même résultat, quel que soit le nombre choisi ?**`,
          answer: String(k),
          hint1: 'Traduis chaque programme par une expression en fonction du nombre choisi $x$, développe, réduis, puis compare les deux expressions.',
          hint2: `Le programme A donne $${q}(x + ${p})$ et le programme B donne $${l}(${m}x + ${n}) + k$. Les termes en $x$ étant égaux, il reste à comparer les termes constants.`,
          solution: `**Programme A.** $${q}(x + ${p}) = ${q}x + ${q * p}$.\n**Programme B.** $${l}(${m}x + ${n}) + k = ${q}x + ${l * n} + k$.\n**Comparaison.** Les deux expressions ont le même terme en $x$. Elles sont égales pour tout nombre $x$ si et seulement si $${l * n} + k = ${q * p}$, soit $k = ${q * p} - ${l * n} = ${k}$.\n**Vérification.** Pour $x = 1$ : A donne $${1 + p} \\times ${q} = ${(1 + p) * q}$ et B donne $${l} \\times (${m} + ${n}) + ${this._h4_r(k)} = ${l * (m + n) + k}$.\n**Conclusion :** il faut prendre $k = ${k}$.`,
          _v: { k: '4P2.equivK', l, m, p, n }
        });
      } else if (vtype === 'equiv_qcm') {
        let p, q;
        do { p = this.randInt(2, 9); q = this.randInt(2, 6); } while (p === q);
        const sub = this.randChoice([false, true]);
        const verbe = sub ? 'soustraire' : 'ajouter', s = sub ? '-' : '+';
        const prog = (c, d) => `« Multiplier par $${c}$ ; ${verbe} $${d}$. »`;
        const good = prog(q, p * q);
        const bad = [prog(q, p), `« ${sub ? 'Soustraire' : 'Ajouter'} $${q}$ ; multiplier le résultat par $${p}$. »`, prog(q, p + q)];
        return this._h4_mcq('4P2', 4, {
          title: 'Défi : reconnaître un programme équivalent',
          statement: `Programme A : « Choisir un nombre ; ${verbe} $${p}$ ; multiplier le résultat par $${q}$. »\n**Parmi les programmes suivants, appliqués au nombre choisi, lequel donne le même résultat que le programme A, quel que soit ce nombre ?**`,
          hint1: 'Traduis le programme A par une expression en fonction du nombre choisi $x$ et développe-la. Fais de même pour chaque proposition.',
          hint2: `Le programme A donne $${q}(x ${s} ${p})$. En développant, le facteur $${q}$ multiplie les deux termes de la parenthèse.`,
          solution: `**Programme A.** $${q}(x ${s} ${p}) = ${q}x ${s} ${p * q}$.\n**Propositions.** Les trois autres propositions donnent $${q}x ${s} ${p}$, $${p}(x ${s} ${q}) = ${p}x ${s} ${p * q}$ et $${q}x ${s} ${p + q}$ : aucune de ces expressions n'est identique à celle du programme A.\n**Conclusion :** le programme équivalent est ${good}`,
          _v: { k: '4P2.equivQ', p, q, sub }
        }, good, bad);
      } else if (vtype === 'tarif') {
        const ctx = this.randChoice([
          { qui: 'Une piscine', u: 'entrée', us: 'entrées', de: "d'entrées", ab: 'une carte annuelle', sans: 'sans carte' },
          { qui: 'Une salle d\'escalade', u: 'séance', us: 'séances', de: 'de séances', ab: 'une adhésion annuelle', sans: 'sans adhésion' },
          { qui: 'Un cinéma', u: 'place', us: 'places', de: 'de places', ab: 'une carte annuelle', sans: 'sans carte' },
          { qui: 'Une médiathèque', u: 'film emprunté', us: 'films empruntés', de: 'de films empruntés', ab: 'un abonnement annuel', sans: 'sans abonnement' }
        ]);
        const pb = this.randInt(5, 11), pa = this.randInt(2, pb - 2), d = pb - pa, n0 = this.randInt(5, 15), f = n0 * d;
        return this._h4_Q('4P2', 4, {
          title: 'Défi : choisir entre deux tarifs',
          statement: `${ctx.qui} propose deux tarifs :\n- Tarif A : ${ctx.ab} à $${f}$ €, puis $${pa}$ € par ${ctx.u} ;\n- Tarif B : $${pb}$ € par ${ctx.u}, ${ctx.sans}.\n**À partir de combien ${ctx.de} le tarif A devient-il strictement moins cher que le tarif B ?**`,
          answer: String(n0 + 1),
          hint1: `Note $n$ le nombre ${ctx.de}, écris le prix payé avec chaque tarif, puis cherche pour quelle valeur de $n$ les deux prix sont égaux.`,
          hint2: `Le tarif A coûte $${f} + ${pa}n$ et le tarif B coûte $${pb}n$. Une fois trouvée la valeur de $n$ qui rend les prix égaux, compare les prix juste au-dessus de cette valeur.`,
          solution: `**Modélisation.** Pour $n$ ${ctx.us}, le tarif A coûte $${f} + ${pa}n$ € et le tarif B coûte $${pb}n$ €.\n**Égalité des prix.** $${f} + ${pa}n = ${pb}n$, donc $${f} = ${d}n$, soit $n = ${f} \\div ${d} = ${n0}$.\n**Interprétation.** Pour $${n0}$ ${ctx.us}, les deux tarifs coûtent $${pb * n0}$ €. Ensuite, chaque unité supplémentaire revient $${d}$ € moins cher avec le tarif A.\n**Vérification.** Pour $${n0 + 1}$ ${ctx.us} : A coûte $${f + pa * (n0 + 1)}$ € et B coûte $${pb * (n0 + 1)}$ €.\n**Conclusion :** le tarif A est strictement moins cher à partir de $${n0 + 1}$ ${ctx.us}.`,
          _v: { k: '4P2.tarif', f, pa, pb }
        });
      } else {
        const x = this.randInt(2, 15), a = this.randInt(1, 9), P = 4 * x + 2 * a;
        return this._h4_Q('4P2', 4, {
          title: 'Défi : modéliser un périmètre par une formule',
          statement: `Un rectangle a pour largeur $x$ cm et pour longueur $x + ${a}$ cm.\n**Pour quelle valeur de $x$ le périmètre de ce rectangle est-il égal à $${P}$ cm ?**`,
          answer: String(x),
          hint1: 'Exprime le périmètre en fonction de $x$ sous forme réduite, puis écris une équation.',
          hint2: `Le périmètre vaut $2 \\times (x + x + ${a})$. Réduis cette expression avant d'écrire l'équation.`,
          solution: `**Modélisation.** Le périmètre vaut $2 \\times (x + x + ${a}) = 2(2x + ${a}) = 4x + ${2 * a}$.\n**Équation.** $4x + ${2 * a} = ${P}$, donc $4x = ${P - 2 * a}$, soit $x = ${P - 2 * a} \\div 4 = ${x}$.\n**Vérification.** Largeur $${x}$ cm et longueur $${x + a}$ cm : $2 \\times (${x} + ${x + a}) = ${P}$.\n**Conclusion :** $x = ${x}$.`,
          _v: { k: '4P2.perim', P, a }
        });
      }
    }
  },
_h4_fams4P2(t) {
    const Q = o => this._h4_Q('4P2', t, o);
    const fd = v => this.formatDecimal(v);
    const GR = 'Sur la représentation graphique d\'une grandeur en fonction d\'une autre, l\'axe horizontal porte la grandeur de départ et l\'axe vertical la grandeur obtenue. Pour lire une valeur, on part de l\'axe concerné, on rejoint la courbe, puis on lit sur l\'autre axe.';
    const PROG = 'Pour traduire un programme de calcul par une formule, on appelle $x$ le nombre choisi et on écrit chaque étape à la suite, en utilisant des parenthèses quand une opération porte sur tout le résultat précédent.';
    const EQ = 'Pour trouver le nombre de départ, on traduit le programme par une équation (ou on « remonte » le programme en effectuant les opérations inverses dans l\'ordre inverse).';
    const PL = '**Pour aller plus loin** (notion étudiée en 3e).\n';
    const sg = m => (m > 0 ? `+ ${m}` : `- ${-m}`);
    const fm = (a, b) => `${a === 1 ? '' : a === -1 ? '-' : a}x ${sg(b)}`;
    const NOMS = ['A', 'B', 'C', 'D'];
    const dansRepere = ([x, y]) => x >= -4 && x <= 4 && y >= -6 && y <= 6;
    const calcul = (a, b, x) => `${this._h3a_m(a, this._h4_r(x))} ${sg(b)} = ${a * x + b}`;
    const curve = () => {
      const ctx = this.randChoice([
        { xl: 'heure (h)', yl: 'température (°C)', xs: { min: 0, max: 12, step: 2 }, ys: { min: 0, max: 20, step: 4 }, q: (x) => `la température à ${x} h`, u: '°C', who: 'La courbe donne la température relevée dans une serre en fonction de l\'heure (à partir de 0 h = 8 h du matin).', a: 'heure', xu: 'h' },
        { xl: 'durée (min)', yl: 'distance (km)', xs: { min: 0, max: 60, step: 10 }, ys: { min: 0, max: 25, step: 5 }, q: (x) => `la distance parcourue au bout de ${x} min`, u: 'km', who: 'La courbe donne la distance parcourue par un cycliste en fonction de la durée du trajet.', a: 'durée', xu: 'min' },
        { xl: 'durée (min)', yl: 'volume (L)', xs: { min: 0, max: 50, step: 10 }, ys: { min: 0, max: 100, step: 20 }, q: (x) => `le volume d'eau dans la cuve au bout de ${x} min`, u: 'L', who: 'La courbe donne le volume d\'eau contenu dans une cuve en fonction de la durée de remplissage (le robinet a parfois été fermé).', a: 'volume', xu: 'min' }
      ]);
      const nx = (ctx.xs.max - ctx.xs.min) / ctx.xs.step, ny = (ctx.ys.max - ctx.ys.min) / ctx.ys.step;
      let pts;
      for (;;) {
        pts = []; let y = ctx.a === 'heure' ? this.randInt(0, 2) : 0;
        const pas = [];
        for (let i = 0; i <= nx; i++) {
          pts.push([ctx.xs.min + i * ctx.xs.step, ctx.ys.min + y * ctx.ys.step]);
          const d = ctx.a === 'heure' ? this.randChoice([-1, 0, 1, 1]) : this.randChoice([0, 1, 1]);
          const y2 = Math.max(0, Math.min(ny, y + d));
          if (i < nx) pas.push(y2 - y);
          y = y2;
        }
        if (ctx.a === 'heure') break;
        const montees = pas.filter(d => d > 0).length;
        if (montees >= 2 && (ctx.a !== 'volume' || pas.includes(0))) break;
      }
      return { ctx, pts };
    };
    const T = {
      1: [
        () => {
          const { ctx, pts } = curve();
          const [x, y] = this.randChoice(pts.slice(1));
          return Q({
            title: 'Lire une valeur sur une représentation graphique',
            statement: `${ctx.who}\n${this._h4_svgCurve(pts, ctx.xs, ctx.ys, ctx.xl, ctx.yl)}\n**Lire sur le graphique ${ctx.q(x)} (en ${ctx.u}).**`,
            answer: String(y),
            hint1: `Place-toi sur l'axe horizontal à la graduation $${x}$, monte verticalement jusqu'à la courbe, puis lis la valeur sur l'axe vertical.`,
            hint2: GR,
            solution: `On part de $${x}$ sur l'axe horizontal, on rejoint la courbe, puis on se déplace horizontalement jusqu'à l'axe vertical : on lit $${y}$.\n**Conclusion :** ${ctx.q(x)} est $${y}$ ${ctx.u}.`,
            _v: { k: '4P2.lire', pts, x }
          });
        }
      ],
      2: [
        () => {
          const a = this.randInt(2, 9), b = this.randInt(2, 9) * this.randChoice([1, -1]);
          return Q({
            title: 'Traduire un programme de calcul par une formule',
            statement: `Programme de calcul : « Choisir un nombre ; ${b > 0 ? `ajouter $${b}$` : `soustraire $${-b}$`} ; multiplier le résultat par $${a}$. »\nEn notant $x$ le nombre choisi, **écrire le résultat en fonction de $x$, sous forme développée et réduite.**`,
            answerType: 'developpement',
            answer: `${a}x${a * b > 0 ? '+' : ''}${a * b}`,
            hint1: 'Écris le résultat avec des parenthèses (la multiplication porte sur tout le résultat de la première étape), puis développe.',
            hint2: `${PROG} Distributivité : $k(x + c) = kx + kc$.`,
            solution: `**Étape 1 (traduction).** $(x ${b > 0 ? `+ ${b}` : `- ${-b}`}) \\times ${a} = ${a}(x ${b > 0 ? `+ ${b}` : `- ${-b}`})$.\n**Étape 2 (développement).** $${a}(x ${b > 0 ? `+ ${b}` : `- ${-b}`}) = ${a}x ${a * b > 0 ? `+ ${a * b}` : `- ${-a * b}`}$.\n**Conclusion :** le résultat est $${a}x ${a * b > 0 ? `+ ${a * b}` : `- ${-a * b}`}$.`,
            _v: { k: '4P2.formule', a, b }
          });
        },
        () => {
          const a = this.randChoice([1, 2, 3, -1, -2]), b = this.randInt(-3, 3, [0]);
          const x0 = this.randChoice([-3, -2, -1, 0, 1, 2, 3].filter(v => dansRepere([v, a * v + b])));
          const y0 = a * x0 + b;
          const faux = [[y0, x0], [x0, y0 + 1], [x0, y0 - 1], [x0, y0 + 2], [x0 + 1, y0], [x0 - 1, y0], [-x0, y0], [x0, -y0]]
            .filter(p => dansRepere(p) && p[1] !== a * p[0] + b);
          const uniques = [...new Map(faux.map(p => [p.join(), p])).values()];
          if (uniques.length < 3) return null;
          const pts = this.shuffle([[x0, y0], ...this.shuffle(uniques).slice(0, 3)]).map((p, i) => ({ n: NOMS[i], x: p[0], y: p[1] }));
          const juste = pts.find(p => p.x === x0 && p.y === y0);
          const detail = pts.map(p => `- $${p.n}(${p.x} ; ${p.y})$ : pour $x = ${p.x}$, la formule donne $y = ${calcul(a, b, p.x)}$${p === juste ? ' : ce point appartient au graphique.' : ` et non $${p.y}$.`}`).join('\n');
          return this._h4_mcq('4P2', 2, {
            title: 'Construire un graphique : quel point placer ?',
            statement: `On veut construire le graphique de la formule $y = ${fm(a, b)}$.\n${this._h4_svgGrid(pts, [], -4, 4, -6, 6)}\n**Parmi les points $A$, $B$, $C$ et $D$, lequel appartient à ce graphique ?**`,
            hint1: 'Lis les coordonnées de chaque point (abscisse sur l\'axe horizontal, ordonnée sur l\'axe vertical), puis teste-les dans la formule.',
            hint2: 'Un point de coordonnées $(x ; y)$ appartient au graphique si, en remplaçant $x$ dans la formule, on obtient bien $y$.',
            solution: `On teste les coordonnées de chaque point dans la formule.\n${detail}\n**Conclusion :** le point $${juste.n}$ appartient au graphique.`,
            _v: { k: '4P2.point', a, b, pts }
          }, juste.n, NOMS.filter(n => n !== juste.n));
        },
        () => {
          let c; do { c = curve(); } while (c.ctx.a === 'heure');
          const { ctx, pts } = c;
          const cand = pts.filter((p, i) => i > 0 && pts.filter(q => q[1] === p[1]).length === 1);
          if (!cand.length) return null;
          const [x, y] = this.randChoice(cand);
          return Q({
            title: 'Retrouver une valeur de départ sur une représentation graphique',
            statement: `${ctx.who}\n${this._h4_svgCurve(pts, ctx.xs, ctx.ys, ctx.xl, ctx.yl)}\n**Pour quelle valeur lue sur l'axe horizontal (en ${ctx.xu}) obtient-on $${y}$ ${ctx.u} ?** (lecture graphique)`,
            answer: String(x),
            hint1: `Cette fois, on part de l'axe vertical : place-toi à la graduation $${y}$, va horizontalement jusqu'à la courbe, puis descends sur l'axe horizontal.`,
            hint2: GR,
            solution: `On part de $${y}$ sur l'axe vertical, on rejoint la courbe, puis on descend verticalement jusqu'à l'axe horizontal : on lit $${x}$.\n**Conclusion :** on obtient $${y}$ ${ctx.u} pour la valeur $${x}$ ${ctx.xu}.`,
            _v: { k: '4P2.ante', pts, y }
          });
        }
      ],
      3: [
        () => {
          const a = this.randInt(2, 6), b = this.randInt(1, 12), c = this.randInt(1, 20), x = this.randInt(-6, 12, [0]);
          const r = (x + b) * a - c;
          return Q({
            title: 'Retrouver le nombre de départ d\'un programme',
            statement: `Programme de calcul : « Choisir un nombre ; ajouter $${b}$ ; multiplier le résultat par $${a}$ ; soustraire $${c}$. »\nOn obtient $${r}$.\n**Quel nombre a-t-on choisi au départ ?**`,
            answer: String(x),
            hint1: 'Remonte le programme en partant de la fin : chaque étape est remplacée par l\'opération inverse, dans l\'ordre inverse.',
            hint2: `${EQ} Ici : $${a}(x + ${b}) - ${c} = ${r}$.`,
            solution: `**Méthode (équation).** $${a}(x + ${b}) - ${c} = ${r}$.\n**Étape 1.** $${a}(x + ${b}) = ${r} + ${c} = ${r + c}$.\n**Étape 2.** $x + ${b} = ${r + c} \\div ${a} = ${x + b}$.\n**Étape 3.** $x = ${x + b} - ${b} = ${x}$.\n**Conclusion :** le nombre choisi est $${x}$.`,
            _v: { k: '4P2.inverse', a, b, c, r }
          });
        },
        () => {
          const f = this.randChoice([2, 2.5, 3, 4]), k = this.randChoice([1.5, 2, 1.2, 0.8]), d = this.randInt(3, 25);
          const p = this.roundNum(f + k * d);
          const ask = this.randChoice(['prix', 'dist']);
          return Q({
            title: 'Formule d\'une grandeur en fonction d\'une autre',
            statement: `Un taxi facture une prise en charge de $${fd(f)}$ €, puis $${fd(k)}$ € par kilomètre parcouru.\n${ask === 'prix' ? `**Quel est le prix (en €) d'une course de $${d}$ km ?**` : `**Une course a coûté $${fd(p)}$ €. Combien de kilomètres ont été parcourus ?**`}`,
            answer: String(ask === 'prix' ? p : d),
            hint1: 'Écris la formule qui donne le prix $P$ en fonction de la distance $d$ (en km), puis utilise-la.',
            hint2: `La dépendance entre deux grandeurs peut s'écrire par une formule : ici $P = ${fd(f)} + ${fd(k)} \\times d$. ${ask === 'dist' ? EQ : ''}`,
            solution: ask === 'prix'
              ? `**Formule.** $P = ${fd(f)} + ${fd(k)} \\times d$.\n**Calcul.** $P = ${fd(f)} + ${fd(k)} \\times ${d} = ${fd(f)} + ${fd(this.roundNum(k * d))} = ${fd(p)}$.\n**Conclusion :** la course coûte $${fd(p)}$ €.`
              : `**Formule.** $P = ${fd(f)} + ${fd(k)} \\times d$.\n**Équation.** $${fd(f)} + ${fd(k)}d = ${fd(p)}$, donc $${fd(k)}d = ${fd(this.roundNum(p - f))}$ et $d = ${fd(this.roundNum(p - f))} \\div ${fd(k)} = ${d}$.\n**Conclusion :** la course mesure $${d}$ km.`,
            _v: { k: '4P2.taxi', f, k2: k, d, ask }
          });
        },
        () => {
          const a = this.randChoice([1, 2, -1, -2]), b = this.randInt(-2, 2, [0]);
          const xs = this.shuffle([-3, -2, -1, 0, 1, 2, 3].filter(v => dansRepere([v, a * v + b]))).slice(0, 4).sort((u, v) => u - v);
          if (xs.length < 4) return null;
          const ys = xs.map(v => a * v + b);
          const i = this.randInt(0, 3);
          const fauxPossibles = [[ys[i], xs[i]], [xs[i], ys[i] + 1], [xs[i], ys[i] - 1], [xs[i], -ys[i]]].filter(p => dansRepere(p) && p[1] !== a * p[0] + b);
          if (!fauxPossibles.length) return null;
          const faux = this.randChoice(fauxPossibles);
          const pts = this.shuffle(xs.map((v, j) => (j === i ? faux : [v, ys[j]]))).map((p, j) => ({ n: NOMS[j], x: p[0], y: p[1] }));
          const mal = pts.find(p => p.x === faux[0] && p.y === faux[1]);
          const detail = pts.map(p => `- $${p.n}(${p.x} ; ${p.y})$ : ${p === mal ? `pour $x = ${p.x}$, la formule donne $y = ${calcul(a, b, p.x)}$ et non $${p.y}$.` : 'colonne du tableau, point bien placé.'}`).join('\n');
          return this._h4_mcq('4P2', 3, {
            title: 'Construire un graphique : repérer le point mal placé',
            statement: `Un élève construit le graphique de la formule $y = ${fm(a, b)}$ à partir de ce tableau de valeurs :\n\n| $x$ | ${xs.join(' | ')} |\n|---|${xs.map(() => '---').join('|')}|\n| $y$ | ${ys.join(' | ')} |\n\nIl place les quatre points ci-dessous.\n${this._h4_svgGrid(pts, [], -4, 4, -6, 6)}\n**Quel point a-t-il mal placé ?**`,
            hint1: 'Lis les coordonnées de chaque point, puis compare-les aux colonnes du tableau : l\'abscisse se lit sur l\'axe horizontal, l\'ordonnée sur l\'axe vertical.',
            hint2: 'Une colonne du tableau, avec une valeur $x$ et la valeur $y$ en dessous, correspond au point d\'abscisse $x$ et d\'ordonnée $y$.',
            solution: `On compare les coordonnées de chaque point aux colonnes du tableau.\n${detail}\n**Conclusion :** le point mal placé est $${mal.n}$ ; il fallait placer le point de coordonnées $(${xs[i]} ; ${ys[i]})$.`,
            _v: { k: '4P2.malPlace', a, b, pts }
          }, mal.n, NOMS.filter(n => n !== mal.n));
        },
        () => {
          let a, b, c, d, x; do { a = this.randInt(2, 7); b = this.randInt(-10, 10, [0]); c = this.randInt(2, 7, [a]); d = this.randInt(-10, 10, [0]); x = (d - b) / (a - c); } while (!Number.isInteger(x) || x === 0);
          const st = (k, m) => `multiplier par $${k}$ ; ${m > 0 ? `ajouter $${m}$` : `soustraire $${-m}$`}`;
          return Q({
            title: 'Deux programmes qui donnent le même résultat',
            statement: `- Programme A : « Choisir un nombre ; ${st(a, b)}. »\n- Programme B : « Choisir un nombre ; ${st(c, d)}. »\n**Quel nombre faut-il choisir pour obtenir le même résultat avec les deux programmes ?**`,
            answer: String(x),
            hint1: 'Traduis chaque programme par une expression en fonction du nombre choisi $x$, puis écris l\'égalité des deux expressions.',
            hint2: `${PROG} Pour résoudre une équation avec $x$ dans les deux membres, on regroupe les termes en $x$ d'un côté et les nombres de l'autre.`,
            solution: `**Étape 1.** A : $${a}x ${b > 0 ? `+ ${b}` : `- ${-b}`}$ ; B : $${c}x ${d > 0 ? `+ ${d}` : `- ${-d}`}$.\n**Étape 2.** $${a}x ${b > 0 ? `+ ${b}` : `- ${-b}`} = ${c}x ${d > 0 ? `+ ${d}` : `- ${-d}`}$, donc $${a - c}x = ${d - b}$.${a - c === 1 ? '' : `\n**Étape 3.** $x = \\frac{${d - b}}{${a - c}} = ${x}$.`}\n**Vérification :** A donne $${a * x + b}$ et B donne $${c * x + d}$.\n**Conclusion :** il faut choisir $${x}$.`,
            _v: { k: '4P2.deux', a, b, c, d }
          });
        }
      ],
      4: [
        () => {
          let c; do { c = curve(); } while (c.ctx.a === 'volume');
          const { ctx, pts } = c;
          const segs = pts.slice(1).map((p, i) => ({ x0: pts[i][0], x1: p[0], y0: pts[i][1], y1: p[1] }));
          const plages = garde => {
            const r = [];
            segs.filter(garde).forEach(g => { const d = r[r.length - 1]; if (d && d[1] === g.x0) d[1] = g.x1; else r.push([g.x0, g.x1]); });
            return r;
          };
          const duree = pl => pl.reduce((m, [u, v]) => m + v - u, 0);
          const span = ctx.xs.max - ctx.xs.min;
          const redac = (pl, d) => `${pl.map(([u, v]) => `de $${u}$ ${ctx.xu} à $${v}$ ${ctx.xu}`).join(', ').replace(/, ([^,]*)$/, ' et $1')}, soit ${pl.length > 1 ? `$${pl.map(([u, v]) => v - u).join(' + ')} = ${d}$` : `$${d}$`} ${ctx.xu}`;
          const svg = this._h4_svgCurve(pts, ctx.xs, ctx.ys, ctx.xl, ctx.yl);
          const title = 'Défi : interpréter une représentation graphique';
          if (ctx.a === 'durée') {
            const pl = plages(g => g.y0 === g.y1), d = duree(pl);
            if (!d || d >= span) return null;
            return Q({
              title,
              statement: `${ctx.who}\n${svg}\n**Pendant combien de minutes au total le cycliste s'est-il arrêté ?**`,
              answer: String(d),
              hint1: 'Lorsque le cycliste est à l\'arrêt, la distance parcourue n\'augmente plus : repère ce que cela donne sur la courbe.',
              hint2: 'Les arrêts correspondent aux portions horizontales de la courbe. Pour chacune, lis sur l\'axe horizontal l\'instant où elle commence et celui où elle finit, puis additionne les durées.',
              solution: `La distance parcourue reste constante sur les portions horizontales de la courbe.\n**Lecture.** La courbe est horizontale ${redac(pl, d)}.\n**Conclusion :** le cycliste s'est arrêté pendant $${d}$ min au total.`,
              _v: { k: '4P2.interp', kind: 'arret', pts }
            });
          }
          const seuils = [...new Set(pts.map(p => p[1]))].filter(s => {
            const d = duree(plages(g => g.y0 >= s && g.y1 >= s));
            const sansPointIsole = pts.every((p, i) => p[1] < s || (i > 0 && pts[i - 1][1] >= s) || (i < pts.length - 1 && pts[i + 1][1] >= s));
            return d > 0 && d < span && sansPointIsole;
          });
          if (!seuils.length) return null;
          const s = this.randChoice(seuils), pl = plages(g => g.y0 >= s && g.y1 >= s), d = duree(pl);
          return Q({
            title,
            statement: `${ctx.who}\n${svg}\n**Pendant combien d'heures au total la température est-elle au moins égale à $${s}$ °C ?**`,
            answer: String(d),
            hint1: 'Repère sur la courbe les portions situées à la hauteur de la température indiquée ou au-dessus, puis cherche sur l\'axe horizontal où elles commencent et où elles finissent.',
            hint2: `Trace la droite horizontale d'ordonnée $${s}$. La durée cherchée est la somme des durées des portions de courbe situées sur cette droite ou au-dessus (il peut y en avoir plusieurs).`,
            solution: `On trace la droite horizontale d'ordonnée $${s}$ et on repère les portions de courbe situées sur cette droite ou au-dessus.\n**Lecture.** La température est au moins égale à $${s}$ °C ${redac(pl, d)}.\n**Conclusion :** cela dure $${d}$ h au total.`,
            _v: { k: '4P2.interp', kind: 'seuil', s, pts }
          });
        },
        () => {
          const kind = this.randChoice(['image', 'antecedent', 'deux']);
          if (kind === 'image') {
            const k = this.randInt(-9, 9, [0]), x0 = this.randInt(-5, 5, [0]), r = x0 * x0 + k;
            let x; do { x = -this.randInt(2, 7); } while (x * x === x0 * x0);
            const ans = x * x + k, x0p = this._h4_r(x0);
            return Q({
              title: 'Pour aller plus loin : calculer une image',
              statement: `${PL}Soit la fonction $f$ définie par $f(x) = x^2 + k$, où $k$ est un nombre fixé.\nOn sait que l'image de $${x0}$ par $f$ est $${r}$.\n**Calculer l'image de $${x}$ par $f$.**`,
              answer: String(ans),
              hint1: 'Commence par déterminer $k$ grâce à l\'image connue, puis calcule l\'image demandée en écrivant le nombre entre parenthèses s\'il est négatif.',
              hint2: `L'image connue donne l'équation $${x0p}^2 + k = ${r}$. Une fois $k$ trouvé, écris $f(${x}) = (${x})^2 + k$.`,
              solution: `**Étape 1 (valeur de $k$).** $f(${x0}) = ${r}$ s'écrit $${x0p}^2 + k = ${r}$, soit $${x0 * x0} + k = ${r}$, donc $k = ${r} - ${x0 * x0} = ${k}$.\n**Étape 2 (image demandée).** $f(${x}) = (${x})^2 ${sg(k)} = ${x * x} ${sg(k)} = ${ans}$.\n**Conclusion :** l'image de $${x}$ par $f$ est $${ans}$.`,
              _v: { k: '4P2.plImage', r, x0, x }
            });
          }
          if (kind === 'antecedent') {
            const a = this.randChoice([2, 3, 4, 5, 6, -2, -3, -4]), b = this.randInt(1, 9) * this.randChoice([1, -1]), x1 = this.randInt(2, 5);
            const y1 = a * x1 + b, x = this.randInt(-6, 9, [0, x1]), r = a * x + b;
            return Q({
              title: 'Pour aller plus loin : chercher un antécédent',
              statement: `${PL}Soit la fonction $f$ définie par $f(x) = ax ${sg(b)}$, où $a$ est un nombre fixé.\nOn sait que l'image de $${x1}$ par $f$ est $${y1}$.\n**Déterminer un antécédent de $${r}$ par $f$.**`,
              answer: String(x),
              hint1: 'Commence par déterminer $a$ grâce à l\'image connue. Un antécédent de $' + r + '$ est ensuite une solution de l\'équation $f(x) = ' + r + '$.',
              hint2: `L'image connue donne l'équation $${x1}a ${sg(b)} = ${y1}$. Une fois $a$ trouvé, écris l'équation $f(x) = ${r}$ et isole $x$.`,
              solution: `**Étape 1 (valeur de $a$).** $f(${x1}) = ${y1}$ s'écrit $${x1}a ${sg(b)} = ${y1}$, donc $${x1}a = ${y1 - b}$ et $a = \\frac{${y1 - b}}{${x1}} = ${a}$. Ainsi $f(x) = ${a}x ${sg(b)}$.\n**Étape 2 (antécédent).** On résout $${a}x ${sg(b)} = ${r}$ : $${a}x = ${r - b}$, puis $x = \\frac{${r - b}}{${a}} = ${x}$.\n**Vérification :** $f(${x}) = ${a} \\times ${this._h4_r(x)} ${sg(b)} = ${r}$.\n**Conclusion :** $${r}$ a pour antécédent le nombre $${x}$ (c'est le seul, car l'équation a une seule solution).`,
              _v: { k: '4P2.plAnte', b, x1, y1, r }
            });
          }
          const k = this.randInt(-9, 9, [0]), x0 = this.randInt(-5, 5, [0]), r0 = x0 * x0 + k;
          let n; do { n = this.randInt(2, 9); } while (n === Math.abs(x0));
          const n2 = n * n, r = n2 + k, x0p = this._h4_r(x0);
          return Q({
            title: 'Pour aller plus loin : un nombre qui a deux antécédents',
            statement: `${PL}Soit la fonction $f$ définie par $f(x) = x^2 + k$, où $k$ est un nombre fixé.\nOn sait que l'image de $${x0}$ par $f$ est $${r0}$.\nLe nombre $${r}$ a deux antécédents par $f$.\n**Quel est celui qui est négatif ?**`,
            answer: String(-n),
            hint1: 'Commence par déterminer $k$ grâce à l\'image connue, puis cherche les nombres $x$ tels que $f(x)$ soit égal au nombre donné.',
            hint2: `L'image connue donne l'équation $${x0p}^2 + k = ${r0}$. Une fois $k$ trouvé, tu obtiens une équation de la forme $x^2 = \\ldots$ : un nombre et son opposé ont le même carré.`,
            solution: `**Étape 1 (valeur de $k$).** $f(${x0}) = ${r0}$ s'écrit $${x0p}^2 + k = ${r0}$, soit $${x0 * x0} + k = ${r0}$, donc $k = ${k}$. Ainsi $f(x) = x^2 ${sg(k)}$.\n**Étape 2.** On cherche les nombres $x$ tels que $x^2 ${sg(k)} = ${r}$, c'est-à-dire $x^2 = ${n2}$. Comme $${n}^2 = ${n2}$ et $(${-n})^2 = ${n2}$, les antécédents de $${r}$ par $f$ sont $${n}$ et $${-n}$.\n**Conclusion :** l'antécédent négatif est $${-n}$.`,
            _v: { k: '4P2.plDeux', x0, r0, r }
          });
        }
      ]
    };
    return T[t];
  },
_h3a_m(k, xs, lead = true) {
    if (k === 1) return lead ? xs.replace(/^\((.*)\)$/, '$1') : xs;
    if (k === -1) return lead ? `-${xs}` : `(-${xs})`;
    return `${this.formatDecimal(k)} \\times ${xs}`;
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
erreur_4P2() {
      const x = -rnd(2, 6), b = rnd(2, 6);
      const A = x * x + b * x;
      return {
        type: 'relations', sujet: 'remplacer par un nombre négatif', intro: `${nom()} calcule $A = x^2 + ${b}x$ pour $x = ${x}$.`, fausse: 2, v: { x, A },
        lignes: [`$A = (${x})^2 + ${b} \\times (${x})$`, `$A = -${x * x} - ${-b * x}$`, `$A = ${-x * x + b * x}$`],
        pourquoi: `$(${x})^2 = (${x}) \\times (${x}) = ${x * x}$ : le carré d'un nombre négatif est positif.`,
        correction: `$A = ${x * x} - ${-b * x} = ${A}$.`,
        demande: 'Combien vaut $A$ ?', reponse: A, cible: 'A',
        indice: 'Écris le carré comme un produit.', indice2: 'Combien de facteurs négatifs y a-t-il dans $(' + x + ') \\times (' + x + ')$ ?'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4P2"] = "004ebf";

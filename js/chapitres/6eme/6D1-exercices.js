// Fichier généré par scripts/build_chapters.js d'après js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6Ftable(headers, rows) {
      const line = cells => `| ${cells.join(' | ')} |`;
      const sep = `|${headers.map(() => ':---:').join('|')}|`;
      return `\n\n${line(headers)}\n${sep}\n${rows.map(line).join('\n')}\n\n`;
    },
_6Fbars(cats, vals, step, yLabel) {
      const W = 360, H = 230, x0 = 46, y0 = 190, top = 24;
      const maxV = Math.max(...vals);
      const nSteps = Math.ceil(maxV / step) + 1;
      const yMax = nSteps * step;
      const py = v => y0 - (v / yMax) * (y0 - top);
      const bw = Math.min(46, (W - x0 - 20) / cats.length - 14);
      const gap = (W - x0 - 10) / cats.length;
      let inner = '';
      for (let i = 0; i <= nSteps; i++) {
        const v = i * step;
        inner += `<line x1="${x0}" y1="${py(v)}" x2="${W - 8}" y2="${py(v)}" stroke="var(--border-color, #cbd5e1)" stroke-width="${i === 0 ? 1.6 : 0.8}"/>`;
        inner += this._6svgText(x0 - 6, py(v) + 4, String(v), { size: 10, anchor: 'end', weight: '500' });
      }
      cats.forEach((c, i) => {
        const cx = x0 + gap * i + gap / 2;
        inner += `<rect x="${cx - bw / 2}" y="${py(vals[i])}" width="${bw}" height="${y0 - py(vals[i])}" fill="#f59e0b" fill-opacity="0.75" stroke="#b45309" stroke-width="1.2"/>`;
        inner += this._6svgText(cx, y0 + 16, c, { size: 10, weight: '600' });
      });
      inner += `<line x1="${x0}" y1="${top - 8}" x2="${x0}" y2="${y0}" stroke="var(--text-main, #334155)" stroke-width="1.6"/>`;
      inner += this._6svgText(x0 - 4, top - 12, yLabel, { size: 10, anchor: 'start', weight: '700' });
      return this._6svg(W, H, inner, 380);
    },
_6D1contexts: [
      { theme: "le sport préféré d'élèves interrogés lors d'une enquête", q: "élèves ont choisi", unit: 'élèves', col: 'Sport', cats: ['Football', 'Basket', 'Natation', 'Tennis', 'Judo', 'Danse', 'Escalade'] },
      { theme: "le nombre de livres empruntés au CDI chaque jour", q: "livres ont été empruntés le", unit: 'livres', col: 'Jour', cats: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'] },
      { theme: "le moyen de transport utilisé pour venir au collège", q: "élèves viennent", unit: 'élèves', col: 'Transport', cats: ['À pied', 'Vélo', 'Bus', 'Voiture', 'Trottinette', 'Train'] },
      { theme: "l'animal de compagnie d'élèves interrogés lors d'une enquête", q: "élèves ont comme animal", unit: 'élèves', col: 'Animal', cats: ['Chat', 'Chien', 'Lapin', 'Poisson', 'Hamster', 'Oiseau'] },
      { theme: "le nombre de crêpes vendues à la kermesse selon le parfum", q: "crêpes vendues au parfum", unit: 'crêpes', col: 'Parfum', cats: ['Sucre', 'Chocolat', 'Confiture', 'Caramel', 'Miel', 'Citron'] },
      { theme: "la couleur préférée des élèves interrogés", q: "élèves préfèrent", unit: 'élèves', col: 'Couleur', cats: ['Bleu', 'Rouge', 'Vert', 'Jaune', 'Violet', 'Noir'] },
      { theme: "le nombre de déchets ramassés sur une plage, selon leur type", q: "déchets ramassés", unit: 'déchets', col: 'Déchet', cats: ['Plastique', 'Verre', 'Métal', 'Papier', 'Mégots', 'Tissu'] },
      { theme: "le nombre d'oiseaux observés dans un parc, selon leur espèce", q: "oiseaux observés", unit: 'oiseaux', col: 'Espèce', cats: ['Moineau', 'Mésange', 'Merle', 'Pigeon', 'Rouge-gorge', 'Hirondelle'] },
      { theme: "le nombre d'insectes pollinisateurs comptés dans un jardin, selon leur espèce", q: "insectes comptés", unit: 'insectes', col: 'Insecte', cats: ['Abeille', 'Bourdon', 'Papillon', 'Syrphe', 'Guêpe'] },
      { theme: "le nombre d'orages recensés dans une région, selon le mois", q: "orages recensés", unit: 'orages', col: 'Mois', cats: ['Mai', 'Juin', 'Juillet', 'Août', 'Septembre'] }
    ],
_6D1pick(nCats, minV, maxV, distinct = false) {
      const ctx = this.randChoice(this._6D1contexts);
      const idxs = this.shuffle(ctx.cats.map((_, i) => i)).slice(0, nCats).sort((a, b) => a - b);
      const cats = idxs.map(i => ctx.cats[i]);
      let vals;
      do {
        vals = cats.map(() => this.randInt(minV, maxV));
      } while (distinct && new Set(vals).size !== vals.length);
      return { ctx, cats, vals };
    },
_6D1students() {
      const names = this.shuffle(['Inès', 'Louis', 'Jade', 'Hugo', 'Lina', 'Noah', 'Chloé', 'Adam', 'Emma', 'Sacha', 'Maël', 'Rose', 'Yanis', 'Léa', 'Tom', 'Nina']);
      const acts = ['Natation', 'Football', 'Musique', 'Théâtre', 'Judo'];
      const n = this.randInt(8, 10);
      const list = [];
      for (let i = 0; i < n; i++) {
        list.push({ name: names[i], age: this.randInt(10, 12), h: this.randInt(132, 158), act: this.randChoice(acts) });
      }
      return list;
    },
_6D1studentTable(list) {
      return this._6Ftable(['Prénom', 'Âge (ans)', 'Taille (cm)', 'Activité'], list.map(s => [s.name, String(s.age), String(s.h), s.act]));
    },
generate6D1(tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const base = (title, extra) => Object.assign({ chapterId: '6D1', tier: t, title: t === 4 ? `Défi : ${title}` : title, skill: 'Représenter' }, extra);
      if (t === 1) {
        const sub = this.randChoice(['lire', 'max', 'total']);
        const { ctx, cats, vals } = this._6D1pick(this.randInt(4, 5), 2, 28, sub === 'max');
        const table = this._6Ftable([ctx.col, ...cats], [['Effectif', ...vals.map(String)]]);
        const intro = `Le tableau ci-dessous présente ${ctx.theme}.${table}`;
        if (sub === 'lire') {
          const i = this.randInt(0, cats.length - 1);
          return base("Lire une donnée dans un tableau", {
            statement: `${intro}**Quel est l'effectif de la catégorie « ${cats[i]} » ?**`,
            type: 'exact', answer: String(vals[i]), placeholder: 'Ex : 12',
            hint1: `Repère la colonne « ${cats[i]} » puis lis le nombre de la ligne « Effectif ».`,
            hint2: "L'effectif d'une catégorie est le nombre de fois où elle apparaît.",
            solution: `On repère la colonne « ${cats[i]} » dans la première ligne, puis on descend jusqu'à la ligne « Effectif » : on y lit $${vals[i]}$.\nL'effectif de la catégorie « ${cats[i]} » est **$${vals[i]}$**.`,
            _v: { k: '6D1.lire', vals, i }
          });
        }
        if (sub === 'max') {
          const iMax = vals.indexOf(Math.max(...vals));
          const q = base("Catégorie la plus fréquente", {
            statement: `${intro}**Quelle catégorie a le plus grand effectif ?**`,
            hint1: "Compare tous les effectifs de la deuxième ligne.",
            hint2: "Cherche le plus grand nombre du tableau, puis remonte à sa catégorie.",
            solution: `Le plus grand effectif est $${vals[iMax]}$ : il correspond à « ${cats[iMax]} ».`,
            _v: { k: '6D1.max', vals, cats }
          });
          return this._6mcq(q, cats[iMax], this.shuffle(cats.filter((_, i) => i !== iMax)));
        }
        const tot = vals.reduce((a, b) => a + b, 0);
        return base("Calculer l'effectif total", {
          statement: `${intro}**Quel est l'effectif total ?**`,
          type: 'exact', answer: String(tot), placeholder: 'Ex : 60',
          hint1: "L'effectif total est la somme de tous les effectifs.",
          hint2: "Additionne les nombres de la ligne « Effectif » en les regroupant astucieusement.",
          solution: `L'effectif total est la somme des effectifs de toutes les catégories :\n$$${vals.join(' + ')} = ${tot}$$\nL'effectif total est **$${tot}$**.`,
          _v: { k: '6D1.total', vals }
        });
      }
      if (t === 2) {
        const sub = this.randChoice(['bar', 'diff', 'complete']);
        if (sub === 'bar') {
          const step = this.randChoice([2, 5, 10]);
          const { ctx, cats, vals: raw } = this._6D1pick(this.randInt(4, 5), 1, 9);
          const vals = raw.map(v => v * step);
          const i = this.randInt(0, cats.length - 1);
          return base("Lire un diagramme en barres", {
            statement: `Le diagramme en barres ci-dessous représente ${ctx.theme}.\n${this._6Fbars(cats, vals, step, ctx.unit)}\n**Quel est l'effectif de la catégorie « ${cats[i]} » ?**`,
            type: 'exact', answer: String(vals[i]), placeholder: 'Ex : 20',
            hint1: `Repère le haut de la barre « ${cats[i]} » et suis la ligne horizontale jusqu'à l'axe vertical.`,
            hint2: "Dans un diagramme en barres, la hauteur d'une barre donne l'effectif de la catégorie ; lis d'abord de combien en combien l'axe vertical est gradué.",
            solution: `**Étape 1.** L'axe vertical est gradué de $${step}$ en $${step}$.\n**Étape 2.** Le haut de la barre « ${cats[i]} » est au niveau de la graduation $${vals[i]}$.\nL'effectif de la catégorie « ${cats[i]} » est **$${vals[i]}$**.`,
            _v: { k: '6D1.bar', vals, i }
          });
        }
        if (sub === 'diff') {
          const { ctx, cats, vals } = this._6D1pick(this.randInt(4, 5), 3, 45, true);
          const idx = this.shuffle(cats.map((_, i) => i)).slice(0, 2).sort((a, b) => vals[b] - vals[a]);
          const [a, b] = idx;
          const table = this._6Ftable([ctx.col, ...cats], [['Effectif', ...vals.map(String)]]);
          return base("Comparer deux effectifs", {
            statement: `Le tableau ci-dessous présente ${ctx.theme}.${table}**Combien ${this._6D1de(ctx.unit)} de plus compte la catégorie « ${cats[a]} » par rapport à la catégorie « ${cats[b]} » ?**`,
            type: 'exact', answer: String(vals[a] - vals[b]), placeholder: 'Ex : 7',
            hint1: "« Combien de plus » : on calcule une différence.",
            hint2: "Pour savoir de combien un nombre dépasse un autre, on soustrait le plus petit du plus grand.",
            solution: `$$${vals[a]} - ${vals[b]} = ${vals[a] - vals[b]}$$\nLa catégorie « ${cats[a]} » compte $${vals[a] - vals[b]}$ ${vals[a] - vals[b] > 1 ? ctx.unit : ctx.unit.replace(/[sx]$/, '')} de plus.`,
            _v: { k: '6D1.diff', vals, a, b }
          });
        }
        const { ctx, cats, vals } = this._6D1pick(this.randInt(4, 5), 3, 30);
        const i = this.randInt(0, cats.length - 1);
        const tot = vals.reduce((x, y) => x + y, 0);
        const shown = vals.map((v, j) => (j === i ? '?' : String(v)));
        const table = this._6Ftable([ctx.col, ...cats, 'Total'], [['Effectif', ...shown, String(tot)]]);
        const others = vals.filter((_, j) => j !== i);
        const sumO = others.reduce((x, y) => x + y, 0);
        return base("Compléter un tableau d'effectifs", {
          statement: `Le tableau ci-dessous présente ${ctx.theme}, mais une case a été effacée.${table}**Quel nombre doit-on écrire à la place du « ? » ?**`,
          type: 'exact', answer: String(vals[i]), placeholder: 'Ex : 9',
          hint1: "La somme de tous les effectifs doit être égale au total.",
          hint2: `Calcule la somme des effectifs connus, puis soustrais-la de $${tot}$.`,
          solution: `Somme des effectifs connus : $${others.join(' + ')} = ${sumO}$.\n$$${tot} - ${sumO} = ${vals[i]}$$`,
          _v: { k: '6D1.complete', shown: vals.map((v, j) => (j === i ? null : v)), tot }
        });
      }
      if (t === 3) {
        const sub = this.randChoice(['filter', 'double', 'barcompare']);
        if (sub === 'filter') {
          let list, crit, count;
          do {
            list = this._6D1students();
            const kind = this.randChoice(['hGt', 'hLe', 'age', 'act']);
            if (kind === 'hGt') { const s = this.randChoice([140, 142, 145, 148, 150]); crit = { kind, s, txt: `mesurent strictement plus de $${s}$ cm` }; }
            else if (kind === 'hLe') { const s = this.randChoice([138, 140, 143, 145, 147]); crit = { kind, s, txt: `mesurent au plus $${s}$ cm` }; }
            else if (kind === 'age') { const s = this.randInt(10, 12); crit = { kind, s, txt: `ont exactement $${s}$ ans` }; }
            else { const s = this.randChoice(['Natation', 'Football', 'Musique', 'Théâtre', 'Judo']); crit = { kind, s, txt: `pratiquent l'activité « ${s} »` }; }
            count = list.filter(st => crit.kind === 'hGt' ? st.h > crit.s : crit.kind === 'hLe' ? st.h <= crit.s : crit.kind === 'age' ? st.age === crit.s : st.act === crit.s).length;
          } while (count === 0);
          const sel = list.filter(st => crit.kind === 'hGt' ? st.h > crit.s : crit.kind === 'hLe' ? st.h <= crit.s : crit.kind === 'age' ? st.age === crit.s : st.act === crit.s);
          return base("Filtrer des données selon un critère", {
            statement: `Voici des informations sur des élèves d'un club.${this._6D1studentTable(list)}**Combien d'élèves ${crit.txt} ?**`,
            type: 'exact', answer: String(count), placeholder: 'Ex : 4',
            hint1: "Parcours le tableau ligne par ligne et coche les élèves qui respectent le critère.",
            hint2: crit.kind === 'hGt' ? `« Strictement plus de $${crit.s}$ » : $${crit.s}$ ne convient pas.` : crit.kind === 'hLe' ? `« Au plus $${crit.s}$ » : $${crit.s}$ convient.` : "Compte seulement les lignes qui correspondent exactement.",
            solution: `Les élèves qui conviennent sont : ${sel.map(s => s.name).join(', ')}.\nIl y en a $${count}$.`,
            _v: { k: '6D1.filter', list, crit: { kind: crit.kind, s: crit.s } }
          });
        }
        if (sub === 'double') {
          const cols = this.randChoice([['Cantine', 'Externe'], ['Anglais', 'Allemand', 'Espagnol'], ['Chorale', 'Échecs', 'Robotique'], ['Bus', 'Vélo', 'À pied']]);
          const rows = ['Filles', 'Garçons'];
          const grid = rows.map(() => cols.map(() => this.randInt(3, 18)));
          const rT = grid.map(r => r.reduce((a, b) => a + b, 0));
          const cT = cols.map((_, j) => grid[0][j] + grid[1][j]);
          const all = rT[0] + rT[1];
          const hr = this.randInt(0, 1), hc = this.randInt(0, cols.length - 1);
          const askTotal = Math.random() < 0.3;
          const tableRows = rows.map((rn, i) => [rn, ...grid[i].map((v, j) => (!askTotal && i === hr && j === hc ? '?' : String(v))), askTotal && i === hr ? '?' : String(rT[i])]);
          tableRows.push(['Total', ...cT.map(String), String(all)]);
          const ans = askTotal ? rT[hr] : grid[hr][hc];
          const sol = askTotal
            ? `Le total de la ligne « ${rows[hr]} » est la somme de ses cases : $${grid[hr].join(' + ')} = ${ans}$.`
            : `Dans la colonne « ${cols[hc]} », le total est $${cT[hc]}$ et l'autre case vaut $${grid[1 - hr][hc]}$ :\n$$${cT[hc]} - ${grid[1 - hr][hc]} = ${ans}$$`;
          return base("Tableau à double entrée", {
            statement: `Le tableau ci-dessous répartit les élèves d'un collège selon leur choix et leur genre.${this._6Ftable(['', ...cols, 'Total'], tableRows)}**Quel nombre doit remplacer le « ? » ?**`,
            type: 'exact', answer: String(ans), placeholder: 'Ex : 15',
            hint1: "Dans un tableau à double entrée, chaque total est la somme des cases de sa ligne (ou de sa colonne).",
            hint2: "Utilise la ligne ou la colonne où il ne manque qu'un seul nombre.",
            solution: sol,
            _v: { k: '6D1.double', grid: grid.map((r, i) => r.map((v, j) => (!askTotal && i === hr && j === hc ? null : v))), cT, rT: rT.map((v, i) => (askTotal && i === hr ? null : v)), hr, hc, askTotal }
          });
        }
        const step = this.randChoice([2, 5, 10]);
        const { ctx, cats, vals: raw } = this._6D1pick(this.randInt(4, 5), 1, 9);
        const vals = raw.map(v => v * step);
        const mode = this.randChoice(['sum2', 'total']);
        let i = 0, j = 1;
        if (mode === 'sum2') { [i, j] = this.shuffle(cats.map((_, k) => k)).slice(0, 2); }
        const ans = mode === 'sum2' ? vals[i] + vals[j] : vals.reduce((a, b) => a + b, 0);
        const question = mode === 'sum2'
          ? `Combien ${this._6D1de(ctx.unit)} au total pour les catégories « ${cats[i]} » et « ${cats[j]} » réunies ?`
          : `Quel est l'effectif total représenté par ce diagramme ?`;
        return base("Exploiter un diagramme en barres", {
          statement: `Le diagramme en barres ci-dessous représente ${ctx.theme}.\n${this._6Fbars(cats, vals, step, ctx.unit)}\n**${question}**`,
          type: 'exact', answer: String(ans), placeholder: 'Ex : 40',
          hint1: `Lis d'abord la hauteur de chaque barre utile (graduations de $${step}$ en $${step}$).`,
          hint2: "Additionne ensuite les effectifs lus.",
          solution: mode === 'sum2'
            ? `On lit $${vals[i]}$ et $${vals[j]}$ : $${vals[i]} + ${vals[j]} = ${ans}$.`
            : `On lit $${vals.join('$, $')}$ puis on additionne : $${vals.join(' + ')} = ${ans}$.`,
          _v: { k: '6D1.barcompare', vals, mode, i, j }
        });
      }
      const sub = this.randChoice(['moyenne', 'pourcent', 'filter2', 'etendue']);
      if (sub === 'moyenne') {
        const k = this.randChoice([4, 5, 5, 8, 10]);
        const ctx = this.randChoice([
          { txt: "Voici les notes (sur 20) obtenues par un élève ce trimestre", min: 6, max: 20, u: '' },
          { txt: "Voici les températures (en °C) relevées à midi pendant plusieurs jours", min: 8, max: 26, u: '' },
          { txt: "Voici le nombre de pages lues par Lina chaque soir", min: 5, max: 40, u: '' }
        ]);
        const vals = [];
        for (let i = 0; i < k; i++) vals.push(this.randInt(ctx.min, ctx.max));
        const sum = vals.reduce((a, b) => a + b, 0);
        const mean = this._6r(sum / k);
        return base("Calculer une moyenne", {
          statement: `${ctx.txt} :\n$$${vals.join(' \\; ; \\; ')}$$\n**Calculer la moyenne de cette série** (valeur exacte).`,
          type: 'exact', answer: this._6ans(mean), placeholder: 'Ex : 12,5',
          hint1: "Additionne toutes les valeurs (en les regroupant astucieusement), puis compte combien il y a de valeurs.",
          hint2: "La moyenne d'une série est égale à la somme de toutes les valeurs divisée par le nombre de valeurs.",
          solution: `**Étape 1.** Somme des valeurs : $${vals.join(' + ')} = ${sum}$.\n**Étape 2.** Il y a $${k}$ valeurs : $${sum} \\div ${k} = ${this._6tex(mean)}$.\nLa moyenne de la série est **$${this._6tex(mean)}$**.`,
          _v: { k: '6D1.moyenne', vals }
        });
      }
      if (sub === 'pourcent') {
        const tot = this.randChoice([20, 25, 50]);
        const { ctx, cats } = this._6D1pick(this.randInt(3, 4), 1, 2);
        let vals;
        do {
          vals = cats.map(() => this.randInt(1, tot));
          const s = vals.reduce((a, b) => a + b, 0);
          vals = vals.map(v => Math.max(1, Math.round((v * tot) / s)));
          const diff = tot - vals.reduce((a, b) => a + b, 0);
          vals[0] += diff;
        } while (vals.some(v => v < 1));
        const i = this.randInt(0, cats.length - 1);
        const pct = (vals[i] * 100) / tot;
        return base("Effectif et pourcentage", {
          statement: `Le tableau ci-dessous présente ${ctx.theme}.${this._6Ftable([ctx.col, ...cats, 'Total'], [['Effectif', ...vals.map(String), String(tot)]])}**Quel pourcentage de l'effectif total représente la catégorie « ${cats[i]} » ?** (réponse sans le symbole %)`,
          type: 'exact', answer: this._6ans(pct), placeholder: 'Ex : 30',
          hint1: `La proportion est $\\frac{${vals[i]}}{${tot}}$ ; écris-la avec le dénominateur $100$.`,
          hint2: "Un pourcentage est une proportion écrite avec le dénominateur 100 : on multiplie le numérateur et le dénominateur par un même nombre pour obtenir 100 en bas.",
          solution: `$$\\frac{${vals[i]}}{${tot}} = \\frac{${vals[i]} \\times ${100 / tot}}{${tot} \\times ${100 / tot}} = \\frac{${this._6tex(pct)}}{100}$$\nLa catégorie « ${cats[i]} » représente $${this._6tex(pct)}\\,\\%$ de l'effectif total.`,
          _v: { k: '6D1.pourcent', vals, i, tot }
        });
      }
      if (sub === 'etendue') {
        const n = this.randInt(6, 9);
        const vals = [];
        for (let i = 0; i < n; i++) vals.push(this.randInt(118, 175));
        const e = Math.max(...vals) - Math.min(...vals);
        return base("Étendue d'une série", {
          statement: `Voici les sauts en longueur (en cm) réalisés par des élèves de 6e :\n$$${vals.join(' \\; ; \\; ')}$$\n**Quelle est l'étendue de cette série, c'est-à-dire l'écart entre la plus grande et la plus petite valeur ?**`,
          type: 'exact', answer: String(e), placeholder: 'Ex : 42',
          hint1: "Repère la plus grande valeur et la plus petite valeur de la série.",
          hint2: "Étendue = plus grande valeur − plus petite valeur.",
          solution: `Plus grande valeur : $${Math.max(...vals)}$ ; plus petite : $${Math.min(...vals)}$.\n$$${Math.max(...vals)} - ${Math.min(...vals)} = ${e}$$`,
          _v: { k: '6D1.etendue', vals }
        });
      }
      let list, crit, sel;
      do {
        list = this._6D1students();
        const s1 = this.randChoice([138, 140, 142, 145, 148]);
        const s2 = this.randInt(10, 12);
        crit = { s1, s2, mode: this.randChoice(['and', 'andNot']) };
        sel = list.filter(st => st.h >= s1 && (crit.mode === 'and' ? st.age === s2 : st.age !== s2));
      } while (sel.length === 0);
      const txt = crit.mode === 'and'
        ? `mesurent au moins $${crit.s1}$ cm **et** ont $${crit.s2}$ ans`
        : `mesurent au moins $${crit.s1}$ cm **et** n'ont pas $${crit.s2}$ ans`;
      return base("Filtrer avec deux critères", {
        statement: `Voici des informations sur des élèves d'un club.${this._6D1studentTable(list)}**Combien d'élèves ${txt} ?**`,
        type: 'exact', answer: String(sel.length), placeholder: 'Ex : 3',
        hint1: "Applique d'abord le premier critère, puis garde seulement les élèves qui vérifient aussi le second.",
        hint2: `« Au moins $${crit.s1}$ cm » signifie $${crit.s1}$ cm ou plus.`,
        solution: `Élèves retenus : ${sel.map(s => s.name).join(', ')}.\nIl y en a $${sel.length}$.`,
        _v: { k: '6D1.filter2', list, crit }
      });
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6D1'];
const REG = G._6X_reg = G._6X_reg || {};
for (const id of IDS6) {
    delete REG[id];
    const orig = G['generate' + id];
    if (typeof orig !== 'function') continue;
    G['generate' + id] = function (tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const s = REG[id] && REG[id][t];
      if (!s || !s.fams.length) return orig.call(this, t, mastery);
      const r = Math.random() * (s.w + s.fams.length);
      if (r >= s.w) {
        const q = s.fams[Math.floor(r - s.w)].call(this, mastery);
        if (q) return q;
      }
      for (let i = 0; i < 40; i++) {
        const q = orig.call(this, t, mastery);
        if (!q || !q._v || !s.drop.has(q._v.k)) return q;
      }
      return s.fams[Math.floor(Math.random() * s.fams.length)].call(this, mastery);
    };
  }
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenerators._6X_add) return;
const G = window.MathsGenerators;
const sumOf = a => a.reduce((s, x) => s + x, 0);
const fracTex = (G0, k, n) => {
    const g = G0.gcd(k, n);
    return g > 1 ? `\\frac{${k}}{${n}} = \\frac{${k / g}}{${n / g}}` : `\\frac{${k}}{${n}}`;
  };
G._6X_origWeight('6D1', 1, 3);
G._6X_origWeight('6D1', 2, 3);
G._6X_origWeight('6D1', 3, 3);
G._6X_origWeight('6D1', 4, 4);
G._6X_add('6D1', 1, function () {
    const step = this.randChoice([1, 2, 5]);
    const { ctx, cats, vals: raw } = this._6D1pick(this.randInt(4, 5), 1, 9, true);
    const vals = raw.map(v => v * step);
    const mode = this.randChoice(['min', 'max']);
    const target = mode === 'min' ? Math.min(...vals) : Math.max(...vals);
    const i = vals.indexOf(target);
    const q = this._6A_q('6D1', 1, 'Représenter', {
      title: 'Lire un diagramme en barres : comparer les catégories',
      statement: `Le diagramme en barres ci-dessous représente ${ctx.theme}.\n${this._6Fbars(cats, vals, step, ctx.unit)}\n**Quelle catégorie a le ${mode === 'min' ? 'plus petit' : 'plus grand'} effectif ?**`,
      hint1: `Dans un diagramme en barres, la hauteur de chaque barre représente l'effectif de la catégorie.`,
      hint2: `Plus l'effectif est ${mode === 'min' ? 'petit' : 'grand'}, plus la barre est ${mode === 'min' ? 'basse' : 'haute'} : compare les sommets des barres avec les graduations.`,
      solution: `**Étape 1.** On lit la hauteur de chaque barre : ${cats.map((c, j) => `${c} : $${vals[j]}$`).join(' ; ')}.\n**Étape 2.** La barre la plus ${mode === 'min' ? 'basse' : 'haute'} est celle de « ${cats[i]} » (effectif $${target}$).\nLa catégorie qui a le ${mode === 'min' ? 'plus petit' : 'plus grand'} effectif est **${cats[i]}**.`,
      _v: { k: '6D1.barext', vals, cats, mode }
    });
    return this._6mcq(q, cats[i], cats.filter((_, j) => j !== i));
  });
G._6X_add('6D1', 2, function () {
    const k = this.randChoice([2, 4, 5, 10]);
    const { ctx, cats, vals: raw } = this._6D1pick(this.randInt(4, 5), 2, 16);
    const half = k % 2 === 0 && Math.random() < 0.5;
    const vals = raw.map(v => (half ? v * (k / 2) : v * k));
    const i = this.randInt(0, cats.length - 1);
    const h = this._6r(vals[i] / k);
    const table = this._6Ftable([ctx.col, ...cats], [['Effectif', ...vals.map(String)]]);
    return this._6A_q('6D1', 2, 'Représenter', {
      title: 'Construire un diagramme en barres : hauteur d\'une barre',
      statement: `Le tableau ci-dessous présente ${ctx.theme}.${table}On veut représenter ces données par un diagramme en barres. Sur l'axe vertical, **$1$ cm représente $${k}$ ${ctx.unit}**.\n**Quelle doit être la hauteur (en cm) de la barre « ${cats[i]} » ?**`,
      type: 'exact', answer: this._6ans(h), placeholder: 'Ex : 3,5',
      hint1: `Cherche combien de fois $${k}$ ${ctx.unit} « rentrent » dans l'effectif de la catégorie « ${cats[i]} ».`,
      hint2: `Dans un diagramme en barres, la hauteur de chaque barre est proportionnelle à l'effectif : ici, hauteur (en cm) = effectif ÷ $${k}$.`,
      solution: `**Étape 1.** Dans le tableau, l'effectif de « ${cats[i]} » est $${vals[i]}$.\n**Étape 2.** $1$ cm représente $${k}$ ${ctx.unit}, donc la hauteur est $${vals[i]} \\div ${k} = ${this._6tex(h)}$ cm.\nLa barre « ${cats[i]} » doit mesurer **$${this._6tex(h)}$ cm** de haut.`,
      _v: { k: '6D1.hauteur', vals, i, kk: k }
    });
  });
const DIAG = {
    barres: 'Un diagramme en barres',
    circ: 'Un diagramme circulaire',
    courbe: 'Une courbe (points reliés) en fonction du temps',
    double: 'Un tableau à double entrée'
  };
const DIAG_CTX = [
    ['barres', 'On a demandé à chaque élève de la classe son sport préféré. On veut **comparer facilement le nombre d\'élèves** qui ont choisi chaque sport.'],
    ['barres', 'On a compté les livres empruntés au CDI chaque jour de la semaine. On veut **comparer d\'un coup d\'œil les nombres de livres** empruntés selon le jour.'],
    ['barres', 'Un club a relevé le nombre d\'inscrits dans chacune de ses cinq activités. On veut **voir quelle activité a le plus d\'inscrits** et comparer les effectifs.'],
    ['circ', 'Une famille a noté la répartition de son budget mensuel (logement, nourriture, loisirs, transport). On veut **montrer quelle part du budget total** représente chaque poste.'],
    ['circ', 'Lina a noté comment elle répartit ses 24 heures (sommeil, collège, repas, loisirs). On veut **visualiser la part de la journée** occupée par chaque activité.'],
    ['circ', 'Lors d\'une élection de délégués, on veut **représenter la part des voix** obtenue par chaque candidat par rapport au total des votants.'],
    ['courbe', 'On a relevé la température extérieure toutes les heures pendant une journée. On veut **montrer comment la température évolue** au cours de la journée.'],
    ['courbe', 'On a mesuré la taille d\'une plante chaque semaine pendant deux mois. On veut **observer l\'évolution de sa taille** au fil du temps.'],
    ['courbe', 'On a noté la population d\'une ville tous les dix ans depuis 1950. On veut **montrer l\'évolution de la population** au cours du temps.'],
    ['double', 'On a interrogé des élèves sur leur moyen de transport et on veut **croiser deux informations** : le moyen de transport et la classe (6e ou 5e) de chaque élève.'],
    ['double', 'Au restaurant scolaire, on veut **présenter en même temps** le nombre de repas servis selon le jour de la semaine **et** selon le menu choisi (avec ou sans viande).'],
    ['barres', 'On a relevé le nombre de médailles obtenues par cinq pays lors d\'une compétition. On veut **comparer les nombres de médailles** des différents pays.'],
    ['barres', 'Chaque élève de 6e a indiqué son fruit préféré. On veut **comparer les effectifs** obtenus par chaque fruit.'],
    ['barres', 'Un cinéma a compté le nombre de spectateurs pour chacun de ses six films à l\'affiche. On veut **repérer facilement le film le plus vu** et comparer les fréquentations.'],
    ['circ', 'Un collège compte des élèves de 6e, 5e, 4e et 3e. On veut **montrer la part de chaque niveau** dans l\'effectif total du collège.'],
    ['circ', 'Une salade de fruits contient des pommes, des fraises, des bananes et des kiwis. On veut **représenter la part de chaque fruit** dans la masse totale de la salade.'],
    ['circ', 'Un sondage demande aux habitants d\'une ville leur mode de chauffage. On veut **visualiser la répartition de l\'ensemble des réponses** entre les différents modes.'],
    ['courbe', 'Une infirmière a relevé la température d\'un malade toutes les quatre heures pendant trois jours. On veut **suivre l\'évolution de sa température**.'],
    ['courbe', 'On a noté chaque mois la hauteur d\'eau dans un lac pendant une année. On veut **voir comment cette hauteur varie** au fil des mois.'],
    ['courbe', 'Un cycliste a relevé sa vitesse toutes les cinq minutes pendant sa sortie. On veut **montrer comment sa vitesse évolue** pendant le trajet.'],
    ['double', 'On a demandé à des élèves s\'ils pratiquent un instrument de musique, en notant aussi s\'il s\'agit de filles ou de garçons. On veut **présenter les effectifs selon ces deux critères** à la fois.'],
    ['double', 'Une boutique vend des tee-shirts de trois tailles et de quatre couleurs. On veut **présenter le nombre de tee-shirts vendus pour chaque taille et chaque couleur**.']
  ];
G._6X_add('6D1', 2, function () {
    const [type, txt] = this.randChoice(DIAG_CTX);
    const q = this._6A_q('6D1', 2, 'Représenter', {
      title: 'Choisir une représentation adaptée',
      statement: `${txt}\n**${this.randChoice(['Quelle représentation est la plus adaptée ?', 'Quel type de représentation faut-il choisir ?', 'Quelle représentation convient le mieux ?'])}**`,
      hint1: 'Repère le mot-clé de la consigne : comparer des catégories ? montrer des parts d\'un tout ? suivre une évolution dans le temps ? croiser deux critères ?',
      hint2: 'Diagramme en barres : comparer des effectifs. Diagramme circulaire : parts d\'un tout. Courbe : évolution au cours du temps. Tableau à double entrée : deux critères à la fois.',
      solution: {
        barres: 'On veut **comparer des effectifs** de différentes catégories : la hauteur des barres permet de les comparer d\'un coup d\'œil. On choisit **un diagramme en barres**.',
        circ: 'On veut montrer **la part de chaque catégorie dans un tout** : chaque secteur du disque représente une part du total. On choisit **un diagramme circulaire**.',
        courbe: 'On veut suivre **une évolution au cours du temps** : on place les mesures en fonction du temps et on relie les points. On choisit **une courbe**.',
        double: 'Chaque donnée dépend de **deux critères** à la fois : un tableau avec un critère en ligne et l\'autre en colonne convient. On choisit **un tableau à double entrée**.'
      }[type],
      _v: { k: '6D1.choixdiag', type }
    });
    return this._6mcq(q, DIAG[type], Object.keys(DIAG).filter(t => t !== type).map(t => DIAG[t]));
  });
G._6X_add('6D1', 3, function () {
    const step = this.randChoice([2, 5, 10]);
    const { ctx, cats, vals: raw } = this._6D1pick(this.randInt(4, 5), 2, 8);
    const vals = raw.map(v => v * step);
    const i = this.randInt(0, cats.length - 1);
    const drawn = vals.slice();
    drawn[i] = vals[i] + this.randChoice([-1, 1]) * step;
    const table = this._6Ftable([ctx.col, ...cats], [['Effectif', ...vals.map(String)]]);
    const q = this._6A_q('6D1', 3, 'Représenter', {
      title: 'Vérifier un diagramme en barres',
      statement: `Le tableau ci-dessous présente ${ctx.theme}.${table}Un élève a construit le diagramme en barres suivant, mais **une barre est fausse**.\n${this._6Fbars(cats, drawn, step, ctx.unit)}\n**Quelle barre est fausse ?**`,
      hint1: 'Lis la hauteur de chaque barre et compare-la, une par une, avec l\'effectif du tableau.',
      hint2: `Attention à la graduation de l'axe vertical : elle va de $${step}$ en $${step}$.`,
      solution: `**Étape 1.** On lit les hauteurs : ${cats.map((c, j) => `${c} : $${drawn[j]}$`).join(' ; ')}.\n**Étape 2.** On compare avec le tableau : la barre « ${cats[i]} » monte à $${drawn[i]}$ alors que l'effectif est $${vals[i]}$.\nLa barre fausse est **${cats[i]}**.`,
      _v: { k: '6D1.erreur', vals, drawn, cats }
    });
    return this._6mcq(q, cats[i], cats.filter((_, j) => j !== i));
  });
G._6X_add('6D1', 4, function () {
    const C = this.randChoice([
      { cols: ['Anglais', 'Allemand', 'Espagnol'], what: 'la langue vivante choisie' },
      { cols: ['Chorale', 'Échecs', 'Robotique'], what: 'le club choisi' },
      { cols: ['Bus', 'Vélo', 'À pied'], what: 'le moyen de transport' },
      { cols: ['Demi-pension', 'Externat', 'Internat'], what: 'le régime' }
    ]);
    const rows = this.randChoice([['6e', '5e'], ['Filles', 'Garçons']]);
    const grid = rows.map(() => C.cols.map(() => this.randInt(4, 25)));
    const rT = grid.map(r => sumOf(r));
    const cT = C.cols.map((_, j) => grid[0][j] + grid[1][j]);
    const all = rT[0] + rT[1];
    const hr = this.randInt(0, 1), hc = this.randInt(0, C.cols.length - 1);
    const cells = rows.map((rn, i) => [rn, ...grid[i].map((v, j) => (i === hr && j === hc ? '?' : String(v))), String(rT[i])]);
    cells.push(['Total', ...cT.map((v, j) => (j === hc ? '…' : String(v))), String(all)]);
    const known = grid[hr].filter((_, j) => j !== hc);
    const cell = grid[hr][hc];
    return this._6A_q('6D1', 4, 'Raisonner', {
      title: 'Tableau à double entrée : deux cases effacées',
      statement: `Le tableau ci-dessous répartit les élèves d'un collège selon ${C.what}. Deux cases ont été effacées (« ? » et « … »).${this._6Ftable(['', ...C.cols, 'Total'], cells)}**Quel nombre doit-on écrire dans la case « … » (total de la colonne « ${C.cols[hc]} ») ?**`,
      type: 'exact', answer: String(cT[hc]), placeholder: 'Ex : 30',
      hint1: 'La colonne demandée contient deux nombres inconnus : commence par trouver le « ? » grâce à sa ligne, où il ne manque qu\'un nombre.',
      hint2: 'Dans un tableau à double entrée, chaque total de ligne est la somme des cases de la ligne, et chaque total de colonne est la somme des cases de la colonne.',
      solution: `**Étape 1 (ligne « ${rows[hr]} »).** $${known.join(' + ')} = ${sumOf(known)}$, donc « ? » $= ${rT[hr]} - ${sumOf(known)} = ${cell}$.\n**Étape 2 (colonne « ${C.cols[hc]} »).** $${grid[0][hc]} + ${grid[1][hc]} = ${cT[hc]}$.\nVérification : la somme des totaux de colonnes donne bien $${all}$.\nLa case « … » contient **$${cT[hc]}$**.`,
      _v: { k: '6D1.double2', grid: grid.map((r, i) => r.map((v, j) => (i === hr && j === hc ? null : v))), rT, hr, hc }
    });
  });
G._6X_add('6D1', 4, function () {
    const step = this.randChoice([2, 5, 10]);
    let pick, vals, tot, i;
    do {
      pick = this._6D1pick(this.randInt(3, 4), 1, 8);
      vals = pick.vals.map(v => v * step);
      tot = sumOf(vals);
      i = this.randInt(0, vals.length - 1);
    } while (this.gcd(vals[i], tot) === 1 || vals[i] === tot);
    const { ctx, cats } = pick;
    return this._6A_q('6D1', 4, 'Raisonner', {
      title: 'Proportion lue sur un diagramme en barres',
      statement: `Le diagramme en barres ci-dessous représente ${ctx.theme}.\n${this._6Fbars(cats, vals, step, ctx.unit)}\n**Quelle fraction de l'effectif total représente la catégorie « ${cats[i]} » ?** (fraction simplifiée au maximum, écrite a/b)`,
      type: 'exact', answer: this._6fracAns(vals[i], tot), placeholder: 'Ex : 2/5',
      hint1: 'Il faut deux nombres : l\'effectif de la catégorie (une barre) et l\'effectif total (toutes les barres).',
      hint2: 'Proportion d\'une catégorie = effectif de la catégorie ÷ effectif total ; on simplifie ensuite la fraction en divisant le numérateur et le dénominateur par un même nombre.',
      solution: `**Étape 1.** On lit les effectifs : $${vals.join(' + ')} = ${tot}$ (effectif total).\n**Étape 2.** La catégorie « ${cats[i]} » a un effectif de $${vals[i]}$, d'où la proportion $${fracTex(this, vals[i], tot)}$.\nLa catégorie « ${cats[i]} » représente **$${this.formatFraction(vals[i], tot)}$** de l'effectif total.`,
      _v: { k: '6D1.barfrac', vals, i }
    });
  });
const PIE_COL = ['rgba(37,99,235,0.75)', 'rgba(245,158,11,0.8)', 'rgba(16,185,129,0.75)', 'rgba(168,85,247,0.7)'];
const pieSvg = (G0, cats, parts, denom) => {
    const cx = 170, cy = 110, r = 78;
    const pt = a => [cx + r * Math.sin(a), cy - r * Math.cos(a)].map(x => Math.round(x * 100) / 100);
    let a = 0, inner = '';
    parts.forEach((p, i) => {
      const a2 = a + (2 * Math.PI * p) / denom;
      const [x1, y1] = pt(a), [x2, y2] = pt(a2);
      inner += `<path d="M${cx} ${cy} L${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2} Z" fill="${PIE_COL[i % PIE_COL.length]}" stroke="var(--text-main, #334155)" stroke-width="1.5"/>`;
      const m = (a + a2) / 2;
      inner += G0._6svgText(Math.round(cx + (r + 10) * Math.sin(m)), Math.round(cy - (r + 10) * Math.cos(m) + 4), cats[i], { size: 12, weight: '700', anchor: Math.sin(m) >= 0 ? 'start' : 'end' });
      a = a2;
    });
    return G0._6svg(340, 220, inner, 340);
  };
const CIRC_CTX = [
    { txt: T => `Sur une plage, des bénévoles ont ramassé $${T}$ déchets`, unit: 'déchets', what: 'selon leur type', cats: ['Plastique', 'Verre', 'Métal', 'Papier', 'Mégots'] },
    { txt: T => `Dans un parc, $${T}$ oiseaux ont été observés`, unit: 'oiseaux', what: 'selon leur espèce', cats: ['Moineau', 'Mésange', 'Merle', 'Pigeon', 'Rouge-gorge'] },
    { txt: T => `Dans un jardin, $${T}$ insectes pollinisateurs ont été comptés`, unit: 'insectes', what: 'selon leur espèce', cats: ['Abeille', 'Bourdon', 'Papillon', 'Syrphe'] },
    { txt: T => `Sur une parcelle de forêt, $${T}$ arbres ont été recensés`, unit: 'arbres', what: 'selon leur essence', cats: ['Chêne', 'Hêtre', 'Pin', 'Bouleau', 'Sapin'] },
    { txt: T => `Pendant $${T}$ jours, un élève a noté le temps qu'il faisait à midi`, unit: 'jours', what: 'selon le temps observé', cats: ['Soleil', 'Nuages', 'Pluie', 'Vent'] },
    { txt: T => `$${T}$ élèves ont été interrogés sur leur moyen de transport`, unit: 'élèves', what: 'selon le moyen utilisé', cats: ['À pied', 'Vélo', 'Bus', 'Voiture'] }
  ];
G._6X_add('6D1', 1, function () {
    const ctx = this.randChoice(CIRC_CTX);
    const parts = this.shuffle(this.randChoice([[4, 2, 1, 1], [4, 2, 2]]).slice());
    const cats = this.shuffle(ctx.cats.slice()).slice(0, parts.length);
    const T = this.randChoice([16, 24, 32, 40, 48, 64, 80, 120, 160]);
    let mode = this.randChoice(['max', 'moitie', 'quart', 'effectif']);
    if (mode === 'quart' && parts.filter(p => p === 2).length !== 1) mode = 'moitie';
    const intro = `${ctx.txt(T)}. Le diagramme circulaire ci-dessous montre la répartition de ces ${ctx.unit} ${ctx.what}.\n${pieSvg(this, cats, parts, 8)}\n`;
    if (mode === 'effectif') {
      const idxs = parts.map((p, j) => (p >= 2 ? j : -1)).filter(j => j >= 0);
      const i = this.randChoice(idxs);
      const half = parts[i] === 4;
      const div = half ? 2 : 4;
      const ans = T / div;
      return this._6A_q('6D1', 1, 'Représenter', {
        title: 'Lire un diagramme circulaire',
        statement: `${intro}**Combien y a-t-il ${this._6D1de(ctx.unit)} dans la catégorie « ${cats[i]} » ?**`,
        type: 'exact', answer: String(ans), placeholder: 'Ex : 12',
        hint1: `Le disque entier représente les $${T}$ ${ctx.unit}. Quelle fraction du disque la part « ${cats[i]} » occupe-t-elle ?`,
        hint2: 'Un demi-disque représente la moitié du total ; un quart de disque en représente le quart.',
        solution: `La part « ${cats[i]} » est ${half ? 'un demi-disque' : 'un quart de disque'} : elle représente ${half ? 'la moitié' : 'le quart'} du total.\n$$${T} \\div ${div} = ${ans}$$\nIl y a **$${ans}$** ${ctx.unit} dans la catégorie « ${cats[i]} ».`,
        _v: { k: '6D1.circ', cats, parts, mode, i, T, denom: 8 }
      });
    }
    const want = mode === 'quart' ? 2 : 4;
    const i = parts.indexOf(want);
    const question = mode === 'max' ? 'Quelle catégorie occupe la plus grande part du disque ?' : mode === 'moitie' ? 'Quelle catégorie représente la moitié du total ?' : 'Quelle catégorie représente le quart du total ?';
    const q = this._6A_q('6D1', 1, 'Représenter', {
      title: 'Lire un diagramme circulaire',
      statement: `${intro}**${question}**`,
      hint1: 'Le disque entier représente le total : chaque part est proportionnelle à son effectif.',
      hint2: mode === 'quart' ? 'Un quart de disque est limité par deux rayons perpendiculaires.' : mode === 'moitie' ? 'Un demi-disque est limité par un diamètre.' : 'Compare la place occupée par chaque part sur le disque.',
      solution: `La part « ${cats[i]} » est ${want === 4 ? 'un demi-disque' : 'un quart de disque'} : elle représente ${want === 4 ? 'la moitié' : 'le quart'} du total.\nLa réponse est **${cats[i]}**.`,
      _v: { k: '6D1.circ', cats, parts, mode, i, T, denom: 8 }
    });
    return this._6mcq(q, cats[i], cats.filter((_, j) => j !== i));
  });
const crbSvg = (G0, labels, vals, step, axe) => {
    const x0 = 40, y0 = 185, top = 22;
    const m = Math.max(...vals) / step + 1;
    const dy = (y0 - top) / m;
    const X = i => 65 + i * 50;
    const Y = v => Math.round((y0 - (v / step) * dy) * 10) / 10;
    let inner = '';
    for (let k = 0; k <= m; k++) {
      const y = Math.round((y0 - k * dy) * 10) / 10;
      if (k) inner += `<line x1="${x0}" y1="${y}" x2="350" y2="${y}" stroke="rgba(100,116,139,0.35)" stroke-width="1"/>`;
      inner += G0._6svgText(x0 - 6, y + 4, String(k * step), { size: 11, anchor: 'end', weight: '500' });
    }
    labels.forEach((l, i) => { inner += G0._6svgText(X(i), 203, l, { size: 11, weight: '700' }); });
    inner += `<line x1="${x0}" y1="${y0}" x2="350" y2="${y0}" stroke="var(--text-main, #334155)" stroke-width="2"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="10" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
    inner += `<polyline points="${vals.map((v, i) => `${X(i)},${Y(v)}`).join(' ')}" fill="none" stroke="#dc2626" stroke-width="2"/>`;
    vals.forEach((v, i) => { inner += `<circle cx="${X(i)}" cy="${Y(v)}" r="3.5" fill="#dc2626"/>`; });
    inner += G0._6svgText(46, 14, axe, { size: 11, weight: '700', anchor: 'start' });
    return G0._6svg(360, 212, inner, 360);
  };
const MOIS_A = [['janv.', 'mars', 'mai', 'juil.', 'sept.', 'nov.'], ['janvier', 'mars', 'mai', 'juillet', 'septembre', 'novembre']];
const MOIS_N = [['nov.', 'déc.', 'janv.', 'févr.', 'mars', 'avr.'], ['novembre', 'décembre', 'janvier', 'février', 'mars', 'avril']];
const MOIS_E = [['avr.', 'mai', 'juin', 'juil.', 'août', 'sept.'], ['avril', 'mai', 'juin', 'juillet', 'août', 'septembre']];
const ANNEES = [['2019', '2020', '2021', '2022', '2023', '2024'], ['2019', '2020', '2021', '2022', '2023', '2024']];
const HEURES = [['8 h', '10 h', '12 h', '14 h', '16 h', '18 h'], ['8 h', '10 h', '12 h', '14 h', '16 h', '18 h']];
const CRB_CTX = [
    { txt: "la température relevée à midi, le 15 de six mois d'une même année", sujet: 'la température', pron: 'elle', axe: 'Température (°C)', u: '°C', steps: [2, 4, 5], t: MOIS_A, prep: 'en', prof: [2, 3, 5, 7, 6, 3] },
    { txt: "la température de l'air relevée au cours d'une journée", sujet: 'la température', pron: 'elle', axe: 'Température (°C)', u: '°C', steps: [2, 4, 5], t: HEURES, prep: 'à', prof: [2, 4, 6, 7, 5, 3] },
    { txt: 'la hauteur de neige mesurée à une station de montagne, le 1er de chaque mois', sujet: 'la hauteur de neige', pron: 'elle', axe: 'Hauteur de neige (cm)', u: 'cm', steps: [10, 20], t: MOIS_N, prep: 'en', prof: [1, 3, 5, 7, 5, 2] },
    { txt: 'le nombre de papillons comptés chaque mois dans un jardin', sujet: 'le nombre de papillons', pron: 'il', axe: 'Papillons', steps: [5, 10], t: MOIS_E, prep: 'en', prof: [1, 3, 5, 7, 5, 2] },
    { txt: 'la masse de déchets ramassés chaque mois sur une plage', sujet: 'la masse de déchets', pron: 'elle', axe: 'Masse (kg)', u: 'kg', steps: [5, 10, 20], t: MOIS_E, prep: 'en' },
    { txt: "le nombre d'hirondelles comptées chaque année dans un village", sujet: "le nombre d'hirondelles", pron: 'il', axe: 'Hirondelles', steps: [2, 5, 10], t: ANNEES, prep: 'en' }
  ];
G._6X_add('6D1', 2, function () {
    const ctx = this.randChoice(CRB_CTX);
    const step = this.randChoice(ctx.steps);
    const [labels, long] = ctx.t;
    let raw;
    do {
      raw = ctx.prof ? ctx.prof.map(k => Math.min(7, Math.max(1, k + this.randInt(-1, 1)))) : labels.map(() => this.randInt(1, 7));
    } while (new Set(raw).size < 3 || raw.filter(x => x === Math.max(...raw)).length !== 1);
    const vals = raw.map(k => k * step);
    const mode = this.randChoice(['lire', 'ecart', 'max']);
    const svg = crbSvg(this, labels, vals, step, ctx.axe);
    const intro = `La courbe ci-dessous donne ${ctx.txt}.\n${svg}\n`;
    const un = ctx.u ? ` ${ctx.u}` : '';
    if (mode === 'max') {
      const i = vals.indexOf(Math.max(...vals));
      const q = this._6A_q('6D1', 2, 'Représenter', {
        title: 'Lire une courbe',
        statement: `${intro}**À quel moment la valeur relevée est-elle la plus grande ?**`,
        hint1: 'Cherche le point le plus haut de la courbe.',
        hint2: 'Descends ensuite de ce point jusqu\'à l\'axe horizontal pour lire le moment.',
        solution: `Le point le plus haut de la courbe correspond à **${long[i]}**, à la hauteur $${vals[i]}$${un}.`,
        _v: { k: '6D1.courbe', vals, long, mode, a: i, b: i }
      });
      return this._6mcq(q, long[i], this.shuffle(long.filter((_, j) => j !== i)));
    }
    if (mode === 'lire') {
      const a = this.randInt(0, labels.length - 1);
      return this._6A_q('6D1', 2, 'Représenter', {
        title: 'Lire une courbe',
        statement: `${intro}**Quelle est la valeur relevée ${ctx.prep} ${long[a]} ?** (donne seulement le nombre)`,
        type: 'exact', answer: String(vals[a]), placeholder: 'Ex : 12',
        hint1: `Repère ${ctx.prep === 'à' ? long[a] : `« ${long[a]} »`} sur l'axe horizontal, monte jusqu'au point, puis lis sa hauteur sur l'axe vertical.`,
        hint2: `L'axe vertical est gradué de $${step}$ en $${step}$.`,
        _hintLeakOk: vals[a] === step,
        solution: `**Étape 1.** L'axe vertical est gradué de $${step}$ en $${step}$.\n**Étape 2.** Pour ${long[a]}, le point est à la hauteur $${vals[a]}$.\nLa valeur relevée ${ctx.prep} ${long[a]} est **$${vals[a]}$${un}**.`,
        _v: { k: '6D1.courbe', vals, long, mode, a, b: a }
      });
    }
    let a, b;
    do { a = this.randInt(0, labels.length - 2); b = this.randInt(a + 1, labels.length - 1); } while (vals[a] === vals[b]);
    const up = vals[b] > vals[a];
    const ans = Math.abs(vals[b] - vals[a]);
    return this._6A_q('6D1', 2, 'Représenter', {
      title: 'Lire une courbe',
      statement: `${intro}**De combien ${ctx.sujet} a-t-${ctx.pron} ${up ? 'augmenté' : 'diminué'} entre ${long[a]} et ${long[b]} ?** (donne seulement le nombre)`,
      type: 'exact', answer: String(ans), placeholder: 'Ex : 8',
      hint1: 'Lis la valeur de chaque point sur l\'axe vertical, puis calcule la différence.',
      hint2: `L'axe vertical est gradué de $${step}$ en $${step}$ : compte les graduations qui séparent les deux points.`,
      _hintLeakOk: ans === step,
      solution: `**Étape 1.** ${ctx.prep === 'à' ? 'À' : 'En'} ${long[a]}, la valeur est $${vals[a]}$ ; ${ctx.prep} ${long[b]}, elle est $${vals[b]}$.\n**Étape 2.** $${Math.max(vals[a], vals[b])} - ${Math.min(vals[a], vals[b])} = ${ans}$.\n${ctx.sujet[0].toUpperCase() + ctx.sujet.slice(1)} a ${up ? 'augmenté' : 'diminué'} de **$${ans}$${un}**.`,
      _v: { k: '6D1.courbe', vals, long, mode, a, b }
    });
  });
const ENQ_BANK = [
    { id: 'pop1', type: 'pop', txt: "Un groupe d'élèves veut savoir quel sport préfèrent les élèves de 6e de son collège.", q: 'Qui faut-il interroger ?', bon: 'Des élèves de chacune des classes de 6e', mauv: ['Seulement les élèves du club de football', 'Seulement ses amis', 'Seulement les élèves de 3e'] },
    { id: 'pop2', type: 'pop', txt: 'Un groupe d\'élèves veut connaître le temps de trajet des élèves pour venir au collège.', q: 'Qui faut-il interroger ?', bon: 'Des élèves venant de différents quartiers, par différents moyens de transport', mauv: ['Seulement les élèves qui viennent à pied', 'Seulement les élèves qui prennent le bus', "Seulement les élèves d'une même rue"] },
    { id: 'pop3', type: 'pop', txt: "Une mairie veut savoir si les habitants d'un quartier souhaitent plus de pistes cyclables.", q: 'Qui faut-il interroger ?', bon: 'Des habitants de tout le quartier, à différents moments de la journée', mauv: ["Seulement des cyclistes, à la sortie d'un magasin de vélos", 'Seulement des automobilistes, sur un parking', 'Seulement les employés de la mairie'] },
    { id: 'pop4', type: 'pop', txt: 'Des élèves veulent savoir si les repas de la cantine plaisent aux élèves du collège.', q: 'Qui faut-il interroger ?', bon: 'Des élèves de tous les niveaux qui mangent à la cantine', mauv: ['Seulement les élèves qui rentrent déjeuner chez eux', 'Seulement les cuisiniers de la cantine', 'Seulement leurs camarades de classe'] },
    { id: 'que1', type: 'que', txt: 'Une classe veut connaître le temps que chaque élève passe devant un écran.', q: 'Quelle question faut-il poser ?', bon: 'Combien de minutes as-tu passées devant un écran hier ?', mauv: ['Passes-tu trop de temps devant les écrans ?', 'Aimes-tu les écrans ?', 'Les écrans sont-ils dangereux ?'] },
    { id: 'que2', type: 'que', txt: 'Une classe veut connaître le nombre de livres lus par chaque élève le mois dernier.', q: 'Quelle question faut-il poser ?', bon: 'Combien de livres as-tu lus le mois dernier ?', mauv: ['Lis-tu beaucoup ?', 'La lecture est-elle importante ?', 'Quel est le meilleur livre du monde ?'] },
    { id: 'que3', type: 'que', txt: 'Une classe veut savoir dans combien de familles on trie le verre à la maison.', q: 'Quelle question faut-il poser ?', bon: 'Chez toi, trie-t-on le verre : oui ou non ?', mauv: ["Que penses-tu de l'environnement ?", 'Les déchets sont-ils un problème ?', 'Le tri est-il une bonne idée ?'] },
    { id: 'que4', type: 'que', txt: 'Un club veut connaître le nombre de trajets faits à vélo par chaque élève la semaine dernière.', q: 'Quelle question faut-il poser ?', bon: 'Combien de trajets as-tu faits à vélo la semaine dernière ?', mauv: ['Aimes-tu le vélo ?', 'Fais-tu souvent du vélo ?', 'Le vélo est-il mieux que la voiture ?'] },
    { id: 'mes1', type: 'mes', txt: "Des élèves veulent comparer, jour après jour, la température de l'air dans la cour.", q: 'Comment doivent-ils faire les mesures ?', bon: 'Chaque jour à la même heure, au même endroit, avec le même thermomètre', mauv: ['À une heure différente chaque jour, pour varier', 'À un endroit différent chaque jour, pour varier', 'En notant les températures de mémoire à la fin de la semaine'] },
    { id: 'mes2', type: 'mes', txt: "Des élèves veulent comparer, d'un jour à l'autre, le nombre d'oiseaux présents dans un jardin.", q: 'Comment doivent-ils faire les comptages ?', bon: 'Chaque jour à la même heure, pendant la même durée, depuis le même endroit', mauv: ['Dix minutes un jour et une heure le lendemain', 'Le matin à un endroit, le soir à un autre', "En ne comptant que les oiseaux qu'ils trouvent jolis"] },
    { id: 'mes3', type: 'mes', txt: 'Une classe veut relever la pluie tombée chaque jour pendant un mois.', q: 'Comment doit-elle faire les mesures ?', bon: "Avec le même pluviomètre, chaque matin à la même heure, en notant aussitôt la hauteur d'eau", mauv: ['Seulement les jours où il pleut fort', 'En estimant à l\'œil la pluie tombée', 'Avec un récipient différent chaque jour'] },
    { id: 'mes4', type: 'mes', txt: 'Des élèves veulent suivre, semaine après semaine, la masse de déchets de la cantine.', q: 'Comment doivent-ils faire les mesures ?', bon: 'Le même jour de chaque semaine, avec la même balance', mauv: ['Seulement quand les poubelles débordent', 'En estimant la masse à l\'œil', 'En changeant de balance chaque semaine'] }
  ];
const ENQ_TXT = {
    pop: {
      title: 'Planifier une enquête : qui interroger ?',
      hint1: 'Les personnes interrogées doivent représenter tout le groupe étudié.',
      hint2: 'Élimine les choix qui ne retiennent qu\'une partie du groupe ou qui favorisent une réponse.',
      sol: 'Pour obtenir des réponses qui valent pour tout un groupe, on interroge des personnes de tout ce groupe, sans favoriser une réponse.'
    },
    que: {
      title: 'Planifier une enquête : choisir la question',
      hint1: 'Une bonne question donne des réponses précises, faciles à regrouper et à compter.',
      hint2: 'Élimine les questions dont la réponse dépend de l\'avis de chacun (« souvent », « beaucoup », « trop »).',
      sol: 'Seule une question précise donne des réponses que l\'on peut regrouper et compter.'
    },
    mes: {
      title: 'Planifier une série de mesures',
      hint1: 'Pour comparer des mesures, il faut les faire dans les mêmes conditions.',
      hint2: 'Élimine ce qui change d\'une mesure à l\'autre : l\'heure, l\'endroit, l\'instrument ou la durée.',
      sol: 'Pour pouvoir comparer les résultats, on garde les mêmes conditions à chaque mesure et on note chaque résultat aussitôt.'
    }
  };
G._6X_add('6D1', 2, function () {
    const s = this.randChoice(ENQ_BANK);
    const t = ENQ_TXT[s.type];
    const q = this._6A_q('6D1', 2, 'Raisonner', {
      title: t.title,
      statement: `${s.txt}\n**${s.q}**`,
      hint1: t.hint1,
      hint2: t.hint2,
      solution: `${t.sol}\nLa bonne réponse est : **${s.bon}**`,
      _v: { k: '6D1.enquete', id: s.id }
    });
    return this._6mcq(q, s.bon, s.mauv);
  });
const REL_JOURS = ['Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.', 'Sam.', 'Dim.'];
const REL_CTX = [
    { id: 'pluie', txt: 'Une classe a relevé chaque matin, avec le même pluviomètre, la hauteur d\'eau tombée en $24$ heures.', col: 'Pluie (mm)', u: 'mm', n: 7, min: 1, max: 14 },
    { id: 'temp', txt: 'Des élèves ont relevé chaque jour à $8$ h, avec le même thermomètre, la température de l\'air dans la cour.', col: 'Température (°C)', n: 5, min: 3, max: 18 },
    { id: 'oiseaux', txt: 'Chaque matin, des élèves ont compté pendant $10$ minutes les oiseaux posés dans le jardin du collège.', col: 'Oiseaux', u: 'oiseaux', n: 5, min: 2, max: 16 }
  ];
G._6X_add('6D1', 3, function () {
    const ctx = this.randChoice(REL_CTX);
    const jours = REL_JOURS.slice(0, ctx.n);
    let vals;
    do {
      vals = jours.map(() => (ctx.id === 'pluie' && Math.random() < 0.35 ? 0 : this.randInt(ctx.min, ctx.max)));
    } while (new Set(vals).size < 3 || vals.every(v => v === 0) || (ctx.id === 'pluie' && !vals.includes(0)));
    const modes = ctx.id === 'pluie' ? ['jours', 'seuil', 'total', 'somme'] : ctx.id === 'temp' ? ['seuil'] : ['seuil', 'total'];
    const mode = this.randChoice(modes);
    const sorted = [...new Set(vals)].sort((a, b) => a - b);
    const cand = sorted.slice(0, mode === 'somme' ? -2 : -1);
    const s = this.randChoice(cand.filter(v => v > 0).length ? cand.filter(v => v > 0) : cand);
    const table = this._6Ftable(['Jour', ...jours], [[ctx.col, ...vals.map(String)]]);
    const intro = `${ctx.txt}${table}`;
    const sel = jours.map((j, i) => i).filter(i => vals[i] > s);
    const fmt = idx => idx.map(i => `${jours[i]} ($${vals[i]}$)`).join(', ');
    const nbJours = k => `**$${k}$** jour${k > 1 ? 's' : ''}`;
    const retenus = sel.length > 1 ? 'Jours retenus' : 'Jour retenu';
    const total = vals.reduce((a, b) => a + b, 0);
    const sumOfSel = sel.reduce((a, i) => a + vals[i], 0);
    const common = { title: 'Exploiter une série de mesures', _v: { k: '6D1.releve', vals, mode, s } };
    if (mode === 'jours') {
      const pluie = jours.map((j, i) => i).filter(i => vals[i] > 0);
      return this._6A_q('6D1', 3, 'Représenter', Object.assign(common, {
        statement: `${intro}**Pendant combien de jours a-t-il plu ?**`,
        type: 'exact', answer: String(pluie.length), placeholder: 'Ex : 4',
        hint1: `Dans la ligne « ${ctx.col} », compte les jours dont la valeur n'est pas $0$.`,
        hint2: '$0$ mm signifie qu\'il n\'a pas plu ce jour-là.',
        solution: `Il a plu : ${fmt(pluie)}.\nCela fait ${nbJours(pluie.length)}.`
      }));
    }
    if (mode === 'total') {
      const quest = ctx.id === 'pluie' ? 'Quelle hauteur d\'eau, en mm, est tombée en tout ?' : 'Combien d\'oiseaux ont été comptés en tout ?';
      return this._6A_q('6D1', 3, 'Représenter', Object.assign(common, {
        statement: `${intro}**${quest}**`,
        type: 'exact', answer: String(total), placeholder: 'Ex : 25',
        hint1: `Additionne toutes les valeurs de la ligne « ${ctx.col} ».`,
        hint2: 'Regroupe les nombres dont la somme est ronde pour calculer plus vite.',
        solution: `$$${vals.join(' + ')} = ${total}$$\nLe total est **$${total}$ ${ctx.u}**.`
      }));
    }
    if (mode === 'somme') {
      return this._6A_q('6D1', 3, 'Représenter', Object.assign(common, {
        statement: `${intro}**Quelle hauteur d'eau, en mm, est tombée au total pendant les jours où il est tombé strictement plus de $${s}$ mm ?**`,
        type: 'exact', answer: String(sumOfSel), placeholder: 'Ex : 18',
        hint1: `Garde seulement les jours où la valeur est strictement supérieure à $${s}$, puis additionne leurs valeurs.`,
        hint2: `« Strictement plus de $${s}$ » : $${s}$ ne convient pas.`,
        solution: `${retenus} : ${fmt(sel)}.\n$$${sel.map(i => vals[i]).join(' + ')} = ${sumOfSel}$$\nIl est tombé **$${sumOfSel}$** mm ces jours-là.`
      }));
    }
    const quest = ctx.id === 'pluie' ? `Combien de jours est-il tombé strictement plus de $${s}$ mm d'eau ?`
      : ctx.id === 'temp' ? `Combien de jours a-t-on relevé une température strictement supérieure à $${s}$ °C ?`
        : `Combien de jours a-t-on compté strictement plus de $${s}$ oiseaux ?`;
    return this._6A_q('6D1', 3, 'Représenter', Object.assign(common, {
      statement: `${intro}**${quest}**`,
      type: 'exact', answer: String(sel.length), placeholder: 'Ex : 3',
      hint1: `Parcours la ligne « ${ctx.col} » et repère les cases strictement supérieures à $${s}$.`,
      hint2: `« Strictement » : la valeur $${s}$ elle-même ne convient pas.`,
      solution: `${retenus} : ${fmt(sel)}.\nCela fait ${nbJours(sel.length)}.`
    }));
  });
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6D1() {
      const f = rnd(10, 15), g = rnd(10, 15, [f]), ef = rnd(3, 6), eg = rnd(2, 7);
      return {
        type: 'relations', sujet: 'tableau à double entrée', intro: `Une classe compte $${f + g}$ élèves, dont $${f}$ filles. Parmi eux, $${ef + eg}$ élèves sont externes, dont $${ef}$ filles. ${nom()} cherche combien de garçons ne sont pas externes.`, fausse: 3,
        lignes: [{ t: `Il y a $${f + g} - ${f} = ${g}$ garçons.`, c: `${f + g}-${f} = ${g}` }, { t: `Il y a $${ef + eg} - ${ef} = ${eg}$ garçons externes.`, c: `${ef + eg}-${ef} = ${eg}` }, { t: `Il reste $${f} - ${eg} = ${f - eg}$ garçons non externes.`, c: `${f - eg} = ${g - eg}` }],
        pourquoi: `$${f}$ est le nombre de **filles**. Il faut partir du nombre de garçons, $${g}$.`,
        correction: `$${g} - ${eg} = ${g - eg}$ garçons ne sont pas externes.`,
        demande: 'Combien de garçons ne sont pas externes ?', reponse: g - eg, cible: String(g - eg),
        indice: 'Range les nombres dans un tableau : filles, garçons, externes, non externes, totaux.', indice2: 'Pour chaque nombre utilisé, dis ce qu\'il compte.'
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
const INK = 'var(--text-main, #0f172a)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--danger, #dc2626)';
const exo = (o) => Object.assign({ type: 'exact' }, o);
const L = (x1, y1, x2, y2, c = INK, w = 2) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${c}" stroke-width="${w}"/>`;
const somme = (n) => String(n).split('').reduce((s, c) => s + +c, 0);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_6D1(tier) {
      if (tier > 3) return null;
      const lieux = pick([['CO₂ mesuré dans une classe (en ppm)', ['8 h', '9 h', '10 h', '11 h'], () => 10 * rnd(45, 145), 'ppm'], ['Déchets jetés par une cantine (en kg)', ['lundi', 'mardi', 'jeudi', 'vendredi'], () => rnd(18, 65), 'kg'], ['Pluie tombée dans une station (en mm)', ['mars', 'avril', 'mai', 'juin'], () => rnd(25, 98), 'mm'], ['Espèces d\'oiseaux observées dans un parc', ['hiver', 'printemps', 'été', 'automne'], () => rnd(9, 48), 'espèces']]);
      const v = []; while (v.length < 4) { const x = lieux[2](); if (!v.includes(x)) v.push(x); }
      const tab = `**${lieux[0]}** (données inventées pour l'exercice)\n\n| | ${lieux[1].join(' | ')} |\n|---|---|---|---|---|\n| Valeur | ${v.map((x) => `$${x}$`).join(' | ')} |`;
      const M = Math.max(...v), m = Math.min(...v), S = v.reduce((s, x) => s + x, 0);
      if (tier === 1) {
        return exo({
          title: 'Lire un relevé sur l\'environnement', skill: 'Lire un tableau', statement: `${tab}\n\nQuel est l'écart entre la plus grande et la plus petite valeur ?`, answer: String(M - m),
          hint1: 'Repère d\'abord la plus grande valeur, puis la plus petite.', hint2: 'Un écart se calcule avec une soustraction.', solution: `La plus grande valeur est $${M}$, la plus petite est $${m}$ : $${M} - ${m} = ${M - m}$. L'écart est de $${M - m}$ ${lieux[3]}.`
        });
      }
      if (tier === 2) {
        const i = rnd(0, 3);
        return exo({
          title: 'Compléter un relevé sur l\'environnement', skill: 'Compléter un tableau',
          statement: `${tab.replace(new RegExp(`(Valeur(?: \\| [^|]+){${i}} \\| )[^|]+`), (m0, x) => `${x}? `)}\n\nLa somme des quatre valeurs est $${S}$. Quelle valeur manque ?`, answer: String(v[i]),
          hint1: 'Additionne les trois valeurs connues.', hint2: `Compare ta somme à $${S}$.`, solution: `$${v.filter((x, j) => j !== i).join(' + ')} = ${S - v[i]}$, puis $${S} - ${S - v[i]} = ${v[i]}$. La valeur manquante est $${v[i]}$.`
        });
      }
      const k = pick([2, 5, 10]), g = rnd(2, 9), ec = rnd(2, 7), jours = pick([30, 40, 50]);
      return exo({
        title: 'Exploiter un relevé sur l\'environnement', skill: 'Résoudre un problème avec des données',
        statement: `Dans un diagramme en bâtons sur la consommation d'eau d'un collège, $1$ carreau représente $${k}$ m³. Le bâton de novembre mesure $${g + ec}$ carreaux et celui de décembre $${g}$ carreaux. Combien de m³ d'eau le collège a-t-il utilisés en moins en décembre ? (données inventées, relevé sur $${jours}$ jours)`, answer: String(ec * k),
        hint1: 'Compare d\'abord les hauteurs en carreaux.', hint2: `Chaque carreau vaut $${k}$ m³. Une donnée de l'énoncé est inutile.`,
        solution: `Écart en carreaux : $${g + ec} - ${g} = ${ec}$. En m³ : $${ec} \\times ${k} = ${ec * k}$.\n\nLe nombre de jours ne sert pas ici.`
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6D1"] = "e3afbc";

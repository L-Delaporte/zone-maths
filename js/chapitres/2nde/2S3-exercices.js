// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_2S3(tier) {
    const T = '2S3';
    const P = (lines) => this._2S4_py(lines);
    const D = (x, k = 4) => this.dec(x, k);
    const binom = (n, p) => { let c = 0; for (let i = 0; i < n; i++) if (Math.random() < p) c++; return c; };
    if (tier === 1) {
      const kind = this.randInt(0, 2);
      if (kind === 0) {
        const n = this.randChoice([20, 25, 40, 50, 80, 100, 200, 250, 500]);
        const k = this.randInt(1, n - 1);
        const ctx = this.randChoice([['une pièce', '« Pile »', 'de « Pile »'], ['un dé à six faces', 'un « 6 »', 'd\'un « 6 »'], ['une punaise', '« pointe en haut »', 'de « pointe en haut »'], ['un dé à quatre faces', 'un « 1 »', 'd\'un « 1 »']]);
        return this.makeExact(T, 1, 'Fréquence observée',
          'Calculer une fréquence observée sur un échantillon',
          `On lance $${n}$ fois ${ctx[0]} et on obtient $${k}$ fois ${ctx[1]}. Quelle est la fréquence observée ${ctx[2]} ?`,
          this._xd(k / n),
          'La fréquence observée est le quotient de l\'effectif par le nombre total de lancers.',
          `Calcule $${k} \\div ${n}$ et donne le résultat sous forme décimale.`,
          `$f = ${k} \\div ${n} = ${D(k / n)}$.`,
          { instruction: 'Saisir un nombre décimal, par exemple 0,34.' });
      }
      if (kind === 1) {
        const n = this.randChoice([50, 100, 200, 400, 500, 1000]);
        const k = this.randInt(1, n - 1);
        const f = k / n;
        return this.makeExact(T, 1, 'Effectif à partir d\'une fréquence',
          'Relier fréquence observée et effectif',
          `Sur un échantillon de $${n}$ tirages, la fréquence observée de succès est $f = ${D(f)}$. Combien de succès a-t-on obtenus ?`,
          String(k),
          '$f = \\dfrac{\\text{nombre de succès}}{\\text{nombre de tirages}}$.',
          `Multiplie la fréquence par $${n}$.`,
          `Nombre de succès $= f \\times n = ${D(f)} \\times ${n} = ${k}$.`,
          { instruction: 'Saisir un nombre entier.' });
      }
      const a = this.randInt(0, 5);
      const b = a + this.randInt(3, 19);
      const ask = this.randInt(0, 1);
      return this.makeExact(T, 1, 'La fonction randint',
        'Comprendre l\'instruction randint de Python',
        `En Python, après \`from random import randint\`, l'instruction \`randint(${a}, ${b})\` renvoie un entier choisi au hasard (de façon équiprobable) entre ${a} et ${b}, bornes comprises. ${ask === 0 ? 'Combien de valeurs différentes peut-elle renvoyer ?' : `Quelle est la probabilité qu'elle renvoie ${b} ?`}`,
        ask === 0 ? String(b - a + 1) : `1/${b - a + 1}`,
        `Les deux bornes ${a} et ${b} sont des valeurs possibles.`,
        ask === 0 ? `Compte les entiers de ${a} à ${b}.` : 'Les valeurs possibles sont équiprobables.',
        `Les valeurs possibles sont les entiers de ${a} à ${b} : il y en a $${b} - ${a} + 1 = ${b - a + 1}$.${ask === 1 ? ` Elles sont équiprobables, donc la probabilité d'obtenir ${b} est $\\dfrac{1}{${b - a + 1}}$.` : ''}`,
        { instruction: ask === 0 ? 'Saisir un nombre entier.' : 'Saisir une fraction, par exemple 1/8.' });
    }
    if (tier === 2) {
      const kind = this.randInt(0, 2);
      if (kind <= 1) {
        const faces = this.randChoice([4, 6, 8, 10, 12, 20]);
        const n = this.randChoice([1000, 10000, 100000]);
        const cond = this.randInt(0, 3);
        const k = this.randInt(2, faces - 1);
        let test; let fav; let desc;
        if (cond === 0) { test = `randint(1, ${faces}) <= ${k}`; fav = k; desc = `un résultat inférieur ou égal à ${k}`; }
        else if (cond === 1) { test = `randint(1, ${faces}) >= ${k}`; fav = faces - k + 1; desc = `un résultat supérieur ou égal à ${k}`; }
        else if (cond === 2) { test = `randint(1, ${faces}) % 2 == 0`; fav = faces / 2; desc = 'un résultat pair'; }
        else { test = `randint(1, ${faces}) == ${k}`; fav = 1; desc = `le résultat ${k}`; }
        const deDesc = cond === 3 ? `du résultat ${k}` : `d'${desc}`;
        if (kind === 1) {
          return this.makeMcq(T, 2, 'Lire un programme de simulation',
            'Comprendre et analyser un script Python de simulation',
            `On considère le programme Python suivant :${P(['from random import randint', 'c = 0', `for i in range(${n}):`, `    if ${test}:`, '        c = c + 1', `print(c / ${n})`])}Que représente le nombre affiché ?`,
            `La fréquence ${deDesc} sur ${n} lancers simulés d'un dé à ${faces} faces`,
            [`Le nombre de fois où l'on a obtenu ${desc} sur ${n} lancers`, `La probabilité exacte d'obtenir ${desc}`, `Le nombre de lancers nécessaires pour obtenir ${desc}`],
            '`c` compte les répétitions où la condition du `if` est vraie.',
            `Le programme divise ce compteur par ${n} avant de l'afficher.`,
            `La boucle simule ${n} lancers d'un dé équilibré à ${faces} faces ; \`c\` compte les lancers donnant ${desc}. Le programme affiche \`c / ${n}\` : c'est une fréquence observée, qui varie d'une exécution à l'autre (ce n'est pas la probabilité exacte, dont elle se rapproche quand le nombre de lancers est grand).`
          );
        }
        return this.makeExact(T, 2, 'Probabilité estimée par une simulation',
          'Interpréter une simulation à l\'aide de la loi des grands nombres',
          `On exécute le programme Python suivant :${P(['from random import randint', 'c = 0', `for i in range(${n}):`, `    if ${test}:`, '        c = c + 1', `print(c / ${n})`])}D'après la loi des grands nombres, de quelle valeur exacte le nombre affiché est-il proche ?`,
          this._xf(fav, faces),
          `\`randint(1, ${faces})\` simule le lancer d'un dé équilibré à ${faces} faces.`,
          `Compte les faces qui rendent la condition vraie : ${desc}.`,
          `La condition est vraie pour ${fav} face${fav > 1 ? 's' : ''} sur ${faces} équiprobables : sa probabilité vaut $${this.frac(fav, faces)}$. Pour ${n} répétitions, la fréquence affichée est, sauf exception, proche de $${this.frac(fav, faces)}$.`,
          { instruction: 'Saisir une fraction irréductible, par exemple 3/8.' });
      }
      const n = this.randChoice([50, 100, 200]);
      const pv = this.randChoice([0.3, 0.35, 0.4, 0.6, 0.65, 0.7]);
      const fs = Array.from({ length: 5 }, () => binom(n, pv));
      const tot = fs.reduce((s, x) => s + x, 0);
      return this.makeExact(T, 2, 'Regrouper des échantillons',
        'Calculer une fréquence observée sur plusieurs échantillons',
        `Cinq élèves simulent chacun $${n}$ lancers d'une pièce truquée et obtiennent respectivement $${fs.join('$, $')}$ fois « Pile ». Quelle est la fréquence de « Pile » observée sur l'ensemble des $${5 * n}$ lancers ?`,
        this._xd(tot / (5 * n)),
        'Regroupe les cinq échantillons en un seul.',
        `Additionne les nombres de « Pile » et divise par $${5 * n}$.`,
        `Nombre total de « Pile » : $${fs.join(' + ')} = ${tot}$. Fréquence : $\\dfrac{${tot}}{${5 * n}} = ${D(tot / (5 * n))}$. Sur un échantillon plus grand, la fréquence observée fluctue en général moins.`,
        { instruction: 'Saisir un nombre décimal, par exemple 0,415.' });
    }
    if (tier === 3) {
      const kind = this.randInt(0, 2);
      if (kind === 0) {
        const s = this.randInt(2, 12);
        let fav = 0;
        for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j === s) fav++;
        const n = this.randChoice([10000, 100000]);
        return this.makeExact(T, 3, 'Somme de deux dés simulée',
          'Simuler une expérience à deux épreuves et interpréter la fréquence',
          `On exécute le programme suivant :${P(['from random import randint', 'c = 0', `for i in range(${n}):`, '    s = randint(1, 6) + randint(1, 6)', `    if s == ${s}:`, '        c = c + 1', `print(c / ${n})`])}De quelle valeur exacte le nombre affiché est-il proche ?`,
          this._xf(fav, 36),
          'Le programme simule le lancer de deux dés équilibrés et la somme des résultats.',
          `Dans un tableau à double entrée $6 \\times 6$, compte les cases de somme ${s}.`,
          `Il y a $36$ couples équiprobables ; ${fav} ${fav > 1 ? 'donnent' : 'donne'} la somme ${s}. La probabilité vaut $${this.frac(fav, 36)}$ et, d'après la loi des grands nombres, la fréquence affichée en est proche.`,
          { instruction: 'Saisir une fraction irréductible, par exemple 1/12.' });
      }
      if (kind === 1) {
        const n = this.randChoice([50, 100, 200, 500]);
        const p = this.randInt(2, 8) / 10;
        let k;
        do { k = binom(n, p); } while (k === Math.round(n * p) || k <= 0 || k >= n);
        const f = k / n;
        return this.makeExact(T, 3, 'Écart entre fréquence et probabilité',
          'Mesurer l\'écart entre une fréquence observée et une probabilité',
          `On simule $${n}$ fois une expérience dont la probabilité de succès est $p = ${D(p)}$ et on obtient $${k}$ succès. Calculer l'écart $|f - p|$ entre la fréquence observée $f$ et $p$.`,
          this._xd(Math.abs(f - p)),
          `Calcule d'abord $f = ${k} \\div ${n}$.`,
          'L\'écart est la distance entre les deux nombres : il est positif.',
          `$f = ${k} \\div ${n} = ${D(f)}$, donc $|f - p| = |${D(f)} - ${D(p)}| = ${D(Math.abs(f - p))}$.`,
          { instruction: 'Saisir un nombre décimal, par exemple 0,03.' });
      }
      const p = this.randChoice([0.25, 0.3, 0.4, 0.5, 0.6, 0.7]);
      const sizes = [10, 100, 1000, 10000];
      const fr = sizes.map((s) => binom(s, p) / s);
      const order = this.shuffleArray([0, 1, 2, 3]);
      return this.makeMcq(T, 3, 'Loi des grands nombres',
        'Interpréter la variabilité d\'un échantillon selon sa taille',
        `Une expérience a une probabilité de succès inconnue $p$. Quatre simulations donnent : ${order.map((i) => `échantillon de taille $${sizes[i] === 10000 ? '10\\,000' : sizes[i]}$ : $f = ${D(fr[i])}$`).join(' ; ')}. Quelle est la meilleure estimation de $p$ ?`,
        `$${D(fr[3])}$, obtenue sur l'échantillon de taille $10\\,000$`,
        [`$${D(fr[0])}$, obtenue sur l'échantillon de taille $10$`, `$${D((fr[0] + fr[1] + fr[2] + fr[3]) / 4)}$, moyenne simple des quatre fréquences`, `$${D(fr[1])}$, obtenue sur l'échantillon de taille $100$`],
        'Plus l\'échantillon est grand, plus la fréquence observée est, en général, proche de la probabilité.',
        'Une moyenne simple donnerait le même poids à un échantillon de 10 et à un échantillon de 10 000.',
        `D'après la loi des grands nombres, lorsque $n$ est grand, sauf exception, la fréquence observée est proche de la probabilité. L'échantillon de taille $10\\,000$ fournit donc la meilleure estimation : $p \\approx ${D(fr[3])}$.`
      );
    }
    const kind = this.randInt(0, 2);
    if (kind === 0) {
      const n = this.randChoice([100, 400]);
      const p = this.randChoice([0.3, 0.4, 0.5, 0.6]);
      const rayon = this.randChoice(n === 100 ? [5, 8] : [10, 16]);
      const e = rayon / n;
      const ks = Array.from({ length: 12 }, () => binom(n, p));
      const fs = ks.map((k) => k / n);
      const inside = ks.filter((k) => Math.abs(k - Math.round(n * p)) <= rayon).length;
      return this.makeExact(T, 4, 'Fluctuation d\'échantillonnage',
        'Observer la fluctuation des fréquences d\'un échantillon à l\'autre',
        `On simule 12 échantillons de taille $${n}$ d'une expérience de probabilité de succès $p = ${D(p)}$. Les fréquences observées sont : $${fs.map((f) => D(f)).join('$ ; $')}$. Combien de ces fréquences sont à une distance au plus $${D(e)}$ de $p$ ?`,
        String(inside),
        `Une fréquence $f$ convient si $|f - ${D(p)}| \\le ${D(e)}$.`,
        `Autrement dit, si $f$ appartient à $[${D(p - e)} ; ${D(p + e)}]$.`,
        `On garde les fréquences de $[${D(p - e)} ; ${D(p + e)}]$ : il y en a $${inside}$ sur $12$. Ces écarts illustrent la fluctuation d'échantillonnage : d'un échantillon à l'autre, la fréquence observée varie autour de $p$.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    if (kind === 1) {
      const n = this.randChoice([20, 50, 100, 200]);
      const N = this.randChoice([10, 30, 50, 100]);
      const p = this.randInt(1, 9) / 10;
      const e = this.randChoice([0.05, 0.1, 0.15]);
      const ask = this.randInt(0, 2);
      const prog = P(['from random import random', '', 'def frequence(n):', '    c = 0', '    for i in range(n):', `        if random() < ${String(p)}:`, '            c = c + 1', '    return c / n', '', 'compteur = 0', `for k in range(${N}):`, `    if abs(frequence(${n}) - ${String(p)}) <= ${String(e)}:`, '        compteur = compteur + 1', 'print(compteur)']);
      if (ask === 2) {
        return this.makeMcq(T, 4, 'Programme simulant des échantillons',
          'Analyser un programme qui simule plusieurs échantillons',
          `On considère le programme suivant :${prog}Que représente le nombre affiché ?`,
          `Le nombre d'échantillons, parmi les $${N}$ simulés, dont la fréquence est à une distance au plus $${D(e)}$ de $${D(p)}$`,
          [`La proportion d'échantillons, parmi les $${N}$ simulés, dont la fréquence est à une distance au plus $${D(e)}$ de $${D(p)}$`, `La fréquence moyenne des $${N}$ échantillons simulés`, `Le nombre total de succès obtenus sur les $${N}$ échantillons`],
          '`frequence(n)` simule un échantillon de taille `n` et renvoie la fréquence de succès.',
          '`compteur` augmente de 1 chaque fois que la condition du `if` est vraie ; il n\'est jamais divisé.',
          `Pour chacun des $${N}$ échantillons de taille $${n}$, la condition teste si $|f - ${D(p)}| \\le ${D(e)}$. La variable \`compteur\` compte les échantillons qui vérifient cette condition : le nombre affiché est un effectif (et non une proportion ni une moyenne), compris entre $0$ et $${N}$.`);
      }
      return this.makeExact(T, 4, 'Programme simulant des échantillons',
        'Analyser un programme qui simule plusieurs échantillons',
        `On considère le programme suivant :${prog}${ask === 0 ? 'Combien d\'échantillons ce programme simule-t-il ?' : 'Combien de fois la fonction `random()` est-elle appelée au total ?'}`,
        String(ask === 0 ? N : n * N),
        '`frequence(n)` simule un échantillon de taille `n` et renvoie la fréquence de succès.',
        ask === 0 ? 'Chaque passage dans la boucle `for k` appelle une fois la fonction `frequence`.' : `Chaque appel de \`frequence(${n})\` appelle \`random()\` ${n} fois.`,
        ask === 0 ? `La boucle \`for k in range(${N})\` s'exécute ${N} fois et chaque passage simule un échantillon de taille ${n} : le programme simule ${N} échantillons.` : `\`frequence(${n})\` est appelée ${N} fois et effectue chaque fois ${n} tirages : au total $${N} \\times ${n} = ${n * N}$ appels à \`random()\`.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    const n1 = this.randChoice([10, 20, 25]);
    const n2 = this.randChoice([1000, 2500, 10000]);
    return this.makeMcq(T, 4, 'Taille de l\'échantillon et fluctuation',
      'Interpréter la variabilité d\'un échantillon à l\'aide de la loi des grands nombres',
      `On simule de nombreux échantillons de taille $${n1}$, puis de nombreux échantillons de taille $${n2}$, d'une même expérience de probabilité de succès $p$. Quelle affirmation est correcte ?`,
      `Les fréquences des échantillons de taille $${n2}$ sont en général plus proches de $p$ que celles des échantillons de taille $${n1}$`,
      [`Les fréquences des échantillons de taille $${n2}$ sont toutes égales à $p$`, `Les fréquences des échantillons de taille $${n1}$ sont en général plus proches de $p$`, 'La taille de l\'échantillon n\'a aucune influence sur la fluctuation'],
      'Pense à la loi des grands nombres.',
      'La fluctuation diminue quand la taille de l\'échantillon augmente, mais ne disparaît pas.',
      `D'après la loi des grands nombres, lorsque $n$ est grand, sauf exception, la fréquence observée est proche de $p$. Les échantillons de taille $${n2}$ fluctuent donc beaucoup moins que ceux de taille $${n1}$, sans que leurs fréquences soient pour autant exactement égales à $p$.`
    );
  },
_2S4_py(lines) {
    return '\n```python\n' + lines.join('\n') + '\n```\n';
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const r4 = (x) => Math.round(x * 1e4) / 1e4;
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2S3() {
      const n1 = pick([100, 200]), n2 = n1 * pick([3, 4]), f1 = rnd(30, 60), f2 = f1 + pick([-20, -15, -10, 10, 15, 20]);
      const k1 = n1 * f1 / 100, k2 = n2 * f2 / 100, F = r4((k1 + k2) / (n1 + n2)), faux = r4((f1 + f2) / 200);
      return {
        type: 'relations', sujet: 'réunir deux échantillons', intro: `Un programme simule $${n1}$ lancers d'une punaise, puis $${n2}$ autres. Elle tombe sur la tête $${k1}$ fois, puis $${k2}$ fois. ${nom()} cherche la fréquence $f$ sur l'ensemble des lancers.`, fausse: 3, v: { f: F },
        lignes: [`$${fr(k1, n1)} = ${dec(f1 / 100)}$`, `$${fr(k2, n2)} = ${dec(f2 / 100)}$`, `$f = ${fr(`${dec(f1 / 100)} + ${dec(f2 / 100)}`, 2)} = ${dec(faux)}$`],
        pourquoi: 'Les deux échantillons n\'ont pas la même taille : le plus grand doit peser davantage.',
        correction: `$f = ${fr(`${k1} + ${k2}`, `${n1} + ${n2}`)} = ${fr(k1 + k2, n1 + n2)} = ${dec(F)}$.`,
        demande: 'Combien vaut $f$, en écriture décimale ?', reponse: txt(F), cible: 'f',
        indice: 'Combien de lancers y a-t-il en tout, et combien de fois la tête ?', indice2: 'La moyenne de deux fréquences ne convient que si les effectifs sont égaux.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2S3"] = "bd01ca";

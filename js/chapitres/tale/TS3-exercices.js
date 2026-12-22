// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_TS3_fact(n) { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; },
_TS3_A(n, k) { let r = 1; for (let i = 0; i < k; i++) r *= n - i; return r; },
_TS3_C(n, k) {
    if (k < 0 || k > n) return 0;
    let r = 1;
    for (let i = 1; i <= k; i++) r = r * (n - k + i) / i;
    return Math.round(r);
  },
_TS3_n(v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,'); },
_TS3_mcq(tier, title, skill, statement, val, wrongs, h1, h2, sol) {
    const F = (x) => `$N = ${this._TS3_n(x)}$`;
    const ws = [...new Set(wrongs.filter((w) => Number.isInteger(w) && w > 0 && w !== val))].map(F);
    const q = this.makeMcq('TS3', tier, title, skill, statement, F(val), ws, h1, h2, sol);
    if (q) q.exactInstruction = 'Saisir un nombre entier.';
    return q;
  },
gen_TS3(tier) {
    const fa = (n) => this._TS3_fact(n);
    const A = (n, k) => this._TS3_A(n, k);
    const C = (n, k) => this._TS3_C(n, k);
    const N = (v) => this._TS3_n(v);
    const pw = (n, k) => n ** k;
    const sg = (i, t) => (i > 1 ? t : { as: 'as', rois: 'roi', 'cœurs': 'cœur', piques: 'pique', 'boules rouges': 'boule rouge' }[t]);
    if (tier === 1) {
      const fam = this.randInt(0, 3);
      if (fam === 0) {
        const n = this.randInt(2, 10);
        const k = this.randInt(2, 5);
        const ctx = this.randChoice([
          `Avec un alphabet de ${n} lettres, on forme des mots de ${k} lettres (ayant un sens ou non), une même lettre pouvant être répétée.`,
          `Un cadenas possède des molettes portant chacune ${n} symboles ; il comporte ${k} molettes, et un code est la liste des symboles affichés (répétitions possibles).`,
          `Chaque question d'un QCM propose ${n} réponses dont on coche exactement une ; le QCM comporte ${k} questions et l'on s'intéresse aux grilles de réponses possibles.`
        ]);
        return this._TS3_mcq(1, 'Listes avec répétition (k-uplets)', 'Dénombrer des $k$-uplets : $n^k$',
          `${ctx} Déterminer le nombre $N$ de possibilités.`,
          pw(n, k), [pw(k, n), A(n, k), C(n, k), n * k, pw(n, k - 1)],
          'Chaque position se choisit indépendamment des autres, parmi les mêmes possibilités.',
          `Il y a ${n} choix pour chacune des ${k} positions : principe multiplicatif.`,
          `On dénombre des ${k}-uplets d'un ensemble à ${n} éléments : $N = ${n}^{${k}} = ${N(pw(n, k))}$.`);
      }
      if (fam === 1) {
        const n = this.randInt(4, 9);
        const ctx = this.randChoice([
          `De combien de façons peut-on ranger ${n} livres distincts côte à côte sur une étagère ?`,
          `${n} élèves passent un oral l'un après l'autre. Combien d'ordres de passage sont possibles ?`,
          `${n} personnes s'assoient sur ${n} chaises alignées. Combien de placements sont possibles ?`
        ]);
        return this._TS3_mcq(1, 'Permutations', 'Dénombrer les permutations : $n!$',
          `${ctx} On note $N$ ce nombre.`,
          fa(n), [pw(n, n), fa(n - 1), n * (n - 1), fa(n + 1), pw(n, 2)],
          'On ordonne tous les éléments : c\'est une permutation.',
          `$N = ${n}! = ${Array.from({ length: n }, (_, i) => n - i).join(' \\times ')}$.`,
          `Il y a ${n} choix pour la première place, ${n - 1} pour la deuxième, etc. : $N = ${n}! = ${N(fa(n))}$.`);
      }
      if (fam === 2) {
        const n = this.randInt(6, 20);
        const k = this.randInt(2, 4);
        const ctx = this.randChoice([
          `Une association de ${n} membres élit un bureau de ${k} personnes occupant des postes tous différents.`,
          `Une course oppose ${n} concurrents ; on s'intéresse au classement des ${k} premiers (sans ex æquo).`,
          `Parmi ${n} candidats, un jury attribue ${k} prix différents (premier prix, deuxième prix, etc.), chaque candidat recevant au plus un prix.`
        ]);
        return this._TS3_mcq(1, 'Arrangements', 'Dénombrer des arrangements : $\\frac{n!}{(n-k)!}$',
          `${ctx} Déterminer le nombre $N$ de résultats possibles.`,
          A(n, k), [C(n, k), pw(n, k), n * k, A(n, k - 1), A(n, k + 1)],
          'L\'ordre compte et il n\'y a pas de répétition : c\'est un arrangement.',
          `$N = ${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')}$.`,
          `On choisit successivement ${k} personnes distinctes parmi ${n}, l'ordre comptant : $N = \\frac{${n}!}{${n - k}!} = ${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')} = ${N(A(n, k))}$.`);
      }
      const n = this.randInt(8, 35);
      const k = this.randInt(2, 4);
      const ctx = this.randChoice([
        `Une classe de ${n} élèves désigne ${k} représentants, sans distinction de rôle.`,
        `Un restaurant propose ${n} desserts ; un menu dégustation en comporte ${k} différents (l'ordre de service n'importe pas).`,
        `Dans un sac de ${n} jetons tous différents, on prend une poignée de ${k} jetons.`
      ]);
      return this._TS3_mcq(1, 'Combinaisons', 'Dénombrer des combinaisons : $\\binom{n}{k}$',
        `${ctx} Déterminer le nombre $N$ de choix possibles.`,
        C(n, k), [A(n, k), pw(n, k), n * k, C(n, k - 1), C(n, k + 1)],
        'L\'ordre ne compte pas et il n\'y a pas de répétition : c\'est une combinaison.',
        `$N = \\binom{${n}}{${k}} = \\frac{${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')}}{${k}!}$.`,
        `On choisit une partie à ${k} éléments d'un ensemble à ${n} éléments : $N = \\binom{${n}}{${k}} = \\frac{${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')}}{${Array.from({ length: k }, (_, i) => k - i).join(' \\times ')}} = ${N(C(n, k))}$.`);
    }
    if (tier === 2) {
      const fam = this.randInt(0, 3);
      if (fam === 0) {
        const word = this.randChoice(['MATHS', 'CHIEN', 'PIANO', 'FLEUR', 'NOMBRE', 'POMME', 'LYCEE', 'BANANE', 'ANANAS', 'CALCUL', 'PAPILLON', 'ELEVE', 'RADAR', 'COLLEGE', 'ALGEBRE', 'TOMATE', 'CERISE', 'VECTEUR']);
        const cnt = {};
        for (const ch of word) cnt[ch] = (cnt[ch] || 0) + 1;
        const reps = Object.entries(cnt).filter(([, m]) => m > 1);
        const den = reps.reduce((p, [, m]) => p * fa(m), 1);
        const val = fa(word.length) / den;
        const denTex = reps.map(([, m]) => `${m}!`).join(' \\times ');
        const sol = reps.length
          ? `Le mot a ${word.length} lettres ; ${reps.map(([c, m]) => `la lettre ${c} apparaît ${m} fois`).join(', ')}. Permuter des lettres identiques ne change pas le mot, d'où $N = \\frac{${word.length}!}{${denTex}} = \\frac{${N(fa(word.length))}}{${den}} = ${N(val)}$.`
          : `Les ${word.length} lettres sont distinctes : $N = ${word.length}! = ${N(val)}$.`;
        return this._TS3_mcq(2, 'Anagrammes', 'Dénombrer les permutations d\'un mot',
          `Déterminer le nombre $N$ d'anagrammes (ayant un sens ou non, le mot lui-même compris) du mot « ${word} ».`,
          val, [fa(word.length), pw(word.length, word.length), fa(word.length - 1), val * 2, fa(Object.keys(cnt).length)],
          'Commence par compter les permutations des lettres comme si elles étaient toutes distinctes.',
          'Divise ensuite par le nombre de façons de permuter entre elles les lettres répétées.',
          sol);
      }
      if (fam === 1) {
        const n = this.randInt(5, 12);
        const k = this.randInt(2, 4);
        const mode = this.randInt(0, 2);
        const val = mode === 0 ? pw(n, k) : mode === 1 ? A(n, k) : C(n, k);
        const how = ['successivement et avec remise', 'successivement et sans remise', 'simultanément'][mode];
        const what = mode === 2 ? 'tirages (ensembles de boules) possibles' : 'tirages (listes ordonnées de numéros) possibles';
        const sol = mode === 0 ? `Avec remise, chaque tirage offre ${n} possibilités : $N = ${n}^{${k}} = ${N(val)}$ ($${k}$-uplets).`
          : mode === 1 ? `Sans remise et dans l'ordre : arrangements, $N = ${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')} = ${N(val)}$.`
            : `Simultanément, l'ordre ne compte pas : $N = \\binom{${n}}{${k}} = ${N(val)}$.`;
        return this._TS3_mcq(2, 'Tirages dans une urne', 'Choisir le bon modèle de dénombrement',
          `Une urne contient ${n} boules numérotées de 1 à ${n}. On tire ${how} ${k} boules. Déterminer le nombre $N$ de ${what}.`,
          val, [pw(n, k), A(n, k), C(n, k), pw(k, n), n * k],
          'Demande-toi si l\'ordre compte et si les répétitions sont possibles.',
          'Avec remise : $n^k$ ; sans remise et ordonné : $\\frac{n!}{(n-k)!}$ ; simultané : $\\binom{n}{k}$.',
          sol);
      }
      if (fam === 2) {
        const n = this.randInt(5, 14);
        const k = this.randInt(1, n - 2);
        const a = C(n, k); const b = C(n, k + 1);
        return this._TS3_mcq(2, 'Relation de Pascal', 'Utiliser $\\binom{n}{k} + \\binom{n}{k+1} = \\binom{n+1}{k+1}$',
          `On donne $\\binom{${n}}{${k}} = ${N(a)}$ et $\\binom{${n}}{${k + 1}} = ${N(b)}$. Déterminer $N = \\binom{${n + 1}}{${k + 1}}$.`,
          a + b, [a * b, Math.abs(b - a), C(n + 1, k), 2 * b, a + b + 1],
          'Pense au triangle de Pascal : chaque coefficient est la somme des deux coefficients situés au-dessus.',
          `$\\binom{${n + 1}}{${k + 1}} = \\binom{${n}}{${k}} + \\binom{${n}}{${k + 1}}$.`,
          `Par la relation de Pascal, $N = ${N(a)} + ${N(b)} = ${N(a + b)}$.`);
      }
      const n = this.randInt(3, 12);
      const mode = this.randInt(0, 2);
      const k = this.randInt(2, n - 1);
      const val = mode === 0 ? pw(2, n) : mode === 1 ? pw(2, n) - 1 : C(n, k);
      const what = mode === 0 ? 'parties de $E$ (y compris l\'ensemble vide et $E$ lui-même)' : mode === 1 ? 'parties non vides de $E$' : `parties de $E$ à ${k} éléments`;
      return this._TS3_mcq(2, 'Parties d\'un ensemble', 'Dénombrer les parties d\'un ensemble fini',
        `Un ensemble $E$ possède ${n} éléments. Déterminer le nombre $N$ de ${what}.`,
        val, [pw(2, n), pw(2, n) - 1, pw(n, 2), C(n, k), 2 * n, fa(n)],
        'Pour former une partie, chaque élément est soit pris, soit laissé.',
        mode === 2 ? 'Une partie à $k$ éléments est une combinaison.' : `Il y a $2^{${n}}$ parties au total.`,
        mode === 0 ? `Chaque élément est pris ou non : $N = 2^{${n}} = ${N(val)}$.` : mode === 1 ? `Il y a $2^{${n}} = ${N(val + 1)}$ parties, dont une seule est vide : $N = ${N(val)}$.` : `$N = \\binom{${n}}{${k}} = ${N(val)}$.`);
    }
    if (tier === 3) {
      const fam = this.randInt(0, 3);
      if (fam === 0) {
        const k = this.randInt(3, 5);
        const f = this.randInt(k, 12); const g = this.randInt(k + 1, 12);
        const mode = this.randInt(0, 2);
        let val; let what; let sol;
        if (mode === 0) {
          const i = this.randInt(1, Math.min(k - 1, f));
          val = C(f, i) * C(g, k - i);
          what = `exactement ${i} fille${i > 1 ? 's' : ''}`;
          sol = `On choisit les ${i} fille${i > 1 ? 's' : ''} parmi ${f} puis les ${k - i} garçon${k - i > 1 ? 's' : ''} parmi ${g} : $N = \\binom{${f}}{${i}} \\times \\binom{${g}}{${k - i}} = ${C(f, i)} \\times ${C(g, k - i)} = ${N(val)}$.`;
        } else if (mode === 1) {
          val = C(f + g, k) - C(g, k);
          what = 'au moins une fille';
          sol = `On passe par le contraire « aucune fille » : $N = \\binom{${f + g}}{${k}} - \\binom{${g}}{${k}} = ${N(C(f + g, k))} - ${N(C(g, k))} = ${N(val)}$.`;
        } else {
          val = C(g, k) + f * C(g, k - 1);
          what = 'au plus une fille';
          sol = `Aucune fille : $\\binom{${g}}{${k}} = ${N(C(g, k))}$ ; exactement une fille : $${f} \\times \\binom{${g}}{${k - 1}} = ${N(f * C(g, k - 1))}$. Cas disjoints : $N = ${N(val)}$.`;
        }
        return this._TS3_mcq(3, 'Délégation avec contrainte', 'Combiner principe multiplicatif, additif et complémentaire',
          `Un groupe est formé de ${f} filles et ${g} garçons. On choisit une délégation de ${k} personnes (sans rôle particulier). Déterminer le nombre $N$ de délégations comprenant ${what}.`,
          val, [C(f + g, k), C(f + g, k) - C(g, k), C(g, k) + f * C(g, k - 1), C(f, 1) * C(g, k - 1), A(f + g, k), C(f, 2) * C(g, k - 2) || 0],
          'Découpe le problème : choix des filles, puis choix des garçons.',
          mode === 1 ? 'Le contraire de « au moins une fille » est « aucune fille ».' : 'Utilise le principe multiplicatif pour chaque cas, puis additionne les cas disjoints.',
          sol);
      }
      if (fam === 1) {
        const deck = this.randChoice([[32, 4, 'as'], [52, 4, 'rois'], [32, 8, 'cœurs'], [52, 13, 'piques']]);
        const [D, a, type] = deck;
        const k = this.randInt(3, 5);
        const i = this.randInt(1, Math.min(3, k - 1));
        const val = C(a, i) * C(D - a, k - i);
        return this._TS3_mcq(3, 'Mains de cartes', 'Dénombrer des mains avec une condition',
          `Un jeu de ${D} cartes contient ${a} ${type}. On tire simultanément ${k} cartes. Déterminer le nombre $N$ de mains contenant exactement ${i} ${sg(i, type)}.`,
          val, [C(D, k), C(a, i), C(a, i) + C(D - a, k - i), C(a, i) * C(D, k - i), A(a, i) * A(D - a, k - i), C(a, i) * C(D - a, k)],
          'Une main est une partie de l\'ensemble des cartes : l\'ordre ne compte pas.',
          `Choisis ${i} ${sg(i, type)} parmi ${a}, puis ${k - i > 1 ? `les ${k - i} autres cartes` : 'la dernière carte'} parmi les ${D - a} restantes.`,
          `$N = \\binom{${a}}{${i}} \\times \\binom{${D - a}}{${k - i}} = ${N(C(a, i))} \\times ${N(C(D - a, k - i))} = ${N(val)}$.`);
      }
      if (fam === 2) {
        const l = this.randInt(1, 3); const c = this.randInt(1, 4);
        const distinct = Math.random() < 0.5;
        const val = (distinct ? A(26, l) : pw(26, l)) * pw(10, c);
        return this._TS3_mcq(3, 'Codes mixtes', 'Appliquer le principe multiplicatif à des codes',
          `Un identifiant est formé de ${l} lettre${l > 1 ? 's' : ''} (choisie${l > 1 ? 's' : ''} dans l'alphabet de 26 lettres) suivie${l > 1 ? 's' : ''} de ${c} chiffre${c > 1 ? 's' : ''} (de 0 à 9). ${distinct && l > 1 ? 'Les lettres sont deux à deux distinctes, les chiffres peuvent se répéter.' : 'Les répétitions sont autorisées.'} Déterminer le nombre $N$ d'identifiants possibles.`,
          val, [pw(26, l) * pw(10, c), A(26, l) * pw(10, c), A(26, l) * A(10, c), pw(26, l) + pw(10, c), pw(36, l + c), C(26, l) * pw(10, c)],
          'Les choix des lettres et des chiffres sont successifs : on multiplie.',
          distinct && l > 1 ? 'Pour les lettres distinctes : $26 \\times 25 \\times \\dots$' : 'Chaque position offre 26 (lettre) ou 10 (chiffre) possibilités.',
          `$N = ${distinct && l > 1 ? Array.from({ length: l }, (_, i) => 26 - i).join(' \\times ') : (l > 1 ? `26^{${l}}` : '26')} \\times ${c > 1 ? `10^{${c}}` : '10'} = ${N(val)}$.`);
      }
      const k = this.randInt(2, 6);
      const ev = Math.random() < 0.5;
      const val = ev ? 9 * A(9, k - 1) : 9 * pw(10, k - 1);
      return this._TS3_mcq(3, 'Nombres entiers et chiffres', 'Dénombrer avec une contrainte sur la première position',
        `On considère les entiers naturels qui s'écrivent avec exactement ${k} chiffres (le premier chiffre n'est donc pas 0). Déterminer le nombre $N$ de ces entiers ${ev ? 'dont les chiffres sont deux à deux distincts' : '(sans autre contrainte)'}.`,
        val, [9 * A(9, k - 1), 9 * pw(10, k - 1), A(10, k), pw(10, k), 9 * pw(9, k - 1)],
        'Traite d\'abord le premier chiffre, qui ne peut pas être 0.',
        ev ? 'Le premier chiffre : 9 choix ; ensuite il reste 9, puis 8, … chiffres disponibles.' : 'Le premier chiffre : 9 choix ; chacun des autres : 10 choix.',
        ev ? `$N = 9 \\times ${Array.from({ length: k - 1 }, (_, i) => 9 - i).join(' \\times ')} = ${N(val)}$.` : `$N = 9 \\times ${k - 1 > 1 ? `10^{${k - 1}}` : '10'} = ${N(val)}$.`);
    }
    const fam = this.randInt(0, 4);
    if (fam === 0) {
      const deck = this.randChoice([[32, 4, 'as'], [52, 4, 'rois'], [32, 8, 'cœurs'], [52, 13, 'piques'], [10, 4, 'boules rouges'], [12, 5, 'boules rouges']]);
      const [D, a, type] = deck;
      const k = this.randInt(2, 4);
      const i = this.randInt(1, Math.min(2, k));
      const fav = C(a, i) * C(D - a, k - i); const tot = C(D, k);
      const Fr = (x, y) => `$${this.frac(x, y)}$`;
      return this.makeMcq('TS3', 4, 'Probabilité par dénombrement', 'Calculer une probabilité dans une situation d\'équiprobabilité',
        `Un ${D <= 12 ? 'sac' : 'jeu'} de ${D} ${D <= 12 ? 'boules' : 'cartes'} contient ${a} ${type}. On tire simultanément et au hasard ${k} ${D <= 12 ? 'boules' : 'cartes'}. Quelle est la probabilité d'obtenir exactement ${i} ${sg(i, type)} ?`,
        Fr(fav, tot),
        [[C(a, i), tot], [a, D], [fav, A(D, k)], [C(D - a, k), tot], [tot - fav, tot], [i, k]].filter(([x, y]) => x > 0 && x < y).map(([x, y]) => Fr(x, y)),
        'Équiprobabilité : $P = \\frac{\\text{nombre de cas favorables}}{\\text{nombre de cas possibles}}$.',
        `Cas possibles : $\\binom{${D}}{${k}} = ${N(tot)}$.`,
        `Cas possibles : $\\binom{${D}}{${k}} = ${N(tot)}$. Cas favorables : $\\binom{${a}}{${i}} \\times \\binom{${D - a}}{${k - i}} = ${N(fav)}$. Donc $P = \\frac{${N(fav)}}{${N(tot)}}${this.gcd(fav, tot) > 1 ? ' = ' + this.frac(fav, tot) : ''}$.`);
    }
    if (fam === 1) {
      const a = this.randInt(2, 7); const b = this.randInt(2, 7);
      return this._TS3_mcq(4, 'Chemins dans un quadrillage', 'Modéliser un chemin par une combinaison',
        `Dans un repère, on va du point $O(0 ; 0)$ au point $B(${a} ; ${b})$ en se déplaçant uniquement d'une unité vers la droite ou d'une unité vers le haut. Déterminer le nombre $N$ de chemins possibles.`,
        C(a + b, a), [pw(2, a + b), a * b, A(a + b, a), fa(a + b), C(a + b, a) * 2],
        `Un chemin compte ${a + b} pas au total, dont ${a} vers la droite.`,
        `Un chemin est déterminé par le choix des positions des ${a} pas vers la droite parmi les ${a + b} pas.`,
        `$N = \\binom{${a + b}}{${a}} = ${N(C(a + b, a))}$.`);
    }
    if (fam === 2) {
      const n = this.randInt(5, 30);
      const diag = Math.random() < 0.5;
      const val = diag ? n * (n - 3) / 2 : C(n, 2);
      return this._TS3_mcq(4, diag ? 'Diagonales d\'un polygone' : 'Poignées de main', 'Modéliser par des paires (combinaisons de 2 éléments)',
        diag ? `Un polygone convexe possède ${n} sommets. Déterminer le nombre $N$ de ses diagonales.`
          : `Lors d'une réunion de ${n} personnes, chacune serre une fois la main de chacune des autres. Déterminer le nombre $N$ de poignées de main échangées.`,
        val, [C(n, 2), n * (n - 3) / 2, n * (n - 1), n * n, C(n, 2) + n],
        diag ? 'Un segment joignant deux sommets correspond à une paire de sommets, sans ordre.' : 'Une poignée de main correspond à une paire de personnes, sans ordre.',
        diag ? `Parmi les $\\binom{${n}}{2}$ segments joignant deux sommets, ${n} sont des côtés.` : `Il s'agit de $\\binom{${n}}{2}$.`,
        diag ? `$N = \\binom{${n}}{2} - ${n} = ${C(n, 2)} - ${n} = ${val}$.` : `$N = \\binom{${n}}{2} = \\frac{${n} \\times ${n - 1}}{2} = ${val}$.`);
    }
    if (fam === 3) {
      const n = this.randChoice([6, 8, 10]);
      const k = this.randInt(2, 4);
      const fav = A(n, k); const tot = pw(n, k);
      const Fr = (x, y) => `$${this.frac(x, y)}$`;
      return this.makeMcq('TS3', 4, 'Probabilité et listes', 'Comparer arrangements et $k$-uplets',
        `On lance ${k} fois un dé équilibré à ${n} faces numérotées de 1 à ${n} et on note la liste des résultats. Quelle est la probabilité que les ${k} résultats soient deux à deux distincts ?`,
        Fr(fav, tot),
        [Fr(C(n, k), tot), Fr(fav, tot * 2), Fr(tot - fav, tot), Fr(1, fa(k)), Fr(n - k, n)],
        `Il y a $${n}^{${k}}$ listes équiprobables.`,
        `Les listes sans répétition sont des arrangements : $${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')}$.`,
        `$P = \\frac{${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')}}{${n}^{${k}}} = \\frac{${fav}}{${tot}}${this.gcd(fav, tot) > 1 ? ` = ${this.frac(fav, tot)}` : ''}$.`);
    }
    const n = this.randInt(4, 14);
    const val = pw(2, n) - 1 - n;
    return this._TS3_mcq(4, 'Parties d\'au moins deux éléments', 'Utiliser $\\sum \\binom{n}{k} = 2^n$',
      `Un ensemble $E$ possède ${n} éléments. Déterminer le nombre $N$ de parties de $E$ comportant au moins deux éléments.`,
      val, [pw(2, n), pw(2, n) - 1, pw(2, n) - n, C(n, 2), pw(2, n) - 2],
      'Compte toutes les parties, puis retire celles qui ont 0 ou 1 élément.',
      `Il y a $2^{${n}}$ parties, dont $\\binom{${n}}{0} = 1$ à 0 élément et $\\binom{${n}}{1} = ${n}$ à 1 élément.`,
      `$N = 2^{${n}} - 1 - ${n} = ${N(pw(2, n))} - ${n + 1} = ${N(val)}$.`);
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TS3() {
      const n = rnd(5, 10), A = n * (n - 1) * (n - 2);
      return {
        type: 'relations', sujet: 'l\'ordre compte-t-il ?', intro: `On choisit $3$ délégués parmi $${n}$ élèves, sans ordre. ${nom()} compte les choix possibles.`, fausse: 2,
        lignes: [{ t: `En tenant compte de l'ordre, il y a $${n} \\times ${n - 1} \\times ${n - 2} = ${A}$ choix.`, c: `${n}*${n - 1}*${n - 2} = ${A}` }, { t: 'Chaque groupe de $3$ élèves est ainsi compté $3$ fois.', c: '3 = 3*2*1' }, { t: `Il y a donc $${A} \\div 3 = ${A / 3}$ choix.`, c: `${A}/3 = binom(${n};3)` }],
        pourquoi: '$3$ élèves peuvent être rangés de $3! = 3 \\times 2 \\times 1 = 6$ façons : chaque groupe est compté $6$ fois.',
        correction: `$${A} \\div 6 = ${A / 6}$ choix.`,
        demande: 'Combien y a-t-il de choix possibles ?', reponse: A / 6, cible: `binom(${n};3)`,
        indice: 'Écris toutes les façons de ranger Ana, Bob et Cléo.', indice2: '$\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TS3"] = "b826ea";

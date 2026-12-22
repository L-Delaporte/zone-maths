// Fichier généré par scripts/build_chapters.js d'après js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6eurTexB(x) {
      const v = this._6r(x);
      return Number.isInteger(v) ? this._6tex(v) : v.toFixed(2).replace('.', '{,}');
    },
generate6P1(tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const mk = (o) => this._6qB('6P1', t, Object.assign({ skill: 'Résoudre' }, o));
      const items = [['croissants', 'croissant', 1, 2, 8, 16], ['cahiers', 'cahier', 2, 5, 15, 45], ['stylos', 'stylo', 1, 3, 5, 25], ['tickets de bus', 'ticket', 1, 3, 12, 25], ['baguettes', 'baguette', 1, 2, 9, 14], ['places de cinéma', 'place', 7, 12, 65, 120], ['pots de peinture', 'pot', 9, 25, 85, 240]];
      const scaleBar = (R) => {
        const trait = 'stroke="var(--text-main, #334155)" stroke-width="3"';
        return this._6svg(170, 60, `<line x1="35" y1="30" x2="135" y2="30" ${trait}/><line x1="35" y1="23" x2="35" y2="37" ${trait}/><line x1="135" y1="23" x2="135" y2="37" ${trait}/>` +
          this._6svgText(85, 20, '1 cm', { size: 13 }) + this._6svgText(85, 52, `${R} m`, { size: 13 }), 190);
      };
      const table = (h1, h2, r1, r2) => `$$\\begin{array}{|l|${r1.map(() => 'c').join('|')}|}\\hline \\text{${h1}} & ${r1.join(' & ')} \\\\ \\hline \\text{${h2}} & ${r2.join(' & ')} \\\\ \\hline \\end{array}$$`;
      if (t === 1) {
        const sub = this.randChoice(['mult_lin', 'is_prop', 'recipe']);
        if (sub === 'mult_lin') {
          const [pl, , pMin, pMax] = this.randChoice(items);
          const n = this.randInt(2, 6), k = this.randInt(2, 5), price = this.randInt(pMin, pMax);
          const P = n * price;
          return mk({
            title: 'Linéarité multiplicative',
            statement: `$${n}$ ${pl} coûtent $${P}$ €. Le prix est proportionnel au nombre d'articles.\n**Combien coûtent $${n * k}$ ${pl} ?**`,
            type: 'exact', answer: String(P * k),
            hint1: `$${n * k}$, c'est $${k}$ fois $${n}$.`,
            hint2: `Le prix est donc multiplié par $${k}$.`,
            solution: `$${n * k} = ${n} \\times ${k}$, donc le prix est $${P} \\times ${k} = ${P * k}$ €.`,
            _v: { k: '6P1.lin', n, P, m: n * k }
          });
        }
        if (sub === 'is_prop') {
          const coef = this.randInt(2, 12);
          const xs = this.shuffle([1, 2, 3, 4, 5, 6, 8, 10]).slice(0, 3).sort((a, b) => a - b);
          const isP = Math.random() < 0.5;
          const ys = xs.map(x => x * coef);
          if (!isP) { const i = this.randInt(0, 2); ys[i] += this.randChoice(ys[i] > 2 ? [-2, -1, 1, 2, 3] : [-1, 1, 2, 3]); }
          const prop = ys.every((y, i) => y * xs[0] === ys[0] * xs[i]);
          const q = mk({
            title: 'Reconnaître un tableau de proportionnalité',
            statement: `Ce tableau est-il un tableau de proportionnalité ?\n${table("Nombre d'articles", 'Prix (€)', xs, ys)}`,
            hint1: 'Dans un tableau de proportionnalité, on passe de la première ligne à la seconde en multipliant toujours par le même nombre.',
            hint2: `Calcule $${ys[0]} \\div ${xs[0]}$, $${ys[1]} \\div ${xs[1]}$ et $${ys[2]} \\div ${xs[2]}$.`,
            solution: prop ? `On multiplie toujours par $${coef}$ : c'est un tableau de proportionnalité.` : `Les quotients ne sont pas tous égaux (on ne multiplie pas toujours par le même nombre) : ce n'est pas un tableau de proportionnalité.`,
            skill: 'Raisonner',
            _v: { k: '6P1.isprop', xs, ys }
          });
          return this._6mcq(q, prop ? 'Oui' : 'Non', ['Oui', 'Non']);
        }
        const ing = this.randChoice([['farine', 'g'], ['sucre', 'g'], ['lait', 'mL'], ['beurre', 'g'], ['chocolat', 'g']]);
        const p = this.randChoice([2, 3, 4, 5, 6]), qty = p * this.randInt(5, 40);
        const f = this.randChoice([2, 3, 4]);
        const half = Math.random() < 0.35 && p % 2 === 0;
        const p2 = half ? p / 2 : p * f;
        return mk({
          title: 'Adapter une recette',
          statement: `Pour $${p}$ personnes, une recette demande $${qty}$ ${ing[1]} de ${ing[0]}.\n**Quelle quantité de ${ing[0]} faut-il pour $${p2}$ ${p2 > 1 ? 'personnes' : 'personne'} ?** (en ${ing[1]})`,
          type: 'exact', answer: String(qty * p2 / p),
          hint1: 'Les quantités sont proportionnelles au nombre de personnes.',
          hint2: 'Rappel : dans une situation de proportionnalité, si l\'on multiplie (ou divise) une quantité par un nombre, l\'autre est multipliée (ou divisée) par le même nombre.',
          solution: half ? `Étape 1 : $${p2} = ${p} \\div 2$ : il y a deux fois moins de personnes.\nÉtape 2 : $${qty} \\div 2 = ${qty / 2}$.\nIl faut $${qty / 2}$ ${ing[1]} de ${ing[0]}.` : `Étape 1 : $${p2} = ${p} \\times ${f}$ : il y a $${f}$ fois plus de personnes.\nÉtape 2 : $${qty} \\times ${f} = ${qty * f}$.\nIl faut $${qty * f}$ ${ing[1]} de ${ing[0]}.`,
          _v: { k: '6P1.lin', n: p, P: qty, m: p2 }
        });
      }
      if (t === 2) {
        const sub = this.randChoice(['unit', 'additive', 'percent', 'coef']);
        if (sub === 'unit') {
          const [pl, , , , uMin, uMax] = this.randChoice(items);
          const n = this.randInt(2, 9), u = this.randInt(uMin, uMax) / 10;
          let m; do { m = this.randInt(2, 12); } while (m % n === 0 || n % m === 0);
          const P = this._6r(n * u);
          return mk({
            title: 'Passage à l\'unité',
            statement: `$${n}$ ${pl} coûtent $${this._6eurTexB(P)}$ €. Le prix est proportionnel au nombre d'articles.\n**Combien coûtent $${m}$ ${pl} ?**`,
            type: 'exact', answer: this._6ans(u * m), placeholder: 'Ex : 7,2',
            hint1: 'Calcule d\'abord le prix d\'un seul article.',
            hint2: 'Rappel : passage à l\'unité : on divise le prix total par le nombre d\'articles pour obtenir le prix d\'un article.',
            solution: `Prix d'un article : $${this._6eurTexB(P)} \\div ${n} = ${this._6eurTexB(u)}$ €.\nPrix de $${m}$ articles : $${this._6eurTexB(u)} \\times ${m} = ${this._6eurTexB(u * m)}$ €.`,
            _v: { k: '6P1.lin', n, P, m }
          });
        }
        if (sub === 'additive') {
          const unit = this.randChoice([['Durée (min)', 'Distance (m)', [60, 70, 75, 80, 90, 100, 150, 200]], ['Masse (kg)', 'Prix (€)', [2, 3, 4, 5, 6]], ['Nombre de pages', 'Temps (min)', [2, 3, 4, 5, 6, 8, 10, 12, 15]]]);
          const c = this.randChoice(unit[2]);
          const a = this.randInt(2, 9);
          let b; do { b = this.randInt(2, 9); } while (b === a);
          const tx = v => this._6tex(v);
          const combos = [
            [a + b, `${a} + ${b}`, `${tx(a * c)} + ${tx(b * c)}`],
            [2 * a + b, `2 \\times ${a} + ${b}`, `2 \\times ${tx(a * c)} + ${tx(b * c)}`],
            [a + 2 * b, `${a} + 2 \\times ${b}`, `${tx(a * c)} + 2 \\times ${tx(b * c)}`]
          ];
          if (b > a && b - a !== a) combos.push([b - a, `${b} - ${a}`, `${tx(b * c)} - ${tx(a * c)}`]);
          const [cible, ex, ey] = this.randChoice(combos);
          return mk({
            title: 'Linéarité : combiner deux colonnes',
            statement: `Ce tableau est un tableau de proportionnalité. Compléter la case vide.\n${table(unit[0], unit[1], [a, b, cible], [tx(a * c), tx(b * c), '\\square'])}`,
            type: 'exact', answer: String(cible * c),
            hint1: 'Cherche comment obtenir le nombre de la case du haut à partir des deux autres nombres de la première ligne (somme, double, différence) : dans un tableau de proportionnalité, on fait le même calcul sur la deuxième ligne.',
            hint2: `Ici, $${cible} = ${ex}$.`,
            solution: `Comme $${cible} = ${ex}$, la valeur cherchée est $${ey} = ${tx(cible * c)}$.`,
            _v: { k: '6P1.lin2', a, b, c, cible }
          });
        }
        if (sub === 'percent') {
          const p = this.randChoice([10, 20, 25, 50, 75, 5, 30]);
          const N = this.randInt(2, 60) * 20;
          return mk({
            title: 'Appliquer un pourcentage',
            statement: `Calculer $${p} \\, \\%$ de $${N}$.`,
            type: 'exact', answer: this._6ans(N * p / 100),
            hint1: p === 50 ? 'Pense à une fraction simple : la moitié.' : (p === 25 ? 'Pense à une fraction simple : le quart.' : (p === 10 ? 'Pense à une fraction simple : le dixième.' : `Calcule d'abord dix pour cent (ou un pour cent) de $${N}$, puis adapte.`)),
            hint2: `Rappel : prendre $${p} \\, \\%$ d'un nombre, c'est le multiplier par ${p} puis le diviser par cent.`,
            solution: `Étape 1 : $${p} \\, \\% = \\frac{${p}}{100}$.\nÉtape 2 : $$\\frac{${p}}{100} \\times ${N} = \\frac{${p} \\times ${N}}{100} = ${this._6tex(N * p / 100)}$$\nDonc $${p} \\, \\%$ de $${N}$ vaut $${this._6tex(N * p / 100)}$.`,
            skill: 'Calculer',
            _v: { k: '6P1.percent', p, N }
          });
        }
        const eur = x => this._6eurTexB(x), num = x => this._6tex(x);
        const entiers = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
        const cx = this.randChoice([
          { h1: 'Nombre de cahiers', h2: 'Prix (€)', ks: [1.5, 2, 2.5, 3, 3.5, 4, 4.5], fmt: eur,
            intro: 'Le prix payé est proportionnel au nombre de cahiers achetés.', sens: v => `un cahier coûte $${eur(v)}$ €` },
          { h1: 'Masse de pommes (kg)', h2: 'Prix (€)', ks: [1.5, 2, 2.5, 3, 3.5], fmt: eur,
            intro: 'Le prix payé est proportionnel à la masse de pommes achetée.', sens: v => `un kilogramme de pommes coûte $${eur(v)}$ €` },
          { h1: 'Nombre de sachets', h2: 'Nombre de bonbons', ks: entiers(6, 15), fmt: num,
            intro: 'Tous les sachets contiennent le même nombre de bonbons.', sens: v => `chaque sachet contient $${num(v)}$ bonbons` },
          { h1: 'Durée de marche (h)', h2: 'Distance (km)', ks: [3, 3.5, 4, 4.5, 5], fmt: num, xs: [2, 3, 4, 5, 6],
            intro: 'Une randonneuse marche à vitesse constante.', sens: v => `la randonneuse parcourt $${num(v)}$ km en une heure` },
          { h1: "Durée d'impression (min)", h2: 'Nombre de pages', ks: entiers(4, 15), fmt: num,
            intro: 'Une imprimante imprime toujours au même rythme.', sens: v => `l'imprimante imprime $${num(v)}$ pages par minute` },
          { h1: 'Durée (min)', h2: "Volume d'eau (L)", ks: entiers(6, 15), fmt: num,
            intro: 'Un robinet coule toujours avec le même débit.', sens: v => `le robinet débite $${num(v)}$ L d'eau par minute` },
          { h1: 'Nombre de boîtes', h2: "Nombre d'œufs", ks: [6, 12], fmt: num,
            intro: "Toutes les boîtes contiennent le même nombre d'œufs.", sens: v => `chaque boîte contient $${num(v)}$ œufs` },
          { h1: 'Nombre de tours de piste', h2: 'Distance (m)', ks: [200, 250, 300, 400], fmt: num,
            intro: 'Un coureur fait plusieurs tours de la même piste.', sens: v => `un tour de piste mesure $${num(v)}$ m` }
        ]);
        const k = this.randChoice(cx.ks);
        const xs = this.shuffle(cx.xs || [2, 3, 4, 5, 6, 8, 10]).slice(0, 3).sort((a, b) => a - b);
        return mk({
          title: 'Coefficient de proportionnalité',
          statement: `${cx.intro} Ce tableau est un tableau de proportionnalité.\n${table(cx.h1, cx.h2, xs, xs.map(x => cx.fmt(x * k)))}\n**Par quel nombre multiplie-t-on chaque valeur de la première ligne pour obtenir la valeur correspondante de la seconde ?**`,
          type: 'exact', answer: this._6ans(k), placeholder: 'Ex : 2,5',
          hint1: 'Divise un nombre de la deuxième ligne par le nombre correspondant de la première ligne.',
          hint2: `Dans la première colonne : $${xs[0]} \\times \\square = ${cx.fmt(xs[0] * k)}$.`,
          solution: `$${cx.fmt(xs[0] * k)} \\div ${xs[0]} = ${this._6tex(k)}$ : le coefficient de proportionnalité est $${this._6tex(k)}$.\nAutrement dit, ${cx.sens(k)}.`,
          skill: 'Calculer',
          _v: { k: '6P1.coef', x: xs[0], y: this._6r(xs[0] * k) }
        });
      }
      if (t === 3) {
        const sub = this.randChoice(['scale', 'scale_rev', 'fourth', 'discount']);
        if (sub === 'scale') {
          const R = this.randChoice([2, 5, 10, 20, 50, 100, 250, 500]);
          const d = this.randInt(2, 15);
          const real_m = d * R;
          const doc = R <= 20 ? 'plan' : 'carte';
          const le = doc === 'plan' ? 'le plan' : 'la carte';
          return mk({
            title: 'Utiliser une échelle',
            statement: `Sur ${doc === 'plan' ? 'un plan' : 'une carte'}, l'échelle graphique indique que $1$ cm représente $${R}$ m.\n${scaleBar(R)}Deux points sont distants de $${d}$ cm sur ${le}.\n**Quelle est la distance réelle, en mètres ?**`,
            type: 'exact', answer: this._6ans(real_m),
            hint1: `Chaque centimètre sur ${le} représente la même longueur réelle : c'est une situation de proportionnalité.`,
            hint2: `$${d}$ cm, c'est $${d}$ fois $1$ cm : la distance réelle est donc $${d}$ fois plus grande que $${R}$ m.`,
            solution: `$1$ cm représente $${R}$ m, donc $${d}$ cm représentent $${d} \\times ${R}$ m $= ${this._6tex(real_m)}$ m.`,
            _v: { k: '6P1.scale', d, E: R * 100 }
          });
        }
        if (sub === 'scale_rev') {
          const R = this.randChoice([10, 20, 50, 100, 200, 500, 1000]);
          const d = this.randInt(2, 20);
          const real_m = d * R;
          const plan = R <= 50;
          const le = plan ? 'le plan' : 'la carte';
          const objets = plan ? 'Deux bâtiments' : (real_m >= 2000 ? 'Deux villages' : 'Deux carrefours');
          return mk({
            title: 'Échelle : du réel au plan',
            statement: `Sur ${plan ? 'un plan' : 'une carte'}, l'échelle graphique indique que $1$ cm représente $${this._6tex(R)}$ m.\n${scaleBar(this._6txt(R))}${objets} sont à $${this._6tex(real_m)}$ m l'un de l'autre.\n**Quelle distance les sépare sur ${le}, en centimètres ?**`,
            type: 'exact', answer: String(d),
            hint1: `Les longueurs sur ${le} et les longueurs réelles sont proportionnelles : compare la distance réelle à la longueur représentée par $1$ cm.`,
            hint2: `On cherche par quel nombre multiplier $${this._6tex(R)}$ m pour obtenir $${this._6tex(real_m)}$ m.`,
            solution: `$1$ cm représente $${this._6tex(R)}$ m, et $${this._6tex(real_m)} \\div ${this._6tex(R)} = ${d}$.\nLa distance sur ${le} est donc $${d}$ cm.`,
            _v: { k: '6P1.scalerev', real_m, E: R * 100 }
          });
        }
        if (sub === 'fourth') {
          const s = this.randChoice([
            { uMin: 6, uMax: 20, x1s: [2, 3, 4, 5, 6, 8], x2Max: 20, txt: (A, x, y) => [`Un robinet remplit $${A}$ L en $${x}$ minutes.`, `Combien de litres remplit-il en $${y}$ minutes ?`] },
            { uMin: 4, uMax: 9, x1s: [2, 3, 4, 5, 6, 8], x2Max: 20, txt: (A, x, y) => [`Une voiture consomme $${A}$ L de carburant pour $${x}$ centaines de kilomètres.`, `Combien consomme-t-elle pour $${y}$ centaines de kilomètres ?`] },
            { uMin: 12, uMax: 20, x1s: [2, 3, 4, 5], x2Max: 7, txt: (A, x, y) => [`Un cycliste roulant à vitesse constante parcourt $${A}$ km en $${x}$ heures.`, `Quelle distance parcourt-il en $${y}$ heures ?`] },
            { uMin: 2, uMax: 5, x1s: [2, 3, 4, 5, 6, 8], x2Max: 9, txt: (A, x, y) => [`$${x}$ kg de pommes coûtent $${A}$ €.`, `Combien coûtent $${y}$ kg de ces pommes ?`] }
          ]);
          const x1 = this.randChoice(s.x1s), u = this.randInt(s.uMin, s.uMax);
          let x2; do { x2 = this.randInt(3, s.x2Max); } while (x2 % x1 === 0 || x1 % x2 === 0);
          const ctx = s.txt(x1 * u, x1, x2);
          return mk({
            title: 'Calculer une valeur manquante',
            statement: `${ctx[0]} On suppose que c'est une situation de proportionnalité.\n**${ctx[1]}**`,
            type: 'exact', answer: String(u * x2),
            hint1: 'Utilise le passage à l\'unité : calcule la quantité correspondant à $1$.',
            hint2: 'Rappel : dans une situation de proportionnalité, on peut calculer la valeur correspondant à 1, puis multiplier.',
            solution: `Pour $1$ : $${x1 * u} \\div ${x1} = ${u}$. Pour $${x2}$ : $${u} \\times ${x2} = ${u * x2}$.`,
            _v: { k: '6P1.lin', n: x1, P: x1 * u, m: x2 }
          });
        }
        const p = this.randChoice([10, 20, 25, 50, 30, 15]);
        const [obj, nMin, nMax] = this.randChoice([['un vélo', 5, 30], ['un manteau', 3, 10], ['une console', 10, 25], ['un sac à dos', 1, 5], ['une paire de chaussures', 2, 8]]);
        const N = this.randInt(nMin, nMax) * 20;
        const final = N - N * p / 100;
        return mk({
          title: 'Réduction en pourcentage',
          statement: `${obj.charAt(0).toUpperCase() + obj.slice(1)} coûte $${N}$ €. Pendant les soldes, son prix baisse de $${p} \\, \\%$.\n**Quel est son nouveau prix, en euros ?**`,
          type: 'exact', answer: this._6ans(final),
          hint1: `Calcule d'abord le montant de la réduction : $${p} \\, \\%$ de $${N}$.`,
          hint2: `Rappel : nouveau prix = prix de départ − réduction ; prendre $${p} \\, \\%$ d'un nombre, c'est le multiplier par $\\frac{${p}}{100}$.`,
          solution: `Réduction : $\\frac{${p}}{100} \\times ${N} = ${this._6tex(N * p / 100)}$ €.\nNouveau prix : $${N} - ${this._6tex(N * p / 100)} = ${this._6tex(final)}$ €.`,
          _hintLeakOk: final === 100,
          _v: { k: '6P1.discount', p, N }
        });
      }
      const sub = this.randChoice(['scale_find', 'which_prop', 'offers', 'recipe_dec']);
      if (sub === 'scale_find') {
        const R = this.randChoice([0.5, 1, 2, 2.5, 5, 10, 20, 50, 100]);
        const d = this.randInt(2, 12);
        const real_m = this._6r(d * R);
        return mk({
          title: 'Défi : déterminer une échelle',
          statement: `L'échelle graphique d'un plan a été effacée. On sait seulement qu'une longueur réelle de $${this._6tex(real_m)}$ m est représentée par $${d}$ cm sur ce plan.\n**Pour refaire l'échelle graphique, quelle longueur réelle, en mètres, faut-il écrire en face de $1$ cm ?**`,
          type: 'exact', answer: this._6ans(R), placeholder: 'Ex : 2,5',
          hint1: 'Les longueurs sur le plan et les longueurs réelles sont proportionnelles : passe par la longueur réelle représentée par $1$ cm.',
          hint2: `$${d}$ cm représentent $${this._6tex(real_m)}$ m : partage cette longueur réelle en $${d}$ parts égales.`,
          solution: `$${this._6tex(real_m)} \\div ${d} = ${this._6tex(R)}$ : $1$ cm sur le plan représente $${this._6tex(R)}$ m.`,
          _v: { k: '6P1.scaleunit', d, real_m }
        });
      }
      if (sub === 'which_prop') {
        const a = this.randInt(2, 9), b = this.randInt(10, 15), c = this.randInt(2, 9);
        const props = [
          `Le prix payé pour des baguettes à $${this._6eurTexB(a / 10 + 1)}$ € l'une et le nombre de baguettes achetées.`,
          `Le périmètre d'un carré et la longueur de son côté.`,
          `La distance parcourue à la vitesse constante de $${b * 5}$ km/h et la durée du trajet.`,
          `La masse totale de plusieurs sacs de riz identiques et le nombre de sacs.`,
          `La quantité de farine et le nombre de crêpes, en suivant toujours la même recette.`,
          `Le nombre de tickets de bus achetés au tarif unique de $${this._6eurTexB(c / 10 + 1)}$ € et le prix payé.`,
          `Le nombre de tours de piste de $${b * 20}$ m effectués et la distance parcourue.`,
          `La quantité d'essence achetée à prix fixe par litre et le prix payé.`
        ];
        const nonProps = [
          `La taille d'un enfant et son âge.`,
          `L'aire d'un carré et la longueur de son côté.`,
          `Le prix d'un taxi avec une prise en charge de $${a}$ € puis $${this._6eurTexB(c / 10 + 1)}$ € par km, et la distance parcourue.`,
          `La température extérieure et l'heure de la journée.`,
          `Le nombre de buts marqués par une équipe et le nombre de matchs joués.`,
          `La masse d'une personne et sa taille.`,
          `Le prix d'un abonnement de $${b}$ € par mois plus $${a}$ € par séance, et le nombre de séances.`,
          `La pointure d'un élève et son âge.`,
          `Le prix mensuel d'un forfait téléphonique illimité à $${b}$ € et le nombre d'appels passés dans le mois.`
        ];
        const neg = Math.random() < 0.3;
        const nom = this.randChoice(['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan', 'Lina', 'Tom']);
        const intro = this.randChoice(['', 'Dans chaque situation, on étudie deux grandeurs.\n', 'Pour chaque situation, demande-toi si doubler une grandeur double l\'autre.\n',
          `Pour un exposé, ${nom} a relevé quatre situations où deux grandeurs varient ensemble.\n`, `${nom} doit classer des situations en deux groupes : proportionnalité ou non.\n`]);
        const correct = this.randChoice(neg ? nonProps : props);
        const q = mk({
          title: 'Défi : reconnaître la proportionnalité',
          statement: intro + (neg ? 'Parmi ces situations, laquelle **ne relève pas** de la proportionnalité ?' : this.randChoice(['Parmi ces situations, laquelle relève de la **proportionnalité** ?', 'Dans laquelle de ces situations les deux grandeurs sont-elles **proportionnelles** ?'])),
          hint1: 'Deux grandeurs sont proportionnelles si l\'on passe de l\'une à l\'autre en multipliant toujours par le même nombre.',
          hint2: 'Si l\'on double l\'une, l\'autre doit doubler aussi.',
          solution: neg
            ? `La situation non proportionnelle est : ${correct}\nDoubler une des grandeurs ne double pas l'autre. Dans les autres situations, on passe d'une grandeur à l'autre en multipliant toujours par le même nombre.`
            : `La situation proportionnelle est : ${correct}\nDans les autres situations, doubler une grandeur ne double pas l'autre.`,
          skill: 'Raisonner',
          _v: { k: '6P1.which', correct }
        });
        return this._6mcq(q, correct, this.shuffle(neg ? props : nonProps).slice(0, 3));
      }
      if (sub === 'offers') {
        const n1 = this.randChoice([2, 3, 4, 5]), n2 = this.randChoice([6, 8, 10, 12]);
        const [prod, uMin, uMax] = this.randChoice([['yaourts', 3, 9], ['briques de jus', 6, 18], ['boîtes de thon', 12, 35], ['paquets de mouchoirs', 5, 20]]);
        const u1 = this.randInt(uMin, uMax) / 10;
        let u2 = this.randInt(uMin, uMax) / 10;
        if (Math.random() < 0.2) u2 = u1;
        const P1 = this._6r(n1 * u1), P2 = this._6r(n2 * u2);
        const correct = u1 < u2 ? 'Offre A' : (u1 > u2 ? 'Offre B' : 'Les deux offres se valent');
        const q = mk({
          title: 'Défi : comparer deux offres',
          statement: `Au supermarché :\n• **Offre A** : $${n1}$ ${prod} pour $${this._6eurTexB(P1)}$ € ;\n• **Offre B** : $${n2}$ ${prod} pour $${this._6eurTexB(P2)}$ €.\n**Quelle offre est la plus avantageuse ?**`,
          hint1: 'Calcule le prix d\'un article dans chaque offre.',
          hint2: 'Rappel : pour comparer deux offres, on compare les prix pour une même quantité, par exemple le prix d\'un seul article.',
          solution: `Offre A : $${this._6eurTexB(P1)} \\div ${n1} = ${this._6eurTexB(u1)}$ € l'article. Offre B : $${this._6eurTexB(P2)} \\div ${n2} = ${this._6eurTexB(u2)}$ € l'article.\nRéponse : ${correct}.`,
          skill: 'Raisonner',
          _v: { k: '6P1.offers', n1, P1, n2, P2 }
        });
        return this._6mcq(q, correct, ['Offre A', 'Offre B', 'Les deux offres se valent']);
      }
      const p = this.randChoice([4, 6, 8]);
      const g = this.randChoice([25, 30, 40, 50, 60, 75]), bb = this.randChoice([10, 15, 20, 25]);
      let nF, nB;
      do { nF = this.randInt(5, 15); nB = this.randInt(5, 15); } while (nF === nB || nF === p || nB === p);
      const FA = g * nF, BA = bb * nB, rep = Math.min(nF, nB);
      return mk({
        title: 'Défi : recette et ingrédient limitant',
        statement: `Pour $${p}$ personnes, une recette demande $${this._6tex(p * g)}$ g de farine et $${this._6tex(p * bb)}$ g de beurre. Les quantités sont proportionnelles au nombre de personnes.\nIl reste $${this._6tex(FA)}$ g de farine et $${this._6tex(BA)}$ g de beurre.\n**Pour combien de personnes au maximum peut-on préparer la recette ?**`,
        type: 'exact', answer: String(rep), placeholder: 'Ex : 9',
        hint1: 'Calcule la quantité de chaque ingrédient pour une seule personne, puis le nombre de personnes que permet chaque stock : c\'est l\'ingrédient qui manque en premier qui fixe le maximum.',
        hint2: `Ici, pour une personne il faut $${this._6tex(p * g)} \\div ${p}$ g de farine et $${this._6tex(p * bb)} \\div ${p}$ g de beurre.`,
        solution: `Pour $1$ personne : $${this._6tex(p * g)} \\div ${p} = ${g}$ g de farine et $${this._6tex(p * bb)} \\div ${p} = ${bb}$ g de beurre.\nFarine : $${this._6tex(FA)} \\div ${g} = ${nF}$ personnes. Beurre : $${this._6tex(BA)} \\div ${bb} = ${nB}$ personnes.\nC'est ${nF < nB ? 'la farine' : 'le beurre'} qui limite : on peut préparer la recette pour $${rep}$ personnes au maximum.`,
        skill: 'Raisonner',
        _v: { k: '6P1.limit', p, F: p * g, B: p * bb, FA, BA }
      });
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6P1'];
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
const F = (n, d) => `\\frac{${n}}{${d}}`;
const mk = (id, t, o) => {
    const q = Object.assign({ chapterId: id, tier: t, skill: 'Calculer' }, o);
    if (t === 4 && q.title && !/^Défi/.test(q.title)) q.title = `Défi : ${q.title}`;
    if (q.type === 'exact' && !q.placeholder) q.placeholder = 'Ex : 12';
    return q;
  };
const dur = m => { const h = Math.floor(m / 60), r = m % 60; return h ? (r ? `${h} h ${r} min` : `${h} h`) : `${r} min`; };
const table = (h1, h2, r1, r2) => `$$\\begin{array}{|l|${r1.map(() => 'c').join('|')}|}\\hline \\text{${h1}} & ${r1.join(' & ')} \\\\ \\hline \\text{${h2}} & ${r2.join(' & ')} \\\\ \\hline \\end{array}$$`;
G._6X_origWeight('6P1', 1, 3);
G._6X_add('6P1', 1, function () {
    const k = this.randInt(2, 9);
    const xs = this.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 10]).slice(0, 3).sort((a, b) => a - b);
    const ys = xs.map(x => x * k);
    const i = this.randInt(1, 2), row = Math.random() < 0.7 ? 'y' : 'x';
    const ctx = this.randChoice([['Nombre de paquets', 'Nombre de biscuits'], ['Nombre de tours de piste', 'Distance (hm)'], ['Nombre de boîtes', 'Nombre d\'œufs'], ['Nombre de tickets', 'Prix (€)']]);
    const r1 = xs.map((x, j) => (row === 'x' && j === i ? '\\square' : x));
    const r2 = ys.map((y, j) => (row === 'y' && j === i ? '\\square' : y));
    const j0 = i === 1 ? 0 : 1;
    const ans = row === 'y' ? ys[i] : xs[i];
    return mk('6P1', 1, {
      title: 'Compléter un tableau de proportionnalité',
      statement: `Ce tableau est un tableau de proportionnalité. **Quel nombre faut-il écrire dans la case ?**\n${table(ctx[0], ctx[1], r1, r2)}`,
      type: 'exact', answer: String(ans),
      hint1: 'Utilise une colonne complète pour trouver par quel nombre on multiplie la première ligne.',
      hint2: 'Dans un tableau de proportionnalité, on passe de la première ligne à la deuxième en multipliant toujours par le même nombre : le coefficient de proportionnalité.',
      solution: `Étape 1 : dans la colonne complète, $${ys[j0]} \\div ${xs[j0]} = ${k}$ : le coefficient de proportionnalité est $${k}$.\nÉtape 2 : ${row === 'y' ? `$${xs[i]} \\times ${k} = ${ys[i]}$` : `on cherche le nombre qui, multiplié par $${k}$, donne $${ys[i]}$ : $${ys[i]} \\div ${k} = ${xs[i]}$`}.\nLe nombre manquant est $${ans}$.`,
      skill: 'Calculer',
      _v: { k: '6P1.tab', r1: r1.map(v => (v === '\\square' ? null : v)), r2: r2.map(v => (v === '\\square' ? null : v)) }
    });
  });
G._6X_add('6P1', 1, function () {
    const p = this.randChoice([10, 25, 50]);
    const pas = p === 25 ? 4 : (p === 50 ? 2 : 10);
    const [obj, pMax] = this.randChoice([['Un pull', 60], ['Un jeu de société', 60], ['Une lampe', 80], ['Un ballon', 40], ['Un livre', 30]]);
    const N = pas * this.randInt(Math.ceil(8 / pas), Math.floor(pMax / pas));
    const how = p === 50 ? 'la moitié' : (p === 25 ? 'le quart' : 'le dixième');
    const div = p === 50 ? 2 : (p === 25 ? 4 : 10);
    return mk('6P1', 1, {
      title: 'Pourcentage simple',
      statement: `${obj} coûte $${N}$ €. Le magasin accorde une réduction de $${p} \\, \\%$.\n**Quel est le montant de la réduction, en euros ?**`,
      type: 'exact', answer: String(N / div),
      hint1: `$${p} \\, \\%$ correspond à une fraction simple du prix : laquelle ?`,
      hint2: `Rappel : $${p} \\, \\% = ${F(p, 100)}$ ; un pourcentage est une fraction de dénominateur cent, que l'on peut souvent simplifier.`,
      solution: `Étape 1 : $${p} \\, \\% = ${F(p, 100)}$, c'est ${how}.\nÉtape 2 : $${N} \\div ${div} = ${N / div}$.\nLa réduction est de $${N / div}$ €.`,
      _v: { k: '6P1.pctsimple', p, N }
    });
  });
G._6X_add('6P1', 1, function () {
    const it = this.randChoice([['cahiers', 'cahiers', 2, 5], ['sandwichs', 'sandwichs', 4, 8], ['tickets de bus', 'tickets', 2, 3], ['places de musée', 'places', 6, 12]]);
    const u = this.randInt(it[2], it[3]), a = this.randInt(2, 5);
    let b; do { b = this.randInt(2, 7); } while (b === a);
    return mk('6P1', 1, {
      title: 'Linéarité additive',
      statement: `Le prix est proportionnel au nombre d'articles.\n• $${a}$ ${it[0]} coûtent $${a * u}$ €.\n• $${b}$ ${it[0]} coûtent $${b * u}$ €.\n**Combien coûtent $${a + b}$ ${it[1]} ?**`,
      type: 'exact', answer: String((a + b) * u),
      hint1: `Remarque que $${a + b} = ${a} + ${b}$.`,
      hint2: 'Dans une situation de proportionnalité, à la somme de deux quantités correspond la somme des prix.',
      solution: `Étape 1 : $${a + b}$ ${it[1]}, c'est $${a}$ ${it[1]} et $${b}$ ${it[1]}.\nÉtape 2 : le prix est donc $${a * u} + ${b * u} = ${(a + b) * u}$ €.\n$${a + b}$ ${it[1]} coûtent $${(a + b) * u}$ €.`,
      skill: 'Résoudre',
      _v: { k: '6P1.addlin', a, A: a * u, b, B: b * u }
    });
  });
G._6X_add('6P1', 1, function () {
    const c = this.randChoice([
      { a: 'places de concert', b: '€', min: 12, max: 30, txt: 'Le prix payé est proportionnel au nombre de places achetées.', g: 'Le prix' },
      { a: 'cahiers', b: '€', min: 2, max: 5, txt: 'Le prix payé est proportionnel au nombre de cahiers achetés.', g: 'Le prix' },
      { a: 'kg de pommes', b: '€', min: 2, max: 5, txt: 'Le prix payé est proportionnel à la masse de pommes achetée.', g: 'Le prix' },
      { a: 'sachets', b: 'bonbons', min: 6, max: 15, txt: 'Tous les sachets contiennent le même nombre de bonbons.', g: 'Le nombre de bonbons' },
      { a: 'h de marche', b: 'km', min: 3, max: 5, txt: 'Une randonneuse marche à vitesse constante.', g: 'La distance', e: 'e' },
      { a: 'min', b: 'L d\'eau', min: 6, max: 15, txt: 'Un robinet coule toujours avec le même débit.', g: 'Le volume d\'eau' }
    ]);
    const u = this.randInt(c.min, c.max), n = this.randInt(2, 5), k = this.randInt(2, 5);
    const inverse = Math.random() < 0.35;
    const n1 = inverse ? n * k : n, n2 = inverse ? n : n * k, v1 = n1 * u, v2 = n2 * u;
    const fleche = Math.random() < 0.5;
    const note = (x, y) => (fleche ? `$${x}$ ${c.a} $\\longrightarrow$ $${y}$ ${c.b}` : `($${x}$ ${c.a} ; $${y}$ ${c.b})`);
    return mk('6P1', 1, {
      title: fleche ? 'Compléter une notation avec une flèche' : 'Compléter une notation avec des parenthèses',
      statement: `${c.txt} On a noté :\n${note(n1, v1)}.\n**Quel nombre faut-il écrire à la place du carré ?** ${note(n2, '\\square')}.`,
      type: 'exact', answer: String(v2), placeholder: 'Ex : 45',
      hint1: inverse ? `Compare d'abord les valeurs de la première grandeur : $${n1}$, c'est combien de fois $${n2}$ ?` : `Compare d'abord les valeurs de la première grandeur : $${n2}$, c'est combien de fois $${n1}$ ?`,
      hint2: `${c.g} est ${inverse ? 'divisé' : 'multiplié'}${c.e || ''} par ce même nombre.`,
      solution: inverse
        ? `$${n2} = ${n1} \\div ${k}$ : on divise par $${k}$, donc on divise aussi la seconde grandeur par $${k}$ : $${v1} \\div ${k} = ${v2}$.\nOn peut écrire : ${note(n2, v2)}.`
        : `$${n2} = ${n1} \\times ${k}$ : on multiplie par $${k}$, donc on multiplie aussi la seconde grandeur par $${k}$ : $${v1} \\times ${k} = ${v2}$.\nOn peut écrire : ${note(n2, v2)}.`,
      skill: 'Représenter',
      _v: { k: '6P1.lin', n: n1, P: v1, m: n2 }
    });
  });
G._6X_origWeight('6P1', 2, 4);
G._6X_add('6P1', 2, function () {
    const ctx = this.randChoice([['Une classe compte', 'élèves', 'sont demi-pensionnaires', 'd\'élèves demi-pensionnaires', [20, 25]], ['Un collège compte', 'élèves', 'sont demi-pensionnaires', 'd\'élèves demi-pensionnaires', [200, 300, 400, 500]], ['Une salle de concert contient', 'places', 'sont occupées', 'de places occupées', [200, 300, 400, 500]], ['Un verger compte', 'arbres', 'sont des pommiers', 'de pommiers', [20, 25, 50, 200, 300]]]);
    const N = this.randChoice(ctx[4]);
    let p; do { p = this.randChoice([10, 20, 25, 30, 40, 50, 60, 75, 80, 90]); } while ((N * p) % 100 !== 0);
    const M = N * p / 100;
    return mk('6P1', 2, {
      title: 'Exprimer une proportion en pourcentage',
      statement: `${ctx[0]} $${N}$ ${ctx[1]}, dont $${M}$ ${ctx[2]}.\n**Quel est le pourcentage ${ctx[3]} ?** (donner le nombre seul, sans le symbole %)`,
      type: 'exact', answer: String(p), placeholder: 'Ex : 35',
      hint1: `Cherche combien cela représenterait sur $100$ ${ctx[1]} (et non sur $${N}$).`,
      hint2: 'Un pourcentage est une proportion exprimée sur 100 : $p \\, \\%$ signifie $p$ sur $100$.',
      solution: `Étape 1 : la proportion est $${F(M, N)}$.\nÉtape 2 : on cherche une fraction égale de dénominateur $100$ : ${N > 100 ? `$${F(M, N)} = ${F(`${M} \\div ${N / 100}`, `${N} \\div ${N / 100}`)}` : `$${F(M, N)} = ${F(`${M} \\times ${100 / N}`, `${N} \\times ${100 / N}`)}`} = ${F(p, 100)}$.\nLe pourcentage est $${p} \\, \\%$.`,
      skill: 'Calculer',
      _v: { k: '6P1.pctfind', N, M }
    });
  });
G._6X_origWeight('6P1', 3, 4);
G._6X_add('6P1', 3, function () {
    const p = this.randChoice([5, 10, 15, 20, 25, 50]);
    const [obj, nMin, nMax] = this.randChoice([['de l\'abonnement de transport', 2, 12], ['de la cotisation au club de sport', 3, 15], ['du loyer d\'un garage', 3, 8], ['de l\'abonnement à la médiathèque', 1, 3]]);
    const N = this.randInt(nMin, nMax) * 20;
    const inc = N * p / 100;
    return mk('6P1', 3, {
      title: 'Augmentation en pourcentage',
      statement: `Le prix ${obj}, qui était de $${N}$ €, augmente de $${p} \\, \\%$.\n**Quel est le nouveau prix, en euros ?**`,
      type: 'exact', answer: this._6ans(N + inc), placeholder: 'Ex : 46',
      hint1: 'Calcule d\'abord le montant de l\'augmentation, puis ajoute-le au prix de départ.',
      hint2: `Rappel : prendre $${p} \\, \\%$ d'un nombre, c'est le multiplier par $${p}$ puis diviser le résultat par cent.`,
      solution: `Étape 1 : augmentation : $${F(p, 100)} \\times ${N} = ${this._6tex(inc)}$ €.\nÉtape 2 : nouveau prix : $${N} + ${this._6tex(inc)} = ${this._6tex(N + inc)}$ €.\nLe nouveau prix est $${this._6tex(N + inc)}$ €.`,
      _v: { k: '6P1.pctinc', p, N }
    });
  });
G._6X_add('6P1', 3, function () {
    const p = this.randChoice([2, 4, 6]), g = this.randChoice([25, 30, 40, 50, 60, 75]);
    let n2; do { n2 = this.randInt(3, 15); } while (n2 === p || n2 % p === 0);
    const q = p * g, Q = n2 * g;
    const ing = this.randChoice(['farine', 'sucre', 'riz', 'chocolat']);
    return mk('6P1', 3, {
      title: 'Recette : nombre de personnes',
      statement: `Une recette pour $${p}$ personnes demande $${q}$ g de ${ing}. On utilise $${this._6tex(Q)}$ g de ${ing} en respectant les proportions.\n**Pour combien de personnes prépare-t-on la recette ?**`,
      type: 'exact', answer: String(n2), placeholder: 'Ex : 9',
      hint1: 'Calcule d\'abord la masse nécessaire pour une seule personne.',
      hint2: 'Passage à l\'unité : dans une situation de proportionnalité, on calcule d\'abord la valeur correspondant à 1.',
      solution: `Étape 1 : pour $1$ personne : $${q} \\div ${p} = ${g}$ g de ${ing}.\nÉtape 2 : nombre de personnes : $${this._6tex(Q)} \\div ${g} = ${n2}$.\nOn prépare la recette pour $${n2}$ personnes.`,
      _v: { k: '6P1.recipeinv', p, q, Q }
    });
  });
G._6X_origWeight('6P1', 4, 4);
G._6X_add('6P1', 4, function () {
    const base = this.randChoice([10, 15, 20]);
    const [veh, verbe, il, vMin, vMax] = this.randChoice([['Un train', 'roule', 'il', 90, 180], ['Un car', 'roule', 'il', 60, 90], ['Une voiture', 'roule', 'elle', 60, 120], ['Un bateau', 'navigue', 'il', 15, 45]]);
    const dd = this.randInt(Math.ceil(vMin * base / 60), Math.floor(vMax * base / 60));
    const i = this.randInt(2, 4);
    let j; do { j = this.randInt(4, 10); } while (j === i || j % i === 0);
    const m1 = base * i, m2 = base * j;
    return mk('6P1', 4, {
      title: 'Vitesse constante et durées',
      statement: `${veh} ${verbe} à vitesse constante. ${il === 'il' ? 'Il' : 'Elle'} parcourt $${dd * i}$ km en ${dur(m1)}.\n**Quelle distance parcourt-${il} en ${dur(m2)}, en km ?**`,
      type: 'exact', answer: String(dd * j), placeholder: 'Ex : 105',
      hint1: 'Convertis les deux durées en minutes, puis cherche une durée « simple » contenue un nombre entier de fois dans chacune.',
      hint2: 'À vitesse constante, la distance parcourue est proportionnelle à la durée du trajet.',
      solution: `Étape 1 : exprimées en minutes, les deux durées sont $${m1}$ min et $${m2}$ min.\nÉtape 2 : en $${base}$ min, ${il} parcourt $${dd * i} \\div ${i} = ${dd}$ km (car $${m1} = ${i} \\times ${base}$).\nÉtape 3 : $${m2} = ${j} \\times ${base}$, donc ${il} parcourt $${j} \\times ${dd} = ${dd * j}$ km.\nEn ${dur(m2)}, ${il} parcourt $${dd * j}$ km.`,
      skill: 'Résoudre',
      _v: { k: '6P1.speed', D: dd * i, m1, m2 }
    });
  });
G._6X_add('6P1', 4, function () {
    const step = { 20: 5, 25: 4, 50: 2 };
    let n1, n2, p1, p2, a1, a2;
    do {
      n1 = this.randChoice([20, 25, 50]); n2 = this.randChoice([20, 25, 50]);
      p1 = step[n1] * this.randInt(Math.ceil(20 / step[n1]), Math.floor(90 / step[n1]));
      p2 = step[n2] * this.randInt(Math.ceil(20 / step[n2]), Math.floor(90 / step[n2]));
      a1 = n1 * p1 / 100; a2 = n2 * p2 / 100;
    } while (p1 === p2 || n1 === n2 || (a1 > a2) === (p1 > p2) && Math.random() < 0.6);
    return mk('6P1', 4, {
      title: 'Comparer deux proportions',
      statement: `Dans le club A, $${a1}$ adhérents sur $${n1}$ participent à un tournoi. Dans le club B, ce sont $${a2}$ adhérents sur $${n2}$.\n**Quel est le plus grand des deux pourcentages d'adhérents participant à un tournoi ?** (donner le nombre seul)`,
      type: 'exact', answer: String(Math.max(p1, p2)), placeholder: 'Ex : 64',
      hint1: 'Les effectifs des clubs sont différents : compare des proportions, pas des nombres d\'adhérents. Exprime chacune sur 100.',
      hint2: 'Un pourcentage est une fraction de dénominateur 100 ; on obtient une fraction égale en multipliant numérateur et dénominateur par un même nombre.',
      solution: `Étape 1 : club A : $${F(a1, n1)} = ${F(`${a1} \\times ${100 / n1}`, `${n1} \\times ${100 / n1}`)} = ${F(p1, 100)}$, soit $${p1} \\, \\%$.\nÉtape 2 : club B : $${F(a2, n2)} = ${F(`${a2} \\times ${100 / n2}`, `${n2} \\times ${100 / n2}`)} = ${F(p2, 100)}$, soit $${p2} \\, \\%$.\nLe plus grand pourcentage est $${Math.max(p1, p2)} \\, \\%$ (club ${p1 > p2 ? 'A' : 'B'})${a1 !== a2 && (a1 > a2) !== (p1 > p2) ? ', alors que ce club compte moins de participants' : ''}.`,
      skill: 'Raisonner',
      _v: { k: '6P1.pctcmp', a1, n1, a2, n2 }
    });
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
erreur_6P1() {
      const p = rnd(2, 7), a = rnd(2, 5), k = rnd(1, 4, [p]), b = a + k;
      const [obj, unit] = pick([['cahiers', '€'], ['croissants', '€'], ['mètres de ruban', '€']]);
      return {
        type: 'relations', sujet: 'proportionnalité', intro: `$${a}$ ${obj} coûtent $${a * p}$ ${unit}, et le prix est proportionnel à la quantité. ${nom()} cherche le prix de $${b}$ ${obj}.`, fausse: 2,
        lignes: [`$${b} = ${a} + ${k}$`, { t: `Il y a $${k}$ ${k > 1 ? obj : obj.replace(/s( |$)/, '$1')} de plus, donc le prix augmente de $${k}$ ${unit}.`, c: `${k} = ${k * p}` }, { t: `$${b}$ ${obj} coûtent $${a * p} + ${k} = ${a * p + k}$ ${unit}.`, c: `${a * p + k} = ${b * p}` }],
        pourquoi: `Chaque unité en plus ajoute le **prix d'une unité**, ici $${a * p} \\div ${a} = ${p}$ ${unit}, et non $1$ ${unit}.`,
        correction: `$${a * p} \\div ${a} = ${p}$, puis $${b} \\times ${p} = ${b * p}$ ${unit}.`,
        demande: `Combien coûtent $${b}$ ${obj}, en euros ?`, reponse: b * p, cible: `${b}*${p}`,
        indice: 'Combien coûte une seule unité ?', indice2: 'Dans une situation de proportionnalité, on passe d\'une ligne à l\'autre en multipliant.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const euro = (x) => (Number.isInteger(x) ? String(x) : x.toFixed(2).replace('.', '{,}'));
const comparer = (o) => ({
    type: 'exact', title: 'Comparer deux méthodes', skill: 'Choisir une méthode adaptée',
    statement: `${o.sujet} Léa et Tom trouvent le même résultat par deux méthodes justes.\n\n**Méthode de Léa.** ${o.lea}\n\n**Méthode de Tom.** ${o.tom}\n\n**Quel nombre se cache derrière $\\square$ ?**${o.format ? `\n\n*${o.format}*` : ''}`,
    answer: o.answer, hint1: o.indice1, hint2: o.indice2,
    solution: `${o.solution}\n\n**Quelle méthode choisir ?** ${o.choix}`
  });
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_6P1(tier) {
      if (tier > 3) return null;
      const n = rnd(2, 6), k = rnd(2, 5), u = tier === 1 ? rnd(2, 9) : pick([1.5, 2.5, 3.5, 4.5]), P = n * u;
      return comparer({
        sujet: `$${n}$ cahiers identiques coûtent $${euro(P)}$ €. On cherche le prix de $${n * k}$ cahiers.`,
        lea: `Elle calcule le prix d'un cahier : $${euro(P)} \\div ${n} = ${euro(u)}$, puis $${n * k} \\times ${euro(u)} = ${euro(P * k)}$. Le prix est $${euro(P * k)}$ €.`,
        tom: `Il remarque que $${n * k} = ${n} \\times \\square$. Il multiplie donc $${euro(P)}$ par ce nombre et trouve $${euro(P * k)}$ €.`,
        answer: String(k), indice1: `Combien de fois $${n}$ cahiers y a-t-il dans $${n * k}$ cahiers ?`, indice2: `Calcule $${n * k} \\div ${n}$.`,
        solution: `$${n * k} \\div ${n} = ${k}$ : il y a $${k}$ fois plus de cahiers, donc le prix est $${k}$ fois plus grand. $${euro(P)} \\times ${k} = ${euro(P * k)}$.`,
        choix: 'Si l\'on passe d\'une quantité à l\'autre par un nombre entier simple, on multiplie directement. Sinon, le retour à l\'unité marche toujours.'
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6P1"] = "e3afbc";

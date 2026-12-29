/**
 * 1TC1 (Première, maths hors spécialité : proportions, pourcentages et évolutions) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/1TC1.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, txt, frac, rep, IRR, exo, multi } = G.atelier;
  const { C, fig, rect, L, T } = G.atelierFigures;
  const R = (x, k = 6) => +x.toFixed(k); // efface les restes du calcul en virgule flottante
  const pc = (x) => `${nb(R(x))}\\,\\%`;
  const sg = (x) => `${x > 0 ? '+' : '-'}${pc(Math.abs(x))}`;
  const cm = (t) => R(1 + t / 100);
  const evol = (t) => `${t > 0 ? 'une hausse' : 'une baisse'} de $${pc(Math.abs(t))}$`;
  const TAUX = '\n\n*Saisir le taux en pourcentage, sans le symbole %, précédé du signe « - » pour une baisse (par exemple -12,5).*';
  const PART = '\n\n*Saisir le pourcentage sans le symbole %.*';
  const decimales = (x, k) => Math.abs(x * 10 ** k - Math.round(x * 10 ** k)) < 1e-7;

  /** Valeur d'un choix de QCM : « $+4\,\%$ », « $49{,}28$ € » */
  const lu = (t) => { const m = String(t).replace(/\$|\\,|\\%|%|€|\s/g, '').replace(/\{,\}|,/g, '.'); return /^[+-]?\d+(\.\d+)?$/.test(m) ? Number(m) : null; };
  /** Erreurs [valeur, message] : pour une réponse écrite comme pour un choix de QCM */
  const range = (q, o, E) => E.filter(([v]) => v !== null && Number.isFinite(v)).flatMap(([v, m]) => (q.options
    ? q.options.filter((t) => lu(t) !== null && Math.abs(lu(t) - v) < 0.006).map((t) => ({ a: t, m }))
    : [{ a: R(v) === 0 ? '0' : o.decimal(R(v), 6), m }]));
  /** Une même valeur fausse garde seulement la première explication */
  const uniques = (E) => E.filter(([v], i) => !E.slice(0, i).some(([w]) => w !== null && v !== null && Math.abs(w - v) < 1e-6));
  const description = (q) => ((q.statement.match(/aria-label="([^"]*)"/) || [])[1] || '').replace(/−/g, '-');
  const sansFigure = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
  /** Taux signés cités dans l'énoncé : « augmente de 20 % », « une baisse de 10 % », « $-20\,\%$ » */
  const tauxLus = (s) => [...s.matchAll(/(augment[a-zé]*|hausse|baiss[a-zé]*) de \$([\d{},]+)\\,\\%\$|\$([+-])([\d{},]+)\\,\\%\$/g)]
    .map((m) => (/^bais/.test(m[1] || '') || m[3] === '-' ? -1 : 1) * Number((m[2] || m[4]).replace('{,}', '.')));

  const M = {
    somme: 'Tu as additionné les taux. Le second pourcentage porte sur une valeur qui a déjà changé : on multiplie les coefficients multiplicateurs.',
    cm100: 'C\'est la valeur finale en pourcentage de la valeur de départ. Le taux d\'évolution compare cette valeur à $100\\,\\%$.',
    produit: 'Refais le produit des coefficients : une hausse part de $1$ et ajoute, une baisse part de $1$ et retire.',
    oppose: 'Tu as pris le taux opposé. Il porterait sur une valeur différente de celle du départ : essaie avec un prix de $100$ €.'
  };

  Object.assign(G, {
    fautes_1TC1(q, o) {
      const s = sansFigure(q), N = o.nombres(s), T0 = tauxLus(s), F = (E) => range(q, o, E);
      switch (q.title) {
        case 'Pourcentage d\'une quantité': {
          const [t, n] = N;
          return F([[n * t / 10, 'La virgule est mal placée : un pourcentage compte des centièmes, pas des dixièmes.'], [n - n * t / 100, 'C\'est ce qu\'on obtient en retirant ce pourcentage de la quantité. On demande seulement la valeur du pourcentage.'],
            [n + n * t / 100, 'C\'est ce qu\'on obtient en ajoutant ce pourcentage à la quantité. On demande seulement la valeur du pourcentage.'], [n / t, `Tu as divisé par $${t}$. Un pourcentage n'est pas un diviseur : il compte des centièmes de la quantité.`], [n * t, 'Tu as multiplié sans diviser par $100$ : le résultat ne peut pas dépasser la quantité de départ.']]);
        }
        case 'Coefficient multiplicateur': case 'Coefficient d\'une baisse': {
          const k = Number(((s.match(/multipliée? par \$([\d{},]+)\$\. Quel est le taux/) || [])[1] || '').replace('{,}', '.'));
          if (k) return F([[(1 - k) * 100, 'Compare le coefficient à $1$ : au-dessus de $1$, c\'est une hausse ; en dessous, une baisse.'], [100 * k, M.cm100], [k, 'C\'est le coefficient donné par l\'énoncé. On demande le taux, en pourcentage.'], [k - 1, 'C\'est le taux en écriture décimale. On le demande en pourcentage.'], [10 * (k - 1), 'La virgule est mal placée : pour cent veut dire « sur cent », on compte en centièmes.'], [10 * k, 'La virgule est mal placée, et il faut comparer le coefficient à $1$.']]);
          const t = T0[0], u = Math.abs(t);
          return F([[1 - t / 100, `Ce coefficient correspond à ${evol(-t)}. Relis le sens de l'évolution dans l'énoncé.`],
            [u / 100, t > 0 ? 'C\'est la part qu\'on ajoute. Il manque la valeur de départ, qui compte pour $1$.' : 'C\'est la part qu\'on enlève. Le coefficient donne la part qui reste.'],
            [1 + t / 10, 'Tu as compté le pourcentage en dixièmes. Pour cent veut dire « sur cent » : on compte en centièmes.'], [u, 'Pour cent veut dire « sur cent » : écris d\'abord le taux en centièmes, puis tiens compte de la valeur de départ.'],
            [u / 10, 'Pour cent veut dire « sur cent » : écris d\'abord le taux en centièmes, puis tiens compte de la valeur de départ.']]);
        }
        case 'Proportion d\'une proportion': {
          const [a, b] = N, p = a * b / 100;
          return F([[b, 'C\'est la proportion dans le petit groupe seulement. On demande une proportion de la population entière.'], [a, 'C\'est la proportion du premier groupe. On n\'en garde qu\'une partie.'],
            [a + b, 'Tu as additionné. On prend un pourcentage **d\'un** pourcentage : les proportions se multiplient.'], [Math.abs(a - b), 'Tu as soustrait. On prend un pourcentage **d\'un** pourcentage : les proportions se multiplient.'],
            [p / 10, 'La virgule est mal placée : multiplie les deux proportions en écriture décimale, puis passe en pourcentage.'], [a * b, 'Un pourcentage de plus de $100\\,\\%$ est impossible ici. Écris d\'abord les deux proportions en décimal.'], [100 - p, 'C\'est la proportion de tous les autres. Relis la question.'], [b / a * 100, 'Tu as divisé une proportion par l\'autre. On prend une partie **d\'une** partie : les proportions se multiplient.']]);
        }
        case 'Retrouver la valeur initiale': case 'Prix avant augmentation': {
          const t = T0[0], v = N.filter((x) => x !== Math.abs(t)).concat(N)[0];
          return F([[v * cm(-t), `Tu as appliqué ${evol(-t)} à la valeur finale. Le pourcentage de l'énoncé portait sur la valeur de départ, pas sur celle-ci.`],
            [v * cm(t), 'Tu as appliqué l\'évolution une deuxième fois. La valeur donnée est déjà celle d\'après l\'évolution : on revient en arrière.'], [v - t, 'Un pourcentage n\'est pas un nombre d\'unités : on ne peut ni l\'ajouter ni le retirer tel quel.'],
            [v / Math.abs(t / 100), `La valeur finale ne représente pas $${pc(Math.abs(t))}$ du départ. Quel pourcentage du départ représente-t-elle ?`], [56 === v && t === 12 ? 44 : null, 'Un pourcentage n\'est pas un nombre d\'euros : on ne peut pas le retirer tel quel.']]);
        }
        case 'Valeur après évolution': {
          const t = T0[0], v = N.find((x) => x !== Math.abs(t)) || N[0];
          return F([[v * cm(-t), `C'est le résultat pour ${evol(-t)}. Relis le sens de l'évolution.`], [v * Math.abs(t) / 100, 'C\'est seulement la variation. Il reste à l\'ajouter à la valeur de départ, ou à la retirer.'],
            [v + t, 'Un pourcentage n\'est pas un nombre d\'unités : calcule d\'abord ce pourcentage de la valeur de départ.']]);
        }
        case 'Taux d\'évolution entre deux valeurs': case 'Taux d\'évolution d\'un prix': {
          const [a, b] = N;
          return F([[b - a, 'C\'est la variation, pas un pourcentage. Compare-la à la valeur de départ.'], [R((b - a) / b * 100, 2), 'Tu as divisé par la valeur d\'arrivée. Un taux d\'évolution se calcule sur la valeur de départ.'], [Math.round((b - a) / b * 100), 'Tu as divisé par la valeur d\'arrivée. Un taux d\'évolution se calcule sur la valeur de départ.'],
            [b / a * 100, M.cm100], [a / b * 100, 'Tu as comparé le départ à l\'arrivée. On compare la variation à la valeur de départ.'], [(b - a) / a, 'C\'est le taux en écriture décimale. L\'énoncé le demande en pourcentage.'], [-(b - a) / a * 100, 'Le signe indique le sens : positif quand la valeur augmente, négatif quand elle baisse.']]);
        }
        case 'Évolutions successives': case 'Hausse puis baisse': {
          const [a, b] = T0, g = cm(a) * cm(b);
          const E = F([[a + b, M.somme], [Math.abs(a) + Math.abs(b), M.somme], [g * 100, M.cm100], [g, 'C\'est le coefficient multiplicateur global. On demande le taux, en pourcentage.'], [a * b / 100, 'Tu as multiplié les taux. Ce sont les coefficients multiplicateurs qu\'on multiplie.'],
            [(1 - g) * 100, 'Compare le coefficient global à $1$ : au-dessus de $1$, c\'est une hausse ; en dessous, une baisse.'], [/^Hausse/.test(q.title) ? -6 : null, M.produit]]);
          return E.concat((q.options || []).filter((x, i) => i !== q.correctIndex && !E.some((y) => y.a === x)).map((x) => ({ a: x, m: M.produit })));
        }
        case 'Évolution réciproque': case 'Revenir au prix de départ': {
          const t = T0[0], c = 1 / cm(t);
          return F([[-t, M.oppose], [c * 100, M.cm100], [c, 'C\'est le coefficient multiplicateur. On demande le taux, en pourcentage.'], [(1 - c) * 100, 'Pour revenir au départ, faut-il une hausse ou une baisse ? Vérifie le signe.'], [100 + t, 'C\'est la valeur après l\'évolution, en pourcentage du départ. On cherche l\'évolution du retour.'], [t, 'Cette évolution va dans le même sens que celle de l\'énoncé : on s\'éloignerait encore plus du départ.'], [-t / 2, 'Essaie ta réponse sur un prix de départ de $100$ € : on ne retombe pas sur $100$ €.']]);
        }
        case 'Évolution répétée': case 'Baisse répétée': {
          const t = T0[0], n = +(s.match(/pendant \$(\d)\$/) || [])[1], g = cm(t) ** n;
          return F(uniques([[n * t, 'Tu as multiplié le taux par le nombre d\'années. Chaque année, le pourcentage porte sur une valeur qui a changé : on multiplie les coefficients.'], [g * 100, M.cm100], [-g * 100, 'C\'est la part qui reste à la fin, pas la part perdue. Compare-la à $100\\,\\%$.'], [g, 'C\'est le coefficient global. On demande le taux, en pourcentage.'], [t, 'C\'est le taux d\'une seule année. Il se répète, sur une valeur qui change chaque année.'],
            [n > 2 ? (cm(t) ** 2 - 1) * 100 : null, 'C\'est le taux global sur deux ans. Relis la durée.'], [R(t / n, 1), 'Tu as divisé le taux par le nombre d\'années. L\'évolution se répète chaque année : elle ne se partage pas.'], [(1 - g) * 100, 'Compare le coefficient global à $1$ : au-dessus de $1$, c\'est une hausse ; en dessous, une baisse.'], [100 * (t / 100) ** n, 'Tu as multiplié les taux entre eux. Ce sont les coefficients multiplicateurs qu\'on multiplie.']]));
        }
        case 'Trois évolutions successives': {
          const [a, b, c] = T0, g = cm(a) * cm(b) * cm(c);
          return F([[a + b + c, M.somme], [g * 100, M.cm100], [g, 'C\'est le coefficient global. On demande le taux, en pourcentage.'], [(cm(a) * cm(b) - 1) * 100, 'C\'est le taux global des deux premières années. Il reste la troisième.'], [(g - 1) * 100 / 3, 'On demande l\'évolution sur les trois ans, pas une moyenne par an.'],
            [(1 - g) * 100, 'Compare le coefficient global à $1$ : au-dessus de $1$, c\'est une hausse ; en dessous, une baisse.']]);
        }
        case 'Évolution à compléter': case 'Objectif sur deux ans': {
          const a = T0[0], g = /librairie/.test(s) ? 50 : T0[T0.length - 1], c = cm(g) / cm(a);
          return F(uniques([[g - a, 'Tu as calculé une différence de taux. Or les taux ne s\'additionnent pas : ce sont les coefficients qui se multiplient.'], [g + a, 'Tu as additionné les deux taux de l\'énoncé. L\'objectif compte déjà la première année.'], [c * 100, 'C\'est le coefficient de la deuxième année, écrit en pourcentage. Compare-le à $100\\,\\%$ pour trouver le taux.'], [c, 'C\'est le coefficient de la deuxième année. On demande le taux, en pourcentage.'],
            [(1 - c) * 100, 'Vérifie le sens : applique ta réponse à la valeur obtenue après la première année.'], [(cm(a) * cm(g) - 1) * 100, 'Tu as multiplié les deux coefficients de l\'énoncé. Celui de l\'objectif est déjà le produit des deux années.'], [(c - 1) * 50, 'Essaie ta réponse sur une valeur de départ de $100$ : l\'objectif n\'est pas atteint au bout des deux ans.'], [12.5, 'Essaie ta réponse sur une valeur de départ de $100$ : l\'objectif n\'est pas atteint au bout des deux ans.']]));
        }
        case 'Proportion dans une sous-population': {
          const [b, n] = N;
          return F([[n, 'C\'est une proportion de la population entière. On demande la proportion dans le petit groupe seulement.'], [b, 'C\'est la part du petit groupe dans la population. On demande la composition de ce groupe.'], [n * b / 100, 'Tu as multiplié. Le pourcentage des deux critères réunis est déjà un produit : on cherche l\'un de ses facteurs.'],
            [b - n, 'Tu as soustrait. On compare une partie à son groupe : il faut une division.'], [R(b / n * 100, 2), 'Le quotient est à l\'envers : la partie se place au numérateur, le groupe au dénominateur.']]);
        }
        case 'Corriger l\'erreur : évolution réciproque': {
          const p = N[0], h = T0[0], c = 1 / cm(h), dit = s.match(/baisse de \$([\d{},]+)\\,\\%\$\.\s*\n+Ce travail/), t = dit ? Number(dit[1].replace('{,}', '.')) : h;
          return [{ a: o.decimal(h, 3), m: 'Cette baisse porterait sur le prix augmenté, pas sur le prix de départ : on ne retomberait pas sur le bon prix.' }, { a: o.decimal(R(c * 100), 3), m: 'C\'est la part du prix augmenté qu\'il faut garder. On demande la part à retirer.' }, { a: Math.abs(p * cm(h) - 100) < 1e-6 ? null : o.decimal(R(p * h / 100), 3), m: 'C\'est la baisse en euros. On la demande en pourcentage du prix augmenté.' }]
            .concat(Math.abs(t - h) > 0.01 && Math.abs(t - 100 * c) > 0.01 ? [{ a: o.decimal(t, 3), m: 'C\'est la conclusion du travail, qui contient une erreur. Refais chaque ligne avec les données de l\'énoncé.' }] : []).filter((x) => x.a);
        }
        case 'Trouver l\'erreur : évolution réciproque':
          return [{ a: ['1', '2', '3'], m: 'Refais le travail dans l\'ordre, avec les données de l\'énoncé, et compare ligne par ligne. Sur quel prix porte chaque pourcentage ?' }];
        case 'Lecture graphique d\'une image': {
          const a = +(s.match(/f\((\d)\)\$/) || [])[1], Y = [...description(q).matchAll(/\((\d) ; (\d)\)/g)].map((m) => +m[2]), x = Y.map((y, i) => (y === a ? String(i) : null)).filter((v) => v !== null && v !== String(a));
          return [{ a: String(a), m: `$${a}$ est l'abscisse de départ. On cherche la hauteur de la courbe à cet endroit.` }].concat(x.length ? [{ a: x, m: `Tu as cherché $${a}$ sur l'axe vertical. Entre parenthèses, c'est l'abscisse : elle se place sur l'axe horizontal.` }] : []);
        }
        case 'Lecture graphique : nombre de solutions d\'une équation': {
          const k = (s.match(/= (\d)\$/) || [])[1];
          return [{ a: [k, o.decimal(0.5 + Number(k), 1)], m: 'On demande combien il y a de solutions : compte les points de la courbe situés à cette hauteur.' }, { a: ['0', '1', '2', '3', '4', '5', '6', '7', '8'], m: 'Suis la droite horizontale avec un doigt, d\'un bord à l\'autre du graphique. Une courbe peut la couper entre deux graduations.' }];
        }
        case 'Ordre de grandeur d\'un résultat':
          return q.options.map((t) => ({ a: t, m: `Compte les zéros un par un. ${/times/.test(s) ? 'Dans un produit, on réunit les zéros des deux nombres arrondis.' : 'Dans un quotient, contrôle en multipliant ta réponse par le diviseur arrondi.'}` }));
        case 'Lire un diagramme en boîte': {
          const v = ['minimum', 'premier quartile', 'médiane', 'troisième quartile', 'maximum'].map((n) => +(description(q).match(new RegExp(`${n} : (\\d+)`)) || [])[1]);
          if (/pourcentage/.test(s)) return [{ a: ['25', '50', '75'], m: 'Compte les morceaux situés du côté demandé, moustaches comprises : chacun contient environ un quart des valeurs.' }, { a: v.map(String).filter((x) => !['25', '50', '75'].includes(x)), m: 'C\'est une valeur lue sur l\'axe. On demande une part de la série, en pourcentage.' }];
          const nom = ['le minimum', 'le premier quartile', 'la médiane', 'le troisième quartile', 'le maximum'], ou = ['le bout de la moustache de gauche', 'le bord gauche de la boîte', 'le trait à l\'intérieur de la boîte', 'le bord droit de la boîte', 'le bout de la moustache de droite'];
          const l = v.map((x, i) => ({ a: String(x), m: `$${x}$ est ${nom[i]} de la série : c'est ${ou[i]}. Relis ce qui est demandé.` }));
          return /interquartile/.test(s) ? [{ a: String(v[4] - v[0]), m: 'C\'est l\'étendue, d\'une moustache à l\'autre. L\'écart interquartile est la longueur de la boîte seule.' }, ...l.filter((x) => x.a !== String(v[4] - v[0]))] : [...l, ...(v.includes(v[3] - v[1]) ? [] : [{ a: String(v[3] - v[1]), m: 'C\'est la longueur de la boîte, l\'écart interquartile. Relis ce qui est demandé.' }])];
        }
        case 'Équation d\'une droite': {
          const P = [...`${description(q)} ${s}`.replace(/\$/g, '').matchAll(/[AB]\((-?\d+) ; (-?\d+)\)/g)].map((m) => [+m[1], +m[2]]), [[a, b], [c, d]] = P, dy = d - b, dx = c - a;
          const eq = (n, m, p, e = 1) => { const k = o.fraction(n, m), u = o.fraction(Math.abs(p), e); return `y=${k === '1' ? '' : k === '-1' ? '-' : k}x${p ? (p / e > 0 ? '+' : '-') + u : ''}`; };
          const p = R(b - dy / dx * a);
          return [
            { a: eq(-dy, dx, p), m: 'Le signe du coefficient directeur est à revoir : quand $x$ augmente, est-ce que $y$ augmente ou diminue ?' },
            ...(Math.abs(dy) === Math.abs(dx) ? [] : [{ a: eq(dx, dy, p), m: 'Le coefficient directeur est à l\'envers : la variation de $y$ se place au numérateur, celle de $x$ au dénominateur.' }]),
            ...(b === p ? [] : [{ a: eq(dy, dx, b), m: 'Tu as pris l\'ordonnée de $A$ comme ordonnée à l\'origine. Ce n\'est vrai que si l\'abscisse de $A$ est $0$.' }]),
            ...(p ? [{ a: eq(dy, dx, -p), m: 'Vérifie avec le point $A$ : ses coordonnées ne vérifient pas ton équation. Reprends le calcul de $p$.' }] : [])
          ];
        }
        case 'Isoler une variable dans une formule': {
          const formule = (s.match(/formule \$(.*?)\$\./) || [])[1] || '';
          return q.options.map((t) => ({ a: t, m: /[+]| - /.test(formule)
            ? 'Remplace les lettres de la formule de départ par des nombres simples, puis teste ta réponse : elle ne redonne pas le bon nombre. Défais les opérations une par une, en partant de la dernière.'
            : / [+-] /.test(t) ? 'Une addition se défait par une soustraction, et inversement. Dans cette formule, il n\'y a que des multiplications et des divisions à défaire.'
              : 'Remplace les lettres de la formule de départ par des nombres simples, puis teste ta réponse : elle ne redonne pas le bon nombre. Chaque opération se défait par l\'opération contraire, faite sur les deux membres.' }));
        }
        default: return [];
      }
    },

    familles_1TC1() {
      return {
        1: [
          () => { // fraction, décimal, pourcentage
            const v = rnd(0, 3), base = { title: 'Passer d\'une écriture à une autre', skill: 'Passer d\'une fraction ou d\'un décimal à un pourcentage, et inversement' };
            if (v === 0) {
              const [n, d] = pick([[7, 20], [9, 20], [3, 20], [11, 25], [4, 25], [18, 25], [13, 50], [31, 50], [3, 5], [2, 5], [3, 8], [5, 8], [3, 4], [7, 50], [13, 20]]), p = R(100 * n / d);
              return exo({ ...base, statement: `Écrire $${frac(n, d)}$ en pourcentage.${PART}`, answer: rep(p),
                hint1: 'Un pourcentage est une fraction de dénominateur $100$.', hint2: d === 8 ? `Calcule $${n} \\div 8$, puis multiplie par $100$.` : `Par combien faut-il multiplier $${d}$ pour obtenir $100$ ?`,
                solution: d === 8 ? `Une fraction est un quotient : $${n} \\div 8 = ${nb(n / 8)}$.\n\nOn compte ce nombre en centièmes : il vaut $${pc(p)}$.` : `On cherche une fraction égale de dénominateur $100$. On multiplie en haut et en bas par $${100 / d}$ : $${frac(n, d)} = ${frac(p, 100)}$.\n\nCela fait $${nb(p)}$ centièmes, donc $${pc(p)}$.`,
                fautes: [{ a: String(n), m: `$${n}$ sur $${d}$, ce n'est pas $${n}$ sur $100$. Cherche une fraction égale de dénominateur $100$.` }, { a: rep(p / 10), m: 'La virgule est mal placée : un pourcentage se compte en centièmes, pas en dixièmes.' }, { a: rep(R(n / d)), m: 'C\'est l\'écriture décimale de cette fraction. Il reste à la lire en centièmes.' }, { a: `${n},${d}`, m: 'La barre de fraction indique une division : elle ne se remplace pas par une virgule.' }] });
            }
            if (v === 1) {
              const x = pick([0.07, 0.035, 0.6, 1.2, 0.125, 0.9, 0.045, 0.08, 0.3, 1.5, 0.02, 0.7, 0.015, 2.4]), p = R(100 * x);
              return exo({ ...base, statement: `Écrire $${nb(x)}$ en pourcentage.${PART}`, answer: rep(p), hint1: 'Combien de centièmes y a-t-il dans ce nombre ?', hint2: 'Multiplie par $100$ : la virgule se décale de deux rangs vers la droite.',
                solution: `Un pourcentage compte les centièmes : on multiplie par $100$.\n\n$${nb(x)} \\times 100 = ${nb(p)}$, donc $${nb(x)} = ${pc(p)}$.`,
                fautes: [{ a: rep(R(10 * x)), m: 'Tu as multiplié par $10$. Un pourcentage se compte en centièmes : on multiplie par $100$.' }, { a: rep(R(1000 * x)), m: 'Tu as multiplié par $1\\,000$. Un pourcentage se compte en centièmes : on multiplie par $100$.' }, { a: rep(x), m: 'C\'est le nombre de l\'énoncé. Avec le symbole %, il faut le compter en centièmes.' }] });
            }
            if (v === 2) {
              const p = pick([6, 2.5, 140, 70, 4, 9, 0.5, 12.5, 250, 1, 80, 3, 105]), x = R(p / 100);
              return exo({ ...base, statement: `Écrire $${pc(p)}$ sous forme décimale.`, answer: rep(x), hint1: 'Le symbole % signifie « divisé par $100$ ».', hint2: 'La virgule se décale de deux rangs vers la gauche.',
                solution: `Le symbole % signifie « divisé par $100$ ».\n\n$${nb(p)} \\div 100 = ${nb(x)}$, donc $${pc(p)} = ${nb(x)}$.`,
                fautes: [{ a: rep(R(p / 10)), m: 'Tu as divisé par $10$. Le symbole % signifie « divisé par $100$ ».' }, { a: rep(R(p / 1000)), m: 'Tu as divisé par $1\\,000$. Le symbole % signifie « divisé par $100$ ».' }, { a: rep(p), m: 'Enlever le symbole % change la valeur du nombre. Que signifie ce symbole ?' }] });
            }
            const p = pick([35, 45, 15, 24, 36, 60, 80, 55, 65, 48, 85, 12]), g = G.gcd(p, 100);
            return exo({ ...base, statement: `Écrire $${pc(p)}$ sous la forme d'une fraction irréductible.${IRR}`, answer: rep(p, 100), hint1: 'Écris d\'abord ce pourcentage avec le dénominateur $100$.', hint2: `Simplifie $${frac(p, 100)}$ : le numérateur et le dénominateur ont des diviseurs communs.`,
              solution: `Pour cent veut dire « sur cent » : $${pc(p)} = ${frac(p, 100)}$.\n\nOn simplifie en divisant en haut et en bas par $${g}$ : $${frac(p, 100)} = ${frac(p / g, 100 / g)}$.`,
              fautes: [{ a: [`${p}/10`, rep(p, 10)], m: 'Pour cent veut dire « sur cent » : le dénominateur de départ est $100$, pas $10$.' }, { a: `1/${p}`, m: 'Pour cent veut dire « sur cent » : le nombre donné est au numérateur.' }] });
          },
          () => { // deux bandes de cases égales
            const [n, m] = pick([[5, 6], [5, 4], [4, 5], [4, 3], [4, 6], [5, 7], [5, 3], [10, 11], [10, 9], [10, 13], [10, 7], [8, 10], [8, 6], [4, 7], [5, 8], [8, 9], [8, 7], [10, 12]]), t = R(100 * (m - n) / n), d = m - n;
            const quoi = pick(['le nombre de visites d\'un site internet', 'le nombre d\'abonnés d\'un podcast', 'le prix d\'une tonne de cacao', 'le nombre d\'emprunts dans une médiathèque']);
            const u = Math.min(34, 300 / Math.max(n, m)), ligne = (k, y, c, nom) => T(0, y - 8, nom, { a: 'start', t: 15 }) + Array.from({ length: k }, (x, i) => rect(i * u, y, u, 28, { fond: c, f: 0.3, w: 1.4 })).join('');
            return exo({
              title: 'Lire une évolution sur deux bandes', skill: 'Calculer un taux d\'évolution sur un schéma',
              statement: `Ces deux bandes représentent ${quoi}. Toutes les cases ont la même valeur.${fig(`Deux bandes de cases égales, alignées à gauche. L'an dernier : ${n} cases. Cette année : ${m} cases.`, ligne(n, 20, C.bleu, 'L\'an dernier') + ligne(m, 84, C.orange, 'Cette année'))}Quel est le taux d'évolution ?${TAUX}`,
              answer: rep(t), hint1: 'Combien de cases en plus ou en moins ? Compare ce nombre à celui des cases de l\'an dernier.', hint2: `La bande de l'an dernier vaut $100\\,\\%$ : une case vaut $${pc(100 / n)}$.`,
              solution: `On passe de $${n}$ à $${m}$ cases : ${d > 0 ? 'on gagne' : 'on perd'} $${Math.abs(d)}$ case${Math.abs(d) > 1 ? 's' : ''}.\n\nPar rapport au départ : $\\dfrac{${m} - ${n}}{${n}} = ${nb(t / 100)}$. Le taux d'évolution est $${sg(t)}$.`,
              fautes: [{ a: [String(d), String(Math.abs(d))], m: 'C\'est un nombre de cases. Compare-le au nombre de cases de l\'an dernier pour obtenir un pourcentage.' }, { a: rep(R(100 * m / n)), m: M.cm100 }, { a: rep(R(100 * d / m, 2)), m: 'Tu as comparé la variation au nombre de cases de cette année. Le départ, c\'est l\'an dernier.' },
                { a: rep(Math.round(100 * d / m)), m: 'Tu as comparé la variation au nombre de cases de cette année. Le départ, c\'est l\'an dernier.' }, ...(n === 10 || m === 10 ? [] : [{ a: String(10 * d), m: `Une case vaudrait $10\\,\\%$ si la bande de départ en avait $10$. Elle en a $${n}$.` }]), { a: rep(R(m / n)), m: 'C\'est le coefficient multiplicateur. On demande le taux d\'évolution, en pourcentage.' }]
            });
          }
        ],
        2: [
          () => { // points de pourcentage
            const [quoi, couples] = pick([
              ['le taux d\'abstention aux élections d\'une commune', [[40, 50], [50, 44], [25, 30], [50, 40], [40, 46], [60, 54]]],
              ['la part des trajets faits à vélo dans une ville', [[4, 5], [5, 6], [5, 8], [10, 12], [8, 12], [4, 7]]],
              ['la part d\'électricité renouvelable d\'un pays', [[20, 26], [20, 27], [25, 32], [40, 52], [25, 34]]],
              ['la part de fumeurs dans une population', [[30, 24], [25, 23], [32, 24], [30, 27], [25, 21]]],
              ['le taux de chômage d\'une région', [[8, 7], [10, 9], [8, 6], [10, 12], [5, 7]]]]);
            const [a, b] = pick(couples), d = b - a, t = R(100 * d / a), points = Math.random() < 0.4;
            const phrase = `En dix ans, ${quoi} passe de $${pc(a)}$ à $${pc(b)}$.`;
            const base = { title: 'Points ou pourcentage', skill: 'Distinguer une variation en points et un taux d\'évolution' };
            if (points) return exo({ ...base, statement: `${phrase} De combien de **points** a-t-${/^le /.test(quoi) ? 'il' : 'elle'} ${d > 0 ? 'augmenté' : 'baissé'} ?`, answer: String(Math.abs(d)),
              hint1: 'Entre deux pourcentages, les points se comptent sans division.', hint2: 'Quelle est la différence entre les deux nombres de l\'énoncé ?',
              solution: `La différence est $${Math.max(a, b)} - ${Math.min(a, b)} = ${Math.abs(d)}$ : c'est une ${d > 0 ? 'hausse' : 'baisse'} de $${Math.abs(d)}$ point${Math.abs(d) > 1 ? 's' : ''}.\n\nEn pourcentage, l'évolution est $\\dfrac{${b} - ${a}}{${a}} = ${nb(t / 100)}$, soit $${sg(t)}$.`,
              fautes: [{ a: [rep(t), rep(Math.abs(t))], m: 'C\'est le taux d\'évolution, en pourcentage. Une différence en points ne demande aucune division.' }, { a: String(a + b), m: 'Tu as additionné. Les points mesurent un écart entre deux pourcentages.' }] });
            return exo({ ...base, statement: `${phrase} Quel est son **taux d'évolution** ?${TAUX}`, answer: rep(t),
              hint1: 'Un taux d\'évolution compare la variation à la valeur de départ, même si cette valeur est déjà un pourcentage.', hint2: `La variation est de $${Math.abs(d)}$ point${Math.abs(d) > 1 ? 's' : ''}. Compare-la à $${a}$.`,
              solution: `La variation est de $${Math.abs(d)}$ point${Math.abs(d) > 1 ? 's' : ''}, à partir de $${a}$ : $\\dfrac{${b} - ${a}}{${a}} = ${nb(t / 100)}$.\n\nLe taux d'évolution est $${sg(t)}$. On dirait aussi : « une ${d > 0 ? 'hausse' : 'baisse'} de $${Math.abs(d)}$ point${Math.abs(d) > 1 ? 's' : ''} ».`,
              fautes: [{ a: [String(d), String(Math.abs(d))], m: 'C\'est la différence en points. Le taux d\'évolution la compare à la valeur de départ.' }, { a: rep(R(100 * d / b, 2)), m: 'Tu as divisé par la valeur d\'arrivée. On divise par la valeur de départ.' }, { a: rep(R(100 * b / a)), m: M.cm100 }, { a: rep(R(d / a)), m: 'C\'est le taux en écriture décimale. L\'énoncé le demande en pourcentage.' }] });
          },
          () => { // ordre de grandeur : quels résultats sont possibles ?
            const eur = (x) => String(nb(x)).replace(/(,\}?\d)$/, '$10');
            const affiche = (vrai, faux) => { const ok = Math.random() < 0.5; return [ok ? vrai : pick(faux), ok]; };
            const pourcent = ([p, p0]) => { const n0 = pick([200, 400, 600, 800, 2000]), n = n0 + pick([-3, -2, 2, 4, 5]), vrai = R(n * p / 100), [x, v] = affiche(vrai, [R(vrai * 10), R(vrai / 10, 2)]);
              return { t: `$${pc(p)}$ de $${nb(n)}$ € font $${eur(x)}$ €.`, v, p: `On attend environ $${pc(p0)}$ de $${nb(n0)}$ €, soit $${nb(n0 * p0 / 100)}$ €.` }; };
            const produit = () => { const a0 = 10 * rnd(2, 6), b0 = 10 * rnd(3, 9), a = R(a0 + pick([-0.3, -0.2, 0.1, 0.4])), b = b0 + pick([-1, 1, 2]), vrai = R(a * b), [x, v] = affiche(vrai, [R(vrai * 10), R(vrai / 10, 2)]);
              return { t: `$${b}$ repas à $${eur(a)}$ € coûtent $${eur(x)}$ € en tout.`, v, p: `On attend environ $${b0} \\times ${a0} = ${nb(b0 * a0)}$ €.` }; };
            const hausse = () => { const s = pick([1, -1]), n0 = pick([50, 300, 600, 900]), n = n0 + pick([-2, 1, 3]), p = pick([9, 11, 19, 21]), p0 = p < 15 ? 10 : 20, vrai = R(n * (1 + s * p / 100)), [x, v] = affiche(vrai, [R(n * (1 - s * p / 100)), R(n * p / 100)]);
              return { t: `Après ${s > 0 ? 'une hausse' : 'une baisse'} de $${pc(p)}$, un loyer de $${n}$ € passe à $${eur(x)}$ €.`.replace('un loyer', n < 100 ? 'un abonnement' : 'un loyer'), v, p: `$${pc(p0)}$ de $${n0}$ €, c'est $${n0 * p0 / 100}$ €, donc on attend environ $${n0 + s * n0 * p0 / 100}$ €.` }; };
            const l = cherche(() => { const [a, b] = tire([[19, 20], [21, 20], [9, 10], [11, 10], [49, 50], [51, 50], [31, 30], [26, 25]], 2); return melange([pourcent(a), pourcent(b), produit(), hausse()]); }, (x) => x.some((y) => y.v) && x.some((y) => !y.v));
            return multi({
              titre: 'Résultat possible ou impossible ?', competence: 'Contrôler un résultat par un ordre de grandeur',
              sujet: 'Voici quatre résultats lus sur des tickets et des écrans. Certains sont **impossibles**. On les contrôle par un ordre de grandeur, sans calculatrice.', question: 'Quels résultats sont possibles ?', propositions: l,
              indice: 'Remplace chaque nombre par un nombre proche et simple, puis calcule de tête.', indice2: 'Par exemple, $19\\,\\%$ est proche de $20\\,\\%$, et $20\\,\\%$ d\'une somme, c\'est deux fois $10\\,\\%$.'
            });
          },
          () => { // application numérique d'une formule
            const base = { title: 'Calculer avec une formule', skill: 'Effectuer l\'application numérique d\'une formule' }, v = rnd(0, 3);
            if (v === 0) {
              const x = pick([30, 40, 50, 60, 70, 90, 100, 110, 130]), d = R(x * x / 200);
              return exo({ ...base, statement: `Sur route sèche, la distance de freinage d'une voiture est proche de $d = \\dfrac{v^2}{200}$, avec $v$ en km/h et $d$ en mètres. Calculer $d$ pour $v = ${x}$.`, answer: rep(d),
                hint1: 'Remplace $v$ par sa valeur. Quelle opération fait-on en premier ?', hint2: `$${x}^2 = ${x} \\times ${x} = ${nb(x * x)}$.`, solution: `On remplace $v$ par $${x}$ : $${x}^2 = ${nb(x * x)}$, puis $${nb(x * x)} \\div 200 = ${nb(d)}$.\n\nLa voiture freine sur environ $${nb(d)}$ mètres.`,
                fautes: [{ a: rep(2 * x / 200), m: `$v^2$ signifie $v \\times v$, et non $2 \\times v$.` }, { a: rep(x / 200), m: 'Tu as oublié le carré : $v^2$ signifie $v \\times v$.' }, { a: String(x * x), m: 'C\'est la valeur de $v^2$. Il reste à diviser.' }, { a: rep(R((x / 200) ** 2, 6)), m: 'Le carré porte seulement sur $v$, pas sur $200$. On calcule $v^2$ avant de diviser.' }] });
            }
            if (v === 1) {
              const a = pick([20, 30, 40, 50, 60, 70, 25, 45, 35]), f = R(208 - 0.7 * a);
              return exo({ ...base, statement: `Une formule utilisée dans le sport estime la fréquence cardiaque maximale : $F = 208 - 0{,}7 \\times a$, où $a$ est l'âge en années et $F$ un nombre de battements par minute. Calculer $F$ à $${a}$ ans.`, answer: rep(f),
                hint1: 'Quelle opération est prioritaire dans cette formule ?', hint2: `$0{,}7 \\times ${a} = ${nb(R(0.7 * a))}$.`, solution: `La multiplication est prioritaire : $0{,}7 \\times ${a} = ${nb(R(0.7 * a))}$.\n\nPuis $208 - ${nb(R(0.7 * a))} = ${nb(f)}$. On estime cette fréquence à $${nb(f)}$ battements par minute.`,
                fautes: [{ a: rep(R(207.3 * a)), m: 'Tu as fait la soustraction en premier. La multiplication est prioritaire.' }, { a: rep(R(0.7 * a)), m: 'C\'est seulement le produit. Il reste une soustraction à faire.' }, { a: rep(R(208 + 0.7 * a)), m: 'Tu as additionné. Relis le signe placé avant le produit.' }, { a: String(208 - a), m: 'Tu as retiré l\'âge entier. La formule en retire une partie seulement.' }] });
            }
            if (v === 2) {
              const c = pick([10, 20, 25, 30, 35, 40, 15, 5]), f = R(1.8 * c + 32);
              return exo({ ...base, statement: `La météo de New York donne les températures en degrés Fahrenheit. On les calcule par $F = 1{,}8 \\times C + 32$, où $C$ est la température en degrés Celsius. Calculer $F$ pour $C = ${c}$.`, answer: rep(f),
                hint1: 'Quelle opération est prioritaire dans cette formule ?', hint2: `$1{,}8 \\times ${c} = ${nb(R(1.8 * c))}$.`, solution: `La multiplication est prioritaire : $1{,}8 \\times ${c} = ${nb(R(1.8 * c))}$.\n\nPuis $${nb(R(1.8 * c))} + 32 = ${nb(f)}$. Il fait $${nb(f)}$ degrés Fahrenheit.`,
                fautes: [{ a: rep(R(1.8 * (c + 32))), m: 'Tu as fait l\'addition en premier. La multiplication est prioritaire.' }, { a: rep(R(1.8 * c)), m: 'C\'est seulement le produit. Il reste une addition à faire.' }, { a: rep(R(1.8 + c + 32)), m: 'Tu as tout additionné. Relis le signe placé entre $1{,}8$ et $C$.' }] });
            }
            const [D, V] = pick([[36, 80], [24, 40], [18, 45], [66, 110], [27, 90], [60, 80], [35, 50], [12, 30], [77, 110], [48, 90]]), t = R(60 * D / V);
            return exo({ ...base, statement: `Une application calcule la durée d'un trajet, en minutes : $t = \\dfrac{60 \\times d}{v}$, avec $d$ en km et $v$ en km/h. Calculer $t$ pour $d = ${D}$ et $v = ${V}$.`, answer: rep(t),
              hint1: 'Remplace chaque lettre par sa valeur. Calcule d\'abord le numérateur.', hint2: `$60 \\times ${D} = ${nb(60 * D)}$.`, solution: `On remplace $d$ par $${D}$ et $v$ par $${V}$ : $60 \\times ${D} = ${nb(60 * D)}$, puis $${nb(60 * D)} \\div ${V} = ${nb(t)}$.\n\nLe trajet dure $${nb(t)}$ minutes.`,
              fautes: [{ a: rep(R(60 * V / D, 2)), m: 'Tu as échangé la distance et la vitesse. Relis ce que désigne chaque lettre.' }, { a: rep(R(D / V, 3)), m: 'C\'est la durée en heures. La formule contient aussi un facteur $60$.' }, { a: String(60 * D), m: 'C\'est le numérateur. Il reste à diviser par la vitesse.' }] });
          }
        ],
        3: [
          () => { // la ligne fausse change d'un tirage à l'autre
            const tirage = () => {
              const h = pick([5, 8, 10, 20, 30, 40]), b = pick([5, 10, 20, 25, 30, 40]), t = Math.random() < 0.5 ? [h, -b] : [-b, h], faux = rnd(1, 4), c = t.map(cm);
              const rate = (u) => (u > 0 ? (u < 10 ? pick([R(1 + u / 10), R(u / 100)]) : pick([R(u / 100), R(1 - u / 100)])) : pick([R(-u / 100), R(1 - u / 100)]));
              const k = c.map((x, i) => (faux === i + 1 ? rate(t[i]) : x)), g = faux === 3 ? R(k[0] + k[1] - 1) : R(k[0] * k[1]);
              return { t, faux, c, k, g, vrai: R(c[0] * c[1]) };
            };
            const { t, faux, c, k, g, vrai } = cherche(tirage, (x) => x.t[0] + x.t[1] !== 0 && x.g !== 1 && x.vrai !== 1 && Math.abs(x.g - x.vrai) > 1e-9 === (x.faux !== 4) && x.g < 2), p = prenom();
            const [quoi] = [pick(['Le prix d\'un billet d\'avion', 'La facture de chauffage d\'une école', 'Le prix d\'un kilo de tomates', 'Le nombre de spectateurs d\'un théâtre'])];
            const mot = (u) => (u > 0 ? 'augmente' : 'baisse'), conclusion = (x) => `le taux global est $${sg(R(100 * (x - 1)))}$`;
            const fin = faux === 4 ? `le taux global est $${g > 1 ? '+' : '-'}${pc(100 * g)}$` : conclusion(g);
            const lignes = [`Coefficient de la première évolution : $${nb(k[0])}$.`, `Coefficient de la seconde évolution : $${nb(k[1])}$.`, faux === 3 ? `On additionne les deux taux : le coefficient global est $${nb(g)}$.` : `On multiplie : le coefficient global est $${nb(g)}$.`, `Donc ${fin}.`];
            const pourquoi = [0, 1].includes(faux - 1) ? `${t[faux - 1] > 0 ? 'Une hausse' : 'Une baisse'} de $${pc(Math.abs(t[faux - 1]))}$ a pour coefficient $1 ${t[faux - 1] > 0 ? '+' : '-'} ${nb(Math.abs(t[faux - 1]) / 100)} = ${nb(c[faux - 1])}$, et non $${nb(k[faux - 1])}$.`
              : faux === 3 ? `Les taux ne s'additionnent pas, on multiplie les coefficients : $${nb(c[0])} \\times ${nb(c[1])} = ${nb(vrai)}$.` : `Un coefficient de $${nb(g)}$ veut dire que la valeur finale représente $${pc(100 * g)}$ du départ. L'évolution est l'écart avec $100\\,\\%$.`;
            const neutre = 'Refais cette ligne : elle découle bien de ce qui précède. Contrôle de même chaque coefficient, puis l\'opération choisie, puis la conclusion.';
            return exo({
              title: 'Trouver l\'erreur : un taux global', skill: 'Contrôler un calcul d\'évolutions successives',
              statement: `${quoi} ${mot(t[0])} de $${pc(Math.abs(t[0]))}$, puis ${mot(t[1])} de $${pc(Math.abs(t[1]))}$. ${p.nom} cherche le taux d'évolution global.\n\n${lignes.map((x, i) => `**Ligne ${i + 1}** — ${x}`).join('\n\n')}\n\nQuelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*`.replace(/ — /g, '\u202f: '),
              answer: String(faux), hint1: 'Refais chaque ligne toi-même, dans l\'ordre, avec les données de l\'énoncé.', hint2: 'Un coefficient part de $1$. Deux évolutions se suivent : leurs coefficients se multiplient. Le taux global est l\'écart avec $1$.',
              solution: `La première ligne fausse est la **ligne ${faux}**. ${pourquoi}\n\n**Travail corrigé.** $${nb(c[0])} \\times ${nb(c[1])} = ${nb(vrai)}$ : ${conclusion(vrai)}.`,
              fautes: [1, 2, 3, 4].filter((x) => x !== faux).map((x) => ({ a: String(x), m: neutre }))
            });
          },
          () => { // axe qui ne commence pas à zéro
            const [quoi, bornes, un] = pick([['Voyageurs par jour sur une ligne de bus', [400, 500, 800], 'le nombre de voyageurs'], ['Loyer moyen d\'un studio, en euros', [400, 500], 'le loyer moyen'], ['Inscrits dans un club de sport', [200, 250, 400], 'le nombre d\'inscrits'], ['Abonnés d\'un journal local', [500, 800, 1000], 'le nombre d\'abonnés']]);
            const z = cherche(() => {
              const a = pick(bornes), t = pick([2, 4, 5, 6, 8, 10, -2, -4, -5, -6, -8, -10]), b = R(a * (1 + t / 100)), d = Math.abs(b - a), pas = pick([2, 4, 5, 10, 20]), j = rnd(1, 2), bas = Math.min(a, b) - j * pas;
              return { a, b, t, d, pas, bas, k: d / pas, haut: Math.max(a, b) + pas };
            }, (x) => Number.isInteger(x.b) && Number.isInteger(x.k) && x.k >= 1 && x.k <= 4 && x.bas % x.pas === 0 && x.d !== Math.abs(x.t) && !(x.a === 500 && x.b === 520));
            const { a, b, t, d, pas, bas, haut } = z, H = 170, Y = (v) => H - H * (v - bas) / (haut - bas); let f = '';
            for (let v = bas; v <= haut; v += pas) f += L(44, Y(v), 270, Y(v), { c: C.gris, w: 0.8 }) + T(38, Y(v) + 5, txt(v), { a: 'end', t: 14 });
            const barre = (x, v, an) => rect(x, Y(v), 52, H - Y(v), { fond: C.bleu, f: 0.4, c: C.bleu, w: 1.8 }) + T(x + 26, H + 20, an, { t: 15 });
            const vue = R(100 * ((b - bas) / (a - bas) - 1), 2);
            return exo({
              title: 'Un graphique qui exagère', skill: 'Lire un diagramme dont l\'axe ne commence pas à zéro',
              statement: `Un journal publie ce diagramme sous le titre « ${t > 0 ? 'Une hausse spectaculaire' : 'Une chute spectaculaire'} ». ${quoi}\u202f:${fig(`Diagramme en barres. L'axe vertical est gradué de ${pas} en ${pas} et commence à ${txt(bas)}, pas à zéro. Barre 2020 : ${txt(a)}. Barre 2025 : ${txt(b)}.`, f + barre(80, a, '2020') + barre(180, b, '2025'))}Quel est le **vrai** taux d'évolution entre 2020 et 2025 ?${TAUX}`,
              answer: rep(t), hint1: 'La hauteur des barres trompe : par quel nombre commence l\'axe vertical ?', hint2: `En 2020, on lit $${nb(a)}$. Lis la valeur de 2025, puis compare la variation à $${nb(a)}$.`,
              solution: `On lit les nombres sur l'axe : $${nb(a)}$ en 2020 et $${nb(b)}$ en 2025.\n\n$\\dfrac{${nb(b)} - ${nb(a)}}{${nb(a)}} = ${nb(R(t / 100))}$ : ${un} a ${t > 0 ? 'augmenté' : 'baissé'} de $${pc(Math.abs(t))}$ seulement. L'axe commence à $${nb(bas)}$, ce qui grossit l'écart entre les barres.`,
              fautes: [{ a: [rep(vue), rep(Math.round(vue))], m: 'C\'est l\'évolution de la **hauteur** des barres. L\'axe ne commence pas à zéro : lis les valeurs sur l\'axe.' }, { a: [String(b - a), String(d)], m: 'C\'est la variation entre les deux années. Compare-la à la valeur de 2020 pour obtenir un pourcentage.' }, { a: rep(R(100 * (b - a) / b, 2)), m: 'Tu as divisé par la valeur de 2025. On divise par la valeur de départ, celle de 2020.' }, { a: rep(R(100 * b / a)), m: M.cm100 }]
            });
          },
          () => { // valeur de départ avant deux évolutions
            const ctx = pick([
              { d: (x, y) => `Au début des soldes, le prix d'un manteau baisse de $${pc(-x)}$. Quinze jours plus tard, il baisse encore de $${pc(-y)}$. Il coûte alors`, T: [[-20, -10], [-30, -20], [-40, -10], [-20, -25], [-30, -10], [-50, -20]], v: [60, 80, 100, 120, 150, 200], q: 'Quel était son prix avant les soldes, en euros ?', u: ' €' },
              { d: (x, y) => `Le loyer d'un appartement augmente de $${pc(x)}$, puis de $${pc(y)}$ deux ans plus tard. Il est alors de`, T: [[5, 4], [2, 5], [10, 5], [5, 2], [4, 10], [8, 5]], v: [500, 600, 750, 800, 1000], q: 'Quel était le loyer au départ, en euros ?', u: ' €' },
              { d: (x, y) => `Le nombre de clients d'une librairie en ligne augmente de $${pc(x)}$ en un an, puis baisse de $${pc(-y)}$ l'année suivante. Elle compte alors`, T: [[50, -20], [40, -10], [60, -25], [20, -30], [25, -40], [30, -10]], v: [400, 500, 600, 1000, 1200, 2000], q: 'Combien avait-elle de clients au départ ?', u: ' clients' }]);
            const [x, y] = pick(ctx.T), v = pick(ctx.v), c = R(cm(x) * cm(y)), f = R(v * c), e = (w) => rep(R(w, 2));
            return exo({
              title: 'Remonter deux évolutions', skill: 'Retrouver une valeur initiale avant deux évolutions',
              statement: `${ctx.d(x, y)} $${nb(f)}$${ctx.u}. ${ctx.q}`, answer: rep(v), hint1: 'Quel est le coefficient global des deux évolutions ? La valeur donnée est celle de la fin.', hint2: `Le coefficient global est $${nb(cm(x))} \\times ${nb(cm(y))} = ${nb(c)}$.`,
              solution: `Le coefficient global est $${nb(cm(x))} \\times ${nb(cm(y))} = ${nb(c)}$.\n\nLa valeur de départ, multipliée par $${nb(c)}$, donne $${nb(f)}$. On divise : $${nb(f)} \\div ${nb(c)} = ${nb(v)}$.\n\nLa réponse est $${nb(v)}$${ctx.u}. On vérifie : $${nb(v)} \\times ${nb(cm(x))} = ${nb(R(v * cm(x)))}$, puis $${nb(R(v * cm(x)))} \\times ${nb(cm(y))} = ${nb(f)}$.`,
              fautes: [{ a: e(f * cm(-x) * cm(-y)), m: 'Tu as appliqué les évolutions opposées à la valeur finale. Pour revenir en arrière, on divise par les coefficients.' }, { a: e(f * c), m: 'Tu as appliqué de nouveau les deux évolutions. La valeur donnée est déjà celle de la fin.' }, { a: e(f / cm(y)), m: 'C\'est la valeur entre les deux évolutions. Il reste la première à remonter.' },
                { a: e(f / cm(x)), m: 'Tu n\'as remonté qu\'une seule des deux évolutions.' }, { a: e(f / cm(x + y)), m: 'Tu as additionné les deux taux avant de diviser. Pour deux évolutions qui se suivent, on multiplie les coefficients.' }, { a: e(f * cm(-x - y)), m: 'Tu as additionné les deux taux, puis pris l\'évolution opposée. On passe par le produit des coefficients.' }]
            });
          }
        ],
        4: [
          () => { // un total formé de deux parts qui évoluent différemment
            const K = pick([
              { d: 'Dans le budget d\'un foyer, le logement représente', un: 'les dépenses de logement', reste: 'les autres dépenses', tout: 'le budget', x: [25, 30, 35, 40], a: [2, 4, 5, 6, 8, 10], b: [-10, -5, -4, -2, 0, 2, 4, 5] },
              { d: 'Dans les dépenses d\'une cantine, les légumes représentent', un: 'le coût des légumes', reste: 'les autres coûts', tout: 'le total des dépenses', x: [15, 20, 25, 30], a: [10, 20, 30, 40], b: [-10, -5, 0, 5, 10] },
              { d: 'Dans les émissions de CO₂ d\'une ville, les transports représentent', un: 'la part des transports', reste: 'les autres émissions', tout: 'le total des émissions', x: [30, 35, 40, 45], a: [-40, -30, -20, -10, 10], b: [-10, -5, 0, 5] }]);
            const { x, a, b, g } = cherche(() => { const x = pick(K.x), a = pick(K.a), b = pick(K.b); return { x, a, b, g: R((x * a + (100 - x) * b) / 100) }; }, (z) => z.g !== 0 && z.a !== z.b && z.a !== -z.b && ![z.a + z.b, (z.a + z.b) / 2, z.a - z.b].some((w) => Math.abs(w - z.g) < 0.06));
            const dit = (t) => (t > 0 ? `augmente de $${pc(t)}$` : `baisse de $${pc(-t)}$`), dits = (t) => (t === 0 ? 'ne changent pas' : t > 0 ? `augmentent de $${pc(t)}$` : `baissent de $${pc(-t)}$`);
            const sujet = K.un === 'la part des transports' ? 'les émissions des transports' : K.un, premier = /^les/.test(sujet) ? dits(a) : dit(a);
            const [p, r] = [R(x * cm(a)), R((100 - x) * cm(b))];
            return exo({
              title: 'Un total fait de deux parts', skill: 'Calculer l\'évolution d\'un total dont les parts évoluent différemment',
              statement: `${K.d} $${pc(x)}$ du total. En un an, ${sujet} ${premier} et ${K.reste} ${dits(b)}. Quel est le taux d'évolution global de ce total ?${TAUX}`, answer: rep(g),
              hint1: 'Imagine un total de départ égal à $100$. Combien vaut chaque part ?', hint2: `Sur $100$, la première part vaut $${x}$. Elle devient $${x} \\times ${nb(cm(a))} = ${nb(p)}$.`,
              solution: `On imagine un total de $100$ au départ : une part de $${x}$ et une part de $${100 - x}$.\n\nLa première devient $${x} \\times ${nb(cm(a))} = ${nb(p)}$. La seconde ${b === 0 ? `reste égale à $${100 - x}$` : `devient $${100 - x} \\times ${nb(cm(b))} = ${nb(r)}$`}.\n\nLe nouveau total est $${nb(p)} + ${nb(r)} = ${nb(R(p + r))}$. Le taux d'évolution global est $${sg(g)}$.`,
              fautes: [...(b === 0 ? [{ a: String(a), m: 'C\'est l\'évolution d\'une seule part. Elle ne représente qu\'une partie du total.' }] : [{ a: rep(a + b), m: 'Tu as additionné les deux taux. Ils ne portent pas sur la même part du total.' }, { a: rep(R((a + b) / 2)), m: 'Tu as pris la moyenne des deux taux. Elle ne convient que si les deux parts sont égales.' }, { a: rep(R(x * a / 100)), m: 'Tu as compté l\'effet de la première part seulement. La seconde part a changé aussi.' }]),
                { a: rep(R(p + r)), m: M.cm100 }, ...(b === 0 ? [] : [{ a: rep(R((cm(a) * cm(b) - 1) * 100)), m: 'Tu as multiplié les coefficients. On le fait pour des évolutions qui se suivent ; ici, chacune porte sur une part différente.' }])]
            });
          },
          () => { // nombre d'années pour doubler ou perdre la moitié
            const monte = Math.random() < 0.55, but = monte ? 2 : 0.5;
            const [quoi, taux] = pick(monte ? [['Le nombre de voitures électriques d\'une ville', [10, 12, 15, 20, 30]], ['Le nombre de déchets électroniques d\'un pays', [6, 8, 9]], ['Le nombre d\'utilisateurs d\'une application', [8, 9, 10, 12, 15, 20, 30]]]
              : [['Le nombre d\'hirondelles d\'une région', [5, 7, 8]], ['Le nombre de lettres envoyées par la poste', [5, 7, 8, 10, 12]], ['La surface d\'un glacier', [5, 7, 8]], ['Le nombre de DVD vendus dans un pays', [10, 12, 15, 20]]]), t = (monte ? 1 : -1) * pick(taux), c = cm(t);
            let n = 0; while (monte ? c ** n < but : c ** n > but) n++;
            const ajout = (monte ? 100 : 50) / Math.abs(t), naif = Math.ceil(ajout - 1e-9), pu = (k) => `${nb(c)}^{${k}} ${decimales(c ** k, 3) ? '=' : '\\approx'} ${nb(R(c ** k, 3))}`;
            return exo({
              title: 'Combien d\'années pour doubler ou perdre la moitié ?', skill: 'Trouver un seuil avec une évolution répétée',
              statement: `${quoi} ${monte ? 'augmente' : 'baisse'} de $${pc(Math.abs(t))}$ par an. Si cela continue, au bout de combien d'années aura-t-${/^La/.test(quoi) ? 'elle' : 'il'} ${monte ? 'au moins **doublé**' : 'perdu au moins **la moitié** de sa valeur'} ? Donner le plus petit nombre entier d'années.\n\n*La calculatrice est permise.*`, answer: String(n),
              hint1: 'Par quel nombre la quantité est-elle multipliée chaque année ? Et au bout de deux ans ?', hint2: `Calcule $${nb(c)}^2$, $${nb(c)}^3$, et ainsi de suite, jusqu'à ${monte ? 'dépasser $2$' : 'passer sous $0{,}5$'}.`,
              solution: `Chaque année, la quantité est multipliée par $${nb(c)}$. On cherche la première puissance ${monte ? 'supérieure à $2$' : 'inférieure à $0{,}5$'}.\n\n$${pu(n - 1)}$ et $${pu(n)}$.\n\nIl faut donc $${n}$ ans. Les taux ne s'additionnent pas : ${monte ? 'chaque hausse porte sur une quantité plus grande' : 'chaque baisse porte sur une quantité plus petite'}.`,
              fautes: [{ a: [...new Set([naif, Math.floor(ajout + 1e-9)])].map(String).filter((x) => x !== String(n)), m: `C'est ce qu'on trouve en additionnant $${pc(Math.abs(t))}$ chaque année. Or chaque pourcentage porte sur la quantité de l'année précédente.` }, ...(monte ? [] : [{ a: String(Math.ceil(100 / -t)), m: 'C\'est ce qu\'on trouve en retirant chaque année la même quantité jusqu\'à zéro. On cherche quand il ne reste que la moitié.' }])]
            });
          },
          () => { // changer de population de référence
            const K = pick([
              { tous: 'habitants d\'une ville', de: 'des habitants', A: 'vont au travail à vélo', a: 'des cyclistes', B: 'sont des femmes', b: 'des femmes', n: 'femmes', g: 'cyclistes', pA: [5, 6, 10, 12, 15, 20], q: [30, 40, 45, 60], pB: [50, 52, 48] },
              { tous: 'abonnés d\'une plateforme', de: 'des abonnés', A: 'regardent des documentaires', a: 'de ces amateurs de documentaires', B: 'ont moins de $30$ ans', b: 'des moins de $30$ ans', n: 'personnes de moins de $30$ ans', g: 'amateurs de documentaires', pA: [10, 15, 20, 25, 30, 40], q: [15, 20, 25, 30, 40], pB: [20, 25, 30, 40, 50] },
              { tous: 'patients d\'un cabinet médical', de: 'des patients', A: 'sont vaccinés contre la grippe', a: 'des vaccinés', B: 'ont plus de $65$ ans', b: 'des plus de $65$ ans', n: 'personnes de plus de $65$ ans', g: 'personnes vaccinées', pA: [20, 25, 30, 40], q: [50, 60, 70, 75, 80], pB: [20, 25, 30, 32, 35, 40] }]);
            const { a, q, b, r, e } = cherche(() => { const a = pick(K.pA), q = pick(K.q), b = pick(K.pB); return { a, q, b, r: R(a * q / b), e: R(a * q / 10) }; },
              (z) => decimales(z.r, 0) && z.r !== 30 && decimales(z.e, 0) && z.r <= 90 && ![z.a, z.q, z.b, z.e / 10, z.b * z.q / 100, z.a * z.b / 100].includes(z.r) && z.a !== z.q && z.b * z.q !== 100 * z.a && z.q !== z.b && z.a * (100 - z.q) <= 100 * (100 - z.b) && z.a !== z.b);
            return exo({
              title: 'Changer de population de référence', skill: 'Passer d\'une proportion dans un groupe à une proportion dans un autre',
              statement: `Parmi les ${K.tous}, $${pc(a)}$ ${K.A} et $${pc(b)}$ ${K.B}. De plus, $${pc(q)}$ ${K.a} ${K.B}. Quelle proportion **${K.b}** ${K.A} ?${PART}`, answer: rep(r),
              hint1: 'Imagine une population de $1\\,000$ personnes et compte-les dans chaque groupe.', hint2: `Sur $1\\,000$ personnes, il y a $${10 * b}$ ${K.n}. Combien d'entre elles sont aussi parmi les ${K.g} ?`,
              solution: `On imagine $1\\,000$ personnes : $${10 * a}$ ${K.g} et $${10 * b}$ ${K.n}.\n\nPersonnes présentes dans les deux groupes : $${nb(q / 100)} \\times ${10 * a} = ${nb(e)}$.\n\nOn les compare au groupe de la question : $\\dfrac{${nb(e)}}{${10 * b}} = ${nb(r / 100)}$, soit $${pc(r)}$ ${K.b}.`,
              fautes: [{ a: String(q), m: 'C\'est la proportion lue dans l\'autre sens : elle compte une partie du premier groupe. Ici, le groupe de référence est celui de la question.' }, { a: rep(R(a * q / 100)), m: `C'est une proportion de toute la population. On la demande seulement parmi le groupe ${K.b}.`.replace('parmi le groupe des', 'parmi les') },
                { a: rep(R(b * q / 100)), m: 'Tu as appliqué ce pourcentage au groupe de la question. Dans l\'énoncé, il porte sur l\'autre groupe.' }, { a: rep(R(a * b / 100)), m: 'Tu as multiplié les deux premières proportions. L\'énoncé donne une information plus précise sur le premier groupe : sers-t\'en.' }, { a: String(a), m: 'C\'est la proportion dans toute la population. Rien ne dit qu\'elle est la même dans chaque groupe.' }]
            });
          },
          () => { // affirmations à juger
            const t = pick([10, 20, 30, 40]), u = pick([10, 20, 30].filter((x) => x !== t)), k = rnd(3, 6), [a, b] = pick([[20, 30], [10, 15], [40, 60], [20, 25]]), w = R(100 * (b - a) / a), h = pick([25, 50, 100]), ret = R(100 - 10000 / (100 + h), 1);
            const g2 = R((cm(t) ** 2 - 1) * 100), d2 = R((1 - cm(-t) ** 2) * 100);
            const groupes = melange([
              [{ t: `Une hausse de $${pc(t)}$ suivie d'une baisse de $${pc(t)}$ donne une valeur plus petite que celle du départ.`, v: true, p: `$${nb(cm(t))} \\times ${nb(cm(-t))} = ${nb(R(cm(t) * cm(-t)))}$, plus petit que $1$.` }, { t: `Une baisse de $${pc(t)}$ suivie d'une hausse de $${pc(t)}$ ramène à la valeur de départ.`, v: false, p: `$${nb(cm(-t))} \\times ${nb(cm(t))} = ${nb(R(cm(t) * cm(-t)))}$, et non $1$.` }],
              [{ t: `Une remise de $${pc(t)}$ puis une remise de $${pc(u)}$ donnent le même prix que dans l'ordre inverse.`, v: true, p: `L'ordre des facteurs ne change pas le produit $${nb(cm(-t))} \\times ${nb(cm(-u))}$.` }, { t: `Pour une remise de $${pc(t)}$ et une remise de $${pc(u)}$, on paie moins cher si la plus forte est appliquée en premier.`, v: false, p: `L'ordre des facteurs ne change pas le produit $${nb(cm(-t))} \\times ${nb(cm(-u))}$ : le prix est le même.` }],
              [{ t: `Deux hausses successives de $${pc(t)}$ font une hausse totale de plus de $${pc(2 * t)}$.`, v: true, p: `$${nb(cm(t))}^2 = ${nb(R(cm(t) ** 2))}$ : la hausse totale est de $${pc(g2)}$.` }, { t: `Deux baisses successives de $${pc(t)}$ font une baisse totale de plus de $${pc(2 * t)}$.`, v: false, p: `$${nb(cm(-t))}^2 = ${nb(R(cm(-t) ** 2))}$ : la baisse totale est de $${pc(d2)}$ seulement.` }],
              [{ t: `Un prix multiplié par $${k}$ a augmenté de $${pc(100 * (k - 1))}$.`, v: true, p: `$${k} - 1 = ${k - 1}$, soit $+${pc(100 * (k - 1))}$.` }, { t: `Un prix multiplié par $${k}$ a augmenté de $${pc(100 * k)}$.`, v: false, p: `$${k} - 1 = ${k - 1}$, soit $+${pc(100 * (k - 1))}$ : la valeur de départ ne fait pas partie de la hausse.` }],
              [{ t: `Un taux qui passe de $${pc(a)}$ à $${pc(b)}$ a pour taux d'évolution $+${pc(w)}$.`, v: true, p: `$\\dfrac{${b} - ${a}}{${a}} = ${nb(w / 100)}$. En points, la hausse est de $${b - a}$.` }, { t: `Un taux qui passe de $${pc(a)}$ à $${pc(b)}$ a pour taux d'évolution $+${pc(b - a)}$.`, v: false, p: `Il augmente de $${b - a}$ points, mais son taux d'évolution est $\\dfrac{${b} - ${a}}{${a}} = ${nb(w / 100)}$, soit $+${pc(w)}$.` }],
              [{ t: `Pour annuler une hausse de $${pc(h)}$, il faut une baisse de moins de $${pc(h)}$.`, v: true, p: `Le coefficient du retour est $1 \\div ${nb(cm(h))}$ : la baisse est ${h === 50 ? 'd\'environ' : 'de'} $${pc(ret)}$.` }, { t: `Pour annuler une baisse de $${pc(t)}$, il faut une hausse de moins de $${pc(t)}$.`, v: false, p: `La hausse porte sur une valeur plus petite que celle du départ : elle doit dépasser $${pc(t)}$.` }]
            ]).slice(0, 4);
            const l = cherche(() => groupes.map((x) => pick(x)), (x) => { const n = x.filter((y) => y.v).length; return n >= 1 && n <= 3; });
            return multi({
              titre: 'Juger des phrases sur les pourcentages', competence: 'Raisonner sur des évolutions',
              sujet: 'Voici quatre phrases sur des pourcentages, comme on en lit dans la presse. Certaines sont vraies, les autres sont fausses.', question: 'Quelles phrases sont vraies ?', propositions: l,
              indice: 'Teste chaque phrase sur un exemple simple, avec une valeur de départ de $100$ €.', indice2: 'Traduis chaque évolution par son coefficient multiplicateur, puis compare le résultat à $1$.'
            });
          },
          () => { // évolution d'un quotient
            const [x, y, t] = pick([[-12, 10, -20], [8, 20, -10], [14, 20, -5], [26, 20, 5], [10, 25, -12], [35, 25, 8], [21, 10, 10], [32, 20, 10], [5, 25, -16], [-10, 20, -25], [-4, 20, -20], [-1, 10, -10], [-16, 5, -20], [44, 20, 20], [-10, -20, 12.5], [-4, -20, 20], [-10, -25, 20]]);
            const [quoi, par] = pick([['le nombre de médecins', 'le nombre de médecins par habitant'], ['le nombre de lits d\'hôpital', 'le nombre de lits par habitant'], ['la surface de parcs', 'la surface de parcs par habitant'], ['le nombre de logements', 'le nombre de logements par habitant']]);
            const a = quoi.startsWith('la'), dit = (v, f) => `a ${v > 0 ? 'augmenté' : f ? 'diminué' : 'baissé'} de $${pc(Math.abs(v))}$`, c = R(cm(x) / cm(y));
            return exo({
              title: 'Une quantité par habitant', skill: 'Calculer l\'évolution d\'un quotient',
              statement: `En vingt ans, dans une région, ${quoi} ${dit(x)}. Dans le même temps, la population ${dit(y)}. Quel est le taux d'évolution ${par.replace(/^le /, 'du ').replace(/^la /, 'de la ')} ?${TAUX}`, answer: rep(t),
              hint1: `${a ? 'La surface' : 'Le nombre'} par habitant est un quotient. Que devient-il si l'on part de $100$ pour $100$ habitants ?`, hint2: `Avec $100$ au départ pour $100$ habitants, on arrive à $${100 + x}$ pour $${100 + y}$ habitants.`,
              solution: `On part de $100$ pour $100$ habitants, soit $1$ par habitant.\n\nVingt ans après, on a $${100 + x}$ pour $${100 + y}$ habitants : $\\dfrac{${100 + x}}{${100 + y}} = ${nb(c)}$ par habitant.\n\nLe coefficient est $${nb(c)}$ : le taux d'évolution est $${sg(t)}$. Ce n'est pas la différence des deux taux.`,
              fautes: [{ a: rep(x - y), m: 'Tu as calculé la différence des deux taux. Pour un quotient, ce sont les coefficients multiplicateurs qu\'on divise.' }, { a: rep(x + y), m: 'Tu as additionné les deux taux. Pour une quantité « par habitant », on divise par la population.' }, { a: rep(R((cm(x) * cm(y) - 1) * 100)), m: 'Tu as multiplié les coefficients. Pour une quantité « par habitant », on divise par la population.' },
                { a: rep(R((1 / c - 1) * 100, 2)), m: 'Le quotient est à l\'envers : c\'est le nombre d\'habitants qui est au dénominateur.' }, { a: rep(R(c * 100)), m: M.cm100 }, { a: rep(x), m: 'Tu n\'as pas tenu compte de la population : elle a changé elle aussi.' }]
            });
          }
        ]
      };
    }
  });
})();

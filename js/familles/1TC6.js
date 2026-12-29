/**
 * 1TC6 (Première, maths hors spécialité : croissance exponentielle, suites géométriques, taux moyen) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/1TC6.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, txt, rep, exo, qcm, multi, tableau, programme } = G.atelier;
  const { C, fig, repere, rect, cercle, T, L } = G.atelierFigures;
  const R = (x, k = 6) => +x.toFixed(k); // efface les restes du calcul en virgule flottante
  const pc = (x) => `${nb(R(x))}\\,\\%`;
  const sg = (x) => `${x > 0 ? '+' : '-'}${pc(Math.abs(x))}`;
  const cm = (t) => R(1 + t / 100);
  const evol = (t) => `${t > 0 ? 'une hausse' : 'une baisse'} de $${pc(Math.abs(t))}$`;
  const TAUX = '\n\n*Saisir le taux en pourcentage, sans le symbole %, précédé du signe « - » pour une baisse (par exemple -12,5).*';
  const calc = (t) => `$1 ${t > 0 ? '+' : '-'} ${nb(Math.abs(t) / 100)} = ${nb(cm(t))}$`;

  /** Nombre LaTeX (« 2\,500 », « 0{,}5 ») lu à l'endroit désigné par l'expression régulière */
  const num = (s) => Number(String(s).replace(/\\,|\s/g, '').replace(/\{,\}|,/g, '.'));
  const lis = (s, re) => { const m = s.match(re); return m ? num(m[1]) : NaN; };
  /** Valeur d'un choix de QCM : « $+4\,\%$ », « $1\,200$ » */
  const lu = (t) => { const m = String(t).replace(/\$|\\,|\\%|%|€|\s/g, '').replace(/\{,\}|,/g, '.'); return /^[+-]?\d+(\.\d+)?$/.test(m) ? Number(m) : null; };
  /** Erreurs [valeur, message] : pour une réponse écrite comme pour un choix de QCM */
  const erreurs = (q, o, E) => E.filter(([v]) => Number.isFinite(v) && (q.options || Math.abs(num(q.answer) - v) > 1e-9)).flatMap(([v, m]) => (q.options
    ? q.options.filter((t) => lu(t) !== null && Math.abs(lu(t) - v) < 0.006).map((t) => ({ a: t, m }))
    : [{ a: R(v) === 0 ? '0' : o.decimal(R(v), 6), m }]));

  const M = {
    lineaire: 'Tu as ajouté la même quantité à chaque étape. Le pourcentage porte chaque fois sur la nouvelle valeur : on multiplie par le même coefficient.',
    partage: 'Tu as partagé le taux global en parts égales. Les évolutions se multiplient : cherche le coefficient qui, répété, donne le coefficient global.',
    global: 'C\'est l\'évolution sur toute la période. On demande le taux d\'une seule année, le même chaque année.',
    essai: 'Applique ce taux chaque année à une valeur de départ de $100$ : retrouves-tu l\'évolution globale ?',
    rang: 'Calcule la valeur à ce rang et au rang juste avant : la première doit avoir passé le seuil, la seconde ne doit pas l\'avoir passé.',
    signe: 'Relis le sens de l\'évolution : une hausse et une baisse n\'ont pas le même signe.'
  };

  Object.assign(G, {
    fautes_1TC6(q, o) {
      const s = q.statement, F = (E) => erreurs(q, o, E), sens = /(diminue|diminué|baisse) de/.test(s) ? -1 : 1;
      switch (q.title) {
        case 'Coefficient multiplicateur': case 'Raison et taux': {
          const t = lis(s, /de \$([\d{},]+)\\,\\%/), u = 1 + sens * t / 100;
          return F([[t / 100, sens > 0 ? 'C\'est seulement la part ajoutée. Il manque la valeur de départ, qui compte pour $1$.' : 'C\'est la part retirée. La raison donne la part qui reste.'],
            [2 - u, 'Ce nombre traduit une évolution dans l\'autre sens. Relis l\'énoncé : la quantité augmente-t-elle, ou diminue-t-elle ?'],
            [1 + sens * t / 10, 'La virgule est mal placée : pour cent veut dire « sur cent », on compte en centièmes et non en dixièmes.'], [t / 10, 'Pour cent veut dire « sur cent » : écris le taux en centièmes, puis tiens compte de la valeur de départ.'],
            [1 + sens * t, 'Pour cent veut dire « sur cent » : écris d\'abord le taux en centièmes.'], [t, 'C\'est le taux. La raison est le nombre par lequel on multiplie la quantité.'], [100 + sens * t, 'C\'est ce que deviennent $100$ unités. La raison est le nombre qui multiplie $1$ unité.']]);
        }
        case 'Terme d\'une suite géométrique': {
          const u0 = lis(s, /u\(0\) = ([\d\\,{}]+)\$/), a = lis(s, /raison \$(?:q = )?([\d{},]+)\$/), n = lis(s, /(?:Calculer|vaut) \$u\((\d+)\)/);
          return F([[u0 + n * a, 'Ajouter la raison à chaque étape, c\'est la règle d\'une suite arithmétique. Ici, on multiplie.'], [u0 * a * n, `Multiplier $${n}$ fois de suite par la raison, c'est utiliser une puissance : ce n'est pas multiplier par $${n}$.`],
            [u0 * a ** (n + 1), 'Compte les multiplications : une pour aller de $u(0)$ à $u(1)$, une de plus pour $u(2)$, et ainsi de suite.'], [u0 * a ** (n - 1), 'Compte les multiplications : une pour aller de $u(0)$ à $u(1)$, une de plus pour $u(2)$, et ainsi de suite.'],
            [(u0 * a) ** n, 'La puissance porte seulement sur la raison. Calcule-la d\'abord, puis multiplie par le premier terme.'], [a ** n, 'C\'est la puissance de la raison. Il reste à tenir compte du premier terme.']]);
        }
        case 'Nature d\'une croissance lue sur un graphique':
          return [{ a: /./, m: 'Pars de $u(0)$ et applique cette règle plusieurs fois : elle doit redonner chacun des points, jusqu\'au dernier.' }];
        case 'Relation de récurrence géométrique': {
          const t = lis(s, /de \$([\d{},]+)\\,\\%/);
          return [{ a: /u\(n\) [+-] 0/, m: `Cette relation ajoute ou retire toujours le même petit nombre. Le pourcentage est une part de $u(n)$ : il change avec $u(n)$.` },
            { a: /u\(n\) [+-] \d/, m: `Tu as traduit $${pc(t)}$ par $${nb(t)}$ unités. Un pourcentage est une part de la valeur atteinte, pas un nombre fixe.` },
            { a: /= 0/, m: sens > 0 ? 'Cette relation ne garde que la part ajoutée : la quantité s\'effondrerait. Il faut aussi garder la valeur précédente.' : 'Cette relation garde seulement la part retirée. On cherche la part qui reste chaque fois.' }];
        }
        case 'Variation d\'une suite géométrique': case 'Variation de x ↦ aˣ': case 'Sens de variation d\'une fonction exponentielle':
          return [{ a: /constante/, m: 'Pour rester constante, il faudrait multiplier par $1$ à chaque étape. Est-ce le cas ?' },
            { a: /n'est ni|puis/, m: 'On multiplie toujours par le même nombre positif : la variation se fait toujours dans le même sens.' },
            { a: /./, m: 'Calcule les valeurs aux rangs $0$, $1$ et $2$. Que devient un nombre positif multiplié par ce nombre ?' }];
        case 'Taux à partir de deux termes': {
          const [A, B] = [...s.matchAll(/u\(\d+\) = ([\d\\,{}]+)\$/g)].map((m) => num(m[1]));
          return F([[100 * B / A, 'C\'est la valeur d\'arrivée en pourcentage de la valeur de départ. Le taux compare cette valeur à $100\\,\\%$.'], [B / A, 'C\'est la raison. Il reste à la traduire en taux d\'évolution.'], [B - A, 'C\'est la différence des deux termes, pas un pourcentage. Compare-la au premier des deux.'],
            [(A - B) / A * 100, M.signe], [(B - A) / B * 100, 'Tu as divisé par le terme d\'arrivée. Un taux d\'évolution se calcule sur la valeur de départ.'], [(B - A) / A, 'C\'est le taux en écriture décimale. L\'énoncé le demande en pourcentage.']]).concat(q.options ? [{ a: /./, m: 'Applique ce taux au premier des deux termes : retrouves-tu l\'autre ?' }] : []);
        }
        case 'Propriétés des puissances': {
          const P = [...s.matchAll(/(\d+)\^\{(\d+(?:\{,\}\d+)?)\}/g)].map((m) => [Number(m[1]), num(m[2])]), a = P[0][0], x = P[0][1];
          const op = /\\frac/.test(s) ? '-' : /\\left\(/.test(s) ? '^' : '+', y = op === '^' ? lis(s, /\\right\)\^\{([\d{},]+)\}/) : P[1][1], e = R(op === '+' ? x + y : op === '-' ? x - y : x * y);
          const compte = 'Reprends le calcul avec les exposants, puis compte bien les facteurs de la puissance.';
          return [{ a: /\^/, m: 'Tu as multiplié les exposants. C\'est la règle pour une puissance de puissance ; ici, on multiplie deux puissances.' }].filter(() => q.options).concat(F([
            [e, 'C\'est l\'exposant trouvé. Il reste à calculer la puissance.'], [a * e, `Tu as multiplié $${a}$ par l'exposant. Une puissance est un produit de facteurs tous égaux à $${a}$.`],
            ...(op === '+' ? [[a ** Math.round(x * y), 'Pour multiplier deux puissances d\'un même nombre, que fait-on des exposants : une somme ou un produit ?'], [(a * a) ** e, 'Quand on multiplie des puissances d\'un même nombre, ce nombre ne change pas : seuls les exposants se combinent.']] : []),
            ...[e + 1, e - 1].map((x) => [a ** x, compte])])).concat(q.options ? [{ a: /./, m: compte }] : []);
        }
        case 'Valeur après plusieurs évolutions': {
          const P = lis(s, /vaut \$([\d\\,]+)\$/), t = sens * lis(s, /de \$(\d+)\\,\\%/), n = lis(s, /bout de \$(\d+)\$/), c = cm(t);
          return F([[P * (1 + n * t / 100), `Tu as compté $${n}$ fois le même montant. Dès la deuxième année, le pourcentage porte sur une valeur qui a changé.`], [P * c, 'C\'est la valeur au bout d\'une seule année. Relis la durée demandée.'],
            [P * c ** (n + 1), 'Compte les années : le coefficient multiplie la valeur une fois par an.'], [P * cm(-t) ** n, M.signe], [Math.abs(P * c ** n - P), 'C\'est la variation totale. On demande la valeur atteinte.']]);
        }
        case 'Retrouver le premier terme': {
          const a = lis(s, /raison \$([\d{},]+)\$/), n = lis(s, /u\((\d+)\) = /), v = lis(s, /u\(\d+\) = ([\d\\,{}]+)\$/);
          return F([[v * a ** n, 'Tu as continué vers les termes suivants. Pour revenir au premier terme, on fait l\'opération inverse.'], [v / (a * n), `Pour revenir à $u(0)$, il faut défaire $${n}$ multiplications successives par la raison : on divise par une puissance.`],
            [v / a, 'Tu es revenu d\'une seule étape. Combien y en a-t-il jusqu\'à $u(0)$ ?'], [v - n * a, 'Tu as retiré la raison à chaque étape : c\'est la règle d\'une suite arithmétique. Ici, les termes ont été multipliés.']]);
        }
        case 'Prolonger une croissance exponentielle': {
          const u = [...((s.match(/aria-label="([^"]*)"/) || ['', ''])[1]).matchAll(/\((\d+) ; ([\d,]+)\)/g)].map((m) => num(m[2])), z = u[u.length - 1], y = u[u.length - 2], a = z / y;
          return F([[z + (z - y), 'Tu as répété la dernière différence, comme si les points étaient alignés. Ici, on multiplie toujours par le même nombre.'], [z, 'C\'est le dernier terme représenté. On demande le suivant.'], [z * a * a, 'Tu as avancé de deux étapes. On demande le terme qui suit le dernier point.'],
            [y, 'Tu es revenu en arrière : c\'est l\'avant-dernier terme représenté.'], [z + a, 'Tu as ajouté la raison. Dans une suite géométrique, on multiplie par la raison.']]);
        }
        case 'Corriger l\'erreur : taux d\'évolution moyen': {
          const g = sens * lis(s, /de \$([\d{},]+)\\,\\%/), k = R(100 * Math.sqrt(1 + g / 100), 2);
          return F([[g / 2, M.partage], [g, M.global], [k / 100, 'C\'est le coefficient annuel. Il reste à le traduire en pourcentage.'], [k, 'C\'est ce que deviennent $100$ au bout d\'un an. Le taux est l\'écart avec $100$.'], [-k, 'C\'est la part qui reste au bout d\'un an. Le taux est l\'écart avec $100$.'],
            [100 - k, M.signe], ...(g < 0 ? [[R(100 * Math.sqrt(-g / 100) - 100, 2), 'Pour une baisse, le coefficient donne la part qui reste, pas la part perdue. Reprends le coefficient sur deux ans.']] : [])]);
        }
        case 'Trouver l\'erreur : taux d\'évolution moyen':
          return [{ a: ['1', '2', '3'].filter((x) => x !== String(q.answer)), m: 'Refais cette ligne en partant de la précédente, supposée juste. Si tu trouves la même chose, l\'erreur n\'est pas là.' }];
        case 'Taux d\'évolution moyen': {
          const m = s.match(/de \$([\d\\,]+)\$ en (\d+) à \$([\d\\,]+)\$ en (\d+)/), n = m ? m[4] - m[2] : lis(s, /En \$(\d+)\$ ans/), g = m ? 100 * num(m[3]) / num(m[1]) - 100 : sens * lis(s, /de \$([\d{},]+)\\,\\%/), t = R(100 * (1 + g / 100) ** (1 / n) - 100, 4);
          return F([[g / n, M.partage], ...(q.options ? [] : [[R(g / n, 1), M.partage], [R(g / n, 2), M.partage]]), [g, M.global], [-t, M.signe], [100 + t, 'C\'est ce que deviennent $100$ au bout d\'un an. Le taux est l\'écart avec $100$.'], [t * n, M.essai], [2 * t, M.essai], [9, M.essai], [1 + t / 100, 'C\'est le coefficient moyen. Il reste à le traduire en taux.']]).concat(q.options ? [{ a: /./, m: M.essai }] : []);
        }
        case 'Exposant 1/n': case 'Exposant $\\frac{1}{n}$': {
          const f = /\\frac\{1\}/.test(s), b = f ? lis(s, /\$([\d\\,{}]+?)\^\{\\frac/) : lis(s, /= ([\d\\,{}]+)\$/), n = f ? lis(s, /\\frac\{1\}\{(\d)\}/) : lis(s, /x\^\{?(\d)/), r = R(b ** (1 / n));
          const flou = n > 2 && Math.abs(b / n - Math.sqrt(b)) < 1e-9; // deux erreurs, un même nombre : message commun
          return F([...(flou ? [] : [[b / n, `Tu as divisé par $${n}$. L'exposant $\\frac{1}{${n}}$ ne partage pas en $${n}$ : il défait la puissance $${n}$.`]]), [b ** n, `Tu as calculé la puissance $${n}$ de ce nombre. On cherche le chemin inverse.`],
            ...(n > 2 && !flou ? [[Math.sqrt(b), `C'est la racine carrée : elle défait un carré. Ici, il faut défaire une puissance $${n}$.`]] : []), ...[2 * r, r + 1, b * n, ...(flou ? [b / n] : [])].map((x) => [x, `Calcule la puissance $${n}$ de ce nombre : retrouves-tu la valeur de l'énoncé ?`])]);
        }
        case 'Seuil d\'une croissance exponentielle': {
          const v = [...s.matchAll(/\$(\d[\d\\,]*)\$/g)].map((m) => num(m[1])), S = v[v.length - 1], u0 = v.find((x) => x > 3), a = /double/.test(s) ? 2 : /multiplié par \$3/.test(s) ? 3 : 0.5;
          let n = 0; while (a > 1 ? u0 * a ** n <= S : u0 * a ** n >= S) n++;
          return F([[n - 1, M.rang], [n + 1, M.rang], [n + 2, M.rang], [n - 2, M.rang], 
            ...(a > 1 ? [[Math.floor((S - u0) / (u0 * (a - 1))) + 1, M.lineaire]] : [])]);
        }
        case 'Seuil avec Python':
          return [{ a: /3/, m: 'Avec cette valeur de `n`, compare `u` à $500$ : la condition est-elle encore vraie ?'.replace(/`/g, '') }, { a: /500/, m: 'C\'est le seuil. Regarde la dernière ligne : quelle variable le programme affiche-t-il ?' }, { a: /5/, m: 'La boucle s\'arrête dès que la condition devient fausse. Dresse la liste des valeurs de u, une par passage.' }];
        case 'Image par x ↦ k·aˣ': {
          const m = s.match(/f\(x\) = ([\d\\,]+) \\times ([\d{},]+)\^x/), P = num(m[1]), a = num(m[2]), x = lis(s, /\$f\(([\d{},]+)\)\$/);
          return F([[P * a * x, `Tu as multiplié $${nb(a)}$ par l'exposant. Une puissance n'est pas un produit par l'exposant.`], [a ** x, 'C\'est la puissance seule. Il reste à multiplier par le premier nombre de la formule.'], [P * a ** Math.floor(x), 'Tu as oublié la partie $0{,}5$ de l\'exposant : elle correspond à une racine carrée.'],
            [P * a ** Math.ceil(x), 'Tu as arrondi l\'exposant à l\'entier supérieur. La partie $0{,}5$ correspond à une racine carrée.'], [P * (a ** Math.floor(x) + Math.sqrt(a)), 'Pour réunir deux puissances d\'un même nombre dont on additionne les exposants, on multiplie leurs valeurs.']]);
        }
        case 'Linéaire ou exponentiel': {
          if (q.options && q.options.some((t) => /placement/i.test(t))) return [{ a: /égaux/, m: 'Calcule les deux capitaux au bout de deux ans, sans t\'arrêter à la première année.' }, { a: /placement B/, m: 'Calcule les deux capitaux au bout de deux ans : $5\\,\\%$ de $1\\,000$ € font-ils plus ou moins que $60$ € ?' }, { a: /./, m: 'C\'est l\'écart au bout d\'une seule année. Relis la durée demandée.' }];
          const P = lis(s, /vaut \$([\d\\,]+)\$/), t = lis(s, /de \$(\d+)\\,\\%/), n = lis(s, /bout de \$(\d+)\$/), A = P * (1 + n * t / 100), B = P * cm(t) ** n;
          return F([[0, 'Les deux modèles donnent la même valeur la première année seulement. Calcule la suite, année par année.'], [B, 'C\'est la valeur donnée par le modèle B. On demande de combien elle dépasse celle du modèle A.'], [A, 'C\'est la valeur donnée par le modèle A. On demande un écart.'], [B - P, 'Tu as comparé le modèle B à la valeur de départ. Compare-le au modèle A, au même moment.'],
            [A - P, 'Tu as comparé le modèle A à la valeur de départ. Compare les deux modèles entre eux.'], [B / cm(t) * t / 100, 'C\'est la hausse de la dernière année dans le modèle B. On demande l\'écart entre les deux modèles.']]);
        }
        case 'Taux moyen et prévision': {
          const m = s.match(/\$([\d\\,]+)\$ donateurs en (\d+) et \$([\d\\,]+)\$ en (\d+)/), A = num(m[1]), B = num(m[3]), n = m[4] - m[2], g = B / A, c = R(g ** (1 / n), 4);
          return F([[Math.round(B + (B - A) / n), 'Tu as prolongé la même variation, en nombre de donateurs. Ici, c\'est le taux qui reste le même.'], [Math.round(B * g), 'Tu as appliqué l\'évolution de toute la période. Il ne s\'écoule qu\'une année de plus.'], [Math.round(B * (1 + (g - 1) / n)), M.partage], [B * (1 + (g - 1) / n), M.partage],
            [A * c, 'Tu es parti de la première année. La prévision part du dernier nombre connu.'], [B * c * c, 'Compte les années entre le dernier nombre connu et la prévision.']]);
        }
        case 'Demi-vie': {
          const h = lis(s, /toutes les \$(\d+)\$/), a = lis(s, /injecte \$([\d\\,]+)\$/), b = lis(s, /reste-t-il \$([\d\\,{}]+)\$/), k = Math.round(Math.log2(a / b));
          return F([[k, 'C\'est le nombre de fois où la quantité a été divisée par $2$. On demande une durée en heures.'], [a / b * h, `La quantité a été divisée par $${a / b}$, mais par $2$ à chaque étape. Combien d'étapes cela fait-il ?`], [a / b, 'C\'est le quotient des deux quantités. Combien de divisions par $2$ donnent ce quotient ?'],
            [h, `Au bout de $${h}$ heures, la quantité n'a été divisée par $2$ qu'une fois.`], ...[k + 1, k - 1].map((x) => [x * h, 'Écris la liste des quantités, une division par $2$ après l\'autre, et compte les divisions.'])]);
        }
        case 'Évolutions successives et taux moyen': {
          const [a, b] = [...s.matchAll(/(augmenté|baissé) de \$(\d+)\\,\\%/g)].map((m) => (m[1] === 'baissé' ? -1 : 1) * m[2]), g = 100 * cm(a) * cm(b) - 100, t = R(100 * Math.sqrt(cm(a) * cm(b)) - 100, 4);
          return F([[(a + b) / 2, 'Tu as fait la moyenne des deux taux. Ils ne portent pas sur la même valeur : multiplie d\'abord les coefficients.'], [a + b, 'Tu as additionné les deux taux. Ils ne portent pas sur la même valeur : multiplie les coefficients.'], [g, M.global.replace('toute la période', 'les deux années')], [g / 2, M.partage], [-t, M.signe], [100 + t, 'C\'est ce que deviennent $100$ au bout d\'un an. Le taux est l\'écart avec $100$.']]);
        }
        default: return [];
      }
    },

    familles_1TC6() {
      return {
        1: [
          () => { // ajouter ou multiplier : reconnaître la situation
            const exp = Math.random() < 0.5, t = rnd(3, 9);
            const E = [
              [`Le prix d'un abonnement augmente de $${pc(t)}$ chaque année.`, `le prix est multiplié chaque année par $${nb(cm(t))}$`],
              ['Une machine perd chaque année un cinquième de la valeur qu\'elle avait un an plus tôt.', 'la valeur est multipliée chaque année par $0{,}8$'],
              [`Le nombre de partages d'une vidéo ${pick(['double', 'triple'])} toutes les heures.`, 'le nombre est multiplié à chaque étape par le même nombre'],
              [`Une dette grossit chaque mois de $${pc(pick([1, 1.5, 2]))}$ de la somme due à ce moment-là.`, 'le pourcentage porte sur la nouvelle dette, donc la dette est multipliée chaque mois par le même nombre'],
              ['Chaque heure, la moitié de ce qui reste d\'un médicament disparaît.', 'la quantité est multipliée chaque heure par $0{,}5$']
            ].map(([a, b]) => ({ t: a, e: true, p: `Exponentielle : ${b}.` }));
            const A = [
              [`Le prix d'un forfait augmente de $${t}$ € chaque année.`, `on ajoute $${t}$ € chaque année`],
              [`Une bougie perd $${pick([1, 2, 3])}$ cm par heure.`, 'on retire la même longueur chaque heure'],
              [`Un placement rapporte chaque année $${pc(pick([2, 3, 4]))}$ de la somme versée le premier jour.`, 'la somme du premier jour ne change pas, donc on ajoute chaque année le même montant'],
              [`Une citerne se vide de $${pick([20, 30, 40])}$ litres par jour.`, 'on retire le même volume chaque jour'],
              [`Une salle de sport gagne $${pick([15, 25, 40])}$ abonnés chaque mois.`, 'on ajoute chaque mois le même nombre']
            ].map(([a, b]) => ({ t: a, e: false, p: `Linéaire : ${b}.` }));
            const k = rnd(1, 3), l = melange(tire(E, k).concat(tire(A, 4 - k))).map((x) => ({ t: x.t, v: x.e === exp, p: x.p }));
            return multi({
              titre: 'Somme fixe ou pourcentage fixe ?', competence: 'Reconnaître une croissance linéaire ou exponentielle',
              sujet: 'Voici quatre situations. Chacune évolue de façon **linéaire** ou de façon **exponentielle**.', question: `Quelles situations évoluent de façon ${exp ? 'exponentielle' : 'linéaire'} ?`, propositions: l,
              indice: 'À chaque étape, est-ce qu\'on ajoute (ou retire) toujours le même nombre, ou est-ce qu\'on multiplie toujours par le même nombre ?',
              indice2: 'Quand tu lis un pourcentage ou une fraction, demande-toi de quoi : d\'une somme qui ne change jamais, ou de la valeur du moment ?'
            });
          },
          () => { // d'une formule au taux
            const [quoi, etape, U, V] = pick([['le nombre d\'abonnés d\'une chaîne de vidéos', 'mois', [2, 4, 5, 6, 7, 12, 30, 35, 40, 60], [800, 1500, 2400]], ['la valeur d\'une machine, en euros,', 'années', [-5, -10, -12, -20, -25, -30, -35, -40], [6000, 9000, 14000]],
              ['le nombre de partages d\'une photo', 'jours', [50, 70, 80, 120, 150, 200], [20, 40, 60]], ['la quantité d\'un médicament dans le sang, en mg,', 'heures', [-10, -20, -30, -40, -60, -70, -75], [200, 300, 500]]]), t = pick(U), u0 = pick(V), c = cm(t), direct = Math.random() < 0.5;
            const u = t > 0 ? 'augmente' : 'diminue';
            return exo({
              title: 'Faire parler une formule', skill: 'Interpréter la raison d\'une suite géométrique',
              statement: `On modélise ${quoi} au bout de $n$ ${etape} par la suite $u$ telle que ${direct ? `$u(n) = ${nb(u0)} \\times ${nb(c)}^n$` : `$u(0) = ${nb(u0)}$ et $u(n+1) = ${nb(c)} \\times u(n)$`}. Quel est le taux d'évolution d'une étape à la suivante ?${TAUX}`, answer: rep(t),
              hint1: 'Par quel nombre multiplie-t-on à chaque étape ? Ce nombre est-il plus grand ou plus petit que $1$ ?', hint2: `Compare $${nb(c)}$ à $1$ : calcule $${nb(c)} - 1$, puis passe en pourcentage.`,
              solution: `À chaque étape, on multiplie par $${nb(c)}$.\n\n$${nb(c)} - 1 = ${nb(R(c - 1))}$ : cette grandeur ${u} de $${pc(Math.abs(t))}$ à chaque étape. Le taux est $${sg(t)}$.`,
              fautes: [{ a: rep(R(100 * c)), m: 'C\'est ce que deviennent $100$ unités après une étape. Le taux est l\'écart avec $100$.' }, { a: rep(c), m: 'C\'est le coefficient multiplicateur. Il reste à le traduire en taux d\'évolution.' }, { a: rep(-t), m: 'Regarde si le coefficient est plus grand ou plus petit que $1$ : c\'est lui qui donne le sens de l\'évolution.' },
                { a: rep(R(c - 1)), m: 'C\'est le taux en écriture décimale. L\'énoncé le demande en pourcentage.' }, { a: String(u0), m: 'C\'est la valeur de départ. On cherche de combien elle varie, en pourcentage.' }].filter((f) => f.a !== rep(t))
            });
          },
          () => { // lecture d'une courbe de décroissance
            const [quoi, unite, d, un, X0] = pick([['La quantité de caféine dans le sang d\'une personne', 'mg', 'heures', 'heure', [80, 160, 240]], ['La masse d\'une substance radioactive', 'mg', 'jours', 'jour', [80, 160, 400]], ['La quantité d\'un médicament dans le sang', 'mg', 'heures', 'heure', [160, 240, 400]]]);
            const v = rnd(0, 2), [m, h, k] = cherche(() => [pick(X0), rnd(2, 4), rnd(1, 3)], ([a, b, c]) => a / 2 ** c !== b * c && !(v === 2 && c > 2)), pas = m / 8, f = (x) => m * 0.5 ** (x / h), xm = 3 * h + 1;
            const S = repere({ x: [0, xm], y: [0, m + pas / 2], pasX: 1, pasY: pas, courbes: [{ f, c: C.bleu, a: xm - 0.2 }],
              plus: ({ X, Y }) => [0, 1, 2, 3].map((i) => cercle(X(i * h), Y(m / 2 ** i), 3.8, { fond: C.bleu, f: 1, c: C.bleu, w: 1 })).join('') + T(X(xm), Y(0) + 34, d, { a: 'end', t: 14 }) + T(X(0) + 8, Y(m) - 8, unite, { a: 'start', t: 14 }),
              dit: `Courbe qui descend de moins en moins vite, avec le temps en ${d} sur l'axe horizontal, gradué de 1 en 1, et la quantité en ${unite} sur l'axe vertical, gradué de ${pas} en ${pas}. Points marqués : ${[0, 1, 2, 3].map((i) => `(${i * h} ; ${txt(m / 2 ** i)})`).join(', ')}.` });
            const y = m / 2 ** k, x = k * h, P = `${quoi} diminue de façon exponentielle.${S}`;
            const Q = [`Quelle quantité reste-t-il au bout de $${x}$ ${d}, en ${unite} ?`, `Au bout de combien de ${d} reste-t-il $${y}$ ${unite} ?`, `En combien de ${d} la quantité est-elle divisée par $${2 ** k}$, à partir du début ?`][v], bon = v === 0 ? y : x;
            return exo({
              title: 'Lire une courbe de décroissance', skill: 'Exploiter la courbe d\'une fonction exponentielle',
              statement: `${P}${Q}`, answer: String(bon),
              hint1: 'Sur quel axe lit-on le temps ? Sur quel axe lit-on la quantité ?', hint2: v === 0 ? `Pars de $${x}$ sur l'axe horizontal, monte jusqu'à la courbe, puis lis la hauteur du point.` : v === 1 ? `Pars de $${y}$ sur l'axe vertical, va jusqu'à la courbe, puis descends lire le temps.` : `Au début, il y a $${m}$ ${unite}. Combien y en a-t-il après cette division ?`,
              solution: (v === 2 ? `Au début, il y a $${m}$ ${unite}. Divisée par $${2 ** k}$, la quantité vaut $${m} \\div ${2 ** k} = ${y}$ ${unite}.\n\n` : '') + `La courbe passe par le point $(${x} ; ${y})$ : au bout de $${x}$ ${d}, il reste $${y}$ ${unite}.\n\nOn remarque que la quantité est divisée par $2$ tous les $${h}$ ${d}.`.replace('tous les', d === 'heures' ? 'toutes les' : 'tous les'),
              fautes: [{ a: String(m), m: 'C\'est la quantité de départ. Cherche le bon point sur la courbe.' }, ...(v ? [{ a: String(y), m: `C'est une quantité en ${unite}. On demande un temps, lu sur l'axe horizontal.` }, ...(k > 1 ? [{ a: String(h), m: `À ce moment-là, il reste encore la moitié de la quantité de départ. Continue sur la courbe.` }] : []), ...(k === h ? [] : [{ a: String(k), m: `Lis le temps sur l'axe horizontal, en ${d}, sous le point de la courbe.` }])]
                : [{ a: String(x), m: 'C\'est le temps donné dans l\'énoncé. On demande la quantité, lue sur l\'axe vertical.' }, { a: String(m - y), m: 'C\'est la quantité éliminée. On demande celle qui reste.' }, ...(k > 1 ? [{ a: String(m / 2), m: 'C\'est la quantité au premier point marqué après le départ. Lis de nouveau le temps demandé.' }] : [])])].filter((e) => e.a !== String(bon))
            });
          }
        ],
        2: [
          () => { // un tableau de valeurs, un modèle
            const [a, b] = pick([[500, 600], [400, 600], [1000, 1100], [2000, 1800], [1000, 800], [640, 480], [2000, 2600], [3000, 2400], [800, 1200], [1500, 1800], [5000, 6000], [4000, 3600]]), c = R(b / a), d = b - a, geo = Math.random() < 0.55;
            const u = [0, 1, 2, 3].map((n) => (geo ? R(a * c ** n) : a + n * d)), quoi = pick(['Nombre de visiteurs d\'un musée', 'Nombre d\'arbres d\'un verger', 'Nombre de vues d\'un site', 'Nombre de livres prêtés']);
            const E = `$u(n) = ${nb(a)} \\times ${nb(c)}^n$`, A = `$u(n) = ${nb(a)} ${d > 0 ? '+' : '-'} ${nb(Math.abs(d))}n$`, part = `$u(n) = ${nb(a)} \\times ${nb(R(Math.abs(c - 1)))}^n$`, sens = `$u(n) = ${nb(a)} \\times ${nb(R(2 - c))}^n$`, opp = `$u(n) = ${nb(a)} ${d > 0 ? '-' : '+'} ${nb(Math.abs(d))}n$`;
            const mv = 'Avec cette formule, $u(1)$ est-il plus grand ou plus petit que $u(0)$ ? Compare avec le tableau.';
            return qcm({
              title: 'Trouver le modèle d\'un tableau de mesures', skill: 'Choisir entre un modèle linéaire et un modèle exponentiel',
              statement: `On a relevé une grandeur chaque année.\n\n${tableau([['Année $n$', '$0$', '$1$', '$2$', '$3$'], [quoi, ...u.map((x) => `$${nb(x)}$`)]])}\n\nQuelle formule redonne **toutes** les valeurs du tableau ?`,
              bon: geo ? E : A, faux: [[geo ? A : E, 'Cette formule redonne les deux premières valeurs. Teste-la aussi avec $n = 2$ et $n = 3$.'], ...melange([[part, 'Calcule $u(1)$ avec cette formule et compare avec le tableau : ce nombre n\'est que l\'écart entre le quotient et $1$.'], [sens, mv], [opp, mv]])],
              hint1: 'Calcule les différences entre deux valeurs qui se suivent, puis leurs quotients. Lesquels sont constants ?', hint2: `De la première valeur à la deuxième : la différence est $${nb(d)}$ et le quotient est $${nb(c)}$. Et ensuite ?`,
              solution: geo ? `Les différences changent : $${nb(u[1] - u[0])}$, puis $${nb(u[2] - u[1])}$. Le modèle n'est pas linéaire.\n\nLes quotients sont égaux : $${nb(u[1])} \\div ${nb(u[0])} = ${nb(c)}$ et $${nb(u[2])} \\div ${nb(u[1])} = ${nb(c)}$, et de même ensuite. On part de $${nb(a)}$ et on multiplie par $${nb(c)}$ chaque année : ${E}.`
                : `Les différences sont toutes égales à $${nb(d)}$ : le modèle est linéaire. On part de $${nb(a)}$ et on ${d > 0 ? 'ajoute' : 'retire'} $${nb(Math.abs(d))}$ chaque année : ${A}.\n\nLe premier quotient vaut $${nb(c)}$, mais les suivants sont différents.`
            });
          },
          () => { // une courbe, une formule
            const [k, a] = pick([[2, 1.5], [3, 2], [4, 1.5], [5, 2], [2, 3], [5, 1.2], [6, 1.5], [8, 0.5], [6, 0.5], [4, 0.5], [10, 0.5], [10, 0.2], [5, 0.4], [4, 0.75], [5, 0.8], [10, 0.7], [10, 0.6], [8, 0.75]]), y1 = R(k * a), ym = a > 1 ? 12 : k + 1, bout = a > 1 ? Math.log(ym / k) / Math.log(a) : 4, xm = Math.min(4, Math.ceil(bout)), fin = Math.min(xm, bout), f = (x) => k * a ** x;
            const S = repere({ x: [0, xm + 0.3], y: [0, ym], pasX: 1, pasY: 1, courbes: [{ f, c: C.rouge, a: fin }], plus: ({ X, Y }) => [0, 1].map((x) => cercle(X(x), Y(f(x)), 4.2, { fond: C.rouge, f: 1, c: C.rouge, w: 1 })).join(''),
              dit: `Courbe d'une fonction f pour x positif, axes gradués de 1 en 1. Elle ${a > 1 ? 'monte de plus en plus vite' : 'descend de moins en moins vite'}, sans être une droite. Deux points sont marqués : (0 ; ${k}) et (1 ; ${txt(y1)}).` });
            const e = (u, v) => `$f(x) = ${nb(u)} \\times ${nb(v)}^x$`, d = R(y1 - k), inv = a === 2 ? 0.5 : a === 0.5 ? 2 : a === 3 ? null : R(2 - a);
            const droite = [`$f(x) = ${k} ${d > 0 ? '+' : '-'} ${Math.abs(d) === 1 ? '' : nb(Math.abs(d))}x$`, 'Cette formule donne bien les deux points marqués, mais sa courbe est une droite. Regarde la forme de la courbe.'];
            return qcm({
              title: 'Reconnaître la formule d\'une courbe', skill: 'Relier une courbe exponentielle à son expression',
              statement: `Voici la courbe d'une fonction $f$ de la forme $x \\mapsto k \\times a^x$ ou de la forme $x \\mapsto mx + p$.${S}Quelle est l'expression de $f(x)$ ?`,
              bon: e(k, a), faux: [droite, ...melange([[e(a, k), 'Remplace $x$ par $0$ dans cette formule : la courbe ne partirait pas du bon point.'], [e(k, y1), 'Remplace $x$ par $1$ dans cette formule et compare avec le deuxième point marqué : la valeur en $1$ n\'est pas le nombre à mettre à la puissance.'], ...(inv ? [[e(k, inv), 'Avec ce nombre à la puissance $x$, la courbe irait dans l\'autre sens. Compare la hauteur des deux points marqués.']] : [])])],
              hint1: 'La courbe est-elle une droite ? Quelle est la hauteur du point d\'abscisse $0$ ?', hint2: `La courbe passe par $(0 ; ${k})$ et par $(1 ; ${nb(y1)})$. Par quel nombre multiplie-t-on pour passer de l'un à l'autre ?`,
              solution: `La courbe n'est pas une droite : $f(x) = k \\times a^x$.\n\n• En $0$, $a^0 = 1$, donc $f(0) = k$. On lit $k = ${k}$.\n• En $1$, $f(1) = k \\times a$. On lit $${nb(y1)}$, donc $a = ${nb(y1)} \\div ${k} = ${nb(a)}$.\n\nAinsi, ${e(k, a)}.`
            });
          },
          () => { // comparer à la somme des taux, sans calculer
            const p = (l) => pick(l), sens = () => pick(['plus', 'moins', 'juste']);
            const K = [
              () => { const n = rnd(3, 6), t = pick([4, 5, 6, 8, 10]), c = sens(); return { t: `$${n}$ hausses successives de $${pc(t)}$ donnent en tout une hausse ${c === 'juste' ? `de $${pc(n * t)}$ exactement` : `de ${c} de $${pc(n * t)}$`}.`, v: c === 'plus', p: `chaque hausse porte sur une valeur plus grande que la précédente : la hausse totale dépasse $${pc(n * t)}$` }; },
              () => { const n = rnd(3, 5), t = pick([5, 10, 12, 15]), c = sens(); return { t: `$${n}$ baisses successives de $${pc(t)}$ donnent en tout une baisse ${c === 'juste' ? `de $${pc(n * t)}$ exactement` : `de ${c} de $${pc(n * t)}$`}.`, v: c === 'moins', p: `chaque baisse porte sur une valeur plus petite que la précédente : la baisse totale n'atteint pas $${pc(n * t)}$` }; },
              () => { const t = pick([10, 20, 25, 40]), c = sens(); return { t: `Un prix augmente de $${pc(t)}$, puis baisse de $${pc(t)}$ : il est ${c === 'juste' ? 'revenu exactement au prix de départ' : `${c} élevé qu'au départ`}.`, v: c === 'moins', p: 'la baisse porte sur un prix plus grand que celui du départ : elle retire plus que la hausse n\'a ajouté' }; },
              () => { const [n, t] = p([[4, 25], [5, 20], [2, 50]]), v = Math.random() < 0.5; return { t: `Après $${n}$ baisses successives de $${pc(t)}$, il ${v ? 'reste encore quelque chose' : 'ne reste plus rien'}.`, v, p: `on multiplie $${n}$ fois par $${nb(cm(-t))}$ : le résultat est petit, mais il n'est pas nul` }; },
              () => { const [n, t] = p([[10, 10], [5, 20], [20, 5], [4, 25]]), c = sens(); return { t: `Après $${n}$ hausses successives de $${pc(t)}$, une quantité ${c === 'juste' ? 'a exactement doublé' : `a été multipliée par ${c} de $2$`}.`, v: c === 'plus', p: 'la somme des taux est $100\\,\\%$, mais chaque hausse porte aussi sur les hausses précédentes : on dépasse le double' }; }
            ];
            const l = cherche(() => tire(K, 4).map((f) => f()), (x) => x.some((y) => y.v) && x.some((y) => !y.v));
            return multi({
              titre: 'Plus ou moins que la somme des pourcentages ?', competence: 'Prévoir l\'effet d\'évolutions successives',
              sujet: 'On juge ces quatre affirmations **sans calculatrice**.', question: 'Quelles affirmations sont vraies ?', propositions: l.map((x) => ({ t: x.t, v: x.v, p: `${x.p[0].toUpperCase()}${x.p.slice(1)}.` })),
              indice: 'La deuxième évolution ne porte pas sur la valeur de départ. Porte-t-elle sur une valeur plus grande ou plus petite ?', indice2: 'Teste chaque phrase avec une valeur de départ de $100$ et les deux premières évolutions.'
            });
          }
        ],
        3: [
          () => { // lire une boucle de seuil
            const an = Math.random() < 0.4;
            const D = cherche(() => {
              const [quoi, q, U] = pick([['La valeur d\'un ordinateur, en euros', 0.8, [900, 1200, 1500]], ['La valeur d\'un scooter, en euros', 0.7, [2000, 3000, 4000]], ['La valeur d\'une machine, en euros', 0.6, [10000, 20000, 25000]], ['Le nombre de visiteurs d\'un site', 1.5, [400, 800, 1600]], ['Le nombre d\'arbres replantés dans une forêt', 1.2, [500, 1000, 5000]], ['Le nombre d\'abonnés d\'un club', 1.3, [100, 200, 1000]], ['La surface de nénuphars sur un lac, en m²', 2, [30, 50, 80]]]);
              const u0 = pick(U), N = rnd(3, 6), seuil = q < 1 ? pick([200, 300, 400, 500, 800, 1000, 2000, 3000, 5000]) : pick([500, 1000, 1500, 2000, 3000, 5000, 8000, 10000]); return { quoi, q, u0, N, seuil };
            }, ({ q, u0, N, seuil }) => { const a = u0 * q ** (N - 1), b = u0 * q ** N; return (q < 1 ? a > seuil * 1.03 && b < seuil * 0.97 : a < seuil * 0.97 && b > seuil * 1.03) && u0 !== seuil; });
            const { quoi, q, u0, N, seuil } = D, d0 = pick([2024, 2025, 2026]), v = an ? 'annee' : 'n', dep = an ? d0 : 0, terme = [...Array(N + 1).keys()].map((k) => R(u0 * q ** k, 1)), op = q < 1 ? '>=' : '<=';
            const code = programme([`u = ${u0}`, `${v} = ${dep}`, `while u ${op} ${seuil}:`, `    u = u * ${q}`, `    ${v} = ${v} + 1`, `print(${v})`], 'python');
            return exo({
              title: 'Prévoir l\'affichage d\'un programme de seuil', skill: 'Lire une boucle qui cherche un seuil',
              statement: `${quoi}, évolue chaque année de façon exponentielle. Ce programme étudie son évolution.\n\n${code}\n\nQuel nombre le programme affiche-t-il ?`.replace(/^([^,]*?), évolue/, '$1 évolue'), answer: String(dep + N),
              hint1: 'À quelle condition la boucle recommence-t-elle ? Quelle variable la dernière ligne affiche-t-elle ?', hint2: `Fais un tableau avec les valeurs de u et de ${v} après chaque passage : u vaut $${nb(terme[1])}$ après le premier.`,
              solution: `On suit les valeurs de u, passage après passage.\n\n${tableau([['Passages', ...terme.slice(-4).map((x, i) => `$${N - 3 + i}$`)], ['u', ...terme.slice(-4).map((x) => `$${nb(x)}$`)]])}\n\nAprès $${N - 1}$ passages, la condition est encore vraie, donc la boucle recommence. Après $${N}$ passages, elle est fausse : la boucle s'arrête.\n\n${an ? `La variable annee a augmenté de $${N}$ : le programme affiche $${d0} + ${N} = ${d0 + N}$.` : `Le programme affiche $${N}$ : le seuil est franchi au bout de $${N}$ ans.`}`,
              fautes: [{ a: [String(dep + N - 1), String(dep + N + 1), String(dep + N + 2), String(dep + N - 2)], m: 'Suis la boucle pas à pas : la condition est testée avant chaque passage, et la variable affichée augmente de $1$ à chaque passage.' }, { a: [rep(terme[N]), rep(R(u0 * q ** N))], m: 'C\'est la valeur de u à la fin. Regarde la variable affichée par la dernière ligne.' }, { a: String(seuil), m: 'C\'est le seuil. Regarde la variable affichée par la dernière ligne.' }].concat(an ? [{ a: String(N), m: 'C\'est le nombre de passages. Regarde la valeur de la variable affichée au début du programme.' }] : [])
            });
          },
          () => { // moyenne géométrique
            const [quoi, unite, l] = pick([['Une commune comptait', 'habitants', [[1.1, [1000, 2000, 3000, 4000]], [1.2, [1500, 2500, 5000]], [0.9, [2000, 3000, 5000]]]], ['Une réserve abritait', 'oiseaux', [[1.2, [500, 1000, 1500]], [1.5, [200, 400, 600]], [0.8, [1000, 1500, 2500]], [0.6, [500, 1000, 2500]]]], ['Une médiathèque comptait', 'abonnés', [[1.3, [1000, 2000, 3000]], [1.4, [500, 1000, 1500]], [0.7, [1000, 2000, 3000]]]]]);
            const [c, V] = pick(l), a = pick(V), e = pick([2, 3, 5]), y = 2026 - 2 * e - rnd(0, 2), m = R(a * c), z = R(a * c * c);
            return exo({
              title: 'Retrouver la valeur du milieu', skill: 'Raisonner sur une évolution à taux constant',
              statement: `${quoi} $${nb(a)}$ ${unite} en ${y} et $${nb(z)}$ ${unite} en ${y + 2 * e}. Le taux d'évolution a été le même chaque année. Combien y avait-il ${unite === 'habitants' ? 'd\'' : unite === 'oiseaux' ? 'd\'' : 'd\''}${unite} en ${y + e} ?`, answer: String(m),
              hint1: `Entre ${y} et ${y + e}, puis entre ${y + e} et ${y + 2 * e}, il s'écoule autant d'années. Que peut-on dire des deux coefficients ?`, hint2: `Le coefficient global est $${nb(z)} \\div ${nb(a)} = ${nb(R(c * c))}$. C'est le carré du coefficient sur $${e}$ ans.`,
              solution: `Les deux moitiés de la période durent $${e}$ ans chacune : la quantité y est multipliée par le même coefficient $c$.\n\nLe coefficient global est $${nb(z)} \\div ${nb(a)} = ${nb(R(c * c))}$, donc $c^2 = ${nb(R(c * c))}$ et $c = ${nb(c)}$, car $${nb(c)}^2 = ${nb(R(c * c))}$ et $c > 0$.\n\nEn ${y + e} : $${nb(a)} \\times ${nb(c)} = ${nb(m)}$ ${unite}. C'est moins que la moyenne $${nb((a + z) / 2)}$.`,
              fautes: [{ a: rep((a + z) / 2), m: 'Tu as pris la moyenne des deux nombres : ce serait juste pour une croissance linéaire. Ici, on multiplie par le même coefficient sur chaque moitié.' }, { a: rep(Math.abs(z - a)), m: 'C\'est la variation totale. On demande un nombre atteint au milieu de la période.' }, { a: rep(Math.abs(z - a) / 2), m: 'C\'est la moitié de la variation totale. On demande un nombre atteint au milieu de la période.' }]
            });
          },
          () => { // taux mensuel et taux annuel
            if (Math.random() < 0.5) {
              const [ph, U] = pick([['Une dette que l\'on ne rembourse pas augmente de $T$ par mois.', [0.5, 0.8, 1, 1.2, 1.5, 1.6]], ['Le nombre d\'abonnés d\'un journal en ligne augmente de $T$ par mois.', [1, 1.5, 2, 2.5, 3, 4]], ['Dans un pays, les prix augmentent de $T$ par mois.', [0.5, 0.6, 0.9, 1.1, 2, 3]]]), t = pick(U), c = cm(t), g = c ** 12, r = R(100 * (g - 1), 1);
              return exo({
                title: 'Un taux par mois, un taux par an', skill: 'Passer d\'un taux mensuel à un taux annuel',
                statement: `${ph.replace('$T$', () => `$${pc(t)}$`)} Quel est le taux d'évolution sur un an ? Utiliser la calculatrice et arrondir à $0{,}1\\,\\%$ près.${TAUX}`, answer: rep(r),
                hint1: 'Combien de fois le coefficient mensuel s\'applique-t-il en un an ?', hint2: `Le coefficient mensuel est $${nb(c)}$. Calcule $${nb(c)}^{12}$.`,
                solution: `Le coefficient mensuel est $${nb(c)}$. En un an, on multiplie $12$ fois par ce nombre :\n$$${nb(c)}^{12} \\approx ${nb(R(g, 4))}$$\n\n$${nb(R(g, 4))} - 1 = ${nb(R(R(g, 4) - 1, 4))}$ : le taux annuel est d'environ $${sg(r)}$. C'est plus que $12 \\times ${nb(t)} = ${nb(R(12 * t))}$.`,
                fautes: [{ a: rep(R(12 * t)), m: 'Tu as multiplié le taux mensuel par $12$. Chaque mois, la hausse porte aussi sur les hausses des mois précédents.' }, { a: [rep(R(100 * g, 1)), rep(R(100 * g, 2))], m: 'C\'est ce que deviennent $100$ en un an. Le taux est l\'écart avec $100$.' }, { a: [rep(R(g, 1)), rep(R(g, 2)), rep(R(g, 3)), rep(R(g, 4))], m: 'C\'est le coefficient sur un an. Il reste à le traduire en taux.' }, { a: rep(R(100 * (c ** 11 - 1), 1)), m: 'Compte les mois : le coefficient mensuel s\'applique une fois par mois pendant un an.' }]
              });
            }
            const [ph, U] = pick([['Un placement rapporte $T$ par an.', [5, 6, 7]], ['La population d\'une colonie de manchots augmente de $T$ par an.', [6, 8, 10, 12, 15]], ['Le nombre d\'utilisateurs d\'une application augmente de $T$ par an.', [20, 30, 40, 60, 80]]]), t = pick(U), g = cm(t), c = g ** (1 / 12), r = R(100 * (c - 1), 2);
            return exo({
              title: 'Un taux par mois, un taux par an', skill: 'Calculer un taux mensuel moyen',
              statement: `${ph.replace('$T$', () => `$${pc(t)}$`)} Quel est le taux mensuel moyen ? Utiliser la calculatrice et arrondir à $0{,}01\\,\\%$ près.${TAUX}`, answer: rep(r),
              hint1: 'On cherche le coefficient qui, appliqué chaque mois pendant un an, donne le coefficient annuel.', hint2: `Le coefficient $c$ cherché vérifie $c^{12} = ${nb(g)}$.`,
              solution: `Le coefficient annuel est $${nb(g)}$. Le coefficient mensuel $c$ vérifie $c^{12} = ${nb(g)}$, donc :\n$$c = ${nb(g)}^{\\frac{1}{12}} \\approx ${nb(R(c, 5))}$$\n\nLe taux mensuel moyen est d'environ $${sg(r)}$. C'est un peu moins que $${t} \\div 12 ${R(t / 12, 2) * 12 === t ? '=' : '\\approx'} ${nb(R(t / 12, 2))}$.`,
              fautes: [{ a: [rep(R(t / 12)), rep(R(t / 12, 1)), rep(R(t / 12, 2)), rep(R(t / 12, 3))], m: 'Tu as partagé le taux annuel en $12$. Douze hausses de ce taux donneraient plus que la hausse annuelle.' }, { a: [rep(R(c, 2)), rep(R(c, 3)), rep(R(c, 4)), rep(R(c, 5))], m: 'C\'est le coefficient mensuel. Il reste à le traduire en taux.' }, { a: [rep(R(100 * c, 2)), rep(R(100 * c, 1))], m: 'C\'est ce que deviennent $100$ en un mois. Le taux est l\'écart avec $100$.' }]
                .map((f) => ({ ...f, a: f.a.filter((x) => x !== rep(r)) }))
            });
          },
          () => { // deux séries de points à prolonger
            const cas = { 3: [], 4: [], 5: [], 6: [] };
            [[1, 2], [2, 2], [1, 3], [4, 1.5]].forEach(([b, q]) => {
              for (let c = 5; c <= 14; c++) for (let d = 1; d <= 4; d++) {
                let n = 0; while (b * q ** n <= c + d * n) n++;
                if (cas[n] && c + 2 * d <= 19 && c > b * q * q && c + d * (n - 1) - b * q ** (n - 1) > 0.6 && b * q ** n - c - d * n > 0.6) cas[n].push([b, q, c, d]);
              }
            });
            const N = rnd(3, 6), [b, q, c, d] = pick(cas[N]), k = pick([10, 20, 50, 100]);
            const A = (n) => k * (c + d * n), B = (n) => R(k * b * q ** n), hy = c + 2 * d + 2, noms = pick([['Rubis', 'Topaze'], ['Mistral', 'Boréal'], ['Nova', 'Bolide']]);
            const S = repere({ x: [0, 3.2], y: [0, hy * k], pasX: 1, pasY: k * (hy > 10 ? 2 : 1), plus: ({ X, Y }) => {
              let s = ''; for (let i = 1; hy > 10 && i < hy; i += 2) s += L(X(0), Y(i * k), X(3.2), Y(i * k), { c: C.gris, w: 0.5, d: '2 3' });
              return s + [0, 1, 2].map((n) => cercle(X(n), Y(A(n)), 5, { fond: C.bleu, f: 1, c: C.bleu, w: 1 }) + rect(X(n) - 4.5, Y(B(n)) - 4.5, 9, 9, { fond: C.orange, f: 1, c: C.orange, w: 1 })).join('') + T(X(2) + 12, Y(A(2)) + 5, noms[0], { a: 'start', t: 14, c: C.bleu }) + T(X(2) + 12, Y(B(2)) + 5, noms[1], { a: 'start', t: 14, c: C.orange }) + T(X(3.2), Y(0) + 34, 'mois', { a: 'end', t: 14 });
            }, dit: `Deux séries de points, avec les mois sur l'axe horizontal et le nombre d'abonnés sur l'axe vertical. ${noms[0]}, des disques : ${[0, 1, 2].map((n) => `(${n} ; ${txt(A(n))})`).join(', ')}. ${noms[1]}, des carrés : ${[0, 1, 2].map((n) => `(${n} ; ${txt(B(n))})`).join(', ')}.` });
            const lignes = [N - 1, N];
            return exo({
              title: 'Quand l\'exponentielle dépasse la droite', skill: 'Comparer une croissance linéaire et une croissance exponentielle',
              statement: `Deux applications comptent leurs abonnés chaque mois. ${noms[0]} (disques) gagne chaque mois **le même nombre** d'abonnés. ${noms[1]} (carrés) est multipliée chaque mois par **le même nombre**.${S}Si cela continue, au bout de combien de mois ${noms[1]} aura-t-elle pour la première fois plus d'abonnés que ${noms[0]} ?`.replace('est multipliée chaque mois', 'voit son nombre d\'abonnés multiplié chaque mois'), answer: String(N),
              hint1: `Lis les trois points de chaque application. Combien ${noms[0]} gagne-t-elle par mois ? Par combien les abonnés de ${noms[1]} sont-ils multipliés ?`, hint2: `${noms[0]} : $${nb(A(0))} + ${nb(k * d)}n$. ${noms[1]} : $${nb(B(0))} \\times ${nb(q)}^n$. Calcule les deux mois après mois.`,
              solution: `${noms[0]} part de $${nb(A(0))}$ et gagne $${nb(k * d)}$ abonnés par mois : $${nb(A(0))} + ${nb(k * d)}n$.\n\n${noms[1]} part de $${nb(B(0))}$ et est multipliée par $${nb(q)}$ : $${nb(B(0))} \\times ${nb(q)}^n$.\n\n${tableau([['Mois', ...lignes.map((n) => `$${n}$`)], [noms[0], ...lignes.map((n) => `$${nb(A(n))}$`)], [noms[1], ...lignes.map((n) => `$${nb(Math.round(B(n)))}$`)]])}\n\n${noms[1]} passe devant au bout de $${N}$ mois.`.replace('et est multipliée par', 'et ce nombre est multiplié chaque mois par'),
              fautes: [{ a: '2', m: 'C\'est le dernier mois représenté. Il faut prolonger les deux séries au-delà du graphique.' }, { a: [N - 1, N + 1, N + 2].filter((x) => x > 2).map(String), m: 'Compare les deux applications pour ce mois-là, puis pour le mois juste avant : le dépassement doit se produire entre les deux.' }, { a: String(lin(b, q, c, d)), m: `Tu as ajouté chaque mois la même quantité à ${noms[1]}. Or ses abonnés sont multipliés : la hausse grandit de mois en mois.` }].filter((f) => f.a !== '0')
            });
          }
        ],
        4: [
          () => { // tenir un taux moyen
            const [m, x, y] = pick([[20, 25, 15.2], [20, -4, 50], [20, 28, 12.5], [20, 60, -10], [20, -10, 60], [20, 50, -4], [10, 25, -3.2], [10, -12, 37.5], [5, -2, 12.5], [5, 26, -12.5], [30, 25, 35.2], [-10, -25, 8], [-10, 8, -25], [-10, 20, -32.5], [-10, -40, 35], [-5, -24, 18.75], [-5, 25, -27.8]]), G2 = R(cm(m) ** 2);
            const quoi = m > 0 ? pick(['Un club de sport veut que son nombre d\'adhérents', 'Une boutique en ligne veut que son nombre de clients', 'Un festival veut que son nombre de spectateurs']) : pick(['Une entreprise veut que ses émissions de CO₂', 'Une commune veut que sa consommation d\'électricité', 'Une usine veut que son volume de déchets']), plur = /émissions/.test(quoi);
            return exo({
              title: 'Rattraper le taux moyen visé', skill: 'Utiliser un taux moyen pour fixer un objectif',
              statement: `${quoi} ${m > 0 ? 'augmente' : plur ? 'baissent' : 'baisse'} en moyenne de $${pc(Math.abs(m))}$ par an pendant deux ans. La première année, on constate ${evol(x)}. Quel doit être le taux d'évolution de la deuxième année pour atteindre exactement l'objectif ?${TAUX}`, answer: rep(y),
              hint1: 'Quel coefficient multiplicateur faut-il atteindre au bout des deux ans ?', hint2: `L'objectif est $${nb(cm(m))}^2 = ${nb(G2)}$ sur deux ans. La première année a déjà donné le coefficient $${nb(cm(x))}$.`,
              solution: `**Objectif sur deux ans.** Le coefficient moyen est ${calc(m)}, donc le coefficient global doit être $${nb(cm(m))}^2 = ${nb(G2)}$.\n\n**Deuxième année.** La première année a pour coefficient ${calc(x)}. Le coefficient $c$ de la deuxième vérifie $${nb(cm(x))} \\times c = ${nb(G2)}$. On divise : $${nb(G2)} \\div ${nb(cm(x))} = ${nb(cm(y))}$.\n\nIl faut ${evol(y)} la deuxième année : le taux est $${sg(y)}$.`,
              fautes: [{ a: rep(2 * m - x), m: 'Tu as raisonné comme si les taux s\'additionnaient. Les deux évolutions se multiplient : passe par les coefficients.' }, { a: rep(m), m: 'Ce taux conviendrait si la première année avait été dans la moyenne. Tiens compte de ce qui s\'est passé la première année.' }, { a: rep(R(100 * G2 - 100 - x)), m: 'Tu as retiré le taux de la première année au taux global. Les évolutions se multiplient : divise les coefficients.' }, { a: rep(m - x), m: 'Tu as retiré un taux à l\'autre. Cherche d\'abord le coefficient à atteindre sur les deux ans.' },
                { a: rep(R(100 * cm(m) / cm(x) - 100, 2)), m: 'Tu as visé le coefficient d\'une seule année. L\'objectif porte sur les deux ans.' }, { a: rep(-y), m: M.signe }, { a: rep(R(100 + y)), m: 'C\'est ce que deviennent $100$ la deuxième année. Le taux est l\'écart avec $100$.' }]
            });
          },
          () => { // deux prises : les quantités s'ajoutent
            const D = cherche(() => ({ h: pick([2, 3, 4, 6]), a: rnd(1, 2), b: rnd(1, 2), m1: pick([80, 160, 200, 240, 400, 600]), m2: pick([80, 160, 200, 240, 400, 600]), h0: rnd(6, 9) }), ({ h, a, b, m1, m2, h0 }) => h0 + (a + b) * h <= 23 && m1 / m2 <= 2 && m2 / m1 <= 2 && new Set([m1 / 2 ** (a + b) + m2 / 2 ** b, m2 / 2 ** b, m1 / 2 ** (a + b), (m1 + m2) / 2 ** b, (m1 + m2) / 2 ** (a + b), m1 / 2 ** a + m2]).size === 6);
            const { h, a, b, m1, m2, h0 } = D, p = prenom(), h1 = h0 + a * h, h2 = h1 + b * h, r1 = m1 / 2 ** a, r = r1 + m2, bon = r / 2 ** b;
            return exo({
              title: 'Deux prises d\'un médicament', skill: 'Modéliser une élimination exponentielle en plusieurs étapes',
              statement: `Dans le sang, la quantité d'un médicament est divisée par $2$ toutes les $${h}$ heures. ${p.nom} en reçoit $${m1}$ mg à $${h0}$ h, puis $${m2}$ mg à $${h1}$ h. Quelle quantité, en mg, reste-t-il dans son sang à $${h2}$ h ?`, answer: rep(bon),
              hint1: 'Avance dans le temps étape par étape. Que se passe-t-il au moment de la deuxième prise ?', hint2: `De $${h0}$ h à $${h1}$ h, il s'écoule $${a * h}$ heures : la première dose est divisée par $${2 ** a}$.`,
              solution: `**Juste avant la deuxième prise.** Il s'est écoulé $${a * h}$ heures : il reste $${m1} \\div ${2 ** a} = ${nb(r1)}$ mg.\n\n**Juste après.** On ajoute la deuxième dose : $${nb(r1)} + ${m2} = ${nb(r)}$ mg.\n\n**À $${h2}$ h.** Il s'écoule encore $${b * h}$ heures : $${nb(r)} \\div ${2 ** b} = ${nb(bon)}$ mg.`,
              fautes: [{ a: rep(m2 / 2 ** b), m: 'Tu n\'as compté que la deuxième prise. Reste-t-il quelque chose de la première ?' }, { a: rep(m1 / 2 ** (a + b)), m: 'Tu n\'as compté que la première prise. Il faut aussi suivre la deuxième.' }, { a: rep((m1 + m2) / 2 ** (a + b)), m: 'Tu as traité les deux doses comme si elles avaient été prises en même temps, au début.' }, { a: rep((m1 + m2) / 2 ** b), m: 'Entre les deux prises, une partie de la première dose a déjà disparu.' }, { a: rep(r), m: 'C\'est la quantité juste après la deuxième prise. Il s\'écoule encore du temps.' }]
            });
          },
          () => { // motif répété
            const [n, garde, mot] = pick([[3, [1, 1, 1, 1, 0, 1, 1, 1, 1], 'le carré du centre'], [3, [0, 1, 0, 1, 1, 1, 0, 1, 0], 'les quatre carrés des coins'], [3, [1, 0, 1, 0, 1, 0, 1, 0, 1], 'les quatre carrés qui touchent celui du centre par un côté'], [3, [1, 0, 1, 0, 0, 0, 1, 0, 1], 'les cinq carrés de la croix centrale'], [2, [1, 0, 1, 1], 'le carré en haut à droite']]), k = garde.reduce((x, y) => x + y, 0), P = n * n, U = 96;
            const motif = (x, y, c, e) => (e === 0 ? rect(x, y, c, c, { fond: C.violet, f: 0.75, w: 0 }) : garde.map((g, i) => (g ? motif(x + (i % n) * c / n, y + Math.floor(i / n) * c / n, c / n, e - 1) : '')).join(''));
            const S = fig(`Trois carrés de même taille, étapes 0, 1 et 2. Étape 0 : le carré est entièrement colorié. Étape 1 : le carré est partagé en ${P} petits carrés égaux et ${k} sont coloriés ; il manque ${mot}. Étape 2 : chacun des ${k} carrés coloriés a subi la même transformation.`,
              [0, 1, 2].map((e) => motif(e * (U + 16), 0, U, e) + rect(e * (U + 16), 0, U, U, { c: C.gris, w: 1 }) + T(e * (U + 16) + U / 2, U + 20, `étape ${e}`, { t: 14 })).join(''));
            const sujet = `Un carré est colorié en entier. À chaque étape, on partage **chaque carré colorié** en $${P}$ petits carrés égaux et on efface ${mot} : il en reste $${k}$ sur $${P}$.${S}`, base = { title: 'Un motif qui se répète', skill: 'Modéliser un motif évolutif par une suite géométrique' }, fr = `\\frac{${k}}{${P}}`;
            if (Math.random() < 0.5) {
              const [e, A] = pick(P === 4 ? [[3, 128], [3, 192], [3, 320], [3, 640], [4, 512], [4, 1280]] : [[2, 405], [2, 810], [2, 1620], [3, 1458], [3, 2187]]), val = R(A * (k / P) ** e), lin = A - e * A * (P - k) / P;
              return exo({
                ...base, statement: `${sujet}Le carré de départ a une aire de $${nb(A)}$ cm². Quelle est l'aire coloriée à l'étape $${e}$, en cm² ?`, answer: rep(val),
                hint1: 'Quelle fraction de l\'aire coloriée garde-t-on à chaque étape ?', hint2: `À chaque étape, l'aire coloriée est multipliée par $${fr}$. À l'étape $1$, elle vaut $${nb(A * k / P)}$ cm².`,
                solution: `À chaque étape, on garde $${k}$ carrés sur $${P}$ : l'aire coloriée est multipliée par $${fr}$. C'est une suite géométrique.\n\nOn calcule de proche en proche : $${[...Array(e).keys()].map((i) => nb(R(A * (k / P) ** (i + 1)))).join('$, puis $')}$.\n\nÀ l'étape $${e}$, l'aire coloriée est $${nb(val)}$ cm².`,
                fautes: [{ a: rep(lin), m: 'Tu as retiré la même aire à chaque étape. On n\'efface que dans les carrés encore coloriés : l\'aire effacée diminue.' }, { a: rep(R(A * (k / P) ** (e - 1))), m: 'Compte les étapes : le carré entier est à l\'étape $0$.' }, { a: String(k ** e), m: 'C\'est le nombre de petits carrés coloriés. On demande leur aire totale.' }, { a: rep(A - val), m: 'C\'est l\'aire effacée. On demande l\'aire coloriée.' }, { a: rep(R(A * (k / P) ** (e + 1))), m: 'Compte les étapes : le carré entier est à l\'étape $0$.' }].filter((f) => !/^-/.test(f.a) && f.a !== '0')
              });
            }
            const [se, dit] = pick(k / P > 0.7 ? [[0.5, 'la moitié'], [0.25, 'le quart'], [0.2, 'un cinquième']] : [[0.1, 'un dixième'], [0.05, 'un vingtième'], [0.02, 'un cinquantième'], [0.01, 'un centième']]); let e = 0; while ((k / P) ** e >= se) e++;
            let li = 0; while (1 - li * (P - k) / P >= se) li++;
            return exo({
              ...base, statement: `${sujet}À partir de quelle étape l'aire coloriée est-elle inférieure à $${pc(100 * se)}$ de l'aire du carré de départ ?`, answer: String(e),
              hint1: 'Par quel nombre l\'aire coloriée est-elle multipliée à chaque étape ?', hint2: `À l'étape $n$, la part coloriée est $\\left(${fr}\\right)^n$. Calcule ses valeurs jusqu'à passer sous $${nb(se)}$.`,
              solution: `À chaque étape, l'aire coloriée est multipliée par $${fr}$. À l'étape $n$, la part coloriée est $\\left(${fr}\\right)^n$, une suite décroissante.\n\nÀ l'étape $${e - 1}$ : $\\left(${fr}\\right)^{${e - 1}} \\approx ${nb(R((k / P) ** (e - 1), 3))}$, plus que $${nb(se)}$.\n\nÀ l'étape $${e}$ : $\\left(${fr}\\right)^{${e}} \\approx ${nb(R((k / P) ** e, 3))}$, moins que $${nb(se)}$.\n\nL'aire coloriée passe sous ${dit} de l'aire de départ à l'étape $${e}$.`,
              fautes: [...(li < e ? [{ a: String(li), m: 'Tu as retiré la même aire à chaque étape. On n\'efface que dans les carrés encore coloriés : l\'aire effacée diminue.' }] : []), { a: [e - 2, e - 1, e + 1, e + 2].filter((x) => x > 0 && x !== li).map(String), m: 'Calcule la part coloriée à cette étape et à l\'étape juste avant : la première doit être sous le seuil, la seconde ne doit pas l\'être.' }]
            });
          },
          () => { // somme de puissances
            const p = prenom(), [k, n] = cherche(() => [rnd(2, 5), rnd(3, 6)], ([a, b]) => a ** b <= 1100 && a ** b > 15), S = (m) => [...Array(m + 1).keys()].reduce((t, i) => t + k ** i, 0), li = [...Array(n + 1).keys()].map((i) => nb(k ** i));
            const debut = `${p.nom} apprend une nouvelle et l'envoie à $${k}$ personnes le premier jour. Chaque jour, **chaque personne prévenue la veille** l'envoie à $${k}$ nouvelles personnes, puis n'écrit plus.`, base = { title: 'Une chaîne de messages', skill: 'Additionner les termes d\'une suite géométrique' };
            if (Math.random() < 0.5) return exo({
              ...base, statement: `${debut} Au bout de $${n}$ jours, combien de personnes connaissent la nouvelle, ${p.nom} ${p.il === 'elle' ? 'comprise' : 'compris'} ?`, answer: String(S(n)),
              hint1: 'Combien de personnes sont prévenues le premier jour ? Le deuxième jour ? Que faut-il faire de tous ces nombres ?', hint2: `Le premier jour, $${k}$ personnes sont prévenues, et le deuxième jour $${k} \\times ${k} = ${k * k}$. Continue, puis pense à tout le monde.`,
              solution: `Le nombre de personnes prévenues chaque jour est multiplié par $${k}$ : $${li.slice(1).join('$, puis $')}$.\n\nOn additionne tous les jours, et on compte ${p.nom} :\n$$${li.join(' + ')} = ${nb(S(n))}$$\n\nAu bout de $${n}$ jours, $${nb(S(n))}$ personnes connaissent la nouvelle.`,
              fautes: [{ a: String(k ** n), m: 'C\'est le nombre de personnes prévenues le dernier jour. Les autres connaissent aussi la nouvelle.' }, { a: String(S(n) - 1), m: 'Relis la fin de la question : qui faut-il compter aussi ?' }, { a: String(S(n - 1)), m: 'Compte les jours : le premier jour, les messages partent déjà.' }, { a: [String(k * n), String(k * n + 1)], m: 'Tu as compté le même nombre de messages chaque jour. Or toutes les personnes prévenues la veille en envoient à leur tour.' }, { a: String(k ** n + 1), m: 'Les personnes prévenues les autres jours connaissent aussi la nouvelle.' }]
            });
            const L0 = pick([[100, 'les élèves de l\'internat'], [200, 'les habitants du hameau'], [500, 'les élèves du collège'], [800, 'les élèves du lycée'], [1200, 'les élèves du lycée'], [2000, 'les habitants du village'], [3000, 'les spectateurs du concert']]), N = L0[0]; let e = 0; while (S(e) < N) e++; let f = 0; while (k ** f < N) f++;
            return exo({
              ...base, statement: `${debut} Il y a $${nb(N)}$ personnes en tout, ${p.nom} ${p.il === 'elle' ? 'comprise' : 'compris'} : ce sont ${L0[1]}. Personne n'est prévenu deux fois. Au bout de combien de jours tout le monde connaît-il la nouvelle ?`, answer: String(e),
              hint1: 'Compte chaque jour les personnes prévenues ce jour-là, puis le total depuis le début.', hint2: `Au bout d'un jour, $${1 + k}$ personnes connaissent la nouvelle, et au bout de deux jours, $1 + ${k} + ${k * k} = ${1 + k + k * k}$.`,
              solution: `Le nombre de personnes prévenues chaque jour est multiplié par $${k}$. On additionne au fur et à mesure, en comptant ${p.nom}.\n\n${tableau([['Jours', ...[e - 2, e - 1, e].map((i) => `$${i}$`)], ['Total possible', ...[e - 2, e - 1, e].map((i) => `$${nb(S(i))}$`)]])}\n\n$${nb(S(e - 1))} < ${nb(N)}$, mais $${nb(S(e))} \\geqslant ${nb(N)}$ : tout le monde est prévenu au bout de $${e}$ jours.`,
              fautes: [...(f !== e ? [{ a: String(f), m: 'Tu as comparé seulement les personnes prévenues le dernier jour. Ajoute celles des jours précédents.' }] : []), { a: [String(Math.ceil((N - 1) / k)), String(Math.ceil(N / k))], m: 'Tu as compté le même nombre de messages chaque jour. Or toutes les personnes prévenues la veille en envoient à leur tour.' }, { a: [e - 2, e - 1, e + 1, e + 2].filter((x) => x > 0 && x !== f).map(String), m: 'Calcule le total des personnes prévenues à ce jour et la veille. Lequel atteint pour la première fois l\'effectif annoncé ?' }]
            });
          }
        ]
      };
    }
  });

  /** Premier mois où la série géométrique dépasserait l'autre si elle gagnait toujours autant que le premier mois ('0' : jamais) */
  function lin(b, q, c, d) { const g = b * (q - 1); if (g <= d) return 0; let n = 0; while (b + g * n <= c + d * n) n++; return n; }
})();

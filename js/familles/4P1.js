/**
 * 4P1 (4e, Proportionnalité, ratios et pourcentages) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/4P1.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, prenoms, nb, frac, pl, rep, qcm, multi } = G.atelier;
  const { C, fig, rect, T, repere } = G.atelierFigures;
  const pgcd = (a, b) => G.gcd(a, b);
  const R = (x) => Math.round(x * 1e6) / 1e6;
  /** x a au plus n chiffres après la virgule */
  const court = (x, n = 2) => Math.abs(x * 10 ** n - Math.round(x * 10 ** n)) < 1e-7;
  /** Une seule explication par réponse fausse (la première), et jamais pour la bonne réponse */
  const uniques = (l, juste) => { const cle = (x) => String(x).replace(',', '.'), vu = new Set([cle(juste)]); return l.map(({ a, m }) => ({ m, a: a instanceof RegExp ? a : [a].flat().filter((x) => { const neuf = !vu.has(cle(x)); vu.add(cle(x)); return neuf; }) })).filter((f) => f.a instanceof RegExp || f.a.length); };
  const exo = (x) => G.atelier.exo({ ...x, fautes: uniques(x.fautes, x.answer) });
  const PAL = '**Pour aller plus loin** (notion étudiée en 3e).\n';

  /** Erreurs fréquentes dans les exercices déjà présents dans le chapitre */
  function anciennes(q, o) {
    const S = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, '').replace(/^\*\*Pour aller plus loin.*\n/, ''), N = o.nombres(S), rep0 = Number(String(q.answer).replace(',', '.'));
    const v = (x) => (court(x, 4) ? R(x) : [o.decimal(x, 2), o.decimal(x, 1)].filter((z) => /[1-9]/.test(z))), monte = /augment/i.test(S), s = monte ? 1 : -1;
    const quatre = ([a, b, c], unite) => [
      { a: v(b + c - a), m: `Tu as ajouté le même nombre aux deux grandeurs. Dans une situation de proportionnalité, on **multiplie** par un même nombre.` },
      { a: v(b / a), m: unite },
      { a: v(b * c), m: `Tu as multiplié $${nb(b)}$ par $${nb(c)}$, mais $${nb(b)}$ correspond à $${nb(a)}$, pas à $1$. Il manque une division.` },
      { a: v(a * c / b), m: 'Le quotient est à l\'envers : cherche d\'abord ce qui correspond à $1$.' }
    ];
    switch (q.title) {
      case 'Quatrième proportionnelle': case 'Prix proportionnel à la quantité': case 'Proportionnalité dans une recette de cuisine': case 'Quatrième proportionnelle : choisir sa procédure': case 'Longueur d\'un arc : une relation de proportionnalité':
        return quatre(N, 'C\'est la valeur qui correspond à $1$. Il reste à la multiplier par la quantité demandée.');
      case 'Loi d\'Ohm : une formule de proportionnalité':
        return [{ a: v(N[0] / N[1]), m: 'C\'est la résistance $R$, le coefficient de proportionnalité. Il reste à calculer la tension demandée.' }, { a: v(N[0] + N[2] - N[1]), m: 'Tu as ajouté le même nombre à la tension et à l\'intensité. Ici, on passe de $I$ à $U$ en multipliant toujours par $R$.' },
          { a: v(N[0] * N[2]), m: 'Tu as multiplié la tension mesurée par la nouvelle intensité. La formule $U = R \\times I$ demande d\'abord la résistance.' }];
      case 'Loi d\'Ohm : calculer une résistance':
        return [{ a: v(N[0] * N[1]), m: 'Tu as multiplié la tension par l\'intensité. Dans $U = R \\times I$, le facteur $R$ s\'obtient par une division.' }, { a: v(N[1] / N[0]), m: 'Le quotient est à l\'envers : on divise la tension par l\'intensité.' }];
      case 'Partage selon un ratio': case 'Ratio à trois termes': {
        const tot = N[0], parts = q.title === 'Partage selon un ratio' ? N.slice(1, 3) : N.slice(1, 4), somme = parts.reduce((x, y) => x + y, 0), u = tot / somme, moi = Math.round(rep0 / u), autres = parts.filter((p) => p !== moi);
        return [
          { a: autres.map((p) => v(p * u)).flat(), m: parts.length === 2 ? 'C\'est la somme reçue par l\'autre personne. Le premier nombre du ratio correspond au premier prénom.' : 'C\'est la quantité d\'un autre ingrédient. Les nombres du ratio sont dans le même ordre que les ingrédients.' },
          { a: v(u), m: 'C\'est la valeur d\'une seule part. Combien de parts faut-il compter ici ?' },
          { a: v(tot / moi), m: `Tu as partagé le total en $${moi}$. Il faut le partager entre **toutes** les parts du ratio.` },
          ...(parts.length === 2 ? [{ a: v(tot * moi / autres[0]), m: `Tu as pris $${frac(moi, autres[0])}$ du total. Cette fraction compare les deux personnes entre elles, pas une personne au total.` }] : [{ a: v(tot / 3), m: 'Tu as partagé en trois quantités égales. Le ratio dit combien de parts reviennent à chaque ingrédient.' }])
        ];
      }
      case 'Comparer deux méthodes': {
        const t = N[1];
        return [{ a: v(t / 100), m: `En multipliant par ce nombre, on trouve seulement le montant de la ${monte ? 'hausse' : 'baisse'}, pas le nouveau prix.` },
          { a: v(1 - s * t / 100), m: `Compare ce nombre à $1$ : en multipliant, le prix ${monte ? 'diminuerait' : 'augmenterait'}.` },
          { a: v(100 + s * t), m: 'C\'est un pourcentage de l\'ancien prix. Pour multiplier, écris-le d\'abord sous la forme d\'une fraction sur $100$.' }];
      }
      case 'Reconnaître un tableau de proportionnalité':
        return [{ a: /^Oui/, m: 'Calcule le quotient dans **chaque** colonne, sans t\'arrêter à la première : les trois sont-ils égaux ?' },
          { a: /^Non : on ajoute/, m: 'Calcule la différence entre les deux lignes, colonne par colonne : trouves-tu trois fois le même nombre ?' },
          { a: /^Non : les quotients/, m: 'L\'une des deux régularités est présente. Calcule les trois quotients, puis les trois différences.' }];
      case 'Reconnaître graphiquement la proportionnalité':
        return [{ a: /^Oui/, m: 'Il faut deux conditions : une ligne droite **et** le passage par l\'origine. Vérifie-les l\'une après l\'autre.' },
          { a: /ne passe pas par l'origine/, m: 'Regarde le point de départ de la ligne sur l\'axe vertical, puis vérifie avec une règle si elle est droite.' },
          { a: /ne sont pas alignés/, m: 'Pose une règle le long de la ligne tracée : tous les points sont bien sur la règle.' }];
      case 'Exploiter un graphique de proportionnalité': {
        const x = N[N.length - 1], k = rep0 / x;
        return [{ a: v(k), m: 'C\'est le coefficient de proportionnalité, la valeur qui correspond à $1$. Il reste une multiplication.' }, { a: v(x), m: 'C\'est la valeur de l\'axe horizontal, déjà donnée. On cherche celle de l\'axe vertical.' }, { a: v(x / k), m: 'Tu as divisé par le coefficient. Pour passer de l\'axe horizontal à l\'axe vertical, on multiplie.' }];
      }
      case 'Pour aller plus loin : appliquer une évolution avec le coefficient multiplicateur': case 'Prix final après réduction': {
        const [P, t] = N;
        return [{ a: v(P * t / 100), m: `C'est le montant de la ${monte ? 'hausse' : 'baisse'}. On demande le nouveau prix.` }, { a: v(P + s * t), m: `Tu as compté $${t}$ €. Or $${t}\\,\\%$ se calcule sur le prix de départ.` },
          { a: v(P * (1 - s * t / 100)), m: `Ici, le prix ${monte ? 'augmente' : 'baisse'} : compare ta réponse au prix de départ.` }];
      }
      case 'Pour aller plus loin : coefficient multiplicateur d\'une évolution': {
        const t = N[0];
        return [{ a: v(t / 100), m: `En multipliant par ce nombre, on obtient seulement $${t}\\,\\%$ du prix, donc le montant de la variation.` }, { a: v(1 - s * t / 100), m: `Compare ce nombre à $1$ : fait-il augmenter ou diminuer le prix ?` },
          { a: [v(100 + s * t), v(t)].flat(), m: 'C\'est un pourcentage. Le nombre par lequel on multiplie s\'écrit en divisant par $100$.' },
          ...(t < 10 ? [{ a: v(1 + s * t / 10), m: `Attention à l'écriture décimale : $${t}\\,\\%$, ce sont $${t}$ centièmes, pas $${t}$ dixièmes.` }] : [])];
      }
      case 'Calculer un pourcentage': {
        const [tot, n] = N;
        return [{ a: v(n / tot), m: 'C\'est la proportion, en écriture décimale. Il reste à l\'exprimer sur $100$.' }, { a: v(n), m: 'C\'est un nombre d\'élèves. Combien y en aurait-il sur $100$, avec la même proportion ?' },
          { a: v(100 - rep0), m: 'C\'est le pourcentage des élèves qui ne sont **pas** demi-pensionnaires.' }, { a: v(tot / n), m: 'Le quotient est à l\'envers : on divise la partie par le total.' }];
      }
      case 'Calcul du montant d\'une réduction': case 'Montant d\'une augmentation en pourcentage': {
        const [P, t] = N, h = /augmentation/.test(q.title);
        return [{ a: v(h ? P + rep0 : P - rep0), m: `C'est le nouveau prix, après la ${h ? 'hausse' : 'remise'}. On demande seulement le montant de la ${h ? 'hausse' : 'remise'}.` }, { a: v(t), m: `$${t}\\,\\%$, ce n'est pas $${t}$ € : ce sont $${t}$ centièmes du prix.` },
          { a: v(P / t), m: `Tu as divisé par $${t}$. Prendre $${t}\\,\\%$, c'est multiplier par $${frac(t, 100)}$.` }];
      }
      case 'Trouver l\'erreur : appliquer un pourcentage': case 'Trouver l\'erreur : partager selon un ratio':
        return [1, 2, 3, 4].filter((k) => k !== rep0).map((k) => ({ a: String(k), m: 'Ce n\'est pas la première ligne fausse. Pars de l\'énoncé et refais chaque ligne dans l\'ordre.' }));
      case 'Corriger l\'erreur : appliquer un pourcentage': {
        const [P, t] = N, faux = N[N.length - 1];
        return [{ a: v(faux), m: 'C\'est le résultat du travail faux. Refais le calcul depuis le début.' }, { a: v(P * t / 100), m: 'C\'est le montant de la hausse, calculé sur le bon prix. On demande le nouveau prix.' }, { a: v(P * (1 - t / 100)), m: 'Ici, le prix augmente : compare ta réponse au prix de départ.' }];
      }
      case 'Corriger l\'erreur : partager selon un ratio': {
        const [tot, a, b] = N, u = tot / (a + b), p = Math.min(a, b), g = Math.max(a, b);
        return [{ a: v(g * u), m: 'C\'est la plus grande des deux sommes. Relis la question.' }, { a: v(u), m: 'C\'est la valeur d\'une seule part. Il reste à la multiplier.' }, { a: [v(tot / g * p), v(tot / p), v(tot / g), v(tot / 2 * p), v(tot / (a * b)), v(tot / (a * b) * p)].flat(), m: 'Le total se partage entre toutes les parts : compte celles des deux amis.' }];
      }
      case 'Pour aller plus loin : deux évolutions successives': {
        const [P, a, b] = N;
        return [{ a: v(P * (1 + (a - b) / 100)), m: 'Tu as combiné les deux pourcentages. La baisse se calcule sur le prix déjà augmenté, pas sur le prix de départ.' }, { a: v(P * (1 + a / 100)), m: 'C\'est le prix après la hausse. Il reste la baisse à appliquer.' },
          { a: v(P * (1 - b / 100)), m: 'Tu as appliqué seulement la baisse. Commence par la hausse.' }, { a: v(P * (1 + a / 100) * b / 100), m: 'C\'est le montant de la baisse. Il reste à le retirer du prix augmenté.' }];
      }
      case 'Pour aller plus loin : retrouver un pourcentage d\'évolution': {
        const [P, F] = N, e = Math.abs(F - P);
        return [{ a: v(F / P), m: 'C\'est le coefficient multiplicateur. Compare-le à $1$ pour trouver le pourcentage.' }, { a: v(100 * F / P), m: 'C\'est le nouveau prix en pourcentage de l\'ancien. Compare-le à $100\\,\\%$.' },
          { a: v(e), m: 'C\'est l\'écart en euros. Compare-le au prix de départ pour obtenir un pourcentage.' }, { a: v(100 * e / F), m: 'Tu as divisé l\'écart par le nouveau prix. Un pourcentage d\'évolution se calcule sur le prix **de départ**.' }];
      }
      case 'Grandeur quotient : débit': {
        const [w, m, V] = N;
        return [{ a: v(w / m), m: 'C\'est le débit, en litres par minute. Il reste à trouver la durée pour la cuve.' }, { a: v(V / w), m: `C'est le nombre de fois $${w}$ L dans la cuve. Chaque remplissage dure $${m}$ minutes.` },
          { a: v(V / m), m: `Tu as divisé le volume de la cuve par $${m}$ minutes, la durée d'un autre remplissage. Divise-le par le débit.` }, { a: v(V - w + m), m: 'Tu as ajouté le même nombre au volume et à la durée. Ces grandeurs sont proportionnelles : on multiplie.' }];
      }
      case 'Conversion composée : débit': {
        const x = N[0];
        return /en L\/min\./.test(S)
          ? [{ a: v(x * 1000), m: 'Le volume est bien converti, mais c\'est encore le nombre de litres par **heure**.' }, { a: v(x / 60), m: 'Tu as converti la durée. Il reste à convertir les mètres cubes en litres.' }, { a: v(x * 60000), m: 'En une minute, il s\'écoule moins d\'eau qu\'en une heure : la conversion de la durée est à l\'envers.' }]
          : [{ a: v(x * 60), m: 'C\'est le nombre de **litres** par heure. Il reste à convertir en mètres cubes.' }, { a: v(x / 1000), m: 'C\'est le nombre de mètres cubes par **minute**. Combien s\'en écoule-t-il en une heure ?' }, { a: v(x / 60000), m: 'En une heure, il s\'écoule plus d\'eau qu\'en une minute : la conversion de la durée est à l\'envers.' }];
      }
      case 'Distance parcourue connaissant vitesse et durée':
        return [{ a: v(N[0] * (N[1] + N[2] / 100)), m: 'Tu as remplacé les minutes par des centièmes d\'heure. Une heure a $60$ minutes : divise les minutes par $60$.' }, { a: v(N[0] * N[1]), m: `C'est la distance en $${N[1]}$ h. Il reste la distance parcourue pendant les $${N[2]}$ minutes.` },
          { a: v(N[0] * (N[1] * 60 + N[2])), m: 'Tu as multiplié des km/h par des minutes. La durée doit être en heures.' }, { a: v(N[0] / (N[1] + N[2] / 60)), m: 'Tu as divisé. La distance est le produit de la vitesse par la durée.' }];
      case 'Durée d\'un trajet en minutes':
        return [{ a: v(N[1] / N[0]), m: 'C\'est la durée en heures. On la demande en minutes.' }, { a: v(N[1] / N[0] * 100), m: 'Une heure a $60$ minutes, et non $100$ : revois la conversion.' }, { a: v(N[0] / N[1] * 60), m: 'Le quotient est à l\'envers : la durée est la distance divisée par la vitesse.' }, { a: v(N[0] / N[1]), m: 'Tu as divisé la vitesse par la distance. Pour une durée, on divise la distance par la vitesse.' }];
      case 'Vitesse moyenne sur un trajet de 1h30': case 'Vitesse moyenne et durée décimale': {
        const [d, h, m] = N;
        return [{ a: v(d / (h + m / 100)), m: 'Tu as remplacé les minutes par des centièmes d\'heure. $30$ minutes, c\'est une demi-heure.' }, { a: v(d / (60 * h + m)), m: 'C\'est la distance parcourue en une **minute**. On demande la vitesse en km/h.' },
          { a: v(d * (h + m / 60)), m: 'Tu as multiplié. La vitesse est le quotient de la distance par la durée.' }, { a: v(d), m: 'C\'est la distance en $1$ h $30$ min. On cherche celle qu\'on parcourt en une heure.' }];
      }
      case 'Vitesse moyenne sur un trajet de 45 minutes':
        return [{ a: v(N[0] / N[1]), m: 'C\'est la distance parcourue en une **minute**. On demande la vitesse en km/h.' }, { a: v(N[0] / 0.45), m: '$45$ minutes ne font pas $0{,}45$ h. C\'est trois quarts d\'heure : convertis cette fraction en nombre décimal.' },
          { a: v(N[0] * 0.75), m: 'Tu as multiplié. En une heure entière, le train parcourt plus de kilomètres qu\'en $45$ minutes.' }];
      case 'Grandeur produit : énergie':
        return [{ a: v(N[0] * N[1]), m: 'La puissance est en watts, mais l\'énergie est demandée en **kilo**wattheures. Convertis d\'abord la puissance.' }, { a: v(N[0] / 1000), m: 'C\'est la puissance en kilowatts. Il reste à la multiplier par la durée.' }, { a: [v(N[0] * N[1] / 100), v(N[0] * N[1] / 10)].flat(), m: 'Revois la conversion : un kilowatt, c\'est mille watts.' }];
      case 'Grandeur produit : trafic':
        return [{ a: v(N[0] + N[1]), m: 'Tu as additionné. Des passagers-kilomètres s\'obtiennent par une multiplication.' }];
      case 'Concentration : masse à dissoudre':
        return [{ a: v(N[0]), m: 'C\'est la masse de sel dans un seul litre. Relis le volume.' }, { a: v(N[0] / N[1]), m: 'Tu as divisé. Chaque litre contient la même masse de sel : on multiplie par le nombre de litres.' }];
      case 'Concentration : volume de solution':
        return [{ a: v(N[0] * N[1]), m: 'Tu as multiplié. Cherche plutôt combien de fois la masse contenue dans un litre entre dans la masse disponible.' }, { a: v(N[1] / N[0]), m: 'Le quotient est à l\'envers : on divise la masse disponible par la masse contenue dans un litre.' }];
      case 'Grandeur quotient : concentration':
        return [{ a: v(N[0] / N[1]), m: 'Le quotient est à l\'envers : des g/L sont des grammes **divisés** par des litres.' }, { a: v(N[0] * N[1]), m: 'Tu as multiplié. La concentration dit combien de grammes il y a dans **un** litre.' }];
      case 'Grandeur quotient : masse volumique':
        return [{ a: v(N[1] / N[0]), m: 'Le quotient est à l\'envers : des g/cm³ sont des grammes **divisés** par des cm³.' }, { a: v(N[0] * N[1]), m: 'Tu as multiplié. La masse volumique dit combien pèse **un** centimètre cube.' }];
      case 'Grandeur quotient : calculer une masse':
        return [{ a: v(N[1] / N[0]), m: 'Tu as divisé. Chaque centimètre cube a la même masse : on multiplie par le nombre de cm³.' }, { a: v(N[0]), m: 'C\'est la masse d\'un seul centimètre cube.' }];
      case 'Défi : ratio et quantité totale': {
        const [a, b, p] = N, u = p / b;
        return [{ a: v(a * u), m: 'C\'est la part de l\'autre personne. On demande le montant total.' }, { a: v(u), m: 'C\'est la valeur d\'une seule part. Combien y a-t-il de parts en tout ?' }, { a: v(p * (a + b)), m: `Tu as compté $${p}$ € pour chaque part. Or cette somme correspond à $${b}$ parts.` }, { a: v(p / a * (a + b)), m: 'Tu as échangé les deux nombres du ratio. La somme donnée est celle de la deuxième personne.' }];
      }
      case 'Défi : Vitesse moyenne sur deux étapes (Le piège de la moyenne)': case 'Défi : Vitesse moyenne sur deux tronçons successifs': {
        const w = [...S.matchAll(/\$([\d{},]+)\\text\{ km\/h\}\$/g)].map((m) => o.nombres(m[1])[0]), [D] = N, t = D / 2 / w[0] + D / 2 / w[1];
        return [{ a: v((w[0] + w[1]) / 2), m: 'C\'est la moyenne des deux vitesses. Mais on roule plus longtemps à la petite vitesse : calcule la durée de chaque étape.' }, { a: v(t), m: 'C\'est la durée totale, en heures. Il reste à diviser la distance totale par cette durée.' },
          { a: v(D / 2 / t), m: 'Tu as divisé la longueur d\'une seule étape par la durée totale. Prends la distance totale.' }, { a: v(w[0] + w[1]), m: 'Tu as additionné les vitesses. On divise la distance totale par la durée totale.' }];
      }
      case 'Pour aller plus loin : retrouver le prix avant réduction': {
        const [F, t] = N;
        return [{ a: v(F * (1 + t / 100)), m: `Tu as ajouté $${t}\\,\\%$ du prix soldé. Mais la réduction était calculée sur le prix de départ, qui est plus grand.` }, { a: v(F * (1 - t / 100)), m: 'Tu as appliqué la réduction une deuxième fois. Le prix cherché est plus grand que le prix soldé.' },
          { a: v(F + t), m: `$${t}\\,\\%$ de réduction ne veut pas dire $${t}$ € de réduction.` }, { a: v(F * 100 / t), m: `Tu as fait comme si le prix payé était $${t}\\,\\%$ du prix de départ. Quel pourcentage reste-t-il à payer ?` }];
      }
      case 'Défi : longueur d\'un arc de cercle': {
        const [P, , a] = N;
        return [{ a: v(P / 360), m: 'C\'est la longueur d\'un arc de $1^\\circ$. Il reste à multiplier par l\'angle.' }, { a: v(P * a / 180), m: 'Un tour complet correspond à $360^\\circ$, pas à $180^\\circ$.' }, { a: v(P * a / 100), m: `$${a}^\\circ$ n'est pas $${a}\\,\\%$ : compare l'angle à un tour complet.` }, { a: v(360 / a), m: 'C\'est le nombre d\'arcs de cette taille dans un tour complet. Il reste à partager la longueur du cercle.' }];
      }
      case 'Défi : conversion composée d\'un débit': {
        const x = N[0];
        return [{ a: v(x * 1000), m: 'C\'est le nombre de litres par **seconde**. Combien s\'en écoule-t-il en une minute ?' }, { a: v(x * 60), m: 'Tu as converti la durée, mais le volume est encore en mètres cubes.' }, { a: v(x * 3600000), m: 'C\'est le nombre de litres par **heure**. Combien de secondes y a-t-il dans une minute ?' }, { a: v(x * 1000 / 60), m: 'En une minute, il s\'écoule plus d\'eau qu\'en une seconde : la conversion de la durée est à l\'envers.' }];
      }
      case 'Défi : convertir une vitesse': {
        const x = N[0];
        return [{ a: v(x * 1000), m: 'C\'est la distance en mètres parcourue en une **heure**. Il reste à trouver celle parcourue en une seconde.' }, { a: v(x * 1000 / 60), m: 'C\'est la distance en mètres parcourue en une **minute**. Une heure a $3\\,600$ secondes.' },
          { a: v(x * 3.6), m: 'La conversion est à l\'envers : en une seconde, on parcourt moins de mètres que de kilomètres en une heure.' }, { a: v(x / 60), m: 'C\'est la distance en **kilomètres** parcourue en une minute.' }];
      }
      case 'Défi : trafic sur deux trajets': {
        const [a, b, c, d] = N;
        return [{ a: v((a + c) * (b + d)), m: 'Tous les passagers n\'ont pas fait toute la distance : calcule le trafic de chaque trajet, puis additionne.' }, { a: [v(a * b), v(c * d)].flat(), m: 'C\'est le trafic d\'un seul trajet. On demande celui de la journée.' }];
      }
      case 'Défi : énergie consommée et coût': {
        const [P, h, n, c] = N, E = P * h * n / 1000;
        return [{ a: v(E), m: 'C\'est l\'énergie consommée, en kWh. Il reste à calculer son prix.' }, { a: v(E * c * 1000), m: 'La puissance est en watts, mais le prix est donné par **kilo**wattheure. Convertis d\'abord.' }, { a: v(E * c / n), m: 'C\'est le coût d\'une seule journée. Relis la durée totale.' }, { a: v(E / c), m: 'Tu as divisé par le prix d\'un kilowattheure. Chaque kWh coûte le même prix : on multiplie.' }];
      }
      default: return [];
    }
  }

  Object.assign(G, {
    fautes_4P1(q, o) { return q.fautes && /recette de cuisine|convertir une vitesse/.test(q.title) ? [] : uniques(anciennes(q, o), q.answer); },

    familles_4P1() {
      return {
        1: [
          () => { // ratio et fraction du total : 2 : 3 n'est pas 2/3 du total
            const [n1, d1, n2, d2] = pick([['riz', 'du riz', 'lentilles', 'des lentilles'], ['jus', 'du jus', 'eau', 'de l\'eau'], ['sable', 'du sable', 'terreau', 'du terreau'], ['noix', 'des noix', 'raisins', 'des raisins'], ['bleu', 'du bleu', 'jaune', 'du jaune']]);
            const [a, b] = cherche(() => [rnd(1, 7), rnd(1, 7)], ([x, y]) => x !== y && pgcd(x, y) === 1 && x + y <= 9), k = rnd(0, 1), s = a + b, u = Math.min(40, 300 / s), moi = k ? b : a, autre = k ? a : b, dm = k ? d2 : d1, da = k ? d1 : d2;
            const art = dm.replace(/^du /, 'le ').replace(/^des /, 'les ').replace(/^de l'/, 'l\''), rep2 = `${/^des/.test(dm) ? 'représentent' : 'représente'} ${art}`, F = fig(`Bande partagée en ${s} parts égales : ${a} ${pl(a, 'part')} pour « ${n1} », puis ${b} ${pl(b, 'part')} pour « ${n2} ».`,
              Array.from({ length: s }, (_, i) => rect(i * u, 0, u, 34, { fond: i < a ? C.bleu : C.orange, f: 0.3, w: 1.4 })).join('') + T(0, 54, n1, { a: 'start', c: C.bleu }) + T(s * u, 54, n2, { a: 'end', c: C.orange }));
            return exo({
              title: 'Du ratio à la fraction du total', skill: 'Relier un ratio et une fraction d\'un total',
              statement: `On mélange ${d1} et ${d2} dans le ratio $${a} : ${b}$.${F}Quelle fraction **du mélange** ${rep2} ?`, answer: rep(moi, s),
              hint1: 'Combien de parts égales y a-t-il dans tout le mélange ?', hint2: `Il y a $${a} + ${b} = ${s}$ parts en tout.`,
              solution: `Le mélange compte $${a} + ${b} = ${s}$ parts égales, dont $${moi}$ ${pl(moi, 'part')} ${dm.replace(/^du /, 'de ').replace(/^des /, 'de ').replace(/^de la /, 'de ').replace(/^de l'/, 'd\'')}.\n\nDonc ${art} ${/^des/.test(dm) ? 'représentent' : 'représente'} $${frac(moi, s)}$ du mélange.`,
              fautes: [{ a: rep(moi, autre), m: `Cette fraction compare ${art} à l'autre ingrédient. On demande une fraction du mélange **entier**.` }, { a: rep(autre, s), m: `C'est la fraction du mélange pour l'autre ingrédient. Relis l'ordre du ratio.` }]
                .concat(moi > 1 ? [{ a: rep(1, s), m: 'C\'est la fraction qui correspond à une seule part. Compte toutes celles de cet ingrédient.' }] : [])
            });
          },
          () => { // quel calcul ? prix ou quantité
            const [obj, un] = pick([['grillage', 'm'], ['corde', 'm'], ['fromage', 'kg'], ['peinture', 'L'], ['terreau', 'kg'], ['noix', 'kg']]), inverse = rnd(0, 1);
            const [n, u, m] = cherche(() => [rnd(3, 8), pick(obj === 'fromage' ? [12, 14, 15, 18] : [2, 3, 4, 5, 6, 7, 8]), rnd(4, 15)], ([a, b, c]) => c !== a && c % a && a % c && a !== b && c !== b && a * b !== c), P = n * u, Y = m * u;
            const de = /^[aeiou]/.test(obj) ? `d'${obj}` : `de ${obj}`, base = `$${n}$ ${un} ${de} coûtent $${P}$ €. Le prix est proportionnel à la quantité.\n\n`;
            const L = inverse
              ? { q: `Quel calcul donne la quantité qu'on peut acheter avec $${Y}$ € ?`, bon: `$${Y} \\div ${P} \\times ${n}$`, h: `$1$ ${un} coûte $${P} \\div ${n} = ${u}$ €.`, sol: `$${Y} \\div ${P}$ dit combien de fois on dépense $${P}$ €, et pour $${P}$ € on a $${n}$ ${un}. La quantité est donc $${Y} \\div ${P} \\times ${n} = ${m}$ ${un}.\n\nOn vérifie : $${m} \\times ${u} = ${Y}$.`,
                faux: [[`$${Y} \\times ${P} \\div ${n}$`, 'Ce calcul multiplie une somme en euros par un prix. On cherche une quantité : combien de fois un prix dans une somme.'], [`$${n} + (${Y} - ${P})$`, 'Un euro de plus ne donne pas une unité de plus. On multiplie, on n\'ajoute pas.'], [`$${Y} \\div ${n}$`, `Ce calcul partage la somme en $${n}$. Mais $${n}$ est une quantité, ce n'est pas un prix à l'unité.`], [`$${P} \\div ${Y} \\times ${n}$`, `Le premier quotient est à l'envers. Combien de fois $${P}$ € y a-t-il dans $${Y}$ € ?`]] }
              : { q: `Quel calcul donne le prix de $${m}$ ${un} ${de} ?`, bon: `$${P} \\div ${n} \\times ${m}$`, h: `Le prix de $1$ ${un} s'obtient en partageant $${P}$ € en $${n}$.`, sol: `$${P} \\div ${n}$ est le prix de $1$ ${un}. On le multiplie par $${m}$ : $${P} \\div ${n} \\times ${m} = ${Y}$ €.`,
                faux: [[`$${n} \\div ${P} \\times ${m}$`, `Le premier quotient donne la quantité achetée avec $1$ €, pas le prix de $1$ ${un}.`], [`$${P} + (${m} - ${n})$`, `Ce calcul ajoute $1$ € par ${un === 'm' ? 'mètre' : un === 'L' ? 'litre' : 'kilogramme'} de plus ou de moins. Est-ce vraiment le prix ?`], [`$${P} \\times ${m}$`, `$${P}$ € est le prix de $${n}$ ${un}, pas celui de $1$ ${un}.`], [`$${P} \\times ${n} \\div ${m}$`, `Teste avec une quantité deux fois plus grande que $${m}$ : ce calcul donnerait un prix plus petit.`]] };
            return qcm({
              title: 'Choisir le bon calcul pour un prix', skill: 'Choisir une procédure de proportionnalité', statement: base + L.q, bon: L.bon, faux: melange(L.faux),
              hint1: `Combien coûte $1$ ${un} ?`, hint2: L.h, solution: L.sol
            });
          },
          () => { // ratio et une seule quantité connue
            const [quoi, A, dA, B, dB, un, ratios, m, M] = pick([
              ['une vinaigrette', 'l\'huile', 'd\'huile', 'le vinaigre', 'de vinaigre', 'cL', [[3, 1], [5, 2], [4, 1], [3, 2], [7, 2]], 2, 6],
              ['un mortier', 'le ciment', 'de ciment', 'le sable', 'de sable', 'kg', [[1, 3], [1, 4], [2, 5], [2, 7]], 5, 20],
              ['un muesli', 'l\'avoine', 'd\'avoine', 'les fruits secs', 'de fruits secs', 'g', [[4, 1], [5, 2], [7, 3], [5, 3]], 20, 60],
              ['une limonade', 'le jus de citron', 'de jus de citron', 'l\'eau', 'd\'eau', 'cL', [[1, 5], [2, 7], [1, 6], [2, 9]], 3, 12]]);
            const [a, b] = pick(ratios), k = rnd(0, 1), u = rnd(m, M), x = k ? b : a, y = k ? a : b, dx = k ? dB : dA, dy = k ? dA : dB;
            return exo({
              title: 'Une quantité connue, l\'autre à trouver', skill: 'Utiliser un ratio sans connaître le total',
              statement: `Pour préparer ${quoi}, on mélange ${A} et ${B} dans le ratio $${a} : ${b}$. On utilise $${x * u}$ ${un} ${dx}. Combien faut-il ${dy}, en ${un} ?`, answer: String(y * u),
              hint1: `À combien de parts correspondent les $${x * u}$ ${un} ${dx} ?`, hint2: x > 1 ? `$${x * u}$ ${un} représentent $${x}$ parts : une part vaut $${u}$ ${un}.` : `$${u}$ ${un}, c'est la valeur d'une part.`,
              solution: `Les $${x * u}$ ${un} ${dx} représentent $${x}$ ${pl(x, 'part')}. ${x > 1 ? `Une part vaut $${x * u} \\div ${x} = ${u}$ ${un}.` : `Une part vaut donc $${u}$ ${un}.`}\n\nIl faut $${y}$ ${pl(y, 'part')} ${dy} : $${y} \\times ${u} = ${y * u}$ ${un}.`,
              fautes: [{ a: String(x * u + y - x), m: `Tu as ${y > x ? 'ajouté' : 'retiré'} l'écart entre les deux nombres du ratio. Un ratio compare des parts : cherche la valeur d'une part.` },
                { a: String((x + y) * u), m: 'C\'est la quantité totale du mélange. On demande un seul ingrédient.' }, { a: String(u), m: 'C\'est la valeur d\'une part. Combien de parts faut-il ?' },
                { a: rep(R(x * u * y / (x + y))), m: 'Tu as partagé la quantité donnée comme si c\'était le total. C\'est celle d\'un seul ingrédient.' }, { a: String(x * u * y), m: x > 1 ? `Tu as compté $${x * u}$ ${un} pour chaque part. Or cette quantité correspond à $${x}$ parts.` : 'Combien de parts faut-il compter ?' }, { a: rep(R(x * u * x / y)), m: 'Tu as échangé les deux nombres du ratio. Ils sont dans le même ordre que les ingrédients.' }]
                .filter((f) => f.a !== String(y * u) && court(+f.a.replace(',', '.'), 2))
            });
          },
          () => { // de 10 % à un autre pourcentage
            const [d, un, m, M, d2] = pick([['du prix d\'un vélo', '€', 12, 60, 'de ce prix'], ['de la longueur d\'une étape à vélo', 'km', 3, 12, 'de cette longueur'], ['de la masse d\'un colis', 'kg', 2, 3, 'de cette masse'], ['des places d\'un théâtre', 'places', 20, 60, 'de ces places'], ['de la durée d\'un film', 'min', 9, 15, 'de cette durée']]);
            const v = rnd(m, M, [10]), t = pick([5, 20, 30, 40, 50, 60, 70, 80, 100, 15].filter((x) => un !== 'places' || v % 2 === 0 || x % 10 === 0)), w = R(v * t / 10), pers = un;
            return exo({
              title: 'De 10 % à un autre pourcentage', skill: 'Calculer mentalement un pourcentage',
              statement: `$10\\,\\%$ ${d}, c'est $${v}$ ${pers}.\n\n${t === 100 ? `Combien cela fait-il en tout, pour $100\\,\\%$${un === 'places' ? '' : `, en ${pers}`} ?` : `Combien font $${t}\\,\\%$ ${d2}${un === 'places' ? '' : `, en ${pers}`} ?`}`.replace(/en € \?/, 'en euros ?').replace(/en min \?/, 'en minutes ?'), answer: rep(w),
              hint1: `Par quel nombre passe-t-on de $10\\,\\%$ à $${t}\\,\\%$ ?`, hint2: t === 5 ? '$5\\,\\%$, c\'est la moitié de $10\\,\\%$.' : t === 15 ? '$15\\,\\%$, c\'est $10\\,\\%$ et encore la moitié de $10\\,\\%$.' : `$${t}\\,\\%$, c'est $${t / 10}$ fois $10\\,\\%$.`,
              solution: t === 5 ? `$5\\,\\%$, c'est la moitié de $10\\,\\%$. On calcule $${v} \\div 2 = ${nb(w)}$.` : t === 15 ? `$5\\,\\%$, c'est la moitié de $10\\,\\%$, soit $${nb(v / 2)}$. Donc $15\\,\\%$, c'est $${v} + ${nb(v / 2)} = ${nb(w)}$.` : `$${t}\\,\\%$, c'est $${t / 10}$ fois $10\\,\\%$. On calcule $${t / 10} \\times ${v} = ${nb(w)}$.`,
              fautes: [{ a: String(v + t - 10), m: 'Tu as ajouté l\'écart entre les pourcentages. Un pourcentage de plus ne fait pas une unité de plus : cherche par combien on multiplie.' }, { a: String(t), m: 'C\'est le pourcentage. On demande la quantité qui lui correspond.' }]
                .concat(t === 100 ? [] : [{ a: String(10 * v), m: 'C\'est la quantité entière, pour $100\\,\\%$.' }]).concat([{ a: rep(R(v * t / 100)), m: `Tu as pris $${t}\\,\\%$ de $${v}$. Mais $${v}$ ne représente que $10\\,\\%$ de la quantité.` }, { a: String(v * t), m: `$${v}$ correspond à $10\\,\\%$, pas à $1\\,\\%$.` }]).filter((f) => f.a !== rep(w))
            });
          }
        ],
        2: [
          () => { // retrouver le total
            const p = prenom(), cas = rnd(0, 3), [t, N] = cherche(() => [[pick([5, 10, 15, 20, 25]), rnd(15, 40) * 20], [pick([15, 20, 30, 35, 40, 45, 60, 65, 70]), rnd(6, 20) * 20], [pick([20, 25, 30, 40, 60, 70, 75, 80]), rnd(8, 30)], [pick([15, 30, 35, 45, 60, 65, 70, 80]), rnd(6, 45) * 10]][cas], ([x, y]) => court(x * y / 100, cas === 2 ? 1 : 0) && x * y / 100 !== x && x !== y), e = R(N * t / 100);
            const [txtE, un] = [[`Dans un collège, $${t}\\,\\%$ des élèves viennent à vélo. Cela représente $${e}$ élèves. Combien d'élèves y a-t-il dans ce collège ?`, 'élèves'], [`${p.nom} a lu $${t}\\,\\%$ de son livre, soit $${e}$ pages. Combien de pages ce livre compte-t-il ?`, 'pages'],
              [`${p.nom} a déjà parcouru $${t}\\,\\%$ de sa randonnée, soit $${nb(e)}$ km. Quelle est la longueur totale de la randonnée, en km ?`, 'km'], [`Pour acheter une console, ${p.nom} a économisé $${t}\\,\\%$ du prix, soit $${e}$ €. Quel est le prix de cette console, en euros ?`, '€']][cas];
            return exo({
              title: 'Retrouver le total à partir d\'un pourcentage', skill: 'Retrouver une quantité dont on connaît un pourcentage', statement: txtE, answer: String(N),
              hint1: `$${nb(e)}$ est-il le total, ou seulement une partie ?`, hint2: `$${t}\\,\\%$ correspondent à $${nb(e)}$ : combien pour $1\\,\\%$, puis pour $100\\,\\%$ ?`,
              solution: `On cherche le total, c'est-à-dire $100\\,\\%$.\n\n$1\\,\\%$, c'est $${nb(e)} \\div ${t} = ${nb(R(N / 100))}$. Donc $100\\,\\%$, c'est $${nb(R(N / 100))} \\times 100 = ${N}$ ${un}.\n\nOn vérifie : $${N} \\times ${frac(t, 100)} = ${nb(e)}$.`,
              fautes: [{ a: rep(R(e * t / 100)), m: `Tu as calculé $${t}\\,\\%$ de $${nb(e)}$. Or $${nb(e)}$ est déjà le résultat du pourcentage : on cherche le total, qui est plus grand.` }, { a: rep(R(N / 100)), m: 'C\'est la valeur de $1\\,\\%$. Il reste à passer au total.' },
                { a: rep(R(N - e)), m: 'C\'est ce qui manque pour arriver au total. On demande le total.' }, { a: rep(R(e * (2 - t / 100))), m: `Tu as ajouté $${100 - t}\\,\\%$ de $${nb(e)}$. Ces pourcentages se calculent sur le total, pas sur $${nb(e)}$.` }, { a: rep(R(e * (1 + t / 100))), m: `Tu as ajouté $${t}\\,\\%$ de $${nb(e)}$. Ce pourcentage se calcule sur le total, que l'on ne connaît pas encore.` }, { a: rep(R(e + 100 - t)), m: 'Tu as ajouté des pourcentages à une quantité. Cherche ce que vaut $1\\,\\%$.' }].filter((f) => f.a !== String(N))
            });
          },
          () => { // affirmations sur des grandeurs
            const vrai = [['le périmètre d\'un carré et la longueur de son côté', 'le périmètre est $4$ fois la longueur du côté'], ['la longueur d\'un cercle et son rayon', 'la longueur est le rayon multiplié par $2\\pi$'], ['la distance parcourue à vitesse constante et la durée', 'on multiplie la durée par la vitesse'],
              ['le prix de tomates vendues au kilogramme et leur masse', 'on multiplie la masse par le prix d\'un kilogramme'], ['le volume d\'eau versé par un robinet au débit constant et la durée', 'on multiplie la durée par le débit'], ['la masse d\'un bloc de fer et son volume', 'on multiplie le volume par la masse volumique du fer']];
            const faux = [['l\'aire d\'un carré et la longueur de son côté', 'si le côté double, l\'aire est multipliée par $4$'], ['la taille d\'une personne et son âge', 'à $40$ ans, on ne mesure pas deux fois plus qu\'à $20$ ans'], ['le prix d\'une course en taxi, avec $3$ € à payer au départ, et la distance', 'pour une distance double, on ne paie pas deux fois les $3$ € du départ'],
              ['la durée d\'un trajet de $60$ km et la vitesse', 'si la vitesse double, la durée est divisée par $2$'], ['le prix payé dans une salle de sport, avec des frais d\'inscription, et le nombre de mois', 'les frais d\'inscription ne sont payés qu\'une fois'], ['l\'aire d\'un disque et son rayon', 'si le rayon double, l\'aire est multipliée par $4$']];
            const n = rnd(1, 3), M = (s) => s[0].toUpperCase() + s.slice(1);
            return multi({
              titre: 'Des grandeurs proportionnelles ou non', competence: 'Reconnaître une situation de proportionnalité',
              sujet: 'Chaque proposition cite deux grandeurs. Sont-elles proportionnelles ? Pour le savoir, essaie avec des nombres simples.', question: 'Quelles grandeurs sont proportionnelles ?',
              propositions: melange([...tire(vrai, n).map((x) => [...x, true]), ...tire(faux, 4 - n).map((x) => [...x, false])]).map(([t, p, v]) => ({ t: `${M(t)}.`, v, p: `${M(p)}.` })),
              indice: 'Double une grandeur : l\'autre double-t-elle toujours ?', indice2: 'Un prix fixe à payer au départ, ou une aire, empêchent souvent la proportionnalité.'
            });
          },
          () => { // heures décimales
            const [d, m, M] = pick([['Un film dure', 1, 2], ['Un trajet en train dure', 1, 4], ['Une randonnée dure', 2, 6], ['Un vol dure', 1, 5]]), h = rnd(m, M), min = 3 * rnd(1, 19), x = R(h + min / 60), dec = R(min / 60);
            return rnd(0, 1) ? exo({
              title: 'Heures et minutes, heures décimales', skill: 'Convertir une durée',
              statement: `${d} $${h}$ h $${min}$ min. Écrire cette durée en heures, avec un nombre décimal.`, answer: rep(x),
              hint1: 'Combien de minutes y a-t-il dans une heure ?', hint2: `Quelle partie d'une heure font $${min}$ minutes ? Calcule $${min} \\div 60$.`,
              solution: `On convertit les minutes en heures : $${min} \\div 60 = ${nb(dec)}$.\n\nLa durée est donc $${h} + ${nb(dec)} = ${nb(x)}$ h.`,
              fautes: [{ a: [rep(R(h + min / 100))].concat(min < 10 ? [`${h},${min}`] : []), m: 'Tu as écrit les minutes après la virgule. Une heure a $60$ minutes, pas $100$ : il faut diviser les minutes par $60$.' }, { a: String(60 * h + min), m: 'C\'est la durée en minutes. On la demande en heures.' }, { a: rep(dec), m: 'C\'est la conversion des minutes seules. Il reste à ajouter les heures entières.' }].filter((f) => f.a !== rep(x))
            }) : exo({
              title: 'Heures et minutes, heures décimales', skill: 'Convertir une durée',
              statement: `${d} $${nb(x)}$ h, c'est-à-dire $${h}$ h et combien de minutes ?`, answer: String(min),
              hint1: `Ne garde que la partie décimale : $${nb(dec)}$ h.`, hint2: `Une heure a $60$ minutes : calcule $${nb(dec)} \\times 60$.`,
              solution: `La partie décimale est $${nb(dec)}$ h. On la convertit en minutes : $${nb(dec)} \\times 60 = ${min}$.\n\nLa durée est $${h}$ h $${min}$ min.`,
              fautes: [{ a: [...new Set([String(R(dec * 100)), String(R(dec * 100)).replace(/0$/, '')])].filter((s) => s !== String(min)), m: 'Tu as lu la partie décimale comme des minutes. Ce sont des dixièmes ou des centièmes d\'heure, et une heure a $60$ minutes.' }, { a: String(60 * h + min), m: `C'est la durée totale en minutes. Les $${h}$ heures entières sont déjà comptées.` }]
            });
          },
          () => { // graphique lu à l'envers
            const [quoi, gx, un, uy, ask] = pick([['du ruban', 'la longueur en mètres', 'm', '€', 'Quelle longueur de ruban peut-on acheter avec'], ['des pommes de terre', 'la masse en kilogrammes', 'kg', '€', 'Quelle masse de pommes de terre peut-on acheter avec'], ['de l\'huile', 'le volume en litres', 'L', '€', 'Quel volume d\'huile peut-on acheter avec']]);
            const [x0, y0] = pick([[4, 6], [4, 10], [2, 3], [2, 5], [2, 7], [5, 8], [5, 6], [5, 7], [4, 9], [4, 7], [2, 6], [3, 6], [2, 8]]), k = y0 / x0, n = cherche(() => rnd(7, 24), (z) => court(z * k, 0) && z !== R(k * k * z)), Y = R(n * k);
            return exo({
              title: 'Retrouver une quantité à partir d\'un graphique', skill: 'Exploiter un graphique de proportionnalité',
              statement: `Le graphique donne le prix ${quoi}, en euros, selon ${gx}. Le prix est proportionnel à la quantité.${repere({ x: [0, 6], y: [0, 10], courbes: [{ f: (x) => k * x, nom: '', c: C.bleu, de: 0, a: Math.min(6, 10 / k) }], points: [[x0, y0, 'M']], dit: `Repère, quantité en abscisse de 0 à 6, prix en ordonnée de 0 à 10. Une demi-droite part de l'origine et passe par le point M (${x0} ; ${y0}).` })}${ask} $${Y}$ € ? Répondre en ${un}.`, answer: String(n),
              hint1: 'Que veut dire le point $M$ ? Lis ses deux coordonnées.', hint2: `Pour $${x0}$ ${un}, on paie $${y0}$ €. Le prix de $1$ ${un} est donc $${nb(k)}$ €.`,
              solution: `Le point $M$ indique que $${x0}$ ${un} coûtent $${y0}$ €. Pour $1$ ${un}, on paie $${y0} \\div ${x0} = ${nb(k)}$ €.\n\nAvec $${Y}$ €, on peut donc acheter $${Y} \\div ${nb(k)} = ${n}$ ${un}.`,
              fautes: [{ a: rep(R(Y * k)), m: `Tu as multiplié par le prix à l'unité. $${Y}$ est déjà un prix : on cherche la quantité.` }, { a: rep(R(k)), m: `C'est le prix de $1$ ${un}. Combien de fois ce prix y a-t-il dans la somme ?` }, { a: String(Y - y0 + x0), m: 'Tu as ajouté le même nombre au prix et à la quantité. Sur ce graphique, un de plus en abscisse ne fait pas forcément un de plus en ordonnée.' }].concat(court(Y / x0, 2) ? [{ a: rep(R(Y / x0)), m: `Tu as divisé par $${x0}$, qui est une quantité. Divise par le prix de $1$ ${un}.` }] : []).filter((f) => f.a !== String(n))
            });
          }
        ],
        3: [
          () => { // choisir le calcul, avec une vitesse
            const cas = rnd(0, 2), [qui, m, M] = pick([['Un cycliste', 15, 28], ['Une voiture', 50, 110], ['Un train', 90, 200], ['Une coureuse', 9, 16]]), [v, t] = cherche(() => [rnd(m, M), pick([12, 15, 20, 24, 25, 30, 35, 36, 40, 42, 45, 48, 50, 54, 75, 80, 90])], ([a, b]) => a !== b && Number.isInteger(a * b / 60) && a * b / 60 !== b && a * b / 60 > 2), d = v * t / 60;
            const V = [
              { q: `${qui} roule à $${v}$ km/h et parcourt $${d}$ km. Quel calcul donne la durée du trajet, **en minutes** ?`, bon: `$${d} \\div ${v} \\times 60$`, h: `$${d} \\div ${v}$ donne la durée en heures.`, s: `La durée en heures est $${d} \\div ${v}$. Une heure a $60$ minutes, donc la durée en minutes est $${d} \\div ${v} \\times 60 = ${t}$.`,
                f: [[`$${v} \\div ${d} \\times 60$`, 'Le quotient est à l\'envers : pour une durée, on divise la distance par la vitesse.'], [`$${d} \\times ${v} \\div 60$`, 'On ne multiplie pas une distance par une vitesse : cherche combien de fois la distance d\'une heure est contenue dans le trajet.'], [`$${d} \\div ${v}$`, 'Ce calcul donne une durée en heures. Relis l\'unité demandée.'], [`$${d} \\div ${v} \\times 100$`, 'La division donne bien des heures, mais une heure n\'a pas $100$ minutes.']] },
              { q: `${qui} roule à $${v}$ km/h pendant $${t}$ minutes. Quel calcul donne la distance parcourue, en km ?`, bon: `$${v} \\div 60 \\times ${t}$`, h: `En $1$ minute, la distance est $60$ fois plus petite qu'en une heure.`, s: `En $60$ minutes, la distance est $${v}$ km. En $1$ minute, elle est $${v} \\div 60$, donc en $${t}$ minutes : $${v} \\div 60 \\times ${t} = ${d}$ km.`,
                f: [[`$${v} \\times ${t}$`, 'Ce calcul multiplie des km/h par des minutes. Les unités de durée doivent être les mêmes.'], [`$${v} \\times ${t} \\div 100$`, 'Une heure n\'a pas $100$ minutes.'], [`$${v} \\div ${t}$`, 'Teste une durée deux fois plus longue : ce calcul donnerait une distance plus petite.'], [`$60 \\div ${v} \\times ${t}$`, `Le premier quotient est à l'envers : il donne le nombre de minutes pour faire $1$ km.`]] },
              { q: `${qui} parcourt $${d}$ km en $${t}$ minutes, à vitesse constante. Quel calcul donne sa vitesse, **en km/h** ?`, bon: `$${d} \\div ${t} \\times 60$`, h: `$${d} \\div ${t}$ donne la distance parcourue en $1$ minute.`, s: `En $1$ minute, la distance est $${d} \\div ${t}$ km. En une heure, elle est $60$ fois plus grande : $${d} \\div ${t} \\times 60 = ${v}$ km/h.`,
                f: [[`$${d} \\div ${t}$`, 'Ce calcul donne la distance en une minute. Relis l\'unité demandée.'], [`$${t} \\div ${d} \\times 60$`, 'Le quotient est à l\'envers : une vitesse est une distance divisée par une durée.'], [`$${d} \\times ${t} \\div 60$`, 'Teste une durée deux fois plus longue pour la même distance : ce calcul donnerait une vitesse plus grande.'], [`$${d} \\div ${t} \\times 100$`, 'Une heure n\'a pas $100$ minutes.']] }][cas];
            const E = (s) => (/^Une coureuse/.test(s) ? s.replace('roule', 'court') : s);
            return qcm({ title: 'Choisir le bon calcul avec une vitesse', skill: 'Utiliser la relation entre distance, durée et vitesse', statement: E(V.q), bon: V.bon, faux: melange(V.f), hint1: 'Une vitesse en km/h dit quelle distance on parcourt en $60$ minutes.', hint2: V.h, solution: V.s });
          },
          () => { // trois offres
            const [obj, un, prix] = pick([['des bouteilles de jus', 'bouteille', [2, 2.5, 3]], ['des tee-shirts', 'tee-shirt', [8, 9, 10, 12, 15]], ['des cahiers', 'cahier', [2, 2.5, 3, 4]], ['des carnets de croquis', 'carnet', [7, 8, 9, 10]]]), e = /bouteille|place/.test(un) ? 'e' : '';
            const tirage = () => { const p = pick(prix), n = pick([6, 12]), P = p * n, t = pick([20, 25, 30, 35, 40]), b = Math.round(P * pick([0.22, 0.28, 0.32, 0.38, 0.42]));
              const O = tire([[`« $3$ pour le prix de $2$ »`, P * 2 / 3, `on paie $2$ ${un}s sur $3$, donc $${n * 2 / 3}$ ${un}s sur $${n}$ : $${n * 2 / 3} \\times ${nb(p)} = ${nb(R(P * 2 / 3))}$ €`], [`« $${t}\\,\\%$ de remise sur le total »`, P * (1 - t / 100), `la remise est $${nb(P)} \\times ${frac(t, 100)} = ${nb(R(P * t / 100))}$ €, donc on paie $${nb(P)} - ${nb(R(P * t / 100))} = ${nb(R(P * (1 - t / 100)))}$ €`],
                [`« pour $2$ ${un}s, l${e ? 'a' : 'e'} deuxième à moitié prix »`, P * 3 / 4, `$2$ ${un}s coûtent $${nb(p)} + ${nb(p / 2)} = ${nb(1.5 * p)}$ €. Il y a $${n / 2}$ groupes de $2$ : $${n / 2} \\times ${nb(1.5 * p)} = ${nb(R(P * 0.75))}$ €`], [`« $${b}$ € de réduction dès $${Math.max(1, Math.floor(P * 0.08)) * 10}$ € d'achat »`, P - b, `on paie $${nb(P)} - ${b} = ${nb(R(P - b))}$ €`]], 3); return { p, n, P, O: O.map((x) => [x[0], R(x[1]), x[2]]) }; };
            const { p, n, P, O } = cherche(tirage, (x) => { const c = x.O.map((y) => y[1]).sort((y, z) => y - z); return x.P >= 12 && c.every((y) => court(y, 2)) && c[1] - c[0] >= 0.4 && c[2] - c[1] >= 0.4; }), min = O.reduce((x, y) => (y[1] < x[1] ? y : x)), autres = O.filter((x) => x !== min);
            return exo({
              title: 'Trouver l\'offre la moins chère', skill: 'Comparer des réductions',
              statement: `On veut acheter $${n}$ ${un}s à $${nb(p)}$ € l'unité. On les achète ${e ? 'toutes' : 'tous'} dans le même magasin, en une seule fois. Trois magasins font chacun une offre :\n\n${O.map((x, i) => `- magasin ${i + 1} : ${x[0]}`).join('\n')}\n\nQuel est le prix **le plus bas** que l'on peut payer, en euros ?`, answer: rep(min[1]),
              hint1: 'Calcule d\'abord le prix sans aucune offre, puis le prix à payer dans chaque magasin.', hint2: `Sans offre, on paierait $${n} \\times ${nb(p)} = ${nb(P)}$ €. Au magasin ${O.indexOf(autres[0]) + 1} : ${autres[0][2]}.`,
              solution: `Sans offre, on paierait $${n} \\times ${nb(p)} = ${nb(P)}$ €.\n\n${O.map((x, i) => `- Magasin ${i + 1} : ${x[2]}.`).join('\n')}\n\nLe prix le plus bas est $${nb(min[1])}$ €, au magasin ${O.indexOf(min) + 1}.`,
              fautes: [{ a: autres.map((x) => rep(x[1])), m: 'C\'est bien le prix dans l\'un des magasins, mais un autre est moins cher.' }, { a: rep(P), m: 'C\'est le prix à payer sans aucune offre. Chaque magasin propose une réduction.' }, { a: O.map((x) => rep(R(P - x[1]))).filter((x) => x !== rep(min[1])), m: 'C\'est le montant d\'une réduction. On demande le prix à payer.' }]
            });
          },
          () => { // écart entre deux parts
            const [a, b] = cherche(() => [rnd(1, 7), rnd(3, 11)], ([x, y]) => y - x >= 2 && pgcd(x, y) === 1), [p, q] = prenoms(2), sorte = rnd(0, 2), inv = rnd(0, 1), u = sorte === 0 ? rnd(4, 30) : sorte === 1 ? rnd(2, 9) : rnd(5, 25), E = (b - a) * u;
            const [r1, r2] = inv ? [b, a] : [a, b], qu = pick(['total', 'petit', 'grand']), rep1 = { total: (a + b) * u, petit: a * u, grand: b * u }[qu];
            const [st, un] = [
              [`${p.nom} et ${q.nom} se partagent une somme dans le ratio $${r1} : ${r2}$. ${(inv ? p : q).nom} reçoit $${E}$ € de plus que ${(inv ? q : p).nom}. ${{ total: 'Quelle somme se sont-ils partagée, en euros ?', petit: `Combien ${(inv ? q : p).nom} reçoit-${(inv ? q : p).il}, en euros ?`, grand: `Combien ${(inv ? p : q).nom} reçoit-${(inv ? p : q).il}, en euros ?` }[qu]}`, '€'],
              [`Dans un club, le nombre d'adultes et le nombre d'enfants sont dans le ratio $${r1} : ${r2}$. Il y a $${E}$ ${inv ? 'adultes' : 'enfants'} de plus que ${inv ? 'd\'enfants' : 'd\'adultes'}. ${{ total: 'Combien ce club a-t-il de membres ?', petit: `Combien y a-t-il ${inv ? 'd\'enfants' : 'd\'adultes'} ?`, grand: `Combien y a-t-il ${inv ? 'd\'adultes' : 'd\'enfants'} ?` }[qu]}`, ''],
              [`Un mélange contient du sirop et de l'eau dans le ratio $${a} : ${b}$. Il y a $${E}$ mL d'eau de plus que de sirop. ${{ total: 'Quel est le volume du mélange, en mL ?', petit: 'Quel est le volume de sirop, en mL ?', grand: 'Quel est le volume d\'eau, en mL ?' }[qu]}`, 'mL']][sorte];
            const uu = un ? ` ${un}` : '';
            return exo({
              title: 'Un ratio et un écart', skill: 'Utiliser un ratio dans un problème inverse', statement: st.replace(/sont-ils partagée/, p.il === 'elle' && q.il === 'elle' ? 'sont-elles partagée' : 'sont-ils partagée'), answer: String(rep1),
              hint1: `Combien de parts d'écart y a-t-il entre $${a}$ ${pl(a, 'part')} et $${b}$ parts ?`, hint2: `$${b} - ${a} = ${b - a}$ parts correspondent à $${E}$${uu}.`,
              solution: `L'écart est de $${b} - ${a} = ${b - a}$ parts, et il vaut $${E}$${uu}. Une part vaut donc $${E} \\div ${b - a} = ${u}$${uu}.\n\n${{ total: `En tout, il y a $${a} + ${b} = ${a + b}$ parts : $${a + b} \\times ${u} = ${(a + b) * u}$${uu}.`, petit: `La réponse correspond à $${a}$ ${pl(a, 'part')} : $${a} \\times ${u} = ${a * u}$${uu}.`, grand: `La réponse correspond à $${b}$ parts : $${b} \\times ${u} = ${b * u}$${uu}.` }[qu]}\n\nOn vérifie l'écart : $${b * u} - ${a * u} = ${E}$.`,
              fautes: [{ a: [(a + b) * u, a * u, b * u].filter((x) => x !== rep1).map(String), m: 'La valeur d\'une part est bien trouvée, mais ce n\'est pas la quantité demandée. Relis la question.' }, { a: String(u), m: 'C\'est la valeur d\'une seule part. Il reste une multiplication.' },
                { a: [E * a / (a + b), E * b / (a + b), E / (a + b)].filter((x) => court(x, 2)).map((x) => rep(R(x))).filter((x) => x !== String(rep1)), m: `Tu as partagé $${E}$ comme si c'était le total. C'est seulement l'écart entre les deux quantités.` }, { a: [E * (a + b), E * a, E * b].map(String).filter((x) => x !== String(rep1)), m: `Tu as compté $${E}$ pour chaque part. Or cet écart correspond à plusieurs parts.` }]
            });
          }
        ],
        4: [
          () => { // deux ratios à enchaîner
            const [quoi, A, B, D] = pick([['Un sac contient des billes', 'rouges', 'bleues', 'vertes'], ['Un bouquet géant contient des tulipes', 'rouges', 'blanches', 'jaunes'], ['Une boîte contient des perles', 'noires', 'dorées', 'grises']]);
            const [a, b, c, d] = cherche(() => [rnd(1, 5), rnd(2, 6), rnd(2, 6), rnd(1, 7)], ([x, y, z, w]) => y !== z && pgcd(x, y) === 1 && pgcd(z, w) === 1 && x * z + y * z + y * w <= 60 && new Set([x * z, y * z, y * w]).size === 3 && pgcd(pgcd(x * z, y * z), y * w) === 1), P = [a * c, b * c, b * d], s = P[0] + P[1] + P[2], u = rnd(2, Math.max(2, Math.min(6, Math.floor(200 / s)))), i = rnd(0, 2), N = s * u;
            const nom = [A, B, D], piege = [[a, b, d], [a, c, d], [a, b + c, d]].map((l) => N * l[i] / (l[0] + l[1] + l[2]));
            return exo({
              title: 'Deux ratios à enchaîner', skill: 'Combiner deux ratios',
              statement: `${quoi} ${A}, ${B} et ${D}, $${N}$ en tout.\n\n- Les ${A} et les ${B} sont dans le ratio $${a} : ${b}$.\n- Les ${B} et les ${D} sont dans le ratio $${c} : ${d}$.\n\nCombien y a-t-il de ${nom[i]} ?`, answer: String(P[i] * u),
              hint1: `Les ${B} sont dans les deux ratios : écris-les avec le même nombre de parts.`, hint2: `Un ratio ne change pas quand on multiplie ses deux nombres : $${a} : ${b}$ devient $${a * c} : ${b * c}$, et $${c} : ${d}$ devient $${b * c} : ${b * d}$.`,
              solution: `On écrit les ${B} avec $${b * c}$ parts dans les deux ratios. En multipliant les nombres du premier par $${c}$, on obtient le ratio $${a * c} : ${b * c}$. En multipliant ceux du second par $${b}$, on obtient $${b * c} : ${b * d}$.\n\nLe ratio des trois couleurs est donc $${P.join(' : ')}$, soit $${P.join(' + ')} = ${s}$ parts. Une part vaut $${N} \\div ${s} = ${u}$.\n\nIl y a $${P[i]} \\times ${u} = ${P[i] * u}$ ${nom[i]}.`,
              fautes: [{ a: P.map((x) => String(x * u)).filter((x) => x !== String(P[i] * u)), m: 'C\'est le nombre d\'objets d\'une autre couleur. Relis la question.' }].concat(piege.filter((x) => court(x, 0) && x !== P[i] * u).map((x) => ({ a: String(R(x)), m: `Tu as mis les trois couleurs dans un même ratio, mais les ${B} n'ont pas le même nombre de parts dans les deux ratios donnés.` })).slice(0, 1))
                .concat(u > 1 && P[i] > 1 ? [{ a: String(P[i]), m: 'C\'est un nombre de parts. Il reste à le multiplier par la valeur d\'une part.' }, { a: String(u), m: 'C\'est la valeur d\'une seule part. Combien de parts faut-il compter ?' }] : [])
            });
          },
          () => { // deux évolutions : pourcentage global
            const [p1, p2] = cherche(() => [pick([10, 20, 30, 40, 50, -10, -20, -30, -40, -50]), pick([10, 20, 30, 40, 50, -10, -20, -30, -40, -50])], ([x, y]) => x + y !== -100 && x * y > 0 || (x > 0 && Math.abs(x + y + x * y / 100) >= 2 && (x + y) * (x + y + x * y / 100) >= 0)), g = R(p1 + p2 + p1 * p2 / 100), up = g > 0;
            const dit = (x, de) => `${x > 0 ? 'augmente' : 'baisse'} ${de}de $${Math.abs(x)}\\,\\%$`, [obj, il] = pick([['Le prix d\'un objet de collection', 'il'], ['Le prix d\'une action', 'il'], ['Le nombre de visiteurs d\'un musée', 'il'], ['Le nombre d\'abonnés d\'une chaîne vidéo', 'il']]), S = 100 + p1, F = 100 + g, mont = R(S * Math.abs(p2) / 100);
            return exo({
              title: 'Deux évolutions de suite, un seul pourcentage', skill: 'Étudier deux évolutions successives',
              statement: `${PAL}${obj} ${dit(p1, '')} la première année. L'année suivante, ${il} ${dit(p2, p1 * p2 > 0 ? 'encore ' : '')}.\n\nEn tout, sur les deux années, de quel pourcentage a-t-${il} **${up ? 'augmenté' : 'baissé'}** ?`, answer: String(Math.abs(g)),
              hint1: 'Choisis une valeur de départ facile, par exemple $100$, et applique les deux évolutions l\'une après l\'autre.', hint2: `En partant de $100$, on arrive à $${S}$ après la première année. La deuxième évolution se calcule sur $${S}$.`,
              solution: `On part de $100$. Après la première année, on a $${S}$.\n\nLa deuxième évolution vaut $${S} \\times ${frac(Math.abs(p2), 100)} = ${nb(mont)}$, donc on arrive à $${S} ${p2 > 0 ? '+' : '-'} ${nb(mont)} = ${nb(F)}$.\n\nEn partant de $100$, on a ${up ? 'gagné' : 'perdu'} $${nb(Math.abs(g))}$ : c'est une ${up ? 'hausse' : 'baisse'} de $${nb(Math.abs(g))}\\,\\%$. Avec les coefficients : $${nb(S / 100)} \\times ${nb(1 + p2 / 100)} = ${nb(R(F / 100))}$.`,
              fautes: [{ a: String(Math.abs(p1 + p2)), m: 'Tu as combiné directement les deux pourcentages. Le deuxième ne se calcule pas sur la valeur de départ.' }, { a: String(F), m: 'C\'est la valeur finale en partant de $100$. De combien a-t-elle changé ?' }, { a: rep(R(F / 100)), m: 'C\'est le coefficient multiplicateur total. Compare-le à $1$ pour trouver le pourcentage.' }, { a: String(R(Math.abs(p1 * p2) / 100)), m: 'Tu as multiplié les deux pourcentages. Ce sont les coefficients que l\'on multiplie.' }].filter((f) => f.a !== String(Math.abs(g)))
            });
          },
          () => { // deux personnes qui se croisent
            const [p, q] = prenoms(2), [mo, a1, a2] = pick([['à vélo', 14, 26], ['en trottinette', 12, 22], ['en courant', 8, 14]]), [v, w, t] = cherche(() => [rnd(a1, a2), rnd(a1, a2), pick([10, 12, 15, 16, 18, 20, 24, 25, 30, 32, 35, 36, 40, 42, 45, 48, 50, 54])], ([x, y, z]) => x !== y && Number.isInteger((x + y) * z / 60) && court(x * z / 60, 1)), D = (v + w) * t / 60;
            const m = (x) => (Number.isInteger(R(x)) ? [String(R(x))] : [rep(Math.round(x)), rep(Math.round(x * 10) / 10)]);
            return exo({
              title: 'Se croiser en route', skill: 'Résoudre un problème avec deux vitesses',
              statement: `Une piste relie deux villages distants de $${D}$ km. ${p.nom} part du premier village ${mo}, à $${v}$ km/h. Au même moment, ${q.nom} part du second village, à la rencontre ${p.de}, à $${w}$ km/h.\n\nAu bout de combien de **minutes** se croisent-${p.il === 'elle' && q.il === 'elle' ? 'elles' : 'ils'} ?`, answer: String(t),
              hint1: 'En une heure, de combien de kilomètres la distance entre les deux diminue-t-elle ?', hint2: `En une heure, les deux ensemble parcourent $${v} + ${w} = ${v + w}$ km.`,
              solution: `En une heure, la distance qui les sépare diminue de $${v} + ${w} = ${v + w}$ km.\n\nPour $${D}$ km, il faut $${frac(D, v + w)}$ d'heure, soit $${D} \\div ${v + w} \\times 60 = ${t}$ minutes.\n\nOn vérifie : en $${t}$ minutes, les distances parcourues sont $${nb(R(v * t / 60))}$ km et $${nb(R(w * t / 60))}$ km, et $${nb(R(v * t / 60))} + ${nb(R(w * t / 60))} = ${D}$.`,
              fautes: [{ a: [rep(Math.round(t / 6) / 10), rep(Math.round(t / 0.6) / 100)], m: 'C\'est la durée en heures. On la demande en minutes.' }, { a: [...m(60 * D / v), ...m(60 * D / w)], m: 'C\'est la durée pour qu\'une seule personne parcoure toute la distance. Ici, les deux avancent en même temps.' },
                { a: m(60 * D / Math.abs(v - w)), m: 'Tu as soustrait les vitesses. Les deux personnes avancent l\'une vers l\'autre : la distance diminue plus vite.' }, { a: String(2 * t), m: 'Tu as utilisé la moyenne des deux vitesses, comme si une seule personne faisait tout le trajet.' }].filter((f) => f.a.length)
            });
          },
          () => { // diluer
            const c = pick([['de l\'eau salée', 'sel', 'd\'eau salée'], ['de l\'eau sucrée', 'sucre', 'd\'eau sucrée']]), [V, k, x] = cherche(() => [rnd(2, 8), pick([12, 15, 18, 20, 24, 30, 32, 35, 36, 40, 42, 45, 48]), rnd(1, 10)], ([a, b, y]) => y !== a && Number.isInteger(a * b / (a + y)) && a * b / (a + y) >= 4), n = V * k / (V + x), m = V * k;
            const sens = rnd(0, 1), deb = `On a $${V}$ L ${c[2]}, de concentration $${k}$ g/L en ${c[1]}. `;
            return exo({
              title: 'Ajouter de l\'eau à une solution', skill: 'Raisonner sur une concentration',
              statement: deb + (sens ? `On ajoute $${x}$ L d'eau pure. Quelle est la nouvelle concentration, en g/L ?` : `Combien de litres d'eau pure faut-il ajouter pour que la concentration devienne $${n}$ g/L ?`), answer: String(sens ? n : x),
              hint1: `Quand on ajoute de l'eau pure, la masse de ${c[1]} change-t-elle ?`, hint2: `La masse de ${c[1]} est $${V} \\times ${k} = ${m}$ g, avant et après.`,
              solution: `La masse de ${c[1]} ne change pas : $${V} \\times ${k} = ${m}$ g.\n\n` + (sens ? `Le volume devient $${V} + ${x} = ${V + x}$ L. La nouvelle concentration est $${m} \\div ${V + x} = ${n}$ g/L.` : `Pour une concentration de $${n}$ g/L, il faut un volume total de $${m} \\div ${n} = ${V + x}$ L. On a déjà $${V}$ L, donc on ajoute $${V + x} - ${V} = ${x}$ L d'eau.`),
              fautes: (sens ? [{ a: String(m), m: `C'est la masse de ${c[1]}, en grammes. Il reste à la diviser par un volume.` }, { a: rep(R(m / x)), m: 'Tu as divisé par le volume d\'eau ajouté. Il faut le volume **total** de la solution.' }, { a: String(k - x), m: 'Tu as retiré un nombre de litres à une concentration. Calcule plutôt la masse dissoute, puis le nouveau volume.' }, { a: String(k), m: `La masse de ${c[1]} ne change pas, mais le volume augmente : la concentration change donc.` }]
                : [{ a: String(V + x), m: 'C\'est le volume total après le mélange. On demande seulement l\'eau ajoutée.' }, { a: String(m), m: `C'est la masse de ${c[1]}, en grammes. On demande un volume.` }, { a: String(k - n), m: 'C\'est la différence des concentrations, en g/L. On demande un volume : passe par la masse dissoute.' }, { a: rep(R(k / n)), m: 'Par ce nombre, on multiplie le volume de départ. Il reste à trouver combien de litres on ajoute.' }]).filter((f) => f.a !== String(sens ? n : x) && court(+f.a.replace(',', '.'), 3))
            });
          }
        ]
      };
    }
  });
})();

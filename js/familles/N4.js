/**
 * N4 (3e, Équations et résolution de problèmes) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Fil des nouveaux types : choisir l'inconnue, écrire les quantités avec x, écrire l'équation, puis répondre à la question posée.
 * Sur les figures : en bleu ce qui dépend de x, en orange les nombres connus.
 * Recalcul indépendant : scripts/tests/familles/N4.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, prenoms, nb, plus, poly, rep, exo, qcm, multi } = G.atelier;
  const { C, T, L, rect, polygone, point, fleche, nom, cote, droit, angle, code, fig } = G.atelierFigures;
  const maj = (s) => s[0].toUpperCase() + s.slice(1);
  /** « -3x + 5 » donne [-3, 5] */
  const membre = (s) => { let a = 0, b = 0; for (const [, g, n, x] of s.replace(/\s/g, '').matchAll(/([+-]?)(\d*)(x?)/g)) if (n || x) { const v = (g === '-' ? -1 : 1) * (n ? +n : 1); if (x) a += v; else b += v; } return [a, b]; };
  const valeur = (f) => { const [u, v = 1] = String(f).split('/'); return u / v; };
  /** Erreurs déclarées : jamais la bonne réponse, jamais deux fois la même valeur */
  const erreurs = (juste, l) => { const vus = new Set([String(juste)]); return l.filter((f) => f && !vus.has(String(f.a)) && vus.add(String(f.a))); };

  /** Schéma en barres à l'échelle. lignes : [{ nom, parts: [[valeur, texte], …] }] ; total : écrit à droite des lignes réunies */
  const schema = (description, lignes, largeur, total) => {
    const u = largeur / Math.max(...lignes.map((l) => l.parts.reduce((s, p) => s + p[0], 0))), x0 = lignes[0].nom ? 58 : 0; let s = '';
    lignes.forEach((l, i) => {
      let x = x0; const y = 38 * i;
      if (l.nom) s += T(0, y + 19, l.nom, { a: 'start' });
      for (const [v, t] of l.parts) { const c = /x/.test(t) ? C.bleu : C.orange; s += rect(x, y, v * u, 28, { fond: c, f: 0.2, c, w: 1.6 }) + T(x + v * u / 2, y + 19, t, { t: 15 }); x += v * u; }
    });
    if (total) { const X = x0 + largeur + 14, bas = 38 * lignes.length - 10, g = { c: C.gris }; s += L(X, 0, X, bas, g) + L(X - 6, 0, X, 0, g) + L(X - 6, bas, X, bas, g) + T(X + 9, bas / 2 + 5, total, { a: 'start' }); }
    return fig(description, s);
  };

  /** Problèmes à une inconnue : l'inconnue qui convient, l'objet qu'on ne peut pas appeler x, deux nombres déjà donnés, l'équation qui suit */
  const PROBLEMES = [
    () => { const p = prenom(), c = rnd(2, 4), s = rnd(2, 5, [c]), d = rnd(1, 2, [c, s]), x = rnd(1, 3), t = c * (x + d) + s * x; return [`${p.nom} achète $${c}$ cahiers et $${s}$ stylos pour $${t}$ €. Un cahier coûte $${d}$ € de plus qu'un stylo. Quel est le prix de chaque article ?`, 'le prix d\'un stylo, en euros', 'les stylos', [['le nombre de stylos achetés', `$${s}$`], ['le prix total, en euros', `$${t}$ €`]], `Un cahier coûte alors $x + ${d}$ €, et l'équation est $${c}(x + ${d}) + ${s}x = ${t}$.`]; },
    () => { const g = rnd(18, 45), d = 2 * rnd(2, 9), n = 2 * g + d; return [`Un club compte $${n}$ adhérents. Il y a $${d}$ filles de plus que de garçons. Combien y a-t-il de filles ?`, 'le nombre de garçons', 'les garçons', [['le nombre d\'adhérents', `$${n}$`], ['le nombre de filles en plus', `$${d}$`]], `Il y a alors $x + ${d}$ filles, et l'équation est $x + (x + ${d}) = ${n}$.`]; },
    () => { const x = rnd(4, 15), d = rnd(2, 6), n = 2 * x + d; return [`On coupe une corde de $${n}$ m en deux morceaux. L'un mesure $${d}$ m de plus que l'autre. Quelle est la longueur de chaque morceau ?`, 'la longueur du petit morceau, en mètres', 'le petit morceau', [['la longueur de la corde, en mètres', `$${n}$ m`], ['l\'écart entre les deux morceaux, en mètres', `$${d}$ m`]], `L'autre morceau mesure alors $x + ${d}$ m, et l'équation est $x + (x + ${d}) = ${n}$.`]; },
    () => { const n = rnd(12, 30), x = rnd(4, n - 4); return [`Une tirelire contient $${n}$ pièces, de $1$ € ou de $2$ €. Elles valent $${n + x}$ € en tout. Combien y a-t-il de pièces de $2$ € ?`, 'le nombre de pièces de $2$ €', 'les pièces de $2$ €', [['le nombre total de pièces', `$${n}$`], ['la somme totale, en euros', `$${n + x}$ €`]], `Il y a alors $${n} - x$ pièces de $1$ €, et l'équation est $2x + (${n} - x) = ${n + x}$.`]; },
    () => { const p = prenom(), x = rnd(5, 14), d = rnd(2, 6), n = 2 * x + d; return [`${p.nom} a $${d}$ ans de plus que sa sœur. La somme de leurs âges est $${n}$ ans. Quels sont leurs âges ?`, 'l\'âge de la sœur, en années', 'la sœur', [['l\'écart entre les deux âges, en années', `$${d}$ ans`], ['la somme des deux âges, en années', `$${n}$ ans`]], `${p.nom} a alors $x + ${d}$ ans, et l'équation est $x + (x + ${d}) = ${n}$.`]; },
    () => { const x = rnd(4, 15), d = rnd(2, 9), n = 4 * x + 2 * d; return [`Le périmètre d'un rectangle est $${n}$ cm. Sa longueur mesure $${d}$ cm de plus que sa largeur. Quelles sont ses dimensions ?`, 'la largeur du rectangle, en centimètres', 'le rectangle', [['le périmètre du rectangle, en centimètres', `$${n}$ cm`], ['l\'écart entre la longueur et la largeur, en centimètres', `$${d}$ cm`]], `La longueur est alors $x + ${d}$, et l'équation est $2(x + x + ${d}) = ${n}$.`]; },
    () => { const x = rnd(9, 16), a = rnd(2, 6, [3]), b = rnd(1, 5, [3, a]), n = 3 * x + a - b; return [`Une randonnée de $${n}$ km dure trois jours. Le deuxième jour, on marche $${a}$ km de plus que le premier. Le troisième jour, on marche $${b}$ km de moins que le premier. Quelle distance parcourt-on chaque jour ?`, 'la distance du premier jour, en kilomètres', 'le premier jour', [['la distance totale, en kilomètres', `$${n}$ km`], ['le nombre de jours', '$3$']], `Les autres jours, on marche $x + ${a}$, puis $x - ${b}$. L'équation est $x + (x + ${a}) + (x - ${b}) = ${n}$.`]; },
    () => { const n = rnd(12, 40), x = rnd(5, n - 4), t = 4 * x + 2 * (n - x); return [`Sur un parking, il y a $${n}$ véhicules, des voitures et des motos. Ils ont $${t}$ roues en tout. Combien y a-t-il de voitures ?`, 'le nombre de voitures', 'les voitures', [['le nombre de véhicules', `$${n}$`], ['le nombre de roues', `$${t}$`]], `Il y a alors $${n} - x$ motos, et l'équation est $4x + 2(${n} - x) = ${t}$.`]; }
  ];

  /** Quantités à écrire avec x : [énoncé, réponse, erreurs, calcul avec 10, corrigé] */
  const QUANTITES = [
    () => { // ce qui reste
      const [texte, un, autre, part, a, b] = pick([
        [(n) => `Un sac contient $${n}$ billes, rouges ou bleues.`, 'le nombre de billes rouges', 'le nombre de billes bleues', 'les billes rouges', 25, 60], [(n) => `Une chorale compte $${n}$ personnes, des adultes et des enfants.`, 'le nombre d\'adultes', 'le nombre d\'enfants', 'les adultes', 30, 75],
        [(n) => `Un livre a $${n}$ pages.`, 'le nombre de pages déjà lues', 'le nombre de pages qui restent à lire', 'les pages déjà lues', 90, 280], [(n) => `Un fleuriste a $${n}$ fleurs, des roses et des tulipes.`, 'le nombre de roses', 'le nombre de tulipes', 'les roses', 40, 90]
      ]), n = rnd(a, b);
      return [`${texte(n)} On note $x$ ${un}. Exprimer ${autre} en fonction de $x$.`, `${n}-x`, [{ a: `x-${n}`, m: `Tu as enlevé le total à $x$. C'est l'inverse : on part du total, et on enlève ${part}.` }, { a: `x+${n}`, m: `Le total comprend déjà ${part} : on ne les ajoute pas.` }], `${n} - 10`,
        `On part du total, $${n}$, et on enlève ${part}. ${maj(autre)} est $${n} - x$.`];
    },
    () => { // « de plus » lu dans l'autre sens
      const p = prenom(), d = rnd(2, 8), [texte, un, autre, grand] = pick([
        [`Un abonnement adulte coûte $${d}$ € de plus qu'un abonnement enfant.`, 'le prix de l\'abonnement adulte, en euros', 'le prix de l\'abonnement enfant', 'l\'abonnement adulte'], [`${p.nom} a $${d}$ ans de plus que sa petite sœur.`, `l'âge ${p.de}`, 'l\'âge de sa sœur', p.nom],
        [`Le sentier des crêtes mesure $${d}$ km de plus que le sentier du lac.`, 'la longueur du sentier des crêtes, en kilomètres', 'la longueur du sentier du lac', 'le sentier des crêtes'], [`Une valise pleine pèse $${d}$ kg de plus que la même valise vide.`, 'la masse de la valise pleine, en kilogrammes', 'la masse de la valise vide', 'la valise pleine']
      ]);
      return [`${texte} On note $x$ ${un}. Exprimer ${autre} en fonction de $x$.`, `x-${d}`, [{ a: `x+${d}`, m: `« De plus » concerne ${grand}, et $x$ est déjà cette valeur, la plus grande. L'autre est donc plus petite que $x$.` }, { a: `${d}-x`, m: 'Tu as inversé la soustraction : on part de $x$, et on enlève l\'écart.' }], `10 - ${d}`,
        `$x$ est la plus grande des deux valeurs. L'autre vaut $${d}$ de moins : ${autre} est $x - ${d}$.`];
    },
    () => { // une partie fixe, une partie qui se répète
      const [texte, un, autre, a, b] = pick([
        [(u, v) => `Un plombier demande $${u}$ € de déplacement, puis $${v}$ € par heure de travail.`, 'le nombre d\'heures de travail', 'le prix à payer, en euros', rnd(20, 45), rnd(46, 65)], [(u, v) => `Un taxi demande $${u}$ € au départ, puis $${v}$ € par kilomètre.`, 'le nombre de kilomètres', 'le prix de la course, en euros', rnd(4, 8), rnd(2, 3)],
        [(u, v) => `Une plante mesure $${u}$ cm. Elle grandit de $${v}$ cm par semaine.`, 'le nombre de semaines écoulées', 'la hauteur de la plante, en centimètres', rnd(9, 25), rnd(2, 7)], [(u, v) => `Une cuve contient $${u}$ L d'eau. On y verse $${v}$ L par minute.`, 'le nombre de minutes écoulées', 'la quantité d\'eau, en litres', 10 * rnd(3, 9), rnd(6, 20)]
      ]);
      return [`${texte(a, b)} On note $x$ ${un}. Exprimer ${autre}, en fonction de $x$.`, `${b}x+${a}`, [{ a: `${a + b}x`, m: `Tu as réuni $${a}$ et $${b}$. Or $${a}$ ne compte qu'une fois : ce nombre ne se multiplie pas par $x$.` }, { a: `${a}x+${b}`, m: 'Tu as échangé les deux nombres. Lequel des deux se répète, et compte donc $x$ fois ?' }, { a: `${b}x`, m: `Tu as oublié la valeur de départ, $${a}$, qui s'ajoute une fois.` }], `10 \\times ${b} + ${a}`,
        `La valeur $${b}$ compte $x$ fois, soit $${b}x$. La valeur $${a}$ compte une seule fois. ${maj(autre)}, est $${b}x + ${a}$.`];
    },
    () => { // plusieurs articles plus chers : il faut des parenthèses
      const d = rnd(2, 6), n = rnd(3, 6, [d]), [un, autre, autres] = pick([['un stylo', 'Un cahier', 'cahiers'], ['une place enfant', 'Une place adulte', 'places adultes'], ['un café', 'Un petit-déjeuner', 'petits-déjeuners'], ['un ticket de bus', 'Un ticket de train', 'tickets de train']]);
      return [`On note $x$ le prix d'${un}, en euros. ${autre} coûte $${d}$ € de plus. Exprimer le prix de $${n}$ ${autres}, en euros, en fonction de $x$.`, `${n}x+${n * d}`, [{ a: `${n}x+${d}`, m: `Tu n'as compté l'écart de $${d}$ € qu'une fois. ${autre} coûte $${d}$ € de plus, et on en achète $${n}$.` }, { a: `x+${d}`, m: `C'est le prix d'un seul article. On demande le prix de $${n}$ ${autres}.` }, { a: `x+${n * d}`, m: `Tu as bien compté $${n}$ fois l'écart, mais une seule fois le prix $x$.` }], `${n} \\times (10 + ${d})`,
        `${autre} coûte $x + ${d}$ €. On multiplie par $${n}$, avec des parenthèses : $${n}(x + ${d}) = ${n}x + ${n * d}$.`];
    },
    () => { // entiers qui se suivent
      const n = rnd(2, 4), s = n * (n - 1) / 2, l = [...Array(n).keys()];
      return [`On note $x$ un nombre entier. Exprimer, en fonction de $x$, la somme de cet entier et ${['de l\'entier suivant', 'des deux entiers suivants', 'des trois entiers suivants'][n - 2]}.`, `${n}x+${s}`, [{ a: `${n}x`, m: `Tu as ajouté $${n}$ fois le même nombre. Après l'entier $x$ vient l'entier $x + 1$.` }, { a: n > 2 ? `${n}x+${n - 1}` : 'x+1', m: n > 2 ? 'Tu as sans doute répété $x + 1$. Après $x + 1$ vient $x + 2$.' : 'C\'est seulement l\'entier qui suit $x$. On demande la somme des deux.' }], l.map((k) => 10 + k).join(' + '),
        `Les nombres sont ${l.slice(0, -1).map((k) => (k ? `$x + ${k}$` : '$x$')).join(', ')} et $x + ${n - 1}$. Il y a $${n}$ fois $x$, et $${l.slice(1).join(' + ')}${n > 2 ? ` = ${s}` : ''}$ en plus. La somme est $${n}x + ${s}$.`];
    }
  ];

  /** De l'énoncé à l'équation : [énoncé, équation juste, [équation fausse, ce qui a pu se passer], indice, corrigé] */
  const TRADUCTIONS = [
    () => { // une réduction pour chaque enfant
      const x = rnd(8, 15), d = rnd(2, 5), a = rnd(2, 3, [d]), e = rnd(2, 5, [a, d]), t = a * x + e * (x - d);
      return [`On note $x$ le prix d'une entrée adulte au musée, en euros. Un enfant paie $${d}$ € de moins qu'un adulte. Un groupe de $${a}$ adultes et $${e}$ enfants paie $${t}$ € en tout.`, `${a}x + ${e}(x - ${d}) = ${t}`, [
        [`${a}x + ${e}x - ${d} = ${t}`, `Dans ton équation, la réduction de $${d}$ € n'est comptée qu'une fois. Combien d'enfants y ont droit ?`], [`${a}x + ${e}(x + ${d}) = ${t}`, 'Avec ton équation, un enfant paierait plus cher qu\'un adulte. Relis l\'énoncé.'],
        [`x + (x - ${d}) = ${t}`, 'C\'est le prix payé par un adulte et un enfant. Combien sont-ils dans le groupe ?'], [`${a + e}(x - ${d}) = ${t}`, 'Avec ton équation, les adultes auraient aussi la réduction. Quel est le prix d\'une entrée adulte ?']
      ], `Un enfant paie $x - ${d}$ €. Combien paient les $${e}$ enfants ensemble ?`, `Un enfant paie $x - ${d}$ €, donc les $${e}$ enfants paient $${e}(x - ${d})$ €. Les $${a}$ adultes paient $${a}x$ €.\n\nLe prix total s'écrit donc $${a}x + ${e}(x - ${d})$. C'est aussi $${t}$ €.`, x];
    },
    () => { // multiplier un résultat
      const s = pick([1, -1]), a = rnd(2, 9), k = rnd(3, 6, [a]), x = rnd(2, 9) + (s < 0 ? a : 0), c = k * (x + s * a), op = s > 0 ? '+' : '-';
      return [`On choisit un nombre $x$. On lui ${s > 0 ? 'ajoute' : 'soustrait'} $${a}$, puis on multiplie le résultat par $${k}$. On obtient $${c}$.`, `${k}(x ${op} ${a}) = ${c}`, [
        [`${k}x ${op} ${a} = ${c}`, `Dans ton équation, on multiplie $x$ en premier. Dans l'énoncé, c'est le **résultat** de ${s > 0 ? 'l\'addition' : 'la soustraction'} qui est multiplié.`], [`x ${op} ${a} \\times ${k} = ${c}`, `La multiplication est prioritaire : dans ton équation, seul $${a}$ est multiplié par $${k}$.`],
        [`${k}(x ${op} ${c}) = ${a}`, `Tu as échangé $${a}$ et le résultat du programme, $${c}$.`]
      ], `Après la première étape, on a $x ${op} ${a}$. C'est ce résultat, tout entier, qu'on multiplie.`, `Après la première étape, on a $x ${op} ${a}$. On multiplie ce résultat par $${k}$, donc on écrit des parenthèses : $${k}(x ${op} ${a})$.\n\nLe résultat du programme est aussi $${c}$.`, x];
    },
    () => { // un âge et son double
      const p = prenom(), k = rnd(2, 3), x = k === 2 ? rnd(8, 16) : rnd(6, 12), n = (k - 1) * x, mot = k === 2 ? 'le double' : 'le triple';
      return [`${p.nom} a aujourd'hui $x$ ans. Dans $${n}$ ans, ${p.il} aura ${mot} de son âge actuel.`, `x + ${n} = ${k}x`, [
        [`${k}(x + ${n}) = x`, `Dans ton équation, c'est l'âge actuel qui vaut ${mot} de l'autre. Lequel des deux âges est le plus grand ?`], [`x + ${n} = ${k}`, `À droite, il faut écrire un âge : ${mot} de $x$, et pas seulement $${k}$.`], [`${k}x + ${n} = x`, `Dans ton équation, on ajoute $${n}$ ans ${k === 2 ? 'au double' : 'au triple'} de l'âge actuel. Écris plutôt l'âge dans $${n}$ ans de deux façons.`]
      ], `Dans $${n}$ ans, ${p.nom} aura $x + ${n}$ ans. À quoi ce nombre est-il égal ?`, `Dans $${n}$ ans, ${p.nom} aura $x + ${n}$ ans. D'après l'énoncé, cet âge est ${mot} de l'âge actuel, soit $${k}x$.`, x];
    },
    () => { // périmètre
      const x = rnd(3, 12), d = rnd(2, 9), t = 4 * x + 2 * d;
      return [`La largeur d'un rectangle est $x$ cm. Sa longueur mesure $${d}$ cm de plus. Son périmètre est $${t}$ cm.`, `2(x + x + ${d}) = ${t}`, [
        [`x + x + ${d} = ${t}`, 'C\'est une largeur et une longueur, soit la moitié du tour du rectangle.'], [`x(x + ${d}) = ${t}`, 'Largeur fois longueur, c\'est l\'aire. L\'énoncé donne le périmètre.'], [`2x + x + ${d} = ${t}`, 'Dans ton équation, il y a deux largeurs, mais une seule longueur. Fais le tour du rectangle.']
      ], `La longueur est $x + ${d}$. Combien de côtés faut-il ajouter pour faire le tour ?`, `La longueur est $x + ${d}$. Une largeur et une longueur mesurent ensemble $x + x + ${d}$.\n\nLe périmètre est le double, soit $2(x + x + ${d})$. C'est aussi $${t}$ cm.`, x];
    },
    () => { // deux tarifs égaux
      const a = rnd(1, 2), b = pick([0.15, 0.2, 0.25, 0.3]), e = pick([0.05, 0.1]), c = +(b + e).toFixed(2), x = Math.round(a / e), prix = (v) => v.toFixed(2).replace('.', '{,}');
      return [`Avec la trottinette verte, on paie $${a}$ € pour la débloquer, puis $${prix(b)}$ € par minute. Avec la trottinette bleue, on paie $${prix(c)}$ € par minute, et rien d'autre. Pour un trajet de $x$ minutes, les deux prix sont égaux.`, `${a} + ${nb(b)}x = ${nb(c)}x`, [
        [`${a} + ${nb(b)}x = ${nb(c)}`, 'À droite, c\'est le prix d\'une seule minute avec la bleue. Combien de minutes dure le trajet ?'], [`${nb(+(a + b).toFixed(2))}x = ${nb(c)}x`, `Avec ton équation, on paierait le déblocage, $${a}$ €, à chaque minute. On ne le paie qu'une fois.`], [`${a}x + ${nb(b)} = ${nb(c)}x`, 'Tu as échangé deux nombres. Lequel est payé une seule fois, au début du trajet ?']
      ], `Avec la verte, le trajet coûte $${a} + ${nb(b)}x$. Et avec la bleue ?`, `Avec la verte, le trajet coûte $${a} + ${nb(b)}x$ : $${a}$ € une fois, et $${prix(b)}$ € pour chaque minute. Avec la bleue, il coûte $${nb(c)}x$.\n\nCes deux prix sont égaux.`, x];
    },
    () => { // deux parts, l'une plus petite
      const [p, r] = prenoms(2), x = rnd(12, 30), d = rnd(2, 9), t = 2 * x - d;
      return [`${p.nom} et ${r.nom} ont $${t}$ cartes en tout. ${r.nom} en a $${d}$ de moins ${p.que}. On note $x$ le nombre de cartes ${p.de}.`, `x + (x - ${d}) = ${t}`, [
        [`x + (x + ${d}) = ${t}`, `Avec ton équation, ${r.nom} aurait plus de cartes ${p.que}. Relis l'énoncé.`], [`x - ${d} = ${t}`, `C'est seulement le nombre de cartes ${r.de}. Or $${t}$ est le nombre total de cartes.`], [`x + ${d} = ${t}`, `Avec ton équation, ${r.nom} aurait $${d}$ cartes. Or $${d}$ est l'écart entre les deux enfants.`]
      ], `${r.nom} a $x - ${d}$ cartes. À quoi la somme des deux nombres est-elle égale ?`, `${p.nom} a $x$ cartes et ${r.nom} en a $x - ${d}$. Ensemble, cela fait $x + (x - ${d})$ cartes. C'est aussi $${t}$.`, x];
    }
  ];

  /** ax + b dans une figure : vrai signe moins */
  const brut = (a, b) => `${a === 1 ? '' : a}x${b ? ` ${b < 0 ? '−' : '+'} ${Math.abs(b)}` : ''}`;
  /** Fin de la résolution de ax + b = cx + d, avec un coefficient positif */
  const isole = (a, b, c, d) => { const [k, n] = a > c ? [a - c, d - b] : [c - a, b - d]; return `${k === 1 ? '' : `$${k}x = ${nb(n)}$, donc `}$x = ${n / k}$`; };

  /** Une propriété de la figure donne l'équation : { figure, demande, juste, x, mesure, indice, equation, corrige, erreurs } */
  const CACHEES = [
    () => { // côtés opposés d'un rectangle
      const [a, c, x, b] = cherche(() => [rnd(2, 5), rnd(1, 4), rnd(2, 9), rnd(-9, 9)], ([u, v, y, w]) => u > v && w && u * y + w > 6 && u * y + w - v * y && Math.abs(u * y + w - v * y) < 30), d = a * x + b - c * x, [h, i] = melange([[a, b], [c, d]]), juste = a * x + b;
      return { figure: fig(`Rectangle ABCD. AB : ${brut(...h)}. DC : ${brut(...i)}.`, rect(0, 0, 220, 84, { fond: C.bleu, f: 0.12, c: C.bleu, w: 2.2 }) + droit([0, 0], [220, 0], [0, 84]) + droit([220, 84], [220, 0], [0, 84]) + T(110, -9, brut(...h)) + T(110, 102, brut(...i)) + T(-11, -3, 'A', { g: 700 }) + T(231, -3, 'B', { g: 700 }) + T(231, 98, 'C', { g: 700 }) + T(-11, 98, 'D', { g: 700 })),
        intro: '$ABCD$ est un rectangle. Les longueurs sont en centimètres.', demande: 'Calculer la longueur $AB$, en cm.', x, juste, indice: 'Quelle propriété des côtés d\'un rectangle peut-on utiliser ?', equation: `${poly(h)} = ${poly(i)}`, pourquoi: 'Les côtés opposés d\'un rectangle ont la même longueur, donc $AB = DC$.', suite: isole(...h, ...i), fin: `$AB = ${h[0] === 1 ? x : `${h[0]} \\times ${x}`} ${plus(h[1])} = ${juste}$ cm. On vérifie : $DC = ${i[0] === 1 ? x : `${i[0]} \\times ${x}`} ${plus(i[1])} = ${juste}$ cm`, plusieurs: [] };
    },
    () => { // triangle isocèle codé
      const [a, c, x, b] = cherche(() => [rnd(2, 5), rnd(1, 4), rnd(2, 9), rnd(-9, 9)], ([u, v, y, w]) => u > v && w && u * y + w > 6 && u * y + w - v * y && Math.abs(u * y + w - v * y) < 30), d = a * x + b - c * x, [h, i] = melange([[a, b], [c, d]]), juste = a * x + b, A = [110, 0], B = [20, 128], D = [200, 128];
      return { figure: fig(`Triangle ABC. AB : ${brut(...h)}. AC : ${brut(...i)}. Codage : AB = AC.`, polygone([A, B, D], { fond: C.bleu, f: 0.12, c: C.bleu, w: 2.2 }) + code(A, B, 2) + code(A, D, 2) + cote(A, B, brut(...h), D) + cote(A, D, brut(...i), B) + nom(A, 'A', [110, 90]) + nom(B, 'B', [110, 60]) + nom(D, 'C', [110, 60])),
        intro: 'Les longueurs sont en centimètres.', demande: 'Calculer la longueur $AB$, en cm.', x, juste, indice: 'Que veulent dire les petits traits rouges sur la figure ?', equation: `${poly(h)} = ${poly(i)}`, pourquoi: 'Le codage indique que $AB = AC$ : le triangle est isocèle en $A$.', suite: isole(...h, ...i), fin: `$AB = ${h[0] === 1 ? x : `${h[0]} \\times ${x}`} ${plus(h[1])} = ${juste}$ cm. On vérifie : $AC = ${i[0] === 1 ? x : `${i[0]} \\times ${x}`} ${plus(i[1])} = ${juste}$ cm`, plusieurs: [] };
    },
    () => { // somme des angles d'un triangle, figure exacte
      const R = Math.PI / 180, [l, x] = cherche(() => { const m = pick([[[1, 0], [2, 0], [1, 5 * rnd(2, 10)]], [[1, 0], [3, 0], [1, 5 * rnd(2, 8)]], [[1, 0], [1, 5 * rnd(2, 6)], [1, 5 * rnd(7, 12)]], [[1, 0], [2, 0], [2, 5 * rnd(2, 8)]], [[1, 0], [2, 0], [3, 0]]]), n = m.reduce((r, p) => r + p[0], 0); return [melange(m), (180 - m.reduce((r, p) => r + p[1], 0)) / n]; }, ([m, y]) => { const v = m.map(([p, q]) => p * y + q), H = 210 * Math.sin(v[0] * R) * Math.sin(v[1] * R) / Math.sin(v[2] * R); return y % 1 === 0 && v.every((w) => w > 27 && w < 106) && H > 80 && H < 190; });
      const v = l.map(([p, q]) => p * x + q), k = pick([0, 1, 2].filter((j) => l[j][0] > 1 || l[j][1])), H = 210 * Math.sin(v[0] * R) * Math.sin(v[1] * R) / Math.sin(v[2] * R), A = [0, H], B = [210, H], D = [H / Math.tan(v[0] * R), 0], S = [[A, B, D], [B, A, D], [D, A, B]], n = l.reduce((r, p) => r + p[0], 0), c = l.reduce((r, p) => r + p[1], 0), juste = v[k], e = poly(l[k]), autre = (360 - c) / n;
      return { figure: fig(`Triangle ABC. Angle A : ${brut(...l[0])}. Angle B : ${brut(...l[1])}. Angle C : ${brut(...l[2])}.`, polygone([A, B, D], { fond: C.bleu, f: 0.12, c: C.bleu, w: 2.2 }) + S.map((q, j) => angle(...q, brut(...l[j]), { r: 26 })).join('') + ['A', 'B', 'C'].map((t, j) => nom(S[j][0], t, [(A[0] + B[0] + D[0]) / 3, 2 * H / 3])).join('')),
        intro: 'Les angles du triangle sont en degrés.', demande: `Calculer la mesure de l'angle $\\widehat{${'ABC'[k]}}$, en degrés.`, x, juste, indice: 'Que sait-on de la somme des trois angles d\'un triangle ?', equation: `${l.map((p) => (p[1] ? `(${poly(p)})` : poly(p))).join(' + ')} = 180`, pourquoi: 'La somme des angles d\'un triangle est égale à $180^\\circ$.', suite: `$${n}x${c ? ` + ${c} = 180$, donc $${n}x = ${180 - c}$ et ` : ' = 180$, donc '}$x = ${x}$`, fin: `$\\widehat{${'ABC'[k]}} = ${l[k][0] > 1 ? `${l[k][0]} \\times ` : ''}${x}${l[k][1] ? ` + ${l[k][1]}` : ''} = ${juste}^\\circ$. On vérifie : $${v.join(' + ')} = 180$`,
        plusieurs: [autre % 1 ? null : { a: String(l[k][0] * autre + l[k][1]), m: 'Tu as pris $360^\\circ$ : c\'est la somme des angles d\'un quadrilatère, pas d\'un triangle.' }] };
    },
    () => { // un point sur un segment
      const [a, c, x, b, d] = cherche(() => [rnd(1, 4), rnd(1, 4), rnd(2, 9), rnd(1, 9), rnd(-5, 9)], ([u, v, y, w, z]) => u !== v && z && w !== z && v * y + z > 4 && u * y + w !== v * y + z), n = a * x + b + c * x + d, k = rnd(0, 1), [p, q] = [[a, b], [c, d]], z = k ? q : p, juste = z[0] * x + z[1], u = 260 / n, m = (a * x + b) * u, egal = (d - b) / (a - c);
      return { figure: fig(`Segment [AB] de longueur ${n}. M est entre A et B. AM : ${brut(...p)}. MB : ${brut(...q)}.`, L(0, 0, 260, 0, { w: 2.4 }) + [0, m, 260].map((y) => L(y, -7, y, 7)).join('') + T(m / 2, -12, brut(...p)) + T((m + 260) / 2, -12, brut(...q)) + T(0, 24, 'A', { g: 700 }) + T(m, 24, 'M', { g: 700 }) + T(260, 24, 'B', { g: 700 }) + fleche([112, 38], [2, 38], { c: C.gris, w: 1.5 }) + fleche([148, 38], [258, 38], { c: C.gris, w: 1.5 }) + T(130, 43, String(n))),
        intro: 'Le point $M$ est sur le segment $[AB]$. Les longueurs sont en centimètres.', demande: `Calculer la longueur $${k ? 'MB' : 'AM'}$, en cm.`, x, juste, indice: 'Comment trouver la longueur $AB$ avec celles des deux morceaux ?', equation: `(${poly(p)}) + (${poly(q)}) = ${n}`, pourquoi: '$M$ est sur le segment $[AB]$, donc $AM + MB = AB$.', suite: `$${poly([a + c, b + d])} = ${n}$, donc ${b + d ? `$${a + c}x = ${n - b - d}$ et ` : ''}$x = ${x}$`, fin: `$${k ? 'MB' : 'AM'} = ${z[0] > 1 ? `${z[0]} \\times ` : ''}${x} ${plus(z[1])} = ${juste}$ cm. On vérifie : $${a * x + b} + ${c * x + d} = ${n}$`,
        plusieurs: [egal > 0 && egal % 1 === 0 ? { a: String(a * egal + b), m: 'Tu as écrit $AM = MB$. Rien ne dit que $M$ est au milieu du segment.' } : null, { a: String(n - juste), m: `C'est la longueur de l'autre morceau, $${k ? 'AM' : 'MB'}$. Relis la question.` }] };
    }
  ];

  /** Deux quantités qui varient régulièrement, égales à v au bout de t : { texte, duree, valeur, unite, u, quoi, dit: [début, suite], A: [départ, variation], B } */
  const EVOLUTIONS = [
    () => { const [t, u, w, v] = cherche(() => [rnd(2, 6), rnd(2, 5), rnd(1, 4), rnd(3, 9)], ([i, j, k, l]) => j > k && l !== i), a = v + u * t, b = v + w * t; return { t, v, A: [a, -u], B: [b, -w], texte: `Deux bougies sont allumées en même temps. La bleue mesure $${a}$ cm et perd $${u}$ cm par heure. La rouge mesure $${b}$ cm et perd $${w}$ cm par heure.`, duree: 'Au bout de combien d\'heures ont-elles la même hauteur ?', valeur: 'Au moment où elles ont la même hauteur, combien mesure chaque bougie, en centimètres ?', unite: 'heures', u: 'cm', quoi: 'la hauteur commune', dit: ['la bougie bleue mesure', 'la rouge mesure'] }; },
    () => { const [t, u, w, v] = cherche(() => [rnd(4, 12), 5 * rnd(2, 6), 5 * rnd(1, 4), 10 * rnd(8, 20)], ([i, j, k, l]) => l - k * i >= 20 && j !== k), a = v + u * t, b = v - w * t; return { t, v, A: [a, -u], B: [b, w], texte: `La cuve A contient $${a}$ L d'eau, et on en retire $${u}$ L par minute. Au même moment, la cuve B contient $${b}$ L d'eau, et on y verse $${w}$ L par minute.`, duree: 'Au bout de combien de minutes contiennent-elles autant d\'eau ?', valeur: 'Au moment où elles contiennent autant d\'eau, combien de litres y a-t-il dans chaque cuve ?', unite: 'minutes', u: 'L', quoi: 'la quantité d\'eau commune', dit: ['la cuve A contient', 'la cuve B contient'] }; },
    () => { const [p, r] = prenoms(2), [t, u, w, v] = cherche(() => [rnd(4, 12), rnd(6, 12), rnd(2, 5), rnd(80, 180)], ([i, j, , l]) => l - j * i >= 10), a = v - u * t, b = v - w * t, eux = p.il === 'elle' && r.il === 'elle' ? 'elles' : 'ils'; return { t, v, A: [a, u], B: [b, w], texte: `${p.nom} a $${a}$ € et met de côté $${u}$ € par semaine. ${r.nom} a $${b}$ € et met de côté $${w}$ € par semaine.`, duree: `Au bout de combien de semaines auront-${eux} la même somme ?`, valeur: 'Au moment où les deux sommes seront égales, à combien d\'euros s\'élèveront-elles ?', unite: 'semaines', u: '€', quoi: 'la somme commune', dit: [`${p.nom} a`, `${r.nom} a`] }; },
    () => { const [t, u, w, v] = cherche(() => [rnd(4, 11), 10 * rnd(8, 16), 10 * rnd(8, 16), 50 * rnd(26, 38)], ([i, j, k, l]) => l - k * i >= 400 && j !== k), a = v + u * t, b = v - w * t; return { t, v, A: [a, -u], B: [b, w], texte: `Une cabine de téléphérique part du sommet, à $${nb(a)}$ m d'altitude, et descend de $${u}$ m par minute. Au même moment, une autre part de la vallée, à $${nb(b)}$ m, et monte de $${w}$ m par minute.`, duree: 'Au bout de combien de minutes se croisent-elles ?', valeur: 'À quelle altitude, en mètres, se croisent-elles ?', unite: 'minutes', u: 'm', quoi: 'l\'altitude commune', dit: ['l\'altitude de la première est', 'celle de la seconde est'] }; }
  ];

  /** Copies d'élèves : [équation, lignes, verdict (juste, incomplete, fausse), nombre à tester, réponse à « incomplète » ou à « juste », corrigé] */
  const VERDICTS = { juste: 'Elle est juste, et toutes les solutions sont trouvées.', incomplete: 'Elle est incomplète : ce qui est trouvé convient, mais il manque une solution.', fausse: 'Elle est fausse : au moins un nombre trouvé n\'est pas solution.' };
  const COPIES = [
    () => { const a = rnd(2, 12); return [`x^2 = ${a}x`, ['Je divise les deux membres par $x$.', `J'obtiens $x = ${a}$. La solution est $${a}$.`], 'incomplete', 0, a, `$${a}$ est bien solution. Mais $0$ aussi : $0^2 = 0$ et $${a} \\times 0 = 0$. On n'a pas le droit de diviser par $x$, car $x$ peut valoir $0$.\n\nIl fallait écrire $x^2 - ${a}x = 0$, puis $x(x - ${a}) = 0$ : les solutions sont $0$ et $${a}$.`]; },
    () => { const k = rnd(3, 12); return [`x^2 = ${k * k}`, [`Je sais que $${k}^2 = ${k * k}$.`, `La solution est $${k}$.`], 'incomplete', -k, k, `$${k}$ est bien solution. Mais $-${k}$ aussi, car $(-${k})^2 = ${k * k}$. Deux nombres opposés ont le même carré : les solutions sont $-${k}$ et $${k}$.`]; },
    () => { const a = rnd(2, 9); return [`x(x + ${a}) = 0`, ['Je divise les deux membres par $x$.', `J'obtiens $x + ${a} = 0$. La solution est $-${a}$.`], 'incomplete', 0, -a, `$-${a}$ est bien solution. Mais $0$ aussi : $0 \\times (0 + ${a}) = 0$. On n'a pas le droit de diviser par $x$, car $x$ peut valoir $0$.\n\nC'est un produit nul : soit $x = 0$, soit $x + ${a} = 0$. Les solutions sont $-${a}$ et $0$.`]; },
    () => { const [a, b, c] = cherche(() => [rnd(1, 7), rnd(1, 7), rnd(2, 12)], ([u, v, w]) => u !== v && w !== u + v + 1 && w !== v); return [`(x - ${a})(x + ${b}) = ${c}`, [`Soit $x - ${a} = ${c}$, soit $x + ${b} = ${c}$.`, `Les solutions sont $${a + c}$ et $${c - b}$.`], 'fausse', a + c, null, `On teste $${a + c}$ dans le premier membre :\n$$(${a + c} - ${a})(${a + c} + ${b}) = ${c} \\times ${a + b + c} = ${c * (a + b + c)}$$\n\nLe second membre est $${c}$ : ce nombre n'est pas solution.\n\nLa propriété du produit nul demande un second membre égal à $0$.`]; },
    () => { const [a, b] = tire([2, 3, 4, 5, 6, 7, 8, 9], 2); return [`(x - ${a})(x + ${b}) = 0`, ['Un produit est nul si et seulement si l\'un au moins de ses facteurs est nul.', `Les solutions sont $${a}$ et $${b}$.`], 'fausse', b, null, `On teste $${b}$ dans le premier membre :\n$$(${b} - ${a})(${b} + ${b}) = ${b - a} \\times ${2 * b} = ${(b - a) * 2 * b}$$\n\nLe second membre est $0$ : ce nombre n'est pas solution.\n\n$x + ${b} = 0$ donne $x = -${b}$ : les solutions sont $-${b}$ et $${a}$.`]; },
    () => { const k = rnd(2, 12); return [`x^2 = -${k * k}`, [`Je sais que $${k}^2 = ${k * k}$.`, `Les solutions sont $-${k}$ et $${k}$.`], 'fausse', -k, null, `On teste $-${k}$. On trouve $(-${k})^2 = ${k * k}$, et non $-${k * k}$. Ce nombre n'est pas solution, et $${k}$ non plus.\n\nUn carré n'est jamais négatif : l'équation n'a aucune solution.`]; },
    () => { const a = rnd(2, 9), k = rnd(2, 4), b = k * rnd(1, 5); return [`(x - ${a})(${k}x + ${b}) = 0`, ['Un produit est nul si et seulement si l\'un au moins de ses facteurs est nul.', `Soit $x - ${a} = 0$, soit $${k}x + ${b} = 0$.`, `Les solutions sont $${a}$ et $-${b / k}$.`], 'juste', a, 'Un produit de deux facteurs est nul dans deux cas seulement, et les deux sont étudiés.', `$x - ${a} = 0$ donne $x = ${a}$. $${k}x + ${b} = 0$ donne $${k}x = -${b}$, donc $x = -${b / k}$.\n\nChaque facteur a été étudié : il n'y a pas d'autre solution.`]; },
    () => { const a = rnd(2, 12); return [`(x + ${a})^2 = 0`, ['Le seul nombre dont le carré est $0$, c\'est $0$.', `Donc $x + ${a} = 0$. La solution est $-${a}$.`], 'juste', -a, 'Un carré est nul dans un seul cas : quand le nombre élevé au carré est nul.', `$(x + ${a})^2 = (x + ${a})(x + ${a})$ : les deux facteurs sont les mêmes. Ils sont nuls ensemble, pour $x = -${a}$.\n\nIl n'y a donc qu'une solution.`]; },
    () => { const k = rnd(2, 12); return [`x^2 + ${k * k} = 0`, [`L'équation s'écrit $x^2 = -${k * k}$.`, 'Un carré n\'est jamais négatif : il n\'y a pas de solution.'], 'juste', null, 'Un carré n\'est jamais négatif : aucun nombre, positif ou négatif, ne peut convenir.', `On soustrait $${k * k}$ aux deux membres : $x^2 = -${k * k}$. Or le carré d'un nombre est toujours positif ou nul.\n\nL'équation n'a donc aucune solution, et la copie le dit.`]; }
  ];

  /** Erreurs fréquentes des exercices plus anciens du chapitre, d'après leur titre et leur énoncé */
  const anciennes = (q, o) => {
    const s = q.statement, n = o.nombres(s), t = q.title, F = (a, b) => o.fraction(a, b), duo = (u, v) => `(${[u, v].sort((x, y) => valeur(x) - valeur(y)).join(';')})`;
    switch (t) {
      case 'Mettre en équation : nombre mystère': {
        const [a, b] = n, c = +s.match(/obtiens (-?\d+)/)[1], g = /ajoute/.test(s) ? 1 : -1;
        return [{ a: F(c + g * b, a), m: 'Pour défaire la dernière opération du programme, il faut faire l\'opération contraire. Tu as refait la même.' }, { a: String(c - g * b), m: `C'est le résultat juste après la multiplication. Il reste à défaire « multiplier par $${a}$ ».` },
          { a: String(a * c + g * b), m: `Tu as appliqué le programme à $${c}$. Or $${c}$ est le résultat final, pas le nombre de départ.` }, { a: F(c - g * a * b, a), m: 'On remonte le programme en partant de la fin : on défait d\'abord la dernière opération, puis la multiplication.' }];
      }
      case 'Tester si un nombre est solution d\'une équation': return q.fautes ? [] : [{ a: q.answer === 'oui' ? 'non' : 'oui', m: `Remplace $x$ par $${n[0]}$ dans chaque membre, avec des parenthèses si le nombre est négatif. Trouves-tu deux fois le même résultat ?` }];
      case 'Nombre de solutions de $x^2 = a$': {
        if (q.fautes) return []; // messages écrits par le générateur
        const a = { 2: 1, 1: 0, 0: -1 }[q.answer], SIGNE = 'Isole $x^2$ s\'il le faut, puis regarde le nombre obtenu en face. Un carré peut-il être égal à ce nombre ?';
        if (/x\^2 [+-]/.test(q.statement)) return ['0', '1', '2'].filter((u) => u !== q.answer).map((u) => ({ a: u, m: 'Isole d\'abord $x^2$, en faisant la même opération dans les deux membres. Combien de nombres ont pour carré le résultat obtenu ?' }));
        return a > 0 ? [{ a: '1', m: 'Pense aussi aux nombres négatifs : que peut-on dire des carrés de deux nombres opposés ?' }, { a: '0', m: 'Un nombre positif est toujours le carré de quelque chose, même si ce n\'est pas le carré d\'un entier.' }]
          : a ? ['1', '2'].map((u) => ({ a: u, m: SIGNE })) : [{ a: '2', m: 'D\'habitude, on trouve un nombre et son opposé. Mais quel est l\'opposé de zéro ?' }, { a: '0', m: 'Cherche un nombre qui, multiplié par lui-même, donne zéro.' }];
      }
      case 'Équation avec opposé $-x = a$': return [{ a: String(n[n.length - 1]), m: 'Ce nombre est la valeur de $-x$, l\'opposé de $x$. On demande celle de $x$.' }];
      case 'Équation avec quotient $\\frac{x}{a} + b = c$': {
        const [, a, g, b, c] = s.match(/\{x\}\{(\d+)\} ([+-]) (\d+) = (-?\d+)/), B = +(g + b);
        return [{ a: String(a * (+c + B)), m: 'Pour isoler le quotient, on fait l\'opération contraire dans les deux membres. Vérifie ce premier calcul.' }, { a: String(c - B), m: `C'est la valeur de $\\frac{x}{${a}}$. Il reste à trouver $x$.` },
          { a: F(c - B, +a), m: `$\\frac{x}{${a}}$, c'est $x$ divisé par $${a}$. Pour retrouver $x$, on fait l'opération contraire.` }, { a: String(a * c - B), m: `En multipliant les deux membres par $${a}$, il faut multiplier **tous** les termes, pas seulement le quotient.` }];
      }
      case 'Mettre en équation : âges': { const [a, S] = n; return [{ a: F(S + a, 2), m: 'C\'est l\'âge du père. On demande celui de la fille.' }, { a: String(S - a), m: 'C\'est le double de l\'âge de la fille : une fois l\'écart enlevé, il reste deux âges égaux.' }, { a: F(S, 2), m: 'Tu as partagé la somme en deux parts égales. Or les deux âges sont différents.' }]; }
      case 'Mettre en équation : périmètre d\'un rectangle': {
        const [a, P] = n;
        return [{ a: F(P + 2 * a, 4), m: 'C\'est la longueur du rectangle. On demande sa largeur.' }, { a: F(P - a, 2), m: 'Tu as compté une seule largeur et une seule longueur. Fais le tour complet du rectangle.' }, { a: F(P - a, 4), m: 'Le rectangle a deux longueurs : combien de fois faut-il compter l\'écart avec la largeur ?' }, { a: F(P, 4), m: 'Tu as partagé le périmètre en quatre côtés égaux. Ce serait vrai pour un carré.' }];
      }
      case 'Solution positive de l\'équation $x^2 = a$': { const a = n[n.length - 1]; return [{ a: String(-Math.sqrt(a)), m: 'Ce nombre est bien solution de l\'équation, mais l\'énoncé demande la solution positive.' }, { a: F(a, 2), m: `Tu as pris la moitié de $${a}$. Cherche plutôt un nombre qui, multiplié par lui-même, donne $${a}$.` }]; }
      case 'Équation produit nul (niveau 1)': {
        const [a, b] = [...s.matchAll(/x ([+-]) (\d+)/g)].map((m) => +(m[1] + m[2]));
        return a + b ? [{ a: duo(a, b), m: `Vérifie avec un facteur : que vaut $x ${plus(a)}$ quand on remplace $x$ par $${a}$ ? Il faut trouver $0$.` }] : [];
      }
      case 'Équation produit nul (coefficients quelconques)': {
        const [[a, b], [c, d]] = [...s.matchAll(/\(([^()]*x[^()]*)\)/g)].map((m) => membre(m[1])), k = [...new Set([a, c])].filter((u) => u !== 1);
        return b && d ? [{ a: duo(-b, -d), m: `Il reste une division : tu as trouvé ${k.length > 1 ? 'les valeurs' : 'la valeur'} de ${k.map((u) => `$${u}x$`).join(' et de ')}, pas celle${k.length > 1 ? 's' : ''} de $x$.` }, { a: duo(F(-a, b), F(-c, d)), m: 'Tu as inversé les deux quotients : on divise par le nombre qui multiplie $x$.' },
          { a: duo(F(b, a), F(d, c)), m: 'Remplace $x$ par un de tes nombres dans l\'équation de départ : un des facteurs doit valoir $0$. Revois les signes.' }] : [];
      }
      case 'Équation avec des quotients': {
        const [[g, m], [h, p]] = [...s.matchAll(/frac\{([^{}]*)\}\{(\d+)\}/g)].map((u) => [membre(u[1]), +u[2]]), f = (a, b, c, d) => (a === c ? null : F(d - b, a - c));
        return [{ a: f(g[0], g[1], h[0], h[1]), m: 'Tu as supprimé les dénominateurs, mais ils sont différents. Multiplie d\'abord les deux membres par un même nombre.' }, { a: f(m * g[0], m * g[1], p * h[0], p * h[1]), m: 'Dans un produit en croix, chaque numérateur est multiplié par le dénominateur de l\'**autre** membre.' },
          { a: f(p * g[0], g[1], m * h[0], h[1]), m: 'Quand on multiplie un numérateur, on multiplie tous ses termes. Écris-le entre parenthèses.' }];
      }
      case 'Problème : comparer deux tarifs': { const [a, p, r] = n, u = /entrée/.test(s) ? 'entrée' : 'séance'; return [{ a: F(a * r, r - p), m: `C'est le prix à payer quand les deux tarifs sont égaux. On demande le nombre ${u === 'entrée' ? 'd\'' : 'de '}${u}s.` }, { a: F(a, r + p), m: `Les deux prix d'une ${u} s'ajoutent dans ton calcul. Écris plutôt le prix de $x$ ${u}s avec chaque tarif.` }, { a: F(a, r), m: `Avec le tarif A, on paie aussi chaque ${u}, en plus de l'abonnement.` }, { a: F(a, p), m: `Tu n'as utilisé que le tarif A. Écris aussi le prix de $x$ ${u}s avec le tarif B.` }]; }
      case 'Équation produit nul $(ax - b)(x + c) = 0$': {
        const [a, , c] = n;
        return [{ a: /^x = 0 /, m: 'Remplace $x$ par $0$ : aucun des deux facteurs ne vaut $0$.' }, { a: /^x = -/, m: `Vérifie avec le second facteur : que vaut $x + ${c}$ quand on remplace $x$ par $${c}$ ? Il faut trouver $0$.` }, { a: /^x = \d+ et/, m: `Le premier nombre est la valeur de $${a}x$, pas celle de $x$ : il reste une division.` }];
      }
      case 'Comparer deux méthodes': { const [a, b] = [n[0], Math.sqrt(n[2])]; return [{ a: String(b), m: 'Cette valeur est déjà écrite dans la seconde équation. Quel autre nombre a le même carré ?' }, { a: String(a - b), m: `C'est une solution de l'équation. Ici, on cherche la valeur de $x - ${a}$.` }]; }
      case 'Trouver l\'erreur : équation avec parenthèses': case 'Trouver l\'erreur : dernière étape d\'une équation': {
        const juste = s.match(/\*\*Ligne/g).map((_, i) => i + 1).filter((i) => i !== +q.answer); // toutes les lignes, sauf celle de l'erreur
        return juste.map((i) => ({ a: String(i), m: i === 1 ? 'Cette ligne recopie l\'équation, sans rien changer. Compare plutôt chaque ligne avec la précédente.' : i > +q.answer ? 'Le calcul fait sur cette ligne est juste : elle découle bien de la précédente. L\'erreur est donc plus haut.'
          : /dernière/.test(t) ? 'Sur cette ligne, la même opération est bien faite aux deux membres. Continue ta lecture.' : 'Sur cette ligne, la parenthèse est bien développée. Continue ta lecture.' }));
      }
      case 'Défi : équation qui se ramène au premier degré': { const [a, b, c] = [...s.matchAll(/x ([+-]) (\d+)/g)].map((m) => +(m[1] + m[2])); return b + c ? [{ a: F(a * a - b * c, b + c), m: `As-tu développé $(x ${plus(a)})^2$ en entier ? Écris $(x ${plus(a)})(x ${plus(a)})$, puis utilise la double distributivité.` }] : []; }
      case 'Défi : équation $(ax + b)^2 = k$': { const [, e, k] = s.match(/\((.*?)\)\^2 = (\d+)/), [a, b] = membre(e), r = Math.sqrt(k); return [[r - b, a], [-r - b, a]].map(([u, v]) => ({ a: duo(F(u, v), F(-u, v)), m: `Ce sont les deux valeurs de $${e}$ qui sont opposées, pas les deux valeurs de $x$.` })); }
      case 'Défi : deux figures de même aire': { const [A, B] = [...s.matchAll(/\(x \+ (\d+)\)/g)].map((m) => +m[1]); return [{ a: F(B * B, A), m: `As-tu développé $(x + ${B})^2$ en entier ? Écris $(x + ${B})(x + ${B})$, puis utilise la double distributivité.` }, { a: F(B * (A - B), A - 2 * B), m: 'C\'est le côté du carré. On demande la valeur de $x$.' }]; }
    }
    // les équations ax + b = cx + d, quel que soit leur titre ; k(x + m) = cx + d s'y ramène
    const par = s.match(/(\d+)\(x \+ (\d+)\)/), e = /quation|Corriger/.test(t) && !q.options && s.replace(/(\d+)\(x \+ (\d+)\)/g, (_, u, v) => `${u}x + ${u * v}`).match(/\$([-+\dx ]*x[-+\dx ]*)=([-+\dx ]*)\$/);
    if (!e) return [];
    const [a, b] = membre(e[1]), [c, d] = membre(e[2]), k = a - c, r = d - b, kx = poly([k, 0]), f = (u, v) => (v ? F(u, v) : null), dit = (u, avec, sans) => (Math.abs(u) === Math.abs(valeur(q.answer)) ? sans : avec); // un nombre égal à la réponse ne s'écrit pas
    if (!k) return [];
    return [
      par ? { a: f(d - par[2], k), m: `Dans $${par[0]}$, le nombre $${par[1]}$ multiplie **chaque** terme de la parenthèse. Reprends le développement.` } : null,
      b ? { a: k < 0 ? [f(d + b, k), f(d + b, -k)] : f(d + b, k), m: dit(b, b > 0 ? `Pour enlever $+ ${b}$ du premier membre, on **soustrait** $${b}$ aux deux membres.` : `Pour enlever $- ${-b}$ du premier membre, on **ajoute** $${-b}$ aux deux membres.`, 'Pour enlever le nombre seul du premier membre, on fait l\'opération contraire dans les deux membres.') } : null,
      c ? { a: f(r, a + c), m: 'Le terme en $x$ de droite est passé à gauche sans changer de signe. Pour l\'enlever à droite, on fait l\'opération contraire dans les deux membres.' } : null,
      k === -1 ? { a: String(r), m: 'C\'est la valeur de $-x$, l\'opposé de $x$. Il reste une étape.' } : k !== 1 ? { a: String(r), m: 'C\'est la valeur de tout le terme en $x$, pas celle de $x$ : il reste une division.' } : null,
      k !== 1 && k !== -1 ? { a: String(r - k), m: dit(k, `$${kx}$ est un produit. Pour retrouver $x$, on divise par $${k}$ : on ne fait ni addition ni soustraction.`, 'Le terme en $x$ est un produit. Pour retrouver $x$, on divise par le nombre qui le multiplie.') } : null,
      k < -1 ? { a: F(r, -k), m: dit(k, `C'est $${kx}$ qui est connu : on divise par $${k}$, et pas par $${-k}$.`, 'Le nombre qui multiplie $x$ est négatif : on divise par ce nombre, avec son signe.') } : null, !b && !c && k > 1 ? { a: String(d * k), m: `$${kx}$, c'est $${k}$ fois $x$. Pour retrouver $x$, on fait l'opération contraire de la multiplication.` } : null
    ];
  };

  Object.assign(G, {
    // jamais la bonne réponse ; si deux erreurs donnent le même nombre, on se tait
    fautes_N4(q, o) {
      if (q.fautes && /deux figures de même aire/.test(q.title)) return []; // messages écrits par le générateur
      const v = (f) => [].concat(f.a).map((a) => (/^[-\d/]+$/.test(a) ? valeur(a) : String(a))), l = anciennes(q, o).filter((f) => f && f.a && !v(f).includes(v({ a: q.answer })[0]));
      return l.filter((f) => !l.some((g) => g.m !== f.m && v(g).some((a) => v(f).includes(a))));
    },

    familles_N4() {
      return {
        1: [
          () => { // quel nombre appeler x ?
            const [texte, bon, objet, connus, suite] = pick(PROBLEMES)();
            return qcm({
              title: 'Choisir l\'inconnue d\'un problème', skill: 'Choisir l\'inconnue', statement: `${texte}\n\nOn veut résoudre ce problème avec une équation. Par quelle phrase commencer ?`,
              bon: `On note $x$ ${bon}.`, faux: [[`On note $x$ ${objet}.`, `$x$ doit désigner un nombre. « ${maj(objet)} », est-ce un prix, une longueur, un âge, une quantité ? Il faut le dire.`], ...connus.map(([s, v]) => [`On note $x$ ${s}.`, `L'énoncé donne déjà ce nombre : ${v}. L'inconnue est un nombre qu'on cherche.`])],
              hint1: 'Une lettre désigne un **nombre**, et un nombre qu\'on ne connaît pas encore.', hint2: 'Écarte ce qui n\'est pas un nombre, puis les nombres écrits dans l\'énoncé.',
              solution: `$x$ doit être un nombre, et « ${objet} » n'en est pas un. ${maj(connus.map((c) => c[0].replace(/, en .*/, '')).join(' et '))} sont déjà donnés : ${connus.map((c) => c[1]).join(' et ')}.\n\nOn note donc $x$ ${bon}. ${suite}`
            });
          },
          () => { // écrire une quantité avec x
            const [texte, juste, fautes, dix, corrige] = pick(QUANTITES)();
            return exo({
              title: 'Écrire une quantité avec la lettre $x$', skill: 'Exprimer une quantité en fonction de x', placeholder: 'Une expression avec x', answerType: 'developpement',
              statement: `${texte}\n\n*Écrire une expression développée et réduite.*`, answer: juste,
              hint1: 'Remplace d\'abord $x$ par un nombre facile, comme $10$. Quel calcul fais-tu ?', hint2: `Si $x$ valait $10$, on calculerait $${dix}$. Garde le même calcul, avec $x$.`,
              solution: corrige, fautes: erreurs(juste, fautes)
            });
          },
          () => { // deux barres de même longueur ; pas 3x + 2 = x + 10, l'exemple du cours
            const deux = rnd(0, 1), [k, b, x] = cherche(() => [rnd(2, 4), rnd(2, 12), rnd(2, 12)], ([i, j, v]) => j !== v && (!deux || (i > 2 && `${i} ${j} ${v}` !== '3 2 4')) && Math.min(j, v) * 300 / (i * v + j) >= 22), t = k * x + b, bas = deux ? t - x : t, n = k - deux;
            const l = [Array(k).fill([x, 'x']).concat([[b, String(b)]]), (deux ? [[x, 'x']] : []).concat([[bas, String(bas)]])], dit = (p) => (p.length > 1 ? `${p.slice(0, -1).map((y) => y[1]).join(', ')} et ${p[p.length - 1][1]}` : p[0][1]);
            return exo({
              title: 'Lire une équation sur deux barres', skill: 'Résoudre une équation avec un schéma en barres', placeholder: 'Un nombre',
              statement: `Les deux barres ont la même longueur.${schema(`Deux barres de même longueur. En haut : ${dit(l[0])}. En bas : ${dit(l[1])}.`, l.map((parts) => ({ parts })), 300)}Trouver la valeur de $x$.`, answer: String(x),
              hint1: 'Enlève aux deux barres ce qu\'elles ont en commun : elles restent de même longueur.', hint2: `${deux ? `En enlevant $x$ à chaque barre, on obtient $${n}x + ${b} = ${bas}$.` : `La figure dit que $${k}x + ${b} = ${t}$.`} Enlève ensuite $${b}$ à chaque barre.`,
              solution: `Les barres ont la même longueur, donc $${k}x + ${b} = ${deux ? `x + ${bas}` : t}$.\n\n${deux ? `On enlève $x$ à chaque barre, il reste $${n}x + ${b} = ${bas}$.\n\n` : ''}On enlève $${b}$ à chaque barre, il reste $${n}x = ${bas - b}$.\n\nOn partage en $${n}$ parts égales, donc $x = ${x}$. On vérifie : en haut, $${k} \\times ${x} + ${b} = ${t}$${deux ? ` ; en bas, $${x} + ${bas} = ${t}$` : ''}.`,
              fautes: erreurs(x, [
                deux && { a: rep(bas - b, k), m: 'Il y a aussi un $x$ sur la barre du bas. Enlève un $x$ à chaque barre avant de partager.' },
                { a: String(bas - b), m: `C'est la longueur de plusieurs morceaux $x$ réunis. Combien y en a-t-il ? Combien mesure un seul ?` },
                { a: rep(bas, n), m: `Tu as partagé avant d'enlever le morceau de longueur $${b}$. Enlève-le d'abord aux deux barres.` },
                { a: rep(bas + b, n), m: `Tu as ajouté $${b}$. Pour ne garder que des $x$, on enlève $${b}$ aux deux barres.` }
              ])
            });
          }
        ],
        2: [
          () => { // quelle équation ?
            const [texte, bon, faux, indice, corrige, x] = pick(TRADUCTIONS)();
            return qcm({
              title: 'Quelle équation traduit ce problème ?', skill: 'Mettre un problème en équation', statement: `${texte}\n\nQuelle équation traduit ce problème ?`,
              bon: `$${bon}$`, faux: melange(faux).map(([e, m]) => [`$${e}$`, m]), hint1: 'Quelle quantité de l\'énoncé peut-on écrire de deux façons ?', hint2: indice,
              solution: `${corrige}\n\nL'équation est $${bon}$. Sa solution est $x = ${x}$.`
            });
          },
          () => { // un partage dessiné
            const P = prenoms(3), [i, texte, unite, question] = pick([[0, (t) => `se partagent $${t}$ €.`, ' €', (p) => `Combien d'euros reçoit ${p.nom} ?`], [1, (t) => `ont ramassé $${t}$ coquillages en tout.`, '', (p) => `Combien de coquillages ${p.nom} a-t-${p.il} ramassés ?`], [2, (t) => `ont lu $${t}$ pages en tout.`, '', (p) => `Combien de pages ${p.nom} a-t-${p.il} lues ?`], [3, (t) => `ont marqué $${t}$ points en tout.`, '', (p) => `Combien de points ${p.nom} a-t-${p.il} marqués ?`]]);
            const [m, x, k] = cherche(() => [pick([[[1, 0], [2, 0], [1, 1]], [[1, 0], [1, 1], [1, 1]], [[1, 0], [3, 0], [1, 1]], [[1, 0], [2, 0], [2, 1]], [[1, 0], [2, 1], [1, 1]]]), rnd(6, i ? 20 : 30), [0, rnd(3, 9), rnd(3, 12)]], ([l, v, c]) => c[1] !== c[2] && c.slice(1).every((j) => j !== v) && 200 * Math.min(...l.map((p, j) => (p[1] ? c[j] : 99))) / Math.max(...l.map((p, j) => p[0] * v + p[1] * c[j])) >= 21);
            const l = melange(m.map(([a, b], j) => [a, b * k[j]])).map(([a, b], j) => ({ p: P[j], a, b, v: a * x + b, expr: b ? `${a > 1 ? a : ''}x + ${b}` : `${a > 1 ? a : ''}x` })), n = l.reduce((r, y) => r + y.a, 0), c = l.reduce((r, y) => r + y.b, 0), t = n * x + c;
            const qui = pick(l.filter((y) => y.a > 1 || y.b)), noms = P.map((p) => p.nom), dit = (y) => [...Array(y.a).fill('x'), ...(y.b ? [y.b] : [])].join(' et ');
            return exo({
              title: 'Un partage à lire sur un schéma', skill: 'Écrire et résoudre l\'équation d\'un partage', placeholder: 'Un nombre',
              statement: `${noms[0]}, ${noms[1]} et ${noms[2]} ${texte(t)}${schema(`Schéma en barres. ${l.map((y) => `${y.p.nom} : ${dit(y)}`).join(' ; ')}. Les trois lignes réunies : ${t}${unite}.`, l.map((y) => ({ nom: y.p.nom, parts: [...Array(y.a).fill([x, 'x']), ...(y.b ? [[y.b, String(y.b)]] : [])] })), 200, `${t}${unite}`)}${question(qui.p)}`, answer: String(qui.v),
              hint1: 'Écris la somme des trois lignes avec $x$. À quel nombre est-elle égale ?', hint2: `Les trois lignes réunies donnent $${n}x + ${c} = ${t}$. Trouve $x$, puis relis la question.`,
              solution: `On réunit les trois lignes, puis on réduit :\n$$${l.map((y) => (y.b ? `(${y.expr})` : y.expr)).join(' + ')} = ${t}$$\n$$${n}x + ${c} = ${t}$$\n\nDonc $${n}x = ${t - c}$ et $x = ${x}$.\n\nLa ligne ${qui.p.de} vaut $${qui.expr}$, soit $${qui.a > 1 ? `${qui.a} \\times ` : ''}${x}${qui.b ? ` + ${qui.b}` : ''} = ${qui.v}$. On vérifie le total : $${l.map((y) => y.v).join(' + ')} = ${t}$.`,
              fautes: erreurs(qui.v, [
                { a: String(x), m: `C'est la valeur d'un morceau $x$. Relis la question, puis regarde toute la ligne ${qui.p.de}.` },
                ...l.filter((y) => y !== qui).map((y) => ({ a: String(y.v), m: `C'est la réponse pour ${y.p.nom}. Relis la question.` })),
                { a: String(t - c), m: 'C\'est la valeur de tous les morceaux $x$ réunis. Combien y en a-t-il ?' },
                t % n ? null : { a: String(qui.a * t / n + qui.b), m: 'Tu as partagé le total avant d\'enlever les nombres connus. Enlève-les d\'abord.' }
              ])
            });
          },
          () => { // la forme « produit = 0 »
            const [a, b, c, d] = tire([1, 2, 3, 4, 5, 6, 7, 8, 9], 4), k = rnd(2, 5), f = (m, p) => `(${poly([m, p])})`;
            const oui = [[`${f(1, -a)}${f(1, b)} = 0`, 'C\'est un produit de deux facteurs, égal à $0$.'], [`${f(k, c)}${f(1, -d)} = 0`, 'C\'est un produit de deux facteurs, égal à $0$.'], [`${k}x${f(1, -c)} = 0`, `C'est un produit, de facteurs $${k}x$ et $${poly([1, -c])}$, égal à $0$.`], [`${f(1, d)}^2 = 0`, `Un carré est un produit : $${f(1, d)}${f(1, d)}$. Il est égal à $0$.`], [`0 = ${f(1, -b)}${f(k, a)}`, 'Le produit est à droite, et l\'autre membre est bien $0$.']];
            const non = [[`${f(1, -b)}${f(1, c)} = ${a + 4}`, `Le produit vaut $${a + 4}$, et non $0$.`], [`${f(1, -c)} + ${f(k, a)} = 0`, 'C\'est une somme, pas un produit.'], [`x^2 - ${d * d} = 0`, 'C\'est une différence. Il faut d\'abord la factoriser.'], [`${f(1, a)}${f(1, -d)} + ${b} = 0`, `Le membre de gauche est une somme : on ajoute $${b}$ au produit.`], [`x^2 + ${c}x = 0`, 'C\'est une somme. Il faut d\'abord factoriser par $x$.'], [`${f(1, d)}${f(1, -a)} = x`, 'Le second membre est $x$, et non $0$.']], n = rnd(1, 3);
            return multi({
              titre: 'Produit nul : tout de suite, ou pas encore ?', competence: 'Reconnaître une équation produit nul',
              sujet: 'Pour résoudre certaines de ces équations, on peut utiliser **tout de suite** la propriété du produit nul, sans rien transformer.', question: 'Quelles équations sont dans ce cas ?',
              propositions: tire(oui, n).map(([t, p]) => ({ t: `$${t}$`, v: true, p })).concat(tire(non, 4 - n).map(([t, p]) => ({ t: `$${t}$`, v: false, p }))),
              indice: 'Deux choses à regarder : un des membres est-il $0$ ? L\'autre est-il un produit ?', indice2: 'Pour savoir si un membre est un produit, cherche la dernière opération à faire.'
            });
          },
          () => { // la solution est connue, un nombre est effacé
            const coef = rnd(0, 1), [a, c, x, b, d] = cherche(() => { const y = rnd(2, 8) * pick([1, 1, -1]), p = rnd(2, 7), r = rnd(1, 6), e = rnd(-9, 12); return [p, r, y, coef ? e : (r - p) * y + e, coef ? (p - r) * y + e : e]; }, ([p, r, , u, v]) => p !== r && u && v && Math.abs(v) < 31 && Math.abs(u) < 31 && (coef || u > 0));
            const eq = coef ? `\\square\\,x ${plus(b)} = ${poly([c, d])}` : `${a}x + \\square = ${poly([c, d])}`, X = x < 0 ? `(${x})` : x, droite = c * x + d, juste = coef ? a : b;
            return exo({
              title: 'Un nombre effacé dans une équation', skill: 'Utiliser le sens du mot « solution »', placeholder: 'Un nombre',
              statement: `Le nombre $${x}$ est solution de cette équation, mais une tache cache un autre nombre :\n\n$$${eq}$$\n\nQuel nombre est caché ?`, answer: String(juste),
              hint1: 'Que veut dire « être solution d\'une équation » ?', hint2: `Remplace $x$ par $${x}$ : à droite, on trouve $${droite}$. À gauche, on doit trouver le même nombre.`,
              solution: `$${x}$ est solution : l'égalité est vraie quand on remplace $x$ par $${x}$.\n\nÀ droite, on trouve $${c === 1 ? x : `${c} \\times ${X}`} ${plus(d)} = ${droite}$.\n\n${coef ? `À gauche, il faut donc $\\square \\times ${X} ${plus(b)} = ${droite}$, soit $\\square \\times ${X} = ${droite - b}$. On divise par $${x}$ : le nombre caché est $${a}$.` : `À gauche, $${a} \\times ${X} = ${a * x}$. Il faut donc $${a * x} + \\square = ${droite}$ : le nombre caché est $${b}$.`}`,
              fautes: erreurs(juste, coef ? [
                { a: String(droite - b), m: `C'est la valeur du nombre caché **multiplié** par $${x}$. Il reste une division.` }, { a: String(droite), m: 'C\'est la valeur du membre de droite. Le membre de gauche doit lui être égal.' }, (droite + b) % x ? null : { a: String((droite + b) / x), m: `Tu t'es trompé de sens avec $${b}$ : pour l'enlever, on fait l'opération contraire.` }
              ] : [
                { a: String(droite), m: `C'est la valeur du membre de droite. À gauche, il y a aussi $${a}x$ : combien vaut-il ?` }, { a: String(droite + a * x), m: `Tu as ajouté les deux valeurs. Cherche plutôt le nombre à ajouter à $${a} \\times ${X}$ pour trouver le membre de droite.` }, { a: String(a * x), m: `C'est la valeur de $${a}x$. Que faut-il lui ajouter pour trouver le membre de droite ?` }
              ])
            });
          }
        ],
        3: [
          () => { // une propriété de géométrie donne l'équation
            const c = pick(CACHEES)();
            return exo({
              title: 'Une équation cachée dans une figure', skill: 'Mettre une figure en équation', placeholder: 'Un nombre',
              statement: `${c.intro}${c.figure}${c.demande}`, answer: String(c.juste), hint1: c.indice, hint2: `L'équation est $${c.equation}$. Quand tu connais $x$, relis la question.`,
              solution: `${c.pourquoi} On résout l'équation :\n$$${c.equation}$$\n\nOn trouve ${c.suite}.\n\nIl reste à calculer ${c.fin}.`,
              fautes: erreurs(c.juste, [{ a: String(c.x), m: 'C\'est la valeur de $x$. Relis la question : il reste un calcul à faire.' }, ...c.plusieurs])
            });
          },
          () => { // deux quantités qui deviennent égales
            const e = pick(EVOLUTIONS)(), combien = rnd(1, 5) > 2, juste = combien ? e.v : e.t, [a, p] = e.A, [b, r] = e.B, f = ([d, m]) => `${nb(d)} ${plus(m).replace(/ 1$/, ' ')}x`.replace(/  /, ' '), au = ([d, m]) => `${nb(d)} ${Math.abs(m) === 1 ? plus(m * e.t) : `${plus(m)} \\times ${e.t}`} = ${nb(e.v)}`, meme = p * r > 0, faux = Math.abs(a - b) / (meme ? Math.abs(p) + Math.abs(r) : Math.abs(Math.abs(p) - Math.abs(r)));
            return exo({
              title: 'Deux quantités qui deviennent égales', skill: 'Modéliser une situation par une équation', placeholder: 'Un nombre',
              statement: `${e.texte}\n\n${combien ? e.valeur : e.duree}`, answer: rep(juste),
              hint1: `Appelle $x$ la durée. Écris chaque quantité au bout de $x$ ${e.unite}.`, hint2: `Au bout de $x$ ${e.unite}, ${e.dit[0]} $${f(e.A)}$ ${e.u}. Fais de même pour l'autre, puis écris l'égalité.`,
              solution: `On note $x$ la durée, en ${e.unite}. Au bout de $x$ ${e.unite}, ${e.dit[0]} $${f(e.A)}$ ${e.u}, et ${e.dit[1]} $${f(e.B)}$ ${e.u}.\n\nOn résout l'équation :\n$$${f(e.A)} = ${f(e.B)}$$\n\nOn trouve ${isole(p, a, r, b)}. On vérifie :\n$$${au(e.A)}$$\n$$${au(e.B)}$$\n\n${combien ? `${maj(e.quoi)} est $${nb(e.v)}$ ${e.u}.` : `Les deux quantités sont égales au bout de $${e.t}$ ${e.unite}.`}`,
              fautes: erreurs(rep(juste), [
                combien ? { a: rep(e.t), m: `C'est la durée, en ${e.unite}. Relis la question : on demande ${e.quoi}.` } : { a: rep(e.v), m: `C'est ${e.quoi}. Relis la question : on demande la durée.` },
                Number.isInteger(faux) ? { a: rep(combien ? a + p * faux : faux), m: meme ? 'Les deux quantités varient dans le même sens : leur écart change de la différence des deux variations, pas de leur somme.' : 'L\'une diminue et l\'autre augmente : leur écart change de la somme des deux variations, pas de leur différence.' } : null
              ])
            });
          },
          () => { // une aire, puis une équation x² = a
            const n = pick([1, 2, 4]), [W, H, x] = cherche(() => [rnd(12, 40), rnd(10, 30), rnd(2, 12)], ([w, h, c]) => w > h && w < 2.4 * h && 2 * c <= (n === 4 ? h - 2 : w - 2) && c <= h - 2 && c * Math.min(250 / w, 150 / h) >= 24), S = W * H - n * x * x, k = Math.min(250 / W, 150 / H), w = W * k, h = H * k, c = x * k;
            const objet = pick(['une plaque de métal', 'une feuille de carton', 'un morceau de tissu']), coins = [[0, 0], [w - c, h - c], [w - c, 0], [0, h - c]].slice(0, n), D = { fond: C.fond, f: 1, c: C.bleu, w: 1.8, d: '5 4' };
            return exo({
              title: 'Le côté d\'un carré découpé', skill: 'Se ramener à une équation x² = a', placeholder: 'Un nombre',
              statement: `Dans ${objet} rectangulaire de $${W}$ cm sur $${H}$ cm, on découpe ${n === 1 ? 'un carré' : `$${n}$ carrés`} de côté $x$ cm. L'aire qui reste est $${nb(S)}$ cm².${fig(`Rectangle de ${W} cm sur ${H} cm. ${n === 1 ? 'Dans un coin, un carré de côté x est découpé' : `Dans ${n === 2 ? 'deux' : 'les quatre'} coins, des carrés de côté x sont découpés`}, en pointillés.`, rect(0, 0, w, h, { fond: C.orange, f: 0.18 }) + coins.map(([u, v]) => rect(u, v, c, c, D) + T(u + c / 2, v + c / 2 + 5, 'x', { c: C.bleu, t: 15 })).join('') + T(w / 2, h + 19, `${W} cm`) + T(-9, h / 2 + 5, `${H} cm`, { a: 'end' }))}Calculer $x$.`, answer: String(x),
              hint1: `Écris l'aire qui reste de deux façons : avec $x$, et avec le nombre donné.`, hint2: `L'aire du rectangle est $${nb(W * H)}$ cm². L'équation est $${nb(W * H)} - ${n === 1 ? '' : n}x^2 = ${nb(S)}$.`,
              solution: `L'aire du rectangle est $${W} \\times ${H} = ${nb(W * H)}$ cm². On enlève ${n === 1 ? 'un carré d\'aire' : `$${n}$ carrés d'aire`} $x^2$.\n\nOn écrit l'équation $${nb(W * H)} - ${n === 1 ? '' : n}x^2 = ${nb(S)}$, donc $${n === 1 ? '' : n}x^2 = ${n * x * x}$${n === 1 ? '' : ` et $x^2 = ${x * x}$`}.\n\nLes nombres dont le carré est $${x * x}$ sont $-${x}$ et $${x}$. Une longueur est positive, donc $x = ${x}$.`,
              fautes: erreurs(x, [
                { a: [String(-x), `-${x};${x}`], m: 'Le nombre négatif est bien solution de l\'équation, mais une longueur est toujours positive.' }, { a: String(x * x), m: 'C\'est $x^2$, l\'aire d\'un carré découpé. Quel nombre positif a ce carré ?' },
                n > 1 ? { a: String(n * x * x), m: 'C\'est l\'aire de tous les carrés découpés réunis. Quelle est l\'aire d\'un seul ?' } : null, n === 4 ? { a: String(2 * x), m: 'Tu as sans doute oublié de compter les quatre carrés : divise leur aire totale par $4$ avant de chercher le côté.' } : null, { a: rep(x * x, 2), m: 'Tu as divisé par $2$. Cherche plutôt un nombre qui, multiplié par lui-même, donne l\'aire du carré.' }
              ])
            });
          },
          () => { // juger une copie
            const [eq, lignes, v, test, autre, corrige] = pick(COPIES)(), p = prenom();
            const mot = v === 'incomplete' ? { juste: `Teste $${test}$ dans l'équation de départ. L'égalité est-elle vraie ?`, fausse: `Teste $${autre}$ dans l'équation de départ : l'égalité est vraie, donc ce nombre est solution.` }
              : v === 'fausse' ? { juste: `Teste $${test}$ dans l'équation de départ. Les deux membres sont-ils égaux ?`, incomplete: `Avant de chercher une autre solution, teste $${test}$ dans l'équation de départ.` }
                : { incomplete: autre, fausse: test === null ? 'La copie ne propose aucun nombre. Demande-toi plutôt si un carré peut être négatif.' : `Teste $${test}$ dans l'équation de départ : l'égalité est vraie, donc ce nombre est solution.` };
            return qcm({
              title: 'Que penser de cette résolution ?', skill: 'Contrôler les solutions d\'une équation', statement: `${p.nom} résout l'équation $${eq}$. Voici sa copie :\n\n${lignes.map((l) => `• ${l}`).join('\n')}\n\nQue penser de cette résolution ?`,
              bon: VERDICTS[v], faux: Object.entries(mot).map(([k, m]) => [VERDICTS[k], m]), hint1: 'Teste chaque nombre trouvé dans l\'équation de départ. Ensuite, demande-toi s\'il peut y en avoir d\'autres.',
              hint2: v === 'juste' ? 'Relis chaque ligne : la propriété citée est-elle vraie ? Tous les cas sont-ils étudiés ?' : `Que se passe-t-il si on remplace $x$ par $${test}$ dans l'équation de départ ?`, solution: `${VERDICTS[v]}\n\n${corrige}`
            });
          }
        ],
        4: [
          () => { // x(x ± a) = kx : diviser par x fait perdre une solution
            const s = pick([1, -1]), k = rnd(1, 3), a = rnd(2, 12, s > 0 ? [k] : []), z = k - s * a, kx = k === 1 ? 'x' : `${k}x`, e = poly([1, s * a]), Z = z < 0 ? `(${z})` : z, duo = (y) => (y ? [0, y].sort((u, v) => u - v).join(';') : '0');
            const [dit, court] = [['égal au nombre de départ', 'le nombre de départ'], ['égal au double du nombre de départ', 'le double du nombre de départ'], ['égal au triple du nombre de départ', 'le triple du nombre de départ']][k - 1];
            return exo({
              title: 'Défi : les nombres de départ d\'un programme', skill: 'Se ramener à une équation produit nul', placeholder: 'Des nombres séparés par ;',
              statement: `Voici un programme de calcul.\n\n• Choisir un nombre.\n• ${s > 0 ? 'Lui ajouter' : 'Lui soustraire'} $${a}$.\n• Multiplier le résultat par le nombre de départ.\n\nPour quels nombres de départ le résultat final est-il **${dit}** ? Les donner tous, dans l'ordre croissant.`,
              answer: duo(z), acceptedAnswers: [duo(z).split(';').reverse().join(';')], hint1: 'Appelle $x$ le nombre de départ. Que vaut le résultat final ?', hint2: `L'équation est $x(${e}) = ${kx}$. Que faut-il dans un des membres pour utiliser la propriété du produit nul ?`,
              solution: `On note $x$ le nombre de départ. Le résultat final est $x(${e})$. On résout $x(${e}) = ${kx}$.\n\nOn soustrait $${kx}$ aux deux membres, puis on factorise par $x$ :\n$$x(${e}) - ${kx} = 0$$\n$$x(${e} - ${k}) = 0$$\n$$x(${poly([1, -z])}) = 0$$\n\nUn produit est nul si et seulement si l'un au moins de ses facteurs est nul : soit $x = 0$, soit $${poly([1, -z])} = 0$, donc $x = ${z}$.\n\nOn vérifie avec $${z}$ : le résultat final est $${z} \\times (${z} ${plus(s * a)}) = ${z * k}$, et ${court} est aussi $${z * k}$. Avec $0$, les deux valent $0$.`,
              fautes: erreurs(duo(z), [
                { a: String(z), m: 'Ce nombre convient, mais il en manque un. As-tu divisé les deux membres par $x$ ? On n\'en a le droit que si $x$ n\'est pas nul.' }, { a: '0', m: 'Ce nombre convient, mais il en manque un. Regarde l\'autre facteur du produit.' },
                { a: duo(-s * a), m: `Pour ces deux nombres, le résultat final est $0$. L'énoncé demande qu'il soit ${dit}.` }, -s * a - k ? { a: duo(-s * a - k), m: `Erreur de signe : pour avoir $0$ à droite, on soustrait $${kx}$ aux deux membres, on ne l'ajoute pas.` } : null,
                { a: duo(-z), m: 'Erreur de signe à la fin : un des deux nombres ne convient pas. Fais fonctionner le programme avec chacun.' }
              ])
            });
          },
          () => { // (x + a)² = k²x² ou (x + a)² = x² + S
            const k = pick([0, 0, 3, 4, 5]), x = k ? rnd(2, 9) : rnd(3, 15), a = k ? (k - 1) * x : rnd(2, 6), S = 2 * a * x + a * a, p = 150 * x / (x + a), eq = k ? `(x + ${a})^2 = ${k * k}x^2` : `(x + ${a})^2 = x^2 + ${S}`;
            return exo({
              title: 'Défi : un carré agrandi', skill: 'Traduire une comparaison d\'aires', placeholder: 'Un nombre',
              statement: `On augmente de $${a}$ cm le côté d'un carré. Son aire ${k ? `est alors multipliée par $${k * k}$` : `augmente alors de $${S}$ cm²`}.${fig(`Un carré bleu de côté x dans le coin d'un grand carré. Le côté du grand carré mesure ${a} cm de plus.`, rect(0, 0, 150, 150, { fond: C.orange, f: 0.16, c: C.orange, w: 1.8 }) + rect(0, 150 - p, p, p, { fond: C.fond, f: 1 }) + rect(0, 150 - p, p, p, { fond: C.bleu, f: 0.2, c: C.bleu, w: 2 }) + T(p / 2, 170, 'x', { c: C.bleu, t: 16 }) + T(p + (150 - p) / 2 + 4, 170, `${a} cm`, { c: C.orange }))}Calculer le côté du carré de départ, en cm.`, answer: String(x),
              hint1: 'Appelle $x$ le côté du carré de départ. Quelle est l\'aire du grand carré ?', hint2: k ? `L'équation est $${eq}$. Or $${k * k}x^2 = (${k}x)^2$ : mets tout dans un membre, puis factorise.` : `L'équation est $${eq}$. Développe le premier membre.`,
              solution: `On note $x$ le côté du carré de départ, en cm. Celui du grand carré est $x + ${a}$. On résout $${eq}$.\n\n${k ? `Le second membre est le carré de $${k}x$. On écrit une différence de deux carrés, puis on factorise :\n$$(x + ${a})^2 - (${k}x)^2 = 0$$\n$$(x + ${a} - ${k}x)(x + ${a} + ${k}x) = 0$$\n$$(${a} - ${k - 1}x)(${a} + ${k + 1}x) = 0$$\n\nLe premier facteur est nul pour $x = ${x}$. Le second l'est pour un nombre négatif, impossible pour une longueur.` : `On développe, puis on soustrait $x^2$ aux deux membres :\n$$x^2 + ${2 * a}x + ${a * a} = x^2 + ${S}$$\n$$${2 * a}x + ${a * a} = ${S}$$\n\nDonc $${2 * a}x = ${S - a * a}$ et $x = ${x}$.`}\n\nLe côté mesure $${x}$ cm. On vérifie : l'aire passe de $${x}^2 = ${x * x}$ cm² à $${x + a}^2 = ${nb((x + a) ** 2)}$ cm², et $${k ? `${k * k} \\times ${x * x}` : `${x * x} + ${S}`} = ${nb((x + a) ** 2)}$.${k ? `\n\n**Plus court :** dans un agrandissement, si l'aire est multipliée par $${k * k}$, le côté est multiplié par $${k}$. Donc $x + ${a} = ${k}x$.` : ''}`,
              fautes: erreurs(x, [
                { a: String(x + a), m: 'C\'est le côté du **grand** carré. On demande celui du carré de départ.' }, k ? { a: rep(x, k + 1), m: `Quand l'aire est multipliée par $${k * k}$, le côté ne l'est pas : un carré de côté $${k * k}x$ a une aire bien plus grande que $${k * k}x^2$.` } : { a: rep(S, 2 * a), m: 'Tu as compté les deux rectangles autour du carré bleu. Il y a aussi un petit carré orange, dans le coin.' },
                k ? { a: String(x * x), m: 'C\'est l\'aire du carré de départ. On demande son côté.' } : { a: String(2 * x), m: `Dans la partie orange, il y a **deux** rectangles de côtés $x$ et $${a}$. Tu n'en as compté qu'un.` }
              ])
            });
          },
          () => { // Pythagore deux fois : les x² disparaissent
            const [a, b, D, x] = cherche(() => { const u = rnd(2, 12), v = rnd(2, 12), d = rnd(6, 20); return [u, v, d, (d * d + v * v - u * u) / (2 * d)]; }, ([u, v, d, y]) => u !== v && ![u, v, u + v].includes(d) && y !== u && y !== v && 2 * y % 1 === 0 && y >= 2 && d - y >= 2), u = Math.min(230 / D, 110 / Math.max(a, b)), A = [0, 0], B = [D * u, 0], E = [0, -a * u], F = [D * u, -b * u], M = [x * u, 0], g = { c: C.gris, w: 1.5 }, X = nb(x), Y = nb(D - x);
            return exo({
              title: 'Défi : deux câbles de même longueur', skill: 'Utiliser le théorème de Pythagore dans une équation', placeholder: 'Un nombre',
              statement: `Deux poteaux verticaux sont plantés à $${D}$ m l'un de l'autre, sur un sol horizontal. Un piquet $M$ est placé au sol, entre les deux. Les câbles $[MC]$ et $[MD]$ ont la même longueur.${fig(`Poteau vertical AC de ${a} m et poteau vertical BD de ${b} m. A et B sont au sol, avec AB = ${D} m. M est entre A et B. Codage : MC = MD.`, L(-14, 0, D * u + 14, 0, g) + L(...A, ...E, { w: 4 }) + L(...B, ...F, { w: 4 }) + L(...M, ...E, { c: C.bleu }) + L(...M, ...F, { c: C.bleu }) + code(M, E, 2) + code(M, F, 2) + droit(A, [40, 0], E) + droit(B, [0, 0], F) + point(M) + T(-10, -a * u / 2 + 5, `${a} m`, { a: 'end' }) + T(D * u + 10, -b * u / 2 + 5, `${b} m`, { a: 'start' }) + [['A', A[0], 19], ['M', M[0], 19], ['B', B[0], 19], ['C', 0, -a * u - 8], ['D', D * u, -b * u - 8]].map(([t, h, v]) => T(h, v, t, { g: 700 })).join('') + fleche([D * u / 2 - 22, 36], [2, 36], g) + fleche([D * u / 2 + 22, 36], [D * u - 2, 36], g) + T(D * u / 2, 41, `${D} m`))}Calculer la distance $AM$, en m.`,
              answer: X, hint1: 'Appelle $x$ la distance $AM$. Quelle est alors la distance $MB$ ?', hint2: `Dans le triangle $AMC$, rectangle en $A$ : $MC^2 = x^2 + ${a * a}$. Écris de même $MD^2$, avec $${D} - x$.`,
              solution: `On note $x$ la distance $AM$, en m. Alors $MB = ${D} - x$.\n\nLes triangles $AMC$ et $BMD$ sont rectangles en $A$ et en $B$. D'après le théorème de Pythagore :\n$$MC^2 = x^2 + ${a * a}$$\n$$MD^2 = (${D} - x)^2 + ${b * b}$$\n\nComme $MC = MD$, ces deux carrés sont égaux. On écrit l'équation, puis on développe :\n$$x^2 + ${a * a} = (${D} - x)^2 + ${b * b}$$\n$$x^2 + ${a * a} = ${D * D} - ${2 * D}x + x^2 + ${b * b}$$\n\nOn soustrait $x^2$ aux deux membres, puis on ajoute $${2 * D}x$. On obtient $${2 * D}x + ${a * a} = ${D * D + b * b}$, donc $${2 * D}x = ${D * D + b * b - a * a}$ et $x = ${X}$.\n\nLe piquet est à $${X}$ m du point $A$. On vérifie : $${X}^2 + ${a * a} = ${nb(x * x + a * a)}$ et $${Y}^2 + ${b * b} = ${nb(x * x + a * a)}$.`,
              fautes: erreurs(X, [
                { a: rep(D, 2), m: 'Tu as placé le piquet au milieu. Comme les poteaux n\'ont pas la même hauteur, les câbles n\'auraient pas la même longueur.' }, { a: Y, m: 'C\'est la distance $MB$, jusqu\'à l\'autre poteau. On demande $AM$.' },
                D + b - a > 0 ? { a: rep(D + b - a, 2), m: 'La longueur d\'un câble n\'est pas la somme des deux autres côtés du triangle. Utilise le théorème de Pythagore.' } : null
              ])
            });
          },
          () => { // n² + r = (n + 1)² − m
            const p = prenom(), n = rnd(4, 14), r = rnd(2, 2 * n - 1), m = 2 * n + 1 - r, N = n * n + r;
            return exo({
              title: 'Défi : des jetons rangés en carré', skill: 'Choisir l\'inconnue d\'un problème', placeholder: 'Un nombre',
              statement: `${p.nom} range ses jetons en carré : il y a autant de lignes que de colonnes. Il reste alors $${r}$ jetons.\n\n${maj(p.il)} recommence avec une ligne et une colonne de plus. Cette fois, il manque $${m}$ jetons pour finir le carré.\n\nCombien de jetons ${p.nom} a-t-${p.il} ?`, answer: String(N),
              hint1: 'Le nombre de jetons n\'est pas la meilleure inconnue. Appelle plutôt $x$ le nombre de lignes du premier carré.', hint2: `Le nombre de jetons est $x^2 + ${r}$. C'est aussi $(x + 1)^2 - ${m}$.`,
              solution: `On note $x$ le nombre de lignes du premier carré. Le nombre de jetons s'écrit de deux façons : $x^2 + ${r}$ avec le premier carré, et $(x + 1)^2 - ${m}$ avec le second.\n\nOn écrit l'équation, puis on développe :\n$$x^2 + ${r} = (x + 1)^2 - ${m}$$\n$$x^2 + ${r} = x^2 + 2x + 1 - ${m}$$\n\nOn soustrait $x^2$ aux deux membres. Il reste $${r} = 2x + 1 - ${m}$, donc $2x = ${2 * n}$ et $x = ${n}$.\n\n${p.nom} a $${n}^2 + ${r} = ${N}$ jetons. On vérifie : $${n + 1}^2 - ${m} = ${N}$.`,
              fautes: erreurs(N, [
                { a: String(n), m: 'C\'est le nombre de lignes du premier carré. Relis la question : on demande le nombre de jetons.' }, { a: String(n * n), m: 'Ce sont les jetons du premier carré. Il en restait quelques-uns à côté.' }, { a: String((n + 1) ** 2), m: 'C\'est le nombre de jetons du second carré, s\'il était complet. Or il en manque.' },
                { a: String(r + m), m: 'C\'est le nombre de jetons à ajouter pour passer du premier carré au second. Sers-t\'en pour trouver le nombre de lignes.' }
              ])
            });
          },
          () => { // h(x − 2h)² = V
            const [h, c] = cherche(() => [rnd(2, 6), rnd(5, 20)], ([u, v]) => u / (v + 2 * u) > 0.11), x = c + 2 * h, V = h * c * c, u = 160 / x, k = h * u, f = 160 - k, d = { c: C.gris, w: 1.5, d: '5 4' }, q = { fond: C.fond, f: 1, c: C.gris, w: 1.5 };
            return exo({
              title: 'Défi : une boîte sans couvercle', skill: 'Se ramener à une équation x² = a', placeholder: 'Un nombre',
              statement: `Dans une feuille de carton carrée, on découpe à chaque coin un carré de $${h}$ cm de côté. On plie le long des pointillés : on obtient une boîte sans couvercle, de volume $${nb(V)}$ cm³.${fig(`Feuille carrée, de côté inconnu. À chaque coin, un carré de ${h} cm de côté est découpé. Des pointillés entourent le fond de la boîte.`, rect(0, 0, 160, 160, { c: C.gris, w: 1.2 }) + polygone([[k, 0], [f, 0], [f, k], [160, k], [160, f], [f, f], [f, 160], [k, 160], [k, f], [0, f], [0, k], [k, k]], { fond: C.orange, f: 0.2, c: C.orange, w: 2 }) + rect(k, k, f - k, f - k, { c: C.orange, w: 1.6, d: '5 4' }) + T(k / 2, -8, `${h} cm`) + fleche([68, 178], [2, 178], { c: C.gris, w: 1.5 }) + fleche([92, 178], [158, 178], { c: C.gris, w: 1.5 }) + T(80, 183, '?'))}Calculer le côté de la feuille, en cm.`, answer: String(x),
              hint1: 'Appelle $x$ le côté de la feuille. Quelles sont les trois dimensions de la boîte ?', hint2: `La hauteur de la boîte est $${h}$ cm. Son fond est un carré de côté $x - ${2 * h}$.`,
              solution: `On note $x$ le côté de la feuille, en cm. La boîte a pour hauteur $${h}$ cm. Son fond est un carré de côté $x - ${2 * h}$, car on enlève $${h}$ cm à chaque bout.\n\nOn résout $${h}(x - ${2 * h})^2 = ${nb(V)}$. On divise par $${h}$, ce qui donne $(x - ${2 * h})^2 = ${c * c}$.\n\nLes nombres dont le carré est $${c * c}$ sont $-${c}$ et $${c}$. Le côté du fond est positif, donc $x - ${2 * h} = ${c}$ et $x = ${x}$.\n\nLa feuille mesure $${x}$ cm de côté. On vérifie : $${c} \\times ${c} \\times ${h} = ${nb(V)}$.`,
              fautes: erreurs(x, [
                { a: String(c), m: 'C\'est le côté du **fond** de la boîte. On demande celui de la feuille.' }, { a: String(c + h), m: `Regarde un côté de la feuille : un carré est découpé à **chaque** bout. Combien de fois faut-il compter $${h}$ cm ?` },
                { a: String(c * c), m: 'C\'est l\'aire du fond de la boîte. On demande une longueur, le côté de la feuille.' }, c > 2 * h ? { a: String(c - 2 * h), m: 'Le fond est plus petit que la feuille. Tu as enlevé les découpes au lieu de les ajouter.' } : null
              ])
            });
          }
        ]
      };
    }
  });
})();

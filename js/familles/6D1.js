/**
 * 6D1 (6e, Organisation et gestion de données) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/6D1.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, txt, liste, pl, rep, exo, qcm, multi, tableau } = G.atelier;
  const { C, fig, rect, polygone, L, T } = G.atelierFigures;
  const som = (l) => l.reduce((s, x) => s + x, 0), distincts = (l) => new Set(l).size === l.length;
  const COUL = [C.bleu, C.orange, C.vert, C.violet, C.rouge];
  const que = (s) => (/^[aeiouyéèêàâîôh]/i.test(s) ? `qu'${s}` : `que ${s}`);
  const de = (s) => (/^[aeiouyéèêàâîôh]/i.test(s) ? `d'${s}` : `de ${s}`);

  /** Vrai si aucun nombre n'est dans deux groupes : bonne réponse et erreurs prévues restent différentes */
  const nets = (...l) => { const vu = new Map(); return l.every((g, i) => [].concat(g).every((x) => { const k = Math.round(x * 100); if (vu.has(k) && vu.get(k) !== i) return false; vu.set(k, i); return true; })); };

  // ------------------------------------------------ enquêtes et relevés : [phrase, unité au pluriel, au singulier, catégories]
  const SUJETS = [
    ['le moyen de transport d\'élèves de plusieurs collèges', 'élèves', 'élève', ['Bus', 'Vélo', 'À pied', 'Voiture', 'Train']],
    ['le sport choisi par des élèves pour le mercredi', 'élèves', 'élève', ['Judo', 'Basket', 'Danse', 'Natation', 'Tennis']],
    ['les oiseaux comptés dans les parcs d\'une région', 'oiseaux', 'oiseau', ['Mésange', 'Merle', 'Moineau', 'Pinson', 'Pie']],
    ['les livres empruntés dans une bibliothèque', 'livres', 'livre', ['Roman', 'BD', 'Manga', 'Conte', 'Poésie']],
    ['les desserts choisis à la cantine', 'desserts', 'dessert', ['Fruit', 'Yaourt', 'Tarte', 'Glace', 'Crème']]
  ];
  const sujet = (n) => { const [quoi, un, u, c] = pick(SUJETS); return { quoi, un, u, c: tire(c, n) }; };

  // ------------------------------------------------ figures
  /** Bâtons groupés par cinq */
  const batons = (noms, eff) => fig(`Comptage en bâtons. ${noms.map((n, i) => { const p = Math.floor(eff[i] / 5), s = eff[i] % 5; return `${n} : ${[p && `${p} ${pl(p, 'paquet')} de cinq`, s && `${s} ${pl(s, 'bâton')}`].filter(Boolean).join(' et ')}`; }).join(' ; ')}.`,
    noms.map((n, i) => T(66, 34 * i + 17, n, { t: 14, a: 'end' }) + Array.from({ length: eff[i] }, (_, k) => {
      const x = 88 + 44 * Math.floor(k / 5), y = 34 * i;
      return k % 5 < 4 ? L(x + 7 * (k % 5), y, x + 7 * (k % 5), y + 22, { w: 2.4 }) : L(x - 5, y + 18, x + 26, y + 4, { w: 2.4, c: C.rouge });
    }).join('')).join('') + L(76, -6, 76, 34 * noms.length - 6, { c: C.gris, w: 1.2 }));
  /** Barres sur un quadrillage : hauteurs h en graduations, n graduations, etiq(k) texte écrit au rang k (ou '') */
  const barres = (noms, h, n, etiq, axe, dit) => {
    const u = Math.max(13, Math.min(26, 170 / n)), w = Math.min(66, 270 / noms.length), l = w * noms.length; let s = '';
    for (let k = 0; k <= n; k++) { const t = etiq(k); s += L(0, -u * k, l, -u * k, { c: C.gris, w: k ? (t === '' ? 0.6 : 1) : 2 }) + (t === '' ? '' : T(-7, -u * k + 5, t, { t: 13, a: 'end' })); }
    s += h.map((v, i) => rect(w * i + w * 0.2, -u * v, w * 0.6, u * v, { fond: C.bleu, f: 0.45, c: C.bleu, w: 1.5 }) + T(w * (i + 0.5), 19, noms[i], { t: 13 })).join('');
    return fig(dit, s + T(-26, -u * n - 15, axe, { t: 13, a: 'start', g: 700 }));
  };
  const Maj = (s) => s[0].toUpperCase() + s.slice(1);
  const pt = (deg, R) => [R * Math.sin(deg * Math.PI / 180), -R * Math.cos(deg * Math.PI / 180)];
  /** Disque : parts [nom, valeur], total ; o.traits : partage visible en parts égales */
  const disque = (P, total, o) => {
    let a = 0, s = ''; const noms = [];
    P.forEach(([n, v], i) => {
      const d = 360 * v / total, N = Math.max(3, Math.ceil(d / 5));
      s += polygone([[0, 0], ...Array.from({ length: N + 1 }, (_, k) => pt(a + d * k / N, 78))], { fond: COUL[i], f: 0.28, c: COUL[i], w: 1.8 });
      const [x, y] = pt(a + d / 2, 90), cote = Math.abs(x) < 16 ? 'middle' : x > 0 ? 'start' : 'end';
      noms.push(T(x, y + (cote === 'middle' ? (y > 0 ? 12 : -2) : 5), n, { t: 14, a: cote, g: 700 }));
      if (o.dedans) { const [e, f] = pt(a + d / 2, 52); noms.push(T(e, f + 5, o.dedans[i], { t: 14 })); }
      a += d;
    });
    if (o.traits) for (let k = 0; k < o.traits; k++) { const [x, y] = pt(360 * k / o.traits, 78); s += L(0, 0, x, y, { c: C.encre, w: 1 }); }
    return fig(o.dit, s + noms.join(''));
  };

  // ------------------------------------------------ relire un ancien exercice
  /** Lignes d'un tableau de l'énoncé, sans les dollars ni la ligne de séparation */
  const lignes = (q) => q.statement.split('\n').filter((l) => /^\|/.test(l.trim()) && !/^\|\s*:?-/.test(l.trim())).map((l) => l.trim().split('|').slice(1, -1).map((c) => c.trim().replace(/\$/g, '').replace('{,}', '.').replace(/^(\d+),(\d+)$/, '$1.$2')));
  const att = (t, k) => (t.match(new RegExp(` ${k}="([^"]*)"`)) || ['', ''])[1];
  /** Noms, valeurs et graduation d'un diagramme en barres ou d'une courbe, d'après le tracé */
  const lire = (q) => {
    const X = [...q.statement.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)].map((m) => [att(m[1], 'text-anchor'), +att(m[1], 'y'), m[2]]);
    const [a, b] = X.filter((t) => t[0] === 'end' && /^\d+$/.test(t[2])), pas = b[2] - a[2];
    const val = (y) => Math.round((+a[2] + (y + 4 - a[1]) * pas / (b[1] - a[1])) * 2 / pas) * pas / 2;
    const R = [...q.statement.matchAll(/<rect([^>]*)\/>/g)].map((m) => val(+att(m[1], 'y'))), P = [...q.statement.matchAll(/<circle([^>]*)\/>/g)].map((m) => val(+att(m[1], 'cy')));
    return { v: R.length ? R : P, noms: X.filter((t) => t[0] === 'middle').map((t) => t[2]), pas };
  };
  /** Noms cités entre guillemets dans la question */
  const cites = (q) => [...q.statement.replace(/<svg[\s\S]*?<\/svg>/g, '').split('**').slice(1).join(' ').matchAll(/« ([^»]+) »/g)].map((m) => m[1]);
  const S = (l) => l.map((x) => rep(Math.round(x * 100) / 100));
  const AUTRE = 'Cette valeur est dans une autre colonne. Relis le nom demandé, puis descends dans sa colonne.';

  Object.assign(G, {
    fautes_6D1(q, o) {
      const t = q.title.replace(/^Défi : /, ''), s = q.statement, juste = Number(String(q.answer).replace(',', '.'));
      switch (t) {
        // ---------------------------------------------------------------- tableaux
        case 'Lire une donnée dans un tableau':
          return [{ a: S(lignes(q)[1].slice(1).map(Number).filter((x) => x !== juste)), m: AUTRE }];
        case 'Calculer l\'effectif total': case 'Effectif total d\'une enquête': {
          const v = lignes(q)[1].slice(1).map(Number), T = som(v);
          return [{ a: S(v), m: 'C\'est l\'effectif d\'une seule catégorie. L\'effectif total les réunit toutes.' }, { a: String(v.length), m: 'C\'est le nombre de catégories. L\'effectif total compte toutes les réponses.' }, { a: S(v.map((x) => T - x)), m: 'As-tu oublié une catégorie dans ton addition ?' }];
        }
        case 'Catégorie la plus fréquente':
          return [{ a: /./, m: 'Compare tous les nombres de la ligne « Effectif » : une autre catégorie en a un plus grand.' }];
        case 'Comparer deux effectifs': {
          const [c, e] = lignes(q), [a, b] = cites(q).map((n) => Number(e[c.indexOf(n)]));
          return [{ a: S([a, b]), m: 'C\'est l\'un des deux effectifs. « Combien de plus » demande l\'écart entre les deux.' }, { a: String(a + b), m: 'Tu as additionné. « Combien de plus » demande un écart, donc une soustraction.' }];
        }
        case 'Compléter un tableau d\'effectifs': {
          const v = lignes(q)[1].slice(1), T = Number(v.pop()), k = v.filter((x) => x !== '?').map(Number);
          return [{ a: String(som(k)), m: 'C\'est la somme des effectifs connus. Compare-la au total.' }, { a: String(T), m: 'C\'est l\'effectif total. On cherche une seule case.' }, { a: String(som(k) + T), m: 'Tu as aussi additionné le total. Le total contient déjà toutes les cases.' }, { a: S(k.map((x) => juste + x)), m: 'As-tu oublié de retirer un des effectifs connus ?' }];
        }
        case 'Lire un relevé sur l\'environnement': {
          const v = lignes(q)[1].slice(1).map(Number), M = Math.max(...v), m = Math.min(...v);
          return [{ a: S([M, m]), m: 'C\'est l\'une des valeurs du tableau. L\'écart se calcule entre la plus grande et la plus petite.' }, { a: String(Math.abs(v[3] - v[0])), m: 'C\'est l\'écart entre la première et la dernière colonne. Cherche la plus grande et la plus petite valeur, où qu\'elles soient.' }, { a: String(M + m), m: 'Tu as additionné. Un écart se calcule avec une soustraction.' }];
        }
        case 'Compléter un relevé sur l\'environnement': {
          const k = lignes(q)[1].slice(1).filter((x) => x !== '?').map(Number), T = juste + som(k);
          return [{ a: String(som(k)), m: 'C\'est la somme des trois valeurs connues. Il reste à la comparer à la somme des quatre.' }, { a: String(T), m: 'C\'est la somme des quatre valeurs. On en cherche une seule.' }, { a: S(k.map((x) => juste + x)), m: 'As-tu oublié de retirer une des trois valeurs connues ?' }];
        }
        case 'Tableau à double entrée': {
          const T = lignes(q), j = T.flatMap((l) => (l.includes('?') ? [l.indexOf('?')] : []))[0];
          if (!j) return [{ a: S(T.slice(1).map((l) => +l[2])), m: 'C\'est l\'effectif d\'une seule classe. On demande les deux classes réunies.' }, { a: String(som(T.slice(1).map((l) => +l[1]))), m: 'Tu as additionné l\'autre colonne. Relis le mot écrit en haut.' }, { a: String(som(T.slice(1).flatMap((l) => l.slice(1).map(Number)))), m: 'Tu as additionné tout le tableau. Une seule colonne répond à la question.' }];
          const l = T.find((x) => x.includes('?')), n = l.length - 1, k = l.slice(1, n).filter((x) => x !== '?').map(Number);
          if (j === n) return [{ a: S(k), m: 'C\'est une seule case de la ligne. Le total les réunit toutes.' }, { a: String(som(T[3].slice(1, n).map(Number))), m: 'C\'est le total de tout le tableau. On demande celui d\'une seule ligne.' }];
          return [{ a: String(+l[n]), m: 'C\'est le total de la ligne. Il faut en retirer les cases connues.' }, { a: String(+T[3][j]), m: 'C\'est le total de la colonne. Il faut en retirer l\'autre case.' }, { a: String(+T[3][j] + Number(T.slice(1, 3).find((x) => x !== l)[j])), m: 'Tu as additionné la case et le total de la colonne. Le total contient déjà la case.' }, { a: String(som(k)), m: 'C\'est la somme des cases connues de la ligne. Compare-la au total de la ligne.' }];
        }
        case 'Tableau à double entrée : deux cases effacées': {
          const T = lignes(q), l = T.find((x) => x.includes('?')), j = l.indexOf('?'), n = l.length - 1, x = +l[n] - som(l.slice(1, n).filter((c) => c !== '?').map(Number));
          return [{ a: String(x), m: 'Tu as trouvé la case « ? ». On demande l\'autre case, « … ».' }, { a: String(+T.slice(1, 3).find((c) => c !== l)[j]), m: 'C\'est l\'autre nombre de la colonne. Il manque encore la case « ? » pour faire le total.' }, { a: S([+T[3][n], +l[n]]), m: 'C\'est un autre total du tableau. On cherche celui de la colonne où se trouve « … ».' }];
        }
        case 'Trouver l\'erreur : tableau à double entrée':
          return [{ a: ['1', '2', '3'], m: 'Pour cette ligne, dis ce que compte chaque nombre. Puis relis toutes les lignes depuis le début.' }];
        case 'Corriger l\'erreur : tableau à double entrée': {
          const [N, f, E, ef] = o.nombres(s), g = N - f, eg = E - ef;
          return [{ a: [...s.matchAll(/= (\d+)\$ garçons non/g)].map((m) => m[1]), m: 'C\'est le résultat du travail faux. Refais le calcul en disant ce que compte chaque nombre.' }, { a: String(f - ef), m: 'C\'est le nombre de filles non externes. La question porte sur les garçons.' }, { a: String(N - E), m: 'C\'est le nombre d\'élèves non externes, filles et garçons réunis.' }, { a: String(eg), m: 'C\'est le nombre de garçons externes. On demande ceux qui ne le sont pas.' }, { a: String(g), m: 'C\'est le nombre de garçons, externes ou non.' }];
        }
        // ---------------------------------------------------------------- filtres
        case 'Filtrer des données selon un critère': case 'Filtrer selon un critère': {
          const T = lignes(q);
          if (/secondes/.test(s)) { const v = T[1].slice(1).map(Number), b = v.filter((x) => x > 8.5).length; return [{ a: String(b), m: 'Ce sont les élèves qui ont mis plus de $8{,}5$ s. « Moins de » demande les temps plus petits.' }, { a: String(v.length), m: 'C\'est le nombre total d\'élèves. Teste le critère pour chacun.' }]; }
          const L0 = T.slice(1), k = Number((s.split('**')[1].match(/\$(\d+)\$/) || [])[1]), eg = L0.filter((l) => +l[2] === k).length;
          return [...(eg && /cm/.test(s.split('**')[1]) ? [{ a: String(/au plus/.test(s) ? juste - eg : juste + eg), m: `Regarde les élèves qui mesurent exactement $${k}$ cm. « Au plus » les garde, « strictement plus » ne les garde pas.` }] : []),
            { a: String(L0.length - juste), m: 'Tu as compté les élèves qui ne respectent pas le critère.' }, { a: String(L0.length), m: 'C\'est le nombre total d\'élèves du tableau. Teste le critère ligne par ligne.' }];
        }
        case 'Filtrer avec deux critères': {
          const L0 = lignes(q).slice(1), f = s.split('**').slice(1).join(' '), [h, a] = o.nombres(f), non = /n'ont pas/.test(f), A = (l) => (+l[1] === a) !== non;
          return [{ a: String(L0.filter((l) => +l[2] >= h).length), m: 'Tu as utilisé seulement le critère sur la taille. Il y a aussi un critère sur l\'âge.' }, { a: String(L0.filter(A).length), m: 'Tu as utilisé seulement le critère sur l\'âge. Il y a aussi un critère sur la taille.' }, ...(L0.some((l) => +l[2] === h && A(l)) ? [{ a: String(juste - L0.filter((l) => +l[2] === h && A(l)).length), m: `« Au moins $${h}$ cm » garde aussi la taille $${h}$ cm.` }] : [])];
        }
        case 'Exploiter une série de mesures': {
          const v = lignes(q)[1].slice(1).map(Number), f = s.split('**')[1], k = Number((f.match(/\$(\d+)\$/) || [])[1]), T = som(v), plus = v.filter((x) => x > k);
          if (/combien de jours a-t-il plu/.test(f)) return [{ a: String(v.length - juste), m: 'Tu as compté les jours sans pluie. $0$ mm veut dire qu\'il n\'a pas plu.' }, { a: String(v.length), m: 'C\'est le nombre de jours du relevé. Il n\'a pas plu tous les jours.' }, { a: String(T), m: 'C\'est la hauteur d\'eau totale. On demande un nombre de jours.' }];
          if (/en tout/.test(f)) return [{ a: S(v.filter((x) => x)), m: 'C\'est la mesure d\'un seul jour. « En tout » demande de réunir tous les jours.' }, { a: String(v.length), m: 'C\'est le nombre de jours du relevé. Additionne les mesures.' }, { a: S(v.filter((x) => x).map((x) => T - x)), m: 'As-tu oublié un jour dans ton addition ?' }];
          if (/au total pendant/.test(f)) return [{ a: String(T), m: 'Tu as additionné tous les jours. Garde seulement ceux qui respectent le critère.' }, { a: String(plus.length), m: 'C\'est le nombre de jours retenus. On demande la hauteur d\'eau tombée ces jours-là.' }, { a: String(som(v.filter((x) => x >= k))), m: `« Strictement plus de $${k}$ » ne garde pas la mesure $${k}$.` }];
          return [{ a: String(v.filter((x) => x >= k).length), m: `« Strictement plus » : une mesure égale à $${k}$ n'est pas gardée.` }, { a: String(v.length - juste), m: 'Tu as compté les jours qui ne respectent pas le critère.' }, { a: String(som(plus)), m: 'Tu as additionné les mesures. On demande un nombre de jours.' }];
        }
        // ---------------------------------------------------------------- diagrammes en barres
        case 'Lire un diagramme en barres : comparer les catégories': {
          const { v, noms } = lire(q), petit = /plus petit/.test(s), x = petit ? Math.max(...v) : Math.min(...v);
          return [{ a: noms[v.indexOf(x)], m: `C'est la barre la plus ${petit ? 'haute' : 'basse'}. Relis la question : cherche-t-on le plus grand ou le plus petit effectif ?` }, { a: /./, m: 'Suis avec le doigt le haut de chaque barre : une autre barre convient mieux.' }];
        }
        case 'Lire un diagramme en barres': {
          const { v, pas } = lire(q);
          if (/mercredi/.test(s) && /de plus/.test(s)) return [{ a: S([v[1], v[2]]), m: 'C\'est le nombre de livres d\'un seul jour. « Combien de plus » demande un écart.' }, { a: String((v[1] - v[2]) / pas), m: `Tu as compté les graduations. Ici, l'axe va de $${pas}$ en $${pas}$.` }, { a: String(v[1] + v[2]), m: 'Tu as additionné. « Combien de plus » demande une soustraction.' }];
          return [...(pas === juste ? [] : [{ a: String(juste / pas), m: `As-tu compté les graduations, comme si chacune valait $1$ ? L'axe va de $${pas}$ en $${pas}$.` }]), { a: S(v.filter((x) => x !== juste)), m: 'C\'est l\'effectif d\'une autre barre. Relis le nom demandé.' }, { a: S([juste - 1, juste + 1]), m: 'Lis le nombre écrit sur l\'axe, juste à la hauteur de la barre.' }];
        }
        case 'Exploiter un diagramme en barres': {
          const { v, noms, pas } = lire(q), c = cites(q), T = som(v), h = `As-tu compté chaque graduation pour $1$ ? L'axe va de $${pas}$ en $${pas}$.`;
          if (/total représenté/.test(s)) return [{ a: S(v), m: 'C\'est l\'effectif d\'une seule barre. L\'effectif total les réunit toutes.' }, { a: String(v.length), m: 'C\'est le nombre de barres. Lis la hauteur de chacune, puis additionne.' }, { a: String(T / pas), m: h }, { a: S(v.map((x) => T - x)), m: 'As-tu oublié une barre dans ton addition ?' }];
          const [a, b] = c.map((n) => v[noms.indexOf(n)]);
          return [{ a: S([a, b]), m: 'C\'est l\'effectif d\'une seule des deux catégories. « Réunies » demande de les ajouter.' }, { a: String(juste / pas), m: h }, { a: String(T), m: 'Tu as additionné toutes les barres. La question ne porte que sur deux d\'entre elles.' }, ...(a === b ? [] : [{ a: String(Math.abs(a - b)), m: 'Tu as calculé l\'écart entre les deux barres. « Réunies » demande une addition.' }])];
        }
        case 'Vérifier un diagramme en barres':
          return [{ a: /./, m: 'Cette barre a la bonne hauteur : elle s\'arrête au nombre écrit dans le tableau. Compare les autres une par une.' }];
        case 'Construire un diagramme en barres : hauteur d\'une barre': {
          const [c, e] = lignes(q), x = Number(e[c.indexOf(cites(q).pop())]), k = Number(s.match(/représente \$(\d+)\$/)[1]);
          return [{ a: String(x), m: `C'est l'effectif. Un centimètre ne représente pas $1$, mais $${k}$.` }, { a: String(x * k), m: `Tu as multiplié par $${k}$. Cherche plutôt combien de fois $${k}$ est contenu dans l'effectif.` }, { a: S(e.slice(1).map((y) => y / k).filter((y) => y !== juste)), m: 'C\'est la hauteur d\'une autre barre. Relis le nom demandé.' }];
        }
        case 'Exploiter un relevé sur l\'environnement': {
          const [, k] = s.match(/représente \$(\d+)\$/).map(Number), [, a, b] = s.match(/mesure \$(\d+)\$ carreaux et celui de décembre \$(\d+)\$/).map(Number);
          return [{ a: String(a - b), m: 'C\'est l\'écart en carreaux. Un carreau ne vaut pas $1$ m³ : relis sa valeur.' }, { a: S([a * k, b * k]), m: 'C\'est l\'eau utilisée pendant un seul mois. On demande l\'écart entre les deux mois.' }, { a: String((a + b) * k), m: 'Tu as réuni les deux mois. « En moins » demande un écart.' }];
        }
        case 'Proportion lue sur un diagramme en barres': {
          const { v, noms } = lire(q), x = v[noms.indexOf(cites(q)[0])], T = som(v);
          return [{ a: o.fraction(x, T - x), m: 'Tu as comparé la catégorie au reste. Le dénominateur est l\'effectif total, catégorie comprise.' }, { a: o.fraction(T, x), m: 'La fraction est à l\'envers : l\'effectif total va au dénominateur.' }, { a: `1/${v.length}`, m: 'Les barres n\'ont pas la même hauteur : les catégories ne sont pas des parts égales.' }];
        }
        // ---------------------------------------------------------------- disques et courbes
        case 'Lire un diagramme circulaire': {
          if (q.options) return [{ a: /./, m: /moitié/.test(s) ? 'La moitié du total est un demi-disque : sa limite est un trait droit qui passe par le centre.' : /quart/.test(s) ? 'Un quart de disque a un angle droit au centre. Cherche la part qui a cette forme.' : 'Compare la place des parts sur le disque : une autre part est plus grande.' }];
          const T = Number(s.match(/\$(\d+)\$/)[1]);
          return [{ a: String(T), m: 'C\'est le total, donc le disque entier. On demande une seule part.' }, { a: S([T / 2, T / 4].filter((x) => x !== juste)), m: 'Regarde bien la part : un demi-disque est la moitié du total, un angle droit au centre en donne le quart.' }, { a: S([T / 3, T / 8]), m: 'Les parts n\'ont pas toutes la même taille. Quelle fraction du disque cette part occupe-t-elle ?' }];
        }
        case 'Lire une courbe': case 'Lire une courbe de températures': {
          if (q.options) return [{ a: /./, m: 'Ce point n\'est pas le plus haut de la courbe. Cherche le plus haut, puis descends jusqu\'à l\'axe horizontal.' }];
          if (/lac/.test(s)) return [{ a: '3', m: 'Tu as compté les graduations. L\'axe va de $5$ en $5$.' }, { a: ['10', '25'], m: 'C\'est la température d\'un seul relevé. On demande de combien elle a changé entre les deux.' }, { a: '35', m: 'Tu as additionné les deux températures. Une augmentation se calcule avec une soustraction.' }];
          const { v, noms, pas } = lire(q), h = `As-tu compté les graduations, comme si chacune valait $1$ ? L'axe va de $${pas}$ en $${pas}$.`;
          const grad = pas === juste ? [] : [{ a: String(juste / pas), m: h }], bouts = s.split(' entre ').pop().split('?')[0].split(' et ');
          if (/valeur relevée/.test(s)) return [...grad, { a: S(v.filter((x) => x !== juste)), m: 'C\'est la hauteur d\'un autre point. Pars du bon moment sur l\'axe horizontal, puis monte.' }];
          return [...grad, { a: S(v.filter((_, i) => bouts.some((x) => x.trim().startsWith(noms[i].replace('.', ''))))), m: 'C\'est la valeur d\'un seul point. On demande de combien la valeur a changé entre deux points.' }];
        }
        case 'Choisir une représentation adaptée':
          return [{ a: /barres/, m: 'Un diagramme en barres compare des effectifs. Est-ce vraiment ce qu\'on veut montrer ici ?' }, { a: /circulaire/, m: 'Un diagramme circulaire montre les parts d\'un tout. Est-ce ce qu\'on veut montrer ici ?' }, { a: /courbe/, m: 'Une courbe suit une évolution. Ici, quelque chose change-t-il au fil du temps ?' }, { a: /double/, m: 'Un tableau à double entrée croise deux critères. Combien y en a-t-il ici ?' }];
        // ---------------------------------------------------------------- enquêtes
        case 'Planifier une enquête : qui interroger ?':
          return [{ a: /./, m: 'Ce choix ne retient qu\'une partie des personnes concernées. Leur avis peut être différent de celui des autres.' }];
        case 'Planifier une enquête : choisir la question':
          return [{ a: /./, m: 'Les réponses à cette question seraient des avis. Elles ne donnent pas l\'information cherchée.' }];
        case 'Planifier une série de mesures':
          return [{ a: /./, m: 'Avec cette façon de faire, on ne pourrait pas comparer les mesures, ou leur faire confiance. Que faut-il garder pareil ?' }];
        // ---------------------------------------------------------------- calculs sur une série
        case 'Effectif et pourcentage': {
          const [c, e] = lignes(q), x = Number(e[c.indexOf(cites(q)[0])]), T = Number(e[e.length - 1]);
          return [{ a: String(x), m: 'C\'est l\'effectif. Un pourcentage est une part sur $100$.' }, { a: S([(T - x) * 100 / T]), m: 'C\'est le pourcentage de tous les autres. Relis le nom demandé.' }, { a: S([x / T]), m: 'C\'est la part écrite en nombre décimal. Écris-la sur $100$ pour avoir un pourcentage.' }, { a: String(100 / T), m: 'C\'est le pourcentage que représente une seule réponse. Il y en a davantage dans cette catégorie.' }];
        }
        case 'Étendue d\'une série': {
          const v = o.nombres(s.split('$$')[1]), M = Math.max(...v), m = Math.min(...v);
          return [{ a: S([M, m]), m: 'C\'est l\'une des valeurs de la série. L\'étendue est un écart entre deux valeurs.' }, { a: String(Math.abs(v[0] - v[v.length - 1])), m: 'Tu as pris la première et la dernière valeur. La série n\'est pas rangée.' }, { a: String(M + m), m: 'Tu as additionné. Un écart se calcule avec une soustraction.' }, { a: String(v.length), m: 'C\'est le nombre de valeurs de la série, pas son étendue.' }];
        }
        case 'Calculer une moyenne': {
          const v = o.nombres(s.split('$$')[1]), T = som(v);
          return [{ a: String(T), m: 'C\'est la somme des valeurs. Il reste à la partager en parts égales.' }, { a: S([(Math.max(...v) + Math.min(...v)) / 2]), m: 'C\'est le milieu entre la plus petite et la plus grande valeur. Toutes les valeurs comptent dans une moyenne.' }, { a: S([T / (v.length - 1), T / (v.length + 1)]), m: 'Recompte le nombre de valeurs : c\'est lui qui divise la somme.' }];
        }
        case 'Deux classes réunies':
          return [{ a: '65', m: 'Tu as additionné les deux pourcentages. Ils ne portent pas sur le même nombre d\'élèves : calcule des effectifs.' }, { a: '32,5', m: 'Tu as pris le milieu des deux pourcentages. Les deux classes n\'ont pas le même nombre d\'élèves.' }, { a: '17', m: 'C\'est le nombre d\'élèves qui viennent en bus. Il reste à l\'écrire en pourcentage des deux classes réunies.' }];
        default: return [];
      }
    },

    familles_6D1() {
      return {
        1: [
          () => { // comptage en bâtons
            const S = sujet(4), [eff, i] = cherche(() => [S.c.map(() => rnd(2, 19)), rnd(0, 3)], ([l, k]) => { const x = l[k], a = Math.floor(x / 5); return distincts(l) && a > 0 && x % 5 > 0 && nets(x, 4 * a + x % 5, 5 * a, a + x % 5, l.filter((y) => y !== x)); }), n = eff[i], p = Math.floor(n / 5), s = n % 5;
            return exo({
              title: 'Lire un comptage en bâtons', skill: 'Passer d\'un comptage à un effectif',
              statement: `On a noté ${S.quoi}. Un bâton correspond à $1$ ${S.u}, et le cinquième bâton barre les quatre premiers.${batons(S.c, eff)}Quel est l'effectif de « ${S.c[i]} » ?`, answer: String(n),
              hint1: 'Combien de bâtons y a-t-il dans un paquet barré ? Compte bien celui qui barre.', hint2: 'Compte les paquets de cinq en cinq, puis ajoute les bâtons seuls.',
              solution: `Un paquet barré contient $5$ bâtons. Sur la ligne « ${S.c[i]} », il y a $${p}$ ${pl(p, 'paquet')} et $${s}$ ${pl(s, 'bâton seul', 'bâtons seuls')} : $${p} \\times 5 + ${s} = ${n}$.\n\nL'effectif est $${n}$.`,
              fautes: [
                { a: String(4 * p + s), m: 'As-tu oublié les bâtons qui barrent ? Un paquet barré contient quatre bâtons droits, plus celui qui les barre.' },
                { a: String(5 * p), m: 'Tu as compté les paquets. Il reste des bâtons seuls, à droite, à ajouter.' },
                { a: String(p + s), m: 'Tu as compté chaque paquet pour $1$. Un paquet barré contient $5$ bâtons.' },
                { a: eff.filter((x) => x !== n).map(String), m: 'C\'est l\'effectif d\'une autre ligne. Suis bien la ligne demandée.' }]
            });
          },
          () => { // pas d'une graduation
            const [g, k] = pick([[10, 2], [10, 5], [20, 4], [40, 5], [50, 5], [100, 4], [100, 5], [40, 4], [8, 4], [60, 3], [30, 3], [200, 4], [60, 4], [60, 5], [20, 10], [50, 10], [200, 10], [24, 4], [15, 3], [80, 4], [120, 4], [150, 3]]);
            const S = sujet(4), n = k > 5 ? k : 2 * k, h = cherche(() => S.c.map(() => rnd(1, n)), distincts), max = n / k, u = g / k, ecrits = Array.from({ length: max + 1 }, (_, i) => i * g);
            return exo({
              title: 'Combien vaut une graduation', skill: 'Lire la graduation d\'un axe',
              statement: `Ce diagramme représente ${S.quoi}.${barres(S.c, h, n, (x) => (x % k ? '' : x / k * g), `Nombre ${de(S.un)}`, `Diagramme en barres. Sur l'axe vertical, les nombres écrits sont ${liste(ecrits)}. Entre deux nombres écrits, il y a ${k - 1} ${pl(k - 1, 'trait')} sans nombre. Hauteurs des barres, en nombre de graduations : ${S.c.map((c, i) => `${c} ${h[i]}`).join(', ')}.`)}Combien ${de(S.un)} représente l'écart entre deux traits horizontaux qui se suivent ?`, answer: String(u),
              hint1: 'Regarde deux nombres écrits qui se suivent. En combien d\'écarts égaux l\'espace entre eux est-il partagé ?', hint2: `De $0$ à $${g}$, on monte de $${k}$ graduations.`,
              solution: `De $0$ à $${g}$, on monte de $${k}$ graduations égales. Une graduation vaut $${g} \\div ${k} = ${u}$.\n\nL'écart entre deux traits qui se suivent représente $${u}$ ${S.un}.`,
              fautes: [
                { a: String(g), m: 'C\'est l\'écart entre deux nombres écrits. Entre eux, il y a d\'autres traits.' },
                { a: '1', m: 'Une graduation ne vaut pas toujours $1$. Sers-toi des nombres écrits sur l\'axe.' },
                { a: String(k), m: 'C\'est le nombre de graduations entre deux nombres écrits. Cherche combien vaut chacune.' },
                ...(k === 2 || g % (k - 1) ? [] : [{ a: String(g / (k - 1)), m: 'As-tu compté les traits sans nombre ? Compte plutôt les écarts, comme les espaces entre les barreaux d\'une échelle.' }])]
            });
          },
          () => { // de la liste au tableau
            const X = pick([
              { q: 'On a demandé à des élèves combien d\'heures ils ont dormi la nuit dernière', c: 'Durée (h)', v: [7, 8, 9, 10], nom: 'heures de sommeil' },
              { q: 'On a demandé à des élèves combien de frères et sœurs ils ont', c: 'Frères et sœurs', v: [0, 1, 2, 3], nom: 'frères et sœurs' },
              { q: 'On a demandé à des élèves combien de fruits ils ont mangés hier', c: 'Fruits', v: [0, 1, 2, 3], nom: 'fruits' },
              { q: 'On a demandé à des élèves combien de fois ils ont fait du sport cette semaine', c: 'Séances', v: [1, 2, 3, 4], nom: 'séances de sport' },
              { q: 'On a relevé chaque jour le nombre d\'averses', c: 'Averses', v: [0, 1, 2, 3], nom: 'averses', j: 1 }]);
            const [eff, i] = cherche(() => [X.v.map(() => rnd(1, 7)), rnd(0, 3)], ([e, k]) => som(e) >= 13 && som(e) <= 18 && e[k] > 2 && nets(e[k], X.v[k], som(e), e.filter((x) => x !== e[k])) && (X.v[k] < 2 || nets(e, X.v[k] * e[k], som(e)))), n = eff[i], tot = som(eff);
            const L0 = cherche(() => melange(X.v.flatMap((v, k) => Array(eff[k]).fill(v))), (l) => l.join() !== [...l].sort((a, b) => a - b).join());
            return exo({
              title: 'Des réponses au tableau', skill: 'Construire un tableau d\'effectifs',
              statement: `${X.q}. Voici les ${X.j ? 'relevés' : 'réponses'} :\n\n${L0.map((v) => `$${v}$`).join(' ; ')}\n\nOn range ces nombres dans un tableau.${tableau([[X.c, ...X.v.map(String)], ['Effectif', ...X.v.map((_, k) => (k === i ? '?' : '…'))]])}Quel effectif faut-il écrire à la place du « ? » ?`, answer: String(n),
              hint1: 'Quel nombre est écrit au-dessus du « ? » ? L\'effectif dit combien de fois il apparaît.', hint2: `Parcours la liste et trace un bâton à chaque $${X.v[i]}$.`,
              solution: `Le « ? » est dans la colonne « $${X.v[i]}$ ». Dans la liste, $${X.v[i]}$ apparaît $${n}$ fois.\n\nL'effectif est $${n}$.`,
              fautes: [
                { a: String(X.v[i]), m: 'C\'est le nombre écrit en haut de la colonne. L\'effectif compte combien de fois il apparaît dans la liste.' },
                { a: String(tot), m: 'C\'est l\'effectif total : tu as compté tous les nombres de la liste.' },
                ...(X.v[i] > 1 ? [{ a: String(n * X.v[i]), m: `As-tu additionné les $${X.v[i]}$ ? On demande seulement combien il y en a.` }] : []),
                { a: eff.filter((x) => x !== n).map(String), m: 'C\'est l\'effectif d\'une autre colonne. Regarde le nombre écrit au-dessus du « ? ».' }]
            });
          }
        ],
        2: [
          () => { // barre entre deux graduations
            const g = pick([4, 10, 20, 30, 40, 50, 60, 100]), S = sujet(4), [a, b] = tire([0, 1, 2, 3], 2);
            const h = cherche(() => S.c.map((_, i) => rnd(1, 6) + (i === a || i === b ? 0.5 : 0)), (l) => distincts(l) && l.some((x) => x > 4) && !l.includes(l[a] - 0.5) && !l.includes(l[a] + 0.5)), m = h[a] - 0.5, n = Math.ceil(Math.max(...h)), v = h[a] * g;
            return exo({
              title: 'Lire entre deux graduations', skill: 'Lire un diagramme en barres',
              statement: `Ce diagramme représente ${S.quoi}. Certaines barres s'arrêtent au milieu entre deux graduations.${barres(S.c, h, n, (k) => k * g, `Nombre ${de(S.un)}`, `Diagramme en barres. Axe vertical gradué de ${g} en ${g}. ${S.c.map((c, i) => `${c} : ${h[i] % 1 ? `au milieu entre ${(h[i] - 0.5) * g} et ${(h[i] + 0.5) * g}` : h[i] * g}`).join(' ; ')}.`)}Quel est l'effectif de « ${S.c[a]} » ?`, answer: String(v),
              hint1: 'Entre quels nombres de l\'axe la barre s\'arrête-t-elle ?', hint2: `L'axe est gradué de $${g}$ en $${g}$. Combien vaut une demi-graduation ?`,
              solution: `La barre « ${S.c[a]} » s'arrête au milieu entre $${m * g}$ et $${(m + 1) * g}$.\n\nUne demi-graduation vaut $${g} \\div 2 = ${g / 2}$, donc l'effectif est $${m * g} + ${g / 2} = ${v}$.`,
              fautes: [
                { a: [String(m * g), String((m + 1) * g)], m: 'C\'est le nombre écrit sur une graduation voisine. La barre s\'arrête entre deux graduations.' },
                { a: [String(m * g + 1), rep(m * g + 0.5)], m: `Le haut de la barre est au milieu de la graduation. Une graduation entière vaut $${g}$ : combien vaut la moitié ?` },
                ...(g === 10 ? [] : [{ a: String(m * g + 5), m: `As-tu compté $5$ pour une demi-graduation ? Ici, l'axe va de $${g}$ en $${g}$, et une demi-graduation vaut la moitié de cet écart.` }]),
                { a: rep(h[a]), m: 'Tu as compté les graduations. Il faut lire les nombres écrits sur l\'axe.' },
                { a: h.filter((x) => x !== h[a]).map((x) => String(x * g)), m: 'C\'est l\'effectif d\'une autre barre. Relis le nom demandé.' }]
            });
          },
          () => { // part manquante d'un disque
            const X = pick([
              { q: (t) => `Voici comment ${prenom().nom} a passé les $${t}$ heures d'une journée.`, t: () => 24, c: ['Sommeil', 'Collège', 'Repas', 'Loisirs'], v: () => { const a = rnd(8, 10), b = rnd(5, 7), c = rnd(2, 3); return [a, b, c, 24 - a - b - c]; }, un: 'heures', u: 'heure', f: 'La part' },
              { q: (t) => `Les $${t}$ élèves d'une classe ont choisi une sortie. Chaque élève n'a fait qu'un choix.`, t: () => rnd(24, 30), c: ['Zoo', 'Musée', 'Cinéma', 'Piscine'], un: 'élèves', u: 'élève' },
              { q: (t) => `Un club de sport a $${t}$ adhérents. Chacun pratique un seul sport.`, t: () => 5 * rnd(12, 30), c: ['Judo', 'Basket', 'Tennis', 'Danse'], un: 'adhérents', u: 'adhérent' },
              { q: (t) => `Une station météo a noté le temps à midi pendant $${t}$ jours.`, t: () => pick([30, 31, 60, 61, 90]), c: ['Soleil', 'Nuages', 'Pluie', 'Brume'], un: 'jours', u: 'jour' }]);
            const [t, v, i] = cherche(() => { const n = X.t(), a = X.v ? X.v() : (() => { const l = [1, 2, 3].map(() => rnd(Math.ceil(n * 0.12), Math.floor(n * 0.42))); return [...l, n - som(l)]; })(); return [n, a, rnd(0, 3)]; }, ([n, a, k]) => a.every((x) => x >= n * 0.08 && x < n * 0.5) && distincts(a) && (() => { const c = a.filter((_, j) => j !== k); return nets(a[k], n - a[k], n, c.map((x) => a[k] + x), c); })());
            const A = v.filter((_, k) => k !== i), r = v[i];
            return exo({
              title: 'La part manquante du disque', skill: 'Utiliser l\'effectif total d\'un diagramme circulaire',
              statement: `${X.q(t)}${disque(X.c.map((c, k) => [c, v[k]]), t, { dedans: v.map((x, k) => (k === i ? '?' : x)), dit: `Diagramme circulaire en quatre parts, avec les effectifs. ${X.c.map((c, k) => `${c} : ${k === i ? 'nombre à trouver' : v[k]}`).join(' ; ')}.` })}Quel nombre ${de(X.un)} faut-il écrire à la place du « ? » ?`, answer: String(r),
              hint1: 'Que représente le disque entier ?', hint2: 'Additionne les trois parts connues, puis compare avec le total.',
              solution: `Toutes les parts réunies donnent le total, $${t}$.\n\nParts connues : $${A.join(' + ')} = ${t - r}$. Il reste $${t} - ${t - r} = ${r}$.\n\nLa part « ${X.c[i]} » représente $${r}$ ${pl(r, X.u, X.un)}.`,
              fautes: [
                { a: String(t - r), m: 'C\'est la somme des trois parts connues. Il faut aller jusqu\'au total.' },
                { a: String(t), m: 'C\'est le total, donc le disque entier. On cherche une seule part.' },
                { a: A.map((x) => String(r + x)), m: 'As-tu oublié de retirer une des trois parts connues ?' },
                { a: A.map(String), m: 'C\'est l\'effectif d\'une autre part. Les parts n\'ont pas la même taille.' }]
            });
          },
          () => { // quel critère a servi au filtre ?
            const X = pick([['Trajet (min)', 'min', () => rnd(4, 40), 'trajet'], ['Pages lues', 'pages', () => rnd(5, 60), 'lecture'], ['Lancer (m)', 'm', () => rnd(12, 38), 'lancer'], ['Sommeil (min)', 'min', () => 10 * rnd(42, 63), 'sommeil'], ['Pas (milliers)', 'milliers de pas', () => rnd(3, 16), 'marche']]);
            const N = tire(['Ana', 'Bilal', 'Chloé', 'Dylan', 'Emma', 'Farid', 'Inès', 'Jules', 'Lina', 'Noé'], 6).sort();
            const [v, s] = cherche(() => { const l = N.map(X[2]); return [l, pick(l)]; }, ([l, x]) => distincts(l) && l.filter((y) => y < x).length >= 2 && l.filter((y) => y > x).length >= 2);
            const CH = [['au moins', (x) => x >= s], ['plus de', (x) => x > s], ['au plus', (x) => x <= s], ['moins de', (x) => x < s]], k = rnd(0, 3), G0 = N.filter((_, i) => CH[k][1](v[i])), qui = N[v.indexOf(s)], garde = CH[k][1](s);
            const dit = ([m]) => `${m} $${nb(s)}$ ${X[1]}`, haut = k < 2;
            return qcm({
              title: 'Retrouver le critère d\'un filtre', skill: 'Comprendre un filtre',
              statement: `Voici les résultats de six élèves.${tableau([['Prénom', X[0]], ...N.map((n, i) => [n, `$${nb(v[i])}$`])])}Après un filtre, il reste ${liste(G0)}. Quel critère a-t-on choisi ?`,
              bon: dit(CH[k]),
              faux: [0, 1, 2, 3].filter((i) => i !== k).map((i) => [dit(CH[i]), (i < 2) === haut
                ? `Regarde le cas ${de(qui)}, qui a exactement $${nb(s)}$. Ce critère traite-t-il ce cas comme le filtre l'a fait ?`
                : 'Compare les nombres gardés aux nombres retirés : ce critère garde l\'autre côté du tableau.']),
              hint1: 'Les élèves gardés ont-ils les plus grands nombres, ou les plus petits ?', hint2: `Regarde ensuite ${qui}, qui a exactement $${nb(s)}$ : est-ce que ce nom est dans la liste ?`,
              solution: `Les noms gardés ont ${haut ? 'les plus grands' : 'les plus petits'} nombres. ${qui}, avec exactement $${nb(s)}$, ${garde ? 'est dans' : 'n\'est pas dans'} la liste : le nombre $${nb(s)}$ est ${garde ? 'accepté' : 'refusé'}.\n\nLe critère est donc « ${dit(CH[k])} ».`
            });
          }
        ],
        3: [
          () => { // choix avec trois critères
            const age = rnd(9, 13), p = prenom();
            const X = pick([
              { c: ['Stage', 'Durée (jours)', 'Prix (€)', 'Âge minimum'], n: ['Voile', 'Cirque', 'Poney', 'Escalade', 'Astronomie'], l: () => [rnd(3, 5), 10 * rnd(9, 16), age], s: [1, -1, -1], d: [1, 10, 1], e: [2, 5, 3],
                q: (l) => `${p.nom} a $${l[2]}$ ans. ${Maj(p.il)} cherche un stage d'**au moins $${l[0]}$ jours**, à **$${l[1]}$ € au plus**, et ouvert à son âge.`, m: (n, i, x) => [`« ${n} » ne dure que $${x}$ ${pl(x, 'jour')}.`, `« ${n} » coûte $${x}$ € : c'est trop cher.`, `« ${n} » n'est ouvert qu'à partir de $${x}$ ans.`][i], w: 'Quel stage peut-on choisir ?' },
              { c: ['Balade', 'Longueur (km)', 'Montée (m)', 'Points de vue'], n: ['Le lac', 'La forêt', 'Les crêtes', 'La cascade', 'Le moulin'], l: () => [rnd(7, 12), 50 * rnd(4, 9), rnd(2, 3)], s: [-1, -1, 1], d: [1, 50, 1], e: [4, 4, 1],
                q: (l) => `La famille ${p.de} cherche une balade d'**au plus $${l[0]}$ km**, avec **$${l[1]}$ m de montée au plus** et **au moins $${l[2]}$ points de vue**.`, m: (n, i, x) => [`« ${n} » mesure $${x}$ km : c'est trop long.`, `« ${n} » fait monter de $${x}$ m : c'est trop.`, `« ${n} » n'a que $${x}$ ${pl(x, 'point', 'points')} de vue.`][i], w: 'Quelle balade peut-on choisir ?' },
              { c: ['Tente', 'Places', 'Masse (kg)', 'Prix (€)'], n: ['Renard', 'Hibou', 'Castor', 'Lynx', 'Loutre'], l: () => [rnd(3, 5), rnd(6, 9), 10 * rnd(9, 18)], s: [1, -1, -1], d: [1, 1, 10], e: [1, 3, 6],
                q: (l) => `Pour camper à $${l[0]}$, ${p.nom} cherche une tente d'**au moins $${l[0]}$ places**, de **$${l[1]}$ kg au plus** et à **$${l[2]}$ € au plus**.`, m: (n, i, x) => [`« ${n} » n'a que $${x}$ places.`, `« ${n} » pèse $${x}$ kg : c'est trop lourd.`, `« ${n} » coûte $${x}$ € : c'est trop cher.`][i], w: 'Quelle tente peut-on choisir ?' }]);
            const l = X.l(), noms = melange(X.n), rate = melange([0, 1, 2, rnd(0, 2)]);
            const ok = (i, zero) => l[i] + X.s[i] * X.d[i] * (zero ? 0 : rnd(0, Math.max(1, X.e[i] - 1)));
            const L0 = noms.map((n, j) => (j === 0 ? [n, null, l.map((_, i) => ok(i, i === rate[0] || i === 2))] : [n, rate[j - 1], l.map((_, i) => (i === rate[j - 1] ? l[i] - X.s[i] * X.d[i] * rnd(1, X.e[i]) : ok(i, false)))]));
            const lignes = [...L0].sort((a, b) => X.n.indexOf(a[0]) - X.n.indexOf(b[0])), bon = L0[0];
            const CRIT = X.s.map((s, i) => `${X.c[i + 1]} : ${s > 0 ? 'au moins' : 'au plus'} $${l[i]}$`).map((t, i) => (X.c[i + 1] === 'Âge minimum' ? `Âge minimum : $${l[i]}$ ans ou moins` : t));
            return qcm({
              title: 'Faire un choix avec trois critères', skill: 'Filtrer un tableau pour choisir',
              statement: `${X.q(l)}${tableau([X.c, ...lignes.map(([n, , v]) => [n, ...v.map((x) => `$${x}$`)])])}${X.w}`,
              bon: bon[0], faux: melange(L0.slice(1)).map(([n, i, v]) => [n, `${X.m(n, i, v[i])} Un choix doit respecter tous les critères.`]),
              hint1: 'Prends un critère à la fois, et barre les lignes qui ne conviennent pas.', hint2: `« Au plus » accepte le nombre lui-même, « au moins » aussi. Commence par la colonne « ${X.c[2]} ».`,
              solution: `Les critères sont : ${CRIT.join(' ; ')}.\n\nOn barre les lignes qui en ratent un :\n${lignes.filter((x) => x[1] !== null).map(([n, i, v]) => `• ${X.m(n, i, v[i])}`).join('\n')}\n\nIl reste **${bon[0]}**, qui respecte les trois critères.`
            });
          },
          () => { // ce que l'on peut savoir
            const k = rnd(0, 2), S = pick([
              { quoi: 'le moyen de transport d\'élèves de 6e', v: 'viennent', c: ['Bus', 'Vélo', 'À pied', 'Voiture'], t: ['en bus', 'à vélo', 'à pied', 'en voiture'], f: ['la durée du trajet des élèves', 'la distance entre le collège et les maisons'] },
              { quoi: 'l\'activité choisie par des élèves de 6e', v: 'ont choisi', c: ['Judo', 'Danse', 'Échecs', 'Chorale'], t: ['le judo', 'la danse', 'les échecs', 'la chorale'], f: ['le prix de chaque activité', 'le jour de chaque activité'] },
              { quoi: 'le petit déjeuner d\'élèves de 6e', v: 'ont pris', c: ['Pain', 'Céréales', 'Fruit', 'Yaourt'], t: ['du pain', 'des céréales', 'un fruit', 'un yaourt'], f: ['l\'heure du petit déjeuner', 'le prix du petit déjeuner'] }]);
            const ch = (vrai, faux, nv) => melange([...tire(vrai, nv).map(([t, p]) => ({ t, v: true, p })), ...tire(faux, 4 - nv).map(([t, p]) => ({ t, v: false, p }))]);
            const nv = rnd(1, 3), [a, b] = tire([0, 1, 2, 3], 2); let texte, figure, P, quoi;
            if (k < 2) {
              quoi = k ? 'barres' : 'disque';
              const h = cherche(() => S.c.map(() => rnd(2, 9)), (l) => distincts(l) && (k || som(l) <= 24)), m = S.c.map((_, i) => i);
              const hors = [[`le nombre de filles qui ${S.v} ${S.t[a]}`, 'Le diagramme ne sépare pas les filles et les garçons.'], [S.f[0], 'L\'enquête ne posait pas cette question.'], [S.f[1], 'L\'enquête ne posait pas cette question.'], [`le nombre d'élèves de 3e qui ${S.v} ${S.t[b]}`, 'On n\'a interrogé que des élèves de 6e.']];
              const effectifs = [[`le nombre d'élèves qui ${S.v} ${S.t[a]}`, 1], ['le nombre total d\'élèves interrogés', 2], [`combien d'élèves de plus ${S.v} ${S.t[h[a] > h[b] ? a : b]} ${que(S.t[h[a] > h[b] ? b : a])}`, 3]];
              const parts = [['la réponse donnée par le plus d\'élèves', k ? 'C\'est la plus haute barre.' : 'C\'est la plus grande part du disque.'], [`si plus d'élèves ${S.v} ${S.t[b]} ${que(S.t[a])}`, k ? 'On compare les deux barres.' : 'On compare les deux parts du disque.']];
              texte = `Ce diagramme montre ${S.quoi}. Chaque élève n'a donné qu'une réponse.`;
              if (k) {
                figure = barres(S.c, h, 10, (x) => (x % 2 ? '' : 2 * x), 'Nombre d\'élèves', `Diagramme en barres du nombre d'élèves. Axe vertical gradué de 2 en 2. ${m.map((i) => `${S.c[i]} : ${2 * h[i]}`).join(' ; ')}.`);
                P = ch([...parts, ...effectifs.map(([t, i]) => [t, ['', 'On lit la hauteur de la barre.', 'On additionne les quatre effectifs.', 'On lit deux barres, puis on soustrait.'][i]])], hors, nv);
              } else {
                const t = som(h);
                figure = disque(S.c.map((c, i) => [c, h[i]]), t, { dit: `Diagramme circulaire sans aucun nombre. Angles des parts, en degrés : ${m.map((i) => `${S.c[i]} ${Math.round(360 * h[i] / t)}`).join(' ; ')}.` });
                P = ch([...parts, [`si plus de la moitié des élèves ${S.v} ${S.t[a]}`, 'On compare la part à un demi-disque.']], [...hors.slice(0, 2), ...effectifs.map(([t]) => [t, 'Le disque ne donne que des parts : aucun nombre d\'élèves n\'est écrit.'])], nv);
              }
            } else {
              quoi = 'courbe';
              const J = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'], v = cherche(() => { const l = [rnd(4, 8)]; while (l.length < 6) l.push(l[l.length - 1] + pick([-2, -1, 1, 2])); return l; }, (l) => l.every((x) => x > 1 && x < 11) && l.filter((x) => x === Math.max(...l)).length === 1), [x, y] = tire([0, 1, 2, 3, 4, 5], 2).sort((i, j) => i - j);
              texte = 'Cette courbe donne la température de l\'air relevée à midi, du lundi au samedi, dans la cour d\'un collège.';
              const X = (i) => 24 + 46 * i, Y = (t) => -14 * t; let s = '';
              for (let i = 0; i <= 11; i++) s += L(0, Y(i), 278, Y(i), { c: C.gris, w: i ? 0.6 : 2 }) + (i % 2 ? '' : T(-7, Y(i) + 5, 2 * i, { t: 13, a: 'end' }));
              s += v.map((t, i) => (i ? L(X(i - 1), Y(v[i - 1]), X(i), Y(t), { c: C.bleu, w: 2.2 }) : '')).join('') + v.map((t, i) => rect(X(i) - 4, Y(t) - 4, 8, 8, { fond: C.bleu, f: 1, c: C.bleu }) + T(X(i), 19, `${J[i].slice(0, 3)}.`, { t: 13 })).join('');
              figure = fig(`Courbe de la température à midi, en degrés Celsius. Axe vertical gradué de 2 en 2. ${J.map((j, i) => `${j} : ${2 * v[i]}`).join(' ; ')}.`, s + T(-26, Y(11) - 14, 'Température (°C)', { t: 13, a: 'start', g: 700 }));
              P = ch([[`la température de ${J[x]} à midi`, 'On lit la hauteur du point.'], ['le jour où la température à midi a été la plus élevée', 'C\'est le jour du point le plus haut.'], [`l'écart entre les températures de ${J[x]} et de ${J[y]} à midi`, 'On lit deux points, puis on soustrait.']],
                [[`la température de ${J[y]} à $8$ h`, 'On n\'a mesuré qu\'à midi.'], [`la quantité de pluie tombée ${J[x]}`, 'La courbe ne parle que de température.'], ['la température du dimanche à midi', 'Le relevé s\'arrête au samedi.'], [`le nombre d'heures de soleil de ${J[y]}`, 'La courbe ne parle que de température.']], nv);
            }
            return multi({
              titre: 'Ce qu\'un diagramme permet de savoir', competence: 'Interpréter une représentation',
              sujet: `${texte}${figure}`, question: 'Quelles informations peut-on trouver avec ce diagramme ?', propositions: P,
              indice: quoi === 'courbe' ? 'Qu\'a-t-on mesuré ? À quelle heure, et quels jours ?' : 'Qu\'a-t-on demandé, et à qui ? Y a-t-il des nombres sur la figure ?', indice2: quoi === 'disque' ? 'Sans aucun nombre, un disque montre seulement des parts plus ou moins grandes.' : 'Pour chaque information, cherche où la lire sur la figure, ou comment la calculer.'
            });
          },
          () => { // la meilleure échelle, puis une hauteur
            const S = sujet(4), E = [2, 5, 10, 20, 50];
            const [v, H, s, i] = cherche(() => { const e = pick(E.slice(1)), d = e / pick([1, 2]), l = S.c.map(() => Math.round(d * rnd(3, 24))), m = rnd(8, 12); return [l, m, e, rnd(0, 3)]; },
              ([l, m, e, j]) => { const M = Math.max(...l), p = E[E.indexOf(e) - 1]; return l.every((x) => Number.isInteger(x) && x % (e / 2) === 0) && distincts(l) && M / e <= m && M / p > m && l[j] !== M && l[j] / e >= 1 && nets(l[j] / e, e, M / e, l[j], ...E.filter((z) => z !== e).map((z) => l[j] / z)); });
            const M = Math.max(...v), h = v[i] / s, bas = E.filter((e) => e < s), haut = E.filter((e) => e > s), prec = bas[bas.length - 1];
            return exo({
              title: 'La meilleure échelle pour un diagramme', skill: 'Préparer la construction d\'un diagramme en barres',
              statement: `Ce tableau présente ${S.quoi}.${tableau([['Catégorie', ...S.c], ['Effectif', ...v.map((x) => `$${x}$`)]])}On trace un diagramme en barres. Aucune barre ne doit dépasser $${H}$ cm. Pour $1$ cm, on peut prendre $${E.slice(0, 4).join('$, $')}$ ou $${E[4]}$ ${S.un}. On choisit l'échelle qui donne les barres **les plus hautes possible**.\n\nQuelle est alors la hauteur de la barre « ${S.c[i]} », en cm ?`, answer: rep(h),
              hint1: 'Commence par trouver l\'échelle. Quelle barre risque de dépasser la première ?', hint2: `Le plus grand effectif est $${M}$. Divise-le par chaque échelle, de la plus petite à la plus grande, jusqu'à obtenir $${H}$ cm au plus.`,
              solution: `On teste avec le plus grand effectif, $${M}$.\n• $1$ cm pour $${prec}$ : $${M} \\div ${prec} = ${nb(M / prec)}$ cm, c'est plus que $${H}$ cm.\n• $1$ cm pour $${s}$ : $${M} \\div ${s} = ${nb(M / s)}$ cm, cela convient.\n\nOn prend donc $1$ cm pour $${s}$ ${S.un}. La barre « ${S.c[i]} » mesure $${v[i]} \\div ${s} = ${nb(h)}$ cm.`,
              fautes: [
                { a: String(s), m: 'C\'est l\'échelle. Il reste à calculer la hauteur de la barre demandée.' },
                { a: rep(M / s), m: 'C\'est la hauteur de la plus haute barre. Relis le nom de la barre demandée.' },
                ...bas.map((e) => ({ a: rep(v[i] / e), m: `As-tu pris $1$ cm pour $${e}$ ? Avec cette échelle, la plus haute barre dépasse $${H}$ cm.` })),
                ...haut.map((e) => ({ a: rep(v[i] / e), m: `As-tu pris $1$ cm pour $${e}$ ? Une autre échelle donne des barres plus hautes, sans dépasser $${H}$ cm.` })),
                { a: String(v[i]), m: 'C\'est l\'effectif. La hauteur dépend de l\'échelle choisie.' }]
            });
          }
        ],
        4: [
          () => { // axe sans nombres
            const S = sujet(4), [h, u, i] = cherche(() => [S.c.map(() => rnd(1, 8)), rnd(2, 15), rnd(0, 3)], ([l, x, k]) => distincts(l) && !l.includes(1) && nets(x * l[k], l[k], x, som(l), som(l) * x / 4, l.filter((_, j) => j !== k).map((z) => z * x))), t = som(h) * u, n = Math.max(...h) + 1, r = h[i] * u;
            return exo({
              title: 'Le diagramme sans nombres', skill: 'Raisonner sur la graduation d\'un diagramme',
              statement: `Ce diagramme représente ${S.quoi}. On a oublié d'écrire les nombres sur l'axe vertical, qui part de $0$. On sait seulement que l'effectif total est $${t}$.${barres(S.c, h, n, () => '', `Nombre ${de(S.un)}`, `Diagramme en barres sans nombres sur l'axe. Hauteurs des barres, en nombre de graduations : ${S.c.map((c, k) => `${c} ${h[k]}`).join(', ')}.`)}Quel est l'effectif de « ${S.c[i]} » ?`, answer: String(r),
              hint1: 'Compte la hauteur de chaque barre, en graduations. Combien de graduations en tout, pour les quatre barres ?', hint2: `Les quatre barres réunies font $${som(h)}$ graduations, pour $${t}$ ${S.un}. Combien vaut une graduation ?`,
              solution: `**Compter les graduations.** $${h.join(' + ')} = ${som(h)}$ graduations en tout.\n\n**Valeur d'une graduation.** $${t} \\div ${som(h)} = ${u}$ ${S.un}.\n\n**Conclure.** La barre « ${S.c[i]} » monte de $${h[i]}$ graduations : $${h[i]} \\times ${u} = ${r}$.`,
              fautes: [
                { a: String(h[i]), m: 'C\'est la hauteur en graduations. Une graduation ne vaut pas $1$ : sers-toi de l\'effectif total.' },
                { a: String(u), m: 'C\'est la valeur d\'une seule graduation. Regarde la hauteur de la barre demandée.' },
                { a: String(som(h)), m: 'C\'est le nombre total de graduations. Compare-le à l\'effectif total.' },
                { a: rep(t / 4), m: 'Tu as partagé le total en quatre parts égales. Les barres n\'ont pas la même hauteur.' },
                { a: h.filter((x) => x !== h[i]).map((x) => String(x * u)), m: 'Ton calcul marche pour une autre barre. Relis le nom demandé.' }]
            });
          },
          () => { // un seul effectif pour tout un disque
            const S = sujet(3), n = pick([8, 10, 12]), [p, u, [a, b], tot] = cherche(() => { const x = rnd(1, n - 3), y = rnd(1, n - 2); return [[x, y, n - x - y], rnd(3, 15), tire([0, 1, 2], 2), Math.random() < 0.4]; }, ([l, w, [k, j], z]) => { const c = z ? n : l[j]; return l.every((x) => x > 0) && distincts(l) && l[k] > 1 && l[j] > 1 && nets(c * w, w, l[k] * w, l[k] * w + c - l[k], c * l[k] * w, (z ? l[j] : n) * w); });
            const r = (tot ? n : p[b]) * u, know = p[a] * u;
            return exo({
              title: 'Un seul effectif pour tout le disque', skill: 'Raisonner sur les parts d\'un disque',
              statement: `Ce diagramme représente ${S.quoi}. Le disque est partagé en $${n}$ parts égales.${disque(S.c.map((c, k) => [c, p[k]]), n, { traits: n, dit: `Diagramme circulaire partagé en ${n} parts égales. ${S.c.map((c, k) => `${c} : ${p[k]} ${pl(p[k], 'part')}`).join(' ; ')}.` })}L'effectif de « ${S.c[a]} » est $${know}$. ${tot ? 'Quel est l\'effectif total ?' : `Quel est l'effectif de « ${S.c[b]} » ?`}`, answer: String(r),
              hint1: `Sur le disque, combien de parts égales voit-on pour « ${S.c[a]} » ?`, hint2: `$${p[a]}$ parts représentent $${know}$ ${S.un}. Que représente une seule part ?`,
              solution: `« ${S.c[a]} » occupe $${p[a]}$ parts, qui représentent $${know}$ ${S.un}. Une part représente $${know} \\div ${p[a]} = ${u}$ ${S.un}.\n\n${tot ? `Le disque entier a $${n}$ parts : l'effectif total est $${n} \\times ${u} = ${r}$.` : `« ${S.c[b]} » occupe $${p[b]}$ ${pl(p[b], 'part')} : son effectif est $${p[b]} \\times ${u} = ${r}$.`}`,
              fautes: [
                { a: String(u), m: 'C\'est la valeur d\'une seule part. Compte ensuite les parts dont tu as besoin.' },
                { a: String(know), m: 'C\'est l\'effectif donné par l\'énoncé. La question porte sur autre chose.' },
                { a: [String(know + (tot ? n : p[b]) - p[a])], m: 'As-tu ajouté ou retiré le nombre de parts ? Une part ne vaut pas $1$ : cherche d\'abord combien elle vaut.' },
                { a: String(tot ? n * know : p[b] * know), m: `L'effectif donné correspond à $${p[a]}$ parts, et non à une seule.` },
                { a: String(tot ? p[b] * u : n * u), m: tot ? 'C\'est l\'effectif d\'une autre catégorie. On demande celui du disque entier.' : 'C\'est l\'effectif total. On demande une seule catégorie.' }]
            });
          },
          () => { // axe qui ne part pas de zéro
            const [quoi, un] = pick([['Une fête de village compare ses visiteurs', 'visiteurs'], ['Un refuge pour animaux compare ses adoptions', 'adoptions'], ['Une école de musique compare ses inscriptions', 'inscriptions'], ['Une course à pied compare ses participants', 'participants']]);
            const pas = pick([5, 10, 20, 25]), a = rnd(1, 3), x = rnd(2, a === 1 ? 5 : a === 2 ? 4 : 2), b = a * x, base = pas * rnd(5 * b, Math.min(9 * b + 6, Math.floor(980 / pas) - b)), A = base + a * pas, B = base + b * pas, d = B - A, an = rnd(2023, 2025);
            const f = barres([String(an), String(an + 1)], [a, b], b + 1, (k) => base + k * pas, `Nombre ${/^[aeiou]/.test(un) ? 'd\'' : 'de '}${un}`, `Diagramme en barres. L'axe vertical ne part pas de 0 : il commence à ${base} et il est gradué de ${pas} en ${pas}. Le haut de la barre ${an} est à ${A}, celui de la barre ${an + 1} est à ${B}.`);
            const q = (v, vrai, faux, p) => ({ t: v ? vrai : faux, v, p }), P = cherche(() => [
              q(Math.random() < 0.5, `En $${an + 1}$, il y a eu $${d}$ ${un} de plus qu'en $${an}$.`, `En $${an + 1}$, il y a eu $${pick([b - a, d + pas, B - base].filter((z) => z !== d))}$ ${un} de plus qu'en $${an}$.`, `$${B} - ${A} = ${d}$.`),
              q(Math.random() < 0.5, `Sur ce dessin, la barre de $${an + 1}$ est $${x}$ fois plus haute que l'autre.`, `Sur ce dessin, la barre de $${an + 1}$ est $${x > 2 && rnd(0, 1) ? x - 1 : x + 1}$ fois plus haute que l'autre.`, `Les barres montent de $${a}$ et de $${b}$ ${pl(b, 'graduation')} : $${a} \\times ${x} = ${b}$.`),
              q(Math.random() < 0.4, `D'une année à l'autre, le nombre ${/^[aeiou]/.test(un) ? 'd\'' : 'de '}${un} a moins que doublé.`, `Il y a eu $${x}$ fois plus ${/^[aeiou]/.test(un) ? 'd\'' : 'de '}${un} en $${an + 1}$ qu'en $${an}$.`, `$2 \\times ${A} = ${nb(2 * A)}$, bien plus que $${B}$. L'axe commence à $${base}$ : les hauteurs ne sont pas proportionnelles aux nombres.`),
              q(Math.random() < 0.5, `En $${an}$, il y a eu $${A}$ ${un}.`, `En $${an}$, il y a eu $${a * pas}$ ${un}.`, `Le haut de la barre est à $${A}$. L'axe commence à $${base}$, et non à $0$.`)
            ], (l) => l.some((z) => z.v) && l.some((z) => !z.v));
            return multi({
              titre: 'L\'axe qui ne part pas de zéro', competence: 'Garder un œil critique sur un diagramme',
              sujet: `${quoi} de deux années.${f}`, question: 'Quelles phrases sont justes ?', propositions: melange(P),
              indice: 'Quel nombre est écrit tout en bas de l\'axe ?', indice2: 'Lis les deux nombres sur l\'axe et compare-les entre eux. Ne compare pas seulement les hauteurs.'
            });
          },
          () => { // deux documents à croiser
            const X = pick([
              { q: 'À la kermesse, un stand a vendu trois produits.', c: ['Crêpe', 'Gâteau', 'Jus'], n: 'Ventes', y: 'Quantité vendue', l: 'Prix (€)', v: () => [pick([1.5, 2, 2.5]), pick([1, 3]), pick([0.5, 1.2])], w: 'Quelle somme le stand a-t-il reçue, en € ?', u: ' €', g: [5, 10], a: 'produits vendus', s: 'des prix' },
              { q: 'Pendant un match de basket, une équipe a réussi des lancers francs, des tirs proches et des tirs lointains.', c: ['Franc', 'Proche', 'Lointain'], n: 'Paniers', y: 'Nombre de paniers', l: 'Points par panier', v: () => [1, 2, 3], w: 'Combien de points l\'équipe a-t-elle marqués ?', u: ' points', g: [2], a: 'paniers marqués', s: 'des points', r: 1 },
              { q: 'Un club de lecture achète des livres pour sa bibliothèque.', c: ['Roman', 'BD', 'Conte'], n: 'Livres', y: 'Nombre de livres', l: 'Prix (€)', v: () => [pick([6, 7, 8]), pick([11, 12, 13]), pick([4, 5, 9])], w: 'Combien le club paie-t-il en tout, en € ?', u: ' €', g: [2, 4], a: 'livres achetés', s: 'des prix' }]);
            const [g, p, h] = cherche(() => [pick(X.g), X.v(), X.c.map(() => rnd(1, 7))], ([e, c, l]) => { const R = l.map((z, i) => z * e * c[i]), T = som(R); return distincts(l) && l.some((z) => z > 3) && nets(T, som(l) * e, som(c), som(c) * som(l) * e, T / e, R, R.map((z) => T - z)); }), N = h.map((z) => z * g), R = N.map((z, i) => Math.round(z * p[i] * 100) / 100), t = Math.round(som(R) * 100) / 100, deux = [0, 1, 2].map((k) => Math.round((t - R[k]) * 100) / 100);
            return exo({
              title: 'Croiser un diagramme et un tableau', skill: 'Résoudre un problème avec deux documents',
              statement: `${X.q}${barres(X.c, h, Math.max(...h) + 1, (k) => k * g, X.y, `Diagramme en barres. Axe vertical gradué de ${g} en ${g}. ${X.c.map((c, i) => `${c} : ${N[i]}`).join(' ; ')}.`)}${tableau([['', ...X.c], [X.l, ...p.map((z) => `$${nb(z)}$`)]])}${X.w}`, answer: rep(t),
              hint1: 'Que lit-on sur le diagramme ? Et dans le tableau ? Comment réunir les deux pour une seule catégorie ?', hint2: `Pour « ${X.c[0]} », le calcul est $${N[0]} \\times ${nb(p[0])}$. Fais de même pour les deux autres, puis additionne.`,
              solution: `On lit les quantités sur le diagramme, gradué de $${g}$ en $${g}$, puis on multiplie :\n${X.c.map((c, i) => `• ${c} : $${N[i]} \\times ${nb(p[i])} = ${nb(R[i])}$`).join('\n')}\n\nOn additionne : $${R.map(nb).join(' + ')} = ${nb(t)}$.\n\nLe total est $${nb(t)}$${X.u}.`,
              fautes: [
                { a: String(som(N)), m: `C'est le nombre total de ${X.a}. Ils n'ont pas tous la même valeur : regarde le tableau.` },
                { a: rep(Math.round(som(p) * 100) / 100), m: `Tu as additionné les nombres du tableau. Il faut aussi tenir compte des quantités lues sur le diagramme.` },
                { a: rep(Math.round(som(p) * som(N) * 100) / 100), m: 'As-tu multiplié le total des quantités par la somme du tableau ? Fais un calcul séparé pour chaque catégorie.' },
                { a: rep(Math.round(som(h.map((z, i) => z * p[i])) * 100) / 100), m: `As-tu compté chaque graduation pour $1$ ? Ici, l'axe va de $${g}$ en $${g}$.` },
                { a: R.map((z) => rep(z)), m: 'C\'est le résultat d\'une seule catégorie. Il faut réunir les trois.' },
                { a: deux.map((z) => rep(z)), m: 'As-tu oublié une catégorie ? Il y en a trois à additionner.' }]
            });
          }
        ]
      };
    }
  });
})();

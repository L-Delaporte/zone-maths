/**
 * 6D2 (6e, Probabilités) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * L'événement contraire est au programme de 4e : ici, on compte les issues, sans formule. Recalcul indépendant : scripts/tests/familles/6D2.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, nb, frac, fr, liste, pl, rep, exo, qcm, multi, tableau } = G.atelier;
  const { C, fig, L, T, rect, cercle, point, polygone, barres } = G.atelierFigures;
  const suite = (n) => [...Array(n).keys()];
  const quo = (n, d) => (G.gcd(n, d) > 1 ? `${frac(n, d)} = ${fr(n, d)}` : frac(n, d));
  const somme = (l) => l.reduce((s, v) => s + v, 0);
  const FRAC = '\n\n*Écrire une fraction, par exemple 5/7.*';

  // --------------------------------------------------------------- messages repris par plusieurs exercices
  const AUTRES = 'C\'est la probabilité de tout ce qui **ne convient pas**. Relis bien l\'événement demandé.';
  const RESTE = 'As-tu divisé par le nombre d\'issues qui ne conviennent pas ? En bas de la fraction, on compte **toutes** les issues.';
  const NOMBRE = 'C\'est un nombre d\'issues favorables. Pour une probabilité, il faut encore le diviser par le nombre total d\'issues.';
  const COULEURS = 'As-tu compté les couleurs ? Elles ne sont pas toutes aussi nombreuses : compte plutôt les boules.';
  const MOITIE = 'Est-ce une chance sur deux parce qu\'il y a deux possibilités ? Compte plutôt les issues favorables, puis toutes les issues.';
  const UNE = 'C\'est la probabilité d\'une seule issue. Combien d\'issues conviennent ici ?';
  const COPIE = 'Cette fraction vient du travail à corriger. Trouve la première ligne fausse, puis refais les calculs à partir d\'elle.';
  const CATEGORIE = {
    I: '« Impossible » veut dire qu\'aucune issue ne convient. Cherche s\'il y en a au moins une.',
    C: '« Certain » veut dire que toutes les issues conviennent. En vois-tu une qui ne convient pas ?',
    P: 'Ce choix veut dire que quelques issues conviennent, mais pas toutes. Est-ce vraiment le cas ? Regarde-les une par une.'
  };

  /** Deux erreurs donnent parfois le même nombre : seule la première garde son message */
  const valeur = (a) => { const [u, v] = String(a).replace(',', '.').split('/').map(Number); return Math.round(u / (v || 1) * 1e6); };
  const tri = (F) => { const vus = new Set(); return F.map((l) => (l.a instanceof RegExp ? l : { m: l.m, a: [].concat(l.a).map(String).filter((a) => { const v = valeur(a); if (Number.isNaN(v)) return true; const neuf = !vus.has(v); vus.add(v); return neuf; }) })).filter((l) => l.a instanceof RegExp || l.a.length); };

  /** Faces d'un dé à n faces qui réalisent « obtenir … » (événements de generate6D2) */
  const faces = (t, n) => {
    const m = +(t.match(/(\d+)\s*$/) || [])[1];
    const f = /impair/.test(t) ? (x) => x % 2 === 1 : /pair/.test(t) ? (x) => x % 2 === 0 : /multiple/.test(t) ? (x) => x % m === 0 : /supérieur ou égal/.test(t) ? (x) => x >= m
      : /strictement inférieur/.test(t) ? (x) => x < m : /inférieur ou égal/.test(t) ? (x) => x <= m : (x) => x === m;
    return suite(n).map((i) => i + 1).filter(f);
  };
  /** « 9 boules noires, 3 boules bleues » : [[9, 'noire'], [3, 'bleue']] */
  const boules = (s) => [...s.matchAll(/(\d+) boules? ([a-zé]+)/g)].map((m) => [+m[1], m[2].replace(/s$/, '')]);

  // --------------------------------------------------------------- figures
  const bord = (r, a) => [r * Math.sin(a * Math.PI / 180), -r * Math.cos(a * Math.PI / 180)];
  /** Roue à n secteurs égaux, dont les k premiers sont coloriés et marqués B */
  const roue = (n, k, dit) => fig(dit, suite(n).map((i) => { const a = 360 / n, M = bord(62, a * (i + 0.5)); return polygone([[0, 0], ...suite(7).map((j) => bord(86, a * (i + j / 6)))], { fond: i < k ? C.bleu : undefined, f: 0.35, w: 1.6 }) + (i < k ? T(M[0], M[1] + 5, 'B', { t: 15, g: 700 }) : ''); }).join('') + polygone([[0, -82], [-7, -102], [7, -102]], { fond: C.encre, f: 1, w: 1 }));
  /** Jetons ronds ou carrés, numérotés : [[numéro, vrai si carré], …] */
  const jetons = (J) => fig(`${J.length} jetons numérotés. Jetons ronds : ${J.filter((j) => !j[1]).map((j) => j[0]).join(', ')}. Jetons carrés : ${J.filter((j) => j[1]).map((j) => j[0]).join(', ')}.`,
    J.map(([v, c], i) => { const x = 50 * (i % 6), y = 50 * Math.floor(i / 6), o = { fond: c ? C.orange : C.bleu, f: 0.2, c: c ? C.orange : C.bleu, w: 2 }; return (c ? rect(x - 18, y - 18, 36, 36, o) : cercle(x, y, 19, o)) + T(x, y + 6, v, { t: 17, g: 700 }); }).join(''));
  /** Échelle de 0 à 1 partagée en n, avec un point sur la graduation k */
  const echelle = (n, k) => fig(`Échelle des probabilités, de 0 (impossible) à 1 (certain), partagée en ${n} parts égales. Le point est placé ${k} ${pl(k, 'graduation')} après 0.`,
    L(0, 0, 270, 0, { w: 3 }) + suite(n + 1).map((i) => L(270 * i / n, i % n ? -6 : -10, 270 * i / n, i % n ? 6 : 10, { w: i % n ? 1.5 : 2.5 })).join('')
    + T(0, 30, '0', { t: 16, g: 700 }) + T(270, 30, '1', { t: 16, g: 700 }) + T(8, -20, 'impossible', { t: 14 }) + T(264, -20, 'certain', { t: 14 }) + cercle(270 * k / n, 0, 6, { fond: C.rouge, f: 1, c: C.rouge }));

  // --------------------------------------------------------------- situations à deux possibilités ; s : -1 moins, 0 exactement, 1 plus d'une chance sur deux
  const part = (n, s) => (s ? cherche(() => rnd(1, n - 1), (k) => k > 1 && (s > 0 ? 10 * k >= 6 * n : 10 * k <= 4 * n)) : n / 2);
  const DEUX = [
    (s) => { const n = pick([10, 12, 14, 16]), k = part(n, s); return [`Tirer une bille verte dans un sac de $${k}$ ${pl(k, 'verte')} et $${n - k}$ ${pl(n - k, 'jaune')}`, k, n, pl(k, 'bille')]; },
    (s) => { const n = pick([6, 8, 10, 12]), k = part(n, s); return [`Obtenir $${k}$ ou moins avec un dé équilibré à $${n}$ faces`, k, n, pl(k, 'face')]; },
    (s) => { const n = pick([8, 10, 12, 16]), k = part(n, s); return [`Gagner avec une roue de $${n}$ secteurs égaux, dont $${k}$ ${pl(k, 'gagnant')}`, k, n, pl(k, 'secteur')]; },
    (s) => { const n = pick([20, 30, 40, 50]), k = part(n, s); return [`Tirer un ticket gagnant parmi $${n}$ tickets, dont $${k}$ ${pl(k, 'gagnant')}`, k, n, pl(k, 'ticket')]; }
  ];

  /** Erreurs reconnues dans les exercices existants, type par type */
  const erreurs = (q, o) => {
    const s = q.statement, x = (n, d) => o.fraction(n, d), dec = (v) => o.decimal(v, 6), t = q.title.replace(/^Défi : /, '');
    const choix = q.options || [], chances = (s.match(/\$?(\d+)\$? chances? sur \$?(\d+)\$?/) || []).slice(1).map(Number);
    const vocab = () => [{ a: /^Imp/, m: CATEGORIE.I }, { a: /^Cert/, m: CATEGORIE.C }, { a: /^Poss/, m: CATEGORIE.P }];
    switch (t) {
      case 'Vocabulaire du hasard (dé)': case 'Vocabulaire du hasard (urne)': return vocab();
      case 'Vocabulaire du hasard': return [{ a: 'Certain', m: CATEGORIE.C }, { a: 'Une chance sur deux', m: MOITIE }, { a: /^Peu/, m: 'Même un événement peu probable a au moins une issue favorable. En trouves-tu une sur ce dé ?' }];
      case 'Vocabulaire du hasard (choisir l\'événement)': {
        const n = +s.match(/à (\d+) faces/)[1];
        return choix.map((c) => { const F = faces(c, n), non = suite(n).map((i) => i + 1).find((f) => !F.includes(f)); return { a: c, m: !F.length ? 'Aucune face du dé ne convient : cet événement ne se réalise **jamais**. Relis ce qu\'on cherche.' : F.length === n ? 'Toutes les faces du dé conviennent : cet événement se réalise **toujours**. Relis ce qu\'on cherche.' : `La face $${F[0]}$ convient, mais pas la face $${non}$ : cet événement se réalise **parfois**. Relis ce qu'on cherche.` }; });
      }
      case 'De la fraction aux chances': {
        const [[a, b]] = o.fractions(s);
        return choix.map((c) => { const [u, v] = c.match(/\d+/g).map(Number); return { a: c, m: u === b ? 'Les deux nombres sont échangés. Le total est en bas de la fraction, et il se dit en second.' : v === b ? 'C\'est le nombre de chances de **ne pas** réussir. Relis le numérateur de la fraction.' : 'Le dénominateur donne déjà le total de tous les cas. Il n\'y a rien à y ajouter.' }; }).filter(() => a);
      }
      case 'Des chances au pourcentage': {
        const [a, b] = chances;
        return [...(b !== 100 ? [{ a: String(a), m: `Cela voudrait dire « $${a}$ chances sur $100$ ». Ici, le total est $${b}$ : cherche une fraction égale de dénominateur $100$.` }] : []), { a: dec(100 - 100 * a / b), m: 'C\'est le pourcentage de chances de **ne pas** réussir. Relis la question.' }, { a: dec(a / b), m: 'C\'est bien la probabilité, mais en écriture décimale. Combien cela fait-il sur $100$ ?' }, ...(b !== 10 ? [{ a: String(10 * a), m: `As-tu multiplié par $10$ ? Par combien faut-il multiplier $${b}$ pour arriver à $100$ ?` }] : [])];
      }
      case 'Des chances à l\'écriture décimale': {
        const [a, b] = chances;
        return [{ a: dec((b - a) / b), m: 'C\'est la probabilité de **ne pas** réussir. Relis la question.' }, { a: [`${a},${b}`, dec(a / 10), dec(a / 100)], m: `Écris d'abord la fraction, puis divise $${a}$ par $${b}$, ou cherche une fraction égale de dénominateur $10$ ou $100$.` }, { a: dec(100 * a / b), m: 'C\'est le pourcentage. En écriture décimale, une probabilité est comprise entre $0$ et $1$.' }];
      }
      case 'Des chances à la fraction': {
        const [a, b] = chances;
        return [{ a: x(b - a, b), m: 'C\'est la probabilité de **ne pas** réussir. Relis la question.' }, { a: x(a, a + b), m: `Le deuxième nombre, $${b}$, est déjà le total de tous les cas. Il ne faut rien y ajouter.` }, { a: x(a, b - a), m: `Au dénominateur, on met le total de tous les cas : $${b}$.` }];
      }
      case 'Probabilité d\'obtenir une face': case 'Probabilité avec un dé': {
        const n = /six faces/.test(s) ? 6 : +s.match(/à (\d+) faces/)[1], f = +s.match(/(?:la face |obtenir \$)(\d+)/)[1];
        return [...(f > 1 ? [{ a: x(f, n), m: `$${f}$ est le numéro écrit sur la face, pas le nombre de faces qui conviennent.` }, { a: x(1, f), m: `$${f}$ est le numéro de la face. En bas de la fraction, on compte toutes les faces du dé.` }] : []), { a: '1/2', m: 'Est-ce une chance sur deux, « obtenir cette face ou non » ? Compte plutôt toutes les faces du dé.' }, { a: x(n - 1, n), m: AUTRES }, { a: x(1, n - 1), m: 'La face demandée fait aussi partie des issues : compte **toutes** les faces en bas de la fraction.' }, { a: '1/6', m: 'C\'est la probabilité avec un dé ordinaire. Combien de faces ce dé a-t-il ?' }];
      }
      case 'Une probabilité est comprise entre 0 et 1': return [{ a: /^\$?[-−]/, m: 'Ce nombre est négatif. Même un événement impossible a une probabilité égale à $0$, pas moins.' }, { a: /\d/, m: 'Ce nombre est plus grand que $1$. Or $1$ correspond à un événement certain : on ne peut pas faire mieux.' }];
      case 'Probabilité dans une urne': case 'Probabilité de « ne pas obtenir »': case 'Modifier le contenu d\'une urne': {
        const B = boules(s.split(/On tire|Avant le/)[0]), n = somme(B.map((b) => b[0])), c = s.match(/boule ([a-zé]+) \?/)[1], k = B.find((b) => b[1] === c)[0];
        if (/^Prob.*urne/.test(t)) return [{ a: x(n - k, n), m: AUTRES }, { a: x(k, n - k), m: RESTE }, { a: B.filter((b) => b[1] !== c).map((b) => x(b[0], n)), m: 'C\'est la probabilité d\'une autre couleur. Relis la couleur demandée.' }, { a: x(1, B.length), m: COULEURS }, ...(k > 1 ? [{ a: x(1, n), m: UNE }] : []), { a: String(k), m: NOMBRE }];
        if (/ne pas/.test(t)) return [{ a: x(k, n), m: 'C\'est la probabilité de tirer cette couleur. On demande de **ne pas** la tirer : quelles boules conviennent ?' }, { a: x(n - k, k), m: RESTE }, { a: String(n - k), m: NOMBRE }, ...(B.length > 2 ? [{ a: B.filter((b) => b[1] !== c).map((b) => x(b[0], n)), m: 'N\'as-tu compté qu\'une seule couleur ? Deux couleurs conviennent ici.' }, { a: '2/3', m: COULEURS }] : [{ a: '1/2', m: COULEURS }])];
        const [, r, d] = s.match(/retire (\d+) boules? ([a-zé]+)/), m = +r, meme = d.replace(/s$/, '') === c, f = meme ? k - m : k;
        return [{ a: x(k, n), m: 'C\'est la probabilité **avant** le retrait. Écris d\'abord le nouveau contenu de l\'urne.' }, ...(meme ? [{ a: x(k, n - m), m: 'Le nouveau total est juste. Mais des boules de cette couleur sont parties : combien en reste-t-il ?' }, { a: x(k - m, n), m: 'Le nombre de boules de cette couleur est juste. Mais le total a changé lui aussi : recompte-le.' }] : [{ a: x(k - m, n - m), m: 'Le nouveau total est juste. Mais de quelle couleur sont les boules retirées ?' }]), { a: x(n - m - f, n - m), m: AUTRES }, { a: x(f, n - m - f), m: RESTE }, { a: String(f), m: NOMBRE }];
      }
      case 'Probabilité avec une roue de loterie': {
        const n = +s.match(/en (\d+) secteurs/)[1], [a, b] = String(q.answer).split('/').map(Number), k = a * n / b;
        return [{ a: x(n - k, n), m: AUTRES }, { a: x(k, n - k), m: 'As-tu comparé cette couleur aux autres secteurs seulement ? En bas de la fraction, on compte **tous** les secteurs.' }, { a: ['1/2', '1/3', '1/4'], m: 'As-tu compté les couleurs ? Compte plutôt les secteurs : ce sont eux qui ont tous la même chance.' }, ...(k > 1 ? [{ a: x(1, n), m: 'C\'est la probabilité d\'un seul secteur. Combien de secteurs sont de cette couleur ?' }] : []), { a: String(k), m: 'C\'est un nombre de secteurs. Divise-le par le nombre total de secteurs.' }];
      }
      case 'Probabilité d\'un événement avec un dé': {
        const n = +s.match(/à (\d+) faces/)[1], e = s.match(/« (.*?) »/)[1], k = faces(e, n).length, m = +(e.match(/(\d+)$/) || [])[1];
        return [...(/égal/.test(e) ? [{ a: x(k - 1, n), m: `As-tu oublié le $${m}$ ? « Ou égal » : le nombre cité compte aussi.` }] : /strictement/.test(e) ? [{ a: x(k + 1, n), m: `As-tu compté le $${m}$ ? « Strictement » : le nombre cité ne compte pas.` }] : /le nombre/.test(e) ? [{ a: x(m, n), m: `$${m}$ est le numéro de la face, pas le nombre de faces qui conviennent.` }] : /multiple/.test(e) ? [{ a: x(m, n), m: `$${m}$ est le nombre dont on cherche les multiples. Écris la liste de ces multiples jusqu'à $${n}$, puis compte-les.` }] : []), { a: x(n - k, n), m: AUTRES }, { a: x(k, n - k), m: RESTE }, ...(k > 1 ? [{ a: x(1, n), m: UNE }] : []), { a: String(k), m: NOMBRE }, { a: '1/2', m: MOITIE }];
      }
      case 'Probabilité en écriture décimale': {
        const [n, k] = o.nombres(s);
        return [{ a: dec((n - k) / n), m: AUTRES }, { a: dec(100 * k / n), m: 'C\'est le pourcentage. En écriture décimale, une probabilité est comprise entre $0$ et $1$.' }, { a: [dec(k / 100), dec(k / 10), `${k},${n}`], m: `Écris d'abord la fraction, puis divise $${k}$ par le nombre total, $${n}$.` }, { a: '0,5', m: MOITIE }, { a: String(k), m: NOMBRE }];
      }
      case 'Placer un événement sur l\'échelle des probabilités': return [{ a: /^0/, m: CATEGORIE.I }, { a: /^1 :/, m: CATEGORIE.C }, { a: /^1\/2/, m: '« Une chance sur deux » veut dire qu\'exactement la moitié des boules conviennent. Compte-les, puis compare à la moitié du total.' }, { a: /^Entre 0/, m: '« Peu probable » veut dire que moins de la moitié des boules conviennent. Compte celles qui réalisent l\'événement.' }, { a: /^Entre 1/, m: 'Entre $\\dfrac{1}{2}$ et $1$, plus de la moitié des boules conviennent. Compte celles qui réalisent l\'événement.' }];
      case 'Trouver l\'erreur : probabilité': return [{ a: ['1', '2', '3'].filter((v) => v !== String(q.answer)), m: 'Reprends chaque ligne dans l\'ordre et vérifie-la avec le contenu du sac. Tout ce qui précède la première ligne fausse doit être juste.' }];
      case 'Corriger l\'erreur : probabilité': {
        const F = o.fractions(s), [u, v] = F[F.length - 1], N = [...s.split('On tire')[0].matchAll(/\$(\d+)\$/g)].map((m) => +m[1]);
        if (/numérotés/.test(s)) return [{ a: x(u, v), m: COPIE }, { a: x(v - u - 1, v), m: AUTRES }];
        return [{ a: x(u, v), m: COPIE }, { a: x(N[1], somme(N)), m: 'C\'est la probabilité d\'obtenir une bleue. On demande une rouge.' }, { a: x(1, N.length), m: COULEURS }];
      }
      case 'Comparer deux probabilités': {
        const [a, b, c, d] = [...s.matchAll(/(\d+) boules?/g)].map((m) => +m[1]), plus = a > c ? 'Urne A' : a < c ? 'Urne B' : '';
        return [{ a: /deux/, m: 'Les deux fractions sont-elles vraiment égales ? Écris-les avec le même dénominateur, puis compare.' }, ...['Urne A', 'Urne B'].map((u) => ({ a: u, m: u === plus ? 'Cette urne a le plus de boules rouges, mais ce n\'est pas ce nombre qui compte. Compare la **part** de rouges dans chaque urne.' : (u === 'Urne A' ? a + b < c + d : c + d < a + b) ? 'Moins de boules en tout ne suffit pas. Écris la fraction de boules rouges dans chaque urne, puis compare.' : 'Écris la fraction de boules rouges dans chaque urne, avec le même dénominateur, puis compare.' }))];
      }
      case 'Roue de loterie à secteurs inégaux': {
        const A = [...s.matchAll(/>(\d+)°</g)].map((m) => +m[1]), [a, b] = String(q.answer).split('/').map(Number), g = 360 * a / b;
        return [{ a: x(360 - g, 360), m: 'C\'est la probabilité de toutes les autres couleurs réunies. Relis la couleur demandée.' }, { a: x(1, A.length), m: 'As-tu compté les couleurs ? Les secteurs n\'ont pas la même taille : utilise les angles.' }, { a: x(g, 100), m: 'As-tu divisé par $100$ ? Un tour complet mesure $360^\\circ$.' }, { a: x(g, 180), m: 'As-tu divisé par $180$ ? C\'est un demi-tour : un tour complet mesure $360^\\circ$.' }, { a: x(g, 360 - g), m: 'As-tu divisé par l\'angle des autres secteurs ? En bas, on met le tour complet.' }, { a: String(g), m: 'C\'est l\'angle du secteur. Quelle fraction du tour complet représente-t-il ?' }, { a: A.filter((v) => v !== g).map((v) => x(v, 360)), m: 'C\'est la probabilité d\'une autre couleur. Relis la couleur demandée.' }];
      }
      case 'Probabilité avec des lettres': {
        const w = s.match(/\*\*([A-Z]+)\*\*/)[1], [a, b] = String(q.answer).split('/').map(Number), n = w.length, k = a * n / b, d = new Set(w).size, l = (s.match(/la lettre ([A-Z])/) || [])[1];
        const V = new Set([...w].filter((c) => 'AEIOUY'.includes(c))).size, e = l ? 1 : /voyelle \?/.test(s) ? V : d - V;
        return [...(e < k ? [{ a: [x(e, d), x(e, n), x(k, d)], m: 'As-tu compté une seule fois une lettre répétée ? Chaque carton compte, même si deux cartons portent la même lettre.' }] : []), { a: x(n - k, n), m: AUTRES }, { a: x(k, n - k), m: RESTE }, { a: x(l ? 1 : k, 26), m: 'Il y a $26$ lettres dans l\'alphabet, mais on ne tire que les cartons de ce mot. Combien y en a-t-il ?' }, { a: String(k), m: NOMBRE }];
      }
      case 'Retrouver la composition d\'une urne': {
        const r = boules(s)[0][0], [[p, d]] = o.fractions(s), n = r * d / p;
        return [{ a: String(n), m: 'C\'est le nombre **total** de boules. Combien d\'entre elles sont bleues ?' }, { a: String(d - p), m: 'C\'est le nombre de **parts** bleues. Combien de boules y a-t-il dans une part ?' }, { a: String(r * d), m: `Les $${r}$ boules rouges ne forment pas une seule part, mais $${p}$. Calcule d'abord une part.` }, { a: String(d), m: 'Le dénominateur donne le nombre de parts, pas le nombre de boules.' }].filter((l) => p > 1 || !/une seule part/.test(l.m));
      }
      case 'Fréquence observée': {
        const [N, c] = [...s.replace(/dé à \S+ faces|le 6 (?=\d)|le 1 (?=\d)|le nombre \d/g, ' ').matchAll(/(\d+) fois/g)].map((m) => +m[1]);
        return [{ a: String(c), m: 'C\'est le nombre de fois où le résultat est sorti. Pour la fréquence, divise-le par le nombre de lancers.' }, { a: dec((N - c) / N), m: 'C\'est la fréquence de tous les autres résultats. Relis la question.' }, ...(N !== 100 ? [{ a: [dec(c / 100), dec(c / 10)], m: `Divise par le nombre de lancers réellement faits : $${N}$.` }] : []), { a: dec(100 * c / N), m: 'C\'est la fréquence en pourcentage. On demande l\'écriture décimale, entre $0$ et $1$.' }, { a: ['0,5', '0,25', '0,17', '1/6'], m: 'Est-ce la probabilité ? La **fréquence** se calcule avec les résultats obtenus.' }];
      }
      case 'Ajouter des boules pour atteindre une probabilité': {
        const [r, b] = boules(s).map((l) => l[0]), [[p, d]] = o.fractions(s), f = b * p / (d - p);
        return [{ a: String(f), m: 'C\'est le nombre total de boules rouges qu\'il faut avoir. Combien y en a-t-il déjà dans l\'urne ?' }, ...(b > r && f !== b ? [{ a: String(b - r), m: 'Avec cet ajout, il y a autant de rouges que de bleues : la probabilité serait $\\dfrac{1}{2}$. Compare-la à celle qu\'on veut.' }] : []), { a: String(f + b), m: 'C\'est le nombre total de boules à la fin. On demande combien de rouges **ajouter**.' }];
      }
      case 'Fréquence observée et probabilité': {
        const N = +s.match(/(\d+) (?:fois|lancers)/)[1];
        return choix.map((c) => ({ a: c, m: `Avec $${c}$ succès sur $${N}$ essais, la fréquence serait $${c} \\div ${N} \\approx ${o.decimal(Number(c) / N, 2).replace(',', '{,}')}$. Est-ce proche de la probabilité d'un succès ?` }));
      }
      case 'Fréquence observée : peut-on conclure ?': {
        const [N, c] = [...s.matchAll(/(\d+) fois/g)].map((m) => +m[1]);
        return [{ a: /trop peu/, m: `Quand on fait **beaucoup** de lancers, on peut comparer la fréquence à la probabilité. Ici, il y a $${N}$ lancers.` }, { a: /probablement truqué/, m: N < 100 ? `Sur $${N}$ lancers seulement, un écart est normal : le hasard suffit à l'expliquer.` : 'Calcule la fréquence du $6$, puis compare-la à $\\dfrac{1}{6} \\approx 0{,}17$. L\'écart est-il vraiment grand ?' }, { a: /Rien|équilibré/, m: `Calcule la fréquence du $6$, c'est-à-dire $${c} \\div ${N}$, puis compare-la à $\\dfrac{1}{6} \\approx 0{,}17$. En est-elle vraiment proche ?` }];
      }
      case 'Tirage dans un sac': return [{ a: ['3/10', '1/5'], m: 'C\'est la probabilité d\'une autre couleur. Relis la couleur demandée.' }, { a: '1/3', m: COULEURS }, { a: '1', m: 'Tu as divisé les bleues par les autres billes. Et $1$ voudrait dire qu\'on tire une bleue à coup sûr !' }, { a: '5', m: NOMBRE }];
      case 'Roue de loterie': return [{ a: '1/2', m: 'As-tu compté tous les nombres pairs ? Il faut aussi que le nombre soit strictement supérieur à $3$.' }, { a: '5/8', m: 'As-tu compté tous les nombres supérieurs à $3$ ? Il faut aussi que le nombre soit pair.' }, { a: '3', m: NOMBRE }, { a: '3/5', m: RESTE }];
      case 'Regrouper deux séries': return [{ a: ['0,535', '0,54'], m: 'As-tu fait la moyenne des deux fréquences ? Les deux séries n\'ont pas le même nombre de lancers : additionne d\'abord les « pile », puis les lancers.' }, { a: ['0,46', '0,61'], m: 'C\'est la fréquence d\'une seule des deux séries. Regroupe d\'abord tous les lancers.' }, { a: '130', m: 'C\'est le nombre total de « pile ». Il reste à le diviser par le nombre total de lancers.' }, { a: '0,48', m: 'C\'est la fréquence de « face ». On demande celle de « pile ».' }, { a: '0,5', m: 'C\'est la probabilité. La **fréquence** se calcule avec les résultats obtenus.' }];
      default: return [];
    }
  };

  Object.assign(G, {
    fautes_6D2(q, o) { const F = erreurs(q, o); return q.options ? F : tri(F); },

    familles_6D2() {
      return {
        1: [
          () => { // compter des issues sur un dessin
            const EV = [['un jeton **carré**', (j) => j[1]], ['un jeton **rond**', (j) => !j[1]], ['un numéro **pair**', (j) => j[0] % 2 === 0], ['un numéro **impair**', (j) => j[0] % 2 === 1], ['un numéro **plus grand que $5$**', (j) => j[0] > 5]];
            const n = rnd(7, 12), i = rnd(0, 4), J = cherche(() => suite(n).map(() => [rnd(1, 9), rnd(0, 1) === 1]), (l) => { const c = EV.map((e) => l.filter(e[1]).length); return c.every((k) => k > 1 && k < n - 1 && 2 * k !== n) && new Set([c[0], c[1], c[2], c[3]]).size > 2; });
            const k = J.filter(EV[i][1]).length, e = EV[i][0];
            return exo({
              title: 'Compter les issues sur un dessin', skill: 'Calculer une probabilité simple',
              statement: `Ces jetons sont placés dans une boîte. On en tire un au hasard, en supposant qu'ils ont tous la même chance.${jetons(J)}Quelle est la probabilité de tirer ${e} ?${FRAC}`, answer: rep(k, n), acceptedAnswers: [`${k}/${n}`],
              hint1: 'Compte d\'abord tous les jetons, sans regarder leur forme ni leur numéro.', hint2: `Il y a $${n}$ jetons en tout. Combien réalisent l'événement ?`,
              solution: `Il y a $${n}$ jetons, donc $${n}$ issues qui ont la même chance.\n\n$${k}$ jetons réalisent l'événement « tirer ${e.split('**').join('')} ». La probabilité est $${quo(k, n)}$.`,
              fautes: tri([{ a: rep(n - k, n), m: AUTRES }, { a: rep(k, n - k), m: RESTE }, { a: '1/2', m: MOITIE }, { a: String(k), m: NOMBRE }, { a: rep(1, n), m: UNE }])
            });
          },
          () => { // lire l'échelle des probabilités
            const n = pick([4, 5, 5, 10, 10, 20]), k = cherche(() => rnd(1, n - 1), (v) => 2 * v !== n && (n < 20 || v % 2 === 1)), pc = pick([true, false]), v = pc ? 100 * k / n : k / n, u = pc ? 100 : 1;
            return exo({
              title: 'Lire une probabilité sur l\'échelle', skill: 'Placer une probabilité entre 0 et 1',
              statement: `Le point placé sur cette échelle montre la probabilité de gagner à un jeu.${echelle(n, k)}Quelle est cette probabilité, ${pc ? 'en pourcentage ?\n\n*Écrire seulement le nombre, sans le symbole %.*' : 'en écriture décimale ?'}`, answer: rep(v),
              hint1: 'En combien de parts égales l\'échelle est-elle partagée entre $0$ et $1$ ?', hint2: `Une part vaut $${frac(1, n)}$. Combien de parts y a-t-il entre $0$ et le point ?`,
              solution: `L'échelle est partagée en $${n}$ parts égales. Le point est à $${k}$ ${pl(k, 'part')} de $0$ : la probabilité est $${frac(k, n)}$.\n\n$$${frac(k, n)} = ${frac(100 * k / n, 100)} = ${pc ? `${100 * k / n}\\,\\%` : nb(v)}$$`,
              fautes: tri([{ a: rep(u - v), m: 'As-tu compté à partir de $1$ ? On compte les parts à partir de $0$, « impossible ».' }, ...(n !== 10 ? [{ a: pc ? [rep(10 * k), rep(k)] : rep(k / 10), m: 'Une part vaut-elle vraiment $1$ dixième ? Compte les parts entre $0$ et $1$.' }] : []), ...(k > 1 && !pc ? [{ a: String(k), m: 'C\'est le nombre de parts. Une probabilité est toujours comprise entre $0$ et $1$.' }] : []), { a: rep(pc ? v / 100 : 100 * v), m: pc ? 'C\'est bien la probabilité, mais en écriture décimale. On la demande en pourcentage.' : 'C\'est le pourcentage. On demande l\'écriture décimale, entre $0$ et $1$.' }])
            });
          },
          () => { // deux possibilités ne font pas une chance sur deux
            const but = rnd(-1, 1), F = melange(DEUX), B = F[0](but), autres = [-1, 0, 1].filter((v) => v !== but), S = melange([...autres, pick(autres)]);
            const mot = ['**moins** d\'une chance sur deux', '**exactement** une chance sur deux', '**plus** d\'une chance sur deux'][but + 1];
            const dit = ([, k, n, nom]) => `$${k}$ ${nom} sur $${n}$ ${k > 1 ? 'conviennent' : 'convient'}. Compare ce nombre à la moitié de $${n}$.`;
            return qcm({
              title: 'Deux possibilités, une chance sur deux ?', skill: 'Comparer des chances à une chance sur deux',
              statement: `${prenom().nom} étudie quatre situations. Chaque fois, il y a deux possibilités : réussir ou ne pas réussir. Dans laquelle a-t-on ${mot} de réussir ?`,
              bon: B[0], faux: S.map((v, i) => F[i + 1](v)).map((f) => [f[0], dit(f)]),
              hint1: 'Deux possibilités n\'ont pas toujours la même chance. Compte les issues favorables dans chaque situation.', hint2: 'Compare chaque fois le nombre d\'issues favorables à la moitié du nombre total d\'issues.',
              solution: `« Réussir ou ne pas réussir » ne veut pas dire « une chance sur deux » : on compte les issues.\n\nIci, $${B[1]}$ ${B[3]} sur $${B[2]}$ ${B[1] > 1 ? 'conviennent' : 'convient'}, et la moitié de $${B[2]}$ est $${B[2] / 2}$. On a donc ${mot} de réussir.`
            });
          }
        ],
        2: [
          () => { // construire une roue
            const [p, d, n, deja] = cherche(() => { const [u, v] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5]]), m = pick([8, 9, 10, 12, 15, 16, 18, 20].filter((z) => z % v === 0)), t = m * u / v; return [u, v, m, t > 2 && rnd(0, 1) ? rnd(1, t - 1) : 0]; },
              ([u, v, m, e]) => { const t = m * u / v; return ![u, v, m - t, u > 1 ? m / v - e : 0, u > 1 ? m / v : 0].includes(t - e); }), k = n * p / d;
            return exo({
              title: 'Une roue à compléter', skill: 'Retrouver un nombre d\'issues à partir d\'une probabilité',
              statement: `Cette roue est partagée en $${n}$ secteurs égaux.${deja ? ` $${deja}$ ${pl(deja, 'secteur est déjà colorié', 'secteurs sont déjà coloriés')} en bleu (lettre B).` : ''}${roue(n, deja, `Roue partagée en ${n} secteurs égaux. ${deja ? `${deja} ${pl(deja, 'secteur est colorié', 'secteurs sont coloriés')} en bleu, marqués B.` : 'Aucun secteur n\'est colorié.'}`)}On veut que la probabilité d'obtenir du bleu soit $${frac(p, d)}$. Combien de secteurs faut-il ${deja ? '**encore** ' : ''}colorier en bleu ?`, answer: String(k - deja),
              hint1: `Quel nombre de secteurs représente $${frac(p, d)}$ de la roue ?`, hint2: `Cherche la fraction égale à $${frac(p, d)}$ qui a pour dénominateur $${n}$.`,
              solution: `Les $${n}$ secteurs ont la même chance. On cherche une fraction égale à $${frac(p, d)}$ de dénominateur $${n}$ :\n$$${frac(p, d)} = \\frac{${p} \\times ${n / d}}{${d} \\times ${n / d}} = ${frac(k, n)}$$\n\nIl faut $${k}$ secteurs bleus${deja ? ` en tout. Il y en a déjà $${deja}$ : on en colorie encore $${k} - ${deja} = ${k - deja}$` : ''}.`,
              fautes: tri([...(deja ? [{ a: String(k), m: 'C\'est le nombre de secteurs bleus à la fin. Certains sont déjà coloriés : combien en manque-t-il ?' }] : []), ...(p > 1 ? [{ a: String(n / d - deja), m: `As-tu calculé une seule part, $${frac(1, d)}$ de la roue ? Il faut $${p}$ parts.` }] : []), { a: String(n - k), m: 'Ce sont les secteurs qui ne seront pas bleus à la fin. Relis la question.' }, { a: String(p), m: `$${frac(p, d)}$ veut dire « $${p}$ ${pl(p, 'secteur')} sur $${d}$ ». Mais cette roue a $${n}$ secteurs.` }])
            });
          },
          () => { // plusieurs écritures d'une même probabilité
            const [k, n] = cherche(() => { const m = pick([4, 5, 10, 20, 25, 50]); return [rnd(1, m - 1), m]; }, ([a, b]) => Math.abs(a / b - 0.5) > 0.04 && 100 * a / b !== a), p = k / n, c = 100 * p;
            const V = () => rnd(0, 1) === 1, dp = pick([k < 10 && n !== 10 ? k / 10 : k / 100, 1 - p]), cp = pick([k, 100 - c]), m = pick([2, 3, 4]), a = rnd(1, 5);
            const fini = (l) => l.some((e) => e.v) && l.some((e) => !e.v);
            const L5 = cherche(() => { const [v1, v2, v3, v4] = [V(), V(), V(), V()]; return [
              v1 ? { t: `$${nb(p)}$`, v: true, p: `$${k} \\div ${n} = ${nb(p)}$.` } : { t: `$${nb(dp)}$`, v: false, p: `$${k} \\div ${n} = ${nb(p)}$, et non $${nb(dp)}$.` },
              v2 ? { t: `$${nb(c)}\\,\\%$`, v: true, p: `$${frac(k, n)} = ${frac(c, 100)} = ${nb(c)}\\,\\%$.` } : { t: `$${nb(cp)}\\,\\%$`, v: false, p: `$${frac(k, n)} = ${frac(c, 100)}$ : cela fait $${nb(c)}\\,\\%$.` },
              v3 ? { t: `$${m * k}$ chances sur $${m * n}$`, v: true, p: `On multiplie en haut et en bas par $${m}$ : $${frac(m * k, m * n)} = ${frac(k, n)}$.` } : { t: `$${k + a}$ chances sur $${n + a}$`, v: false, p: `Ajouter $${a}$ en haut et en bas change la fraction : il faut multiplier par un même nombre.` },
              v4 ? { t: `$${frac(5 * k, 5 * n)}$`, v: true, p: `$${frac(5 * k, 5 * n)} = \\dfrac{${k} \\times 5}{${n} \\times 5} = ${frac(k, n)}$.` } : { t: `$${frac(k, n + k)}$`, v: false, p: `Le total est déjà $${n}$ : on ne lui ajoute pas les $${k}$ ${pl(k, 'chance')}.` }]; }, fini);
            return multi({
              titre: 'Une même probabilité, plusieurs écritures', competence: 'Écrire une probabilité sous plusieurs formes',
              sujet: `À un jeu, on a $${k}$ ${pl(k, 'chance')} sur $${n}$ de gagner.`, question: 'Quelles écritures sont égales à la probabilité de gagner ?', propositions: L5,
              indice: `Écris d'abord la fraction : $${k}$ ${pl(k, 'chance')} en haut, $${n}$ en bas.`, indice2: 'Cherche une fraction égale de dénominateur $100$ : elle donne le nombre décimal et le pourcentage.'
            });
          },
          () => { // le hasard n'a pas de mémoire
            const P = prenom(), m = rnd(3, 6), S = cherche(() => pick([
              () => { const [u, v] = melange(['pile', 'face']); return [`${P.nom} lance une pièce équilibrée. Elle vient de tomber $${m}$ fois de suite sur « ${u} ».`, `que la pièce tombe sur « ${v} »`, 1, 2, 'La pièce ne se souvient pas des lancers précédents. Elle a toujours deux faces, qui ont la même chance.', []]; },
              () => { const n = pick([6, 8, 10, 12]), f = rnd(1, n), oui = rnd(0, 1), z = n * rnd(2, 4); return [`${P.nom} lance un dé équilibré à $${n}$ faces, numérotées de $1$ à $${n}$. ${oui ? `Le $${f}$ vient de sortir $${m}$ fois de suite.` : `Le $${f}$ n'est pas sorti une seule fois en $${z}$ lancers.`}`, `d'obtenir un $${f}$`, 1, n, `Le dé ne se souvient pas des lancers précédents. Il a toujours $${n}$ faces, qui ont la même chance.`, [], oui ? m : z]; },
              () => { const [a, b] = cherche(() => [rnd(2, 9), rnd(4, 11)], ([u, v]) => u !== v && v > m + 1), g = rnd(0, 1); return [`Un sac contient $${a}$ jetons gagnants et $${b}$ jetons perdants. ${P.nom} tire un jeton au hasard, puis le **remet** dans le sac. Les $${m}$ premiers jetons tirés étaient tous perdants.`, `de tirer un jeton ${g ? 'gagnant' : 'perdant'}`, g ? a : b, a + b, `Chaque jeton tiré est remis : le sac contient toujours $${a}$ jetons gagnants sur $${a + b}$ jetons.`.replace(`$${a}$ jetons gagnants sur`, `$${g ? a : b}$ jetons ${g ? 'gagnants' : 'perdants'} sur`), [{ a: rep(g ? a : b - m, a + b - m), m: 'As-tu enlevé les jetons déjà tirés ? Relis l\'énoncé : chaque jeton est remis dans le sac.' }]]; },
              () => { const n = pick([8, 9, 10, 12]), k = cherche(() => rnd(2, n - 2), (v) => 2 * v !== n); return [`Une roue a $${n}$ secteurs égaux, dont $${k}$ sont bleus. ${P.nom} la fait tourner : le bleu vient de sortir $${m}$ fois de suite.`, 'd\'obtenir encore du bleu', k, n, `La roue ne se souvient pas des tours précédents. Elle a toujours $${k}$ secteurs bleus sur $${n}$.`, []]; }
            ].flatMap((f, i) => (i ? [f, f] : [f])))(), ([, , u, v, , , l = m]) => ![1 / (l + 1), l / (l + 1), 1 / l].some((z) => Math.abs(z - u / v) < 1e-9)), [txt, ev, k, n, dit, plus, long = m] = S;
            return exo({
              title: 'Après une longue série', skill: 'Savoir que le hasard n\'a pas de mémoire',
              statement: `${txt} Quelle est la probabilité ${ev} la fois suivante ?${FRAC}`, answer: rep(k, n), acceptedAnswers: [`${k}/${n}`],
              hint1: 'Les résultats déjà obtenus changent-ils quelque chose à la prochaine expérience ?', hint2: 'Oublie la série. Compte les issues favorables et toutes les issues, comme pour un premier essai.',
              solution: `${dit}\n\nLa probabilité est donc la même qu'au premier essai : $${quo(k, n)}$.`,
              fautes: tri([...plus, ...(n > 2 ? [{ a: rep(n - k, n), m: AUTRES }] : []), { a: '0', m: '$0$ voudrait dire que c\'est impossible. Qu\'est-ce qui l\'empêcherait ?' }, { a: '1', m: '$1$ voudrait dire que c\'est certain. Une série, même longue, n\'oblige pas le hasard.' }, ...(n > 2 ? [{ a: '1/2', m: MOITIE }] : []), { a: [rep(1, long + 1), rep(long, long + 1), rep(1, long)], m: 'As-tu utilisé la longueur de la série ? Elle ne change rien au prochain essai.' }])
            });
          }
        ],
        3: [
          () => { // calculer une fréquence à partir d'un diagramme
            const [N, pas] = pick([[20, 1], [25, 1], [40, 2], [50, 2], [50, 2]]), noms = ['rouge', 'bleu', 'vert', 'jaune'].slice(0, rnd(3, 4));
            const E = cherche(() => { const l = noms.slice(1).map(() => pas * rnd(2, Math.floor(N / pas / 2))); return [N - somme(l), ...l]; }, (l) => l.every((e) => e >= 2 * pas && e <= 12 * pas) && new Set(l).size === l.length && l.every((e) => 2 * e !== N)), i = cherche(() => rnd(0, noms.length - 1), (j) => E[j] * noms.length !== N), f = E[i] / N;
            return exo({
              title: 'Fréquence lue sur un diagramme', skill: 'Calculer une fréquence observée',
              statement: `On fait tourner plusieurs fois une roue de loterie. Ce diagramme montre combien de fois chaque couleur est sortie.${barres({ noms, valeurs: E, pas: pas === 1 ? 1 : 2, axe: 'Nombre de sorties' })}Quelle est la fréquence de la couleur **${noms[i]}** ?\n\n*Écrire un nombre décimal.*`, answer: rep(f),
              hint1: 'Combien de fois a-t-on fait tourner la roue en tout ?', hint2: `On additionne les hauteurs des barres : $${E.join(' + ')} = ${N}$ tours.`,
              solution: `Nombre total de tours : $${E.join(' + ')} = ${N}$.\n\nLa couleur ${noms[i]} est sortie $${E[i]}$ fois. Sa fréquence est $${frac(E[i], N)} = ${frac(100 * f, 100)} = ${nb(f)}$.`,
              fautes: tri([{ a: String(E[i]), m: 'C\'est le nombre de sorties de cette couleur. Divise-le par le nombre total de tours.' }, { a: E.filter((e, j) => j !== i).map((e) => rep(e / N)), m: 'C\'est la fréquence d\'une autre couleur. Relis la couleur demandée.' }, { a: rep((N - E[i]) / N), m: 'C\'est la fréquence de toutes les autres couleurs réunies. Relis la question.' }, { a: rep(E[i] / 100), m: 'As-tu divisé par $100$ ? Additionne les hauteurs des barres pour trouver le nombre de tours.' }, { a: rep(E[i], N - E[i]), m: 'As-tu divisé par le nombre de sorties des autres couleurs ? On divise par le nombre **total** de tours.' }, { a: [rep(1, noms.length), '0,33'], m: 'As-tu compté les couleurs ? La fréquence se calcule avec les résultats obtenus.' }])
            });
          },
          () => { // deux étapes : lire un tableau à double entrée
            const [m, n] = pick([[3, 3], [3, 4], [4, 4], [3, 5], [4, 5]]), fois = rnd(0, 1), op = (a, b) => (fois ? a * b : a + b), cas = suite(m).flatMap((i) => suite(n).map((j) => op(i + 1, j + 1))), d = new Set(cas).size;
            const [ty, u] = cherche(() => [rnd(0, 2), rnd(2, fois ? 14 : m + n)], ([a, v]) => { const l = cas.filter((z) => (a === 0 ? z === v : a === 1 ? z >= v : z < v)), c = l.length; return new Set(l).size * m * n !== c * d && cas.includes(v) && c > 1 && c < m * n - 1 && 2 * c !== m * n && c !== v; });
            const k = cas.filter((z) => (ty === 0 ? z === u : ty === 1 ? z >= u : z < u)).length, e = [`égal à $${u}$`, `supérieur ou égal à $${u}$`, `strictement inférieur à $${u}$`][ty], nom = fois ? 'produit' : 'somme', eg = cas.filter((z) => z === u).length, ac = fois ? e : e.replace('égal ', 'égale ').replace('supérieur ', 'supérieure ').replace('inférieur ', 'inférieure ');
            return exo({
              title: 'Deux roues et un tableau', skill: 'Compter les issues d\'une expérience en deux étapes',
              statement: `La première roue a $${m}$ secteurs égaux, numérotés de $1$ à $${m}$. La deuxième a $${n}$ secteurs égaux, numérotés de $1$ à $${n}$. On fait tourner les deux roues, puis on ${fois ? '**multiplie**' : '**ajoute**'} les deux nombres. Le tableau donne tous les résultats.\n\n${tableau([[fois ? '$\\times$' : '$+$', ...suite(n).map((j) => `$${j + 1}$`)], ...suite(m).map((i) => [`$${i + 1}$`, ...suite(n).map((j) => `$${op(i + 1, j + 1)}$`)])])}\n\nQuelle est la probabilité d'obtenir ${fois ? 'un' : 'une'} ${nom} ${ac} ?${FRAC}`, answer: rep(k, m * n), acceptedAnswers: [`${k}/${m * n}`],
              hint1: 'Chaque case du tableau est une issue. Ont-elles toutes la même chance ?', hint2: `Il y a $${m} \\times ${n} = ${m * n}$ cases. Compte celles qui conviennent, même si le même nombre revient.`,
              solution: `Les secteurs de chaque roue sont égaux : les $${m} \\times ${n} = ${m * n}$ cases ont la même chance.\n\nOn compte $${k}$ cases où ${fois ? 'le produit' : 'la somme'} est ${ac}. La probabilité est $${quo(k, m * n)}$.`,
              fautes: tri([{ a: rep(new Set(cas.filter((z) => (ty === 0 ? z === u : ty === 1 ? z >= u : z < u))).size, d), m: `As-tu compté chaque résultat une seule fois ? Certains résultats occupent plusieurs cases : ils ont plus de chances de sortir.` }, ...(ty === 1 ? [{ a: rep(k - eg, m * n), m: `As-tu oublié les cases où l'on obtient $${u}$ ? « Supérieur ou égal » : elles comptent aussi.` }] : ty === 2 ? [{ a: rep(k + eg, m * n), m: `As-tu compté les cases où l'on obtient $${u}$ ? « Strictement » : elles ne comptent pas.` }] : []), { a: rep(m * n - k, m * n), m: AUTRES }, { a: rep(k, m + n), m: `As-tu ajouté les nombres de secteurs, $${m} + ${n}$ ? Compte plutôt les cases du tableau.` }, { a: rep(1, m * n), m: 'C\'est la probabilité d\'une seule case. Combien de cases conviennent ?' }, { a: String(k), m: 'C\'est le nombre de cases qui conviennent. Divise-le par le nombre total de cases.' }])
            });
          },
          () => { // du résultat d'une longue série au contenu du sac
            const NOMS = [['rouge', 'rouges'], ['bleue', 'bleues'], ['verte', 'vertes']], dit = (c) => liste(c.map((k, i) => `$${k}$ ${NOMS[i][k > 1 ? 1 : 0]}`)), N = pick([1000, 2000, 3000]);
            const loin = (u, v) => Math.max(...u.map((k, i) => Math.abs(k / somme(u) - v[i] / somme(v)))) >= 0.14;
            const sac = () => { const n = pick([5, 6, 8, 10]), a = rnd(1, n - 2), b = rnd(1, n - a - 1); return [a, b, n - a - b]; };
            const c = cherche(sac, (l) => new Set(l).size > 1), n = somme(c), B = cherche(() => { const [a, b] = [0, 1].map((i) => Math.round(N * (c[i] / n + rnd(-12, 12) / 1000))); return [a, b, N - a - b]; }, (l) => l.every((v, i) => v % 10 && Math.abs(v / N - c[i] / n) < 0.02));
            const F = []; let g = 0; while (F.length < 3 && g++ < 2000) { const l = g < 40 ? melange(c) : sac(); if (loin(l, c) && F.every((f) => loin(f, l))) F.push(l); }
            const pire = (l) => suite(3).sort((i, j) => Math.abs(l[j] / somme(l) - B[j] / N) - Math.abs(l[i] / somme(l) - B[i] / N))[0];
            return qcm({
              title: 'Quel sac a servi ?', skill: 'Comparer des fréquences à des probabilités',
              statement: `On a tiré une boule au hasard dans un sac, noté sa couleur, puis **remis** la boule. On a recommencé $${nb(N)}$ fois.\n\n${tableau([['Couleur', 'rouge', 'bleue', 'verte'], ['Sorties', ...B.map((v) => `$${nb(v)}$`)]])}\n\nQuel est le contenu **le plus vraisemblable** de ce sac ?`, bon: dit(c),
              faux: F.map((l) => { const i = pire(l), k = l[i]; return [dit(l), `Avec ce sac, ${NOMS[i][0] === 'rouge' ? 'les rouges sortiraient' : NOMS[i][0] === 'bleue' ? 'les bleues sortiraient' : 'les vertes sortiraient'} avec une fréquence proche de $${frac(k, somme(l))}$, soit environ $${nb(Math.round(N * k / somme(l) / 10) * 10)}$ fois. Compare au tableau.`]; }),
              hint1: 'Sur autant de tirages, la fréquence de chaque couleur est proche de sa probabilité.', hint2: `Pour chaque sac, calcule la probabilité de tirer une rouge, puis le nombre de rouges attendu sur $${nb(N)}$ tirages.`,
              solution: `Sur $${nb(N)}$ tirages, les fréquences doivent être proches des probabilités.\n\nAvec ${dit(c)}, soit $${n}$ boules, on attend environ ${liste(c.map((k, i) => `$${nb(Math.round(N * k / n))}$ ${NOMS[i][1]}`))}. C'est très proche du tableau.\n\nLes autres sacs donneraient des résultats bien différents. Ce n'est pas une certitude, mais c'est de loin le plus vraisemblable.`
            });
          }
        ],
        4: [
          () => { // prévoir le bénéfice d'un stand
            const [n, k, J, m, l] = cherche(() => { const a = pick([8, 10, 12, 20]); return [a, rnd(1, 4), a * rnd(3, 15), pick([1, 2]), rnd(3, 9)]; }, ([a, b, c, d, e]) => { const w = c * b / a, g = c * d - w * e; return c >= 60 && c <= 240 && e > 2 * d && g >= 20 && new Set([c * d, w * e, w, g, c * d - w, c * d - b * e, (c - w) * d - w * e]).size === 7; });
            const w = J * k / n, g = J * m - w * l;
            return exo({
              title: 'Défi : le stand de la kermesse', skill: 'Prévoir un résultat avec une probabilité',
              statement: `Pour financer un voyage, une classe tient un stand avec une roue à $${n}$ secteurs égaux, dont $${k}$ ${pl(k, 'gagnant')}. Une partie coûte $${m}$ €. Chaque lot gagné coûte $${l}$ € à la classe.\n\nLa classe prévoit $${J}$ parties, et suppose que la fréquence des parties gagnées sera égale à la probabilité de gagner. Quel bénéfice, en euros, peut-elle prévoir ?`, answer: String(g),
              hint1: 'Combien de parties gagnées peut-on prévoir ? Combien coûteront les lots ?', hint2: `La probabilité de gagner est $${frac(k, n)}$ : on prévoit $${w}$ parties gagnées.`,
              solution: `**Parties gagnées.** La probabilité de gagner est $${frac(k, n)}$. Sur $${J}$ parties, on prévoit $${J} \\div ${n}${k > 1 ? ` \\times ${k}` : ''} = ${w}$ lots.\n\n**Argent dépensé.** $${w} \\times ${l} = ${w * l}$ €.\n\n**Argent reçu.** $${J} \\times ${m} = ${J * m}$ €.\n\nLe bénéfice prévu est $${J * m} - ${w * l} = ${g}$ €. Ce jour-là, le hasard peut donner un peu plus ou un peu moins.`,
              fautes: tri([{ a: String(J * m), m: 'C\'est l\'argent reçu. Il faut encore enlever le prix des lots.' }, { a: String(w * l), m: 'C\'est le prix de tous les lots. Le bénéfice est ce qui reste une fois les lots payés.' }, { a: String(w), m: 'C\'est le nombre de parties gagnées que l\'on peut prévoir. Combien coûtent ces lots ?' }, { a: String(J * m - k * l), m: `As-tu compté seulement $${k}$ ${pl(k, 'lot')} ? C'est le nombre de secteurs gagnants, pas le nombre de parties gagnées.` }, { a: String(J * m - w), m: `As-tu enlevé $1$ € par lot ? Chaque lot coûte $${l}$ €.` }, { a: String((J - w) * m - w * l), m: 'Les joueurs qui gagnent ont payé leur partie, eux aussi. Compte toutes les parties.' }])
            });
          },
          () => { // sac mystère : le total est un multiple de deux dénominateurs
            const [a, b, c, d] = pick([[1, 4, 1, 3], [1, 2, 1, 3], [2, 5, 1, 4], [1, 6, 1, 4], [3, 8, 1, 6], [1, 2, 2, 5], [1, 3, 2, 5], [3, 4, 1, 6], [2, 3, 1, 4], [1, 5, 1, 2]]), M = b * d / G.gcd(b, d), n = M * rnd(M < 13 ? 2 : 1, M < 13 ? 5 : 3), lo = n - rnd(2, Math.min(M - 2, 12)), hi = cherche(() => n + rnd(1, Math.min(M - 2, 12)), (h) => h < lo + M);
            const r = n * a / b, e = n * c / d, v = n - r - e;
            return exo({
              title: 'Défi : le sac mystère', skill: 'Retrouver le contenu d\'un sac à partir de probabilités',
              statement: `Un sac contient entre $${lo}$ et $${hi}$ boules : des rouges, des bleues et des vertes. On tire une boule au hasard. La probabilité de tirer une rouge est $${frac(a, b)}$, et celle de tirer une bleue est $${frac(c, d)}$. Combien le sac contient-il de boules **vertes** ?`, answer: String(v),
              hint1: `Pour que $${frac(a, b)}$ des boules soient rouges, le nombre total de boules doit être un multiple de $${b}$. Et pour les bleues ?`, hint2: `Le total est un multiple de $${b}$ et de $${d}$, compris entre $${lo}$ et $${hi}$. C'est $${n}$.`,
              solution: `On ne peut pas couper une boule : le nombre total est à la fois un multiple de $${b}$ et un multiple de $${d}$. Entre $${lo}$ et $${hi}$, un seul nombre convient : $${n}$.\n\nRouges : $${frac(a, b)} \\times ${n} = ${r}$. Bleues : $${frac(c, d)} \\times ${n} = ${e}$.\n\nVertes : $${n} - ${r} - ${e} = ${v}$.`,
              fautes: tri([{ a: String(n), m: 'C\'est le nombre total de boules. Combien d\'entre elles sont vertes ?' }, { a: [String(r), String(e)], m: 'C\'est le nombre de boules d\'une autre couleur. Relis la question.' }, { a: String(r + e), m: 'Ce sont les rouges et les bleues réunies. Il reste à trouver les vertes.' }, { a: [String(n - r), String(n - e)], m: 'Tu as enlevé une seule couleur du total. Il y a des rouges **et** des bleues.' }])
            });
          },
          () => { // nombre à deux chiffres formé par deux tirages
            const cartons = () => melange(suite(9).map((i) => i + 1)).slice(0, rnd(3, 4)).sort((u, v) => u - v), tous = (d, u) => d.flatMap((a) => u.map((b) => 10 * a + b));
            const EV = [['un nombre pair', (z) => z % 2 === 0], ['un nombre impair', (z) => z % 2 === 1], ['un multiple de $3$', (z) => z % 3 === 0], ...[35, 45, 55, 65].map((s) => [`un nombre plus grand que $${s}$`, (z) => z > s]), ['un nombre dont le chiffre des unités est plus grand que celui des dizaines', (z) => z % 10 > Math.floor(z / 10)]];
            const [D, U, [e, f]] = cherche(() => [cartons(), cartons(), pick(EV)], ([d, u, ev]) => { const X = tous(d, u), v = X.filter(ev[1]).length; return X.length > 9 && v > 1 && v < X.length - 1 && 2 * v !== X.length; });
            const n = D.length * U.length, F = tous(D, U).filter(f), k = F.length;
            return exo({
              title: 'Défi : un nombre tiré en deux fois', skill: 'Recenser les issues d\'une expérience en deux étapes',
              statement: `On forme un nombre à deux chiffres. On tire au hasard le chiffre des **dizaines** parmi les cartons ${liste(D.map((v) => `$${v}$`))}, puis le chiffre des **unités** parmi les cartons ${liste(U.map((v) => `$${v}$`))}.\n\nQuelle est la probabilité d'obtenir ${e} ?${FRAC}`, answer: rep(k, n), acceptedAnswers: [`${k}/${n}`],
              hint1: 'Range tous les nombres possibles dans un tableau : une ligne par dizaine, une colonne par unité.', hint2: `Le tableau a $${D.length}$ lignes et $${U.length}$ colonnes. Entoure les nombres qui conviennent.`,
              solution: `On range tous les nombres possibles dans un tableau :\n\n${tableau([['', ...U.map((u) => `$${u}$`)], ...D.map((p) => [`$${p}$`, ...U.map((u) => (f(10 * p + u) ? `**$${10 * p + u}$**` : `$${10 * p + u}$`))])])}\n\nLes $${D.length} \\times ${U.length} = ${n}$ cases ont la même chance. $${k}$ conviennent : ${liste(F.map((z) => `$${z}$`))}.\n\nLa probabilité est $${quo(k, n)}$.`,
              fautes: tri([{ a: rep(n - k, n), m: AUTRES }, { a: rep(k, D.length + U.length), m: `As-tu ajouté les nombres de cartons ? Chaque dizaine peut aller avec chacune des unités : compte les nombres que l'on peut former.` }, { a: rep(k, n - k), m: RESTE }, { a: String(k), m: NOMBRE }, { a: rep(1, n), m: 'C\'est la probabilité d\'obtenir un nombre précis. Combien de nombres conviennent ?' }, { a: '1/2', m: MOITIE }])
            });
          },
          () => { // ce qu'une courte série permet de dire
            const n = pick([4, 5, 6, 8, 10]), f = rnd(1, n), N = pick([20, 25, 40, 50]), haut = rnd(0, 1), c = cherche(() => rnd(1, N / 2 - 1), (v) => { const e = v / N - 1 / n; return (haut ? e > 0 : e < 0) && Math.abs(e) >= 0.05 && Math.abs(e) < 0.17 && v !== n; }), q = c / N, J = 60 * n;
            const V = () => rnd(0, 1) === 1, le = `le $${f}$`;
            const P = cherche(() => { const [v1, v2, v3, v4, v5] = [V(), V(), V(), V() || Math.abs(J * q - 60) < 20, V()], sens = v2 === !!haut; return [
              { t: `La fréquence du $${f}$ est $${nb(v1 ? q : pick([c / 100, (N - c) / N]))}$.`, v: v1, p: `$${c} \\div ${N} = ${nb(q)}$.` },
              { t: `La fréquence du $${f}$ est plus ${sens ? 'grande' : 'petite'} que sa probabilité.`, v: v2, p: `La probabilité est $${frac(1, n)}${n === 6 ? ' \\approx 0{,}17' : n === 8 ? ' = 0{,}125' : ` = ${nb(1 / n)}`}$, et la fréquence $${nb(q)}$.` },
              { t: v3 ? `Au lancer suivant, ${le} a toujours une chance sur $${n}$ de sortir.` : `Au lancer suivant, ${le} a ${haut ? 'moins' : 'plus'} d'une chance sur $${n}$ de sortir.`, v: v3, p: 'Le dé ne se souvient pas des lancers précédents : la probabilité ne change pas.' },
              { t: `Sur $${J}$ nouveaux lancers, on peut s'attendre à environ $${nb(v4 ? 60 : Math.round(J * q))}$ fois ${le}.`, v: v4, p: `Le dé est équilibré : sur beaucoup de lancers, la fréquence est proche de $${frac(1, n)}$, et $${J} \\div ${n} = 60$.` },
              { t: v5 ? `En $${n}$ lancers, il est possible de ne jamais obtenir ${le}.` : `En $${n}$ lancers, on est certain d'obtenir au moins une fois ${le}.`, v: v5, p: `« Une chance sur $${n}$ » ne veut pas dire « une fois tous les $${n}$ lancers » : rien n'est garanti.` }]; },
            (l) => { const j = l.filter((x) => x.v).length; return j > 0 && j < 4 && !(l[0].t === `La fréquence du $${f}$ est $${nb(q)}$.` && !l[0].v); });
            return multi({
              titre: 'Défi : que dit cette série de lancers ?', competence: 'Distinguer fréquence et probabilité',
              sujet: `On lance $${N}$ fois un dé **équilibré** à $${n}$ faces, numérotées de $1$ à $${n}$. Le $${f}$ sort $${c}$ fois.`, propositions: P,
              indice: 'La fréquence se calcule avec les résultats obtenus. La probabilité dépend seulement du dé.', indice2: `La probabilité d'obtenir le $${f}$ est $${frac(1, n)}$ à chaque lancer, quels que soient les résultats précédents.`
            });
          }
        ]
      };
    }
  });
})();

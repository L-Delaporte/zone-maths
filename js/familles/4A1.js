/**
 * 4A1 (4e, variables et instructions conditionnelles avec Scratch) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant, par exécution des scripts affichés : scripts/tests/familles/4A1.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, nb, par, rep, exo, qcm, multi, tableau, programme } = G.atelier;
  const { C, fig, rect, polygone, ligne, cercle, fleche, T } = G.atelierFigures;
  const scratch = (...l) => programme(l.flat(), 'scratch');
  /** Texte d'un énoncé sans figure ni mise en forme, crochets et parenthèses compris ; la multiplication devient × */
  const lire = (s) => s.replace(/<svg[\s\S]*?<\/svg>|<\/?[a-z][^>]*>/g, ' ').replace(/\*\*/g, '').replace(/ \* /g, ' × ').replace(/[$[\]()`]/g, '').replace(/\s+/g, ' ');

  // ------------------------------------------------------------------ opérations et conditions : texte, calcul et phrase viennent du même objet
  const OPS = {
    '+': { t: (k) => `n + ${k}`, f: (x, k) => x + k, m: (x, k) => `${x} + ${k}` },
    '-': { t: (k) => `n - ${k}`, f: (x, k) => x - k, m: (x, k) => `${x} - ${k}` },
    '*': { t: (k) => `n * ${k}`, f: (x, k) => x * k, m: (x, k) => `${par(x)} \\times ${k}` }
  };
  const op = (s, k) => ({ s, k, t: OPS[s].t(k), f: (x) => OPS[s].f(x, k), m: (x) => OPS[s].m(x, k) });
  const vrai = (x, s, l) => (s === '>' ? x > l : x < l);
  const joli = (t) => t.replace('*', '×').replace(' - ', ' − ');

  /** Erreurs prévues [nombre, message] : sans la bonne réponse, sans message vide, un seul message par nombre */
  const prevues = (bon, l) => l.filter(([a, m], i) => m && a !== bon && l.findIndex((y) => y[1] && y[0] === a) === i).map(([a, m]) => ({ a: rep(a), m }));

  /** Organigramme à une question ; oui à gauche si g est vrai. Les deux cases portent un calcul fait sur n */
  const organigramme = (s, l, oui, non, g) => {
    const gris = { c: C.gris, w: 1.8 }, [a, b] = g ? [oui, non] : [non, oui], c = [82, 218], boite = (x, y, t, k, w = 92) => rect(x - w / 2, y, w, 32, { fond: k, f: 0.14, c: k, w: 1.8 }) + T(x, y + 21, t, { t: 15 });
    return fig(`Organigramme. On entre n. Question : n est-il plus ${s === '>' ? 'grand' : 'petit'} que ${l} ? Si oui : ${joli(oui.t)}. Si non : ${joli(non.t)}. L'organigramme donne le nombre obtenu.`,
      boite(150, 0, 'entrer n', C.gris) + fleche([150, 32], [150, 50], gris) + polygone([[88, 78], [150, 50], [212, 78], [150, 106]], { fond: C.orange, f: 0.16, c: C.orange, w: 1.8 }) + T(150, 83, `n ${s} ${l} ?`, { t: 15, g: 700 })
      + [0, 1].map((i) => { const x = i ? 262 : 38, X = i ? 212 : 88; return ligne([[X, 78], [x, 78], [x, 100]], gris) + fleche([x, 98], [x, 124], gris) + T((x + X) / 2, 70, (i === 0) === g ? 'oui' : 'non', { t: 14, g: 700 }) + boite(x, 124, joli([a, b][i].t), [C.bleu, C.vert][i], 76) + ligne([[x, 156], [x, 178], [150, 178]], gris); }).join('')
      + fleche([150, 178], [150, 196], gris) + boite(150, 196, 'nombre donné', C.gris, 116));
  };

  Object.assign(G, {
    fautes_4A1(q, o) {
      const t = lire(q.statement), n = (re) => (t.match(re) || []).slice(1).map((x) => (/^-?\d+$/.test(x) ? +x : x)), vus = new Set([String(q.answer)]);
      /** Erreurs prévues [réponse fausse, message] ; la première l'emporte si deux erreurs donnent le même nombre */
      const L = (...l) => l.map(([a, m]) => ({ a: typeof a === 'number' ? o.decimal(a) : a, m })).filter(({ a }) => !/NaN|Infinity|undefined/.test(a) && !vus.has(a) && vus.add(a));
      /** Choix faux d'un QCM, chacun avec son message */
      const choix = (f) => q.options.filter((_, i) => i !== q.correctIndex).map((a) => ({ a, m: f(lire(a), a) })).filter((x) => x.m);
      const EGAL = 'Un nombre n\'est ni plus grand ni plus petit que lui-même : ici, la condition est fausse.', AUTRE = 'Tu as suivi l\'autre branche. Remplace la variable par sa valeur dans la condition : est-elle vraie ou fausse ?', DEUX = 'Tu as exécuté les deux branches. Une seule l\'est, selon que la condition est vraie ou fausse.';
      const MOINS = (k) => `C'est ce qu'on obtient avec un passage de moins. La boucle est exécutée $${k}$ fois.`, PLUS = (k) => `C'est ce qu'on obtient avec un passage de trop. La boucle est exécutée $${k}$ fois.`, RESTE = 'Il reste un bloc de calcul à exécuter avant le bloc « dire ».';
      switch (q.title) {
        // ---- palier 1
        case 'Suivre des affectations successives': {
          const [a, b, c] = n(/mettre A à (\d+) mettre B à A \+ (\d+) mettre A à B × (\d+)/);
          return L([a + b, 'C\'est la valeur de $B$. Le lutin dit $A$, qui change encore au troisième bloc.'], [a * c, 'Tu as multiplié l\'ancienne valeur de $A$. Le troisième bloc multiplie $B$.'], [a + b * c, `$B$ vaut $${a} + ${b}$ : c'est tout ce résultat qui est multiplié par $${c}$.`], [a, 'C\'est la première valeur de $A$. Le troisième bloc l\'a remplacée par une autre.'], [(a + b) * c + a, '« mettre » remplace l\'ancienne valeur de $A$ : on ne l\'ajoute pas à la nouvelle.']);
        }
        case 'Remettre des blocs dans l\'ordre': {
          const B = {}; for (const [, l, b] of q.statement.matchAll(/Bloc ([A-E]) : (.+)/g)) B[/^demander/.test(b) ? 'q' : /réponse/.test(b) ? 'r' : /^dire/.test(b) ? 'd' : l] = l;
          return choix((s) => {
            const p = (k) => s.indexOf(B[k]);
            return p('r') < p('q') ? 'Dans cet ordre, on range la réponse avant d\'avoir posé la question : « réponse » ne contient pas encore le nombre choisi.' : p('d') < s.length - 1 ? 'Dans cet ordre, le lutin parle avant la fin des calculs : il ne dit pas le résultat final.' : p('r') > p('q') + 3 ? 'Dans cet ordre, un calcul est fait trop tôt : « mettre N à réponse » efface ensuite son résultat.' : 'Relis la consigne : quel calcul doit être fait en premier ? Ici, les deux calculs sont échangés.';
          });
        }
        case 'Programme de calcul Scratch avec variables': {
          const [m, a, x] = n(/à N × (\d+) mettre R à R \+ (\d+) dire R .*départ est (\d+)/);
          return L([(x + a) * m, 'Tu as ajouté avant de multiplier. Les blocs s\'exécutent dans l\'ordre, de haut en bas.'], [x * m, RESTE], [x + a, `Tu as oublié le bloc qui multiplie par $${m}$.`], [x + m + a, `Tu as ajouté $${m}$ au lieu de multiplier par $${m}$.`], [x, 'C\'est le nombre entré au départ. Exécute les deux blocs de calcul.']);
        }
        case 'Compléter un script avec le bon bloc': {
          const [v] = n(/mettre score à (\d+) \?\?\?/);
          return choix((s) => {
            const [, k] = s.match(/^ajouter (-?\d+)/) || [], [, r] = s.match(/^mettre score à (\d+)$/) || [], [, f, j] = s.match(/score ([×+-]) (\d+)/) || [], x = k ? v + +k : r ? +r : f === '×' ? v * j : f === '+' ? v + +j : v - j;
            return `Exécute ce bloc : score passe de $${v}$ à $${x}$. Est-ce la valeur que le lutin doit dire ?`;
          });
        }
        case 'Affectation d\'une variable dans Scratch': case 'Valeur d\'une variable après affectation': {
          const [a, b] = n(/mettre V à (\d+) ».*ajouter (\d+) à V/);
          return L([b, '« ajouter » ne remplace pas la valeur : il l\'augmente, à partir de celle que $V$ contient déjà.'], [a, 'C\'est la valeur de départ. Il reste une instruction à exécuter.'], [Math.abs(a - b), 'Tu as soustrait. « ajouter » un nombre positif augmente la valeur de $V$.'], [a * b, 'Tu as multiplié. « ajouter » correspond à une addition.']);
        }
        case 'Exécuter une instruction conditionnelle': {
          const [x, l, p, m] = n(/réponse (\d+) :.*si N > (\d+) alors mettre N à N - (\d+) sinon mettre N à N \+ (\d+)/);
          return L([x > l ? x + m : x - p, x === l ? EGAL : AUTRE], [x - p + m, DEUX], [x, 'C\'est le nombre de départ. Une des deux branches le modifie avant le bloc « dire ».']);
        }
        // ---- palier 2
        case 'Programme de calcul Scratch avec un nombre relatif': {
          const [a, b, x] = n(/à X × (\d+) mettre Résultat à Résultat - (\d+) .*relatif (-?\d+)/);
          return L([x * a, RESTE], [(x - b) * a, 'Tu as soustrait avant de multiplier. Les blocs s\'exécutent dans l\'ordre, de haut en bas.'], [x * a + b, `Le deuxième calcul est une soustraction : on enlève $${b}$ au produit.`], [-x * a - b, x < 0 ? 'Vérifie le signe du produit : on multiplie un nombre négatif par un nombre positif.' : 'Vérifie le signe du produit : les deux nombres multipliés sont positifs.'], [x - b, `Tu as oublié le bloc qui multiplie par $${a}$.`]);
        }
        case 'Condition avec un reste (pair ou impair)': {
          const [x] = n(/réponse (\d+) :/), p = x % 2 === 0;
          return L([p ? 3 * x + 1 : x / 2, 'Tu as suivi l\'autre branche. Quel est le reste de la division de ce nombre par $2$ ?'], [p ? 3 * x / 2 + 1 : 3 * (x + 1), p ? DEUX : 'Le bloc le plus à l\'intérieur est calculé en premier : on multiplie par $3$, puis on ajoute $1$.'], [p ? 0 : 3 * x, p ? 'C\'est la valeur du reste. Il sert à choisir la branche, mais le lutin dit la valeur de $x$.' : 'Il reste $1$ à ajouter après la multiplication.'], [p ? x * 2 : 1, p ? 'Relis le signe : « / » est une division.' : 'C\'est la valeur du reste. Il sert à choisir la branche, mais le lutin dit la valeur de $x$.'], [x, 'C\'est le nombre de départ. Une des deux branches le modifie avant le bloc « dire ».']);
        }
        case 'Scripts déclenchés par des touches': {
          const [s, , g, , b] = n(/mettre score à (\d+) quand la touche (.+?) est pressée ajouter (\d+) à score quand la touche (.+?) est pressée (mettre score à 0|ajouter -\d+ à score)/);
          const kA = n(/quand la touche (.+?) est pressée/)[0], suite = ((t.split('sur les touches :')[1] || '').match(/« .+? »/g) || []).map((x) => x === `« ${kA} »`), nA = suite.filter(Boolean).length, nB = suite.length - nA;
          if (/mettre/.test(b)) return L([s + nA * g, 'Une des deux touches remet score à $0$ : ce qui a été gagné avant est effacé.'], [nA * g, 'Tu as compté tous les ajouts. Ceux qui ont lieu avant une remise à $0$ sont effacés.'], [0, 'Une touche remet bien score à $0$, mais des appuis suivent peut-être le dernier de ces retours à zéro.']);
          const p = +String(b).replace(/\D/g, '');
          return L([nA * g - nB * p, `Tu as oublié la valeur de départ : le drapeau met score à $${s}$.`], [s + nA * g, `Tu as oublié une des deux touches : « ajouter -${p} » enlève des points.`], [s + nA * g + nB * p, `« ajouter -${p} » fait baisser score de $${p}$ à chaque appui.`], [s + g - p, 'Tu as compté un seul appui sur chaque touche. Le script est exécuté à chaque appui.']);
        }
        case 'Test conditionnel Si / Sinon dans Scratch': case 'Instruction conditionnelle « Si ... alors ... sinon »': {
          const [l, a, b, x] = n(/N > (\d+) alors mettre R à (\d+) sinon mettre R à (\d+) ».*vaut (\d+),/);
          return L([x > l ? b : a, x === l ? EGAL : AUTRE], [a + b, DEUX], [x, 'C\'est la valeur de $N$. On demande celle que reçoit $R$.'], [l, 'C\'est le nombre de la condition. Il sert à choisir la branche, pas à donner la valeur de $R$.']);
        }
        case 'Choisir l\'événement qui lance un script':
          return choix((s) => (/drapeau/.test(s) ? 'Ce bloc lance le script au lancement du programme, quand on clique sur le drapeau. Est-ce le moment demandé ?' : /lutin/.test(s) ? 'Ce bloc lance le script quand on clique avec la souris sur le lutin. Est-ce l\'action décrite dans la consigne ?' : 'Ce bloc attend un appui sur la touche qu\'il nomme. Est-ce bien l\'action décrite dans la consigne ?'));
        case 'Compléter une condition': {
          const [m, l] = n(/est (strictement supérieur à|strictement inférieur à|égal à) (\d+)/), veut = (x) => (/sup/.test(m) ? x > l : /inf/.test(m) ? x < l : x === l);
          return choix((s) => {
            const [, c, k] = s.match(/N ([<>=]) (\d+)/) || [], f = (x) => (c === '=' ? x === +k : vrai(x, c, +k)), x = [l, l + 1, l - 1].find((y) => f(y) !== veut(y));
            return x === undefined ? null : `Teste avec $${x}$ : cette condition est ${f(x) ? 'vraie' : 'fausse'}, donc le lutin dit « ${f(x) ? 'Oui' : 'Non'} ». Est-ce ce qu'on veut ?`;
          });
        }
        case 'Boucle « répéter n fois » et variable': {
          const [s, k, a] = n(/mettre S à (\d+) répéter (\d+) fois ajouter (\d+) à S/);
          return L([k * a, `Tu as oublié la valeur de départ : $S$ vaut $${s}$ avant la boucle.`], [s + a, 'Tu as compté un seul passage. Le bloc « ajouter » est exécuté à chaque passage dans la boucle.'], [(s + a) * k, 'La valeur de départ n\'est donnée qu\'une fois, avant la boucle. Seul l\'ajout est répété.'], [s + (k - 1) * a, MOINS(k)], [s + (k + 1) * a, PLUS(k)], [s + k + a, 'Tu as additionné le nombre de passages et le nombre ajouté. À chaque passage, $S$ augmente de nouveau.']);
        }
        case 'Corriger l\'erreur : boucle avec calcul': {
          const [faux] = n(/À la fin, n vaut (\d+)\./), [d, r, p] = n(/n vaut (\d+)\. Le script répète (\d) fois : « mettre n à 2 \\times n \+ (\d+)/);
          return L([faux, 'C\'est le résultat de ce travail, qui contient une erreur. Recalcule chaque passage toi-même.'], [2 * d + p, 'C\'est la valeur de $n$ après un seul passage. Le script continue avec cette nouvelle valeur.'], [r > 2 ? 4 * d + 3 * p : NaN, 'C\'est la valeur de $n$ après deux passages. Compte les passages demandés par le script.']);
        }
        case 'Trouver l\'erreur : boucle avec calcul':
          return [{ a: ['1', '2', '3', '4', '5'].filter((x) => x !== String(q.answer)), m: 'Refais chaque calcul dans l\'ordre, à partir de la première ligne. On cherche la première ligne où le calcul écrit ne correspond pas au script.' }];
        // ---- palier 3
        case 'Programme avec variable et condition': {
          const [l, m, a, x] = n(/Si x > (-?\d+), il affiche (\d+) \\times x, sinon il affiche x \+ (\d+)\. Pour x = (-?\d+)/), v = x > l;
          return L([v ? x + a : m * x, x === l ? EGAL : AUTRE], [m * x + a, DEUX], [v ? -m * x : x - a, v ? 'Vérifie le signe du produit : combien de facteurs sont négatifs ?' : 'Relis le signe dans la branche « sinon » : c\'est une addition.'], [x, 'C\'est le nombre de départ. Le lutin affiche le résultat d\'un calcul fait avec ce nombre.']);
        }
        case 'Retrouver le nombre de départ avec Scratch': {
          const [b, a, f] = n(/à x \+ (\d+) mettre x à x × (\d+) dire x .*final : (-?\d+)/);
          return L([o.fraction(f, a), `Il reste un bloc à remonter : celui qui ajoute $${b}$.`], [f / a + b, `Le script ajoute $${b}$. Pour remonter, fais l'opération contraire.`], [o.fraction(f - b, a), 'Tu as commencé par le premier calcul du script. Pour remonter, on part du dernier.'], [(f + b) * a, 'Tu as exécuté le script avec le résultat. Il faut faire le chemin inverse, du dernier bloc au premier.'], [f, 'C\'est le résultat annoncé. On cherche le nombre choisi au départ.']);
        }
        case 'Déplacement au clavier avec une limite': {
          const [x, d, l] = n(/mettre pos à (-?\d+) .*?ajouter (\d+) à pos si pos > (\d+)/), D = (t.split('successivement sur :')[1] || '').match(/flèche \w+/g) || [], k = D.filter((s) => /droite/.test(s)).length;
          return L([x + d * (2 * k - D.length), `Tu as oublié les limites. Relis la règle : que devient pos quand elle les dépasse ? Applique-la après chaque appui.`], ...[l, -l].map((v) => [v, 'C\'est une des deux limites. pos y est-elle vraiment après le tout dernier appui ? Note sa valeur après chaque appui.']), [d * (2 * k - D.length), 'Tu as oublié la valeur de départ et les limites. Note pos après chaque appui.']);
        }
        case 'Déboguer un programme de calcul': {
          const [a, k, x] = n(/réponse \+ (\d+) × (\d+) dire R .*réponse (\d+), de/);
          return L([(x + a) * k, 'C\'est le résultat attendu. On demande l\'écart entre ce résultat et celui du script.'], [x + a * k, 'C\'est ce que dit le script de Léo. On demande l\'écart avec le résultat attendu.'], [(x + a) * k - x - a, 'Le script de Léo multiplie bien quelque chose. Recalcule ce qu\'il dit, en commençant par le bloc le plus à l\'intérieur.']);
        }
        case 'Compter les clics sur un lutin': {
          const [k, b, a, c] = n(/clics modulo (\d+) = 0 alors ajouter (\d+) à score sinon ajouter (\d+) à score On clique .* clique (\d+) fois/), m = Math.floor(c / k), S = (u) => u * b + (c - u) * a;
          return L([S(c - m), 'Tu as échangé les deux branches. « clics modulo … = 0 » est vrai quand le numéro du clic est un multiple.'], [m * b, 'Tu as compté seulement les clics où la condition est vraie. Les autres rapportent aussi des points.'], [(c - m) * a, 'Tu as compté seulement les clics où la condition est fausse. Les autres rapportent aussi des points.'], [m * b + c * a, 'Quand la condition est vraie, la branche « sinon » n\'est pas exécutée : ces clics ne rapportent qu\'une fois.'], [m, 'C\'est un nombre de clics. On demande la valeur de score.'], [S(m + 1), 'Compte de nouveau les multiples : le premier clic porte le numéro $1$, pas $0$.'], [S(m - 1), 'Compte de nouveau les multiples, jusqu\'au dernier clic compris.']);
        }
        case 'Compléter un script de tracé':
          return choix((s) => (s === '360' ? 'C\'est le total des rotations, pour un tour complet. Le lutin le partage également entre tous les sommets.' : s === '180' ? 'En tournant de $180$ degrés, le lutin ferait demi-tour : il repasserait sur le trait qu\'il vient de tracer.' : 'C\'est l\'angle entre deux côtés du polygone. Le lutin, lui, tourne à partir de la direction dans laquelle il avance.'));
        case 'Corriger un script': {
          const M = [
            [/répéter \d+ fois/, 'Exécute le script avec plus de passages : ce qui ne va pas se reproduit à chaque passage.'],
            [/dire S/, 'Le lutin parlerait à chaque passage, mais $S$ aurait toujours les mêmes valeurs.'],
            [/mettre S à \d/, '« mettre » remplace la valeur de $S$ : rien ne s\'accumule.'],
            [/avancer/, 'Le dessin serait plus grand, mais il aurait la même forme. Le défaut vient-il de la longueur ?'],
            [/par 360/, 'En tournant de $360$ degrés, le lutin ferait un tour sur place et repartirait tout droit.'],
            [/avant le bloc « demander/, '« réponse » ne contient le nombre choisi qu\'une fois la question posée.'],
            [/condition par/, 'Teste cette condition avec un nombre bien plus grand que la limite : que dit le lutin ?'],
            [/réponse \+ \d+ × \d+ »/, 'Ordre des calculs à revoir : regarde quel bloc est à l\'intérieur de l\'autre, et compare avec la consigne.'],
            [/réponse × \d+/, 'Ici, le nombre choisi est multiplié avant l\'addition. Que demande la consigne en premier ?'],
            [/score à 1 »$/, 'Le bloc « mettre » resterait exécuté à chaque clic : score ne pourrait toujours pas augmenter.'],
            [/au-dessus/, 'score reviendrait à $0$ juste après chaque ajout.']
          ];
          return choix((s) => (M.find(([r]) => r.test(s)) || [])[1]);
        }
        case 'Boucle avec deux variables': {
          const [d, k, p] = n(/mettre i à (\d+) mettre S à 0 répéter (\d+) fois ajouter (\d+) à i/), S = k * d + p * k * (k + 1) / 2;
          return L([d + p * k, 'C\'est la valeur finale de $i$. Le lutin dit $S$, qui additionne toutes les valeurs de $i$.'], [S - p * k, `Au premier passage, $i$ devient $${d + p}$ **avant** d'être ajouté à $S$. Quelle est la dernière valeur ajoutée ?`], [S + d + p * (k + 1), PLUS(k)], ...[d + p, d + p * k].map((v) => [k * v, `Tu as ajouté le même nombre à chaque passage. Or $i$ change : il augmente de $${p}$ à chaque fois.`]), [S + d, 'La valeur de départ de $i$ n\'est pas ajoutée à $S$ : dans la boucle, $i$ change d\'abord.']);
        }
        case 'Programme de calcul Scratch':
          return L([-8, 'La condition « $x$ supérieur ou égal à $0$ » est-elle vraie pour un nombre négatif ?'], [14, 'Garde le signe du nombre choisi : on part de $-4$, pas de $4$.'], [-14, 'Tu as ajouté les deux distances à zéro. On part de $-4$ et on avance de $10$.'], [2, DEUX]);
        // ---- palier 4
        case 'Défi : conditions imbriquées': {
          const [e, s, p] = n(/âge < 12 alors mettre prix à (\d+) sinon si âge > 64 alors mettre prix à (\d+) sinon mettre prix à (\d+)/), A = (((t.match(/âgées de (.*?) ans\./) || [])[1] || '').match(/\d+/g) || []).map(Number), S = (f) => A.reduce((u, a) => u + f(a), 0);
          return L([S((a) => (a < 12 ? e : p)), 'Tu as oublié le second test : quand la première condition est fausse, on vérifie encore si l\'âge dépasse $64$.'], [S((a) => (a < 12 ? e : a > 64 ? p : s)), 'Tu as échangé les deux branches du second test. Relis ce que reçoit prix quand « âge > 64 » est vrai.'], [S((a) => (a > 64 ? s : p)), 'Tu as oublié le premier test : le prix change pour les moins de $12$ ans.'], [e + s + p, 'Tu as additionné les trois tarifs. Exécute le script une fois par personne, puis additionne les quatre prix.']);
        }
        case 'Pour aller plus loin : Boucle répéter jusqu\'à dans Scratch': case 'Défi : Boucle conditionnelle avec compteur (pour aller plus loin)': {
          const [l, p] = n(/Compteur > (\d+) : ajouter (\d+)/); let v = 0, k = 0; while (v <= l) { v += p; k++; }
          return L([l, 'C\'est le nombre de la condition. Compteur ne prend que les valeurs obtenues en ajoutant toujours le même nombre.'], [v - p, `Pour cette valeur, « Compteur > ${l} » est encore faux : la boucle fait un passage de plus.`], [v + p, 'La condition était déjà vraie un passage plus tôt : la boucle s\'arrête dès qu\'elle est vraie.'], [k, 'C\'est le nombre de passages. On demande la valeur de Compteur.'], [l + 1, 'Compteur n\'avance pas de $1$ en $1$ : note ses valeurs l\'une après l\'autre.'], [l + p, 'Compteur part de $0$, pas du nombre de la condition.']);
        }
        case 'Pour aller plus loin : boucle « répéter jusqu\'à ce que »': {
          const [x0, l, m, d] = n(/mettre x à (\d+) .*ce que x > (\d+) mettre x à x × (\d+) .*dire (\w+)/); let x = x0, k = 0; while (x <= l) { x *= m; k++; }
          return d === 'x' ? L([k, 'C\'est le nombre de passages. Le lutin dit $x$ : relis le dernier bloc.'], [x / m, `Pour cette valeur, « x > ${l} » est encore faux : la boucle fait un passage de plus.`], [x * m, 'La condition était déjà vraie un passage plus tôt : la boucle s\'arrête dès qu\'elle est vraie.'], [l, 'C\'est le nombre de la condition. Note les valeurs de $x$ l\'une après l\'autre.'], [x0 * m, 'C\'est la valeur de $x$ après un seul passage. La condition est-elle déjà vraie ?'])
            : L([x, 'C\'est la valeur finale de $x$. Le lutin dit le nombre de tours : relis le dernier bloc.'], [k - 1, `Après ce nombre de tours, « x > ${l} » est encore faux : la boucle continue.`], [k + 1, 'La condition était déjà vraie un tour plus tôt. La valeur de départ ne compte pas comme un tour.']);
        }
        case 'Défi : compléter une boucle pour gagner': {
          const [x, p, l] = n(/mettre x à (\d+) répéter \?\?\? fois ajouter (\d+) à x si x > (\d+)/), k = Math.floor((l - x) / p) + 1;
          return L([k - 1, `Calcule $x$ après ce nombre de passages : dépasse-t-il strictement $${l}$ ?`], [k + 1, 'Le lutin dit bien « Gagné ! », mais ce n\'est pas le plus petit nombre possible.'], [Math.floor(l / p) + 1, `Tu as fait comme si $x$ partait de $0$. Il vaut $${x}$ avant la boucle.`], [x + k * p, 'C\'est la valeur finale de $x$. On demande le nombre de répétitions.'], [l - x, `Un passage augmente $x$ de $${p}$, et non de $1$.`]);
        }
        case 'Défi : remettre un script avec boucle dans l\'ordre': {
          const ajout = (q.statement.match(/Bloc ([A-F]) : ajouter \d+ à/) || [])[1], init = (q.statement.match(/Bloc ([A-F]) : mettre \[i\]/) || [])[1];
          return choix((_, a) => { // l'intérieur de la boucle est entre crochets
            const dans = (a.match(/\[(.*?)\]/) || ['', ''])[1];
            return dans.includes(init) ? 'Ici, $i$ revient à $0$ à chaque passage : sa valeur de départ se donne avant la boucle.' : !dans.includes(',') ? 'Ici, un des deux calculs est après la boucle : il n\'est fait qu\'une fois.' : dans.indexOf(ajout) > 0 ? 'Fais le premier passage : $i$ vaut encore $0$ quand on s\'en sert.' : null;
          });
        }
        case 'Défi : choisir le programme correct': {
          const P = Object.fromEntries(t.split('--- Programme ').slice(1).map((s) => [s[0], s])), voulu = /chaque clic sur le lutin/.test(t) ? 'quand ce lutin' : 'quand la touche';
          return choix((s) => {
            const p = P[s.slice(-1)] || '';
            return !/drapeau/.test(p) ? 'Dans ce programme, score revient à $0$ à chaque action du joueur : il ne peut pas s\'accumuler.' : !p.includes(voulu) ? 'Relis l\'événement du second script : est-ce l\'action du joueur décrite dans la consigne ?' : /score </.test(p) ? 'Teste la condition au début du jeu, avec un petit score : le lutin dirait déjà « Gagné ! ».' : 'Dans ce programme, « mettre » remplace la valeur de score à chaque action : il n\'augmente pas.';
          });
        }
        case 'Défi Scratch : Programme avec mise au carré': {
          const [a, x] = n(/à x \+ (\d+) mettre x à x × x .*départ est (\d+)/);
          return L([x + a, 'Il reste un bloc à exécuter : celui qui multiplie $x$ par lui-même.'], [x * x + a, 'Tu as mis au carré avant d\'ajouter. Les blocs s\'exécutent dans l\'ordre, de haut en bas.'], [x * x + a * a, 'Calcule d\'abord la somme, puis multiplie ce résultat par lui-même.'], [2 * (x + a), 'Tu as doublé la somme. « x * x » multiplie $x$ par lui-même.'], [(x + a) * x, 'Le dernier bloc utilise deux fois la **nouvelle** valeur de $x$, pas le nombre choisi au départ.']);
        }
        case 'Défi : Jeu au clavier avec limites':
          return L([25, 'Tu as ajouté $5$ à chaque appui. Avant de bouger, le script vérifie si pos est inférieure à $12$.'], [12, '$12$ est le nombre de la condition. pos avance de $5$ en $5$.'], [20, 'Refais le test avant chaque appui : quand la condition est fausse, pos ne change pas.'], [10, 'Il reste des appuis à exécuter. Continue le tableau jusqu\'au dernier.']);
        default: return [];
      }
    },

    familles_4A1() {
      return {
        1: [
          () => { // organigramme à une question
            const s = pick(['>', '<']), g = pick([true, false]), [l, oui, non, x] = cherche(() => {
              const h = rnd(8, 25), A = op(...pick([['*', rnd(2, 4)], ['+', rnd(3, 15)]])), B = op('-', rnd(2, 7)), [u, v] = melange([A, B]);
              return [h, u, v, pick([h, h + rnd(1, 9), h - rnd(1, 7), h + rnd(1, 9), h - rnd(1, 7)])];
            }, ([, a, b, y]) => new Set([a.f(y), b.f(y), y, b.f(a.f(y))]).size === 4 && a.f(y) > 0 && b.f(y) > 0);
            const v = vrai(x, s, l), [bon, autre] = v ? [oui, non] : [non, oui];
            return exo({
              title: 'Suivre un organigramme', skill: 'Lire une instruction conditionnelle sur un schéma',
              statement: `Cet organigramme transforme un nombre $n$ en un autre nombre.${organigramme(s, l, oui, non, g)}On entre $n = ${x}$. Quel nombre l'organigramme donne-t-il ?`, answer: String(bon.f(x)),
              hint1: 'Réponds d\'abord à la question du losange avec le nombre entré. Ensuite, suis un seul chemin.', hint2: `« $${x} ${s} ${l}$ » : est-ce vrai ou faux ?`,
              solution: `« $${x} ${s} ${l}$ » est ${v ? 'vrai' : 'faux'}${x === l ? ' : un nombre n\'est pas plus ' + (s === '>' ? 'grand' : 'petit') + ' que lui-même' : ''}. On suit le chemin « ${v ? 'oui' : 'non'} » : $${bon.m(x)} = ${bon.f(x)}$.\n\nL'organigramme donne $${bon.f(x)}$.`,
              fautes: prevues(bon.f(x), [[autre.f(x), x === l ? 'Tu as suivi l\'autre chemin. Un nombre n\'est ni plus grand ni plus petit que lui-même.' : 'Tu as suivi l\'autre chemin. Relis la question du losange avec le nombre entré.'], ...[autre.f(bon.f(x)), bon.f(autre.f(x))].map((y) => [y, 'Tu as fait les deux calculs. On suit un seul chemin, jusqu\'en bas.']), [x, 'C\'est le nombre entré. Le chemin suivi passe par une case qui le modifie.']])
            });
          },
          () => { // une case cachée dans un tableau de suivi
            const p = rnd(3, 12), u = pick(['+', '*']), k = u === '+' ? rnd(2, 9) : rnd(2, 4), r = rnd(2, 9), w = rnd(2, 6), b1 = u === '+' ? p + k : p * k;
            const [t3, a3, f3] = pick([[`ajouter ${r} à [a]`, p + r, [[r, '« ajouter » ne remplace pas la valeur de $a$ : il l\'augmente.']]], ['mettre [a] à (a * 2)', 2 * p, [[2, '« mettre a à a * 2 » calcule d\'abord avec l\'ancienne valeur de $a$.'], [p + 2, 'Relis le signe dans le bloc : $a$ est multiplié par $2$.']]], [`mettre [a] à (b + ${r})`, b1 + r, [[p + r, 'Le troisième bloc calcule avec $b$, pas avec $a$.'], [p + b1 + r, '« mettre » efface l\'ancienne valeur de $a$ : elle ne s\'ajoute pas.']]]]);
            const [t4, b4, f4] = pick([[`ajouter -${w} à [b]`, b1 - w, [[-w, '« ajouter » ne remplace pas la valeur de $b$ : il part de l\'ancienne.'], [b1 + w, `« ajouter -${w} », c'est enlever $${w}$ : la valeur de $b$ baisse.`]]], ['mettre [b] à (a + b)', a3 + b1, [[p + b1, 'Utilise la valeur que $a$ contient **à ce moment-là**, celle de la ligne au-dessus.'], [a3 + 2 * b1, '« mettre » efface l\'ancienne valeur de $b$ : elle ne s\'ajoute pas une deuxième fois.']]]]);
            const V = [[p, ''], [p, b1], [a3, b1], [a3, b4]], [i, j] = pick([[2, 0], [2, 0], [2, 1], [3, 1], [3, 1], [3, 1], [3, 0]]), bon = V[i][j];
            const B = [`mettre [a] à ${p}`, `mettre [b] à (a ${u} ${k})`, t3, t4], nu = (s) => s.replace(/[[\]()]/g, '').replace('*', '×'), garde = (i === 2 && j === 1) || (i === 3 && j === 0), c = 'ab'[j];
            const cell = (e, f) => (e === i && f === j ? '$\\boxed{?}$' : e > i ? '…' : V[e][f] === '' ? '' : `$${V[e][f]}$`);
            const F = garde ? [[i === 2 ? a3 : b4, `C'est la valeur de l'autre variable. On demande celle de $${c}$.`], [i === 2 ? b1 + a3 - p : a3 + b4 - b1, `Ce bloc modifie-t-il vraiment $${c}$ ? Regarde le nom écrit dans le bloc.`]] : i === 2 ? [...f3, [p, 'C\'est l\'ancienne valeur de $a$. Le troisième bloc la modifie.']] : [...f4, [b1, 'C\'est l\'ancienne valeur de $b$. Le dernier bloc la modifie.']];
            return exo({
              title: 'Compléter un tableau de suivi', skill: 'Suivre la valeur de deux variables',
              statement: `On exécute ce script à la main.${scratch(B)}Voici le tableau de suivi. Il n'est pas terminé.${tableau([['Après le bloc', '$a$', '$b$'], ...B.map((s, e) => [nu(s), cell(e, 0), cell(e, 1)])])}Quel nombre remplace le point d'interrogation ?`, answer: String(bon),
              hint1: `Le point d'interrogation est la valeur de $${c}$ après le bloc écrit sur la même ligne.`, hint2: `Juste avant ce bloc, $a = ${V[i - 1][0]}$ et $b = ${V[i - 1][1]}$. Que change le bloc « ${nu(B[i])} » ?`,
              solution: `Avant le bloc « ${nu(B[i])} », $a = ${V[i - 1][0]}$ et $b = ${V[i - 1][1]}$. ${garde ? `Ce bloc ne modifie que $${'ba'[j]}$ : $${c}$ garde sa valeur.` : `Ce bloc modifie $${c}$.`}${tableau([['Après le bloc', '$a$', '$b$'], ...B.slice(0, i + 1).map((s, e) => [nu(s), V[e][0], V[e][1]].map((z, y) => (y && z !== '' ? `$${z}$` : z)))])}Le point d'interrogation vaut $${bon}$.`,
              fautes: prevues(bon, F)
            });
          },
          () => { // conditions vraies ou fausses pour une valeur
            const v = rnd(9, 40), k = pick([2, 3, 5, 10]), e = rnd(2, 6), f = rnd(2, 6), w = rnd(2, 8);
            const P = cherche(() => [
              pick([[`n > ${v}`, false, 'un nombre n\'est pas plus grand que lui-même'], [`n < ${v}`, false, 'un nombre n\'est pas plus petit que lui-même'], [`non (n > ${v})`, true, `$${v} > ${v}$ est faux, donc le contraire est vrai`], [`non (n < ${v})`, true, `$${v} < ${v}$ est faux, donc le contraire est vrai`]]),
              pick([[`(n > ${v - e}) et (n < ${v + f})`, true, 'les deux conditions sont vraies'], [`(n > ${v + e}) et (n < ${v + e + f + 5})`, false, `$${v} > ${v + e}$ est faux, et « et » exige que les deux conditions soient vraies`], [`(n > ${v - e - 2}) et (n < ${v - 1})`, false, `$${v} < ${v - 1}$ est faux, et « et » exige que les deux conditions soient vraies`]]),
              pick([[`(n = ${v}) ou (n > ${v + w})`, true, 'la première condition est vraie, et « ou » n\'en exige qu\'une'], [`(n < ${v - w}) ou (n > ${v + e})`, false, 'aucune des deux conditions n\'est vraie'], [`(n < ${v - w}) ou (n < ${v + e})`, true, 'la seconde condition est vraie, et « ou » n\'en exige qu\'une']]),
              ((z) => [`(n modulo ${k}) = ${z}`, v % k === z, `le reste de la division de $${v}$ par $${k}$ est $${v % k}$`])(pick([v % k, 0, 1]))
            ], (l) => l.some((x) => x[1]) && l.some((x) => !x[1]));
            return multi({
              titre: 'Quelles conditions sont vraies ?', competence: 'Évaluer une condition', sujet: `Dans un script, la variable $n$ vaut $${v}$. Voici quatre conditions.\n\n*Rappel : « n modulo ${k} » est le reste de la division euclidienne de $n$ par $${k}$.*`, question: 'Quelles conditions sont vraies ?',
              propositions: melange(P).map(([t, b, m]) => ({ t: `\`${t}\``, v: b, p: `${m[0].toUpperCase()}${m.slice(1)}.` })),
              indice: `Remplace $n$ par $${v}$ dans chaque condition.`, indice2: '« et » : les deux doivent être vraies. « ou » : une seule suffit. « non » : on prend le contraire.'
            });
          }
        ],
        2: [
          () => { // deux « si » à la suite
            const s = pick(['>', '<']), z = s === '>' ? '<' : '>', but = pick(['piege', 'piege', 'piege', 'premier', 'second']);
            const D = cherche(() => ({ x: rnd(4, 30), l: rnd(6, 24), m: rnd(6, 24), a: rnd(4, 15), b: rnd(3, 14), k: pick(['+', '+', '*']) }), (d) => {
              const u = s === '>' ? -d.a : d.a; d.e = d.k === '*' && s === '>' ? { t: 'mettre [n] à (n * 2)', f: (y) => 2 * y, m: (y) => `${y} \\times 2` } : { t: `ajouter ${s === '>' ? d.b : -d.b} à [n]`, f: (y) => y + (s === '>' ? d.b : -d.b), m: (y) => `${y} ${s === '>' ? '+' : '-'} ${d.b}` };
              d.p = vrai(d.x, s, d.l); d.n1 = d.p ? d.x + u : d.x; d.q = vrai(d.n1, z, d.m); d.n2 = d.q ? d.e.f(d.n1) : d.n1; d.vieux = vrai(d.x, z, d.m); d.u = u;
              return Math.abs(d.x - d.l) < 9 && d.n1 > 0 && d.n2 > 0 && d.n2 !== d.x && d.a !== d.b && (!d.p || d.e.f(d.x) !== d.n2) && (but === 'piege' ? d.p && d.q && !d.vieux : but === 'premier' ? d.p && !d.q : !d.p && d.q);
            }), signe = D.u < 0 ? '-' : '+';
            return exo({
              title: 'Deux « si » à la suite', skill: 'Exécuter deux instructions conditionnelles successives',
              statement: `On exécute ce script.${scratch(`mettre [n] à ${D.x}`, `si (n ${s} ${D.l}) alors`, `    ajouter ${D.u} à [n]`, `si (n ${z} ${D.m}) alors`, `    ${D.e.t}`, 'dire (n)')}Quel nombre le lutin dit-il ?`, answer: String(D.n2),
              hint1: 'Il n\'y a pas de « sinon ». Combien de conditions faut-il tester ?', hint2: `Le premier test se fait avec $n = ${D.x}$. Note la valeur de $n$ avant de passer au second.`,
              solution: `**Premier « si ».** « $${D.x} ${s} ${D.l}$ » est ${D.p ? `vrai : $n = ${D.x} ${signe} ${D.a} = ${D.n1}$` : `faux : $n$ reste égal à $${D.x}$`}.\n\n**Second « si ».** Il est testé aussi, avec la valeur actuelle de $n$. « $${D.n1} ${z} ${D.m}$ » est ${D.q ? `vrai : $n = ${D.e.m(D.n1)} = ${D.n2}$` : `faux : $n$ reste égal à $${D.n1}$`}.\n\nLe lutin dit $${D.n2}$.`,
              fautes: prevues(D.n2, [[D.x, 'C\'est la valeur de départ. L\'une au moins des deux conditions est vraie.'], [D.n1, 'Tu t\'es arrêté après le premier « si ». Sans « sinon », la seconde condition est testée aussi, avec la valeur actuelle de $n$.'], [D.e.f(D.n1), 'Tu as exécuté les deux calculs. Teste la seconde condition avec la valeur que $n$ contient à ce moment-là.'], [D.e.f(D.x), !D.p ? '' : D.q ? 'Le second calcul part de la nouvelle valeur de $n$, celle qu\'a donnée le premier « si ».' : 'Commence par le premier « si » : il change la valeur de $n$. Teste ensuite la seconde condition avec cette nouvelle valeur.'], [D.x + D.u, 'Vérifie la première condition avec la valeur de départ : est-elle vraie ?'], [D.e.f(D.x + D.u), 'Tu as exécuté les deux calculs. Vérifie d\'abord si chaque condition est vraie.']])
            });
          },
          () => { // de l'organigramme au script
            const s = pick(['>', '<']), z = s === '>' ? '<' : '>', l = rnd(8, 40), [A, B] = melange([op('*', rnd(2, 5)), op(pick(['+', '-']), rnd(2, 7))]), non = pick([true, false]), g = pick([true, false]);
            const ecrit = (c, x, y) => `si ${c} alors dire (${x.t}) sinon dire (${y.t})`, c1 = `(n ${s} ${l})`, c2 = `(non (n ${s} ${l}))`, c3 = `(n ${z} ${l})`, y = s === '>' ? l + 5 : l - 5, x = A.f(y) === B.f(y) ? y + 1 : y; // un nombre pour lequel les deux calculs diffèrent
            const INV = `Teste ce script avec $n = ${x}$ et compare avec l'organigramme : le calcul est-il le même ?`, LIM = `Teste ce script avec $n = ${l}$, la valeur limite : que donne la condition ? Compare avec l'organigramme.`;
            const bon = non ? ecrit(c2, B, A) : ecrit(c1, A, B);
            return qcm({
              title: 'De l\'organigramme au script', skill: 'Traduire un organigramme par « si … alors … sinon »',
              statement: `Voici un organigramme.${organigramme(s, l, A, B, g)}Quel script donne toujours le même nombre ?`, bon: `\`${bon}\``,
              faux: [[`\`${ecrit(c3, B, A)}\``, LIM], ...melange([[`\`${non ? ecrit(c2, A, B) : ecrit(c1, B, A)}\``, INV], [`\`${ecrit(c3, A, B)}\``, INV], [`\`${non ? ecrit(c1, B, A) : ecrit(c2, A, B)}\``, INV]])],
              hint1: 'Teste chaque script avec un petit nombre, un grand nombre, puis la valeur limite.', hint2: `Avec $n = ${l}$, « n ${s} ${l} » est faux : l'organigramme calcule $${B.m(l)}$.`,
              solution: `Quand « n ${s} ${l} » est vrai, on calcule \`${A.t}\`. Sinon, on calcule \`${B.t}\`.\n\n${non ? 'Avec « non », la condition est contraire : les deux calculs changent donc de place.' : 'Le calcul du chemin « oui » se place après « alors », l\'autre après « sinon ».'} Le bon script est :${scratch(`si ${non ? c2 : c1} alors`, `    dire (${(non ? B : A).t})`, 'sinon', `    dire (${(non ? A : B).t})`)}La condition \`n ${z} ${l}\` n'est pas le contraire de \`n ${s} ${l}\` : les deux sont fausses pour $${l}$.`
            });
          },
          () => { // tracé dont la longueur est une variable
            const k = rnd(4, 6), ang = pick([90, 90, 120, 60]), cote = pick(['gauche', 'droite']), d = pick([10, 15, 20]), monte = pick([true, false]), c0 = monte ? pick([10, 20, 30]) : d * k + pick([10, 20]), pas = monte ? d : -d;
            const trace = (n, a, u, v) => { const P = [[0, 0]]; let t = 0, c = u; for (let i = 0; i < n; i++) { const [x, y] = P[i]; P.push([x + c * Math.cos(t), y + c * Math.sin(t)]); t += a * Math.PI / 180; c += v; } return P; };
            const a = cote === 'gauche' ? ang : -ang, L = melange([[trace(k, a, c0, pas), ''],
              [trace(k, -a, c0, pas), `Ce tracé tourne de l'autre côté. Au départ, le lutin regarde vers la droite : imagine-toi à sa place. Où est sa ${cote} ?`],
              [trace(k, a, c0 + (k - 1) * pas, -pas), `À partir du gros point, compare les traits de ce tracé : sont-ils de plus en plus ${monte ? 'longs' : 'courts'} ?`],
              [trace(k - 1, a, c0, pas), `Compte les traits de ce tracé. La boucle en trace un à chaque passage, donc $${k}$.`]]), i = L.findIndex((e) => !e[1]);
            const lu = (P) => P.map((q) => `(${q.map((e) => Math.round(e) || 0).join(' ; ')})`).join(', '), B = L.map(([P]) => [0, 1].flatMap((j) => [Math.min(...P.map((q) => q[j])), Math.max(...P.map((q) => q[j]))])), u = Math.min(118 / Math.max(...B.map((b) => b[1] - b[0])), 96 / Math.max(...B.map((b) => b[3] - b[2])));
            return qcm({
              title: 'Un tracé dont la longueur change', skill: 'Prévoir un tracé qui dépend d\'une variable',
              statement: `Le lutin regarde vers la droite. Le stylo est en position d'écriture.${scratch(`mettre [c] à ${c0}`, `répéter ${k} fois`, '    avancer de (c) pas', `    tourner à ${cote} de ${ang} degrés`, `    ajouter ${pas} à [c]`)}Quel tracé obtient-on ? Le gros point marque le départ.${fig(`Quatre tracés, sommet par sommet, à partir du départ. ${L.map(([P], j) => `Tracé ${j + 1} : ${lu(P)}`).join('. ')}.`, L.map(([P], j) => {
                const x = 166 * (j % 2), y = 134 * (j >> 1), [e, f, g, h] = B[j], M = P.map((q) => [x + 88 + (q[0] - (e + f) / 2) * u, y + 64 - (q[1] - (g + h) / 2) * u]);
                return rect(x, y, 158, 126, { c: C.gris, w: 1 }) + T(x + 13, y + 20, j + 1, { g: 700, t: 15 }) + ligne(M, { c: C.bleu, w: 3 }) + cercle(...M[0], 5, { fond: C.rouge, f: 1, c: C.rouge, w: 1 });
              }).join(''))}`,
              bon: `le tracé ${i + 1}`, faux: L.map(([, m], j) => [`le tracé ${j + 1}`, m]).filter((e) => e[1]),
              hint1: 'Écris les valeurs de $c$ l\'une après l\'autre : ce sont les longueurs des traits.', hint2: `Les deux premiers traits mesurent $${c0}$ pas et $${c0 + pas}$ pas. Après le premier, le lutin tourne vers sa ${cote}.`,
              solution: `La variable $c$ prend les valeurs $${Array.from({ length: k }, (_, j) => c0 + j * pas).join('$, $')}$ : il y a $${k}$ traits, de plus en plus ${monte ? 'longs' : 'courts'}. Le premier va vers la droite, puis le lutin tourne à ${cote}.\n\nC'est le **tracé ${i + 1}**.`
            });
          }
        ],
        3: [
          () => { // une ligne fausse dans un tableau de suivi
            const p = prenom(), r = rnd(1, 5), genre = pick(r > 1 ? ['test', 'test', 'deux', 'depart', 'mettre'] : ['test', 'deux', 'deux', 'mettre']);
            const D = cherche(() => ({ x: rnd(4, 24), l: rnd(8, 22), a: rnd(4, 13), b: rnd(3, 12) }), (d) => {
              const passe = (n, v) => (v ? n - d.a : n + d.b), T = [];
              let n = d.x, ok = d.a !== d.b;
              for (let i = 1; i <= 5; i++) {
                const v = n > d.l; let c = v, y = passe(n, v);
                if (i === r) {
                  d.avant = n; d.juste = y; d.v = v;
                  if (genre === 'test') { c = !v; y = passe(n, c); ok = ok && Math.abs(n - d.l) < 4; } else if (genre === 'deux') y = n - d.a + d.b; else if (genre === 'depart') { y = passe(d.x, v); ok = ok && n !== d.x; } else { y = d.b; ok = ok && !v; }
                  ok = ok && y !== d.juste; d.faux = y;
                }
                T.push([c, y]); n = y; ok = ok && y > 0;
              }
              d.T = T; return ok;
            });
            return exo({
              title: 'Un tableau de suivi à vérifier', skill: 'Trouver l\'erreur dans l\'exécution d\'un script',
              statement: `${p.nom} exécute ce script à la main.${scratch(`mettre [n] à ${D.x}`, 'répéter 5 fois', `    si (n > ${D.l}) alors`, `        ajouter ${-D.a} à [n]`, '    sinon', `        ajouter ${D.b} à [n]`)}Voici son tableau de suivi.${tableau([['Passage', `n > ${D.l}`, '$n$ après'], ['départ', '', `$${D.x}$`], ...D.T.map(([v, y], i) => [`$${i + 1}$`, v ? 'vrai' : 'faux', `$${y}$`])])}Un seul passage contient une erreur. Les passages suivants sont calculés à partir de la valeur fausse. Quel est le numéro du passage où se trouve l'erreur ?`, answer: String(r),
              hint1: 'Vérifie les passages dans l\'ordre. Pour chacun, deux choses : la condition, puis le calcul.', hint2: 'La condition se teste avec la valeur de $n$ écrite sur la ligne du dessus.',
              solution: `Au début du passage $${r}$, $n = ${D.avant}$. « $${D.avant} > ${D.l}$ » est ${D.v ? 'vrai' : 'faux'}, donc $n$ devient $${D.avant} ${D.v ? `- ${D.a}` : `+ ${D.b}`} = ${D.juste}$, et non $${D.faux}$.\n\n${{ test: D.avant === D.l ? 'Un nombre n\'est pas plus grand que lui-même.' : 'La condition a été mal évaluée.', deux: 'Les deux branches ont été exécutées, au lieu d\'une seule.', depart: 'Le calcul est reparti de la valeur de départ, au lieu de la valeur du passage précédent.', mettre: '« ajouter » a été lu comme « mettre » : l\'ancienne valeur a été oubliée.' }[genre]}\n\nL'erreur est au passage $${r}$.`,
              fautes: [{ a: ['1', '2', '3', '4', '5'].filter((k) => k !== String(r)), m: 'Ce passage est bien calculé à partir de la valeur écrite juste au-dessus. Vérifie les autres lignes, une par une.' }]
            });
          },
          () => { // labyrinthe : tourner si un mur est devant
            const DIR = [[0, 1, 'la droite'], [1, 0, 'le bas'], [0, -1, 'la gauche'], [-1, 0, 'le haut']], num = ([i, j]) => 5 * i + j + 1;
            const D = cherche(() => {
              const murs = new Set(); while (murs.size < 6) murs.add(rnd(1, 25));
              const d = { murs, k: rnd(6, 10), c: rnd(1, 25), s: rnd(0, 3) }, bloc = ([i, j]) => i < 0 || j < 0 || i > 4 || j > 4 || murs.has(num([i, j]));
              const va = (k, tour, enchaine) => { let q = [(d.c - 1) / 5 | 0, (d.c - 1) % 5], s = d.s; const L = []; for (let e = 0; e < k; e++) { const w = (z) => [q[0] + DIR[z][0], q[1] + DIR[z][1]]; if (bloc(w(s))) { s = (s + tour) % 4; L.push(0); if (enchaine && !bloc(w(s))) q = w(s); } else { q = w(s); L.push(num(q)); } } return [num(q), L, s]; };
              if (murs.has(d.c)) return null;
              [d.r, d.L] = va(d.k, 1); d.gauche = va(d.k, 3)[0]; d.vite = va(d.k, 1, true)[0]; d.moins = va(d.k - 1, 1)[0]; d.plus = va(d.k + 1, 1)[0]; return d;
            }, (d) => d && d.L.filter((v) => !v).length > 1 && d.L.filter((v) => !v).length < d.k / 2 && new Set(d.L).size > 4 && ![d.c, d.vite, d.gauche].includes(d.r) && !/(^|,)0,0(,|$)/.test(d.L.join()));
            const u = 48, [i, j] = [(D.c - 1) / 5 | 0, (D.c - 1) % 5], [dy, dx] = DIR[D.s], M = [j * u + u / 2 + 3, i * u + u / 2 + 4]; let dessin = '';
            for (let n = 1; n <= 25; n++) { const x = ((n - 1) % 5) * u, y = ((n - 1) / 5 | 0) * u, m = D.murs.has(n); dessin += rect(x, y, u, u, { fond: m ? C.encre : undefined, f: m ? 0.75 : 0, c: C.gris, w: 1 }) + (m ? '' : T(x + 11, y + 15, n, { t: 12 })); }
            dessin += rect(0, 0, 5 * u, 5 * u, { c: C.encre, w: 3 }) + polygone([[M[0] + 13 * dx, M[1] + 13 * dy], [M[0] - 9 * dx - 9 * dy, M[1] - 9 * dy + 9 * dx], [M[0] - 9 * dx + 9 * dy, M[1] - 9 * dy - 9 * dx]], { fond: C.rouge, f: 0.9, c: C.rouge, w: 1 });
            const W = [...D.murs].sort((a, b) => a - b);
            return exo({
              title: 'Un robot dans un labyrinthe', skill: 'Exécuter une condition dans une boucle',
              statement: `Le robot (triangle rouge) est sur la case $${D.c}$, tourné vers ${DIR[D.s][2]}. Les cases pleines sont des murs, et le bord du plan est aussi un mur.${fig(`Plan de 5 lignes et 5 colonnes. Les cases sont numérotées de 1 à 25, ligne par ligne, de gauche à droite. Murs : cases ${W.join(', ')}. Le robot est sur la case ${D.c}, tourné vers ${DIR[D.s][2]}.`, dessin)}${scratch(`répéter ${D.k} fois`, '    si (mur devant) alors', '        tourner à droite de 90 degrés', '    sinon', '        avancer d\'une case')}Sur quelle case le robot termine-t-il ?`, answer: String(D.r),
              hint1: 'Pose ton doigt sur le robot et exécute un passage à la fois. À chaque passage, il tourne **ou** il avance.', hint2: `Compte les $${D.k}$ passages. Un passage où le robot tourne sur place compte aussi.`,
              solution: `Voici les $${D.k}$ passages :${tableau([['Passage', 'Le robot…'], ...D.L.map((v, e) => [`$${e + 1}$`, v ? `avance sur la case $${v}$` : 'tourne sur place'])])}Le robot termine sur la case $${D.r}$.`,
              fautes: prevues(D.r, [[D.c, 'C\'est la case de départ. Exécute les passages un par un.'], [D.vite, 'Quand il y a un mur devant, le robot tourne, et le passage est fini. Il n\'avance qu\'au passage suivant.'], [D.gauche, 'Mets-toi à la place du robot : sa droite n\'est la tienne que s\'il est tourné vers le haut.'], [D.moins, 'C\'est ce qu\'on obtient avec un passage de moins. Recompte les passages.'], [D.plus, 'C\'est ce qu\'on obtient avec un passage de trop. Un passage où le robot tourne sur place compte aussi.']])
            });
          },
          () => { // une règle, un script : où ne sont-ils pas d'accord ?
            const ecart = pick([1, 2, 2, 3]) * pick([1, -1]), [base, X] = pick([
              [rnd(5, 14), (a) => ({ sujet: `L'entrée d'une piscine est gratuite ${pick([`jusqu'à $${a}$ ans inclus`, `pour les moins de $${a + 1}$ ans`])}. Pour les autres, elle coûte $5$ €.`, q: 'Quel âge ?', bas: 'Gratuit', haut: '5 euros', quoi: ['âge entier'] })],
              [rnd(109, 129), (a) => ({ sujet: `Un manège est réservé aux personnes qui mesurent ${pick([`au moins $${a + 1}$ cm`, `plus de $${a}$ cm`])}.`, q: 'Quelle taille ?', bas: 'Trop petit', haut: 'Tu peux monter', quoi: ['taille entière', ', en cm,', 'laquelle'] })],
              [rnd(24, 59), (a) => ({ sujet: `Dans un magasin, la livraison est offerte ${pick([`à partir de $${a + 1}$ € d'achats`, `pour plus de $${a}$ € d'achats`])}. Sinon, elle coûte $4$ €.`, q: 'Quel montant ?', bas: '4 euros', haut: 'Offerte', quoi: ['montant entier', ', en euros,'] })]]);
            const A = base, Z = X(A), i = rnd(0, 1), S = A + ecart; // le script range dans « bas » les nombres jusqu'à S
            const R = []; for (let v = Math.min(A, S) + 1; v <= Math.max(A, S); v++) R.push(v);
            const grand = rnd(0, 1), bon = grand ? R[R.length - 1] : R[0], [nom, unite = '', pour = 'lequel'] = Z.quoi, quel = `${pour === 'lequel' ? 'le' : 'la'} plus ${grand ? 'grand' : 'petit'}${pour === 'lequel' ? '' : 'e'}`;
            const c = i ? S + 1 : S, dit = (v, l) => (v <= l ? Z.bas : Z.haut), lignes = i ? [`si (réponse < ${c}) alors`, `    dire [${Z.bas}]`, 'sinon', `    dire [${Z.haut}]`] : [`si (réponse > ${c}) alors`, `    dire [${Z.haut}]`, 'sinon', `    dire [${Z.bas}]`];
            const autour = [...new Set([A - 1, A, A + 1, A + 2, c - 1, c, c + 1])].filter((v) => !R.includes(v)), vus = [R[0] - 1, ...R, R[R.length - 1] + 1];
            return exo({
              title: 'Tester un script autour de la limite', skill: 'Mettre au point un script en testant des valeurs',
              statement: `${Z.sujet} Voici le script écrit pour cette règle.${scratch(`demander [${Z.q}] et attendre`, lignes)}Ce script contient une erreur : il se trompe pour un ou plusieurs nombres. ${pour === 'lequel' ? 'Quel' : 'Quelle'} est **${quel}** ${nom}${unite} pour ${pour} il se trompe ?`, answer: String(bon),
              hint1: 'Compare la règle et le script pour des nombres proches de la limite, un par un.', hint2: `Commence par $${vus[0]}$ : que dit la règle ? Que dit le script ?`,
              solution: `On teste les nombres proches de la limite.${tableau([['Nombre', 'Règle', 'Script'], ...vus.map((v) => [`$${v}$`, dit(v, A), dit(v, S)])])}En dehors de ce tableau, la règle et le script sont toujours d'accord. ${R.length > 1 ? `Le script se trompe pour $${R.slice(0, -1).join('$, $')}$ et $${R[R.length - 1]}$ : ${quel} est $${bon}$.` : `Le script ne se trompe que pour $${bon}$.`}`,
              fautes: [...(R.length > 1 ? [{ a: R.filter((v) => v !== bon).map(String), m: `Le script se trompe bien pour ce nombre, mais on demande ${quel}. Teste aussi les nombres voisins.` }] : []), { a: autour.map(String), m: 'Pour ce nombre, la règle et le script disent la même chose. Teste les nombres voisins, un par un.' }]
            });
          }
        ],
        4: [
          () => { // remonter les deux branches, puis vérifier la condition
            const s = pick(['>', '<']), deux = pick([true, true, false]), ENV = { '+': '-', '-': '+' }, inv = (o, y) => (o.s === '*' ? y / o.k : OPS[ENV[o.s]].f(y, o.k)), invM = (o, y) => (o.s === '*' ? `${y} \\div ${o.k}` : `${y} ${ENV[o.s]} ${o.k}`);
            const D = cherche(() => { const [A, B] = s === '>' ? [op('-', rnd(3, 15)), op(...pick([['*', rnd(2, 4)], ['+', rnd(3, 15)]]))] : [op(...pick([['*', rnd(2, 4)], ['+', rnd(3, 15)]])), op('-', rnd(3, 15))]; return { A, B, l: rnd(8, 30), y: rnd(6, 40) }; }, (d) => {
              d.u = inv(d.A, d.y); d.v = inv(d.B, d.y); d.uok = vrai(d.u, s, d.l); d.vok = !vrai(d.v, s, d.l);
              return Number.isInteger(d.u) && Number.isInteger(d.v) && d.u !== d.v && d.u > 0 && d.v > 0 && (deux ? d.uok && d.vok : d.uok !== d.vok && (d.uok ? d.v > d.u : d.u > d.v));
            });
            const R = [...(D.uok ? [D.u] : []), ...(D.vok ? [D.v] : [])].sort((a, b) => a - b), tous = [D.u, D.v].sort((a, b) => a - b), bon = Math.max(...R), vu = (x, ok) => `« $${x} ${s} ${D.l}$ » est ${vrai(x, s, D.l) ? 'vrai' : 'faux'} : ${ok ? 'c\'est bien la branche suivie, ce nombre convient' : 'le script aurait suivi l\'autre branche, ce nombre ne convient pas'}`;
            return exo({
              title: 'Défi : le plus grand nombre de départ', skill: 'Remonter un script qui contient une condition',
              statement: `On tape un nombre, puis ce script s'exécute.${scratch('demander [Un nombre ?] et attendre', `si (réponse ${s} ${D.l}) alors`, `    dire (${D.A.t.replace('n', 'réponse')})`, 'sinon', `    dire (${D.B.t.replace('n', 'réponse')})`)}Le lutin dit $${D.y}$. Quel est **le plus grand** nombre que l'on a pu taper ?`, answer: String(bon),
              hint1: 'On ne sait pas quelle branche a été suivie. Étudie les deux cas l\'un après l\'autre.', hint2: 'Dans chaque cas, retrouve le nombre de départ, puis vérifie que la condition envoie bien ce nombre dans cette branche.',
              solution: `**Si la branche « alors » a été suivie**, on a tapé $${invM(D.A, D.y)} = ${D.u}$. ${vu(D.u, D.uok)}.\n\n**Si la branche « sinon » a été suivie**, on a tapé $${invM(D.B, D.y)} = ${D.v}$. ${vu(D.v, D.vok)}.\n\n${R.length > 1 ? `Il y a deux possibilités, $${R[0]}$ et $${R[1]}$. La plus grande est $${bon}$.` : `La seule possibilité est $${bon}$.`}`,
              fautes: prevues(bon, [[tous[deux ? 0 : 1], deux ? 'Ce nombre convient, mais est-ce le plus grand ? Remonte aussi l\'autre branche du script.' : 'Exécute le script avec ce nombre : la condition l\'envoie-t-elle dans la branche que tu as remontée ?'], [D.y, 'C\'est le nombre dit par le lutin. On cherche celui qui a été tapé.'], [(vrai(D.y, s, D.l) ? D.A : D.B).f(D.y), 'Tu as exécuté le script avec le nombre dit par le lutin. Il faut faire le chemin inverse.']])
            });
          },
          () => { // valeurs qui reviennent : division euclidienne
            const D = cherche(() => { const p = rnd(3, 6), j = rnd(1, p - 1), g = rnd(2, 6), l = rnd(8, 30); return { p, a: g * j, b: g * (p - j), l, x: rnd(l - g * j + 1, l + g * (p - j)), N: pick([40, 50, 60, 70, 80, 100, 150, 200]), ok: G.gcd(j, p) === 1 }; }, (d) => d.ok && d.x > 0 && d.l - d.a >= 0 && d.a !== d.b && d.N % d.p);
            const V = [D.x]; for (let i = 0; i < D.p; i++) { const n = V[i]; V.push(n > D.l ? n - D.a : n + D.b); }
            const q = Math.floor(D.N / D.p), r = D.N % D.p;
            return exo({
              title: 'Défi : une boucle qui tourne en rond', skill: 'Repérer une régularité dans une boucle',
              statement: `On exécute ce script.${scratch(`mettre [n] à ${D.x}`, `répéter ${D.N} fois`, `    si (n > ${D.l}) alors`, `        ajouter ${-D.a} à [n]`, '    sinon', `        ajouter ${D.b} à [n]`, 'dire (n)')}Quel nombre le lutin dit-il ?`, answer: String(V[r]),
              hint1: 'Exécute les premiers passages à la main et note les valeurs de $n$. Que remarques-tu ?', hint2: `Au bout de $${D.p}$ passages, $n$ retrouve sa valeur de départ. Combien de fois cela se produit-il en $${D.N}$ passages ?`,
              solution: `On note $n$ après chaque passage.${tableau([['Passages', ...V.map((_, i) => `$${i}$`)], ['$n$', ...V.map((v) => `$${v}$`)]])}Après $${D.p}$ passages, $n$ vaut de nouveau $${D.x}$ : tout recommence.\n\nOr $${D.N} = ${D.p} \\times ${q} + ${r}$. Après $${D.p * q}$ passages, $n$ vaut $${D.x}$. Il reste $${r}$ ${r > 1 ? 'passages' : 'passage'} : $n$ vaut $${V[r]}$.\n\nLe lutin dit $${V[r]}$.`,
              fautes: prevues(V[r], [[D.x, 'C\'est la valeur de départ. Elle revient régulièrement, mais est-ce bien le cas au tout dernier passage ?'], ...V.slice(1).map((v) => [v, 'Cette valeur apparaît bien dans la boucle, mais à un autre moment. Combien de passages faut-il pour revenir à la valeur de départ ? Compte à partir de là.']), [D.x + D.N * D.b, 'La condition change en cours de route. Exécute quelques passages : $n$ n\'augmente pas toujours.'], [r, 'Si tu as compté des passages, il te reste à lire la valeur de $n$ qui leur correspond.']])
            });
          },
          () => { // scripts équivalents
            const l = rnd(9, 40), [X, Y] = pick([['Gagné', 'Perdu'], ['Ouvert', 'Fermé'], ['Oui', 'Non']]), si = (c, u, v) => `\`si ${c} alors dire [${u}]${v ? ` sinon dire [${v}]` : ''}\``, puis = (c, u, d, v) => `\`si ${c} alors dire [${u}]\` puis \`si ${d} alors dire [${v}]\``, LIM = `Pour $${l}$, le script de départ dit « ${Y} »`;
            const V = [
              [si(`(n < ${l + 1})`, Y, X), `Les entiers plus petits que $${l + 1}$ sont ceux qui ne dépassent pas $${l}$ : le lutin dit « ${Y} » pour les mêmes nombres.`],
              [si(`(non (n > ${l}))`, Y, X), 'La condition est contraire et les deux branches sont échangées : rien ne change.'],
              [si(`((n = ${l}) ou (n < ${l}))`, Y, X), `Cette condition est vraie jusqu'à $${l}$ compris, exactement quand « n > ${l} » est faux.`],
              [puis(`(n > ${l})`, X, `(n < ${l + 1})`, Y), 'Pour chaque entier, une seule des deux conditions est vraie : le lutin parle une seule fois, et dit le bon mot.']];
            const F = [
              [si(`(n < ${l})`, Y, X), `${LIM}. Ici, « ${l} < ${l} » est faux, donc il dit « ${X} ».`],
              [si(`(n > ${l + 1})`, X, Y), `Pour $${l + 1}$, le script de départ dit « ${X} ». Ici, « ${l + 1} > ${l + 1} » est faux, donc il dit « ${Y} ».`],
              [si(`(n > ${l - 1})`, X, Y), `${LIM}. Ici, « ${l} > ${l - 1} » est vrai, donc il dit « ${X} ».`],
              [puis(`(n > ${l})`, X, `(n < ${l})`, Y), `${LIM}. Ici, les deux conditions sont fausses pour $${l}$ : le lutin ne dit rien.`],
              [si(`(n > ${l})`, Y, X), 'Les deux branches sont échangées, mais la condition est la même : le lutin dit toujours l\'autre mot.']];
            const v = rnd(1, 3), choisis = [...melange(V).slice(0, v).map(([t, p]) => ({ t, v: true, p })), ...melange(F).slice(0, 4 - v).map(([t, p]) => ({ t, v: false, p }))];
            return multi({
              titre: 'Défi : des scripts qui font la même chose', competence: 'Comparer deux instructions conditionnelles',
              sujet: `La variable $n$ contient un nombre **entier**. Voici un script de départ.${scratch(`si (n > ${l}) alors`, `    dire [${X}]`, 'sinon', `    dire [${Y}]`)}Voici quatre autres scripts, écrits en ligne. Le mot « puis » sépare deux blocs « si » placés l'un sous l'autre.`, question: 'Quels scripts font dire exactement la même chose au lutin, pour tous les entiers ?',
              propositions: melange(choisis), indice: 'Deux scripts qui diffèrent pour un seul nombre ne font pas la même chose. Quels nombres faut-il tester en priorité ?', indice2: `Teste chaque script avec $${l - 1}$, $${l}$, $${l + 1}$ et $${l + 2}$.`
            });
          }
        ]
      };
    }
  });
})();

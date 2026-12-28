/**
 * 5N5 (5e, Calcul littéral et équations) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/5N5.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, prenoms, nb, txt, poly, rep, repPoly, exo, qcm, multi, tableau, programme } = G.atelier;
  const { C, fig, rect, polygone, L, T, cote, code, bande } = G.atelierFigures;
  const pgcd = (a, b) => G.gcd(a, b);
  const suite = (n) => [...Array(n).keys()];
  const DEV = { answerType: 'developpement', placeholder: 'Par exemple 5x + 8' };
  /** L'élève a tout regroupé avec x : 2x + 3 devient 5x */
  const colle = (c, b) => ({ a: `${rep(c + b)}x`, m: 'Tu as regroupé les $x$ avec un nombre seul. Ce ne sont pas les mêmes objets : on compte les $x$ d\'un côté, les nombres de l\'autre.' });
  const CACHE = 'Quand un nombre est écrit devant une lettre, un signe $\\times$ est caché entre les deux.';
  const COTE = `Tu as écrit les deux nombres côte à côte. ${CACHE}`;
  /** Deux erreurs qui donnent le même nombre : aucun des deux messages */
  const seuls = (l) => l.filter((x, i) => l.every((y, j) => i === j || y.a !== x.a));
  const UN_CAS = 'Pas besoin de tout essayer : pour prouver qu\'une phrase générale est fausse, un seul cas bien choisi suffit.';

  /** Balance en équilibre : g et d, listes de [texte, largeur, couleur] */
  const balance = (dit, g, d) => {
    const pose = (l, cx) => { const w = l.reduce((s, o) => s + o[1] + 3, -3); let x = cx - w / 2, s = ''; l.forEach(([t, k, c]) => { s += rect(x, -34, k, 32, { fond: c, f: 0.2, c }) + T(x + k / 2, -13, t, { t: 14 }); x += k + 3; }); return s; };
    return fig(dit, L(-150, 0, -14, 0, { w: 4 }) + L(14, 0, 150, 0, { w: 4 }) + L(-82, 0, -82, 20, { w: 2.5 }) + L(82, 0, 82, 20, { w: 2.5 }) + L(-82, 20, 82, 20, { w: 3 }) + polygone([[0, 20], [-20, 54], [20, 54]], { fond: C.gris, f: 0.25 }) + pose(g, -82) + pose(d, 82));
  };

  Object.assign(G, {
    fautes_5N5(q, o) {
      const s = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' '), n = o.nombres(s), D = (x) => o.decimal(x, 4), P = (c) => o.polynome(c);
      switch (q.title) {
        // ---------------------------------------------------------------- écritures
        case 'Signification d\'une écriture littérale':
          if (/\^2\$ \?/.test(s)) return [{ a: /\+ 2$/, m: 'Le petit $2$ en haut n\'est pas un nombre que l\'on ajoute.' }, { a: /./, m: 'C\'est l\'écriture du double. Le petit $2$ en haut ne veut pas dire « deux fois ».' }];
          if (/times.*times/.test(s)) return [{ a: /^\d+[a-z]$/, m: 'Tu as remplacé « lettre $\\times$ lettre » par « $2$ fois la lettre ». C\'est vrai pour une somme, pas pour un produit.' }, { a: /^\(/, m: 'Avec cette parenthèse, le nombre serait lui aussi au carré. Combien de fois est-il écrit dans le produit ?' }, { a: /./, m: 'Compte les lettres : dans cette écriture, il y en a une de trop.' }];
          return [
            { a: /^[a-z]\d$/, m: 'L\'idée est bonne, mais par convention, on écrit le nombre devant la lettre.' },
            { a: /\^/, m: 'Un exposant compte combien de fois un facteur est répété. Ici, la lettre n\'est écrite qu\'une fois.' },
            { a: /0 \+/, m: 'On ne lit pas des dizaines et des unités : la lettre n\'est pas un chiffre. Quel signe est caché ?' },
            { a: /./, m: 'Un signe $+$ ou $-$ s\'écrit toujours. Un seul signe peut être caché ou supprimé devant une lettre.' }
          ];
        case 'Somme, différence ou produit ?': case 'Somme ou produit ?':
          return [
            { a: 'Un quotient', m: 'Un quotient est le résultat d\'une division. Il n\'y a pas de division ici.' },
            { a: /./, m: 'Choisis un nombre pour $x$ et fais le calcul, étape par étape. Cette opération est-elle la **dernière** que tu fais ?' }
          ];
        case 'Successeur, prédécesseur, double': {
          const f = s.replace(/^[\s\S]*réduite : /, ''), k = /double/.test(f) ? 2 : /triple/.test(f) ? 3 : /quadruple/.test(f) ? 4 : 0, e = /successeur/.test(f) ? 1 : -1;
          if (!k) return n.length > 1 && /de \$\d/.test(f) ? [{ a: P([2, n[n.length - 1]]).replace(/x/g, 'n'), m: 'Tu as ajouté le nombre donné, mais le successeur de $n$ n\'est pas $n$ : c\'est l\'entier juste après.' }] : [{ a: P([2, -e]).replace(/x/g, 'n'), m: 'Le successeur vient juste après, le prédécesseur juste avant. As-tu échangé ces deux mots ?' }, { a: '2n', m: 'Tu as compté deux fois $n$. L\'un des deux nombres est le voisin de $n$.' }];
          const apres = /^le (successeur|prédécesseur)/.test(f);
          return [
            { a: P([k, apres ? k * e : e]).replace(/x/g, 'n'), m: `L'ordre compte. Ici, on commence par ${apres ? 'multiplier $n$' : 'chercher le voisin de $n$'}, et on fait l'autre opération ensuite, sur le résultat.` },
            { a: P([k, apres ? -e : -k * e]).replace(/x/g, 'n'), m: 'Le successeur vient juste après, le prédécesseur juste avant. As-tu échangé ces deux mots ?' }
          ];
        }
        // ---------------------------------------------------------------- valeur d'une expression
        case 'Calculer une expression pour une valeur': {
          const m = s.match(/A = (\d+)x\$/);
          return m ? [{ a: `${m[1]}${n[n.length - 1]}`, m: COTE }, { a: D(n[0] + n[1]), m: `Tu as additionné. ${CACHE}` }] : [{ a: D(n[0] * n[1]), m: 'Tu as multiplié. Ici, le signe $+$ est écrit : on ajoute.' }];
        }
        case 'Utiliser une formule': {
          const [k, , c] = n.length > 2 ? n : [n[0], 0, n[1]];
          return [{ a: `${k}${c}`, m: COTE }, { a: D(k + c), m: `Tu as additionné. ${CACHE}` }, ...(k === 4 && c !== 4 ? [{ a: D(c * c), m: 'Tu as calculé l\'aire du carré. La question porte sur le périmètre : applique la formule donnée.' }] : [])];
        }
        case 'Expression à deux lettres': {
          const [p, k, a, b] = n;
          return [{ a: D(p * a - k * b + a + b), m: 'As-tu remplacé $ab$ par une somme ? Entre deux lettres, le signe caché est $\\times$.' }, { a: D(p * a - k * b), m: 'Tu as calculé les deux premiers termes. Il reste le terme $ab$.' }];
        }
        case 'Valeur d\'une expression avec parenthèses': { const [k, b, x] = n; return [{ a: D(k * x + b), m: `Tu as multiplié seulement $${x}$. La parenthèse se calcule en premier, puis on multiplie tout son résultat.` }, { a: D(x + b), m: 'C\'est la valeur de la parenthèse. Il reste une opération.' }]; }
        case 'Formule du périmètre du rectangle': { const [, a, b] = n; return [{ a: D(a * b), m: 'Tu as multiplié les deux dimensions : cela donne l\'aire. Le périmètre est la longueur du tour.' }, { a: D(a + b), m: 'C\'est la valeur de la parenthèse. Il reste une opération.' }, { a: D(2 * a + b), m: 'Tu as doublé seulement la longueur. La parenthèse se calcule en premier, puis on multiplie tout son résultat.' }]; }
        case 'Valeur d\'une expression littérale (b - ax)': { const [b, a, x] = n; return [{ a: D((b - a) * x), m: `Tu as commencé par $${b} - ${a}$. La multiplication est prioritaire : elle se fait avant la soustraction.` }, { a: D(a * x), m: 'C\'est la valeur du produit. Il reste la soustraction.' }]; }
        case 'Valeur d\'une expression littérale (ax + b)': case 'Formule en situation': {
          const club = /club/.test(s), [f, a, x, b] = club ? [n[0], n[1], n[n.length - 1], n[0]] : [0, n[0], n[2], n[1]];
          return seuls([{ a: D(a * (x + b)), m: 'La multiplication est prioritaire : on calcule le produit avant d\'ajouter.' }, ...(club ? [{ a: D((a + f) * x), m: 'Tu as compté l\'inscription à chaque séance. On ne la paie qu\'une fois.' }] : [{ a: D(a + x + b), m: `Tu as tout additionné. ${CACHE}` }]), { a: D(a * x), m: 'C\'est la valeur du produit. Il reste une addition.' }]);
        }
        case 'Valeur d\'une expression littérale (ax - b)': case 'Calcul de la valeur d\'une expression': { const [a, b, x] = n; return [{ a: D(a * x), m: 'C\'est la valeur du produit. Il reste la soustraction.' }, { a: D(a * x + b), m: 'Tu as ajouté à la fin. Relis le signe écrit dans l\'expression.' }, { a: D(a + x - b), m: `Tu as additionné. ${CACHE}` }]; }
        case 'Valeur d\'une expression avec carré': { const x = n[n.length - 1], b = n[n.length - 2]; return [{ a: D(2 * x + b), m: `$${x}^2$ n'est pas $2 \\times ${x}$. Un carré est un nombre multiplié par lui-même.` }, { a: D((x + b) * (x + b)), m: 'Tu as ajouté avant de mettre au carré. Le carré se calcule en premier et ne porte que sur $x$.' }]; }
        case 'Expression avec un carré': {
          const [, a, b, c, x] = s.match(/F = (\d+)x\^2 \+ (\d*)x - (\d+)\$ pour \$x = (\d+)/).map((t) => (t === '' ? 1 : +t));
          return [{ a: D(a * a * x * x + b * x - c), m: `Tu as mis $${a}x$ au carré. Le petit $2$ ne porte que sur $x$ : on calcule $${x}^2$, puis on multiplie.` }, { a: D(2 * a * x + b * x - c), m: `$${x}^2$ n'est pas $2 \\times ${x}$. Un carré est un nombre multiplié par lui-même.` }];
        }
        // ---------------------------------------------------------------- réduire, développer, factoriser
        case 'Réduction d\'une somme de termes en x': case 'Réduction d\'écriture littérale': case 'Réduction de trois termes en x': case 'Réduction avec le terme x seul': case 'Réduction d\'une différence de termes en x': {
          const c = [...s.split('=')[1].matchAll(/([+-]?) ?(\d*)x/g)].map((m) => (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : +m[2])), t = c.reduce((u, v) => u + v, 0), l = [];
          l.push({ a: t === 1 ? '1' : `${t}x^${c.length}`, m: t === 1 ? 'Tu as soustrait les nombres placés devant $x$. Mais ce sont des $x$ que l\'on compte : la lettre reste.' : 'Un exposant apparaît quand on **multiplie** des $x$ entre eux. Ici, on les ajoute ou on les soustrait.' });
          if (t !== 1) l.push({ a: String(t), m: 'Ce sont des $x$ que l\'on compte : la lettre reste dans le résultat.' });
          if (c.some((v) => v < 0)) l.push({ a: `${c.reduce((u, v) => u + Math.abs(v), 0)}x`, m: 'Tu as additionné. Relis le signe entre les deux termes.' });
          else if (c.includes(1)) l.push({ a: t === 2 ? 'x' : `${t - 1}x`, m: 'Un $x$ écrit tout seul compte aussi : $x = 1 \\times x$.' });
          else l.push({ a: `${c.reduce((u, v) => u * v, 1)}x`, m: 'Tu as multiplié les nombres placés devant $x$. Ici, les termes s\'ajoutent.' });
          return l;
        }
        case 'Multiplication d\'un entier par un monôme': { const [a, b] = n; return [{ a: `${a + b === a * b ? 1 : a + b}x`, m: 'Tu as additionné les deux nombres. Le signe est $\\times$ : on a plusieurs fois le même paquet de $x$.' }, { a: `${a * b}`, m: 'Le nombre est bon, mais la lettre $x$ a disparu.' }, { a: `${a * b}x^2`, m: 'La lettre $x$ n\'est écrite qu\'une fois dans ce produit : elle n\'est pas au carré.' }]; }
        case 'Corriger l\'erreur : distributivité': case 'Corriger l\'erreur : réduire une expression': {
          const L1 = [...s.matchAll(/\*\*Ligne \d\*\* : \$=? ?([^$]+)\$/g)].map((m) => m[1].replace(/\s/g, ''));
          return [{ a: L1[L1.length - 1], m: 'Tu as recopié la dernière ligne, mais elle est fausse. Remplace $x$ par $2$ dans la ligne 1, puis dans les suivantes.' }];
        }
        case 'Trouver l\'erreur : distributivité': case 'Trouver l\'erreur : réduire une expression':
          return [{ a: '1', m: 'La ligne 1 est l\'expression de départ : l\'erreur vient après.' }, { a: ['2', '3', '4'].filter((k) => k !== String(q.answer)), m: 'Remplace $x$ par $2$ dans la ligne 1, puis dans chaque ligne. Laquelle est la première à donner un autre nombre ?' }];
        case 'Factoriser une expression': case 'Factoriser complètement': case 'Factoriser avec une aire (rectangles accolés)': case 'Factoriser avec une aire (rectangle découpé)': {
          const m = s.match(/(\d+)x ([+-]) (\d+)/), A = +m[1], B = +m[3], g = pgcd(A, B), S = m[2], f = (k, a, b) => `${k}(${a === 1 ? '' : a}x${S}${b})`, l = [];
          l.push({ a: f(g, A / g, B), m: 'Tu as divisé seulement le terme en $x$. Développe ta réponse : retrouves-tu l\'expression de départ ?' }, { a: f(g, A, B / g), m: 'Tu as divisé seulement le nombre seul. Développe ta réponse : retrouves-tu l\'expression de départ ?' });
          if (B / g === 1) l.push({ a: `${g}(${A / g === 1 ? '' : A / g}x)`, m: 'Un terme a disparu. Quand le facteur commun est le terme entier, il reste $1$ dans la parenthèse.' });
          l.push({ a: f(g, A / g, B / g).replace(S, S === '+' ? '-' : '+'), m: 'Les nombres vont bien, mais regarde le signe entre les deux termes.' });
          return l;
        }
        // ---------------------------------------------------------------- motifs
        case 'Motif évolutif : une étape plus loin': case 'Motif évolutif : écrire une formule': case 'Défi : retrouver l\'étape d\'un motif': {
          const [u, v, w] = q.statement.match(/Étape 1 : (\d+) carrés? ; étape 2 : (\d+) carrés ; étape 3 : (\d+)/).slice(1).map(Number), d = v - u, b = u - d, e = n[n.length - 1];
          if (/une étape/.test(q.title)) return seuls([...(e > 4 ? [{ a: D(w + d), m: 'C\'est le nombre de carrés de l\'étape $4$. Le motif continue.' }] : []), { a: D(u * e), m: `Tu as multiplié l'étape $1$ par $${e}$. Mais les carrés rouges ne sont pas répétés à chaque étape.` }, { a: D(d * e), m: 'Tu as compté les carrés bleus. Il y a aussi des carrés rouges.' }, { a: D(w + d * e), m: `Tu as ajouté $${e}$ colonnes à l'étape $3$. Combien d'étapes y a-t-il vraiment de l'étape $3$ à l'étape $${e}$ ?` }]);
          if (/formule/.test(q.title)) return seuls([{ a: `${d}n`, m: 'Tu as compté les carrés bleus. Il y a aussi des carrés rouges.' }, { a: `n+${d}`, m: `Avec $n = 2$, cette formule donne $${2 + d}$, et non $${v}$. Combien de **colonnes** bleues y a-t-il à l'étape $n$ ?` }, { a: `${d}n+${u}`, m: `Avec $n = 1$, cette formule donne $${d + u}$, et non $${u}$. Ne garde que les carrés qui ne changent pas.` }, { a: `${u}n`, m: `Avec $n = 2$, cette formule donne $${2 * u}$, et non $${v}$. Les carrés rouges ne sont pas répétés.` }, ...(b > 1 && b !== d ? [{ a: `${b}n+${d}`, m: 'As-tu échangé les deux nombres ? Celui qui est devant $n$ est celui que l\'on ajoute à chaque étape.' }] : [])]);
          return [{ a: D(e - b), m: 'C\'est le nombre de carrés bleus. Combien de colonnes peut-on faire avec ?' }, { a: D((e - u) / d), m: 'Tu as retiré tous les carrés de l\'étape $1$. Retire seulement ceux qui ne changent pas, les rouges.' }, { a: D(e / d), m: 'Tu as divisé tous les carrés. Mets d\'abord à part ceux qui ne changent pas, les rouges.' }];
        }
        // ---------------------------------------------------------------- tester
        case 'Trouver la solution parmi plusieurs nombres': {
          const m = s.match(/(\d+)x ([+-]) (\d+) = (\d+)/), f = (x) => +m[1] * x + (m[2] === '+' ? 1 : -1) * m[3];
          return o.nombres(s.split('**')[0]).filter((x) => f(x) !== +m[4]).map((x) => ({ a: D(x), m: `Avec $x = ${x}$, le membre de gauche vaut $${f(x)}$, et non $${m[4]}$. Essaie un autre nombre de la liste.` }));
        }
        case 'Réfuter avec un contre-exemple': case 'Réfuter par un contre-exemple':
          return [{ a: /^On ne/, m: UN_CAS }, { a: /./, m: /parfait/.test(s) ? 'Cette somme est bien un carré parfait : l\'exemple va dans le sens de la phrase. On en cherche un qui la contredit.' : 'Calcule les deux membres pour cette valeur : ils sont égaux. On cherche un cas où ils sont différents.' }];
        case 'Démontrer une propriété': case 'Démontrer : somme de deux nombres pairs':
          return [{ a: /toujours vrai/, m: 'Un exemple montre que c\'est vrai une fois. Il ne prouve pas que c\'est vrai pour tous les entiers.' }, { a: /./, m: 'Remplace les lettres par de petits entiers différents : la première égalité est fausse. Le raisonnement s\'écroule.' }];
        case 'Conjecture avec un tableur': case 'Conjecture avec un programme Scratch':
          return [{ a: /./, m: 'Relis tout le tableau : cette phrase est fausse pour au moins un des essais. Une conjecture doit convenir à tous.' }];
        case 'Démontrer avec un programme de calcul': {
          const [a, m] = n;
          return /ne dépend pas/.test(s)
            ? [{ a: D(a), m: `Le nombre ajouté au début est lui aussi multiplié par $${m}$.` }, { a: `${m}x+${a * m}`, m: `Tu t'es arrêté avant la dernière étape : il reste à soustraire $${m}x$.` }]
            : [{ a: `${m}x+${a * m}`, m: 'Tu as bien développé, mais il reste la dernière étape : la soustraction.' }, { a: 'x', m: 'Essaie avec $10$ : le résultat n\'est pas $10$. Par quoi a-t-on multiplié ?' }];
        }
        // ---------------------------------------------------------------- équations
        case 'Trouver le nombre manquant': { const [a, b] = n.slice(-2); return /- \d+ =/.test(s) ? [{ a: D(b - a), m: 'Tu as soustrait encore une fois. Pour défaire une soustraction, quelle opération faut-il faire ?' }] : [{ a: D(a + b), m: 'Tu as additionné les deux nombres. Remplace $x$ par ta réponse : l\'égalité est-elle vraie ?' }]; }
        case 'Trouver l\'inconnue dans un produit': case 'Défi : trouver x dans ax = b': { const [a, c] = n.slice(-2); return [{ a: D(c - a), m: `Tu as soustrait $${a}$. Mais $x$ est **multiplié** par $${a}$ : quelle est l'opération inverse ?` }, { a: D(a * c), m: `Tu as multiplié par $${a}$. Il faut défaire la multiplication, pas la refaire.` }]; }
        case 'Trouver l\'inconnue dans un quotient': case 'Défi : trouver x dans x / a = b': { const m = s.match(/frac\{x\}\{(\d+)\} = ([\d{},]+)\$/), a = +m[1], c = o.nombres(m[2])[0]; return [{ a: D(c / a), m: `Tu as divisé par $${a}$. Il faut défaire la division, pas la refaire.` }, { a: D(c + a), m: `Tu as ajouté $${a}$. Mais $x$ est **divisé** par $${a}$ : quelle est l'opération inverse ?` }]; }
        case 'Trouver l\'inconnue dans une somme': { const [b, c] = n.slice(-2); return [{ a: D(b + c), m: 'Tu as additionné les deux nombres. Remplace $x$ par ta réponse : l\'égalité est-elle vraie ?' }]; }
        case 'Égalité dont le second membre est nul': {
          const m = s.match(/x ([+-]) ([\d{},]+) = 0/);
          if (m) { const b = o.nombres(m[2])[0]; return [{ a: '0', m: `Si $x$ valait $0$, le membre de gauche ne serait pas nul.` }, { a: D(m[1] === '+' ? b : -b), m: 'Remplace $x$ par ta réponse dans le membre de gauche : trouves-tu $0$ ? Regarde bien le signe.' }]; }
          return [{ a: D(n[0]), m: 'Remplace $x$ par ta réponse dans le membre de gauche : le résultat n\'est pas nul.' }];
        }
        case 'Modéliser par une égalité': {
          if (/colis|sac|valise/.test(s)) return [{ a: D(n[0] + n[1]), m: 'Tu as additionné. La masse totale contient déjà celle des livres.' }];
          if (/partage/.test(s)) return [{ a: D(n[1] / n[0]), m: 'Tu as partagé une nouvelle fois. On connaît une part, on cherche la somme entière.' }];
          if (/carré/.test(s)) return [{ a: D(n[0] / 2), m: 'Tu as partagé le périmètre en deux. Combien de côtés un carré a-t-il ?' }, { a: D(n[0] * 4), m: 'Un côté est plus court que le tour entier : ton résultat est trop grand.' }];
          return [{ a: D(n[0] * n[1]), m: 'Tu as multiplié. On connaît déjà le total : on cherche la valeur d\'un seul objet.' }, { a: D(Math.max(...n) - Math.min(...n)), m: 'Tu as soustrait. Mais le total est obtenu en répétant plusieurs fois la même valeur.' }];
        }
        case 'Défi : utiliser une formule « à l\'envers »': { const [, p, l] = n; return [{ a: D(p / 2), m: 'C\'est le demi-périmètre : la longueur et la largeur ensemble. Il reste une étape.' }, { a: D(p - l), m: 'Tu as retiré une largeur du périmètre entier. Commence par calculer le demi-périmètre.' }, { a: D(p - 2 * l), m: 'Ce sont les deux longueurs ensemble. On en demande une seule.' }]; }
        case 'Pour aller plus loin : Résoudre ax + b = c': case 'Pour aller plus loin : égalité du type ax + b = c': case 'Pour aller plus loin : le nombre pensé': {
          const [a, b, c] = n.slice(-3);
          return [{ a: D(c - b), m: `C'est la valeur de $${a}x$. Il reste une division.` }, { a: D((c + b) / a), m: `Tu as ajouté $${b}$ au lieu de le retirer. On défait une addition par une soustraction.` }, { a: D(c - b - a), m: `Tu as soustrait $${a}$. Mais $x$ est **multiplié** par $${a}$ : on défait une multiplication par une division.` }];
        }
        case 'Pour aller plus loin : inconnue dans les deux membres': {
          const m = s.match(/(\d+)x ([+-]) (\d+) = (\d*)x ([+-]) (\d+)/), [a, c] = [+m[1], +(m[4] || 1)], b = (m[2] === '-' ? -1 : 1) * m[3], d = (m[5] === '-' ? -1 : 1) * m[6];
          return [...(a - c > 1 ? [{ a: D(d - b), m: `C'est la valeur de $${a - c}x$. Il reste une division.` }] : []), { a: D((d + b) / (a - c)), m: 'As-tu retiré le nombre seul au lieu de l\'ajouter, ou l\'inverse ? Fais la même opération dans les deux membres.' }, { a: D((d - b) / (a + c)), m: 'Tu as additionné les termes en $x$. On retire le même nombre de $x$ dans les deux membres.' }];
        }
        default:
          if (/^Tester/.test(q.title)) return [
            { a: /On ne peut pas/, m: 'On peut toujours tester un nombre : on remplace $x$, on calcule chaque membre, puis on compare.' },
            { a: /deux côtés/, m: 'La lettre $x$ a le droit d\'être dans les deux membres. On la remplace partout par le même nombre.' },
            { a: /car \d\d+ [+-] \d/, m: 'Le nombre a été collé à celui qui est devant $x$. Un signe $\\times$ est caché entre les deux.' },
            { a: /./, m: 'Cette justification ne tient pas. Remplace $x$ partout, calcule en respectant les priorités, puis compare les deux membres.' }
          ];
          return [];
      }
    },

    familles_5N5() {
      return {
        1: [
          () => { // longueur d'une bande : compter les x et les nombres
            const m = rnd(2, 4), N = m === 4 ? [rnd(2, 9)] : [rnd(2, 9), rnd(2, 9)], t = N.reduce((s, x) => s + x, 0), parts = melange([...Array(m).fill('x'), ...N.map(String)]);
            return exo(Object.assign({
              title: 'Longueur d\'une bande en morceaux', skill: 'Produire et réduire une expression littérale',
              statement: `Voici une bande faite de plusieurs morceaux. Les longueurs sont en centimètres.${bande(parts.map((s) => ({ v: s === 'x' ? 3 : 2, t: s, c: s === 'x' ? C.bleu : C.orange })), { dit: `Bande formée de morceaux mis bout à bout. Longueurs, de gauche à droite : ${parts.join(', ')}.` })}Quelle est la longueur totale de la bande, en fonction de $x$ ? Donner une expression réduite.`,
              answer: repPoly([m, t]), hint1: 'Compte à part les morceaux de longueur $x$ et les morceaux dont on connaît la longueur.', hint2: `Il y a $${m}$ morceaux de longueur $x$ : ensemble, ils mesurent $${m}x$.`,
              solution: `Les $${m}$ morceaux de longueur $x$ mesurent ensemble $${m}x$. ${N.length > 1 ? `Les autres mesurent ensemble $${N.join(' + ')} = ${t}$.` : `L'autre morceau mesure $${t}$.`}\n\nLa longueur totale, en centimètres, est $${m}x + ${t}$. On ne peut pas réduire davantage.`,
              fautes: [colle(m, t), { a: `x^${m}+${t}`, m: 'Les morceaux sont mis bout à bout : leurs longueurs s\'ajoutent. Un exposant viendrait d\'une multiplication.' }, { a: `x+${t}`, m: 'Plusieurs morceaux ont pour longueur $x$. Compte-les tous.' }, { a: `${m}x`, m: 'Tu as compté les morceaux de longueur $x$. Il y a aussi des morceaux dont la longueur est un nombre.' }]
            }, DEV));
          },
          () => { // balance en équilibre
            const v = rnd(1, 3); let x, st, dit, g, d, sol, fautes, h2;
            if (v === 2) {
              const n = rnd(2, 5); let c; [x, c] = cherche(() => { const k = rnd(3, 16) / 2; return [k, k * n]; }, ([k, t]) => Number.isInteger(t) && t - n !== k && t !== 2 * n);
              g = Array(n).fill(['x', 24, C.bleu]); d = [[`${c} kg`, 56, C.orange]]; dit = `Plateau de gauche : ${n} boîtes identiques de masse x. Plateau de droite : un poids de ${c} kg.`;
              st = 'Toutes les boîtes ont la même masse $x$, en kilogrammes.'; h2 = `L'équilibre s'écrit $${n}x = ${c}$.`;
              sol = `L'équilibre s'écrit $${n}x = ${c}$. On divise : $x = ${c} \\div ${n} = ${nb(x)}$.\n\nUne boîte pèse $${nb(x)}$ kg. On contrôle : $${n} \\times ${nb(x)} = ${c}$.`;
              fautes = [{ a: String(c), m: 'C\'est la masse de toutes les boîtes ensemble. On demande la masse d\'une seule.' }, { a: String(c - n), m: `Tu as soustrait le nombre de boîtes. La masse totale est partagée entre $${n}$ boîtes identiques.` }, { a: String(c * n), m: 'Une boîte est plus légère que toutes les boîtes réunies : ton résultat est trop grand.' }];
            } else {
              const [p, a, b] = cherche(() => [rnd(2, 9), rnd(4, 15), v === 3 ? rnd(2, 9) : 0], ([u, y, z]) => y + z - u > 0 && y + z !== 2 * u && y !== u && z !== u && y - u !== 0 && y !== z), c = a + b;
              x = c - p; g = [['x', 34, C.bleu], [`${p} kg`, 50, C.orange]]; d = [[`${a} kg`, 54, C.orange]].concat(b ? [[`${b} kg`, 50, C.orange]] : []);
              dit = `Plateau de gauche : une boîte de masse x et un poids de ${p} kg. Plateau de droite : ${b ? `un poids de ${a} kg et un poids de ${b} kg` : `un poids de ${a} kg`}.`;
              st = 'La boîte a pour masse $x$, en kilogrammes.'; h2 = `L'équilibre s'écrit $x + ${p} = ${b ? `${a} + ${b}` : a}$.`;
              sol = `L'équilibre s'écrit $x + ${p} = ${b ? `${a} + ${b}$, c'est-à-dire $x + ${p} = ${c}` : a}$. On soustrait : $x = ${c} - ${p} = ${x}$.\n\nLa boîte pèse $${x}$ kg. On contrôle : $${x} + ${p} = ${c}$.`;
              fautes = [{ a: String(c), m: 'C\'est la masse posée sur le plateau de droite. À gauche, il n\'y a pas que la boîte.' }, { a: String(c + p), m: 'Tu as additionné tous les poids. Le plateau de droite pèse autant que la boîte **et** le poids posé à côté d\'elle.' }].concat(b && a > p ? [{ a: String(a - p), m: 'As-tu compté tous les poids du plateau de droite ?' }] : []);
            }
            return exo({
              title: 'Balance en équilibre', skill: 'Donner à la lettre le statut d\'inconnue',
              statement: `Cette balance est en équilibre. ${st}${balance(`Balance en équilibre. ${dit}`, g, d)}Quelle est la valeur de $x$ ?`, answer: rep(x),
              hint1: 'En équilibre, les deux plateaux portent la même masse. Écris cette égalité avec $x$.', hint2: h2, solution: sol, fautes
            });
          },
          () => { // le signe égal n'annonce pas un résultat
            const F = [
              () => { const a = rnd(4, 9), b = rnd(3, 9, [a]), v = rnd(0, 1); return [`${v ? a + b : a + b + pick([-2, -1, 1, 2])} = ${a} + ${b}`]; },
              () => { const a = rnd(6, 9), b = rnd(3, 5), k = rnd(1, 2); return [pick([`${a} + ${b} = ${a + k} + ${b - k}`, `${a} + ${b} = ${a + b} + ${k + 1}`])]; },
              () => { const [a, b] = [rnd(3, 6), rnd(3, 6)], p = a * b, k = rnd(2, 5); return [pick([`${a} \\times ${b} = ${p - k} + ${k}`, `${a} \\times ${b} = ${p} + ${k}`])]; },
              () => { const [a, b] = [rnd(2, 5), rnd(3, 7)], k = rnd(3, 9), t = a * b + pick([0, 0, 1, -1, a]); return [`${t + k} - ${k} = ${a} \\times ${b}`]; },
              () => { const [a, b, c] = [rnd(2, 6), rnd(2, 5), rnd(2, 6)], e = pick([c, c, c + 1]); return [`${a * b} \\div ${b} = ${a + c} - ${e}`]; }
            ];
            const val = (e) => { const m = e.trim().split(' '), a = +m[0], b = +m[2]; return m.length === 1 ? a : m[1] === '+' ? a + b : m[1] === '-' ? a - b : m[1] === '\\times' ? a * b : a / b; };
            const P = cherche(() => tire(F, 4).map((f) => { const e = f()[0], [g, d] = e.split(' = ').map(val); return { t: `$${e}$`, v: g === d, p: `Le membre de gauche vaut $${g}$, celui de droite $${d}$.` }; }), (l) => { const k = l.filter((x) => x.v).length; return k > 0 && k < 4; });
            return multi({
              titre: 'Le signe égal : vrai ou faux ?', competence: 'Comprendre le sens du signe égal', sujet: 'Voici quatre égalités écrites par un élève. Il s\'est trompé au moins une fois.', question: 'Quelles égalités sont vraies ?', propositions: P,
              indice: 'Le signe $=$ n\'annonce pas un résultat : il dit que les deux membres sont le même nombre.', indice2: 'Pour chaque égalité, calcule tout le membre de gauche, puis tout le membre de droite. Ne t\'arrête pas au premier nombre.'
            });
          }
        ],
        2: [
          () => { // développer avec une aire, en deux morceaux ou avec une bande enlevée
            const k = rnd(3, 9), b = rnd(2, 9, [k]), moins = rnd(1, 3) === 1, a = moins ? 1 : rnd(1, 3), X = a > 1 ? `${a}x` : 'x', h = 66, S = moins ? '-' : '+', inv = !moins && rnd(0, 1);
            const w = moins ? [135, 75] : [150, 90], [g, d] = inv ? [w[1], w[0]] : w, [tg, td] = inv ? [String(b), X] : [X, String(b)];
            const dessin = moins
              ? rect(0, 0, w[0], h, { fond: C.bleu, f: 0.2, c: C.bleu }) + rect(w[0], 0, w[1], h, { c: C.gris, d: '5 4' }) + T(w[0] + w[1] / 2, -8, b, { t: 15 }) + T(-14, h / 2 + 5, k, { t: 15 }) + L(0, h + 14, w[0] + w[1], h + 14, { w: 1.4 }) + L(0, h + 9, 0, h + 19, { w: 1.4 }) + L(w[0] + w[1], h + 9, w[0] + w[1], h + 19, { w: 1.4 }) + T((w[0] + w[1]) / 2, h + 34, 'x', { t: 15 })
              : rect(0, 0, g, h, { fond: C.bleu, f: 0.2, c: C.bleu }) + rect(g, 0, d, h, { fond: C.orange, f: 0.2, c: C.orange }) + T(g / 2, -8, tg, { t: 15 }) + T(g + d / 2, -8, td, { t: 15 }) + T(-14, h / 2 + 5, k, { t: 15 });
            const R = [k * a, (moins ? -1 : 1) * k * b], prod = `${k}(${X} ${S} ${b})`;
            return exo(Object.assign({
              title: 'Développer à l\'aide d\'une aire', skill: 'Développer avec k(a + b) ou k(a - b)',
              statement: moins
                ? `Un rectangle a pour longueur $x$ et pour largeur $${k}$. On enlève la bande en pointillés, de longueur $${b}$ (on suppose $x$ plus grand que $${b}$). Les longueurs sont en centimètres.${fig(`Rectangle de largeur ${k} et de longueur totale x. À droite, une bande de longueur ${b}, en pointillés, est enlevée. La partie coloriée est celle qui reste.`, dessin)}Quelle est l'aire de la partie coloriée, en cm² ? Donner une expression **développée** et réduite.`
                : `Deux rectangles sont accolés pour former un grand rectangle. Les longueurs sont en centimètres.${fig(`Grand rectangle de largeur ${k}, partagé en deux rectangles de longueurs ${tg} et ${td}.`, dessin)}Quelle est l'aire du grand rectangle, en cm² ? Donner une expression **développée** et réduite.`,
              answer: repPoly(R), hint1: moins ? 'Calcule l\'aire du rectangle entier, puis celle de la bande enlevée.' : 'Calcule l\'aire de chacun des deux rectangles.', hint2: moins ? `Le rectangle entier a pour aire $${k} \\times x$.` : `L'un des deux a pour aire $${k} \\times ${X}${a > 1 ? ` = ${k * a}x` : ''}$.`,
              solution: moins
                ? `Le rectangle entier a pour aire $${k}x$. La bande enlevée a pour aire $${k} \\times ${b} = ${k * b}$.\n\nL'aire coloriée, en cm², est donc $${poly(R)}$.\n\nAutre écriture : la partie coloriée a pour longueur $x - ${b}$, et $${prod} = ${poly(R)}$.`
                : `Les deux rectangles ont pour aires $${k} \\times ${X} = ${k * a}x$ et $${k} \\times ${b} = ${k * b}$.\n\nL'aire totale, en cm², est donc $${poly(R)}$.\n\nAutre écriture : la longueur totale est $${X} + ${b}$, et $${prod} = ${poly(R)}$.`,
              fautes: [{ a: repPoly([k * a, moins ? -b : b]), m: `La largeur $${k}$ multiplie les **deux** longueurs. L'un des deux rectangles n'a pas la bonne aire.` }].concat(moins ? [{ a: repPoly([k, k * b]), m: 'Tu as ajouté l\'aire de la bande. Relis l\'énoncé : cette bande est enlevée.' }] : [colle(k * a, k * b), { a: repPoly([2 * a, 2 * b + 2 * k]), m: 'C\'est le périmètre du grand rectangle. On demande son aire.' }, { a: repPoly([a, b + k]), m: 'Tu as additionné les longueurs. Pour une aire, on multiplie la longueur par la largeur.' }])
            }, DEV));
          },
          () => { // écritures égales pour tous les nombres
            const k = rnd(4, 9), b = rnd(2, 6), c = rnd(2, k - 2), dev = rnd(0, 1), cible = dev ? `${k}(x + ${b})` : `${k}x`, d = pick([2, 3].filter((u) => k % u === 0)) || 0;
            const V = dev
              ? [[`${k}x + ${k * b}`, `$${k}$ multiplie les deux termes : $${k}x + ${k * b}$.`], [`(${b} + x) \\times ${k}`, 'On peut changer l\'ordre des termes, puis celui des facteurs.'], [`${c}x + ${k * b} + ${k - c}x`, `On réduit : $${c}x + ${k - c}x = ${k}x$. On trouve la forme développée $${k}x + ${k * b}$.`]]
              : [[`${c}x + ${k - c}x`, `$${c} + ${k - c} = ${k}$ : on obtient bien $${k}x$.`], [`x \\times ${k}`, 'On peut changer l\'ordre des facteurs.'], [`${k - 1}x + x`, `$x = 1 \\times x$, donc on obtient $${k}x$.`], ...(d ? [[`${d} \\times ${k / d}x`, `$${d} \\times ${k / d} = ${k}$.`]] : [])];
            const N = dev
              ? [[`${k}x + ${b}`, `$${k}$ multiplie aussi $${b}$. Pour $x = 0$, on trouve $${b}$ au lieu de $${k * b}$.`], [`x + ${k * b}`, `$${k}$ multiplie aussi $x$. Pour $x = 1$, on trouve $${1 + k * b}$ au lieu de $${k + k * b}$.`], [`${k * b}x`, `Pour $x = 0$, on trouve $0$ au lieu de $${k * b}$.`], [`${k}x + ${k + b}`, `$${k}$ et $${b}$ se multiplient. Pour $x = 0$, on trouve $${k + b}$ au lieu de $${k * b}$.`]]
              : [[`${k} + x`, `Pour $x = 0$, on trouve $${k}$ au lieu de $0$.`], [`${c}x + ${k - c}`, `On ne regroupe pas des $x$ avec un nombre seul. Pour $x = 0$, on trouve $${k - c}$ au lieu de $0$.`], [`x^${k}`, `C'est un produit de $${k}$ facteurs $x$, pas une somme. Pour $x = 1$, on trouve $1$ au lieu de $${k}$.`], [`${k + 1}x - 1`, `Pour $x = 0$, le calcul ne donne pas $0$. On retire $1$, et non $x$.`]];
            const v = rnd(1, 3), P = melange([...tire(V, v).map(([t, p]) => ({ t: `$${t}$`, v: true, p })), ...tire(N, 4 - v).map(([t, p]) => ({ t: `$${t}$`, v: false, p }))]);
            return multi({
              titre: 'Écritures égales à une expression', competence: 'Reconnaître des expressions égales pour tous les nombres', sujet: `On cherche les écritures égales à $${cible}$ pour **tous** les nombres $x$.`, question: 'Quelles écritures conviennent ?', propositions: P,
              indice: 'Développe ou réduis chaque écriture quand c\'est possible.', indice2: 'Pour éliminer une écriture, essaie avec $x = 0$, puis avec $x = 1$ : un seul désaccord suffit.'
            });
          },
          () => { // réduire ax + b avec des décimaux
            const [a, c, b, d] = cherche(() => [rnd(12, 65), rnd(11, 45), rnd(35, 95), rnd(11, 34)].map((x) => x / 10), (l) => l.every((x) => x % 1) && new Set(l).size === 4), moins = a > c + 1 && rnd(0, 1), s = moins ? -1 : 1;
            const r1 = (x) => Math.round(x * 10) / 10, A = r1(a + s * c), B = r1(b - d), E = pick([`${nb(a)}x + ${nb(b)} ${moins ? '-' : '+'} ${nb(c)}x - ${nb(d)}`, `${nb(b)} + ${nb(a)}x - ${nb(d)} ${moins ? '-' : '+'} ${nb(c)}x`]);
            const F = `$${nb(a)}x ${moins ? '-' : '+'} ${nb(c)}x = ${nb(A)}x$`;
            return exo(Object.assign({
              title: 'Réduire avec des nombres décimaux', skill: 'Réduire une expression de la forme ax + b',
              statement: `Réduire l'expression :\n$$A = ${E}$$`, answer: repPoly([A, B]), hint1: 'Regroupe les termes qui contiennent $x$, puis les nombres seuls. Chaque terme garde le signe qui est devant lui.', hint2: `Pour les termes en $x$ : ${F}.`,
              solution: `On regroupe les termes en $x$ : ${F}.\n\nOn regroupe les nombres seuls : $${nb(b)} - ${nb(d)} = ${nb(B)}$.\n\nL'expression réduite est $${nb(A)}x + ${nb(B)}$.`,
              fautes: [{ a: repPoly([A, r1(b + d)]), m: 'Les termes en $x$ sont bons. Pour les nombres seuls, regarde le signe placé devant chacun.' }, { a: repPoly([r1(a - s * c), B]), m: 'Les nombres seuls sont bons. Pour les termes en $x$, regarde le signe placé devant chacun.' }, colle(A, B)]
            }, DEV, { placeholder: 'Par exemple 5,3x + 8,1' }));
          },
          () => { // expression cachée dans un tableau : quatre expressions d'accord sur la première colonne
            const v = pick([8, 12, 14, 16, 18]), a = cherche(() => rnd(3, 6), (x) => x !== 5 && x !== v / 2 && v !== 2 * x), X = [2, 3, ...pick([[5, 10], [4, 10], [6, 8], [4, 7]])];
            const E = [[`$x + ${v - 2}$`, (x) => x + v - 2], [`$${poly([a, v - 2 * a])}$`, (x) => a * x + v - 2 * a], [`$x^2 + ${v - 4}$`, (x) => x * x + v - 4], [`$${v / 2}x$`, (x) => v / 2 * x]], k = rnd(0, 3), f = E[k][1];
            const dit = E.filter((_, i) => i !== k).map(([t, h]) => [t, `Pour $x = 2$, cette expression donne bien $${v}$. Mais pour $x = 3$, elle donne $${h(3)}$ : compare avec le tableau.`]);
            return qcm({
              title: 'Expression cachée dans un tableau', skill: 'Relier une expression et un tableau de valeurs',
              statement: `On a calculé une même expression pour plusieurs valeurs de $x$.${tableau([['$x$', ...X.map((x) => `$${x}$`)], ['résultat', ...X.map((x) => `$${f(x)}$`)]])}Quelle est cette expression ?`,
              bon: E[k][0], faux: dit, hint1: 'Remplace $x$ par $2$ dans chaque expression, puis essaie une autre colonne.', hint2: 'La première colonne ne permet pas de choisir : les quatre expressions y donnent le même résultat. Teste $x = 3$.',
              solution: `On teste les expressions sur chaque colonne. Pour $x = 2$, elles donnent toutes $${v}$.\n\nPour $x = 3$, seule l'expression ${E[k][0]} donne $${f(3)}$. Elle convient aussi pour les autres colonnes : pour $x = ${X[3]}$, elle donne $${f(X[3])}$.`
            });
          }
        ],
        3: [
          () => { // périmètre : longueurs manquantes, côtés codés, longueur en x + b
            const v = rnd(1, 3); let F, R, h1, h2, sol, fautes, cond = 'un nombre positif', dit;
            if (v === 1) { // figure en L
              const b = rnd(2, 6), [h, g] = cherche(() => [rnd(6, 12), rnd(2, 8)], ([u, w]) => u - w >= 2 && u !== 2 * w && u - w !== b && b !== w), W = 190, X = 110, H = 100, Y = 45;
              const P = [[0, 0], [X, 0], [X, H - Y], [W, H - Y], [W, H], [0, H]], ce = [60, 70];
              dit = `Figure en forme de L à six côtés, tous ses angles sont droits. Côté horizontal du haut : x. Côté horizontal de la marche : ${b}. Côté vertical de gauche : ${h}. Petit côté vertical de droite : ${g}. Le grand côté du bas et le côté vertical de la marche n'ont pas de longueur écrite.`;
              F = polygone(P, { fond: C.bleu, f: 0.15 }) + T(X / 2, -8, 'x', { t: 15 }) + T(X + (W - X) / 2, H - Y - 8, b, { t: 15 }) + T(-14, H / 2 + 5, h, { t: 15 }) + T(W + 13, H - Y / 2 + 5, g, { t: 15 });
              R = [2, 2 * (b + h)]; h1 = 'Deux côtés n\'ont pas de longueur écrite. Commence par les trouver.'; h2 = `Le grand côté du bas mesure $x + ${b}$. L'autre côté sans longueur mesure $${h} - ${g} = ${h - g}$.`;
              sol = `Le côté du bas mesure $x + ${b}$. Le côté vertical de la marche mesure $${h} - ${g} = ${h - g}$.\n\nOn additionne les six côtés :\n$$\\begin{gathered} x + ${h - g} + ${b} + ${g} + x + ${b} + ${h} \\\\ = 2x + ${2 * (b + h)} \\end{gathered}$$`;
              fautes = [{ a: repPoly([1, b + h + g]), m: 'Tu as additionné les longueurs écrites. Deux côtés n\'ont pas de longueur écrite : il faut les compter aussi.' }, { a: repPoly([2, 2 * b + h + g]), m: 'Il manque le côté vertical de la marche. Sa longueur se trouve avec les deux autres longueurs verticales.' }];
            } else if (v === 2) { // triangle isocèle
              const a = rnd(2, 4), b = rnd(3, 9), P = [[80, 0], [0, 100], [160, 100]]; cond = `un nombre plus grand que $${b}$`;
              dit = `Triangle isocèle. Un des deux côtés égaux mesure ${a}x. La base mesure ${b}. Les deux côtés égaux portent le même codage.`;
              F = polygone(P, { fond: C.bleu, f: 0.15 }) + code(P[0], P[1], 2) + code(P[0], P[2], 2) + cote(P[0], P[1], `${a}x`, [80, 60]) + T(80, 122, b, { t: 15 });
              R = [2 * a, b]; h1 = 'Que signifient les petits traits dessinés sur deux des côtés ?'; h2 = `Les deux côtés codés ont la même longueur, $${a}x$.`;
              sol = `Les deux côtés codés ont la même longueur, $${a}x$. On additionne les trois côtés :\n\n$${a}x + ${a}x + ${b} = ${2 * a}x + ${b}$.`;
              fautes = [{ a: repPoly([a, b]), m: 'Tu as additionné les longueurs écrites. Regarde le codage : un triangle a trois côtés.' }];
            } else { // rectangle dont la longueur dépend de la largeur
              const b = rnd(2, 9), l = pick([190, 170]);
              dit = `Rectangle. Largeur : x. Longueur : x + ${b}.`;
              F = rect(0, 0, l, 80, { fond: C.bleu, f: 0.15 }) + T(l / 2, -8, `x + ${b}`, { t: 15 }) + T(-14, 45, 'x', { t: 15 });
              R = [4, 2 * b]; h1 = 'Le périmètre est la longueur du tour. Combien de côtés faut-il additionner ?'; h2 = `Il y a deux longueurs égales à $x + ${b}$ et deux largeurs égales à $x$.`;
              sol = `On additionne les quatre côtés :\n$$\\begin{aligned} &(x + ${b}) + x + (x + ${b}) + x \\\\ &= 4x + ${2 * b} \\end{aligned}$$`;
              fautes = [{ a: repPoly([2, b]), m: 'Tu as additionné une longueur et une largeur : c\'est la moitié du tour.' }, { a: repPoly([4, b]), m: `Le nombre $${b}$ fait partie de la longueur. Combien de fois cette longueur est-elle dans le tour ?` }, { a: `x^2+${b}x`, m: 'C\'est l\'aire du rectangle. On demande son périmètre.' }];
            }
            return exo(Object.assign({
              title: 'Périmètre d\'une figure avec une lettre', skill: 'Produire une expression littérale à partir d\'une figure',
              statement: `Les longueurs sont en centimètres, et $x$ désigne ${cond}.${fig(dit, F)}Quel est le périmètre de cette figure, en fonction de $x$ ? Donner une expression réduite.`,
              answer: repPoly(R), hint1: h1, hint2: h2, solution: `${sol}\n\nLe périmètre, en centimètres, est $${poly(R)}$.`, fautes: fautes.concat(colle(R[0], R[1]))
            }, DEV));
          },
          () => { // choisir l'équation, avec les pièges « de plus » et « de moins »
            const a = rnd(3, 9), c = a * rnd(4, 9), [p, q] = prenoms(2);
            const E = { '+': `$x + ${a} = ${c}$`, '-': `$x - ${a} = ${c}$`, '*': `$${a}x = ${c}$`, '/': `$\\dfrac{x}{${a}} = ${c}$` };
            const M = { '+': `Ici, tu ajoutes $${a}$ à $x$ pour trouver $${c}$. Vérifie dans l'histoire : est-ce bien ce qui se passe ?`, '-': `Ici, tu retires $${a}$ à $x$ pour trouver $${c}$. Vérifie dans l'histoire : est-ce bien ce qui se passe ?`, '*': `Ici, tu prends $${a}$ fois $x$ pour trouver $${c}$. Vérifie dans l'histoire : est-ce bien ce qui se passe ?`, '/': `Ici, tu partages $x$ en $${a}$ parts égales de $${c}$. Vérifie dans l'histoire : est-ce bien ce qui se passe ?` };
            const op = pick(['+', '-', '*', '/']), [t, tr] = pick({
              '+': [[`${p.nom} a $${c}$ images. C'est $${a}$ de plus que ${q.nom}, qui en a $x$.`, `${p.nom} a $${a}$ images de plus : si on ajoute $${a}$ à $x$, on trouve $${c}$.`], [`Un plant de tomate mesurait $x$ cm. Il a grandi de $${a}$ cm et mesure maintenant $${c}$ cm.`, `La hauteur a augmenté : si on ajoute $${a}$ à $x$, on trouve $${c}$.`]],
              '-': [[`${p.nom} a $${c}$ images. C'est $${a}$ de moins que ${q.nom}, qui en a $x$.`, `${p.nom} a $${a}$ images de moins : si on retire $${a}$ à $x$, on trouve $${c}$.`], [`Un bus transporte $x$ personnes. À l'arrêt, $${a}$ personnes descendent et personne ne monte. Il en reste $${c}$.`, `Des personnes descendent : si on retire $${a}$ à $x$, on trouve $${c}$.`]],
              '*': [[`${p.nom} a $${c}$ images. C'est $${a}$ fois plus que ${q.nom}, qui en a $x$.`, `${p.nom} en a $${a}$ fois plus : si on multiplie $x$ par $${a}$, on trouve $${c}$.`], [`$${a}$ entrées identiques à la piscine coûtent $${c}$ € en tout. Une entrée coûte $x$ €.`, `On paie $${a}$ fois le prix $x$ : si on multiplie $x$ par $${a}$, on trouve $${c}$.`]],
              '/': [[`On range $x$ bonbons dans $${a}$ bocaux, le même nombre dans chacun. Il y a $${c}$ bonbons par bocal.`, `On partage les $x$ bonbons entre $${a}$ bocaux : si on divise $x$ par $${a}$, on trouve $${c}$.`], [`${p.nom} a $${c}$ images. C'est $${a}$ fois moins que ${q.nom}, qui en a $x$.`, `${p.nom} en a $${a}$ fois moins : si on divise $x$ par $${a}$, on trouve $${c}$.`]]
            }[op]);
            return qcm({
              title: 'Choisir l\'équation d\'un problème', skill: 'Modéliser un problème par une équation', statement: `${t}\n\nQuelle équation traduit cette situation ?`,
              bon: E[op], faux: Object.keys(E).filter((k) => k !== op).map((k) => [E[k], M[k]]),
              hint1: 'Qui a la plus grande valeur : $x$, ou le nombre obtenu à la fin ?', hint2: 'Raconte la situation en partant de $x$ : que fait-on à $x$ pour arriver à l\'autre quantité ?',
              solution: `${tr}\n\nL'équation est ${E[op]}. Attention : les mots « de plus » ou « de moins » ne suffisent pas, il faut savoir **qui** en a le plus.`.replace(/ Attention[\s\S]*$/, (m) => (/ de (plus|moins) que/.test(t) ? m : ''))
            });
          },
          () => { // d'un script à une expression
            const v = rnd(1, 3), k = rnd(2, 6), a = rnd(2, 9, [k]); let l, R, pas, fautes;
            if (v === 1) {
              const b = cherche(() => rnd(1, 9), (x) => x !== a && x !== k * a && x !== k * a - a && x < k * a); R = [k, k * a - b];
              l = [`mettre r à (réponse + ${a})`, `mettre r à (r * ${k})`, `mettre r à (r - ${b})`]; pas = [`x + ${a}`, `${k}(x + ${a}) = ${k}x + ${k * a}`, `${k}x + ${k * a} - ${b} = ${poly(R)}`];
              fautes = [{ a: repPoly([k, a - b]), m: `La deuxième étape multiplie **toute** la valeur de r par $${k}$, donc aussi le nombre ajouté juste avant.` }, { a: repPoly([k, k * a]), m: 'Tu t\'es arrêté avant la dernière étape du script.' }, { a: repPoly([k, k * a + b]), m: 'Relis la dernière étape du script : ajoute-t-on, ou soustrait-on ?' }];
            } else if (v === 2) {
              const j = cherche(() => rnd(2, 5), (x) => x !== k && x + k !== k * x); R = [k * j, a * j];
              l = [`mettre r à (réponse * ${k})`, `mettre r à (r + ${a})`, `mettre r à (r * ${j})`]; pas = [`${k}x`, `${k}x + ${a}`, `${j}(${k}x + ${a}) = ${poly(R)}`];
              fautes = [{ a: repPoly([k * j, a]), m: `La dernière étape multiplie **toute** la valeur de r par $${j}$, donc aussi le nombre ajouté juste avant.` }, { a: repPoly([k, a * j]), m: `La dernière étape multiplie **toute** la valeur de r par $${j}$, donc aussi le terme en $x$.` }, { a: repPoly([k, a]), m: 'Tu t\'es arrêté avant la dernière étape du script.' }];
            } else {
              R = [k + 1, a]; l = [`mettre r à (réponse * ${k})`, 'mettre r à (r + réponse)', `mettre r à (r + ${a})`]; pas = [`${k}x`, `${k}x + x = ${k + 1}x`, `${k + 1}x + ${a}`];
              fautes = [{ a: repPoly([k, a]), m: 'À la deuxième étape, on ajoute encore une fois la réponse tapée au départ.' }, { a: `${k}x^2+${a}`, m: 'La deuxième étape est une addition. Des $x$ que l\'on ajoute ne donnent pas un carré.' }];
            }
            return exo(Object.assign({
              title: 'Du script à l\'expression', skill: 'Traduire un programme par une expression littérale',
              statement: `Voici un script, comme dans Scratch. La variable s'appelle r, et le signe * veut dire « multiplié par ».${programme(['quand drapeau vert cliqué', 'demander Quel nombre ? et attendre', ...l, 'dire r'], 'scratch')}On tape un nombre $x$. Que dit le lutin à la fin, en fonction de $x$ ? Donner une expression développée et réduite.`,
              answer: repPoly(R), hint1: 'Après chaque étape, écris la valeur de r avec la lettre $x$. N\'attends pas la fin pour écrire.', hint2: `Après les deux premières étapes de calcul, r vaut $${pas[1].split(' = ').pop()}$.`,
              solution: `On suit la valeur de r, une étape après l'autre.\n\n${['Première', 'Deuxième', 'Troisième'].map((s, i) => `- ${s} étape : r vaut $${pas[i]}$.`).join('\n')}\n\nLe lutin dit $${poly(R)}$. On contrôle avec $x = 1$ : le script donne $${R[0] + R[1]}$, et $${R[0]} + ${R[1]} = ${R[0] + R[1]}$.`,
              fautes: fautes.concat(colle(R[0], R[1]))
            }, DEV));
          }
        ],
        4: [
          () => { // pyramide de briques
            const c = cherche(() => { const l = [rnd(1, 9), rnd(1, 9), rnd(1, 9), rnd(1, 9)], X = pick([[0], [1], [2], [3], [0, 1], [1, 2], [0, 3], [1, 3], [0, 2]]); return l.map((n, i) => (X.includes(i) ? 'x' : n)); }, (l) => new Set(l.filter((n) => n !== 'x')).size > 1 && l[1] !== l[3] && l[0] !== l[2]);
            const P = [1, 3, 3, 1], add = (u, v) => [u[0] + v[0], u[1] + v[1]], base = c.map((n) => (n === 'x' ? [1, 0] : [0, n])), rangs = [base]; while (rangs[rangs.length - 1].length > 1) { const r = rangs[rangs.length - 1]; rangs.push(r.slice(1).map((v, i) => add(r[i], v))); }
            const e = ([u, v]) => (u ? poly([u, v]) : String(v)), R = rangs[3][0], S = base.reduce(add), M = base.map(([u, v], i) => [u * P[i], v * P[i]]).reduce(add), mur = (plein, w) => fig(plein ? 'La pyramide de briques complétée.' : `Pyramide de dix briques. Rangée du bas, de gauche à droite : ${c.join(', ')}. Au-dessus, une rangée de trois briques vides, une rangée de deux briques vides, puis une brique au sommet, marquée d'un point d'interrogation.`,
              rangs.map((r, k) => r.map((b, i) => rect(i * w + k * w / 2, -k * 34, w, 34, { fond: k ? (k === 3 ? C.orange : null) : C.bleu, f: 0.18 }) + (plein || !k || k === 3 ? T(i * w + (k + 1) * w / 2, -k * 34 + 22, !plein && k === 3 ? '?' : e(b), { t: 14 }) : '')).join('')).join(''));
            if (M[0] !== R[0] || M[1] !== R[1]) throw new Error('5N5 : pyramide');
            return exo(Object.assign({
              title: 'Défi : la brique du sommet', skill: 'Réduire des expressions en plusieurs étapes',
              statement: `Dans cette pyramide, chaque brique contient la **somme** des deux briques placées juste en dessous.${mur(false, 60)}Quelle expression faut-il écrire au sommet ? La donner sous forme réduite.`,
              answer: repPoly(R), hint1: 'Remplis d\'abord la deuxième rangée, en réduisant chaque expression.', hint2: `Deuxième rangée, de gauche à droite : ${rangs[1].map((b) => `$${e(b)}$`).join(' ; ')}.`,
              solution: `On remplit la pyramide rangée par rangée, en réduisant à chaque fois.${mur(true, 68)}L'expression du sommet est $${poly(R)}$.`,
              fautes: [{ a: repPoly(S), m: 'Tu as additionné les quatre briques du bas, une fois chacune. Mais les briques du milieu servent plusieurs fois : remplis les rangées une par une.' }, { a: [repPoly(rangs[2][0]), repPoly(rangs[2][1])], m: 'C\'est une brique de la troisième rangée. Il reste une addition à faire.' }, colle(R[0], R[1])]
            }, DEV));
          },
          () => { // compléter un tour de magie
            const v = rnd(1, 3), k = rnd(3, 9), a = rnd(2, 9, [k]), b = k * a, p = prenom(); let E, but, sol, h2, bon, fautes;
            if (v === 1) {
              bon = b; E = [`Lui ajouter $${a}$.`, `Multiplier le résultat par $${k}$.`, 'Soustraire **le nombre caché**.']; but = `à $${k}$ fois le nombre choisi`; h2 = `Avant la dernière étape, on a $${k}(x + ${a})$. Développe cette expression.`;
              sol = `On note $x$ le nombre choisi. Avant la dernière étape, on a $${k}(x + ${a}) = ${k}x + ${b}$.\n\nPour obtenir $${k}x$, il faut soustraire $${b}$.`;
              fautes = [{ a: String(a), m: `Tu veux annuler le nombre ajouté au début. Mais il a été multiplié par $${k}$ ensuite.` }, { a: String(a + k), m: 'As-tu additionné les deux nombres du programme ? Écris les étapes avec $x$, puis développe.' }];
            } else if (v === 2) {
              bon = a; E = [`Le multiplier par $${k}$.`, `Ajouter $${b}$ au résultat.`, `Diviser le résultat par $${k}$.`, 'Soustraire **le nombre caché**.']; but = 'au nombre choisi au départ'; h2 = `Avant la division, on a $${k}x + ${b}$. Factorise cette expression.`;
              sol = `On note $x$ le nombre choisi. Avant la division, on a $${k}x + ${b} = ${k}(x + ${a})$.\n\nOn divise par $${k}$ : il reste $x + ${a}$. Pour obtenir $x$, il faut soustraire $${a}$.`;
              fautes = [{ a: String(b), m: `Tu veux annuler le nombre ajouté. Mais il a été divisé par $${k}$ ensuite.` }, { a: String(b - k), m: `Quand on divise une somme par $${k}$, on divise chacun de ses termes : on ne soustrait pas $${k}$.` }];
            } else {
              bon = a; E = ['Lui ajouter **le nombre caché**.', `Multiplier le résultat par $${k}$.`, `Soustraire $${b}$.`]; but = `à $${k}$ fois le nombre choisi`; h2 = `Avant de soustraire, il faut avoir $${k}x + ${b}$. Factorise cette expression.`;
              sol = `On note $x$ le nombre choisi. À la fin, on veut $${k}x$. Avant de soustraire $${b}$, il faut donc avoir $${k}x + ${b}$.\n\nOr $${k}x + ${b} = ${k}(x + ${a})$ : le nombre ajouté au début est $${a}$.`;
              fautes = [{ a: String(b), m: `Avec ce nombre, on aurait $${k}$ fois trop : tout ce qu'on ajoute au début est ensuite multiplié par $${k}$.` }, { a: String(b - k), m: `Pour défaire une multiplication par $${k}$, on ne soustrait pas $${k}$.` }];
            }
            return exo({
              title: 'Défi : compléter un tour de magie', skill: 'Démontrer avec le calcul littéral',
              statement: `${p.nom} invente un tour de magie. Un nombre du programme est caché.\n\n- Choisir un nombre.\n${E.map((l) => `- ${l}`).join('\n')}\n\n${p.nom} veut que le résultat soit **toujours** égal ${but}. Quel est le nombre caché ?`, answer: String(bon),
              hint1: 'Note $x$ le nombre choisi et écris le programme étape par étape.', hint2: h2, solution: `${sol}\n\nLe tour marche alors pour tous les nombres, car le calcul est fait avec une lettre.`, fautes
            });
          },
          () => { // toujours, pour certains nombres, jamais
            const a = rnd(2, 7), b = rnd(2, 9), k = rnd(2, 6), c = rnd(1, 9, [b]), cas = pick(['T', 'C', 'J']);
            const [e, sol] = pick({
              T: [[`${k}(x + ${b}) = ${k}x + ${k * b}`, `On développe le membre de gauche : $${k}(x + ${b}) = ${k}x + ${k * b}$. C'est le membre de droite.`], [`${a}x + x = ${a + 1}x`, `Comme $x = 1 \\times x$, on a $${a}x + x = ${a + 1}x$. C'est le membre de droite.`], [`${k}(x + ${b}) - ${k * b} = ${k}x`, `On développe : $${k}x + ${k * b} - ${k * b} = ${k}x$. C'est le membre de droite.`], [`${a}x + ${b} + x = ${b} + ${a + 1}x`, `On réduit le membre de gauche : $${a + 1}x + ${b}$. Dans une somme, l'ordre des termes ne compte pas : c'est le membre de droite.`]],
              C: [[`x^2 = ${k}x`, `Pour $x = ${k}$, on a $${k}^2 = ${k * k}$ et $${k} \\times ${k} = ${k * k}$ : elle est vraie. Pour $x = 1$, on a $1^2 = 1$ et $${k} \\times 1 = ${k}$ : elle est fausse.`], [`${a}x + ${b} = ${a + b}x`, `Pour $x = 1$, les deux membres valent $${a + b}$ : elle est vraie. Pour $x = 0$, ils valent $${b}$ et $0$ : elle est fausse.`], [`${a}x = ${a + k}x`, `Pour $x = 0$, les deux membres valent $0$ : elle est vraie. Pour $x = 1$, ils valent $${a}$ et $${a + k}$ : elle est fausse.`], [`x + ${b} = ${b + a}`, `Pour $x = ${a}$, on a $${a} + ${b} = ${b + a}$ : elle est vraie. Pour $x = 0$, le membre de gauche vaut $${b}$ : elle est fausse.`]],
              J: [[`x + ${b} = x + ${c}`, `Si on ajoute $${b}$ ou $${c}$ au **même** nombre, on n'obtient jamais le même résultat.`], [`${k}(x + ${b}) = ${k}x + ${b}`, `On développe le membre de gauche : $${k}x + ${k * b}$. À $${k}x$, on ajoute $${k * b}$ d'un côté et $${b}$ de l'autre : les résultats sont toujours différents.`], [`${a}x + ${b} = ${a}x + ${c}`, `Au même nombre $${a}x$, on ajoute $${b}$ d'un côté et $${c}$ de l'autre : les résultats sont toujours différents.`], [`${a}x + x + ${b} = ${a + 1}x`, `On réduit le membre de gauche : $${a + 1}x + ${b}$. Il dépasse toujours le membre de droite de $${b}$.`]]
            }[cas]);
            const O = { T: ['Oui, pour tous les nombres', 'Essaie un grand nombre, par exemple $x = 10$. Un seul désaccord suffit pour dire que ce n\'est pas vrai pour tous.'], C: ['Seulement pour certains nombres', 'Ces deux membres sont-ils vraiment égaux pour un nombre et différents pour un autre ? Réduis chaque membre, puis compare.'], J: ['Non, pour aucun nombre', 'Quelques essais ratés ne prouvent rien. Essaie d\'autres nombres simples, sans oublier $0$ et $1$.'] };
            return qcm({
              title: 'Toujours, parfois ou jamais vraie ?', skill: 'Prouver ou réfuter une égalité', statement: `On remplace $x$ par un nombre dans cette égalité :\n$$${e}$$\nCette égalité est-elle vraie ?`,
              bon: O[cas][0], faux: Object.keys(O).filter((x) => x !== cas).map((x) => O[x]), hint1: 'Essaie quelques nombres simples. Puis développe ou réduis chaque membre, quand c\'est possible.', hint2: 'Des essais peuvent réfuter une phrase, mais pas la démontrer. Compare les formes réduites des deux membres.',
              solution: `${sol}\n\n${{ T: 'L\'égalité est vraie pour tous les nombres : le calcul littéral le démontre.', C: 'L\'égalité est vraie seulement pour certains nombres.', J: 'L\'égalité n\'est vraie pour aucun nombre.' }[cas]}`
            });
          },
          () => { // motif qui ne grandit pas régulièrement
            const v = rnd(0, 1), k = rnd(1, v ? 5 : 3), N = rnd(9, 20), f = v ? (n) => n * n + k : (n) => n * (n + k), u = [1, 2, 3].map(f), s = 13; let x0 = 0, body = '';
            [1, 2, 3].forEach((n) => {
              const l = v ? n + 0.5 + k : n + k;
              for (let i = 0; i < n; i++) for (let j = 0; j < (v ? n : n + k); j++) body += rect(x0 + j * s, -(i + 1) * s, s, s, { fond: j < n ? C.bleu : C.orange, f: 0.3, w: 1 });
              if (v) for (let j = 0; j < k; j++) body += rect(x0 + (n + 0.5 + j) * s, -s, s, s, { fond: C.orange, f: 0.3, w: 1 });
              body += T(x0 + Math.max(l * s, 40) / 2, 18, `étape ${n}`, { t: 13 }); x0 += Math.max(l * s, 40) + 16;
            });
            const dit = v ? `À l'étape $n$, il y a $n$ lignes de $n$ carrés bleus et $${k}$ ${k > 1 ? 'carrés orange' : 'carré orange'} : $n^2 + ${k}$ carrés.` : `À l'étape $n$, il y a $n$ lignes de $n + ${k}$ carrés : $n(n + ${k})$ carrés.`;
            return exo({
              title: 'Défi : un motif qui grandit de plus en plus vite', skill: 'Repérer la structure d\'un motif et la traduire par une formule',
              statement: `Voici les trois premières étapes d'un motif.${fig(`Motif évolutif fait de carrés. ${[1, 2, 3].map((n) => (v ? `Étape ${n} : ${n} ${n > 1 ? 'lignes' : 'ligne'} de ${n} ${n > 1 ? 'carrés bleus' : 'carré bleu'}, et ${k} ${k > 1 ? 'carrés orange' : 'carré orange'} à côté` : `Étape ${n} : ${n} ${n > 1 ? 'lignes' : 'ligne'} de ${n + k} carrés, dont ${k} orange`)).join('. ')}.`, body)}Le motif continue de la même façon. Combien de carrés faut-il en tout à l'étape $${N}$ ?`,
              answer: String(f(N)), hint1: 'Le nombre de carrés ajoutés change à chaque étape. Regarde plutôt la forme : combien de lignes, et combien de carrés par ligne ?', hint2: v ? 'À l\'étape $3$, il y a $3$ lignes de $3$ carrés bleus. Et les carrés orange ?' : `À l'étape $3$, il y a $3$ lignes de $${3 + k}$ carrés.`,
              solution: `On ne peut pas ajouter toujours le même nombre : on passe de $${u[0]}$ à $${u[1]}$, puis à $${u[2]}$. On décrit la forme.\n\n${dit}\n\nÀ l'étape $${N}$ : $${v ? `${N}^2 + ${k} = ${N * N} + ${k}` : `${N} \\times ${N + k}`} = ${f(N)}$.`,
              fautes: [{ a: String(u[2] + (N - 3) * (u[2] - u[1])), m: `De l'étape $2$ à l'étape $3$, on ajoute $${u[2] - u[1]}$ carrés. Mais de l'étape $1$ à l'étape $2$, on en ajoute $${u[1] - u[0]}$ : ce nombre change.` }, { a: String(N * N), m: 'Tu as compté les carrés bleus. Il y a aussi des carrés orange.' }, { a: String(u[0] * N), m: `Tu as multiplié l'étape $1$ par le numéro de l'étape. Essaie avec l'étape $${2 * u[0] === u[1] ? 3 : 2}$ : cela ne donne pas le bon nombre.` }, { a: String(2 * N + k), m: 'Pour compter des carrés rangés en lignes, on multiplie le nombre de lignes par le nombre de carrés d\'une ligne.' }]
            });
          }
        ]
      };
    }
  });
})();

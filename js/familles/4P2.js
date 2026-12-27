/**
 * 4P2 (4e, Notion de fonction et programmes de calcul) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Vocabulaire de 4e : valeur de départ, valeur obtenue (jamais f(x), image ni antécédent dans les nouveaux types).
 * Recalcul indépendant : scripts/tests/familles/4P2.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, nb, par, plus, poly, pl, rep, exo, qcm, multi, tableau, programme } = G.atelier;
  const { C, fig, rect, polygone, ligne, L, T, fleche, repere } = G.atelierFigures;

  /** Erreurs prévues [[valeur, message], …] : sans la bonne réponse, sans nombre à plus de deux décimales ; un seul message par valeur, le premier */
  const net = (juste, liste) => {
    const vus = [String(juste).replace(',', '.')];
    return liste.filter(([a]) => { const c = typeof a === 'number' ? String(Math.round(a * 1e6) / 1e6) : a; if ((typeof a === 'number' && !(Math.abs(a * 100 - Math.round(a * 100)) < 1e-6)) || vus.includes(c)) return false; vus.push(c); return true; })
      .map(([a, m]) => ({ a: typeof a === 'number' ? rep(Math.round(a * 1e6) / 1e6) : a, m }));
  };
  const SENS_X = 'Ce nombre est donné dans l\'énoncé. Que cherche-t-on : la valeur de départ, ou la valeur obtenue ?';

  /** Courbe des anciens exercices : points et graduations relus dans le dessin */
  const courbe = (s) => {
    const p = s.match(/<polyline points="([^"]*)"/); if (!p) return null;
    const lire = (re, k) => [...s.matchAll(re)].map((m) => [Number(m[k]), Number(m[3].replace(',', '.'))]);
    const gx = lire(/<text x="([^"]*)" y="([^"]*)" font-size="10" text-anchor="middle"[^>]*>([^<]*)</g, 1), gy = lire(/<text x="([^"]*)" y="([^"]*)" font-size="10" text-anchor="end"[^>]*>([^<]*)</g, 2);
    if (gx.length < 2 || gy.length < 2) return null;
    const v = (g, z, d) => Math.round((g[0][1] + (z - g[0][0] - d) * (g[1][1] - g[0][1]) / (g[1][0] - g[0][0])) * 100) / 100;
    return p[1].split(' ').map((c) => c.split(',').map(Number)).map(([x, y]) => [v(gx, x, 0), v(gy, y, -3)]);
  };
  /** Les deux lignes de nombres d'un tableau de valeurs */
  const lignesTableau = (s) => s.split('\n').filter((l) => /^\| *\$[xy]\$/.test(l)).map((l) => l.split('|').slice(2, -1).map((c) => Number(c.replace(/[$\s]/g, ''))));

  Object.assign(G, {
    fautes_4P2(q, o) {
      const s = q.statement, R = Number(String(q.answer).replace(',', '.')), N = o.nombres(s.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, ''));
      const f = (l) => net(q.answer, l);
      const F = s.match(/y = (-?\d*)x ([+-]) (\d+)/), a = F && Number(F[1] === '' || F[1] === '-' ? `${F[1]}1` : F[1]), b = F && Number(F[2] + F[3]);
      switch (q.title) {
        case 'Calcul à partir d\'une formule': case 'Calcul direct à partir d\'une formule': case 'Formule avec soustraction': case 'Formule et valeur de départ négative': {
          const v = Number(s.match(/x = (-?\d+)/)[1]);
          return f([
            [a * (v + b), `Tu as fait l'addition ou la soustraction en premier. $${a}x$ veut dire $${a} \\times x$, et la multiplication est prioritaire.`],
            [a + v + b, `Tu as additionné $${a}$ et la valeur de $x$. Entre $${a}$ et $x$, il y a un signe $\\times$ qu'on n'écrit pas.`],
            [a * v, `C'est la valeur de $${a}x$. Il reste une opération à faire.`],
            ...(v > 0 ? [[Number(`${a}${v}`) + b, `Tu as collé les deux chiffres. $${a}x$ veut dire $${a} \\times x$.`]] : [[a * -v + b, 'Vérifie le signe du produit : la valeur de départ est négative.'], [a * v - b, `La multiplication est juste. Pour la suite, pars de $${a * v}$ et avance vers la droite.`]]),
            [a * v - b, 'Relis le signe entre les deux termes de la formule : addition ou soustraction ?'],
            [(v - b) / a, `Tu as cherché $x$ pour que $y = ${v}$. Ici, $${v}$ est la valeur de départ : elle remplace $x$.`]
          ]);
        }
        case 'Formule avec un carré': {
          const c = Number(s.match(/y = (\d+)x\^2/)[1]), v = Number(s.match(/x = (-?\d+)/)[1]);
          return f([[c * v * c * v, `Tu as calculé $(${c} \\times ${v})^2$. Le carré ne porte que sur $x$ : il passe avant la multiplication.`], [c * v * 2, 'Tu as multiplié par $2$ au lieu de prendre le carré. Le carré d\'un nombre, c\'est ce nombre multiplié par lui-même.'],
            [v * v, `C'est la valeur de $x^2$. Il reste à multiplier par $${c}$.`], [c * v, 'Tu as oublié le carré : il se calcule avant la multiplication.'], [c + v * v, `Entre $${c}$ et $x^2$, le signe caché est $\\times$, pas $+$.`]]);
        }
        case 'Lire une valeur sur une représentation graphique': {
          const P = courbe(s), x = N[N.length - 1]; if (!P) return [];
          const i = P.findIndex((p) => p[0] === x), l = [[x, SENS_X]];
          for (const k of [i - 1, i + 1]) if (P[k]) l.push([P[k][1], `Tu as peut-être lu la hauteur d'un point voisin. Pars bien de la valeur donnée sur l'axe horizontal, puis rejoins la courbe.`]);
          for (const p of P) if (p[1] === x) l.push([p[0], 'Tu es parti de l\'axe vertical. Le nombre donné se place sur l\'axe horizontal.']);
          return f(l);
        }
        case 'Retrouver une valeur de départ sur une représentation graphique': {
          const P = courbe(s), y = N[N.length - 1], l = [[y, SENS_X]]; if (!P) return [];
          for (const p of P) if (p[0] === y) l.push([p[1], 'Tu es parti de l\'axe horizontal. Le nombre donné se place sur l\'axe vertical.']);
          for (const p of P) l.push([p[0], `À cet endroit, la courbe n'est pas à la hauteur demandée. Pars de la valeur donnée sur l'axe vertical et avance horizontalement.`]);
          return f(l);
        }
        case 'Traduire un programme de calcul par une formule': {
          const [d, k] = N, c = /soustraire/.test(s) ? -d : d, e = (u, v) => o.polynome([u, v]);
          return f([[e(k, c), `Tu as multiplié $x$, mais pas $${Math.abs(c)}$. On multiplie **tout** le résultat de la première étape : mets-le entre parenthèses.`], [e(1, k * c), 'Tu as multiplié un seul des deux termes. $x$ aussi doit être multiplié.'],
            [e(k, k + c), 'Tu as ajouté les deux nombres du programme. En développant, on multiplie chaque terme de la parenthèse.'], [e(k, -k * c), 'Relis la première étape : faut-il ajouter ou soustraire ?']]);
        }
        case 'Construire un graphique : quel point placer ?':
          return [{ a: /./, m: 'Lis l\'abscisse de ce point, puis mets-la à la place de $x$ dans la formule. On n\'obtient pas son ordonnée.' }];
        case 'Construire un graphique : repérer le point mal placé':
          return [{ a: /./, m: 'Ce point correspond bien à une colonne du tableau : $x$ se lit sur l\'axe horizontal, $y$ sur l\'axe vertical.' }];
        case 'Programme de calcul : résultat obtenu': {
          const M = s.match(/ajouter \$?(\d+)[\s\S]*?par \$?(\d+)/), p = Number(M[1]), k = Number(M[2]), x = N.find((n, i) => /5 au départ/.test(s) ? n === 5 : i === N.length - 1);
          return f([[x + p * k, 'Tu as multiplié seulement le nombre ajouté. La multiplication porte sur tout le résultat de la première étape.'], [x * k + p, 'Tu as multiplié avant d\'ajouter. Suis les étapes dans l\'ordre du programme.'],
            [x + p, 'C\'est le résultat de la première étape. Il en reste une.'], [x * p * k, 'La première étape est une addition, pas une multiplication.'], [x + p + k, 'La deuxième étape est une multiplication, pas une addition.']]);
        }
        case 'Programme de calcul à deux opérations': {
          const [k, c, x] = N;
          return f([[k * (x - c), 'Tu as soustrait avant de multiplier. Suis les étapes dans l\'ordre du programme.'], [k * x, 'C\'est le résultat de la première étape. Il en reste une.'], [k * x + c, 'Relis la dernière étape : c\'est une soustraction, pas une addition.'], [x + k - c, 'La première étape est une multiplication, pas une addition.']]);
        }
        case 'Formule avec parenthèse et carré': {
          const M = s.match(/\(x ([+-]) (\d+)\)\^2 ([+-]) (\d+)/), v = Number(s.match(/x = (-?\d+)/)[1]); if (!M) return [];
          const p = Number(M[1] + M[2]), c = Number(M[3] + M[4]), u = v + p;
          return f([[v * v + p * p + c, 'Tu as pris le carré de chaque terme. On calcule d\'abord la parenthèse, puis le carré du résultat.'], [2 * u + c, 'Tu as multiplié la parenthèse par $2$. Le carré d\'un nombre, c\'est ce nombre multiplié par lui-même.'],
            [u * u, 'C\'est la valeur du carré. Il reste la dernière opération.'], [(u + c) * (u + c), 'Tu as pris le carré trop tard : le dernier nombre est en dehors du carré.'], [(Math.abs(v) + p) ** 2 + c, 'La valeur de $x$ est négative : vérifie le calcul de la parenthèse.'], [-u * u + c, 'Le carré d\'un nombre est toujours positif ou nul.']]);
        }
        case 'Carré d\'un nombre négatif dans une formule': {
          const v = Number(s.match(/x = (-?\d+)/)[1]), M = s.match(/x\^2 ([+-]) (\d+)/), c = Number(M[1] + M[2]);
          return f([[-v * v + c, 'Un carré est un nombre multiplié par lui-même. Ici, c\'est le produit de deux nombres négatifs : il est positif.'], [2 * v + c, 'Tu as multiplié par $2$ au lieu de prendre le carré.'], [v * v, 'C\'est la valeur de $x^2$. Il reste une opération.'], [v * v - c, 'Le carré est juste. Relis le signe de la dernière opération.']]);
        }
        case 'Lecture dans un tableau de valeurs': case 'Lire une valeur de départ dans un tableau': {
          const [X, Y] = lignesTableau(s), depart = /départ/.test(q.title), z = Number(s.match(/(?:x|y) = (-?\d+)/)[1]), [A, B] = depart ? [Y, X] : [X, Y], j = B.indexOf(z);
          return f([[z, SENS_X], [j < 0 ? NaN : A[j], depart ? 'Tu as cherché le nombre donné sur la ligne des $x$. C\'est une valeur obtenue : elle est sur la ligne des $y$.' : 'Tu as cherché le nombre donné sur la ligne des $y$. C\'est une valeur de départ : elle est sur la ligne des $x$.'],
            ...B.map((v) => [v, 'Tu as peut-être changé de colonne : les deux nombres sont l\'un au-dessus de l\'autre.'])]);
        }
        case 'Corriger l\'erreur : remplacer par un nombre négatif': {
          const l = [...s.matchAll(/A = (-?\d+)\$/g)].map((m) => Number(m[1]));
          return f(l.length ? [[l[l.length - 1], 'C\'est le résultat de l\'élève, et son travail contient une erreur. Refais les calculs un par un.']] : []);
        }
        case 'Trouver l\'erreur : remplacer par un nombre négatif':
          return f([1, 2, 3].map((k) => [k, k > R ? 'Il y a une erreur avant cette ligne : on cherche la **première** ligne fausse.' : 'Refais le calcul de cette ligne : il est juste.']));
        case 'Formule d\'une grandeur en fonction d\'une autre': {
          const [p0, k, z] = N;
          return f(/a coûté/.test(s)
            ? [[z / k, 'Tu as oublié la prise en charge : enlève-la avant de diviser.'], [z - p0, 'C\'est le prix des kilomètres. Il reste à trouver combien il y en a.'], [z / (p0 + k), 'La prise en charge se paie une seule fois, pas à chaque kilomètre.'], [p0 + k * z, 'Tu as calculé un prix. Le prix est déjà donné : on cherche la distance.']]
            : [[(p0 + k) * z, 'La prise en charge se paie une seule fois, pas à chaque kilomètre.'], [k * z, 'C\'est le prix des kilomètres. Il manque la prise en charge.'], [p0 * z + k, 'Tu as échangé les deux tarifs : lequel dépend de la distance ?'], [p0 + k + z, 'Le prix d\'un kilomètre se multiplie par le nombre de kilomètres.']]);
        }
        case 'Retrouver le nombre de départ d\'un programme': {
          const [p, k, c, r] = N;
          return f([[(r + p) * k - c, 'Tu as appliqué le programme au résultat. Ce nombre est la sortie : il faut remonter, de la dernière étape à la première.'], [(r + c) / k, 'Il reste une étape à remonter : l\'addition du début.'], [(r + c) / k + p, 'Le début du retour est juste. Pour défaire une addition, on soustrait.'],
            [(r - c) / k - p, 'La dernière étape était une soustraction. Pour la défaire, on ajoute.'], [r / k - p, 'Tu as oublié de défaire la dernière étape, la soustraction.'], [r / k + c - p, 'Tu as remonté les étapes dans le mauvais ordre : on commence par défaire la dernière.']]);
        }
        case 'Deux programmes qui donnent le même résultat': {
          const e = [...s.matchAll(/multiplier par \$(\d+)\$ ; (ajouter|soustraire) \$(\d+)\$/g)].map((m) => [Number(m[1]), Number(m[3]) * (m[2] === 'ajouter' ? 1 : -1)]); if (e.length < 2) return [];
          const [[k, m], [c, d]] = e;
          return f([[k * R + m, 'C\'est le résultat commun des deux programmes. On demande le nombre à choisir au départ.'], [(m + d) / (k - c), 'Quand un terme passe d\'un membre à l\'autre, on fait l\'opération inverse. Revois les nombres sans $x$.'], [d - m, 'Il reste à diviser par le nombre de $x$.'], [(d - m) / (k + c), 'Tu as additionné les $x$ des deux membres. On soustrait les $x$ d\'un membre dans les deux.']]);
        }
        case 'Retrouver une valeur de départ': case 'Valeur de départ avec soustraction': case 'Valeur de départ qui donne 0': {
          const y = Number(s.match(/y = (-?\d+)\$/)[1]);
          return f([...(y ? [[a * y + b, `Tu as remplacé $x$ par $${y}$. Or $${y}$ est la valeur obtenue : c'est $y$ qui vaut $${y}$.`]] : [[b, `C'est la valeur de $y$ quand $x = 0$. Ici, c'est $y$ qui vaut $0$.`]]),
            [y - b, `C'est la valeur de $${a}x$. Il reste à diviser par $${a}$.`], [(y + b) / a, 'Pour isoler $x$, on fait l\'opération inverse. Revois le nombre ajouté ou soustrait.'], [y / a, 'Tu as divisé tout de suite. On s\'occupe d\'abord du nombre ajouté ou soustrait.'], [y - b - a, `Entre $${a}$ et $x$, il y a une multiplication. Pour la défaire, on divise.`]]);
        }
        case 'Défi : interpréter une représentation graphique': {
          const P = courbe(s); if (!P) return [];
          const total = P[P.length - 1][0] - P[0][0], temp = /température/.test(s), pas = P[1][0] - P[0][0];
          let nbr = 0; for (let i = 1; i < P.length; i++) if (temp ? P[i][1] === P[i - 1][1] : P[i][1] === P[i - 1][1] && (i === 1 || P[i - 1][1] !== P[i - 2][1])) nbr++;
          return f([[total - R, temp ? 'C\'est la durée pendant laquelle la température est plus basse que la valeur donnée.' : 'C\'est la durée pendant laquelle le cycliste roule. On demande celle des arrêts.'], [total, 'C\'est la durée totale du relevé. On demande seulement une partie.'],
            ...(temp ? [] : [[nbr, 'C\'est peut-être un nombre d\'arrêts. On demande leur durée totale, en minutes.']]), ...P.map((p) => [p[0], 'C\'est peut-être un instant lu sur l\'axe. Une durée se calcule entre le début et la fin de chaque morceau.']), ...[1, 2, 3].map((k) => [R + k * pas, 'Contrôle le début et la fin de chaque morceau de courbe qui convient, puis additionne les durées.']), ...[1, 2, 3].filter((k) => R - k * pas > 0).map((k) => [R - k * pas, 'Contrôle le début et la fin de chaque morceau de courbe qui convient, puis additionne les durées.'])]);
        }
        case 'Défi : reconnaître un programme équivalent': {
          const eff = (t, x) => { const [u, v] = o.nombres(t), g = /soustraire/i.test(t) ? -1 : 1; return /^«\s*Multiplier/.test(t.trim()) ? x * u + g * v : (x + g * u) * v; };
          const [p, k] = N, A = (x) => (x + (/soustraire/.test(s) ? -p : p)) * k, bon = q.options[q.correctIndex];
          return q.options.filter((t) => t !== bon).map((t) => ({ a: t, m: `Essaie avec $1$ : le programme A donne $${A(1)}$, celui-ci donne $${eff(t, 1)}$. Pour être sûr, traduis chaque programme avec $x$, puis développe.` }));
        }
        case 'Défi : modéliser un périmètre par une formule': {
          const [c] = N, P = N[N.length - 1];
          return f([[(P - c) / 2, 'Tu as compté une seule largeur et une seule longueur. Un rectangle a quatre côtés.'], [(P - c) / 4, 'Il y a deux longueurs : le nombre ajouté à $x$ compte donc deux fois.'], [P / 4, 'Tu as fait comme si les quatre côtés étaient égaux.'], [R + c, 'C\'est la longueur du rectangle. On demande $x$, la largeur.'], [P / 2, 'C\'est le demi-périmètre : une largeur plus une longueur.']]);
        }
        case 'Défi : rendre deux programmes équivalents': {
          const M = [...s.matchAll(/(ajouter|multiplier (?:le résultat )?par) \$?(\d+)/g)].map((m) => Number(m[2])); if (M.length < 5) return [];
          const [p, k, , n, l] = M;
          return f([[p * k - n, `Dans le programme B, $${n}$ est lui aussi multiplié par $${l}$.`], [p - n, 'Tu as comparé les nombres ajoutés. Ils sont ensuite multipliés : développe les deux expressions.'], [p * k, 'C\'est le nombre qui apparaît en développant A. Il y en a déjà une partie dans B.'], [p - l * n, `Dans le programme A, $${p}$ est lui aussi multiplié.`], [p * k + l * n, 'Tu as additionné. On cherche ce qui manque au programme B pour arriver au même nombre.']]);
        }
        case 'Défi : choisir entre deux tarifs': {
          const [c, u, v] = N;
          return f([[R - 1, 'Pour ce nombre, les deux prix sont égaux. On veut que A soit **strictement** moins cher.'], [c / v, 'Tu as oublié le prix payé à chaque fois avec le tarif A.'], [c / u, 'Compare les deux tarifs : avec B aussi, on paie à chaque fois.'], [v - u, 'C\'est l\'économie faite à chaque fois avec A. Combien en faut-il pour rembourser la carte ?']]);
        }
        case 'Pour aller plus loin : calculer une image': {
          const M = s.match(/l'image de \$(-?\d+)\$ par \$f\$ est \$(-?\d+)\$/), v = Number(s.match(/Calculer l'image de \$(-?\d+)/)[1]), k = M[2] - M[1] * M[1];
          return f([[k, 'C\'est la valeur de $k$. Il reste à calculer l\'image demandée.'], [-v * v + k, `$(${v})^2$ est positif : c'est le produit de deux nombres négatifs.`], [v * v, 'Tu as calculé le carré. Il reste à tenir compte de $k$.'], [2 * v + k, 'Tu as multiplié par $2$ au lieu de prendre le carré.'], [v * v - k, 'Revois le signe de $k$ : remplace-le dans l\'égalité donnée pour le contrôler.']]);
        }
        case 'Pour aller plus loin : chercher un antécédent': {
          const M = s.match(/l'image de \$(-?\d+)\$ par \$f\$ est \$(-?\d+)\$/), c = Number(s.match(/ax ([+-] \d+)/)[1].replace(' ', '')), r = Number(s.match(/antécédent de \$(-?\d+)/)[1]), k = (M[2] - c) / M[1];
          return f([[k, 'C\'est la valeur de $a$. Il reste à résoudre l\'équation $f(x) = ' + r + '$.'], [k * r + c, `C'est l'image de $${r}$. Un antécédent est une valeur de départ : c'est $f(x)$ qui vaut $${r}$.`], [r - c, 'Il reste à diviser par la valeur de $a$.'], [(r + c) / k, 'Pour isoler $x$, on fait l\'opération inverse. Revois le nombre ajouté ou soustrait.']]);
        }
        case 'Pour aller plus loin : un nombre qui a deux antécédents': {
          const M = s.match(/l'image de \$(-?\d+)\$ par \$f\$ est \$(-?\d+)\$/), k = M[2] - M[1] * M[1];
          return f([[-R, 'C\'est bien un antécédent, mais on demande celui qui est négatif.'], [k, 'C\'est la valeur de $k$. Il reste à chercher les nombres dont l\'image est donnée.'], [R * R, 'C\'est la valeur de $x^2$. Quels nombres ont ce carré ?'], [-R * R, 'Tu as trouvé la valeur de $x^2$, au signe près. Quels nombres ont ce carré ?'], [-R * R / 2, 'Tu as divisé par $2$. On cherche un nombre qui, multiplié par lui-même, donne $x^2$.']]);
        }
        default: return [];
      }
    },

    familles_4P2() {
      return { 1: P1, 2: P2, 3: P3, 4: P4 };
    }
  });

  // ------------------------------------------------------------------ figures
  /** Machine : une ligne par essai, [entrée, sortie] ; « ? » pour le nombre cherché */
  const machine = (essais, op = '?') => fig(`Machine à une opération. ${essais.map(([e, s]) => `Entrée ${e}, sortie ${s}`).join('. ')}.`,
    T(20, -10, 'entrée', { t: 12, c: C.gris }) + T(220, -10, 'sortie', { t: 12, c: C.gris }) + rect(85, 0, 70, 34 * essais.length + 6, { fond: C.bleu, f: 0.14 }) + T(120, 17 * essais.length + 11, op, { t: 22, g: 700 })
    + essais.map(([e, s], i) => T(20, 26 + 34 * i, moins(e), { t: 16, g: 700 }) + T(220, 26 + 34 * i, moins(s), { t: 16, g: 700 }) + fleche([40, 21 + 34 * i], [80, 21 + 34 * i], { w: 1.8 }) + fleche([158, 21 + 34 * i], [198, 21 + 34 * i], { w: 1.8 })).join(''));
  const moins = (v) => String(v).replace('-', '−').replace('.', ',');
  const titres = (P, x1, y1, nx, ny) => T(P.X(0) + 9, P.Y(y1) - 4, ny, { a: 'start', t: 12, c: C.gris }) + T(P.X(x1) + 10, P.Y(0) + 33, nx, { a: 'end', t: 12, c: C.gris });

  // ------------------------------------------------------------------ palier 1
  const OPS = [['ajouter', (x, k) => x + k, (y, k) => y - k], ['soustraire', (x, k) => x - k, (y, k) => y + k], ['multiplier par', (x, k) => x * k, (y, k) => y / k], ['diviser par', (x, k) => x / k, (y, k) => y * k]];
  const en = (t) => t.replace(/ \((.*)\)/, ' en $1');
  const P1 = [
    () => { // une machine, une opération à deviner
      const o = rnd(0, 3), k = o < 2 ? rnd(3, 12) : rnd(2, 6), [mot, aller, retour] = OPS[o], inverse = pick([true, false]);
      const X = cherche(() => [0, 0, 0].map(() => (o === 3 ? k : 1) * rnd(o === 1 ? k + 1 : 2, o === 3 ? 9 : o === 1 ? k + 15 : 12)), ([x, y, z]) => {
        if (new Set([x, y, z]).size < 3) return false;
        const Y = [x, y, z].map((t) => aller(t, k)), [juste, faux] = inverse ? [z, aller(Y[2], k)] : [Y[2], retour(z, k)];
        const autre = [Y[0] - x, Y[1] - y].map((d) => (inverse ? Y[2] - d : z + d));
        return new Set([...Y, x, y, z]).size === 6 && juste !== k && juste !== faux && (o < 2 || !autre.includes(juste));
      });
      const Y = X.map((x) => aller(x, k)), [x, y] = [X[2], Y[2]], juste = inverse ? x : y, donne = inverse ? y : x, d = Y[0] - X[0];
      const signe = ['+', '-', '\\times', '\\div'][o], adm = (e) => (inverse ? y - e : x + e), op = `${mot} $${k}$`, inv = `${['soustraire', 'ajouter', 'diviser par', 'multiplier par'][o]} $${k}$`;
      return exo({
        title: 'Deviner ce que fait une machine', skill: 'Comprendre le lien entre la valeur de départ et la valeur obtenue',
        statement: `Cette machine fait **toujours la même opération**, avec le même nombre (elle ajoute, soustrait, multiplie ou divise).${machine([[X[0], Y[0]], [X[1], Y[1]], inverse ? ['?', y] : [x, '?']])}${inverse ? `Quel nombre est **entré** quand $${y}$ sort ?` : `Quel nombre **sort** quand $${x}$ entre ?`}`, answer: String(juste),
        hint1: 'Cherche une opération qui marche pour les deux premières lignes, pas seulement pour une.', hint2: `La machine sait ${mot} un nombre. Trouve lequel${inverse ? ', puis remonte de la sortie vers l\'entrée' : ''}.`,
        solution: `Dans les deux premières lignes, la machine fait « ${op} » : $${X[0]} ${signe} ${k} = ${Y[0]}$ et $${X[1]} ${signe} ${k} = ${Y[1]}$.\n\n${inverse ? `Pour remonter de la sortie à l'entrée, on fait l'opération inverse, « ${inv} » : on trouve $${x}$.` : `On fait la même chose avec $${x}$ : il sort $${y}$.`}`,
        fautes: net(juste, [
          [inverse ? aller(y, k) : retour(x, k), inverse ? `$${y}$ est une sortie. Tu l'as fait entrer dans la machine : il faut remonter, avec l'opération inverse.` : `$${x}$ est une entrée. Tu es parti de la sortie : lis chaque ligne de gauche à droite.`],
          ...(o > 1 ? [[adm(d), 'Tu as utilisé l\'écart de la première ligne. Vérifie-le sur la deuxième : cet écart change.'], [adm(Y[1] - X[1]), 'Tu as utilisé l\'écart de la deuxième ligne. Vérifie-le sur la première : cet écart change.']] : []),
          [k, 'C\'est le nombre utilisé par la machine. Il reste à faire l\'opération.'], [donne, SENS_X]])
      });
    },
    () => { // un point du graphique, une phrase
      const c = pick([
        { x: 'durée (min)', y: 'distance (km)', xs: [10, 60, 10], ys: [2, 14, 2], qui: 'la distance parcourue par un coureur en fonction de la durée', ph: (a, b) => `Au bout de $${a}$ min, il a parcouru $${b}$ km.`, un: (b) => `Il parcourt $${b}$ km chaque minute.` },
        { x: 'âge (semaines)', y: 'hauteur (cm)', xs: [1, 8, 1], ys: [10, 60, 10], qui: 'la hauteur d\'un plant de tomate en fonction de son âge', ph: (a, b) => `À $${a}$ ${pl(a, 'semaine')}, le plant mesure $${b}$ cm.`, un: (b) => `Le plant grandit de $${b}$ cm chaque semaine.` },
        { x: 'temps (min)', y: 'température (°C)', xs: [1, 8, 1], ys: [20, 100, 10], qui: 'la température de l\'eau d\'une casserole en fonction du temps de chauffage', ph: (a, b) => `Après $${a}$ min, l'eau est à $${b}$ °C.`, un: (b) => `L'eau gagne $${b}$ °C chaque minute.` },
        { x: 'quantité (kg)', y: 'prix (€)', xs: [1, 8, 1], ys: [4, 24, 2], qui: 'le prix payé pour des cerises en fonction de la quantité', ph: (a, b) => `Pour $${a}$ kg, on paie $${b}$ €.`, un: (b) => `Un kilogramme coûte $${b}$ €.` }]);
      const [x0, x1, px] = c.xs, [y0, y1, py] = c.ys, prix = /prix/.test(c.y), chaud = /temp/.test(c.y), base = chaud ? 20 : 0;
      const [a, b] = cherche(() => [rnd(x0 / px + (px === 1 ? 1 : 0), x1 / px) * px, rnd(y0 / py + (chaud ? 1 : 0), y1 / py) * py], ([u, v]) => u !== v && (prix ? v / u >= 3 && v / u <= 9 : px === 10 ? v / u >= 0.15 && v / u <= 0.3 : chaud ? (v - 20) / u >= 6 && (v - 20) / u <= 20 : v / u >= 5 && v / u <= 14));
      const f = (x) => Math.min(chaud ? 100 : 1e9, base + (b - base) * (prix || px === 10 ? x / a : Math.pow(x / a, chaud ? 0.9 : 1.2))), X1 = x1 + px * 0.5, Y1 = y1 + py * 0.5, b2 = b + py > y1 ? b - py : b + py;
      return qcm({
        title: 'Traduire un point par une phrase', skill: 'Interpréter les coordonnées d\'un point d\'un graphique',
        statement: `Ce graphique donne ${c.qui}.${repere({ x: [0, X1], y: [0, Y1], pasX: px, pasY: chaud ? 20 : py, courbes: [{ f }], points: [[a, b, 'M']], dit: `Graphique : ${c.x} sur l'axe horizontal, ${c.y} sur l'axe vertical. La courbe passe par le point M, d'abscisse ${a} et d'ordonnée ${b}.`, plus: (P) => titres(P, X1, Y1, c.x, c.y) })}Quelle phrase traduit le point $M$ ?`,
        bon: c.ph(a, b),
        faux: [[c.ph(b, a), 'Tu as échangé les deux nombres. L\'axe horizontal donne la valeur de départ, l\'axe vertical la valeur obtenue.'],
          [c.un(b), 'Un point donne **une** entrée et **une** sortie. Il ne dit pas ce qui se passe pour chaque unité.'],
          [c.ph(a, b2), 'Relis la hauteur du point sur l\'axe vertical : à quelle graduation correspond-elle ?']],
        hint1: 'Que mesure l\'axe horizontal ? Que mesure l\'axe vertical ?', hint2: 'Descends du point $M$ jusqu\'à l\'axe horizontal : tu lis la valeur de départ.',
        solution: `Sur l'axe horizontal (${en(c.x)}), on lit $${a}$ : c'est la valeur de départ.\n\nSur l'axe vertical (${en(c.y)}), on lit $${b}$ : c'est la valeur obtenue.\n\n${c.ph(a, b)}`
      });
    },
    () => { // programme et formule, dans les deux sens
      const [a, b] = cherche(() => [rnd(2, 9), rnd(2, 9)], ([u, v]) => u !== v), m = pick([1, -1]), versFormule = pick([true, false]);
      const S = m > 0 ? '+' : '-', mot = m > 0 ? 'ajouter' : 'soustraire', Mot = m > 0 ? 'Ajouter' : 'Soustraire';
      const forme = (d, u, v) => (d ? `$y = ${u}(x ${S} ${v})$` : `$y = ${u}x ${S} ${v}$`), prog = (d, u, v) => (d ? `${Mot} $${v}$, puis multiplier le résultat par $${u}$.` : `Multiplier par $${u}$, puis ${mot} $${v}$.`);
      const d = pick([true, false]), [donne, choix] = versFormule ? [prog, forme] : [forme, prog];
      return qcm({
        title: 'Associer un programme et une formule', skill: 'Passer d\'un programme de calcul à une formule, et inversement',
        statement: versFormule ? `On choisit un nombre $x$ et on applique ce programme : « ${prog(d, a, b)} » Le résultat est $y$.\n\nQuelle formule traduit ce programme ?` : `On donne la formule ${forme(d, a, b)}. On part du nombre $x$.\n\nQuel programme donne $y$ ?`,
        bon: choix(d, a, b),
        faux: [[choix(!d, a, b), 'Les nombres sont bons, mais pas l\'ordre des étapes. Les parenthèses montrent ce que l\'on calcule en premier.'],
          [choix(d, b, a), `Tu as échangé les deux nombres. Lequel multiplie ? Lequel ${m > 0 ? 'est ajouté' : 'est soustrait'} ?`],
          [choix(!d, b, a), 'Ni l\'ordre des étapes, ni la place des nombres ne conviennent. Teste avec $x = 1$.']],
        hint1: 'Quelle opération fait-on en premier sur $x$ ?', hint2: 'Une multiplication qui porte sur tout un résultat demande des parenthèses.',
        solution: `${d ? `On commence par ${mot} $${b}$ : $x ${S} ${b}$. Puis on multiplie **tout** ce résultat par $${a}$ : $${a}(x ${S} ${b})$, avec des parenthèses.` : `On commence par multiplier par $${a}$ : $${a}x$. Puis on ${m > 0 ? 'ajoute' : 'soustrait'} $${b}$ : $${a}x ${S} ${b}$, sans parenthèses.`}\n\nLa réponse est : ${choix(d, a, b)}`
      });
    }
  ];

  // ------------------------------------------------------------------ palier 2
  const FIXE = [
    ['On connaît le côté d\'un carré. On cherche son aire.', 1, 'on multiplie le côté par lui-même'],
    ['On connaît l\'aire d\'un carré. On cherche son périmètre.', 1, 'une seule longueur positive a ce carré : on trouve le côté, puis le périmètre'],
    ['On connaît le rayon d\'un cercle. On cherche sa longueur.', 1, 'on multiplie le rayon par $2\\pi$'],
    ['On connaît une durée en minutes. On la cherche en secondes.', 1, 'on multiplie par $60$'],
    ['On connaît un nombre. On cherche son carré.', 1, 'on multiplie le nombre par lui-même'],
    ['On connaît un nombre. On cherche son opposé.', 1, 'chaque nombre a un seul opposé'],
    ['On connaît l\'arête d\'un cube. On cherche son volume.', 1, 'le volume est arête × arête × arête'],
    ['On connaît le périmètre d\'un rectangle. On cherche son aire.', 0, 'avec un périmètre de $12$ cm, on peut avoir $1$ cm sur $5$ cm (aire $5$ cm²) ou $2$ cm sur $4$ cm (aire $8$ cm²)'],
    ['On connaît le carré d\'un nombre. On cherche ce nombre.', 0, '$9$ est le carré de $3$, mais aussi celui de $-3$'],
    ['On connaît la longueur d\'un rectangle. On cherche son périmètre.', 0, 'il faut aussi la largeur'],
    ['On connaît l\'âge d\'une personne. On cherche sa pointure.', 0, 'deux personnes du même âge peuvent avoir des pointures différentes'],
    ['On connaît l\'arrondi à l\'unité d\'un nombre. On cherche ce nombre.', 0, '$3{,}8$ et $4{,}1$ ont le même arrondi, $4$'],
    ['On connaît la moyenne de deux notes. On cherche la plus grande.', 0, '$10$ et $12$ ont pour moyenne $11$, comme $8$ et $14$'],
    ['On connaît le prénom d\'un élève. On cherche sa classe.', 0, 'deux élèves de classes différentes peuvent avoir le même prénom']
  ];
  const P2 = [
    () => { // une seule valeur obtenue ?
      const choix = cherche(() => melange(FIXE).slice(0, 4), (l) => { const n = l.filter((p) => p[1]).length; return n > 0 && n < 4 && !(l.includes(FIXE[0]) && l.includes(FIXE[4])); });
      return multi({
        titre: 'Un seul résultat possible ?', competence: 'Reconnaître une grandeur qui dépend d\'une autre',
        sujet: 'Parfois, connaître une valeur de départ suffit pour trouver **un seul** résultat. Parfois, plusieurs résultats restent possibles.', question: 'Quelles situations donnent un seul résultat possible ?',
        propositions: choix.map(([t, v, p]) => ({ t, v: !!v, p: `${p[0].toUpperCase()}${p.slice(1)}.` })),
        indice: 'Pour chaque situation, essaie de trouver deux résultats différents avec la même valeur de départ.', indice2: 'Une formule ou une règle de calcul, qui n\'utilise que la valeur donnée, conduit à un seul résultat.'
      });
    },
    () => { // quelle formule donne ce tableau ?
      const carre = Math.random() < 0.3, t = cherche(() => {
        const X = melange([-2, -1, 1, 2, 3, 4, 5, 6]).slice(0, 4).sort((x, y) => x - y), a = carre ? 1 : pick([2, 3, 4, 5, -2, -3]), b = rnd(-6, 8, [0]), f = carre ? (x) => x * x + b : (x) => a * x + b, x0 = X.find((x) => x > 0), y0 = f(x0);
        const lin = (u, v) => ({ s: `$y = ${poly([u, v])}$`, f: (x) => u * x + v }), autre = pick([2, 3, 4, 5].filter((u) => u !== a));
        const F = [lin(1, y0 - x0), lin(autre, y0 - autre * x0), ...(y0 % x0 === 0 && y0 ? [lin(y0 / x0, 0)] : []), ...(carre ? [lin(2, b)] : [{ s: `$y = ${poly([1, 0, y0 - x0 * x0])}$`, f: (x) => x * x + y0 - x0 * x0 }]), ...(b > 1 && a > 1 && !carre ? [lin(b, a)] : [])];
        return { X, x0, f, b, F, bon: carre ? `$y = ${poly([1, 0, b])}$` : lin(a, b).s };
      }, ({ X, f, F, x0 }) => X[0] < 0 && x0 && X.every((x) => Math.abs(f(x)) < 40) && F.every((g) => X.filter((x) => g.f(x) !== f(x)).length >= 2));
      return qcm({
        title: 'Quelle formule donne ce tableau ?', skill: 'Passer d\'un tableau de valeurs à une formule',
        statement: `Ce tableau donne $y$ en fonction de $x$.\n\n${tableau([['$x$', ...t.X.map((x) => `$${x}$`)], ['$y$', ...t.X.map((x) => `$${t.f(x)}$`)]])}\n\nQuelle formule convient ?`,
        bon: t.bon, faux: melange(t.F).map((g) => { const x = t.X.find((u) => g.f(u) !== t.f(u)); return [g.s, `Teste toutes les colonnes : pour $x = ${x}$, cette formule donne $${g.f(x)}$, et le tableau $${t.f(x)}$.`]; }),
        hint1: 'Une formule doit marcher pour **toutes** les colonnes. Teste chaque formule avec plusieurs valeurs de $x$.', hint2: `Avec $x = ${t.x0}$, plusieurs formules peuvent donner $${t.f(t.x0)}$. Essaie aussi avec $x = ${t.X[0]}$.`,
        solution: `On remplace $x$ par chaque nombre de la première ligne. Seule la formule ${t.bon} donne la bonne valeur dans les quatre colonnes :\n\n${t.X.map((x) => `- pour $x = ${x}$, on obtient $${t.f(x)}$${x === t.X[3] ? '.' : '\u202f;'}`).join('\n')}`
      });
    },
    () => { // programme de type Scratch qui réutilise le nombre de départ
      const v = cherche(() => ({ x: rnd(-5, 8, [0, 1]), a: rnd(2, 6), b: rnd(2, 9), k: rnd(0, 3) }), ({ x, a, b, k }) => { const [f] = calc(k, x, a, b); return Math.abs(f) < 90 && f !== x && f !== 0 && fauxLutin(k, x, a, b).every(([z]) => z !== f); });
      const { x, a, b, k } = v, [r, et] = calc(k, x, a, b);
      const lignes = [[`mettre R à N + ${b}`, 'mettre R à R × N'], [`mettre R à ${a} × N`, `ajouter ${b} à R`, 'mettre R à R + N'], ['mettre R à N × N', `ajouter ${b} à R`], [`mettre R à N - ${b}`, `mettre R à ${a} × R`, 'mettre R à R + N']][k];
      return exo({
        title: 'Ce que dit le lutin', skill: 'Exécuter un programme qui réutilise la valeur de départ',
        statement: `Voici un programme Scratch, écrit ligne par ligne. N et R sont deux variables.${programme(['demander un nombre et attendre', 'mettre N à réponse', ...lignes, 'dire R'])}On répond $${x}$. Quel nombre le lutin dit-il ?`, answer: String(r),
        hint1: 'Écris les valeurs de N et de R après chaque ligne. N garde la valeur de départ.', hint2: `Après la première ligne qui change R, la variable R vaut $${et[0]}$.`,
        solution: `N vaut $${x}$ pendant tout le programme. R change à chaque ligne :\n\n${et.map((z, i) => `- « ${lignes[i]} » : R vaut $${z}$${i === et.length - 1 ? '.' : '\u202f;'}`).join('\n')}\n\nLe lutin dit $${r}$.`,
        fautes: net(r, [...et.slice(0, -1).reverse().map((z) => [z, 'C\'est la valeur de R avant la dernière ligne qui la change. Continue jusqu\'au bout.']), ...fauxLutin(k, x, a, b), [x, 'C\'est la valeur de N, la réponse donnée au lutin. On demande la valeur finale de R.']])
      });
    }
  ];
  function calc(k, x, a, b) { const e = [[x + b, (x + b) * x], [a * x, a * x + b, a * x + b + x], [x * x, x * x + b], [x - b, a * (x - b), a * (x - b) + x]][k]; return [e[e.length - 1], e]; }
  function fauxLutin(k, x, a, b) {
    return [[[(x + b) ** 2, 'Tu as multiplié R par lui-même. N garde la valeur de départ : la dernière ligne multiplie R par N.'], [x + b * x, 'La dernière ligne multiplie toute la valeur de R, pas seulement le nombre ajouté.']],
      [[2 * (a * x + b), 'Tu as ajouté R à lui-même. N garde la valeur de départ : la dernière ligne ajoute N.'], [a * (x + b) + x, 'La multiplication se fait avant l\'ajout : suis les lignes dans l\'ordre.']],
      [[2 * x + b, 'N × N est le carré de N, pas son double.'], ...(x < 0 ? [[-x * x + b, 'Le produit de deux nombres négatifs est positif.']] : [])],
      [[2 * a * (x - b), 'Tu as ajouté R à lui-même. N garde la valeur de départ : la dernière ligne ajoute N.'], [a * x - b + x, 'La multiplication porte sur toute la valeur de R, pas seulement sur N.']]][k];
  }

  // ------------------------------------------------------------------ palier 3
  const LIQUIDE = { nom: 'la hauteur d\'eau dans une baignoire', x: 'temps (min)', y: 'hauteur (cm)', U: 'on ouvre le robinet', V: 'l\'eau monte vite', L: 'l\'eau monte lentement', P: 'on ferme le robinet et on attend', D: 'on vide une partie de l\'eau' };
  const VELO = { nom: 'la distance entre un cycliste et sa maison', x: 'temps (min)', y: 'distance (km)', U: 'il s\'éloigne de chez lui', V: 'il s\'éloigne vite', L: 'il s\'éloigne lentement', P: 'il s\'arrête', D: 'il revient vers chez lui', cote: { U: 'il monte une côte', V: 'il monte une côte raide', L: 'il monte une côte douce', P: 'il roule sur du plat', D: 'il descend une côte' } };
  const SUITES = ['UPD', 'UDP', 'VPL', 'LPV', 'VLD', 'LVD', 'VLP', 'LVP', 'VDL', 'LDV', 'UPU', 'UDU'], SIGNE = { U: 1, V: 1, L: 1, P: 0, D: -1 };
  /** Une liste de nombres dans tous les ordres : « 1;4;-2 » vaut « -2;1;4 » */
  const ordres = (l) => (l.length < 2 ? [l.join(';')] : l.flatMap((x, i) => ordres(l.filter((_, j) => j !== i)).map((s) => `${x};${s}`)));
  const signes = (m) => [...m].map((c) => SIGNE[c]).join(), P3 = [
    () => { // toutes les valeurs de départ
      const trois = pick([true, true, false]), t = cherche(() => {
        const c = rnd(-3, 4), R = trois ? [rnd(-4, -1), rnd(-1, 2), rnd(1, 5)] : [rnd(-4, 0), rnd(1, 5)], s = pick([1, -1]);
        const f0 = (x) => R.reduce((p, z) => p * (x - z), 1), de = R[0] - (trois ? 0.6 : 1), a = R[R.length - 1] + (trois ? 0.6 : 1);
        let M = 0; for (let x = de; x <= a; x += 0.05) M = Math.max(M, Math.abs(f0(x)));
        const k = s * (trois ? 2.6 : 3.4) / M; return { c, R, f: (x) => c + k * f0(x), de, a };
      }, ({ c, R }) => R.every((z, i) => !i || z - R[i - 1] >= 2) && !R.includes(c) && c !== -1); // -1 : les points seraient sous les graduations de l'axe
      const { c, R, f, de, a } = t, juste = R.join(';'), autre = c >= de && c <= a ? Math.round(f(c) * 10) / 10 : null;
      return exo({
        title: 'Toutes les valeurs de départ sur une courbe', skill: 'Lire sur une courbe les valeurs de départ qui donnent une valeur obtenue',
        statement: `Cette courbe donne $y$ en fonction de $x$.${repere({ x: [-5, 6], y: [Math.min(0, c - 4), Math.max(1, c + 4)], pasX: 1, pasY: 1, courbes: [{ f, de, a }], dit: `Courbe tracée pour x entre ${moins(Math.round(de * 10) / 10)} et ${moins(Math.round(a * 10) / 10)}. Elle passe par les points ${R.map((z) => `(${moins(z)} ; ${moins(c)})`).join(', ')}. Elle ne passe par aucun autre point d'ordonnée ${moins(c)}.` })}Quelles sont **toutes** les valeurs de $x$ pour lesquelles $y = ${c}$ ?\n\n*Les écrire de la plus petite à la plus grande, séparées par un point-virgule, par exemple 7;9.*`, answer: juste,
        hint1: 'Le nombre donné est une valeur de $y$ : sur quel axe faut-il partir ?', hint2: `Trace l'horizontale qui passe par $${c}$ sur l'axe vertical. Repère tous les points où elle coupe la courbe, puis descends (ou monte) vers l'axe horizontal.`, acceptedAnswers: ordres(R),
        solution: `On part de $${c}$ sur l'axe **vertical**. L'horizontale coupe la courbe en ${R.length === 2 ? 'deux' : 'trois'} points. On lit leurs abscisses sur l'axe horizontal : ${R.map((z) => `$${z}$`).join(', ').replace(/, ([^,]*)$/, ' et $1')}.\n\nCes ${R.length === 2 ? 'deux' : 'trois'} valeurs de départ donnent la même valeur obtenue, $${c}$.`,
        fautes: [...(autre === null || R.includes(autre) ? [] : [{ a: rep(autre), m: `Tu es parti de $${c}$ sur l'axe horizontal. Ici, $${c}$ est une valeur de $y$ : pars de l'axe vertical.` }]),
          { a: R.map(String), m: 'Cette valeur convient. Suis l\'horizontale d\'un bout à l\'autre de la courbe : la rencontre-t-elle ailleurs ?' },
          ...(trois ? [{ a: [R.slice(0, 2), R.slice(1), [R[0], R[2]]].map((l) => l.join(';')), m: 'Ces valeurs conviennent. Suis l\'horizontale d\'un bout à l\'autre : as-tu regardé toute la courbe ?' }] : []),
          { a: R.map((z) => `(${z};${c})`), m: 'Ce sont les coordonnées d\'un point. On demande seulement les valeurs de $x$.' }]
      });
    },
    () => { // l'histoire racontée par un graphique
      const m = pick(SUITES), c = pick([LIQUIDE, VELO]), eau = c === LIQUIDE, d = [rnd(2, 4), rnd(2, 4), rnd(2, 4)], pente = { U: 2, V: 3, L: 1, P: 0 };
      const P = [[0, 0]]; [...m].forEach((k, i) => { const [x, y] = P[i]; P.push([x + d[i], k === 'D' ? Math.max(eau || i < 2 ? 1 : 0, y - 2 * d[i]) : y + pente[k] * d[i]]); });
      const X = P[3][0], H = Math.max(...P.map((p) => p[1])), ux = 270 / X, uy = 150 / H, Z = P.map(([x, y]) => [x * ux, 150 - y * uy]);
      let s = ''; for (let x = 0; x <= X; x++) s += L(x * ux, 0, x * ux, 150, { c: C.gris, w: 0.4 }) + (x ? T(x * ux, 167, x, { t: 12, c: C.gris }) : '');
      s += fleche([-4, 150], [286, 150], { w: 1.6 }) + fleche([0, 154], [0, -14], { w: 1.6 }) + ligne(Z, { c: C.bleu, w: 2.6 }) + T(9, -8, c.y.replace(/ \(.*/, ''), { a: 'start', t: 12, c: C.gris }) + T(286, 184, c.x, { a: 'end', t: 12, c: C.gris }) + T(-8, 164, 0, { t: 12, c: C.gris });
      const sens = [...m].map((k, i) => `de ${P[i][0]} à ${P[i + 1][0]} min, elle ${{ U: 'monte', V: 'monte fortement', L: 'monte doucement', P: 'est horizontale', D: 'descend' }[k]}`);
      const dire = (n, v = c) => { const w = [...n].map((k) => v[k]); const p = `${w[0]}, puis ${w[1].replace(/^il /, '')}, puis ${w[2].replace(/^il /, '')}`; return `${p[0].toUpperCase()}${p.slice(1)}.`.replace(/puis on ouvre le robinet/g, 'puis on rouvre le robinet').replace(/puis s'éloigne de chez lui/g, 'puis s\'éloigne de nouveau'); };
      const faux = melange(SUITES.filter((n) => signes(n) !== signes(m) || ('VL'.includes(m[0]) && 'VL'.includes(n[0]) && n !== m))).map((n) => { const i = [0, 1, 2].find((j) => n[j] !== m[j] && (SIGNE[n[j]] !== SIGNE[m[j]] || (n[j] !== 'U' && m[j] !== 'U'))); return i === undefined ? null : [dire(n), `Regarde la courbe entre $${P[i][0]}$ et $${P[i + 1][0]}$ min. Raconte-t-elle bien « ${(i && n[i] === 'U' ? { U: eau ? 'on rouvre le robinet' : 'il s\'éloigne de nouveau' } : c)[n[i]]} » ?`, signes(n) === signes(m) ? 0 : 1]; }).filter(Boolean).sort((u, v) => u[2] - v[2]).map(([t, w]) => [t, w]);
      if (c.cote && m.includes('P')) faux.unshift([dire(m, c.cote), 'La courbe n\'est pas un dessin de la route. Elle donne la **distance** entre le cycliste et sa maison, pas l\'altitude.']);
      return qcm({
        title: 'L\'histoire racontée par un graphique', skill: 'Interpréter les variations d\'une grandeur sur un graphique',
        statement: `Ce graphique donne ${c.nom} en fonction du temps.${fig(`Graphique : temps en minutes sur l'axe horizontal, ${c.y.replace(/ \(.*/, '')} sur l'axe vertical. La courbe est formée de trois segments : ${sens.join(' ; ')}.`, s)}Quelle histoire correspond à ce graphique ?`,
        bon: dire(m), faux,
        hint1: 'Découpe la courbe en trois morceaux. Sur chacun, la grandeur augmente-t-elle, diminue-t-elle ou reste-t-elle la même ?', hint2: /V|L/.test(m) ? 'Compare aussi les pentes : plus la courbe est raide, plus la grandeur change vite.' : `Un morceau horizontal veut dire que ${eau ? 'la hauteur d\'eau' : 'la distance'} ne change pas.`,
        solution: `On lit la courbe de gauche à droite.\n\n${[...m].map((k, i) => `- De $${P[i][0]}$ à $${P[i + 1][0]}$ min, elle ${{ U: 'monte : la grandeur augmente', V: 'monte en pente raide : la grandeur augmente vite', L: 'monte en pente douce : la grandeur augmente lentement', P: 'est horizontale : la grandeur ne change pas', D: 'descend : la grandeur diminue' }[k]}.`).join('\n')}\n\nL'histoire est donc : ${dire(m)}`
      });
    },
    () => { // un nombre effacé dans le programme
      const k = rnd(0, 2), t = cherche(() => ({ x: rnd(2, 9), p: rnd(2, 9), a: rnd(2, 6), c: rnd(2, 12) }), ({ x, p, a, c }) => { const [r, z] = trou(k, x, p, a, c); return new Set([x, p, a, c]).size === 4 && r > 0 && r <= 90 && !fauxTrou(k, x, p, a, c, r).some(([u]) => Math.abs(u - z) < 1e-9); });
      const { x, p, a, c } = t, [r, z] = trou(k, x, p, a, c), T1 = '■';
      const etapes = [[`ajouter ${T1}`, `multiplier le résultat par $${a}$`, `soustraire $${c}$`], [`ajouter $${p}$`, `multiplier le résultat par ${T1}`, `soustraire $${c}$`], [`multiplier par $${a}$`, `ajouter ${T1}`, `multiplier le résultat par $${c}$`]][k];
      const sol = [`Avant de soustraire $${c}$, on avait $${r} + ${c} = ${r + c}$. Avant de multiplier par $${a}$, on avait $${r + c} \\div ${a} = ${x + p}$.\n\nOn est passé de $${x}$ à $${x + p}$ : on a ajouté $${p}$.`,
        `Au départ, $${x} + ${p} = ${x + p}$. À la fin, avant de soustraire $${c}$, on avait $${r} + ${c} = ${r + c}$.\n\nOn est passé de $${x + p}$ à $${r + c}$ par une multiplication : $${r + c} \\div ${x + p} = ${a}$.`,
        `Au départ, $${x} \\times ${a} = ${x * a}$. À la fin, avant de multiplier par $${c}$, on avait $${r} \\div ${c} = ${x * a + p}$.\n\nOn est passé de $${x * a}$ à $${x * a + p}$ : on a ajouté $${p}$.`][k];
      return exo({
        title: 'Un nombre effacé dans un programme', skill: 'Combiner un calcul direct et un retour en arrière',
        statement: `Une tache cache un nombre de ce programme. Il est remplacé par ${T1}.\n\n- Choisir un nombre\n${etapes.map((e) => `- ${e[0].toUpperCase()}${e.slice(1)}`).join('\n')}\n\nEn choisissant $${x}$, on obtient $${r}$. Quel est le nombre caché ?`, answer: String(z),
        hint1: 'Avance depuis le début, et remonte depuis la fin, jusqu\'à l\'étape cachée.', hint2: k === 2 ? `Juste avant la dernière étape, on avait $${r} \\div ${c}$.` : `Juste avant la dernière étape, on avait $${r} + ${c}$.`,
        solution: sol + `\n\nLe nombre caché est $${z}$.`,
        fautes: net(z, fauxTrou(k, x, p, a, c, r))
      });
    }
  ];
  function trou(k, x, p, a, c) { return [[(x + p) * a - c, p], [(x + p) * a - c, a], [(x * a + p) * c, p]][k]; }
  function fauxTrou(k, x, p, a, c, r) {
    return [
      [[x + p, 'C\'est la valeur obtenue après l\'étape cachée. Quel nombre a-t-on ajouté au nombre de départ ?'], [r + c - a * x, 'La multiplication porte sur tout le résultat : le nombre caché est multiplié lui aussi.'], [(r - c) / a - x, 'Pour défaire une soustraction, on ajoute.'], [r / a - x, 'Tu as oublié de défaire la dernière étape, la soustraction.'], [r + c, 'C\'est la valeur avant la dernière étape. Continue à remonter.']],
      [[r + c, 'C\'est la valeur avant la dernière étape. Par combien a-t-on multiplié pour y arriver ?'], [r + c - x - p, 'Tu as cherché le nombre à ajouter. L\'étape cachée est une multiplication.'], [(r - c) / (x + p), 'Pour défaire une soustraction, on ajoute.'], [r / (x + p), 'Tu as oublié de défaire la dernière étape, la soustraction.'], [(r + c) / x, 'Tu as oublié l\'addition du début : le nombre choisi ne va pas directement dans la multiplication.'], [x + p, 'C\'est la valeur avant l\'étape cachée. Il faut encore remonter depuis la fin.']],
      [[x * a + p, 'C\'est la valeur obtenue après l\'étape cachée. Quel nombre a-t-on ajouté pour y arriver ?'], [r - x * a * c, 'La dernière multiplication porte aussi sur le nombre caché. Commence par diviser le résultat.'], [r - c - x * a, 'Pour défaire une multiplication, on divise.'], [r / c - x, 'Tu as oublié la première étape, la multiplication.'], [x * a, 'C\'est la valeur avant l\'étape cachée. Il faut encore remonter depuis la fin.'], [r - x * a, 'Il y a encore une multiplication après l\'étape cachée. Commence par la défaire.']]
    ][k];
  }

  // ------------------------------------------------------------------ palier 4
  const u = 24, tri = (x, haut) => (haut ? [[x, u], [x + u, u], [x + u / 2, 0]] : [[x + u / 2, 0], [x + 1.5 * u, 0], [x + u, u]]);
  const MOTIFS = [
    { nom: 'carrés', a: 3, b: 1, objet: 'allumettes', de: 'd\'allumettes', dit: 'Le motif n est une rangée de n carrés collés.', larg: (n) => n * u, dessin: (n) => Array.from({ length: n }, (_, i) => rect(i * u, 0, u, u, { w: 2.4 })).join(''), pourquoi: 'Le premier carré demande $4$ allumettes. Chaque carré suivant en demande $3$ de plus, car un côté est déjà posé.' },
    { nom: 'triangles', a: 2, b: 1, objet: 'allumettes', de: 'd\'allumettes', dit: 'Le motif n est une rangée de n triangles collés, un sur deux à l\'envers.', larg: (n) => (n + 1) * u / 2, dessin: (n) => Array.from({ length: n }, (_, i) => polygone(tri(Math.floor(i / 2) * u, i % 2 === 0), { w: 2.4 })).join(''), pourquoi: 'Le premier triangle demande $3$ allumettes. Chaque triangle suivant en demande $2$ de plus, car un côté est déjà posé.' },
    { nom: 'croix', a: 4, b: 1, objet: 'carreaux', de: 'de carreaux', dit: 'Le motif n est une croix : un carreau au centre et quatre branches de n carreaux.', larg: (n) => (2 * n + 1) * 11, dessin: (n) => { let s = ''; for (let i = -n; i <= n; i++) s += rect((n + i) * 11, n * 11, 11, 11, { fond: C.bleu, f: 0.3, w: 1.2 }) + (i ? rect(n * 11, (n + i) * 11, 11, 11, { fond: C.bleu, f: 0.3, w: 1.2 }) : ''); return s; }, pourquoi: 'Il y a un carreau au centre. À chaque motif, les quatre branches gagnent un carreau chacune : $4$ de plus.' },
    { nom: 'tables', a: 2, b: 2, objet: 'chaises', de: 'de chaises', dit: 'Le motif n est une rangée de n tables carrées collées, avec une chaise à chaque bord libre.', larg: (n) => n * 22 + 16, dessin: (n) => { const c = (x, y) => rect(x, y, 7, 7, { fond: C.orange, f: 0.6, w: 1 }); let s = c(0, 18) + c(n * 22 + 9, 18); for (let i = 0; i < n; i++) s += rect(8 + i * 22, 10, 22, 22, { w: 1.8, fond: C.bleu, f: 0.15 }) + c(15 + i * 22, 1) + c(15 + i * 22, 34); return s; }, pourquoi: 'Chaque table a une chaise de chaque côté : $2$ par table. Il y a aussi une chaise à chaque bout de la rangée : $2$ en tout.' }
  ];
  const P4 = [
    () => { // motif qui grandit
      const M = pick(MOTIFS), { a, b } = M, inverse = pick([true, false]), f = (n) => a * n + b;
      let x = 0; const dessin = [1, 2, 3].map((n) => { const w = M.larg(n), s = `<g transform="translate(${x} ${M.nom === 'croix' ? (3 - n) * 11 : 0})">${M.dessin(n)}</g>`, t = T(x + w / 2, M.nom === 'croix' ? 98 : M.nom === 'tables' ? 62 : 46, `motif ${n}`, { t: 13, c: C.gris }); x += Math.max(w, 48) + 24; return s + t; }).join('');
      const n = rnd(12, 45), stock = a * n, max = Math.floor((stock - b) / a); // stock multiple de a : diviser par a sans compter le reste donne un motif de trop
      const ouvre = `Voici les trois premiers motifs d'une suite. Les suivants grandissent toujours de la même façon.${fig(`${M.dit} Motif 1 : ${f(1)} ${M.objet}. Motif 2 : ${f(2)} ${M.objet}. Motif 3 : ${f(3)} ${M.objet}.`, dessin)}`;
      const formule = `${M.pourquoi} Le motif $n$ compte donc $${a}n + ${b}$ ${M.objet}.`;
      return exo({
        title: 'Un motif qui grandit', skill: 'Trouver une formule pour prévoir, puis l\'utiliser dans les deux sens',
        statement: inverse ? `${ouvre}On a $${stock}$ ${M.objet}. Quel est le numéro du **plus grand** motif que l'on peut construire ?` : `${ouvre}Combien ${M.de} faut-il pour construire le motif $${n}$ ?`, answer: String(inverse ? max : f(n)),
        hint1: `Compte les ${M.objet} des trois motifs. Combien y en a-t-il de plus à chaque fois ?`, hint2: inverse ? `Le motif $n$ compte $${a}n + ${b}$ ${M.objet}. Ce nombre ne doit pas dépasser $${stock}$.` : `Il y en a $${f(1)}$ au motif $1$, puis $${a}$ de plus à chaque motif.`,
        solution: inverse ? `${formule}\n\nOn a $${stock}$ ${M.objet}. Le motif $${max}$ en demande $${a} \\times ${max} + ${b} = ${f(max)}$ : c'est possible. Le motif $${max + 1}$ en demande $${f(max + 1)}$ : il en manque.\n\nLe plus grand motif possible est le motif $${max}$.` : `${formule}\n\nPour $n = ${n}$, on obtient $${a} \\times ${n} + ${b} = ${f(n)}$ ${M.objet}.`,
        fautes: net(inverse ? max : f(n), inverse
          ? [[stock / a, `Le motif $${stock / a}$ demande un peu plus que $${a} \\times ${stock / a}$ ${M.objet}. Compte bien ceux du motif $1$.`.replace('ceux', M.objet === 'carreaux' ? 'ceux' : 'celles')], [a * stock + b, `$${stock}$ est le nombre ${M.de}, pas le numéro du motif. Ici, on cherche la valeur de départ.`], [Math.floor(stock / f(1)), 'Tu as compté comme si chaque motif ajoutait autant que le premier. Regarde ce qui s\'ajoute entre deux motifs.'], [f(max), `C'est le nombre ${M.de} du plus grand motif. On demande son numéro.`]]
          : [[a * n, `Contrôle avec le motif $1$ : ta méthode donne-t-elle bien $${f(1)}$ ?`], [f(1) * n, 'Le nombre d\'objets n\'est pas proportionnel au numéro du motif. Regarde ce qui s\'ajoute entre deux motifs.'], [f(1) + a * n, `Pour aller du motif $1$ au motif $${n}$, combien de fois ajoute-t-on $${a}$ ?`], [f(3) + a * n, `Pour aller du motif $3$ au motif $${n}$, combien de fois ajoute-t-on $${a}$ ?`], [f(3) * n, 'Le nombre d\'objets n\'est pas proportionnel au numéro du motif. Regarde ce qui s\'ajoute entre deux motifs.']])
      });
    },
    () => { // deux boîtes échangées
      const t = cherche(() => ({ x: rnd(2, 12), a: rnd(2, 6), b: rnd(2, 9), m: pick([1, -1]), d: pick([true, false]) }), ({ x, a, b, m, d }) => { const [s, r] = echange(x, a, b, m, d); return a !== b && s > 0 && r > 0 && ![s, x, a, b].includes(r) && x + m * b > 0; });
      const { x, a, b, m, d } = t, [s, r] = echange(x, a, b, m, d), A = `× ${a}`, B = `${m > 0 ? '+' : '−'} ${b}`, [o1, o2] = d ? [A, B] : [B, A], ajoute = m > 0 ? 'ajoute' : 'soustrait', S = m > 0 ? '+' : '-';
      const ligne2 = (y, p, q, fin) => rect(56, y, 58, 36, { fond: C.bleu, f: 0.14 }) + T(85, y + 24, p, { t: 16, g: 700 }) + rect(158, y, 58, 36, { fond: C.orange, f: 0.14 }) + T(187, y + 24, q, { t: 16, g: 700 }) + [[26, 52], [118, 154], [220, 246]].map(([i, j]) => fleche([i, y + 18], [j, y + 18], { w: 1.8 })).join('') + T(12, y + 24, 'x', { t: 17, g: 700 }) + T(264, y + 24, fin, { t: 17, g: 700 });
      const depart = d ? `On remonte : $${s} ${m > 0 ? '-' : '+'} ${b} = ${a * x}$, puis $${a * x} \\div ${a} = ${x}$. Le nombre entré est $${x}$.` : `On remonte : $${s} \\div ${a} = ${x + m * b}$, puis $${x + m * b} ${m > 0 ? '-' : '+'} ${b} = ${x}$. Le nombre entré est $${x}$.`;
      return exo({
        title: 'Deux boîtes échangées', skill: 'Remonter un programme, puis en suivre un autre',
        statement: `Un nombre $x$ entre dans deux boîtes branchées l'une après l'autre. Il sort $${s}$.${fig(`Premier branchement : x, puis ${o1}, puis ${o2}, sortie ${s}. Deuxième branchement : x, puis ${o2}, puis ${o1}, sortie inconnue.`, ligne2(0, o1, o2, s) + ligne2(58, o2, o1, '?'))}On échange les deux boîtes, et on fait entrer **le même** nombre $x$. Quel nombre sort ?`, answer: String(r),
        hint1: 'Le nombre $x$ est le même dans les deux branchements. Commence par le trouver.', hint2: d ? `La dernière boîte du premier branchement ${ajoute} $${b}$ : avant elle, on avait $${m > 0 ? s - b : s + b}$.` : `La dernière boîte du premier branchement multiplie par $${a}$ : avant elle, on avait $${s} \\div ${a}$.`,
        solution: `${depart}\n\nDans l'autre sens : ${d ? `$${x} ${S} ${b} = ${x + m * b}$, puis $${x + m * b} \\times ${a} = ${r}$` : `$${x} \\times ${a} = ${a * x}$, puis $${a * x} ${S} ${b} = ${r}$`}.\n\nIl sort $${r}$. L'ordre des boîtes change le résultat.`,
        fautes: net(r, [[s, 'Échanger les boîtes change le résultat : on ne multiplie pas la même chose.'], [x, 'C\'est le nombre $x$ entré dans les boîtes. Fais-le maintenant passer dans le deuxième branchement.'], [d ? (s + m * b) * a : s * a + m * b, `Tu as fait entrer $${s}$ dans le deuxième branchement. C'est une sortie : cherche d'abord $x$.`],
          [d ? x + m * b : a * x, 'C\'est ce qui sort de la première boîte du deuxième branchement. Il reste une boîte.'], [d ? a * x : x + m * b, 'C\'est un résultat intermédiaire du premier branchement. Continue à remonter pour trouver $x$.']])
      });
    },
    () => { // enclos contre un mur
      const L0 = rnd(12, 46), f = (x) => x * (L0 - 2 * x), X = Array.from({ length: Math.ceil(L0 / 2) - 1 }, (_, i) => i + 1), A = Math.max(...X.map(f)), x = X.find((i) => f(i) === A), deux = X.filter((i) => f(i) === A).length > 1, p = prenom(), animal = pick(['des poules', 'des lapins', 'deux chèvres', 'des canards']);
      const c = Math.round(L0 / 3), autour = [x - 1, x, x + 1, x + 2].filter((i) => X.includes(i));
      return exo({
        title: 'Le plus grand enclos contre un mur', skill: 'Modéliser une aire par une formule et chercher la plus grande valeur',
        statement: `${p.nom} construit un enclos rectangulaire contre un mur, pour ${animal}. Il faut du grillage sur **trois côtés** seulement. ${p.il[0].toUpperCase()}${p.il.slice(1)} utilise $${L0}$ m de grillage, en tout.${fig(`Enclos rectangulaire. Le côté du haut est un mur, sans grillage. Les deux côtés qui touchent le mur mesurent x. Le côté parallèle au mur n'a pas de longueur indiquée.`, rect(0, 0, 250, 12, { fond: C.gris, f: 0.5, w: 1 }) + T(125, -7, 'mur', { t: 13, c: C.gris }) + ligne([[40, 12], [40, 92], [210, 92], [210, 12]], { c: C.bleu, w: 2.8 }) + T(24, 58, 'x', { t: 16, g: 700 }) + T(226, 58, 'x', { t: 16, g: 700 }) + T(125, 58, 'enclos', { t: 14, c: C.gris }))}La longueur $x$ est un nombre **entier** de mètres. Quelle est la plus grande aire possible, en m² ?`, answer: String(A),
        hint1: 'Choisis une valeur de $x$. Combien de grillage reste-t-il pour le troisième côté ? Calcule l\'aire, puis essaie une autre valeur.', hint2: `Le troisième côté mesure $${L0} - 2x$. Fais un tableau de valeurs de l'aire $x \\times (${L0} - 2x)$.`,
        solution: `Les deux côtés de longueur $x$ utilisent $2x$ mètres. Le troisième côté mesure $${L0} - 2x$, et l'aire vaut $x \\times (${L0} - 2x)$.\n\nOn calcule des valeurs. L'aire augmente, puis diminue :\n\n${tableau([['$x$', ...autour.map((i) => `$${i}$`)], ['aire', ...autour.map((i) => `$${f(i)}$`)]])}\n\nLa plus grande aire est $${A}$ m², ${deux ? `obtenue pour $x = ${x}$ et pour $x = ${x + 1}$` : `obtenue pour $x = ${x}$`}.`,
        fautes: net(A, [[f(c), 'Tu as peut-être pris trois côtés égaux ou presque. Essaie avec une valeur de $x$ plus petite.'], [x, 'C\'est peut-être la valeur de $x$. On demande l\'aire de l\'enclos.'], [L0 * L0 / 16, 'Tu as peut-être pris un carré avec du grillage sur les quatre côtés. Le mur remplace un côté.'], ...[x - 1, deux ? x + 2 : x + 1, x - 2, x + 3].filter((i) => X.includes(i)).map((i) => [f(i), 'Cette aire est possible, mais on peut faire mieux. Essaie les valeurs de $x$ voisines.'])])
      });
    }
  ];
  function echange(x, a, b, m, d) { const v = a * x + m * b, w = a * (x + m * b); return d ? [v, w] : [w, v]; }
})();

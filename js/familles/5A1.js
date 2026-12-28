/**
 * 5A1 (5e, algorithmique et pensée informatique avec Scratch) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant, par exécution des scripts affichés : scripts/tests/familles/5A1.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, nb, exo, qcm, multi, tableau, programme, rep } = G.atelier;
  const { C, fig, ligne, L: seg, T, rect, cercle, fleche, angle } = G.atelierFigures;
  const scratch = (...l) => programme(l.flat(), 'scratch');
  /** Texte d'un énoncé, scripts compris, sans balises, figures ni signes de mise en forme */
  const lire = (s) => s.replace(/<svg[\s\S]*?<\/svg>|<[^>]*>/g, ' ').replace(/[*$`]/g, (c) => (c === '*' ? '×' : '')).replace(/××/g, '').replace(/[()]/g, ' ').replace(/\s+/g, ' ');

  // ------------------------------------------------------------------ tracés : le texte du script et le dessin viennent de la même liste
  /** ['a', 60] avancer, ['g', 90] et ['d', 90] tourner à gauche et à droite, [4, […]] répéter 4 fois */
  const MOTS = { a: (v) => `avancer de ${v} pas`, g: (v) => `tourner à gauche de ${v} degrés`, d: (v) => `tourner à droite de ${v} degrés` };
  const blocs = (P) => P.flatMap(([k, v]) => (MOTS[k] ? MOTS[k](v) : [`répéter ${k} fois`, ...blocs(v).map((l) => `    ${l}`)]));
  const trace = (P, E = { x: 0, y: 0, t: 0, p: [[0, 0]] }) => {
    for (const [k, v] of P) {
      if (k === 'a') { E.x += v * Math.cos(E.t); E.y += v * Math.sin(E.t); E.p.push([E.x, E.y]); } else if (MOTS[k]) E.t += (k === 'g' ? v : -v) * Math.PI / 180; else for (let i = 0; i < k; i++) trace(v, E);
    }
    return E.p;
  };
  const boucle = (n, ...corps) => [[n, corps]];
  const AUTRE = { g: 'd', d: 'g' }, COTE = { g: 'gauche', d: 'droite' };
  const bornes = (p) => [0, 1].flatMap((i) => { const v = p.map((q) => q[i]); return [Math.min(...v), Math.max(...v)]; });
  const lu = (p) => p.map((q) => `(${q.map((v) => Math.round(v) || 0).join(' ; ')})`).join(', ');
  const depart = (P) => cercle(P[0], P[1], 5, { fond: C.rouge, f: 1, c: C.rouge, w: 1 });
  /** Quatre tracés numérotés, deux par ligne, à la même échelle ; départ en rouge */
  const vignettes = (l) => {
    const B = l.map(bornes), u = Math.min(110 / Math.max(...B.map((b) => b[1] - b[0])), 78 / Math.max(...B.map((b) => b[3] - b[2])));
    return fig(`Quatre tracés, sommet par sommet, à partir du départ. ${l.map((p, i) => `Tracé ${i + 1} : ${lu(p)}`).join('. ')}.`, l.map((p, i) => {
      const x = 164 * (i % 2), y = 112 * (i >> 1), [a, b, c, d] = B[i], M = p.map((q) => [x + 90 + (q[0] - (a + b) / 2) * u, y + 52 - (q[1] - (c + d) / 2) * u]);
      return rect(x, y, 156, 104, { c: C.gris, w: 1 }) + T(x + 14, y + 21, i + 1, { g: 700, t: 15 }) + ligne(M, { c: C.bleu, w: 3 }) + depart(M[0]);
    }).join(''));
  };

  // ------------------------------------------------------------------ directions et quadrillage
  const SENS = [['le haut', 0, 1], ['la droite', 1, 0], ['le bas', 0, -1], ['la gauche', -1, 0]];
  const quart = (s, t, a) => (s + (t === 'd' ? a : -a) / 90 + 8) % 4;
  /** Quadrillage de c carreaux sur l ; les points se donnent en carreaux, à partir du coin en bas à gauche */
  const quadrillage = (c, l, u, dessin, dit) => {
    const M = ([x, y]) => [x * u, (l - y) * u]; let s = '';
    for (let i = 0; i <= c; i++) s += seg(i * u, 0, i * u, l * u, { c: C.gris, w: 0.6 });
    for (let j = 0; j <= l; j++) s += seg(0, j * u, c * u, j * u, { c: C.gris, w: 0.6 });
    return fig(`Quadrillage de ${c} carreaux sur ${l}. Positions en carreaux, à partir du coin en bas à gauche. ${dit}`, s + dessin(M));
  };
  const LIEUX = [['gare', 'À la gare'], ['parc', 'Au parc'], ['école', 'À l\'école'], ['stade', 'Au stade'], ['musée', 'Au musée'], ['piscine', 'À la piscine'], ['poste', 'À la poste'], ['lac', 'Au lac']];

  Object.assign(G, {
    fautes_5A1(q, o) {
      const t = lire(q.statement), n = (re) => (t.match(re) || []).slice(1).map(Number), vus = new Set([String(q.answer)]);
      /** Erreurs prévues [réponse fausse, message] ; la première l'emporte si deux erreurs donnent le même nombre */
      const L = (...l) => l.filter((x) => x && Number.isFinite(x[0]) && x[0] >= 0).map(([a, m]) => ({ a: a === 0 ? '0' : o.decimal(a), m })).filter(({ a }) => !vus.has(a) && vus.add(a));
      const DEDANS = 'Le bloc le plus à l\'intérieur est calculé en premier.', UNSEUL = 'Tu as compté un seul passage. Le bloc placé dans la boucle est exécuté à chaque passage.', DEGRES = 'Tu as ajouté les degrés aux pas. Tourner change la direction du lutin, mais ne le fait pas avancer.';
      const ANGLE = 'C\'est l\'angle entre deux côtés de la figure. Le lutin, lui, tourne à partir de sa route : ces deux angles forment un angle plat.', DEMI = 'Tu as partagé un demi-tour. Quand il a fait le tour de la figure, le lutin a tourné d\'un tour complet, soit deux fois plus.';
      switch (q.title) {
        // ---- palier 1
        case 'Programme de calcul Scratch': {
          const [a, x] = n(/réponse \+ (\d+).*départ est (\d+)/);
          return L([x, 'C\'est le nombre entré au départ. Le lutin dit le résultat d\'un calcul fait avec ce nombre.'], [a, 'C\'est le nombre écrit dans le bloc. Remplace aussi « réponse » par le nombre entré.'], [x * a, 'Tu as multiplié. Relis le signe d\'opération dans le bloc vert.'], [Math.abs(x - a), 'Tu as soustrait. Relis le signe d\'opération dans le bloc vert.']);
        }
        case 'Sortie d\'un programme': case 'Programme de calcul à 2 étapes Scratch': {
          const [m, a] = n(/réponse × (\d+) \+ (\d+)/), [x] = n(/(?:l'entrée est|le nombre) (\d+)/);
          return L([x, 'C\'est le nombre donné au départ. Le lutin dit le résultat d\'un calcul fait avec ce nombre.'], [x * m, `Il reste un calcul : le bloc extérieur ajoute $${a}$.`], [(x + a) * m, `Tu as commencé par l'addition. ${DEDANS} Ici, c'est la multiplication.`], [m + a, 'Tu as oublié « réponse ». Remplace-la par le nombre donné au départ.'], [x + m + a, `Tu as ajouté $${m}$ au lieu de multiplier. Relis le signe du bloc intérieur.`], [x + a, `Tu as oublié la multiplication par $${m}$, dans le bloc intérieur.`]);
        }
        case 'Prévoir l\'effet d\'une boucle': case 'Distance totale dans une boucle Scratch': {
          const [k, u] = n(/répéter (\d+) fois (?:attendre|avancer de) (\d+)/);
          return L([u, UNSEUL], [k + u, 'Tu as additionné les deux nombres du script. À chaque passage, le bloc est exécuté de nouveau.'], [k, 'C\'est le nombre de passages. Que fait le bloc placé dans la boucle à chaque passage ?'], [(k - 1) * u, `C'est ce qu'on obtient avec un passage de moins. La boucle est exécutée $${k}$ fois.`], [(k + 1) * u, `C'est ce qu'on obtient avec un passage de trop. La boucle est exécutée $${k}$ fois.`]);
        }
        case 'Angle pour tracer un carré dans Scratch': case 'Angle pour tracer un triangle équilatéral dans Scratch': case 'Angle pour tracer un hexagone régulier dans Scratch': case 'Angle pour tracer un octogone régulier dans Scratch': case 'Tracé d\'un carré dans Scratch': case 'Triangle équilatéral dans Scratch': {
          const [k] = n(/répéter (\d+) fois/), a = 360 / k, [p] = n(/[Aa]près (\d+) passages?/);
          if (p) {
            const reste = /encore/.test(t), UTILISE = `As-tu utilisé l'angle entre deux côtés de la figure ? ${ANGLE.slice(ANGLE.indexOf('Le lutin'))}`, UN = 'Le lutin tourne de cet angle à un seul sommet. Relis combien de passages il faut compter.';
            return L([a, UN], [360, 'C\'est le total des rotations pour toute la figure. Relis combien de passages il faut compter.'], [360 - Number(q.answer), reste ? 'C\'est ce que le lutin a déjà tourné. On demande ce qu\'il lui reste à tourner.' : 'C\'est ce qu\'il lui reste à tourner. On demande ce qu\'il a déjà tourné.'], [180 - a, ANGLE], [p * (180 - a), UTILISE], [(k - p) * (180 - a), UTILISE], p > 1 && [(p - 1) * a, 'Ce total correspond à un autre nombre de passages. Recompte les rotations une par une.']);
          }
          return L([180 - a, ANGLE], [180 / k, DEMI], [360, 'C\'est le total de toutes les rotations. Le lutin le partage également entre tous les sommets.'], [k, 'C\'est le nombre de côtés. On cherche un angle, en degrés.'], [a / 2, DEMI], [180, 'Un demi-tour ramènerait le lutin sur ses pas : il ne tracerait qu\'un trait.']);
        }
        case 'Ordonner les instructions d\'un script': {
          const B = Object.fromEntries([...t.matchAll(/- ([A-E]) : « (\S+)/g)].map((m) => [m[2], m[1]])), rang = (s, w) => s.replace(/[^A-E]/g, '').indexOf(B[w]);
          return q.options.filter((x, i) => i !== q.correctIndex).map((x) => {
            const [dem, sty, av, tou] = ['demander', 'stylo', 'avancer', 'tourner'].map((w) => rang(x, w));
            return { a: x, m: av < dem ? 'Dans cet ordre, le lutin avance avant que la question soit posée. Le bloc « réponse » ne contient encore rien.' : av < sty ? 'Dans cet ordre, le lutin avance avant que le stylo écrive : aucun trait n\'est tracé.' : tou < av ? 'Dans cet ordre, le lutin tourne avant de tracer. L\'énoncé demande le trait d\'abord.' : 'Relis l\'énoncé : chaque action doit être faite dans l\'ordre où il la donne.' };
          });
        }
        // ---- palier 2
        case 'Instruction placée après une boucle': {
          const [k, u, m] = n(/répéter (\d+) fois avancer de (\d+) (?:pas )?avancer de (\d+)/);
          return L([k * u, 'Tu as compté la boucle, mais pas le bloc placé dessous. Lui aussi fait avancer le lutin.'], [k * (u + m), 'Tu as répété les deux blocs. Le second est sous la boucle, pas dedans : il est exécuté une seule fois.'], [u + m, 'Tu as compté un seul passage dans la boucle. Le premier bloc « avancer » est répété.'], [u + k * m, 'Tu as répété le mauvais bloc. Regarde lequel est entouré par la boucle.'], [k + u + m, 'Tu as additionné tous les nombres. « répéter » veut dire que le même déplacement recommence.']);
        }
        case 'Longueur totale tracée par le lutin': {
          const [k, l, a] = n(/répéter (\d+) fois avancer de (\d+) (?:pas )?tourner \S+(?: \S+)?? de (\d+)/);
          return L([l, UNSEUL], [k * (l + a), DEGRES], [k * a, 'C\'est le total des rotations, en degrés. On demande une longueur, en pas.'], [k + l, 'Tu as additionné le nombre de passages et la longueur d\'un trait. À chaque passage, un nouveau trait est tracé.'], [(k - 1) * l, `C'est ce qu'on obtient avec un passage de moins. La boucle est exécutée $${k}$ fois.`]);
        }
        case 'Retrouver l\'entrée d\'un programme': {
          const [a, m, s] = n(/réponse \+ (\d+) × (\d+) .*sortie est (\d+)/);
          return L([s / m, `Tu as bien commencé, mais il reste une opération à défaire : l'addition du bloc intérieur.`], [s - a, 'Tu as enlevé d\'abord ce qui a été ajouté en premier. On remonte à partir de la **dernière** opération.'], [(s - a) / m, 'Tu as remonté dans le mauvais ordre. La dernière opération du programme est la première à défaire.'], [s / m + a, 'Pour défaire l\'addition du bloc intérieur, on fait l\'opération inverse : on soustrait.'], [(s + a) * m, 'Tu as exécuté le programme avec la sortie. Il faut faire le chemin inverse, avec les opérations inverses.'], [s, 'C\'est la sortie. On demande le nombre saisi au départ.']);
        }
        case 'Nombre de côtés d\'après l\'angle de rotation': {
          const [a] = n(/tourner de (\d+) degrés/);
          return L([a, 'C\'est l\'angle d\'une seule rotation. On cherche combien de rotations il faut.'], [180 / a, DEMI], [360, 'C\'est le total des rotations, en degrés. Combien de rotations faut-il pour l\'obtenir ?'], [360 - a, 'Tu as soustrait. Cherche plutôt combien de fois cet angle est contenu dans un tour complet.'], [180 - a, ANGLE]);
        }
        case 'Reconnaissance de figure Scratch':
          return [{ a: /./, m: 'Chaque passage dans la boucle trace un côté. Compte les passages, puis les côtés de la figure que tu as choisie.' }];
        case 'Trouver l\'erreur : boucle':
          return [{ a: ['1', '2', '3', '4'].filter((x) => x !== String(q.answer)), m: 'Refais toi-même le calcul de cette ligne, avec les nombres du script. On cherche la **première** ligne fausse.' }];
        case 'Corriger l\'erreur : boucle': {
          const v = n(/avancer de (\d+) pas ».*répéter (\d+) fois : avancer de (\d+) pas/), [d, k, p] = v.length ? v : ((x) => [x[0], x[1], x[2]])(n(/vaut (\d+) au départ.*répète (\d+) fois : « ajouter (\d+)/));
          return L([k * (d + p), `Tu as compté $${d}$ à chaque passage. Ce nombre n'est pas dans la boucle : il compte une seule fois.`], [k * p, `C'est ce que fait la boucle seule. Il y a aussi $${d}$ au départ.`], [d + p, 'Tu as compté un seul passage dans la boucle.'], [d + k + p, 'Tu as additionné les trois nombres. Dans la boucle, la même action recommence à chaque passage.'], [d * k + p, 'Tu as répété le mauvais nombre. Regarde ce qui est placé dans la boucle.']);
        }
        // ---- palier 3
        case 'Polygone qui se referme : longueur tracée': {
          const [l, a] = n(/avancer de (\d+), tourner de (\d+)/), k = 360 / a;
          return L([k, 'C\'est le nombre de côtés. Il reste à calculer la longueur totale.'], [l, 'C\'est la longueur d\'un seul côté. Combien de côtés le lutin trace-t-il ?'], [k * (l + a), DEGRES], [180 / a * l, DEMI], [360, 'C\'est le total des rotations, en degrés. On demande une longueur, en pas.'], [l * a, 'Tu as multiplié des pas par des degrés. Cherche d\'abord combien de fois le lutin tourne.']);
        }
        case 'Retrouver le nombre de départ dans Scratch': {
          const [m, a, s] = n(/réponse × (\d+) \+ (\d+) .*annonce (\d+)/);
          return L([s - a, `Tu as bien commencé, mais il reste à défaire la multiplication par $${m}$.`], [s / m, 'Tu as commencé par la multiplication. On remonte à partir de la **dernière** opération du programme.'], [(s + a) / m, `Pour défaire « + ${a} », on fait l'opération inverse : on soustrait.`], [s / m - a, 'Tu as remonté dans le mauvais ordre. La dernière opération du programme est la première à défaire.'], [s * m + a, 'Tu as exécuté le script avec le nombre annoncé. Il faut faire le chemin inverse.'], [s, 'C\'est le nombre annoncé à la fin. On demande le nombre de départ.']);
        }
        case 'Du script à l\'expression': {
          const chiffres = (x) => (x.match(/\d+/g) || []).join(), bon = q.options[q.correctIndex];
          return q.options.filter((x) => x !== bon).map((x) => ({
            a: x, m: /\(\d/.test(x.replace(/x \\times /, '')) ? 'Ici, « réponse » serait multipliée par une somme. Regarde les deux nombres du script : ils ne sont pas dans le même bloc.' : /^\$\d/.test(x) ? 'La soustraction est à l\'envers : dans le script, c\'est le nombre écrit à droite que l\'on enlève.' : /\(/.test(bon) && !/\(/.test(x) && chiffres(x) === chiffres(bon) ? 'Sans parenthèses, la multiplication passe en premier. Dans le script, quel calcul est à l\'intérieur ?' : chiffres(x) === chiffres(bon) ? 'Relis le bloc le plus à l\'intérieur : quel calcul contient-il ?' : /\(/.test(bon) === /\(/.test(x) ? 'Tu as échangé les deux nombres du script. Vérifie lequel multiplie.' : `Cette expression commence par ${/\(/.test(x) ? 'le calcul entre parenthèses' : 'la multiplication'}. Dans le script, quel est le premier calcul ?`
          }));
        }
        case 'Corriger un script de dessin':
          return [{ a: /^Répéter/, m: 'Le nombre de passages est bon : il y en a un pour chaque côté. Vérifie le total des rotations.' }, { a: /avancer/, m: 'Changer la longueur agrandit le dessin, mais ne le referme pas. Vérifie le total des rotations.' }, { a: /./, m: 'C\'est l\'angle entre deux côtés du polygone. Le lutin tourne à partir de sa route : en tout, il doit faire un tour complet.' }];
        case 'Modifier un paramètre : l\'angle': {
          const [k, , a, k2] = n(/répéter (\d+) fois avancer de (\d+) pas tourner à droite de (\d+) degrés .*répétitions par (\d+)/);
          return L([a, 'Avec le même angle, le lutin ne fait plus exactement un tour complet. L\'angle doit changer aussi.'], [180 - 360 / k2, ANGLE], [180 / k2, DEMI], [a * k2 / k, 'Tu as modifié l\'angle comme le nombre de côtés. Or, plus il y a de côtés, moins le lutin tourne à chaque sommet.'], [360, 'C\'est le total des rotations. Il se partage entre tous les sommets.']);
        }
        case 'Modifier un paramètre : la longueur': {
          const [k, c, a, P] = n(/répéter (\d+) fois avancer de (\d+) pas tourner à droite de (\d+) degrés .*soit de (\d+) pas/);
          return L([P, 'C\'est le périmètre entier. Le bloc trace un seul côté.'], [P - k * c, 'C\'est ce qu\'on ajoute au périmètre entier. Cherche la nouvelle longueur d\'un côté.'], [(P - k * c) / k, 'C\'est ce qu\'on ajoute à chaque côté. On demande la nouvelle longueur du côté.'], [P - c, 'Tu as soustrait une longueur de côté. Le périmètre est partagé entre tous les côtés.'], [P * k, 'Tu as multiplié. Le périmètre est déjà le total : il est partagé entre tous les côtés.'], [P / a, 'Tu as divisé par l\'angle. Le périmètre se partage entre les côtés.']);
        }
        // ---- palier 4
        case 'Défi : deux polygones à la suite': {
          const [a, b, , c, d] = n(/répéter (\d+) fois avancer de (\d+) (?:pas )?tourner \S+ de (\d+) degrés répéter (\d+) fois avancer de (\d+)/);
          return L([a * b, 'C\'est la longueur de la première boucle seulement. Le lutin exécute aussi la seconde.'], [c * d, 'C\'est la longueur de la seconde boucle seulement. Le lutin exécute aussi la première.'], [b + d, 'Tu as compté un seul passage dans chaque boucle.'], [a * d + c * b, 'Tu as mélangé les deux boucles. Chacune a son nombre de passages et sa longueur.'], [(a + c) * (b + d), 'Calcule d\'abord chaque boucle séparément, puis additionne les deux longueurs.'], [a * b + d, 'Tu as compté un seul passage dans la seconde boucle.'], [a * b * c * d, 'Les deux boucles se suivent : leurs longueurs s\'ajoutent.']);
        }
        case 'Défi : prévoir un dessin (escalier)': {
          const [k, h, , l] = n(/répéter (\d+) fois avancer de (\d+) (?:pas )?tourner \S+ de (\d+) degrés avancer de (\d+)/);
          return L([h + l, 'C\'est la longueur d\'une seule marche. La boucle en trace plusieurs.'], [k * h, 'Tu as compté seulement les traits verticaux. Le lutin trace aussi des traits horizontaux.'], [k * l, 'Tu as compté seulement les traits horizontaux. Le lutin trace aussi des traits verticaux.'], [k * h + l, 'Le second bloc « avancer » est aussi dans la boucle : il est exécuté à chaque passage.'], [h + k * l, 'Le premier bloc « avancer » est aussi dans la boucle : il est exécuté à chaque passage.'], [k * (h + l + 180), DEGRES], [k * (h + l + 90), DEGRES]);
        }
        case 'Défi : retrouver le nombre saisi': {
          const u = n(/réponse \+ (\d+) × (\d+) - (\d+) .*dit (\d+)/);
          if (u.length) { const [a, b, c, s] = u; return L([s + c, 'Tu as bien commencé, mais il reste deux opérations à défaire.'], [(s + c) / b, `Il reste une opération à défaire : « + ${a} ».`], [(s - c) / b - a, `Pour défaire « − ${c} », on fait l'opération inverse : on ajoute.`], [(s + c) / b + a, `Pour défaire « + ${a} », on fait l'opération inverse : on soustrait.`], [(s + a) * b - c, 'Tu as exécuté le script avec le nombre dit. Il faut faire le chemin inverse.'], [s, 'C\'est le nombre dit à la fin. On demande le nombre saisi.']); }
          const [b, a, c, s] = n(/réponse × (\d+) \+ (\d+) × (\d+) .*dit (\d+)/);
          return L([s / c, 'Tu as bien commencé, mais il reste deux opérations à défaire.'], [s / c - a, `Il reste une opération à défaire : la multiplication par $${b}$.`], [(s / c + a) / b, `Pour défaire « + ${a} », on fait l'opération inverse : on soustrait.`], [(s * b + a) * c, 'Tu as exécuté le script avec le nombre dit. Il faut faire le chemin inverse.'], [s, 'C\'est le nombre dit à la fin. On demande le nombre saisi.']);
        }
        case 'Défi Scratch : programme avec le carré': {
          const [a, x] = n(/réponse × réponse \+ (\d+) .*départ est (\d+)/);
          return L([2 * x + a, `« réponse × réponse », c'est $${x} \\times ${x}$, et non $${x} \\times 2$.`], [x * x, `Il reste un calcul : le bloc extérieur ajoute $${a}$.`], [x + a, 'Tu as remplacé une seule fois « réponse ». Elle apparaît deux fois dans le bloc.'], [x * (x + a), `Tu as commencé par l'addition. ${DEDANS}`], [(x + a) * (x + a), `Tu as commencé par l'addition. ${DEDANS}`]);
        }
        case 'Défi : régler un programme': {
          const [m, a, e, s] = n(/réponse × (\d+) \+ (\d+) .*l'entrée (\d+) donne la sortie (\d+)/);
          return L([s - a, `C'est ce que doit donner la multiplication. Par quel nombre faut-il multiplier $${e}$ pour l'obtenir ?`], [m, 'C\'est le nombre à remplacer. Avec lui, le programme ne donne pas la sortie voulue.'], [e * m + a, 'C\'est la sortie du programme avant le changement.'], [s / e, `Tu as oublié le « + ${a} » du programme. Enlève-le d'abord.`], [s - a - e, 'La dernière étape est une division : le nombre cherché **multiplie** l\'entrée.'], [(s + a) / e, `Pour défaire « + ${a} », on fait l'opération inverse : on soustrait.`]);
        }
        case 'Défi : Programme de calcul Scratch multi-étapes':
          return L([11, 'Tu as calculé seulement le bloc le plus à l\'intérieur. Trois calculs l\'entourent encore.'], [55, 'Il reste deux calculs à faire, vers l\'extérieur.'], [40, 'Il reste un calcul : la division par $2$.'], [47.5, 'Tu as divisé seulement $15$ par $2$. La division entoure toute la soustraction.']);
        case 'Distance totale parcourue':
          return L([15, UNSEUL], [21, 'Tu as additionné les deux nombres du script. À chaque passage, le lutin avance de nouveau.'], [6, 'C\'est le nombre de passages. On demande une distance, en pas.']);
        default: return [];
      }
    },

    familles_5A1() {
      return {
        1: [
          () => {
            // un tirage sur quatre finit dans la direction de départ ou à l'opposé : là, confondre gauche et droite ne se voit pas
            const s0 = rnd(0, 3), impair = rnd(1, 4) > 1 ? 1 : 0, tours = cherche(() => Array.from({ length: rnd(2, 3) }, () => [pick(['g', 'd']), pick([90, 90, 90, 180])]), (l) => l.some(([, a]) => a === 90) && l.reduce((s, [t, a]) => quart(s, t, a), 0) % 2 === impair && l.slice(1).reduce((s, [t, a]) => quart(s, t, a), 0) !== 0);
            const fin = (l) => l.reduce((s, [t, a]) => quart(s, t, a), s0), F = fin(tours), M = fin(tours.map(([t, a]) => [AUTRE[t], a])), un = quart(s0, ...tours[0]), dit = (s) => `Vers ${SENS[s][0]}`;
            const pas = tours.map(() => 10 * rnd(2, 6)); let s = s0;
            const etapes = tours.map(([t, a]) => { s = quart(s, t, a); return `- « tourner à ${COTE[t]} de ${a} degrés » : ${a === 180 ? 'un demi-tour' : `un quart de tour vers **sa** ${COTE[t]}`}, il regarde vers ${SENS[s][0]}.`; });
            return qcm({
              title: 'Vers où regarde le lutin ?', skill: 'Suivre la direction du lutin',
              statement: `Le lutin regarde vers **${SENS[s0][0]}** de l'écran. On exécute ce script.${scratch(tours.flatMap((x, i) => blocs([['a', pas[i]], x])))}Vers où regarde-t-il à la fin ?`,
              bon: dit(F),
              faux: [0, 1, 2, 3].filter((d) => d !== F).map((d) => [dit(d), d === un ? `C'est sa direction après le premier bloc « tourner ». ${d === M ? 'As-tu suivi les autres, et sans confondre **sa** gauche et **sa** droite ?' : 'Continue avec les autres blocs, un par un.'}` : d === M ? 'Tu as pris la gauche pour la droite, ou l\'inverse. La gauche et la droite sont celles **du lutin** : tourne ta feuille dans le sens de son regard.' : d === s0 ? 'C\'est la direction de départ. Chaque bloc « tourner » la change : suis-les un par un.' : 'Refais les rotations une par une : $90$ degrés font un quart de tour, $180$ degrés un demi-tour.']),
              hint1: 'Les blocs « avancer » ne changent pas la direction. Suis seulement les blocs « tourner ».',
              hint2: `Après le premier bloc « tourner », le lutin regarde vers ${SENS[quart(s0, ...tours[0])][0]}.`,
              solution: `On suit les blocs « tourner », un par un.\n\n${etapes.join('\n')}\n\nÀ la fin, le lutin regarde vers ${SENS[F][0]}.`
            });
          },
          () => {
            const s = rnd(0, 3), t = pick(['g', 'd']), [a, b] = [rnd(2, 3), rnd(2, 3)], va = ([x, y], n, k) => [x + n * SENS[k][1], y + n * SENS[k][2]], s2 = quart(s, t, 90);
            const D = va([3, 3], -(a + b === 6 ? 3 : pick([2, 3])), s), M = va(D, a, s), F = va(M, b, s2), P = [F, va(M, -b, s2), va(M, b, s), M], N = melange(LIEUX).slice(0, 4), rang = melange([0, 1, 2, 3]);
            const dessin = quadrillage(6, 6, 40, (X) => fleche(X(D), X(va(D, 0.8, s)), { c: C.rouge, w: 3 }) + depart(X(D)) + P.map((p, i) => { const [x, y] = X(p), l = N[i][0].length * 8 + 12; return rect(x - l / 2, y - 11, l, 22, { fond: C.fond || 'var(--bg-card, #ffffff)', f: 1, c: C.bleu, w: 1.6 }) + T(x, y + 5, N[i][0], { t: 13, c: C.bleu, g: 700 }); }).join(''),
              `Départ : (${D.join(' ; ')}), le lutin regarde vers ${SENS[s][0]}. ${rang.map((i) => `${N[i][0]} : (${P[i].join(' ; ')})`).join(', ')}.`);
            return qcm({
              title: 'Où s\'arrête le lutin ?', skill: 'Suivre un déplacement bloc par bloc',
              statement: `Le lutin est au point rouge. Il regarde dans le sens de la flèche. Le côté d'un carreau mesure $20$ pas.${dessin}${scratch(blocs([['a', 20 * a], [t, 90], ['a', 20 * b]]))}Où s'arrête-t-il ?`,
              bon: N[0][1],
              faux: [[N[1][1], `Tu as tourné de l'autre côté. Tourne la feuille pour regarder comme le lutin : où est **sa** ${COTE[t]} ?`], [N[2][1], 'Tu as continué tout droit. Après « tourner », le lutin avance dans une nouvelle direction.'], [N[3][1], 'Tu t\'es arrêté au moment de tourner. Il reste un bloc « avancer » à exécuter.']],
              hint1: 'Pose ton doigt sur le point rouge et exécute un bloc à la fois. Combien de carreaux font les pas du premier bloc ?',
              hint2: `Avec le premier bloc, il avance de $${20 * a} \\div 20 = ${a}$ carreaux vers ${SENS[s][0]}. Il tourne ensuite vers sa ${COTE[t]}.`,
              solution: `- Il avance de $${20 * a} \\div 20 = ${a}$ carreaux vers ${SENS[s][0]}.\n- Il tourne vers sa ${COTE[t]} : il regarde vers ${SENS[s2][0]}.\n- Il avance de $${20 * b} \\div 20 = ${b}$ carreaux dans cette direction.\n\nRéponse : ${N[0][1][0].toLowerCase()}${N[0][1].slice(1)}.`
            });
          },
          () => {
            const [A, B, D] = pick([['Tic', 'Tac', 'Dring'], ['Pim', 'Pam', 'Poum'], ['Plic', 'Ploc', 'Splash'], ['Clap', 'Tchac', 'Boum'], ['Ding', 'Dong', 'Toc'], ['Do', 'Mi', 'Sol'], ['Hop', 'Hip', 'Hourra']]), n = rnd(2, 3), x = (l, k = n) => Array(k).fill(l).flat(), d = (w) => `dire [${w}] pendant 1 seconde`, B4 = (w) => `    ${d(w)}`;
            const TOUT = 'Tous les blocs ne sont pas dans la boucle. Un bloc placé avant ou après est exécuté une seule fois.', UN = 'La boucle a été oubliée : les blocs qu\'elle contient sont exécutés plusieurs fois.', PAQUET = 'La boucle ne répète pas chaque bloc séparément. À chaque passage, elle exécute **tous** ses blocs, puis elle recommence.';
            const [script, bon, faux, dit] = pick([
              () => [[`répéter ${n} fois`, B4(A), B4(B), d(D)], [...x([A, B]), D], [[x([A, B, D]), TOUT], [[...x([A]), ...x([B]), D], PAQUET], [[A, B, D], UN]], `Un passage dans la boucle donne « ${A}, ${B} ». Après les $${n}$ passages, le lutin dit une fois « ${D} ».`],
              () => [[d(A), `répéter ${n + 1} fois`, B4(B), d(D)], [A, ...x([B], n + 1), D], [[[...x([A, B], n + 1), D], TOUT], [[A, ...x([B, D], n + 1)], TOUT], [[A, B, D], UN]], `Le lutin dit une fois « ${A} ». La boucle donne $${n + 1}$ fois « ${B} ». Puis il dit une fois « ${D} ».`],
              () => [[d(A), `répéter ${n} fois`, B4(B), B4(D)], [A, ...x([B, D])], [[x([A, B, D]), TOUT], [[A, ...x([B]), ...x([D])], PAQUET], [[A, B, D], UN]], `Le lutin dit une fois « ${A} ». Puis chaque passage dans la boucle donne « ${B}, ${D} ».`]
            ])();
            return qcm({
              title: 'Ce que dit le lutin, dans l\'ordre', skill: 'Exécuter une boucle bloc par bloc',
              statement: `On exécute ce script.${scratch('quand drapeau cliqué', script)}Que dit le lutin, dans l'ordre ?`,
              bon: bon.join(', '), faux: faux.map(([l, m]) => [l.join(', '), m]),
              hint1: 'Repère les blocs entourés par la boucle. Les autres sont exécutés une seule fois.',
              hint2: 'Écris ce que dit le lutin pendant un seul passage. Recopie-le autant de fois qu\'il y a de passages.',
              solution: `${dit}\n\nLe lutin dit : ${bon.join(', ')}.`
            });
          }
        ],
        2: [
          () => {
            const c = (s) => `\`${s}\``, [texte, bon, faux, dit] = pick([
              () => { const a = rnd(8, 15), b = rnd(2, 4); return [`L'entrée d'un parc coûte $${a}$ €. Chaque tour de manège coûte ensuite $${b}$ €. On saisit le **nombre de tours**. Le lutin doit dire le prix total à payer, en euros.`, `(réponse × ${b}) + ${a}`, [[`(réponse × ${a}) + ${b}`, 'Tu as échangé les deux prix. Lequel est payé à chaque tour, lequel est payé une seule fois ?'], [`(réponse + ${a}) × ${b}`, 'Ce bloc ajoute des euros à un nombre de tours, puis multiplie le tout. L\'entrée du parc n\'est pas à multiplier.'], [`réponse × (${a} + ${b})`, 'Ce bloc fait payer l\'entrée du parc à chaque tour de manège.']], `Les tours coûtent $${b}$ € chacun : on multiplie le nombre de tours par $${b}$. On ajoute ensuite les $${a}$ € d'entrée, une seule fois.`]; },
              () => { const a = rnd(5, 8), b = rnd(3, 4); return [`À la patinoire, chaque personne paie $${a}$ € d'entrée et $${b}$ € de location de patins. On saisit le **nombre de personnes**. Le lutin doit dire le prix total à payer, en euros.`, `réponse × (${a} + ${b})`, [[`(réponse × ${a}) + ${b}`, 'Ce bloc fait payer la location des patins à une seule personne.'], [`réponse + (${a} + ${b})`, 'Ce bloc ajoute des euros à un nombre de personnes. Chaque personne paie ces deux prix.'], [`(réponse + ${a}) × ${b}`, 'Ce bloc ajoute des euros à un nombre de personnes. Cherche d\'abord ce que paie une personne.']], `Une personne paie $${a} + ${b}$ euros. On multiplie cette somme par le nombre de personnes.`]; },
              () => { const a = rnd(3, 9); return [`Un rectangle a une largeur de $${a}$ cm. On saisit sa **longueur**, en cm. Le lutin doit dire son périmètre, en cm.`, `(réponse + ${a}) × 2`, [[`(réponse × 2) + ${a}`, 'Ce bloc compte deux longueurs, mais une seule largeur.'], [`réponse + (${a} × 2)`, 'Ce bloc compte deux largeurs, mais une seule longueur.'], [`réponse × ${a}`, 'Ce bloc calcule l\'aire du rectangle. Le périmètre est la longueur de son tour.']], `Le tour du rectangle contient deux longueurs et deux largeurs. On ajoute la longueur et la largeur, puis on multiplie par $2$.`]; },
              () => { const a = rnd(7, 12), b = rnd(3, 5); return [`Une place de cinéma coûte $${a}$ €. Un bon enlève $${b}$ € au total de la commande. On saisit le **nombre de places**. Le lutin doit dire le prix à payer, en euros.`, `(réponse × ${a}) - ${b}`, [[`(réponse - ${b}) × ${a}`, 'Ce bloc enlève des places, pas des euros. Le bon s\'applique au total.'], [`réponse × (${a} - ${b})`, 'Ce bloc applique le bon à chaque place. Il ne sert qu\'une fois, sur le total.'], [`(réponse × ${a}) + ${b}`, 'Ce bloc augmente le prix. Un bon de réduction le diminue.']], `On multiplie le nombre de places par $${a}$, puis on enlève une seule fois les $${b}$ € du bon.`]; },
              () => { const a = rnd(3, 6), b = rnd(1, 2); return [`$${a}$ amis partagent également l'addition d'un repas. **Chacun** ajoute ensuite $${b}$ € de pourboire. On saisit le **montant de l'addition**, en euros. Le lutin doit dire ce que dépense chaque personne, en euros.`, `(réponse ÷ ${a}) + ${b}`, [[`(réponse + ${b}) ÷ ${a}`, 'Ce bloc partage aussi le pourboire. Or, chacun ajoute le sien après le partage.'], [`réponse ÷ (${a} + ${b})`, 'Ce bloc ajoute des euros à un nombre de personnes.'], [`(réponse × ${a}) + ${b}`, 'Ce bloc multiplie l\'addition. Quand on partage, chacun paie moins que le total.']], `On partage d'abord l'addition en $${a}$. Chacun ajoute ensuite $${b}$ €.`]; }
            ])();
            return qcm({
              title: 'Écrire un calcul avec des blocs', skill: 'Traduire une formule par des blocs emboîtés',
              statement: `${texte}\n\n**Quel calcul faut-il placer dans le bloc « dire » ?**`, bon: c(bon), faux: faux.map(([x, m]) => [c(x), m]),
              hint1: 'Cherche d\'abord le calcul à faire en premier : il va dans le bloc le plus à l\'intérieur, entre parenthèses.',
              hint2: 'Fais le calcul toi-même avec un petit nombre à la place de « réponse ». Quel bloc donne le même résultat ?',
              solution: `${dit}\n\nIl faut écrire :\n\n${c(bon)}`
            });
          },
          () => {
            const t = pick(['g', 'd']), c = 10 * rnd(4, 7), [n, a] = pick([[3, 60], [3, 90], [4, 60], [5, 60], [4, 72], [3, 72], [3, 120], [4, 90], [5, 72], [6, 60]]), P = (k, x, s = t) => trace(boucle(k, ['a', c], [s, x]));
            const m = 360 / n, tot = n * a, ferme = tot === 360, cle = (p) => lu(p);
            const pool = [
              [P(n, a, AUTRE[t]), `Le lutin part vers la droite et tourne à ${COTE[t]}. Sur ce dessin, il tourne de l'autre côté.`],
              ...(ferme ? [[P(n - 1, a), 'Compte les traits de ce dessin : il y en a autant que de passages dans la boucle.'], [P(n, n === 3 ? 60 : n === 4 ? 60 : n === 5 ? 60 : 45), 'Calcule le total des rotations : le lutin fait-il un tour complet ? Compare avec ce dessin.'], [P(n === 6 ? 5 : n + 1, 360 / (n === 6 ? 5 : n + 1)), 'Compte les traits de ce dessin : il y en a autant que de passages dans la boucle.']]
                : [[P(n, m), 'Ce dessin est fermé : le lutin y a fait un tour complet. Calcule le total des rotations de ce script.'], [P(360 / a, a), 'Compte les traits de ce dessin : il y en a autant que de passages dans la boucle.'], [P(n, a === 90 ? 60 : 90), 'Ici, le lutin ne tourne pas du bon angle à chaque sommet. $90$ degrés donnent un angle droit.']])
            ];
            const bon = P(n, a), F = [pool[0], ...melange(pool.slice(1)).filter((x, i, l) => cle(x[0]) !== cle(bon) && l.findIndex((y) => cle(y[0]) === cle(x[0])) === i).slice(0, 2)], ordre = melange([[bon], ...F]), nom = (x) => `Tracé ${ordre.indexOf(x) + 1}`;
            return qcm({
              title: 'Quel dessin obtient-on ?', skill: 'Prévoir le tracé d\'une boucle',
              statement: `Le lutin part du point rouge, vers la droite. Le stylo écrit.${scratch(blocs(boucle(n, ['a', c], [t, a])))}Quel dessin obtient-on ?${vignettes(ordre.map((x) => x[0]))}`,
              bon: nom(ordre.find((x) => x[0] === bon)), faux: F.map((x) => [nom(x), x[1]]),
              hint1: 'Combien de traits le lutin trace-t-il ? De quel côté tourne-t-il ?',
              hint2: `Il y a $${n}$ passages. En tout, le lutin tourne de $${n} \\times ${a} = ${tot}$ degrés. Un tour complet fait $360$ degrés.`,
              solution: `La boucle trace $${n}$ traits. Le lutin tourne à chaque fois vers sa ${COTE[t]}.\n\nEn tout, il tourne de $${n} \\times ${a} = ${tot}$ degrés : ${ferme ? 'c\'est un tour complet, le dessin est fermé' : 'c\'est moins qu\'un tour complet, le dessin reste ouvert'}.\n\nC'est le ${nom(ordre.find((x) => x[0] === bon)).toLowerCase()}.`
            });
          },
          () => {
            const [n, a, b] = cherche(() => [rnd(4, 9), 5 * rnd(2, 8), 5 * rnd(1, 6)], ([k, x, y]) => x !== y && k * (x + y) <= 440 && x + y !== k * y && x + y !== k * x && 2 * x !== k * y && x !== k * y && k * y !== k * x + y), encre = pick([true, false]), R = encre ? n * a : n * (a + b), u = 250 / (n * (a + b));
            const dessin = fig(`Ligne en pointillés de ${n} traits de ${a} pas, chacun suivi d'un espace de ${b} pas. Le premier trait et le premier espace sont mesurés.`, Array.from({ length: n }, (_, k) => seg(k * (a + b) * u, 0, (k * (a + b) + a) * u, 0, { c: C.bleu, w: 5 })).join('') + depart([0, 0]) + T(a * u / 2, -14, a, { t: 13, c: C.bleu }) + T((a + b / 2) * u, 24, b, { t: 13 }));
            return exo({
              title: 'Une ligne en pointillés', skill: 'Distinguer la longueur tracée et la distance parcourue',
              statement: `Le lutin exécute ce script.${scratch(`répéter ${n} fois`, '    stylo en position d\'écriture', `    avancer de ${a} pas`, '    relever le stylo', `    avancer de ${b} pas`)}${encre ? 'Quelle est la longueur totale **tracée** par le stylo, en pas ?' : 'Quelle distance totale le lutin a-t-il **parcourue**, en pas ?'}`,
              answer: rep(R),
              hint1: 'Étudie un seul passage. Quand le stylo est relevé, le lutin avance-t-il ? Trace-t-il ?',
              hint2: encre ? `Pendant un passage, le lutin trace un trait de $${a}$ pas. Il y a $${n}$ passages.` : `Pendant un passage, le lutin avance de $${a} + ${b}$ pas. Il y a $${n}$ passages.`,
              solution: `Le script dessine des pointillés.${dessin}${encre ? `Pendant un passage, le stylo trace $${a}$ pas. Le second déplacement se fait stylo relevé : il ne trace rien.\n\n$${n} \\times ${a} = ${R}$ : le stylo a tracé $${R}$ pas.` : `Pendant un passage, le lutin avance de $${a} + ${b} = ${a + b}$ pas, que le stylo écrive ou non.\n\n$${n} \\times ${a + b} = ${R}$ : le lutin a parcouru $${R}$ pas.`}`,
              fautes: [
                encre ? { a: rep(n * (a + b)), m: 'C\'est la distance parcourue par le lutin. Quand le stylo est relevé, il avance sans tracer.' } : { a: rep(n * a), m: 'C\'est la longueur tracée. Le lutin avance aussi quand le stylo est relevé.' },
                { a: rep(n * b), m: 'C\'est la distance parcourue stylo relevé. Relis ce qui est demandé.' },
                { a: rep(a + b), m: 'C\'est la distance parcourue pendant un seul passage. La boucle en fait plusieurs.' },
                { a: rep(a), m: 'C\'est la longueur d\'un seul trait. La boucle fait plusieurs passages.' },
                { a: rep(n * a + b), m: 'Le dernier bloc « avancer » est aussi dans la boucle : il est exécuté à chaque passage. Et que fait alors le stylo ?' }
              ]
            });
          }
        ],
        3: [
          () => {
            const b = 5 * cherche(() => rnd(6, 31), (x) => Math.abs(x - 18) > 1 && x !== 9 && x !== 27), r = 180 - b, t = pick(['g', 'd']), direct = pick([true, false]), [l1, l2] = [10 * rnd(7, 10), 10 * rnd(6, 9)], s = t === 'g' ? 1 : -1;
            const A = [0, 0], B = [l1 * 1.4, 0], w = r * Math.PI / 180, D = [B[0] + l2 * 1.4 * Math.cos(w), -s * l2 * 1.4 * Math.sin(w)], X = [B[0] + 70, 0];
            const dessin = (nom, plus = '') => plus + ligne([A, B, D], { c: C.bleu, w: 3 }) + angle(B, A, D, nom, { r: 26 }) + depart(A);
            const question = fig(`Ligne brisée de deux traits. Le lutin part du point rouge vers la droite, puis tourne à ${COTE[t]}. L'angle entre les deux traits ${direct ? `mesure ${b} degrés` : 'est marqué d\'un point d\'interrogation'}.`, dessin(direct ? `${b}°` : '?'));
            const corrige = fig(`La même ligne brisée. La route du lutin est prolongée en pointillés. L'angle entre les deux traits mesure ${b} degrés, la rotation mesure ${r} degrés.`, dessin(`${b}°`, ligne([B, X], { c: C.gris, d: '5 5', w: 1.8 }) + angle(B, X, D, `${r}°`, { c: C.orange, r: 36 })));
            const rep1 = direct ? r : b, donne = direct ? b : r;
            return exo({
              title: 'Angle de la figure ou angle de rotation', skill: 'Distinguer l\'angle d\'une figure et la rotation du lutin',
              statement: `Le lutin part du point rouge, vers la droite. Il trace cette ligne brisée avec le script.${question}${scratch(blocs([['a', l1], [t, direct ? '(?)' : r], ['a', l2]]))}${direct ? 'Quel nombre faut-il écrire à la place du point d\'interrogation ?' : 'Combien mesure l\'angle marqué sur la figure, en degrés ?'}`,
              answer: rep(rep1),
              hint1: 'Imagine le lutin au sommet, avant de tourner : il regarde encore vers la droite. Prolonge sa route en pointillés.',
              hint2: 'La rotation se mesure à partir de cette route prolongée. Avec l\'angle marqué, elle forme un angle plat, de $180$ degrés.',
              solution: `On prolonge la route du lutin.${corrige}L'angle entre les deux traits et la rotation forment un angle plat : leur somme vaut $180$ degrés.\n\n$180 - ${donne} = ${rep1}$ : ${direct ? `il faut écrire $${r}$` : `l'angle marqué mesure $${b}$ degrés`}.`,
              fautes: [
                { a: rep(donne), m: direct ? 'Tu as recopié l\'angle entre les deux traits. Le lutin tourne à partir de sa route, qui continue tout droit.' : 'Tu as recopié la rotation. L\'angle marqué est entre les deux traits, et non entre la route prolongée et le second trait.' },
                { a: rep(360 - donne), m: 'Tu as calculé avec un tour complet. Ces deux angles forment seulement un angle plat.' },
                { a: rep(Math.abs(90 - donne)), m: 'Tu as calculé avec un angle droit. Ces deux angles forment un angle plat.' }
              ]
            });
          },
          () => {
            const v = rnd(0, 3), [k, a, h, b] = cherche(() => [rnd(3, 6), 10 * rnd(1, 5), 10 * rnd(1, 5), 10 * rnd(1, 5)], ([n, x, y, z]) => x !== z && x !== y && y !== z && n * (x + z) <= 440 && 2 * y !== x + z && x + z !== n * x && x + z !== n * z && n * (x + z) !== x + z + 2 * y), l = a + b, tr = l + 2 * h, W = k * l, Z = k * tr;
            const Pm = trace([['a', a], ['g', 90], ['a', h], ['d', 90], ['a', b], ['d', 90], ['a', h]]), u = Math.min(1.8, 200 / l), Q = Pm.map(([x, y]) => [x * u, -y * u]);
            const un = (i, j, s, o) => T((Q[i][0] + Q[j][0]) / 2 + (o.x || 0), (Q[i][1] + Q[j][1]) / 2 + (o.y || 0), s, { t: 13, a: o.a || 'middle' });
            const dessin = fig(`Un motif de la frise : ${a} pas vers la droite, ${h} pas vers le haut, ${b} pas vers la droite, ${h} pas vers le bas.`, ligne(Q, { c: C.bleu, w: 3 }) + depart(Q[0]) + un(0, 1, a, { y: 20 }) + un(1, 2, h, { x: -8, y: 5, a: 'end' }) + un(2, 3, b, { y: -8 }) + un(3, 4, h, { x: 8, y: 5, a: 'start' }));
            const script = (n) => scratch(blocs(boucle(n, ['a', a], ['g', 90], ['a', h], ['d', 90], ['a', b], ['d', 90], ['a', h], ['g', 90])));
            const LARG = `$${a} + ${b} = ${l}$ pas`, LONG = `$${a} + ${h} + ${b} + ${h} = ${tr}$ pas`;
            const [question, R, h2, sol, fautes] = [
              () => ['De combien de pas la frise est-elle **large**, du départ à l\'arrivée ?', W, 'Seuls deux blocs « avancer » de la boucle font aller le lutin vers la droite. Lesquels ?', `Un motif est large de ${LARG}. Il y a $${k}$ motifs : $${k} \\times ${l} = ${W}$.\n\nLa frise est large de $${W}$ pas.`,
                [[Z, 'C\'est la longueur du trait tracé. Pour la largeur, on compte seulement les déplacements vers la droite.'], [l, 'C\'est la largeur d\'un seul motif. La boucle en trace plusieurs.'], [k * a, 'Pendant un passage, le lutin va deux fois vers la droite. Tu n\'en as compté qu\'une.'], [k * b, 'Pendant un passage, le lutin va deux fois vers la droite. Tu n\'en as compté qu\'une.'], [k * (l + h), 'Monter n\'élargit pas la frise. Compte seulement les déplacements vers la droite.']]],
              () => ['Quelle est la longueur totale du trait **tracé**, en pas ?', Z, 'Pendant un passage, quatre blocs « avancer » tracent un trait. Additionne leurs longueurs.', `Pendant un passage, le lutin trace ${LONG}. Il y a $${k}$ passages : $${k} \\times ${tr} = ${Z}$.\n\nLe trait mesure $${Z}$ pas.`,
                [[W, 'C\'est la largeur de la frise. Le lutin trace aussi des traits vers le haut et vers le bas.'], [tr, 'C\'est la longueur tracée pendant un seul passage.'], [k * (l + h), 'Tu as compté le trait qui monte, mais pas celui qui descend.'], [k * (tr + 360), 'Tu as ajouté les degrés aux pas. Tourner ne trace rien.']]],
              () => [`On veut une frise de $${W}$ pas de large, du départ à l'arrivée. Quel nombre faut-il écrire à la place du point d'interrogation ?`, k, `Un motif est large de $${a} + ${b}$ pas.`, `Un motif est large de ${LARG}. $${W} \\div ${l} = ${k}$ : il faut $${k}$ motifs.\n\nOn écrit donc $${k}$.`,
                [[W / tr, 'Tu as utilisé la longueur tracée. La largeur compte seulement les déplacements vers la droite.'], [W / a, 'Pendant un passage, le lutin va deux fois vers la droite. Tu n\'en as compté qu\'une.'], [W / b, 'Pendant un passage, le lutin va deux fois vers la droite. Tu n\'en as compté qu\'une.'], [l, 'C\'est la largeur d\'un motif, en pas. On cherche un nombre de motifs.'], [W / (l + h), 'Monter n\'élargit pas la frise. Compte seulement les déplacements vers la droite.']]],
              () => [`Le trait tracé mesure $${Z}$ pas en tout. Quel nombre faut-il écrire à la place du point d'interrogation ?`, k, `Pendant un passage, le lutin trace $${a} + ${h} + ${b} + ${h}$ pas.`, `Pendant un passage, le lutin trace ${LONG}. $${Z} \\div ${tr} = ${k}$ : la boucle fait $${k}$ passages.\n\nOn écrit donc $${k}$.`,
                [[Z / l, 'Tu as utilisé la largeur d\'un motif. Le lutin trace aussi des traits vers le haut et vers le bas.'], [tr, 'C\'est la longueur tracée pendant un passage, en pas. On cherche un nombre de passages.'], [Z / (l + h), 'Tu as compté le trait qui monte, mais pas celui qui descend.']]]
            ][v]();
            return exo({
              title: 'Une frise en créneaux', skill: 'Étudier le motif d\'une frise',
              statement: `Le lutin part vers la droite. Le stylo écrit.${script(v < 2 ? k : '(?)')}${question}`, answer: rep(R),
              hint1: 'Dessine ce que trace le lutin pendant **un seul** passage dans la boucle.', hint2: h2,
              solution: `On dessine un motif.${dessin}${sol}`,
              fautes: fautes.filter(([x]) => Number.isInteger(x) && x !== R).map(([x, m]) => ({ a: rep(x), m }))
            });
          },
          () => {
            const [n, a] = pick([[3, 120], [4, 90], [5, 72], [6, 60], [8, 45], [3, 90], [4, 60], [5, 60], [4, 72], [3, 60], [6, 45], [5, 45], [6, 40], [8, 36]]), c = 10 * cherche(() => rnd(2, 5), (x) => 10 * x !== a), t = pick(['g', 'd']), ferme = n * a === 360, d = () => pick([true, false]), f = 180 - a;
            const props = cherche(() => {
              const v1 = d(), v2 = d(), v3 = d(), v4 = d(), manque = !ferme && d(), m = 360 / a, m2 = pick([m + 1, m - 1].filter((x) => x !== n));
              const TOTAL = { t: `En tout, le lutin tourne de $${v4 ? n * a : pick([ferme ? 180 : 360, a])}$ degrés.`, v: v4, p: `il tourne $${n}$ fois de $${a}$ degrés : $${n} \\times ${a} = ${n * a}$.` };
              const l = [
                { t: `Le lutin trace $${v1 ? n : n + pick([-1, 1])}$ traits.`, v: v1, p: `chaque passage trace un trait, et il y a $${n}$ passages.` },
                { t: `Le tracé mesure $${v2 ? n * c : pick([n * (c + a), n * a, c])}$ pas de long.`, v: v2, p: `$${n} \\times ${c} = ${n * c}$ pas. Tourner ne trace rien.` },
                { t: `Deux traits qui se suivent forment un angle de $${v3 || a === 90 ? f : a}$ degrés.`, v: v3 || a === 90, p: `la rotation, $${a}$ degrés, se mesure à partir de la route du lutin. L'angle entre les traits est $180 - ${a} = ${f}$ degrés.` },
                pick(manque ? [TOTAL] : [
                  { t: 'Le tracé se referme.', v: ferme, p: `le lutin tourne en tout de $${n} \\times ${a} = ${n * a}$ degrés${ferme ? ', un tour complet.' : '. Il manque une partie du tour complet.'}` },
                  TOTAL
                ])
              ];
              return !manque ? l : [...l.slice(1), { t: `Pour refermer le tracé, il faudrait $${v1 ? m : m2}$ passages.`, v: v1, p: `$360 \\div ${a} = ${m}$ : il faut $${m}$ passages pour faire un tour complet.` }];
            }, (l) => l.some((x) => x.v) && l.some((x) => !x.v));
            return multi({
              titre: 'Que peut-on dire de ce tracé ?', competence: 'Prévoir l\'effet d\'une boucle de dessin',
              sujet: `Le stylo écrit. On exécute ce script.${scratch(blocs(boucle(n, ['a', c], [t, a])))}`, propositions: props.map((x) => ({ ...x, p: x.p[0] === '$' ? x.p : x.p[0].toUpperCase() + x.p.slice(1) })),
              indice: 'Fais un dessin à main levée. Compte les traits et les rotations.', indice2: `Un tour complet fait $360$ degrés. Ici, le lutin tourne $${n}$ fois de $${a}$ degrés.`
            });
          }
        ],
        4: [
          () => {
            const [n, k] = pick([[9, 2], [9, 4], [10, 3], [12, 5], [15, 2], [15, 4], [18, 5], [20, 3], [20, 7], [18, 7], [5, 2]]), a = 360 * k / n, c = pick([50, 60]), passages = pick([true, false]), P = trace(boucle(n, ['a', c], ['d', a])), [x0, x1, y0, y1] = bornes(P), u = 170 / Math.max(x1 - x0, y1 - y0), Q = P.map(([x, y]) => [(x - x0) * u, (y1 - y) * u]);
            const etoile = fig(`Étoile formée de ${n} traits égaux qui se croisent.`, ligne(Q, { c: C.bleu, w: 2.2 }) + depart(Q[0]));
            if (passages) {
              const l = Array.from({ length: k }, (_, i) => 360 * (i + 1)), essais = l.slice(0, 3).map((x, i) => `${i + 1} tour${i ? 's' : ''}, $${nb(x)}$ degrés : ${x % a ? 'non' : '**oui**'}`);
              return exo({
                title: 'Défi : l\'étoile qui se referme', skill: 'Compter les tours complets du lutin',
                statement: `Le stylo écrit.${scratch(blocs(boucle('(?)', ['a', c], ['d', a])))}Le tracé se referme quand le lutin a fait un nombre **entier** de tours complets. Combien de passages faut-il pour que cela arrive la première fois ?`,
                answer: rep(n),
                hint1: 'Avec un seul tour complet, tombe-t-on juste ? Sinon, essaie avec deux tours, puis trois…',
                hint2: `$1$ tour fait $360$ degrés, $2$ tours font $720$ degrés. On cherche le premier de ces nombres qui est un multiple de $${a}$.`,
                solution: `On cherche combien de tours complets sont un multiple de $${a}$ degrés.\n\n${essais.map((e) => `- ${e}`).join('\n')}${k > 3 ? `\n- et ainsi de suite, jusqu'à ${k} tours, $${nb(360 * k)}$ degrés : **oui**` : ''}\n\n$${nb(360 * k)} \\div ${a} = ${n}$ : il faut $${n}$ passages.${etoile}Le lutin a tracé une étoile, en faisant $${k}$ tours complets.`,
                fautes: [
                  { a: [Math.floor(360 / a), Math.ceil(360 / a)].filter((x) => x !== k).map(String), m: `Multiplie ce nombre de passages par $${a}$ : obtiens-tu un nombre entier de tours complets ?` },
                  { a: rep(2 * n), m: 'Avec ce nombre de passages, le tracé est refermé. Mais il l\'était déjà avant : on cherche la première fois.' },
                  { a: rep(k), m: 'C\'est le nombre de tours complets. On demande le nombre de passages dans la boucle.' },
                  { a: rep(a), m: 'C\'est l\'angle d\'une rotation. On cherche le nombre de passages.' }
                ].filter((x) => ![].concat(x.a).includes(String(n)))
              });
            }
            return exo({
              title: 'Défi : l\'étoile qui se referme', skill: 'Compter les tours complets du lutin',
              statement: `Le lutin a tracé cette étoile avec $${n}$ traits égaux.${etoile}${scratch(blocs(boucle(n, ['a', c], ['d', '(?)'])))}Pendant ce tracé, il a fait $${k}$ **tours complets** sur lui-même. Quel nombre faut-il écrire à la place du point d'interrogation ?`,
              answer: rep(a),
              hint1: 'De combien de degrés le lutin a-t-il tourné en tout ? En combien de rotations égales ?',
              hint2: `$${k}$ tours complets font $${k} \\times 360$ degrés. Le lutin tourne $${n}$ fois.`,
              solution: `$${k}$ tours complets font $${k} \\times 360 = ${nb(360 * k)}$ degrés.\n\nLe lutin tourne $${n}$ fois du même angle : $${nb(360 * k)} \\div ${n} = ${a}$.\n\nIl faut écrire $${a}$.`,
              fautes: [
                { a: rep(360 / n), m: 'Tu as compté un seul tour complet. Avec cet angle, le lutin tracerait un polygone régulier, et non une étoile.' },
                { a: rep(360 * k), m: 'C\'est le total de toutes les rotations. Le lutin le partage également entre tous les passages.' },
                { a: rep(180 - a), m: 'C\'est l\'angle entre deux traits, à une pointe de l\'étoile. Le lutin tourne à partir de sa route.' },
                { a: rep(360 / k), m: 'Tu as partagé un tour. Le lutin en fait plusieurs, et il les partage entre tous les passages.' }
              ].filter((x, i, l) => x.a !== rep(a) && l.findIndex((y) => y.a === x.a) === i)
            });
          },
          () => {
            const derniere = pick([true, false]), haut = pick([true, false]), [n, p, h, m] = cherche(() => [rnd(2, 4), 10 * rnd(2, 6), 20 * rnd(1, 2), 20 * rnd(1, 4)], ([k, x, y, z]) => { const X = k * x + z; return X % 20 === 0 && X <= 240 && k * y <= 120 && x !== z && x !== y && z !== y && x * 20 !== z && X !== k * z; });
            const X = n * p + m, Y = n * h, x0 = rnd(0, 12 - X / 20), D = [x0, haut ? 0 : 6], F = [x0 + X / 20, haut ? Y / 20 : 6 - Y / 20], [t1, t2] = haut ? ['g', 'd'] : ['d', 'g'], sens = haut ? 'montée' : 'descente';
            const grille = quadrillage(12, 6, 25, (M) => { const [x, y] = M(F); return fleche(M(D), M([D[0] + 1.2, D[1]]), { c: C.rouge, w: 3 }) + depart(M(D)) + cercle(x, y, 9, { fond: C.orange, f: 0.25, c: C.orange, w: 2 }) + cercle(x, y, 3.5, { fond: C.orange, f: 1, c: C.orange, w: 1 }); }, `Le lutin part de (${D.join(' ; ')}) et regarde vers la droite. La cible est en (${F.join(' ; ')}).`);
            const R = derniere ? m : p;
            return exo({
              title: 'Défi : atteindre la cible', skill: 'Trouver le paramètre d\'un déplacement',
              statement: `Le lutin est au point rouge et regarde vers la droite. Il doit s'arrêter au centre de la cible orange. Le côté d'un carreau mesure $20$ pas.${grille}${scratch(blocs([[n, [['a', derniere ? p : '(?)'], [t1, 90], ['a', h], [t2, 90]]], ['a', derniere ? '(?)' : m]]))}Quel nombre faut-il écrire à la place du point d'interrogation ?`,
              answer: rep(R),
              hint1: `Occupe-toi seulement des déplacements vers la droite. La ${sens} est déjà réglée par le bloc « avancer de ${h} pas ».`,
              hint2: `De la position de départ à la cible, il y a $${X / 20}$ carreaux vers la droite, donc $${X / 20} \\times 20 = ${X}$ pas. Combien de fois chaque bloc « avancer » vers la droite est-il exécuté ?`,
              solution: `Vers la droite, il faut avancer de $${X / 20} \\times 20 = ${X}$ pas en tout.\n\n${derniere ? `La boucle fait déjà avancer de $${n} \\times ${p} = ${n * p}$ pas vers la droite. Il reste $${X} - ${n * p} = ${m}$ pas pour le dernier bloc.` : `Le dernier bloc, hors de la boucle, avance de $${m}$ pas. La boucle doit donc faire $${X} - ${m} = ${n * p}$ pas, en $${n}$ passages : $${n * p} \\div ${n} = ${p}$.`}\n\nIl faut écrire $${R}$. On contrôle la ${sens} : $${n} \\times ${h} = ${Y}$ pas, soit $${Y / 20}$ carreaux.`,
              fautes: [
                { a: rep(X), m: 'C\'est toute la distance vers la droite. Plusieurs blocs « avancer » se la partagent.' },
                derniere ? { a: rep(X - p), m: 'Tu as compté un seul passage dans la boucle.' } : { a: rep(X - m), m: 'C\'est ce que doit faire toute la boucle. Combien fait-elle de passages ?' },
                !derniere && { a: rep(X / n), m: `Tu as oublié le dernier bloc : après la boucle, le lutin avance encore de $${m}$ pas.` },
                { a: rep(R / 20), m: 'C\'est un nombre de carreaux. Le bloc « avancer » attend un nombre de pas.' },
                { a: rep(X / 20), m: 'C\'est le nombre de carreaux jusqu\'à la cible, vers la droite. Le bloc « avancer » attend un nombre de pas.' }
              ].filter((x) => x && x.a !== rep(R) && !/[,/]/.test(x.a))
            });
          },
          () => {
            const [a, b, c, d, x] = cherche(() => { const u = rnd(4, 9), v = rnd(2, u - 2), w = rnd(1, 9), y = rnd(3, 9); return [u, w, v, w + y * (u - v), y]; }, ([u, w, v, z, y]) => z <= 40 && z - w !== y && w !== v && z !== u && u * y + w !== z - w);
            const [debut, entree, unite, [N1, N2], quoi] = pick([
              ['Deux magasins louent des vélos.', 'le nombre d\'heures', 'heures', ['Vélo Vert', 'Bon Vent'], 'le prix'],
              ['Deux clubs proposent des séances d\'escalade.', 'le nombre de séances', 'séances', ['Alti', 'Grimpe'], 'le prix'],
              ['Deux imprimeurs vendent des affiches.', 'le nombre d\'affiches', 'affiches', ['Papyrus', 'Encre Bleue'], 'le prix']
            ]), inv = pick([true, false]), S1 = [`« ${N1} »`, a, b], S2 = [`« ${N2} »`, c, d], [U, V] = inv ? [[S1[0], c, d], [S2[0], a, b]] : [S1, S2];
            const bloc = ([, m, p]) => scratch(`dire ((réponse * ${m}) + ${p})`), f = ([, m, p], y) => m * y + p, lignes = [1, 2, x].filter((y, i, l) => l.indexOf(y) === i);
            return exo({
              title: 'Défi : deux programmes, même résultat', skill: 'Comparer les sorties de deux programmes',
              statement: `${debut} Chaque programme demande ${entree}, puis dit ${quoi} à payer, en euros.\n\nProgramme de ${U[0]} :${bloc(U)}Programme de ${V[0]} :${bloc(V)}Pour quelle entrée les deux programmes disent-ils le même prix ?`,
              answer: rep(x),
              hint1: 'Fais un tableau : l\'entrée, puis la sortie de chaque programme. Commence par 0, 1, 2… et regarde l\'écart entre les deux sorties.',
              hint2: `Pour l'entrée $0$, l'écart est de $${d - b}$ €. Pour l'entrée $1$, il est de $${d - b - (a - c)}$ €. De combien diminue-t-il à chaque fois ?`,
              solution: `On compare les deux sorties.${tableau([['Entrée', U[0], V[0], 'Écart'], ...[0, ...lignes].map((y) => [`$${y}$`, `$${f(U, y)}$`, `$${f(V, y)}$`, `$${Math.abs(f(U, y) - f(V, y))}$`])])}Au départ, l'écart est de $${d - b}$ €. Il diminue de $${a} - ${c} = ${a - c}$ € quand l'entrée augmente de $1$.\n\n$${d - b} \\div ${a - c} = ${x}$ : les prix sont égaux pour $${x}$ ${unite}. On contrôle : $${x} \\times ${a} + ${b} = ${a * x + b}$ et $${x} \\times ${c} + ${d} = ${a * x + b}$.`,
              fautes: [
                { a: rep(a * x + b), m: 'C\'est le prix commun, donc la sortie. On demande l\'entrée.' },
                { a: rep(d - b), m: 'C\'est l\'écart de départ entre les deux prix. Il diminue à chaque fois que l\'entrée augmente de $1$ : de combien ?' },
                { a: rep(a - c), m: 'C\'est ce que l\'écart perd quand l\'entrée augmente de $1$. Combien de fois faut-il le faire pour annuler l\'écart de départ ?' },
                { a: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'].filter((y) => ![x, d - b, a - c, a * x + b].includes(+y)), m: 'Teste ce nombre : remplace « réponse » par lui dans les deux programmes. Trouves-tu le même prix ?' }
              ].filter((y) => y.a !== rep(x))
            });
          },
          () => {
            const [m, p, e1, e2, e3] = cherche(() => { const e = rnd(2, 4), g = rnd(2, 3); return [rnd(3, 9), rnd(1, 12), e, e + g, e + g + rnd(1, 6)]; }, ([u, v, x, y, z]) => z - y !== y - x && z !== x + y && u !== v && z % x !== 0 && v !== z - y), s = (x) => m * x + p, R = s(e3), g = e2 - e1;
            return exo({
              title: 'Défi : les deux nombres effacés', skill: 'Retrouver les paramètres d\'un programme',
              statement: `Deux nombres du programme sont effacés.${scratch('demander [Un nombre ?] et attendre', 'dire ((réponse * ?) + ?)')}On l'a essayé deux fois :${tableau([['Entrée', 'Sortie'], [`$${e1}$`, `$${s(e1)}$`], [`$${e2}$`, `$${s(e2)}$`]])}Quelle sera la sortie pour l'entrée $${e3}$ ?`,
              answer: rep(R),
              hint1: 'Compare les deux essais. De combien l\'entrée augmente-t-elle ? Et la sortie ?',
              hint2: `Quand l'entrée augmente de $${g}$, la sortie augmente de $${s(e2)} - ${s(e1)} = ${m * g}$. De combien augmente-t-elle quand l'entrée augmente de $1$ ?`,
              solution: `De l'entrée $${e1}$ à l'entrée $${e2}$, l'entrée augmente de $${g}$ et la sortie de $${s(e2)} - ${s(e1)} = ${m * g}$. Pour $1$ de plus à l'entrée, la sortie augmente de $${m * g} \\div ${g} = ${m}$ : c'est le nombre qui multiplie.\n\nAvec l'entrée $${e1}$, on calcule $${e1} \\times ${m} = ${e1 * m}$. Il manque $${s(e1)} - ${e1 * m} = ${p}$ : c'est le nombre ajouté.\n\nLe programme calcule donc « réponse × ${m} + ${p} ». Pour l'entrée $${e3}$, il donne $${e3} \\times ${m} + ${p} = ${R}$. La sortie sera $${R}$.`,
              fautes: [
                { a: rep(m * e3), m: 'Tu as trouvé le nombre qui multiplie, mais il reste un nombre à ajouter.' },
                { a: rep(s(e2) + m * g), m: `Tu as ajouté encore $${m * g}$. Vérifie de combien l'entrée augmente cette fois.` },
                { a: rep(s(e2) + e3 - e2), m: 'Tu as augmenté la sortie comme l\'entrée. Dans le tableau, la sortie augmente plus vite que l\'entrée.' },
                { a: rep(s(e2) + m), m: `C'est la sortie quand l'entrée augmente de $1$ seulement, après $${e2}$.` },
                { a: rep(s(e1) * e3 / e1), m: 'Tu as fait comme si la sortie était proportionnelle à l\'entrée. Ce n\'est pas le cas : le programme ajoute aussi un nombre.' }
              ].filter((y, i, l) => y.a !== rep(R) && !/\//.test(y.a) && l.findIndex((z) => z.a === y.a) === i)
            });
          }
        ]
      };
    }
  });
})();

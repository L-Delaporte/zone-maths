/**
 * 6A1 (6e, initiation à la pensée informatique) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant, par exécution des programmes affichés : scripts/tests/familles/6A1.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, liste, pl, exo, qcm, programme } = G.atelier;
  const { C, fig, ligne, L, T, rect, cercle, polygone, fleche } = G.atelierFigures;
  const blocs = (...l) => programme(l.flat(), 'scratch');
  const NOTER = 'Refais le trajet en notant la case atteinte après chaque instruction. → et ← changent la lettre, ↑ et ↓ changent le numéro.';
  const CASE = '\n\n*Écrire le nom de la case, par exemple H9.*';

  // ------------------------------------------------------------------ directions : 0 haut, 1 droite, 2 bas, 3 gauche
  const DX = [0, 1, 0, -1], DY = [1, 0, -1, 0], FL = '↑→↓←', SENS = ['le haut', 'la droite', 'le bas', 'la gauche'];
  const nomC = ([x, y]) => 'ABCDEFGH'[x - 1] + y;
  const va = ([x, y], d, n = 1) => [x + n * DX[d], y + n * DY[d]];
  const cases = (n) => `${n} ${pl(n, 'case')}`;
  const dans = (c, l) => ([x, y]) => x > 0 && y > 0 && x <= c && y <= l;
  const egal = (P, Q) => P[0] === Q[0] && P[1] === Q[1];
  /** Cases traversées, une par une, par une suite de flèches (numéros de direction) */
  const suivre = (P, l) => l.reduce((t, d) => [...t, va(t[t.length - 1], d)], [P]);
  const fleches = (l) => l.map((d) => FL[d]).join(' ');
  /** Robot qui tourne : ['a', 2] avancer, ['d'] et ['g'] tourner. Renvoie la case, la direction et les cases des virages */
  const TOURNE = { d: 1, g: 3 }, COTE = { d: 'droite', g: 'gauche' }, AUTRE = { d: 'g', g: 'd' };
  const piloter = (P, s, prog) => prog.reduce((e, [k, n]) => (k === 'a' ? { P: va(e.P, e.s, n), s: e.s, t: [...e.t, va(e.P, e.s, n)] } : { ...e, s: (e.s + TOURNE[k]) % 4 }), { P, s, t: [P] });
  const dire = ([k, n]) => (k === 'a' ? `avancer de ${cases(n)}` : `tourner à ${COTE[k]}`);

  // ------------------------------------------------------------------ figures
  const quadrillage = (c, l, u, dessin, dit) => {
    const M = ([x, y]) => [(x - 0.5) * u, (l - y + 0.5) * u]; let s = '';
    for (let i = 0; i <= c; i++) s += L(i * u, 0, i * u, l * u, { c: C.gris, w: 0.9 }) + (i < c ? T((i + 0.5) * u, l * u + 17, 'ABCDEFGH'[i], { t: 13, g: 700 }) : '');
    for (let j = 0; j <= l; j++) s += L(0, j * u, c * u, j * u, { c: C.gris, w: 0.9 }) + (j < l ? T(-11, (l - j - 0.5) * u + 5, j + 1, { t: 13, g: 700 }) : '');
    return fig(`Quadrillage : colonnes A à ${'ABCDEFGH'[c - 1]}, lignes 1 à ${l} de bas en haut. ${dit}`, s + dessin(M));
  };
  /** Robot vu de dessus : la pointe montre où il regarde */
  const robot = ([x, y], d, k = 10) => {
    const t = d * Math.PI / 2;
    return polygone([[0, -1], [0.8, 0.85], [0, 0.4], [-0.8, 0.85]].map(([a, b]) => [x + k * (a * Math.cos(t) - b * Math.sin(t)), y + k * (a * Math.sin(t) + b * Math.cos(t))]), { fond: C.rouge, f: 1, c: C.rouge, w: 1 });
  };
  const rond = (P, c = C.rouge) => cercle(P[0], P[1], 5.5, { fond: c, f: 1, c, w: 1 });
  const route = (t, c = C.bleu) => ligne(t.slice(0, -1), { c, w: 3 }) + fleche(t[t.length - 2], t[t.length - 1], { c, w: 3 });
  const croix = ([x, y], u) => rect(x - u / 2, y - u / 2, u, u, { fond: C.gris, f: 0.3, c: C.gris, w: 1 }) + L(x - 7, y - 7, x + 7, y + 7, { w: 2 }) + L(x - 7, y + 7, x + 7, y - 7, { w: 2 });
  const cible = ([x, y]) => cercle(x, y, 10, { c: C.vert, w: 2.6 }) + cercle(x, y, 4, { fond: C.vert, f: 1, c: C.vert, w: 1 });
  const FORMES = {
    rond: (x, y) => cercle(x, y, 8.5, { fond: C.bleu, f: 0.45, c: C.bleu, w: 2 }),
    'carré': (x, y) => rect(x - 7.5, y - 7.5, 15, 15, { fond: C.orange, f: 0.45, c: C.orange, w: 2 }),
    triangle: (x, y) => polygone([[x, y - 9], [x + 9, y + 7], [x - 9, y + 7]], { fond: C.vert, f: 0.45, c: C.vert, w: 2 })
  };

  /** Texte d'un énoncé, sans figure, balise ni mise en forme */
  const lire = (s) => s.replace(/<svg[\s\S]*?<\/svg>|<[^>]*>/g, ' ').replace(/\*\*|[$`]/g, '').replace(/\\times/g, '×').replace(/\s+/g, ' ');
  const DIR = { haut: 0, droite: 1, bas: 2, gauche: 3 };
  /** Déplacements « avancer de 3 cases vers le haut » d'un texte : [direction, nombre] */
  const pas = (t) => [...t.matchAll(/avancer de (\d+|\?) cases? vers (?:la |le )(haut|droite|bas|gauche)/g)].map((m) => [DIR[m[2]], Number(m[1]) || 0]);
  const lieu = (s) => ['ABCDEFGH'.indexOf(s[0]) + 1, Number(s[1])];
  const bout = (P, l, n = 1) => { let Q = P; for (let i = 0; i < n; i++) for (const [d, k] of l) Q = va(Q, d, k); return Q; };
  const cartes = (t) => [...t.matchAll(/« (ajouter|retirer|multiplier par) (\d+) »/g)].map((m) => [m[1][0], Number(m[2])]);
  const jouer = (x, l) => l.reduce((v, [k, a]) => (k === 'a' ? v + a : k === 'r' ? v - a : v * a), x);

  Object.assign(G, {
    fautes_6A1(q, o) {
      const t = lire(q.statement), n = (re) => (t.match(re) || []).slice(1).map(Number);
      const R = (...l) => l.filter((x) => x && Number.isFinite(x[0]) && x[0] >= 0 && x[0] !== Number(q.answer)).filter((x, i, t2) => t2.findIndex((y) => y[0] === x[0]) === i).map(([a, m]) => ({ a: a === 0 ? '0' : o.decimal(a), m }));
      const ENTREE = 'C\'est le nombre donné en entrée. Applique-lui les cartes, une par une.', TOURNER = 'Tu as compté les degrés comme des pas. « tourner » change la direction du lutin, mais ne le fait pas avancer.';
      const DEPART = 'As-tu compté la case de départ ? On compte les déplacements : le premier mène à la case suivante.';
      switch (q.title) {
        // ---- déplacements
        case 'Compter les déplacements': {
          const m = pas(t), tot = m.reduce((s, x) => s + x[1], 0), [x, y] = bout([0, 0], m);
          return R([Math.abs(x) + Math.abs(y), 'C\'est l\'écart entre le départ et l\'arrivée. Ici, on compte toutes les cases parcourues, même quand le robot revient sur ses pas.'], [m.length, 'C\'est le nombre d\'instructions. Chacune peut faire avancer de plusieurs cases.'], [tot + 1, DEPART]);
        }
        case 'Compléter un programme de déplacement': {
          const [a, b] = t.match(/[A-H][1-8]/g).map(lieu), m = pas(t), cache = m.find((x) => x[1] === 0), autre = m.find((x) => x[1] > 0), h = Math.abs(a[0] - b[0]), v = Math.abs(a[1] - b[1]);
          if (!cache || !autre) return [];
          return R([autre[1], 'C\'est le nombre de l\'autre instruction. Regarde la direction de l\'instruction à compléter.'], [h + v, 'C\'est la longueur de tout le trajet. L\'autre instruction en fait déjà une partie.'], [(cache[0] % 2 ? h : v) + 1, DEPART]);
        }
        case 'Exécuter une séquence d\'instructions': case 'Répéter une séquence (boucle)': case 'Retrouver la case de départ': {
          const m = pas(t), k = n(/Répéter (\d+) fois/)[0] || 1, retour = q.title === 'Retrouver la case de départ', P = lieu(t.match(retour ? /sur la case ([A-H][1-8])/ : /part de la case ([A-H][1-8])/)[1]);
          const l = retour ? m.map(([d, c]) => [d, -c]) : m, inv = (p) => l.map(([d, c]) => [d, d % 2 === p ? -c : c]), nom = (Q) => (Q.every((x) => x > 0 && x < 9) ? nomC(Q) : '');
          const choix = [
            [nom(P), retour ? 'C\'est la case d\'arrivée. On cherche d\'où le robot est parti.' : 'C\'est la case de départ. Exécute les instructions une par une.'],
            retour && [nom(bout(P, m)), 'As-tu suivi les instructions dans le sens du programme, à partir de l\'arrivée ? Pour remonter, on fait les déplacements contraires.'],
            k > 1 && [nom(bout(P, l)), 'Le robot est là après un seul passage. La boucle recommence toute la séquence, à partir de cette case.'],
            [nom(bout(P, inv(0), k)), 'As-tu confondu le haut et le bas ? Vers le haut, le numéro de la ligne augmente ; vers le bas, il diminue.'],
            [nom(bout(P, inv(1), k)), 'As-tu confondu la droite et la gauche ? Vers la droite, on avance dans l\'alphabet ; vers la gauche, on recule.']
          ].filter((x) => x && x[0]);
          return [...choix.map(([a, mes]) => ({ a, m: mes })), { a: /^[A-H][1-8]$/, m: NOTER }];
        }
        case 'Déboguer un programme': {
          const m = pas(t), [i] = n(/cases de l'instruction (\d)/), [B, D] = [/à la case ([A-H]\d)/, /arrive en ([A-H]\d)/].map((re) => lieu(t.match(re)[1])), e = Math.abs(D[0] - B[0]) + Math.abs(D[1] - B[1]), ecrit = m[i - 1][1], juste = Number(q.answer);
          return R([ecrit, 'C\'est le nombre déjà écrit dans le programme. Avec lui, le robot n\'arrive pas sur la bonne case.'], [e, 'C\'est l\'écart entre la case atteinte et la case voulue. Il faut encore corriger le nombre écrit dans l\'instruction.'], [2 * ecrit - juste, 'Tu as corrigé dans le mauvais sens. Le robot est-il allé trop loin, ou pas assez ?']);
        }
        case 'Combien de répétitions ?': {
          const [A, B] = t.match(/[A-H][1-8]/g).map(lieu), d = Math.abs(A[0] - B[0]) + Math.abs(A[1] - B[1]), [p] = n(/avancer de (\d+)/);
          return R(p > 1 && [d, `C'est le nombre de cases à parcourir. Chaque passage en fait $${p}$ : combien de passages cela demande-t-il ?`], p > 1 && [p, 'C\'est le nombre de cases d\'un seul passage. Combien de cases y a-t-il à parcourir en tout ?'], p > 1 && [d - p, 'Tu as soustrait. On cherche combien de fois un passage est contenu dans tout le trajet : c\'est une division.'], p > 1 && [d * p, 'Tu as multiplié. On connaît déjà la longueur totale : on cherche combien de passages elle contient.']);
        }
        case 'Défi : Choisir le bon programme': {
          const P = lieu(t.match(/de la case ([A-H]\d)/)[1]);
          return q.options.map((s) => {
            const [k] = o.nombres(s), l = [...s.matchAll(/(\d+) ([↑→↓←])/g)].map((m) => [FL.indexOf(m[2]), Number(m[1])]); let Q = P, dehors = false;
            for (let i = 0; i < k; i++) for (const [d, c] of l) { Q = va(Q, d, c); dehors = dehors || !dans(8, 8)(Q); }
            return { a: s, m: dehors ? 'Exécute ce programme case par case : le robot sort du quadrillage.' : `Exécute ce programme case par case : le robot arrive en ${nomC(Q)}.` };
          });
        }
        case 'Déplacement sur un quadrillage':
          return R([3, 'Tu as compté les flèches vers la droite. Une flèche vers la gauche annule l\'une d\'elles.'], [4, 'Tu as compté toutes les flèches horizontales. Une flèche vers la gauche ramène le robot en arrière.'], [6, 'C\'est le nombre de flèches du programme. On demande la position à droite du départ.']);
        // ---- cartes
        case 'Programme de calcul à cartes': case 'Programme de calcul à plusieurs cartes': case 'Entrée et sortie d\'un programme de calcul': {
          const [x] = n(/nombre (\d+) en entrée/), l = cartes(t), z = l.length - 1;
          return R([x, ENTREE], [jouer(x, l.slice(0, 1)), 'Tu t\'es arrêté après la première carte. Applique la suivante au nombre obtenu.'], z > 1 && [jouer(x, l.slice(0, 2)), 'Il reste une carte à appliquer au nombre obtenu.'],
            [jouer(x, [l[z]]), 'Tu as appliqué la dernière carte au nombre donné en entrée. Elle s\'applique au dernier nombre obtenu.'], [jouer(x, l.slice().reverse()), 'C\'est ce qu\'on obtient en partant de la dernière carte. On applique les cartes de haut en bas.'],
            [jouer(x, l.map(([k, a]) => [k === 'm' ? 'a' : k, a])), 'As-tu ajouté au lieu de multiplier ? Relis chaque carte.']);
        }
        case 'Répéter une carte (boucle)': {
          const [x, k, a] = [...n(/nombre (\d+) en entrée/), ...n(/Répéter (\d+) fois/), ...n(/ajouter (\d+)/)];
          return R([x, ENTREE], [x + a, 'C\'est le nombre obtenu après un seul passage. La boucle recommence avec ce nombre.'], [k * a, 'C\'est ce que la boucle ajoute en tout. Le programme ne part pas de zéro : relis l\'entrée.'], [(x + a) * k, 'Tu as aussi répété l\'entrée. Seule la carte est dans la boucle : l\'entrée ne compte qu\'une fois.'], [x + k + a, 'Tu as ajouté le nombre de passages. La carte est appliquée à chaque passage : c\'est une multiplication.'], [x + (k - 1) * a, `C'est le nombre obtenu avant le dernier passage. Compte bien $${k}$ passages.`]);
        }
        case 'Répéter une séquence de cartes': {
          const [x, k] = [...n(/nombre (\d+) en entrée/), ...n(/Répéter (\d+) fois/)], l = cartes(t), f = (l2, m) => Array(m).fill(l2).flat();
          return R([x, ENTREE], [jouer(x, l), 'C\'est le nombre obtenu après un seul passage. La boucle recommence avec ce nombre.'], [jouer(x, f(l, k - 1)), `C'est le nombre obtenu avant le dernier passage. Compte bien $${k}$ passages.`],
            l.length > 1 && [jouer(x, l.flatMap((c) => f([c], k))), 'As-tu répété chaque carte séparément ? À chaque passage, on applique toutes les cartes, puis on recommence.'], l.length > 1 && [jouer(x, [...f([l[0]], k), l[1]]), 'As-tu répété seulement la première carte ? Toutes les cartes de la boucle sont répétées.'],
            l.length === 1 && [x * 2 * k, 'Tu as multiplié par $2$, puis par le nombre de passages. À chaque passage, on double le dernier nombre obtenu.']);
        }
        case 'Défi : Retrouver le nombre en entrée': {
          const l = cartes(t), [s] = n(/sortie est (\d+)/), inv = ([k, a]) => (k === 'a' ? ['r', a] : k === 'r' ? ['a', a] : ['m', 1 / a]);
          return R([s, 'C\'est le nombre obtenu en sortie. On cherche celui qui a été donné au départ.'], [jouer(s, l), 'Tu as appliqué les cartes à la sortie. Pour remonter, on fait les opérations contraires, en commençant par la dernière carte.'], [jouer(s, l.map(inv)), 'Tu as bien pris les opérations contraires, mais dans l\'ordre du programme. On défait d\'abord la dernière carte.'], [jouer(s, [inv(l[l.length - 1])]), 'Tu as défait la dernière carte. Continue avec celles qui la précèdent.']);
        }
        case 'Trouver l\'erreur : suivre un programme':
          return ['1', '2', '3', '4'].filter((a) => a !== String(q.answer)).map((a) => ({ a, m: 'Exécute le programme toi-même, sans regarder le travail. Puis compare avec lui, ligne par ligne, à partir du début.' }));
        case 'Corriger l\'erreur : suivre un programme': {
          const [f] = n(/Le programme donne (\d+)/), [x] = n(/ (?:choisit|donne) (\d+)/);
          return R([f, 'C\'est le résultat du travail proposé, qui contient une erreur. Exécute le programme toi-même.'], [x, 'C\'est le nombre choisi au départ. Exécute le programme avec ce nombre.']);
        }
        // ---- Scratch
        case 'Figure tracée par une boucle': case 'Distance parcourue avec une boucle': {
          const [k, d] = n(/répéter (\d+) fois avancer de (\d+)/), [a] = n(/tourner ↻ de (\d+)/);
          return R([d, 'C\'est la longueur d\'un seul passage. La boucle recommence : combien de fois ?'], [k + d, 'Tu as additionné les deux nombres du script. Le lutin avance à chaque passage dans la boucle.'], [k, 'C\'est le nombre de passages. On demande une longueur, en pas.'], a && [k * a, TOURNER], a && [k * (d + a), TOURNER], a && [d + a, TOURNER], [(k - 1) * d, `C'est la longueur tracée avant le dernier passage. Compte bien $${k}$ passages.`]);
        }
        case 'Tracer un rectangle': return R([110, 'C\'est la longueur tracée pendant un seul passage. Combien de fois la boucle est-elle exécutée ?'], [580, TOURNER], [290, TOURNER], [440, 'Tu as compté quatre passages. Relis le nombre écrit dans la boucle.'], [160, 'Tu n\'as compté que le premier bloc « avancer ». La boucle en contient deux.'], [2400, 'Tu as multiplié les deux longueurs : c\'est une aire. On demande la longueur du trait.']);
        case 'Reconnaître une boucle': return [{ a: /avancer/, m: 'Ce bloc fait avancer le lutin une seule fois. Il ne répète rien.' }, { a: /dire/, m: 'Ce bloc fait parler le lutin une seule fois. Il ne répète rien.' }, { a: /drapeau/, m: 'Ce bloc est un événement : il lance le script. Il ne répète rien.' }];
        case 'Défi : Instruction conditionnelle (Scratch)': {
          const [x] = n(/répond (\d+)/), [b] = n(/N × (\d+)/), [a] = n(/ajouter (\d+) à N/);
          return R([x, 'C\'est la réponse donnée au départ. Le script la modifie avant que le lutin parle.'], [Number(q.answer) === x * b ? x + a : x * b, 'Tu as exécuté l\'autre partie. Teste la condition avec la réponse donnée : est-elle vraie ou fausse ?'], [x * b + a, 'Tu as exécuté les deux parties. Avec « si … alors … sinon », une seule est exécutée.']);
        }
        case 'Défi : Angle de rotation pour un polygone régulier': {
          const [k] = n(/répéter (\d+) fois/);
          return R([180 - 360 / k, 'C\'est l\'angle entre deux côtés de la figure. Le lutin, lui, tourne à partir de sa route : partage un tour complet.'], [180 / k, 'Tu as partagé un demi-tour. Quand la figure est finie, le lutin a fait un tour complet.'], [360, 'C\'est le total de toutes les rotations. Le lutin le partage entre tous les sommets.'], [k, 'C\'est le nombre de côtés. On cherche un angle, en degrés.']);
        }
        case 'Défi : Boucles imbriquées (Scratch)': {
          const [k1, k2, d] = n(/répéter (\d+) fois répéter (\d+) fois avancer de (\d+)/), [e = 0] = n(/pas avancer de (\d+)/), un = k2 * d + e;
          return R([un, 'C\'est la distance d\'un seul passage dans la grande boucle. Elle est répétée, elle aussi.'], [k1 * (d + e), 'As-tu compté la petite boucle ? À chaque passage de la grande, elle est exécutée en entier.'], e && [k1 * k2 * d, 'Tu as oublié le second bloc « avancer ». Il est exécuté à chaque passage de la grande boucle.'], e && [k1 * k2 * (d + e), 'Tu as mis les deux blocs « avancer » dans la petite boucle. Regarde où elle s\'arrête.'], e && [k1 * k2 * d + e, 'Le second bloc « avancer » est dans la grande boucle : il n\'est pas exécuté une seule fois.'], [(k1 + k2) * d + e, 'Tu as additionné les nombres de passages. La petite boucle recommence à chaque passage de la grande.'], [d, 'C\'est la distance d\'un seul bloc « avancer ». Combien de fois est-il exécuté ?']);
        }
        case 'Défi : Variable modifiée dans une boucle': case 'Défi : Une variable qui double': {
          const [k] = n(/répéter (\d+) fois/), [x] = n(/mettre N à (\d+)/), [a = 0] = n(/ajouter (\d+) à N/), f = (m) => { let v = x; for (let i = 0; i < m; i++) v = (v + a) * 2; return v; };
          if (/mettre S/.test(t)) return R([k, 'C\'est le nombre de passages. À chaque passage, S augmente du nombre contenu dans C.'], [k + 1, 'C\'est la valeur de C à la fin. Le lutin dit la valeur de S.'], [k * (k - 1) / 2, `C'est la valeur de S avant le dernier passage. Compte bien $${k}$ passages.`]);
          return R([x, 'C\'est la valeur de N au départ. Elle change à chaque passage dans la boucle.'], [f(1), 'C\'est la valeur de N après un seul passage. La boucle recommence avec cette valeur.'], [f(k - 1), `C'est la valeur de N avant le dernier passage. Compte bien $${k}$ passages.`], [f(1) * k, 'Tu as multiplié le résultat du premier passage. Chaque passage repart de la dernière valeur de N.']);
        }
        default: return [];
      }
    },

    familles_6A1() {
      return {
        1: [
          () => { // une instruction, quatre images d'arrivée
            const s = rnd(0, 3), k = pick(['a', 'd', 'g']), O = [2, 2], u = 24, P0 = (d) => va(O, d), droite = (s + 1) % 4, gauche = (s + 3) % 4;
            const [bon, faux] = k === 'a'
              ? [[P0(s), s], [[[P0(droite), s], 'Le robot a glissé sur le côté. Il avance toujours vers où il regarde : suis sa pointe.'], [[P0((s + 2) % 4), s], 'Le robot a reculé. « avancer » le fait aller vers où il regarde.'], [[O, droite], 'Le robot a pivoté sans changer de case. C\'est ce que fait « tourner ».'], [[P0(droite), droite], 'Ici, il a tourné, puis avancé. L\'instruction ne parle pas de tourner.']]]
              : (() => { const f = k === 'd' ? droite : gauche, g = k === 'd' ? gauche : droite; return [[O, f], [[[P0(f), f], 'Le robot a tourné, puis avancé. « tourner » le fait pivoter **sur place**.'], [[O, g], 'La droite et la gauche sont celles **du robot**. Mets-toi à sa place, en regardant dans la même direction que lui.'], [[P0(f), s], 'Le robot s\'est déplacé sans pivoter. « tourner » fait le contraire : le regard change, pas la case.'], [[P0(s), s], 'Le robot a avancé. « tourner » ne le fait pas changer de case.']]]; })();
            const F = melange(faux).slice(0, 3), images = melange([bon, ...F.map((f) => f[0])]), num = (im) => `Image ${images.indexOf(im) + 1}`, ou = ([P, d]) => `dans la case ${egal(P, O) ? 'du milieu' : ['du haut', 'de droite', 'du bas', 'de gauche'][[0, 1, 2, 3].find((i) => egal(P, P0(i)))]}, il regarde vers ${SENS[d]}`;
            const mini = (x, y, [P, d], titre) => { let g = ''; for (let i = 0; i <= 3; i++) g += L(x + i * u, y, x + i * u, y + 3 * u, { c: C.gris, w: 1 }) + L(x, y + i * u, x + 3 * u, y + i * u, { c: C.gris, w: 1 }); return g + robot([x + (P[0] - 0.5) * u, y + (3.5 - P[1]) * u], d, 9.5) + T(x + 1.5 * u, y - 7, titre, { t: 13, g: 700 }); };
            return qcm({
              title: 'Que fait une seule instruction ?', skill: 'Distinguer « avancer » et « tourner »',
              statement: `Voici un robot. Sa pointe montre où il regarde.${fig(`Quadrillage de 3 cases sur 3. Le robot est dans la case du milieu, il regarde vers ${SENS[s]}.`, mini(0, 0, [O, s], 'départ'))}On lui donne une seule instruction : **« ${k === 'a' ? 'avancer de 1 case' : dire([k])} »**. Quelle image montre le robot juste après ?${fig(`Quatre images. ${images.map((im, i) => `Image ${i + 1} : ${ou(im)}`).join('. ')}.`, images.map((im, i) => mini(80 * i, 0, im, `image ${i + 1}`)).join(''))}`,
              bon: num(bon), faux: F.map(([im, m]) => [num(im), m]),
              hint1: 'Cette instruction change-t-elle la case du robot, ou la direction de son regard ?', hint2: k === 'a' ? 'La case change, le regard reste le même.' : 'Le regard change, la case reste la même.',
              solution: k === 'a' ? `« avancer » déplace le robot vers où il regarde, donc vers ${SENS[s]}. Il ne tourne pas.\n\nC'est l'**image ${images.indexOf(bon) + 1}**.` : `« tourner » fait pivoter le robot sur place : il reste dans la case du milieu. Il regardait vers ${SENS[s]}. Sa ${COTE[k]} est vers ${SENS[bon[1]]}.\n\nC'est l'**image ${images.indexOf(bon) + 1}**.`
            });
          },
          () => { // trajet dessiné -> programme
            const [c, l] = [6, 5], ok = dans(c, l);
            const [P, B, prog] = cherche(() => { const d = rnd(0, 3), e = (d + pick([1, 3])) % 4, f = pick([d, d, (e + 1) % 4, (e + 3) % 4]), b = [[d, rnd(1, 3)], [e, rnd(1, 3)], [f, rnd(1, 2)]]; return [[rnd(1, c), rnd(1, l)], b, b.flatMap(([x, n]) => Array(n).fill(x))]; }, ([p, , t]) => t.length < 8 && suivre(p, t).every(ok) && new Set(suivre(p, t).map(nomC)).size === t.length + 1);
            const cles = B.reduce((s, [d, n]) => [...s, va(s[s.length - 1], d, n)], [P]), rep = (g) => B.flatMap(([d, n], i) => Array(g(n, i)).fill(d)), miroir = (p) => prog.map((d) => (d % 2 === p ? (d + 2) % 4 : d)), j = rnd(0, 2);
            const envers = prog.slice().reverse(), erreurs = [envers.map((d) => (d + 2) % 4), envers, miroir(0), miroir(1)].map(fleches), sosies = erreurs.filter((p, i) => erreurs.indexOf(p) !== i);
            const faux = melange([[prog.slice().reverse().map((d) => (d + 2) % 4), 'Ce programme part de la pointe de la flèche. Le départ est le point rouge.'], [miroir(1), 'La droite et la gauche sont échangées. Suis le trajet avec ton doigt, à partir du point rouge.'], [miroir(0), 'Le haut et le bas sont échangés. Suis le trajet avec ton doigt, à partir du point rouge.'], [rep((n, i) => n + (i === j)), 'Ce programme compte la case de départ de l\'un des traits. Compte les déplacements, pas les cases.'], [prog.slice().reverse(), 'Les bonnes flèches y sont, mais pas dans l\'ordre du trajet. L\'ordre compte.']].map(([p, m]) => [fleches(p), m])
              // deux erreurs mènent parfois au même programme (trajet en U) : un seul choix, avec un message vrai pour les deux
              .filter(([p], i, l2) => p !== fleches(prog) && l2.findIndex((x) => x[0] === p) === i)
              .map(([p, m]) => [p, sosies.includes(p) ? 'Suis ce programme à partir du point rouge, une flèche à la fois. À quel moment quitte-t-il le trajet dessiné ?' : m]));
            return qcm({
              title: 'Lire un trajet dessiné', skill: 'Coder un déplacement avec des flèches',
              statement: `Le robot part du point rouge. Chaque flèche du programme le fait avancer d'une case.${quadrillage(c, l, 32, (M) => route(cles.map(M)) + rond(M(P)), `Le trajet part de ${nomC(P)}, puis passe par ${cles.slice(1, -1).map(nomC).join(' et ')}, et finit en ${nomC(cles[3])}.`)}Quel programme lui a-t-on donné ?`,
              bon: fleches(prog), faux,
              hint1: 'Pose ton doigt sur le point rouge. Vers où part le robot ?', hint2: `Le premier trait va de ${nomC(P)} à ${nomC(cles[1])}. Combien de déplacements cela fait-il ?`,
              solution: `On suit le trajet à partir de ${nomC(P)}.\n\n${B.map(([d, n], i) => `- De ${nomC(cles[i])} à ${nomC(cles[i + 1])} : ${Array(n).fill(FL[d]).join(' ')}`).join('\n')}\n\nLe programme est ${fleches(prog)}.`
            });
          },
          () => { // combien de fois un geste est-il exécuté ?
            const G4 = melange([['taper dans les mains', 'tape-t-on dans les mains'], ['taper du pied', 'tape-t-on du pied'], ['claquer des doigts', 'claque-t-on des doigts'], ['taper sur la table', 'tape-t-on sur la table']]), [X, Y, Z] = G4;
            const [k, dedans, dehors] = cherche(() => [rnd(3, 8), rnd(1, 2), rnd(0, 2)], ([n, a, b]) => a + b > 1 && a + b !== n), corps = melange([...Array(dedans).fill(X), Y, ...(dedans === 1 ? [Z] : [])]), avantB = dehors && rnd(0, 1) ? 1 : 0, apres = dehors - avantB, rep = k * dedans + dehors;
            const prog = [...Array(avantB).fill(X[0]), `répéter ${k} fois`, ...corps.map((g) => `    ${g[0]}`), ...(apres ? Array(apres).fill(X[0]) : [Z[0]])];
            return exo({
              title: 'Suivre un rythme', skill: 'Repérer ce qui est dans la boucle et ce qui n\'y est pas',
              statement: `Toute la classe exécute ce programme.${blocs(prog)}Combien de fois ${X[1]} ?`, answer: String(rep),
              hint1: 'Quels blocs sont dans la boucle ? Quels blocs n\'y sont pas ?', hint2: `Cherche d'abord combien de fois ce geste est fait pendant **un** passage. Puis pense aux $${k}$ passages.`,
              solution: `Dans la boucle, ce geste est fait $${dedans}$ fois par passage. Il y a $${k}$ passages : $${k} \\times ${dedans} = ${k * dedans}$.\n\n${dehors ? `Hors de la boucle, il est fait $${dehors}$ fois : $${k * dedans} + ${dehors} = ${rep}$.` : 'Hors de la boucle, ce geste n\'apparaît pas.'}\n\nLe geste est fait **$${rep}$** fois.`,
              fautes: [{ a: String(dedans + dehors), m: 'Tu as compté les blocs écrits. Les blocs placés dans la boucle sont exécutés à chaque passage.' }]
                .concat(dehors ? [{ a: String(k * dedans), m: 'Tu as compté les gestes faits dans la boucle. Regarde aussi ce qui est écrit en dehors.' }, { a: String(k * (dedans + dehors)), m: 'As-tu tout multiplié par le nombre de passages ? Compte un seul geste, et cherche ce qui est écrit hors de la boucle.' }] : [])
                .concat(dedans === 2 ? [...(dehors ? [{ a: String(k + dehors), m: 'Ce geste apparaît plusieurs fois dans la boucle. Relis tous les blocs qu\'elle contient.' }] : []), { a: String(k), m: 'C\'est le nombre de passages. Combien de fois ce geste est-il fait pendant un passage ?' }] : [])
                .concat(corps.length === dedans + dehors ? [] : [{ a: String(k * corps.length), m: 'Tu as compté tous les gestes de la boucle. La question porte sur un seul geste.' }])
            });
          },
          () => { // raccourcir une suite de flèches
            const d = rnd(0, 3), e = (d + pick([1, 3])) % 4, m = pick([[d, e], [d, d, e], [d, e, e], [d, e, d, d], [d, d, d, e]]), k = m.length === 2 ? rnd(3, 6) : m.length === 3 ? rnd(3, 5) : 3, N = k * m.length, tout = Array(k).fill(m).flat(), B = (n, l) => `répéter ${n} fois [ ${fleches(l)} ]`, autre = k + pick([-1, 1]);
            const court = m.length > 2 ? m.filter((x, i) => x !== m[i - 1]) : [d, d];
            return qcm({
              title: 'Raccourcir avec une boucle', skill: 'Trouver le motif qui se répète',
              statement: `Voici un programme écrit sans boucle.\n\n**${fleches(tout)}**\n\nQuelle boucle fait exécuter exactement les mêmes flèches ?`,
              bon: B(k, m),
              faux: melange([[B(N, m), 'Ce nombre est celui des flèches du programme. On compte combien de fois le **motif** est écrit.'], [B(k, court), 'La partie répétée ne contient pas toutes les flèches du motif. Écris les deux premiers passages, puis compare.'], [B(k, [...m.slice(1), m[0]]), 'Le motif ne commence pas par la bonne flèche. L\'ordre compte : regarde le début du programme.'], [B(autre, m), 'Le motif est bon. Vérifie le nombre de passages : combien de flèches cette boucle fait-elle exécuter en tout ?']]),
              hint1: 'Cherche la plus petite partie qui se répète depuis le début.', hint2: `Le motif contient $${m.length}$ flèches. Entoure-le chaque fois que tu le vois.`,
              solution: `Le motif qui se répète est ${fleches(m)}. Il est écrit $${k}$ fois, donc on écrit : **${B(k, m)}**.\n\nOn vérifie : $${k} \\times ${m.length} = ${N}$ flèches, comme dans le programme de départ.`
            });
          }
        ],
        2: [
          () => { // robot qui tourne
            const c = 7, l = 6, ok = dans(c, l), inv = (p) => p.map(([k, n]) => (k === 'a' ? [k, n] : [AUTRE[k]]));
            // les confusions gauche-droite, « tourner » pris pour un pas et robot qui ne tourne pas mènent toutes ailleurs
            const [P, s, prog] = cherche(() => [[rnd(1, c), rnd(1, l)], rnd(0, 3), [['a', rnd(1, 4)], [pick(['d', 'g'])], ['a', rnd(1, 4)], ...(rnd(0, 1) ? [[pick(['d', 'g'])], ['a', rnd(1, 3)]] : [])]], ([p, r, g]) => { const e = piloter(p, r, g); return e.t.every(ok) && new Set([e.P, piloter(p, r, inv(g)).P, piloter(p, r, g.filter((x) => x[0] === 'a')).P, p].map(String)).size === 4; });
            const e = piloter(P, s, prog), absolu = prog.reduce((a, [k, n]) => (k === 'a' ? { P: va(a.P, a.s, n), s: a.s } : { P: a.P, s: k === 'd' ? 1 : 3 }), { P, s }).P;
            const F = [[P, 'C\'est la case de départ. Exécute les instructions une par une.'], [piloter(P, s, inv(prog)).P, 'As-tu échangé la droite et la gauche ? Ce sont celles **du robot** : mets-toi à sa place, en regardant dans la même direction que lui.'], [piloter(P, s, prog.filter((x) => x[0] === 'a')).P, 'Ici, le robot est allé tout droit. « tourner » change sa direction : il ne regarde plus au même endroit.'], [absolu, 'As-tu pris la droite et la gauche de l\'écran ? Ce sont celles **du robot**, qui change de direction.'], ...(prog.length > 3 ? [[e.t[2], 'Le programme n\'est pas fini : il reste des instructions à exécuter.']] : [[e.t[1], 'Le programme n\'est pas fini : il reste des instructions à exécuter.']])].filter(([Q], i, L2) => ok(Q) && !egal(Q, e.P) && L2.findIndex((z) => egal(z[0], Q)) === i);
            const lignes = []; let x = { P, s }; for (const i of prog) { x = piloter(x.P, x.s, [i]); lignes.push(`| ${dire(i)} | ${nomC(x.P)} | vers ${SENS[x.s]} |`); }
            return exo({
              title: 'Suivre un robot qui tourne', skill: 'Exécuter une séquence avec des virages',
              statement: `Le robot est en **${nomC(P)}**. Sa pointe montre où il regarde.${quadrillage(c, l, 30, (M) => robot(M(P), s), `Le robot est en ${nomC(P)}, il regarde vers ${SENS[s]}.`)}Il exécute ce programme.${blocs(prog.map(dire))}Sur quelle case arrive-t-il ?${CASE}`, answer: nomC(e.P), acceptedAnswers: [nomC(e.P).toLowerCase()],
              hint1: 'Après chaque instruction, note deux choses : la case du robot, et la direction de son regard.', hint2: `Après la première instruction, il est en ${nomC(e.t[1])}. Puis il tourne **sans changer de case**.`,
              solution: `On note la case et le regard après chaque instruction.\n\n| Instruction | Case | Il regarde |\n|:---|:---:|:---|\n${lignes.join('\n')}\n\nIl arrive en **${nomC(e.P)}**.`,
              fautes: F.map(([Q, m]) => ({ a: nomC(Q), m }))
            });
          },
          () => { // collier : quatre images
            const [a, b, z] = melange(Object.keys(FORMES)), corps = pick([[a, b], [a, b, b], [a, a, b], [b, a, b]]), k = corps.length === 2 ? rnd(3, 4) : 3, fin = pick([[z], [z, z], [a], [z, a]]), debut = rnd(0, 2) ? [] : [z], f = (n, l) => Array(n).fill(l).flat();
            const A = (...l) => l.flat(), bon = A(debut, f(k, corps), fin), tri = corps.reduce((s, x, i) => (i && corps[i - 1] === x ? s : [...s, [...f(k, corps.filter((y, j) => y === x && (j === i || corps.slice(i, j + 1).every((w) => w === x))))]]), []).flat();
            const cand = melange([[A(debut, f(k, [...corps, ...fin])), 'Les dernières perles sont répétées à chaque passage. Regarde où la boucle s\'arrête.'], [A(debut, corps, fin), 'Ici, la boucle n\'a été exécutée qu\'une fois. Relis le nombre de passages.'], [A(debut, tri, fin), 'Chaque bloc a été répété tout seul. On exécute **toute** la boucle, puis on recommence.'], [A(debut, f(k, corps)), 'Le programme continue après la boucle. Relis les derniers blocs.'], [A(debut, f(k - 1, corps), fin), 'Compte les passages : combien de fois retrouves-tu le motif sur ce collier ?'], [A(debut, f(k + 1, corps), fin), 'Compte les passages : combien de fois retrouves-tu le motif sur ce collier ?']]).filter(([l]) => l.length < 14);
            const vus = [bon.join()], F = cand.filter(([l]) => !vus.includes(l.join()) && vus.push(l.join())).slice(0, 3), images = melange([bon, ...F.map((x) => x[0])]), num = (im) => `Collier ${images.indexOf(im) + 1}`;
            const dessin = images.map((im, i) => { const y = 34 * i; return T(0, y + 5, i + 1, { t: 15, g: 700 }) + L(14, y, 24 + 22 * im.length, y, { c: C.gris, w: 1.4 }) + im.map((x, j) => FORMES[x](30 + 22 * j, y)).join(''); }).join('');
            return qcm({
              title: 'Un collier programmé', skill: 'Prévoir l\'effet d\'une boucle',
              statement: `Une machine enfile des perles, de gauche à droite.${blocs(debut.map((x) => `enfiler un ${x}`), `répéter ${k} fois`, corps.map((x) => `    enfiler un ${x}`), fin.map((x) => `enfiler un ${x}`))}Quel collier obtient-on ?${fig(`Quatre colliers, perles de gauche à droite. ${images.map((im, i) => `Collier ${i + 1} : ${im.join(', ')}`).join('. ')}.`, dessin)}`,
              bon: num(bon), faux: F.map(([im, m]) => [num(im), m]),
              hint1: 'Quels blocs sont dans la boucle ? Dessine les perles d\'un seul passage.', hint2: `Un passage enfile $${corps.length}$ perles : ${corps.map((x) => `un ${x}`).join(', puis ')}. On recommence ensuite ce motif.`,
              solution: `${debut.length ? `Avant la boucle, la machine enfile un ${z}. ` : ''}À chaque passage, elle enfile ${corps.map((x) => `un ${x}`).join(', puis ')}. Elle fait $${k}$ passages.\n\nAprès la boucle, elle enfile encore ${fin.length > 1 && fin[0] === fin[1] ? `deux ${z}s` : `${fin.map((x) => `un ${x}`).join(', puis ')}, une seule fois`}.\n\nC'est le **collier ${images.indexOf(bon) + 1}**.`
            });
          },
          () => { // un passage dessiné, beaucoup de passages
            const d = rnd(0, 3), e = (d + pick([1, 3])) % 4, [a, b, r, v] = cherche(() => [rnd(2, 5), rnd(1, 4), rnd(1, 3), rnd(0, 2)], ([x, y, z, w]) => x > z && x - z !== y && x !== y && x + z !== y && (w === 1 ? x - z : w === 2 ? y : 2) > 1), k = rnd(4, 12); // écart d'au moins 2 : le nombre de passages n'est jamais la réponse
            const c = d % 2 ? 7 : 6, l = d % 2 ? 5 : 6, W = [d, e, (d + 2) % 4], n = [a, b, r];
            const P = cherche(() => [rnd(1, c), rnd(1, l)], (p) => { let Q = p; return W.every((w, i) => dans(c, l)(Q = va(Q, w, n[i]))); }), t = W.reduce((s, w, i) => [...s, va(s[s.length - 1], w, n[i])], [P]);
            const un = [a + b + r, a - r, b][v], rep = k * un, axe = (v === 1 ? d : e) % 2 ? 'colonne' : 'ligne';
            const question = v === 0 ? 'Combien de cases a-t-il **parcourues** en tout ?' : `À la fin, de combien de **${axe}s** s'est-il éloigné de sa case de départ ?`;
            return exo({
              title: 'Prévoir la fin après un seul passage', skill: 'Passer d\'un passage à toute la boucle',
              statement: `Un robot est posé sur un très grand quadrillage. Voici un morceau de ce quadrillage, avec son trajet pendant **un** passage. Il part du point rouge.${quadrillage(c, l, 30, (M) => route(t.map(M)) + rond(M(P)), `Le trajet part de ${nomC(P)}, passe par ${nomC(t[1])}, puis par ${nomC(t[2])}, et finit en ${nomC(t[3])}.`)}Il fait $${k}$ passages identiques, en repartant chaque fois de la case où il est arrivé. ${question}`, answer: String(rep),
              hint1: v === 0 ? 'Combien de cases parcourt-il pendant un passage ? Compte les déplacements, pas la case de départ.' : 'Compare la case de départ et la case d\'arrivée d\'un seul passage.', hint2: v === 0 ? `Pendant un passage, il parcourt $${a} + ${b} + ${r}$ cases.` : `Pendant un passage, il va de ${nomC(P)} à ${nomC(t[3])}.`,
              solution: v === 0 ? `Pendant un passage, le robot parcourt $${a} + ${b} + ${r} = ${un}$ cases.\n\nIl fait $${k}$ passages : $${k} \\times ${un} = ${rep}$.\n\nIl a parcouru **$${rep}$** cases.` : `Pendant un passage, le robot va de ${nomC(P)} à ${nomC(t[3])} : il s'éloigne de $${un}$ ${pl(un, axe)}${v === 1 ? `, car $${a} - ${r} = ${un}$` : ''}.\n\nIl fait $${k}$ passages : $${k} \\times ${un} = ${rep}$.\n\nIl s'est éloigné de **$${rep}$** ${pl(rep, axe)}.`,
              fautes: [{ a: String(k), m: 'C\'est le nombre de passages. Que fait le robot pendant un seul passage ?' }].concat(v === 0
                ? [{ a: String(un), m: 'C\'est la longueur d\'un seul passage. Le robot recommence plusieurs fois.' }, { a: String(k * (a - r + b)), m: 'As-tu suivi tout le trajet ? Le robot parcourt aussi les cases du retour.' }, { a: String(k * (un + 1)), m: 'As-tu compté la case du point rouge ? On compte les déplacements : le premier mène à la case suivante.' }, { a: String(k + un), m: 'Tu as additionné les passages et les cases. Le robot refait tout le trajet à chaque passage.' }]
                : [...(un > 1 ? [{ a: String(un), m: 'C\'est l\'écart après un seul passage. Le robot recommence plusieurs fois.' }] : []), { a: String(k * (a + b + r)), m: 'C\'est le nombre de cases parcourues. On demande de combien il s\'est éloigné du départ, dans une seule direction.' }, ...(v === 1 ? [{ a: String(k * a), m: 'Regarde la fin du trajet : une partie du chemin est faite en sens contraire.' }, { a: String(k * b), m: 'Ce n\'est pas la bonne direction. Relis la question : lignes ou colonnes ?' }, { a: String(k * (a + r)), m: 'Le robot fait une partie du chemin en sens contraire. Elle le rapproche du départ.' }] : [{ a: String(k * (a - r)), m: 'Ce n\'est pas la bonne direction. Relis la question : lignes ou colonnes ?' }]), { a: String(k + un), m: 'Tu as additionné les passages et l\'écart. Le robot s\'éloigne à chaque passage.' }])
            });
          }
        ],
        3: [
          () => { // programme qui évite les murs
            const c = 6, l = 5, ok = dans(c, l), u = 32;
            const essai = () => {
              const A = [rnd(1, c), rnd(1, l)], B = [rnd(1, c), rnd(1, l)], h = B[0] - A[0], v = B[1] - A[1];
              if (Math.abs(h) < 2 || Math.abs(v) < 2 || Math.abs(h) + Math.abs(v) < 5) return null;
              const base = [...Array(Math.abs(h)).fill(h > 0 ? 1 : 3), ...Array(Math.abs(v)).fill(v > 0 ? 0 : 2)], bon = melange(base), route1 = suivre(A, bon).map(nomC), murs = [];
              for (let i = 0; i < 40 && murs.length < 7; i++) { const m = [rnd(1, c), rnd(1, l)]; if (!route1.includes(nomC(m)) && !murs.some((x) => egal(x, m))) murs.push(m); }
              const M = murs.map(nomC), heurte = (p) => suivre(A, p).findIndex((Q) => M.includes(nomC(Q))), F = [];
              for (let i = 0; i < 30 && F.length < 2; i++) { const p = melange(base); if (heurte(p) > 0 && !F.some((x) => x.join() === p.join())) F.push(p); }
              const j = rnd(0, base.length - 1), rate = bon.map((d, i) => (i === j ? base.find((x) => x !== d) : d)), T2 = suivre(A, rate);
              if (F.length < 2 || !T2.every(ok) || heurte(rate) > 0) return null;
              return { A, B, bon, murs, F, rate, heurte };
            };
            const { A, B, bon, murs, F, rate } = cherche(essai, (x) => x);
            const MUR = 'Suis ce programme case par case, avec ton doigt : le robot entre dans une case marquée d\'une croix.';
            return qcm({
              title: 'Éviter les obstacles', skill: 'Programmer un chemin simple',
              statement: `Le robot est sur le point rouge. Il doit rejoindre la cible, sans jamais entrer dans une case marquée d'une croix.${quadrillage(c, l, u, (M) => murs.map((m) => croix(M(m), u)).join('') + rond(M(A)) + cible(M(B)), `Le robot part de ${nomC(A)}, la cible est en ${nomC(B)}. Cases marquées d'une croix : ${murs.map(nomC).join(', ')}.`)}Quel programme convient ?`,
              bon: fleches(bon), faux: [...F.map((p) => [fleches(p), MUR]), [fleches(rate), 'Ce programme évite les croix, mais le robot ne s\'arrête pas sur la cible. Compte les flèches de chaque sorte.']],
              hint1: 'Teste chaque programme en suivant les cases avec ton doigt.', hint2: `Pour aller de ${nomC(A)} à ${nomC(B)}, il faut changer de $${Math.abs(B[0] - A[0])}$ colonnes et de $${Math.abs(B[1] - A[1])}$ lignes. Compte les flèches, puis regarde les croix.`,
              solution: `On exécute le programme ${fleches(bon)} case par case : ${suivre(A, bon).map(nomC).join(', ')}.\n\nAucune de ces cases n'est marquée d'une croix, et le robot arrive sur la cible, en ${nomC(B)}.\n\nParmi les autres programmes, deux passent par une croix, et le troisième ne finit pas sur la cible.`
            });
          },
          () => { // une instruction fausse dans un programme avec virages
            const c = 7, l = 6, ok = dans(c, l);
            const tirage = () => {
              const P = [rnd(1, c), rnd(1, l)], s = rnd(0, 3), juste = [['a', rnd(1, 4)], [pick(['d', 'g'])], ['a', rnd(1, 4)], [pick(['d', 'g'])], ['a', rnd(1, 3)]], i = rnd(0, 4), [k, n] = juste[i];
              const faux = juste.map((x, j) => (j !== i ? x : k === 'a' ? ['a', cherche(() => rnd(1, 5), (y) => y !== n && Math.abs(y - n) < 3)] : [AUTRE[k]]));
              return { P, s, juste, faux, i };
            };
            const { P, s, juste, faux, i } = cherche(tirage, (x) => { const t = piloter(x.P, x.s, x.juste).t, f = piloter(x.P, x.s, x.faux).t, lu = []; for (let j = 1; j < t.length; j++) { let Q = t[j - 1]; while (!egal(Q, t[j])) { Q = [Q[0] + Math.sign(t[j][0] - Q[0]), Q[1] + Math.sign(t[j][1] - Q[1])]; lu.push(nomC(Q)); } } return t.every(ok) && f.every(ok) && new Set(lu).size === lu.length && !lu.includes(nomC(x.P)); });
            const t = piloter(P, s, juste).t, p = prenom(), avant = piloter(P, s, juste.slice(0, i));
            return exo({
              title: 'Trouver l\'instruction à corriger', skill: 'Déboguer un programme',
              statement: `${p.nom} veut que son robot suive ce trajet.${quadrillage(c, l, 30, (M) => route(t.map(M)) + robot(M(P), s), `Le robot est en ${nomC(P)}, il regarde vers ${SENS[s]}. Le trajet voulu passe par ${t.slice(1, -1).map(nomC).join(', puis ')}, et finit en ${nomC(t[3])}.`)}Voici son programme :\n\n${faux.map((x, j) => `${j + 1}. ${dire(x)}`).join('\n')}\n\nUne seule instruction est fausse. Quel est son **numéro** ?`, answer: String(i + 1),
              hint1: 'Exécute le programme en suivant le trajet avec ton doigt. Où le robot quitte-t-il ce trajet ?', hint2: 'Après « avancer », compare la case. Après « tourner », compare la direction : la droite et la gauche sont celles du robot.',
              solution: `On suit le programme et le dessin en même temps. ${i ? `Jusqu'à l'instruction $${i}$, tout est juste : le robot est en ${nomC(avant.P)} et regarde vers ${SENS[avant.s]}.` : `Au départ, le robot est en ${nomC(P)} et regarde vers ${SENS[s]}.`}\n\n${juste[i][0] === 'a' ? `Sur le dessin, il va jusqu'en ${nomC(piloter(avant.P, avant.s, [juste[i]]).P)}.` : `Sur le dessin, il part ensuite vers ${SENS[(avant.s + TOURNE[juste[i][0]]) % 4]}, c'est-à-dire vers **sa** ${COTE[juste[i][0]]}.`} L'instruction **$${i + 1}$** est fausse : il faut écrire « ${dire(juste[i])} ».`,
              fautes: [1, 2, 3, 4, 5].filter((x) => x !== i + 1).map((x) => ({ a: String(x), m: 'Cette instruction correspond au dessin. Suis le programme et le trajet en même temps, une instruction à la fois, à partir du départ.' }))
            });
          },
          () => { // durée d'une guirlande
            const [k, a, b, z] = cherche(() => [rnd(4, 12), rnd(2, 6), rnd(1, 5), rnd(5, 12)], ([, x, y, w]) => x !== y && w !== x && w !== y && w !== x + y), v = rnd(0, 2);
            // v : 0 durée totale, 1 temps allumée, 2 temps éteinte ; unP : ce que compte un passage
            const lampe = v === 1, unP = [a + b, a, b][v], vrai = k * unP + (v === 2 ? 0 : z), s = (n) => `attendre ${n} ${pl(n, 'seconde')}`;
            return exo({
              title: 'La durée d\'une guirlande', skill: 'Calculer une durée avec une boucle',
              statement: `Une guirlande exécute ce programme.${blocs(`répéter ${k} fois`, '    allumer', `    ${s(a)}`, '    éteindre', `    ${s(b)}`, 'allumer', s(z), 'éteindre')}${v === 0 ? 'Combien de secondes dure le programme **en tout** ?' : lampe ? 'Pendant combien de secondes la guirlande est-elle **allumée**, en tout ?' : 'Entre le début et la fin du programme, pendant combien de secondes la guirlande est-elle **éteinte** ?'}`, answer: String(vrai),
              hint1: 'Regarde d\'abord un seul passage dans la boucle. Quels blocs « attendre » comptent pour la question ?', hint2: `Un passage compte pour $${v === 0 ? `${a} + ${b} = ${unP}` : unP}$ ${pl(unP, 'seconde')}. Regarde ensuite ce qui est après la boucle.`,
              solution: `Un passage compte pour ${v === 0 ? `$${a} + ${b} = ${unP}$ secondes` : `$${unP}$ ${pl(unP, 'seconde')}`}. La boucle fait $${k}$ passages : $${k} \\times ${unP} = ${k * unP}$.\n\n${v === 2 ? 'Après la boucle, la guirlande reste allumée jusqu\'à la fin : rien à ajouter.' : `Après la boucle, on attend une seule fois $${z}$ secondes : $${k * unP} + ${z} = ${vrai}$.`}\n\nLa réponse est **$${vrai}$ secondes**.`,
              fautes: (v === 2
                ? [{ a: String(k * a), m: 'C\'est la durée où la guirlande est allumée dans la boucle. Relis la question.' }, { a: String(k * b + z), m: 'Pendant la dernière attente, la guirlande est-elle allumée ou éteinte ?' }, { a: String(k * (a + b)), m: 'C\'est la durée de toute la boucle. Une partie de ce temps, la guirlande est allumée.' }]
                : [{ a: String(k * unP), m: 'C\'est ce que donne la boucle. Le programme continue après elle.' }, { a: String(k * (unP + z)), m: 'Tu as répété la dernière attente. Elle est placée après la boucle : elle n\'est exécutée qu\'une fois.' }, ...(lampe ? [{ a: String(k * (a + b) + z), m: 'C\'est la durée de tout le programme. Pendant une partie de ce temps, la guirlande est éteinte.' }] : [{ a: String(k * a + z), m: 'C\'est la durée où la guirlande est allumée. On demande la durée de tout le programme.' }])])
                .concat([{ a: String(a + b + z), m: 'Tu as additionné les durées écrites. Celles qui sont dans la boucle comptent à chaque passage.' }])
            });
          }
        ],
        4: [
          () => { // boucle arrêtée en route
            const Q = pick([['Une machine pose des carreaux sur un mur, l\'un après l\'autre.', 'carreau', 'posé', 'carreaux'], ['Une machine imprime des jetons, l\'un après l\'autre.', 'jeton', 'imprimé', 'jetons'], ['Une machine fabrique des bonbons, l\'un après l\'autre.', 'bonbon', 'fabriqué', 'bonbons']]), VERBE = { posé: 'poser', imprimé: 'imprimer', fabriqué: 'fabriquer' }[Q[2]], [X, Y, Z] = melange(['rouge', 'bleu', 'jaune', 'vert']);
            const [m, k, r] = cherche(() => [melange(pick([[X, X, Y, Z], [X, X, Y, Y, Z], [X, X, X, Y, Z], [X, X, Y, Y, Y]])), rnd(5, 12), rnd(1, 4)], ([l, , j]) => l.slice(0, j).includes(X) && l.slice(j).includes(X));
            const g = m.length, N = k * g + r, nx = m.filter((x) => x === X).length, plus = m.slice(0, r).filter((x) => x === X).length, rep = k * nx + plus;
            return exo({
              title: 'Défi : s\'arrêter au milieu d\'une boucle', skill: 'Se repérer dans une longue boucle',
              statement: `${Q[0]}${blocs('répéter 100 fois', m.map((x) => `    ${VERBE} un ${Q[1]} ${x}`))}On l'arrête quand elle a ${Q[2]} $${N}$ ${Q[3]}. Combien de ${Q[3]} **${X}s** a-t-elle ${Q[2]}s ?`, answer: String(rep),
              hint1: `Combien de ${Q[3]} y a-t-il dans un passage ? Combien de passages complets a-t-elle faits ?`, hint2: `$${N} = ${g} \\times ${k} + ${r}$. Compte dans les passages complets, puis dans le passage commencé.`,
              solution: `Un passage donne $${g}$ ${Q[3]}, dont $${nx}$ ${X}${nx > 1 ? 's' : ''}. On divise : $${N} = ${g} \\times ${k} + ${r}$.\n\n- Les $${k}$ passages complets donnent $${k} \\times ${nx} = ${k * nx}$ ${Q[3]} ${X}s.\n- Dans le passage commencé, il y a ${r === 1 ? `un seul ${Q[1]} : ${m[0]}` : `$${r}$ ${Q[3]} : ${liste(m.slice(0, r))}`}. Cela fait $${plus}$ ${X}${plus > 1 ? 's' : ''} de plus.\n\nEn tout : $${k * nx} + ${plus} = ${rep}$ ${Q[3]} ${X}s.`,
              fautes: [{ a: String(k * nx), m: 'C\'est le nombre obtenu dans les passages complets. Que fait la machine avant qu\'on l\'arrête ?' }, { a: String((k + 1) * nx), m: 'Tu as compté le dernier passage en entier. La machine a été arrêtée avant la fin.' }, ...(plus === r || r === nx ? [] : [{ a: String(k * nx + r), m: `Tous les derniers ${Q[3]} ne sont pas de la même couleur. Regarde l'ordre des blocs.` }]), { a: String(k), m: 'C\'est le nombre de passages complets. Regarde combien de fois la couleur demandée apparaît pendant un passage.' }, { a: String(100 * nx), m: 'Tu as compté les $100$ passages. La machine a été arrêtée bien avant.' }]
            });
          },
          () => { // ronde : le carré se referme tous les quatre passages
            const c = 7, l = 7, k = pick(['d', 'g']), a = rnd(2, 5), s = rnd(0, 3), N = rnd(9, 47), tour = (n, w = k) => piloter(P, s, Array(n).fill([['a', a], [w]]).flat()).P;
            const P = cherche(() => [rnd(1, c), rnd(1, l)], (p) => [1, 2, 3].every((n) => dans(c, l)(piloter(p, s, Array(n).fill([['a', a], [k]]).flat()).P)));
            const q4 = Math.floor(N / 4), r = N % 4, rep = nomC(tour(r)), coins = [0, 1, 2, 3].map((n) => nomC(tour(n)));
            return exo({
              title: 'Défi : la ronde du robot', skill: 'Reconnaître un trajet qui se referme',
              statement: `Un robot surveille un musée. Il part de **${nomC(P)}**, et sa pointe montre où il regarde.${quadrillage(c, l, 27, (M) => robot(M(P), s, 9), `Le robot est en ${nomC(P)}, il regarde vers ${SENS[s]}.`)}Il exécute ce programme.${blocs(`répéter ${N} fois`, `    avancer de ${cases(a)}`, `    tourner à ${COTE[k]}`)}Sur quelle case se trouve-t-il à la fin ?${CASE}`, answer: rep, acceptedAnswers: [rep.toLowerCase()],
              hint1: 'Exécute les cinq ou six premiers passages, en notant la case atteinte à chaque fois. Que remarques-tu ?', hint2: `Après $4$ passages, le robot est revenu en ${nomC(P)} et regarde comme au départ. Combien de fois $4$ y a-t-il dans $${N}$ ?`,
              solution: `Après chaque passage, le robot est sur un coin d'un carré : ${coins.slice(1).join(', ')}, puis de nouveau ${nomC(P)}. Il regarde alors comme au départ.\n\nTous les $4$ passages, tout recommence. On divise : $${N} = 4 \\times ${q4}${r ? ` + ${r}` : ''}$.\n\n${r ? `Après $${4 * q4}$ passages, il est en ${nomC(P)}. Il lui reste $${r}$ ${pl(r, 'passage')} à faire : il finit en **${rep}**.` : `Il fait $${q4}$ tours complets : il finit en **${rep}**, sa case de départ.`}`,
              fautes: coins.filter((x) => x !== rep).map((x) => ({ a: x, m: 'Le robot passe bien par cette case, mais pas à la fin du programme. Tous les combien de passages revient-il à son départ ?' })).concat([1, 2, 3].map((n) => tour(n, AUTRE[k])).filter((Q) => dans(c, l)(Q) && !coins.includes(nomC(Q))).map((Q) => ({ a: nomC(Q), m: 'As-tu échangé la droite et la gauche ? Ce sont celles **du robot** : mets-toi à sa place, en regardant dans la même direction que lui.' })))
            });
          },
          () => { // plus court chemin par un point imposé
            const c = 7, l = 6, u = 30, ok = dans(c, l);
            const dist = (A, M) => { const D = { [nomC(A)]: 0 }, file = [A]; while (file.length) { const X = file.shift(); for (let d = 0; d < 4; d++) { const Y = va(X, d), n = nomC(Y); if (ok(Y) && !M.includes(n) && D[n] === undefined) { D[n] = D[nomC(X)] + 1; file.push(Y); } } } return D; };
            const vol = (A, B) => Math.abs(A[0] - B[0]) + Math.abs(A[1] - B[1]);
            const { A, K, S, murs, ak, ks, as } = cherche(() => {
              const toutes = melange(Array.from({ length: c * l }, (_, i) => [1 + i % c, 1 + Math.floor(i / c)])), [A1, K1, S1] = toutes, m = toutes.slice(3, 14), M = m.map(nomC), DA = dist(A1, M), DK = dist(K1, M);
              return { A: A1, K: K1, S: S1, murs: m, ak: DA[nomC(K1)], ks: DK[nomC(S1)], as: DA[nomC(S1)] };
            }, (x) => x.ak && x.ks && x.as && x.ak > 2 && x.ks > 2 && x.ak + x.ks > vol(x.A, x.K) + vol(x.K, x.S) && x.ak + x.ks > x.as + 1 && x.ak + x.ks < 21 && ((w) => w !== x.as && ![x.as, w].some((y) => y === x.ak || y === x.ks))(vol(x.A, x.K) + vol(x.K, x.S)));
            const chemin = (X, Y) => { const D = dist(Y, murs.map(nomC)), t = [X]; while (!egal(t[t.length - 1], Y)) { const Z = t[t.length - 1]; t.push([0, 1, 2, 3].map((d) => va(Z, d)).find((V) => D[nomC(V)] === D[nomC(Z)] - 1)); } return t; };
            const rep = ak + ks, c1 = chemin(A, K), c2 = chemin(K, S), cle = ([x, y]) => cercle(x - 5, y, 5, { c: C.orange, w: 2.6 }) + L(x, y, x + 11, y, { c: C.orange, w: 2.6 }) + L(x + 8, y, x + 8, y + 6, { c: C.orange, w: 2.6 }) + L(x + 11, y, x + 11, y + 6, { c: C.orange, w: 2.6 });
            const plan = (dessin, dit) => quadrillage(c, l, u, (M) => murs.map((m) => croix(M(m), u)).join('') + dessin(M) + rond(M(A)) + cle(M(K)) + cible(M(S)), `Le robot est en ${nomC(A)}, la clé en ${nomC(K)}, la cible en ${nomC(S)}. Cases marquées d'une croix : ${murs.map(nomC).join(', ')}.${dit}`);
            return exo({
              title: 'Défi : la clé, puis la sortie', skill: 'Chercher le programme le plus court',
              statement: `Le robot est sur le point rouge. Il doit d'abord passer sur la **clé**, puis rejoindre la **sortie** (la cible). Il ne peut pas entrer dans une case marquée d'une croix.${plan(() => '', '')}On le programme avec des flèches ↑ → ↓ ←, d'une case chacune. Combien de flèches contient le programme **le plus court** ?`, answer: String(rep),
              hint1: 'Fais-le en deux parties : du point rouge à la clé, puis de la clé à la sortie.', hint2: `Pour la première partie, le chemin le plus court a $${ak}$ flèches.`,
              solution: `Voici un chemin le plus court.${plan((M) => ligne(c1.map(M).map(([x, y]) => [x - 3, y - 3]), { c: C.bleu, w: 3 }) + ligne(c2.map(M).map(([x, y]) => [x + 3, y + 3]), { c: C.vert, w: 3, d: '6 4' }), ` Chemin : ${c1.concat(c2.slice(1)).map(nomC).join(', ')}.`)}- Du point rouge à la clé, en trait plein : $${ak}$ flèches.\n- De la clé à la sortie, en pointillés : $${ks}$ flèches.\n\nLes croix empêchent de faire plus court. En tout : $${ak} + ${ks} = ${rep}$ flèches.`,
              fautes: [{ a: String(as), m: 'Avec ce nombre de flèches, on peut rejoindre la sortie, mais sans passer par la clé.' }, { a: String(vol(A, K) + vol(K, S)), m: 'C\'est ce qu\'on trouve sans tenir compte des croix. Vérifie que ton chemin n\'en traverse aucune.' }, { a: [String(ak), String(ks)], m: 'As-tu compté les deux parties : jusqu\'à la clé, puis de la clé à la sortie ?' }]
                .concat([2, 4, 6].map((x) => ({ a: String(rep + x), m: 'Ce programme existe, mais il fait un détour. Cherche un autre passage entre les croix.' })))
            });
          },
          () => { // monter de a, descendre de b
            const [a, b, h] = cherche(() => [rnd(3, 8), rnd(1, 5), rnd(12, 45)], ([x, y, z]) => { const g = x - y, p = Math.ceil((z - x) / g) + 1; return g > 1 && p > 4 && p < 16 && Math.ceil(z / g) !== p && Math.ceil(z / x) !== p && Math.floor(z / g) !== p; }), g = a - b, p = Math.ceil((h - a) / g) + 1;
            const Q = pick([['Un robot grimpe à une grande échelle. Il part du sol.', 'barreau', 'barreaux'], ['Un robot monte un très grand escalier. Il part du bas.', 'marche', 'marches']]), n = (x) => `${x} ${x > 1 ? Q[2] : Q[1]}`, haut = (i) => (i - 1) * g + a;
            return exo({
              title: 'Défi : le robot grimpeur', skill: 'Suivre une boucle passage par passage',
              statement: `${Q[0]}${blocs('répéter 50 fois', `    monter de ${n(a)}`, `    descendre de ${n(b)}`)}Au cours de quel passage atteint-il pour la première fois ${Q[1] === 'marche' ? 'la marche' : 'le barreau'} **$${h}$** ?\n\n*Écrire le numéro du passage.*`, answer: String(p),
              hint1: 'Pour chaque passage, note le point le plus haut, puis l\'endroit où le robot redescend.', hint2: `À la fin d'un passage, il a gagné $${a} - ${b} = ${g}$ ${g > 1 ? Q[2] : Q[1]}. Mais pendant le passage, il est monté plus haut.`,
              solution: `À chaque passage, le robot monte de $${a}$, puis redescend de $${b}$ : il gagne $${g}$.\n\n| Passage | Il monte jusqu'à | Il redescend à |\n|---|---|---|\n| $1$ | $${a}$ | $${g}$ |\n| $2$ | $${haut(2)}$ | $${2 * g}$ |\n| … | … | … |\n| $${p - 1}$ | $${haut(p - 1)}$ | $${(p - 1) * g}$ |\n| $${p}$ | $${haut(p)}$ | |\n\nAu passage $${p - 1}$, il ne monte que jusqu'à $${haut(p - 1)}$. Au passage $${p}$, il part de $${(p - 1) * g}$ et monte jusqu'à $${haut(p)}$ : il atteint $${h}$ pendant le **passage $${p}$**.`,
              fautes: [{ a: [...new Set([Math.ceil(h / g), Math.floor(h / g)])].map(String), m: `As-tu divisé par $${g}$ ? Ce calcul suppose que le robot redescend toujours avant de toucher le but. Regarde le point le plus haut de chaque passage.` }, { a: [...new Set([Math.ceil(h / a), Math.floor(h / a)])].map(String), m: 'As-tu oublié la descente ? À la fin de chaque passage, le robot perd une partie de ce qu\'il a gagné.' }]
            });
          }
        ]
      };
    }
  });
})();

/**
 * Points du programme de collège qui manquaient dans les exercices générés : multiples, diviseurs et division euclidienne (5N1),
 * fréquences d'une expérience répétée (5D2), entrées, sorties et paramètres d'un programme (5A1), droites remarquables des triangles
 * particuliers (5G4), motifs et formules (5N5), relevés environnementaux (6D1), suite de nombres au tableur (6N8),
 * grandeurs composées (Org3, G4).
 *
 * Chaque méthode ['complement_' + id](palier) renvoie un exercice, ou null si le palier n'est pas prévu ; generateForChapter
 * (js/generatorsCore.js, COMPLEMENT_RATE) en tire une partie des questions. Contrôle : scripts/tests/test_complements_college.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const rnd = (a, b, not = []) => G.randInt(a, b, not);
  const pick = (list) => G.randChoice(list);
  const dec = (x) => G.formatDecimal(x);
  const txt = (x) => G.formatDecimal(x, { text: true });
  const R = (v) => Math.round(v * 100) / 100;
  const INK = 'var(--text-main, #0f172a)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
  const exo = (o) => Object.assign({ type: 'exact' }, o);
  const code = (lignes) => `\n\n\`\`\`text\n${lignes.join('\n')}\n\`\`\`\n\n`;
  const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
  const T = (x, y, s, c = INK, size = 14) => `<text x="${R(x)}" y="${R(y)}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="${size}" font-weight="700" fill="${c}">${s}</text>`;
  const L = (x1, y1, x2, y2, c = INK, w = 2) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${c}" stroke-width="${w}"/>`;
  const somme = (n) => String(n).split('').reduce((s, c) => s + +c, 0);
  const FRAC = '\n\n*Écrire une fraction irréductible, par exemple 3/4.*';

  Object.assign(G, {
    // ------------------------------------------------------------------ 5e
    complement_5N1(tier) {
      const b = rnd(tier === 1 ? 3 : 6, tier === 1 ? 9 : 15, [10]), q = rnd(6, tier === 1 ? 15 : 40), r = rnd(1, b - 1), a = b * q + r;
      if (tier === 1) {
        return pick([() => exo({
          title: 'Reste d\'une division euclidienne', skill: 'Effectuer une division euclidienne',
          statement: `On effectue la division euclidienne de $${a}$ par $${b}$. Quel est le **reste** ?`, answer: String(r),
          hint1: `Cherche le plus grand multiple de $${b}$ qui ne dépasse pas $${a}$.`, hint2: `Le reste est toujours plus petit que $${b}$.`,
          solution: `$${b} \\times ${q} = ${b * q}$ et $${b} \\times ${q + 1} = ${b * (q + 1)}$, qui dépasse $${a}$.\n\n$${a} = ${b} \\times ${q} + ${r}$ avec $${r} < ${b}$ : le reste est $${r}$.`
        }), () => {
          const d = pick([3, 9]), l = [];
          while (l.length < 4) { const n = rnd(101, 999), ok = n % d === 0; if (!l.includes(n) && ok === (l.length === 0)) l.push(n); }
          const list = G.shuffle ? G.shuffle(l.slice()) : l.slice().sort(() => Math.random() - 0.5);
          return exo({
            title: 'Critère de divisibilité par 3 ou par 9', skill: 'Utiliser un critère de divisibilité',
            statement: `Parmi les nombres suivants, un seul est divisible par $${d}$. Lequel ?\n\n$$${list.join(' \\qquad ')}$$`, answer: String(l[0]),
            hint1: 'Regarde la somme des chiffres de chaque nombre.', hint2: `Un nombre est divisible par $${d}$ si la somme de ses chiffres est divisible par $${d}$.`,
            solution: `On calcule la somme des chiffres de chaque nombre : ${list.map((n) => `$${n}$ donne $${somme(n)}$`).join(' ; ')}.\n\nSeule la somme $${somme(l[0])}$ est divisible par $${d}$ : c'est donc $${l[0]}$.`
          });
        }])();
      }
      if (tier === 2) {
        return pick([() => {
          const c = pick(['élèves|minibus|places|minibus', 'œufs|boîtes|œufs|boîte', 'photos|pages|photos|page', 'livres|cartons|livres|carton']).split('|');
          return exo({
            title: 'Division euclidienne en situation', skill: 'Résoudre un problème avec une division euclidienne',
            statement: `On veut répartir $${a}$ ${c[0]} dans des ${c[1]} de $${b}$ ${c[2]}. Combien faut-il de ${c[1]} pour tout répartir ?`, answer: String(q + 1),
            hint1: `Effectue la division euclidienne de $${a}$ par $${b}$.`, hint2: 'Que faire du reste ?',
            solution: `$${a} = ${b} \\times ${q} + ${r}$ : on remplit $${q}$ ${c[1]}, et il reste $${r}$ ${c[0]}.\n\nIl faut ${/boîte|page/.test(c[3]) ? 'une' : 'un'} ${c[3]} de plus pour le reste, donc $${q} + 1 = ${q + 1}$ ${c[1]}.`
          });
        }, () => {
          const d = pick([3, 9]), x = rnd(1, 9), z = rnd(0, 9), s = x + z, m = (d - (s % d)) % d;
          return exo({
            title: 'Chiffre manquant et divisibilité', skill: 'Utiliser un critère de divisibilité',
            statement: `Le chiffre des dizaines d'un nombre de trois chiffres est effacé : $${x}\\,\\square\\,${z}$. Quel est le **plus petit** chiffre possible pour que ce nombre soit divisible par $${d}$ ?`, answer: String(m),
            hint1: `Quelle doit être la somme des chiffres d'un nombre divisible par $${d}$ ?`, hint2: `Les deux chiffres connus ont pour somme $${s}$.`,
            solution: `La somme des chiffres connus est $${x} + ${z} = ${s}$. Il faut obtenir un multiple de $${d}$ : le plus petit possible est $${s + m}$, avec le chiffre $${m}$.\n\nLe nombre est $${x}${m}${z}$, et $${x}${m}${z} = ${d} \\times ${(100 * x + 10 * m + z) / d}$.`
          });
        }])();
      }
      if (tier === 3) {
        return pick([() => exo({
          title: 'Retrouver le dividende', skill: 'Utiliser l\'égalité de la division euclidienne',
          statement: `Dans la division euclidienne d'un nombre par $${b}$, le quotient est $${q}$ et le reste est $${r}$. Quel est ce nombre ?`, answer: String(a),
          hint1: 'Écris l\'égalité $a = b \\times q + r$ de la division euclidienne.', hint2: `Calcule d'abord $${b} \\times ${q}$.`,
          solution: `$a = b \\times q + r = ${b} \\times ${q} + ${r} = ${b * q} + ${r} = ${a}$. On vérifie que $${r} < ${b}$.`
        }), () => {
          const n = pick([16, 18, 24, 27, 28, 30, 35, 36, 40, 48, 50, 60, 64, 80, 100]), D = [];
          for (let i = 1; i <= n; i++) if (n % i === 0) D.push(i);
          const paires = D.filter((i) => i * i <= n).map((i) => `$${i} \\times ${n / i}$`);
          return exo({
            title: 'Compter les diviseurs', skill: 'Trouver tous les diviseurs d\'un nombre',
            statement: `Combien le nombre $${n}$ a-t-il de diviseurs, en comptant $1$ et lui-même ?`, answer: String(D.length),
            hint1: `Écris $${n}$ comme un produit de deux entiers, de toutes les façons possibles.`, hint2: 'Commence par $1$, puis $2$, puis $3$… et arrête-toi quand les facteurs se croisent.',
            solution: `$${n}$ s'écrit : ${paires.join(' ; ')}.\n\nSes diviseurs sont : $${D.join('$ ; $')}$. Il y en a $${D.length}$.`
          });
        }])();
      }
      const u = pick([[4, 6, 12], [6, 8, 24], [6, 9, 18], [8, 12, 24], [10, 15, 30], [9, 12, 36], [4, 10, 20]]), k = rnd(2, 5), p = rnd(1, Math.min(u[0], u[1]) - 1), N = u[2] * k + p;
      return pick([() => exo({
        title: 'Défi : même reste dans deux divisions', skill: 'Raisonner sur les multiples',
        statement: `Un nombre compris entre $${u[2] * k}$ et $${u[2] * (k + 1)}$ a pour reste $${p}$ quand on le divise par $${u[0]}$, et aussi quand on le divise par $${u[1]}$. Quel est ce nombre ?`, answer: String(N),
        hint1: `Si on enlève $${p}$ à ce nombre, que devient-il par rapport à $${u[0]}$ et à $${u[1]}$ ?`, hint2: `Cherche les multiples communs à $${u[0]}$ et $${u[1]}$.`,
        solution: `En enlevant $${p}$, on obtient un multiple commun de $${u[0]}$ et de $${u[1]}$. Le plus petit multiple commun non nul est $${u[2]}$, et les autres sont ses multiples.\n\nLe seul qui convient est $${u[2]} \\times ${k} = ${u[2] * k}$, donc le nombre est $${u[2] * k} + ${p} = ${N}$.`
      }), () => {
        const lo = rnd(20, 60), hi = lo + rnd(40, 90), first = Math.ceil(lo / b), last = Math.floor(hi / b);
        return exo({
          title: 'Défi : compter des multiples', skill: 'Raisonner sur les multiples',
          statement: `Combien y a-t-il de multiples de $${b}$ entre $${lo}$ et $${hi}$ (bornes comprises) ?`, answer: String(last - first + 1),
          hint1: `Cherche le premier et le dernier multiple de $${b}$ dans cet intervalle.`, hint2: `Écris-les sous la forme $${b} \\times \\dots$`,
          solution: `Le premier est $${b} \\times ${first} = ${b * first}$ et le dernier est $${b} \\times ${last} = ${b * last}$.\n\nLe second facteur prend toutes les valeurs de $${first}$ à $${last}$ : $${last} - ${first} + 1 = ${last - first + 1}$ multiples.`
        });
      }])();
    },

    complement_5D2(tier) {
      const N = pick([20, 25, 40, 50, 100, 200]), gros = tier > 1 ? pick([200, 400, 500, 1000]) : N;
      if (tier === 1) {
        const n = rnd(Math.round(N * 0.2), Math.round(N * 0.7)), o = pick([['une punaise', 'elle est tombée'], ['un bouchon', 'il est tombé'], ['un gobelet en carton', 'il est tombé']]);
        return exo({
          title: 'Fréquence dans une expérience répétée', skill: 'Calculer une fréquence observée',
          statement: `On lance $${N}$ fois ${o[0]}. Sur ces lancers, ${o[1]} $${n}$ fois sur le côté. Quelle est la **fréquence** de cette issue ?\n\n*Écrire un nombre décimal.*`,
          answer: txt(n / N), hint1: 'La fréquence compare l\'effectif d\'une issue au nombre total de lancers.', hint2: `Calcule $${n} \\div ${N}$.`,
          solution: `Fréquence $= \\dfrac{\\text{effectif}}{\\text{effectif total}} = \\dfrac{${n}}{${N}} = ${dec(n / N)}$.\n\nCette fréquence peut changer si l'on recommence $${N}$ lancers : le hasard n'est pas prévisible.`
        });
      }
      if (tier === 2) {
        const c = [['rouge', rnd(5, 12)], ['bleu', rnd(5, 12)], ['vert', 0]], t = pick([40, 50]); c[2][1] = t - c[0][1] - c[1][1];
        const i = rnd(0, 2);
        return exo({
          title: 'Compléter un tableau d\'effectifs', skill: 'Organiser les résultats d\'une expérience',
          statement: `On fait tourner une roue $${t}$ fois et on note la couleur obtenue. Un effectif a été effacé.\n\n| Couleur | ${c.map((x) => x[0]).join(' | ')} |\n|---|---|---|---|\n| Effectif | ${c.map((x, j) => (j === i ? '?' : `$${x[1]}$`)).join(' | ')} |\n\nQuelle est la fréquence de la couleur « ${c[i][0]} » ?\n\n*Écrire un nombre décimal.*`, answer: txt(c[i][1] / t),
          hint1: 'Retrouve d\'abord l\'effectif effacé.', hint2: `La somme des trois effectifs est $${t}$.`,
          solution: `Effectif effacé : $${t} - ${c.filter((x, j) => j !== i).map((x) => x[1]).join(' - ')} = ${c[i][1]}$.\n\nFréquence : $\\dfrac{${c[i][1]}}{${t}} = ${dec(c[i][1] / t)}$.`
        });
      }
      if (tier === 3) {
        const de = [4, 6, 8, 10, 12, 20], [s, n] = pick([[4, 1], [5, 1], [5, 2], [10, 3], [8, 3], [4, 3], [10, 1], [5, 3], [8, 5], [10, 7], [20, 3], [6, 1], [12, 5], [12, 7], [6, 5], [20, 7]].flatMap((x) => [200, 240, 300, 400, 480, 500, 600, 1000].filter((y) => (y * x[1]) % x[0] === 0).map((y) => [x, y]))), prevu = n * s[1] / s[0], x = s[1] > 1, mil = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, '\\,');
        const [texte, quoi, gain] = pick([
          [`Une roue équilibrée a $${s[0]}$ secteurs identiques, dont $${s[1]}$ ${x ? 'gagnants' : 'gagnant'}. On la fait tourner $${mil(n)}$ fois.`, 'gagner', 'gains'],
          [`Un sac contient $${s[0]}$ billes de même taille, dont $${s[1]}$ ${x ? 'rouges' : 'rouge'}. On tire une bille au hasard, on note sa couleur et on la remet dans le sac. On fait ainsi $${mil(n)}$ tirages.`, 'tirer une bille rouge', 'tirages d\'une bille rouge'],
          ...(de.includes(s[0]) ? [[`Un dé équilibré a $${s[0]}$ faces, dont $${s[1]}$ ${x ? 'peintes' : 'peinte'} en vert. On le lance $${mil(n)}$ fois.`, 'obtenir une face verte', 'faces vertes']] : [])
        ]);
        return exo({
          title: 'Prévoir un effectif à partir d\'une probabilité', skill: 'Relier fréquence et probabilité',
          statement: `${texte} Environ combien de fois peut-on s'attendre à ${quoi} ?`, answer: String(prevu),
          hint1: 'Sur un grand nombre d\'essais, la fréquence est proche de la probabilité.', hint2: `La probabilité ${/^o/.test(quoi) ? 'd\'' : 'de '}${quoi} est $\\dfrac{${s[1]}}{${s[0]}}$.`,
          solution: `La probabilité ${/^o/.test(quoi) ? 'd\'' : 'de '}${quoi} est $\\dfrac{${s[1]}}{${s[0]}}$. Sur $${mil(n)}$ essais, on s'attend à environ $\\dfrac{${s[1]}}{${s[0]}} \\times ${mil(n)} = ${prevu}$ ${gain}.\n\nLe nombre réel sera proche de $${prevu}$, rarement égal.`
        });
      }
      const n = gros;
      const total = pick([10, 12, 20]), g = rnd(2, total - 3), freq = (n / total) * g, ecart = pick([-2, -1, 1, 2]) * (n / 100);
      const obs = Math.round(freq + ecart);
      return exo({
        title: 'Défi : estimer le contenu d\'une urne', skill: 'Relier fréquence et probabilité',
        statement: `Une urne contient $${total}$ boules, rouges ou noires. On tire une boule au hasard, on note sa couleur et on la remet. Après $${n}$ tirages, on a obtenu $${obs}$ fois une rouge. Quel est le nombre de boules rouges le plus vraisemblable ?`, answer: String(Math.round(obs * total / n)),
        hint1: 'Compare la fréquence observée à la proportion de boules rouges.', hint2: `Calcule $\\dfrac{${obs}}{${n}} \\times ${total}$, puis prends l'entier le plus proche.`,
        solution: `La fréquence observée est $\\dfrac{${obs}}{${n}}$. Sur un grand nombre de tirages, elle est proche de la proportion de rouges dans l'urne.\n\n$${obs} \\times ${total} \\div ${n} \\approx ${dec(Math.round(obs * total / n * 100) / 100)}$ : l'entier le plus proche est $${Math.round(obs * total / n)}$.\n\nC'est une estimation, pas une certitude.`
      });
    },

    complement_5A1(tier) {
      const m = rnd(2, 9), a = rnd(1, 15), x = rnd(2, 12);
      if (tier === 1) {
        return exo({
          title: 'Sortie d\'un programme', skill: 'Distinguer l\'entrée et la sortie d\'un programme',
          statement: `Voici un programme Scratch. Son **entrée** est le nombre saisi ; sa **sortie** est ce que dit le lutin.${code(['quand le drapeau vert est cliqué', 'demander [Choisis un nombre] et attendre', `dire (((réponse) * ${m}) + ${a})`])}Quelle est la sortie si l'entrée est $${x}$ ?`, answer: String(m * x + a),
          hint1: 'Remplace le bloc « réponse » par le nombre saisi.', hint2: 'Le bloc le plus à l\'intérieur est calculé en premier.',
          solution: `L'entrée est $${x}$ : le programme calcule $${x} \\times ${m} + ${a} = ${m * x} + ${a} = ${m * x + a}$. La sortie est $${m * x + a}$.`
        });
      }
      if (tier === 2) {
        return exo({
          title: 'Retrouver l\'entrée d\'un programme', skill: 'Distinguer l\'entrée et la sortie d\'un programme',
          statement: `Voici un programme Scratch.${code(['quand le drapeau vert est cliqué', 'demander [Choisis un nombre] et attendre', `dire (((réponse) + ${a}) * ${m})`])}La **sortie** est $${(x + a) * m}$. Quelle était l'**entrée** ?`, answer: String(x),
          hint1: 'Remonte le programme : pars du résultat et fais les opérations inverses.', hint2: `La dernière opération est une multiplication par $${m}$ : commence par diviser.`,
          solution: `On remonte : $${(x + a) * m} \\div ${m} = ${x + a}$, puis $${x + a} - ${a} = ${x}$. L'entrée était $${x}$.\n\nVérification : $(${x} + ${a}) \\times ${m} = ${(x + a) * m}$.`
        });
      }
      const n = pick([3, 4, 5, 6, 8, 9, 10, 12]), c = pick([20, 30, 40, 50]), n2 = pick([3, 4, 5, 6, 8, 9, 10, 12].filter((k) => k !== n));
      if (tier === 3) {
        return pick([() => exo({
          title: 'Modifier un paramètre : l\'angle', skill: 'Modifier les paramètres d\'un programme',
          statement: `Ce script trace un polygone régulier à $${n}$ côtés.${code([`répéter (${n}) fois`, `    avancer de (${c}) pas`, `    tourner à droite de (${360 / n}) degrés`])}On remplace le nombre de répétitions par $${n2}$. Par quel nombre faut-il remplacer $${360 / n}$ pour tracer un polygone régulier à $${n2}$ côtés ?`, answer: String(360 / n2),
          hint1: 'Au total, le lutin fait un tour complet.', hint2: 'Un tour complet mesure $360^\\circ$, partagé en rotations égales.',
          solution: `Le lutin tourne $${n2}$ fois du même angle et fait un tour complet : $360 \\div ${n2} = ${360 / n2}$. Il faut écrire $${360 / n2}$ degrés.`
        }), () => exo({
          title: 'Modifier un paramètre : la longueur', skill: 'Modifier les paramètres d\'un programme',
          statement: `Ce script trace un polygone régulier à $${n}$ côtés.${code([`répéter (${n}) fois`, `    avancer de (${c}) pas`, `    tourner à droite de (${360 / n}) degrés`])}On veut que son périmètre soit de $${n * (c + 10)}$ pas. Par quel nombre faut-il remplacer $${c}$ ?`, answer: String(c + 10),
          hint1: 'Le périmètre est la longueur totale parcourue par le lutin.', hint2: `Le lutin avance $${n}$ fois de la même longueur.`,
          solution: `Le lutin avance $${n}$ fois : $${n * (c + 10)} \\div ${n} = ${c + 10}$. Il faut écrire $${c + 10}$ pas.`
        })])();
      }
      const m2 = rnd(2, 9, [m]), e = rnd(2, 9);
      return exo({
        title: 'Défi : régler un programme', skill: 'Modifier les paramètres d\'un programme',
        statement: `Voici un programme Scratch.${code(['quand le drapeau vert est cliqué', 'demander [Choisis un nombre] et attendre', `dire (((réponse) * ${m}) + ${a})`])}On veut que l'entrée $${e}$ donne la sortie $${m2 * e + a}$, en changeant **seulement** le nombre $${m}$. Par quel nombre faut-il le remplacer ?`, answer: String(m2),
        hint1: 'Appelle « $?$ » le nombre à trouver et écris le calcul fait par le programme.', hint2: `Commence par retirer $${a}$ à la sortie voulue.`,
        solution: `Le programme doit calculer $${e} \\times ? + ${a} = ${m2 * e + a}$. Donc $${e} \\times ? = ${m2 * e + a} - ${a} = ${m2 * e}$, et le nombre cherché est $${m2 * e} \\div ${e} = ${m2}$.`
      });
    },

    complement_5G4(tier) {
      if (tier > 3) return null;
      const h = 110, d = 60, fig = (label, plus) => svg(240, 165, label, `<polygon points="120,25 ${120 - d},${25 + h} ${120 + d},${25 + h}" fill="${BLUE}" fill-opacity="0.08" stroke="${INK}" stroke-width="2"/>` + L(120, 25, 120, 25 + h, RED) + `<path d="M 120 ${25 + h - 10} h 10 v 10" fill="none" stroke="${INK}" stroke-width="1.6"/>` + L(84, 78, 96, 84, RED) + L(144, 84, 156, 78, RED) + T(120, 18, 'A') + T(120 - d - 11, 25 + h + 6, 'B') + T(120 + d + 11, 25 + h + 6, 'C') + T(120, 25 + h + 20, 'H') + (plus || ''));
      if (tier === 1) {
        const b = 2 * rnd(2, 12) + (Math.random() < 0.3 ? 1 : 0);
        return exo({
          title: 'Hauteur d\'un triangle isocèle', skill: 'Utiliser les droites remarquables d\'un triangle particulier',
          statement: `${fig(`Triangle ABC isocèle en A. La hauteur issue de A coupe le côté BC en H. BC = ${b} cm.`)}$ABC$ est isocèle en $A$ et $BC = ${b}$ cm. La hauteur issue de $A$ coupe $[BC]$ en $H$. Quelle est la longueur $BH$, en cm ?`, answer: txt(b / 2),
          hint1: 'Dans un triangle isocèle, l\'axe de symétrie passe par le sommet principal.', hint2: 'La hauteur issue de $A$ est aussi la médiatrice de $[BC]$.',
          solution: `Dans un triangle isocèle en $A$, la hauteur issue de $A$ est aussi la médiane et la médiatrice de $[BC]$ : $H$ est le milieu de $[BC]$.\n\n$BH = ${b} \\div 2 = ${dec(b / 2)}$ cm.`
        });
      }
      if (tier === 2) {
        const A = 2 * rnd(12, 55);
        return exo({
          title: 'Bissectrice d\'un triangle isocèle', skill: 'Utiliser les droites remarquables d\'un triangle particulier',
          statement: `${fig(`Triangle ABC isocèle en A. La médiane issue de A coupe le côté BC en H. Angle BAC : ${A} degrés.`)}$ABC$ est isocèle en $A$ et $\\widehat{BAC} = ${A}^\\circ$. La médiane issue de $A$ coupe $[BC]$ en $H$. Combien mesure l'angle $\\widehat{ABH}$, en degrés ?`, answer: String(90 - A / 2),
          hint1: 'La médiane issue de $A$ est portée par l\'axe de symétrie du triangle.', hint2: 'Le triangle $ABH$ est rectangle en $H$ ; que vaut l\'angle $\\widehat{BAH}$ ?',
          solution: `La médiane issue de $A$ est l'axe de symétrie du triangle isocèle : elle est aussi la hauteur et la bissectrice issues de $A$.\n\nDonc $\\widehat{BAH} = ${A} \\div 2 = ${A / 2}^\\circ$ et $\\widehat{AHB} = 90^\\circ$. Ainsi $\\widehat{ABH} = 180 - 90 - ${A / 2} = ${90 - A / 2}^\\circ$.`
        });
      }
      const c = 2 * rnd(2, 30);
      return pick([() => exo({
        title: 'Droites remarquables d\'un triangle équilatéral', skill: 'Utiliser les droites remarquables d\'un triangle particulier',
        statement: `$ABC$ est un triangle équilatéral de côté $${c}$ cm. La hauteur issue de $A$ coupe $[BC]$ en $H$. Une fourmi part de $B$, suit $[BA]$, puis $[AC]$, puis $[CB]$, et s'arrête en $H$. Quelle distance parcourt-elle, en cm ?`, answer: String(3 * c - c / 2),
        hint1: 'Un triangle équilatéral est isocèle en chacun de ses sommets.', hint2: '$H$ est le milieu de $[BC]$.',
        solution: `Dans un triangle équilatéral, chaque hauteur est aussi une médiane, une médiatrice et une bissectrice : $CH = ${c} \\div 2 = ${c / 2}$ cm.\n\nLa fourmi parcourt $BA + AC + CH = ${c} + ${c} + ${c / 2} = ${2 * c + c / 2}$ cm.`
      }), () => {
        const a = rnd(20, 70, [45]);
        return exo({
          title: 'Médiane ou hauteur : reconnaître un triangle isocèle', skill: 'Utiliser les droites remarquables d\'un triangle particulier',
          statement: `Dans le triangle $ABC$, la hauteur issue de $A$ passe par le milieu de $[BC]$. On sait que $\\widehat{ABC} = ${a}^\\circ$. Combien mesure l'angle $\\widehat{BAC}$, en degrés ?`, answer: String(180 - 2 * a),
          hint1: 'Cette hauteur est perpendiculaire à $[BC]$ en son milieu : quelle droite remarquable est-ce aussi ?', hint2: '$A$ est sur la médiatrice de $[BC]$ : compare $AB$ et $AC$.',
          solution: `La hauteur issue de $A$ est perpendiculaire à $[BC]$ et passe par son milieu : c'est la médiatrice de $[BC]$. Le point $A$ est donc à égale distance de $B$ et de $C$ : $ABC$ est isocèle en $A$.\n\nSes angles à la base sont égaux : $\\widehat{BAC} = 180 - 2 \\times ${a} = ${180 - 2 * a}^\\circ$.`
        });
      }])();
    },

    complement_5N5(tier) {
      const a = rnd(2, 6), b = rnd(1, 7), n = rnd(8, 30);
      const motif = (k) => { const cells = []; for (let i = 0; i < k; i++) for (let j = 0; j < a; j++) cells.push([b + i, j]); return cells; };
      const dessin = (() => {
        let body = '', x0 = 10; const s = 13;
        for (let k = 1; k <= 3; k++) {
          for (let i = 0; i < b; i++) body += `<rect x="${x0 + i * s}" y="${20 + (a - 1) * s}" width="${s}" height="${s}" fill="${RED}" fill-opacity="0.35" stroke="${INK}" stroke-width="1"/>`;
          motif(k).forEach(([i, j]) => { body += `<rect x="${x0 + i * s}" y="${20 + (a - 1 - j) * s}" width="${s}" height="${s}" fill="${BLUE}" fill-opacity="0.35" stroke="${INK}" stroke-width="1"/>`; });
          body += T(x0 + (b + k) * s / 2, 20 + a * s + 18, `étape ${k}`, INK, 12); x0 += (b + k) * s + 34;
        }
        return svg(x0, 50 + a * s, `Motif évolutif. Étape 1 : ${a + b} carrés ; étape 2 : ${2 * a + b} carrés ; étape 3 : ${3 * a + b} carrés.`, body);
      })();
      const suite = `Chaque étape ajoute une colonne de $${a}$ carrés bleus ; les carrés rouges ne changent pas.`;
      if (tier === 1) {
        const e = pick([4, 5, 6, 7]);
        return exo({
          title: 'Motif évolutif : une étape plus loin', skill: 'Prolonger un motif',
          statement: `${dessin}Le motif continue de la même façon. Combien de carrés y aura-t-il à l'étape $${e}$ ?`, answer: String(a * e + b),
          hint1: 'Combien de carrés ajoute-t-on d\'une étape à la suivante ?', hint2: suite,
          solution: `${suite}\n\nÀ l'étape $3$, il y a $${3 * a + b}$ carrés. On ajoute encore $${e - 3}$ fois $${a}$ carrés : $${3 * a + b} + ${e - 3} \\times ${a} = ${a * e + b}$.`
        });
      }
      if (tier === 2) {
        const f = pick([['le successeur du double de $n$', '2n + 1', `$2n$ est le double de $n$. Le successeur d'un entier est l'entier qui le suit : on ajoute $1$.`], ['le prédécesseur du triple de $n$', '3n - 1', `$3n$ est le triple de $n$. Le prédécesseur d'un entier est l'entier qui le précède : on retire $1$.`], ['la somme de $n$ et de son successeur', '2n + 1', `Le successeur de $n$ est $n + 1$ : la somme est $n + n + 1$.`], ['le double du successeur de $n$', '2n + 2', `Le successeur de $n$ est $n + 1$ : son double est $2(n + 1) = 2n + 2$.`], ['la somme de $n$ et de son prédécesseur', '2n - 1', `Le prédécesseur de $n$ est $n - 1$ : la somme est $n + n - 1$.`], ['le triple du successeur de $n$', '3n + 3', `Le successeur de $n$ est $n + 1$ : son triple est $3(n + 1) = 3n + 3$.`], ['le successeur du quadruple de $n$', '4n + 1', `$4n$ est le quadruple de $n$. Pour obtenir le successeur, on ajoute $1$.`], ['la somme de $n$, de son successeur et de $5$', '2n + 6', `Le successeur de $n$ est $n + 1$ : la somme est $n + n + 1 + 5$.`], ['le double du prédécesseur de $n$', '2n - 2', `Le prédécesseur de $n$ est $n - 1$ : son double est $2(n - 1) = 2n - 2$.`], ['le prédécesseur du double de $n$', '2n - 1', `$2n$ est le double de $n$. Pour obtenir le prédécesseur, on retire $1$.`], ['le triple du prédécesseur de $n$', '3n - 3', `Le prédécesseur de $n$ est $n - 1$ : son triple est $3(n - 1) = 3n - 3$.`], ['le successeur du triple de $n$', '3n + 1', `$3n$ est le triple de $n$. Pour obtenir le successeur, on ajoute $1$.`], ['le quadruple du successeur de $n$', '4n + 4', `Le successeur de $n$ est $n + 1$ : son quadruple est $4(n + 1) = 4n + 4$.`], ['le quadruple du prédécesseur de $n$', '4n - 4', `Le prédécesseur de $n$ est $n - 1$ : son quadruple est $4(n - 1) = 4n - 4$.`], ['le prédécesseur du quadruple de $n$', '4n - 1', `$4n$ est le quadruple de $n$. Pour obtenir le prédécesseur, on retire $1$.`], ['la somme de $n$, de son successeur et de $3$', '2n + 4', `Le successeur de $n$ est $n + 1$ : la somme est $n + n + 1 + 3$.`], ['la somme de $n$, de son successeur et de $7$', '2n + 8', `Le successeur de $n$ est $n + 1$ : la somme est $n + n + 1 + 7$.`], ['la somme de $n$, de son successeur et de $9$', '2n + 10', `Le successeur de $n$ est $n + 1$ : la somme est $n + n + 1 + 9$.`]]);
        return exo({
          title: 'Successeur, prédécesseur, double', skill: 'Produire une expression littérale', answerType: 'developpement', placeholder: 'Par exemple 5n + 4',
          statement: `$n$ désigne un entier supérieur ou égal à $1$. Écrire, en fonction de $n$ et sous forme développée et réduite : ${f[0]}.`, answer: f[1],
          hint1: 'Le successeur d\'un entier est celui qui vient juste après ; le prédécesseur, celui qui vient juste avant.', hint2: 'Essaie d\'abord avec un nombre, par exemple $n = 10$, puis remplace $10$ par $n$.',
          solution: `${f[2]}\n\nL'expression est $${f[1]}$. Avec $n = 10$, on obtient $${f[1].replace(/(\d)n/, '$1 \\times 10')} = ${+f[1].split('n')[0] * 10 + +f[1].split('n')[1].replace(/ /g, '')}$.`
        });
      }
      if (tier === 3) {
        return exo({
          title: 'Motif évolutif : écrire une formule', skill: 'Produire une expression littérale', answerType: 'developpement', placeholder: 'Par exemple 5n + 4',
          statement: `${dessin}Le motif continue de la même façon. Écrire le nombre de carrés de l'étape $n$ en fonction de $n$.`, answer: `${a}n + ${b}`,
          hint1: 'Quels carrés ne changent pas ? Combien en ajoute-t-on à chaque étape ?', hint2: `À l'étape $n$, il y a $n$ colonnes bleues de $${a}$ carrés.`,
          solution: `${suite}\n\nÀ l'étape $n$, il y a $n$ colonnes de $${a}$ carrés bleus et $${b}$ ${b > 1 ? 'carrés rouges' : 'carré rouge'} : $${a}n + ${b}$ carrés.\n\nVérification à l'étape $3$ : $${a} \\times 3 + ${b} = ${3 * a + b}$.`
        });
      }
      return exo({
        title: 'Défi : retrouver l\'étape d\'un motif', skill: 'Utiliser une formule « à l\'envers »',
        statement: `${dessin}Le motif continue de la même façon. À quelle étape y a-t-il exactement $${a * n + b}$ carrés ?`, answer: String(n),
        hint1: 'Mets à part les carrés qui ne changent pas.', hint2: `Combien de colonnes de $${a}$ carrés peut-on former avec les carrés bleus ?`,
        solution: `On retire les carrés rouges : $${a * n + b} - ${b} = ${a * n}$ carrés bleus, rangés en colonnes de $${a}$.\n\n$${a * n} \\div ${a} = ${n}$ : c'est l'étape $${n}$.`
      });
    },

    // ------------------------------------------------------------------ 6e
    complement_6D1(tier) {
      if (tier > 3) return null;
      const lieux = pick([['CO₂ mesuré dans une classe (en ppm)', ['8 h', '9 h', '10 h', '11 h'], () => 10 * rnd(45, 145), 'ppm'], ['Déchets jetés par une cantine (en kg)', ['lundi', 'mardi', 'jeudi', 'vendredi'], () => rnd(18, 65), 'kg'], ['Pluie tombée dans une station (en mm)', ['mars', 'avril', 'mai', 'juin'], () => rnd(25, 98), 'mm'], ['Espèces d\'oiseaux observées dans un parc', ['hiver', 'printemps', 'été', 'automne'], () => rnd(9, 48), 'espèces']]);
      let v; do { v = []; while (v.length < 4) { const x = lieux[2](); if (!v.includes(x)) v.push(x); } } while (Math.abs(v[3] - v[0]) === Math.max(...v) - Math.min(...v));
      const tab = `**${lieux[0]}** (données inventées pour l'exercice)\n\n| | ${lieux[1].join(' | ')} |\n|---|---|---|---|---|\n| Valeur | ${v.map((x) => `$${x}$`).join(' | ')} |`;
      const M = Math.max(...v), m = Math.min(...v), S = v.reduce((s, x) => s + x, 0);
      if (tier === 1) {
        return exo({
          title: 'Lire un relevé sur l\'environnement', skill: 'Lire un tableau', statement: `${tab}\n\nQuel est l'écart entre la plus grande et la plus petite valeur ?`, answer: String(M - m),
          hint1: 'Repère d\'abord la plus grande valeur, puis la plus petite.', hint2: 'Un écart se calcule avec une soustraction.', solution: `La plus grande valeur est $${M}$, la plus petite est $${m}$ : $${M} - ${m} = ${M - m}$. L'écart est de $${M - m}$ ${lieux[3]}.`
        });
      }
      if (tier === 2) {
        const i = rnd(0, 3);
        return exo({
          title: 'Compléter un relevé sur l\'environnement', skill: 'Compléter un tableau',
          statement: `${tab.replace(new RegExp(`(Valeur(?: \\| [^|]+){${i}} \\| )[^|]+`), (m0, x) => `${x}? `)}\n\nLa somme des quatre valeurs est $${S}$. Quelle valeur manque ?`, answer: String(v[i]),
          hint1: 'Additionne les trois valeurs connues.', hint2: `Compare ta somme à $${S}$.`, solution: `$${v.filter((x, j) => j !== i).join(' + ')} = ${S - v[i]}$, puis $${S} - ${S - v[i]} = ${v[i]}$. La valeur manquante est $${v[i]}$.`
        });
      }
      const k = pick([2, 5, 10]), g = rnd(2, 9), ec = rnd(2, 7, [g]), eleves = pick([300, 400, 500]);
      return exo({
        title: 'Exploiter un relevé sur l\'environnement', skill: 'Résoudre un problème avec des données',
        statement: `Dans un diagramme en bâtons sur la consommation d'eau d'un collège, $1$ carreau représente $${k}$ m³. Le bâton de novembre mesure $${g + ec}$ carreaux et celui de décembre $${g}$ carreaux. Combien de m³ d'eau le collège a-t-il utilisés en moins en décembre ? (données inventées, collège de $${eleves}$ élèves)`, answer: String(ec * k),
        hint1: 'Compare d\'abord les hauteurs en carreaux.', hint2: `Chaque carreau vaut $${k}$ m³. Une donnée de l'énoncé est inutile.`,
        solution: `Écart en carreaux : $${g + ec} - ${g} = ${ec}$. En m³ : $${ec} \\times ${k} = ${ec * k}$.\n\nLe nombre d'élèves ne sert pas ici.`
      });
    },

    complement_6N8(tier) {
      if (tier > 3) return null;
      const r = rnd(2, 9), u = rnd(1, 20, [r]), n = tier === 1 ? rnd(4, 6) : rnd(8, 15);
      if (tier < 3) {
        return exo({
          title: 'Suite de nombres au tableur', skill: 'Comprendre une formule recopiée',
          statement: `Dans un tableur, la cellule **A1** contient $${u}$. Dans **A2**, on écrit la formule \`=A1+${r}\`, puis on la recopie vers le bas : chaque cellule ajoute $${r}$ à celle du dessus. Quel nombre s'affiche dans la cellule **A${n}** ?`, answer: String(u + (n - 1) * r),
          hint1: 'Écris les premières valeurs : A1, A2, A3…', hint2: `Combien de fois ajoute-t-on $${r}$ pour passer de A1 à A${n} ?`,
          solution: `De A1 à A${n}, on ajoute $${n - 1}$ fois $${r}$ : $${u} + ${n - 1} \\times ${r} = ${u} + ${(n - 1) * r} = ${u + (n - 1) * r}$.`
        });
      }
      const k = pick([2, 2, 3, 3, 4, 5, 10]), div = k < 10 && Math.random() < 0.45, d = rnd(1, k > 3 ? 6 : 9), S = [0, 1, 2, 3, 4].map((i) => d * k ** (div ? 4 - i : i)), t = S.slice(0, 4), mil = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, '\\,');
      return exo({
        title: 'Retrouver la règle d\'une suite au tableur', skill: 'Trouver une régularité',
        statement: `Dans un tableur, une formule a été recopiée vers le bas à partir de **A2**. On lit : A1 : $${t[0]}$ ; A2 : $${t[1]}$ ; A3 : $${t[2]}$ ; A4 : $${t[3]}$. Quel nombre s'affiche dans **A5** ?`, answer: String(S[4]),
        hint1: `Compare chaque nombre au précédent : ${div ? 'enlève-t-on' : 'ajoute-t-on'} toujours la même quantité ?`, hint2: `Cherche par quel nombre on ${div ? 'divise' : 'multiplie'} à chaque étape.`,
        solution: div ? `$${mil(t[0])} \\div ${mil(t[1])} = ${k}$, $${mil(t[1])} \\div ${mil(t[2])} = ${k}$ et $${mil(t[2])} \\div ${mil(t[3])} = ${k}$ : on divise par $${k}$ à chaque étape.\n\nDans A5 : $${mil(t[3])} \\div ${k} = ${S[4]}$.`
          : `$${mil(t[1])} \\div ${mil(t[0])} = ${k}$, $${mil(t[2])} \\div ${mil(t[1])} = ${k}$ et $${mil(t[3])} \\div ${mil(t[2])} = ${k}$ : chaque cellule est égale à $${k}$ fois celle du dessus.\n\nDans A5 : $${mil(t[3])} \\times ${k} = ${mil(S[4])}$.`
      });
    },

    // ------------------------------------------------------------------ 3e
    complement_Org3(tier) {
      if (tier === 1) {
        const versKm = Math.random() < 0.5, mil = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, '\\,');
        // [qui, plus petite et plus grande vitesse en m/s] : tortue de mer, coureur, cycliste…
        const [qui, lo, hi] = pick([['Une coureuse', 3, 7], ['Un cycliste', 5, 13], ['Une nageuse avec des palmes', 2, 3], ['Un dauphin', 7, 13], ['Une autruche', 10, 19], ['Un guépard', 20, 30], ['Une voiture', 10, 35], ['Un train', 22, 88], ['Un faucon en piqué', 50, 90], ['Un avion de ligne', 200, 250], ['Un ascenseur de gratte-ciel', 5, 15]]);
        const ms = versKm ? rnd(lo, hi) : pick(Array.from({ length: Math.floor(hi / 2.5) - Math.ceil(lo / 2.5) + 1 }, (_, i) => 2.5 * (Math.ceil(lo / 2.5) + i))), kmh = +(ms * 3.6).toFixed(1), verbe = /voiture|train/.test(qui) ? 'roule' : /ascenseur/.test(qui) ? 'monte' : 'avance';
        return versKm ? exo({
          title: 'Convertir une vitesse en km/h', skill: 'Convertir une grandeur composée', statement: `${qui} ${verbe} à $${ms}$ m/s. Quelle est sa vitesse en km/h ?`, answer: txt(kmh),
          hint1: 'Combien de mètres sont parcourus en une heure ?', hint2: 'Une heure compte $3\\,600$ secondes ; un kilomètre, $1\\,000$ mètres.',
          solution: `En $1$ h, soit $3\\,600$ s, la distance parcourue est $${ms} \\times 3\\,600 = ${mil(ms * 3600)}$ m, c'est-à-dire $${dec(kmh)}$ km. La vitesse est $${dec(kmh)}$ km/h.`
        }) : exo({
          title: 'Convertir une vitesse en m/s', skill: 'Convertir une grandeur composée', statement: `${qui} ${verbe} à $${kmh}$ km/h. Quelle est sa vitesse en m/s ?`, answer: txt(ms),
          hint1: 'Convertis les kilomètres en mètres et les heures en secondes.', hint2: `$${kmh}$ km, c'est $${mil(kmh * 1000)}$ m, parcourus en $3\\,600$ secondes.`,
          solution: `En $1$ h, soit $3\\,600$ s, on parcourt $${kmh}$ km, soit $${mil(kmh * 1000)}$ m. $${mil(kmh * 1000)} \\div 3\\,600 = ${dec(ms)}$ : la vitesse est $${dec(ms)}$ m/s.`
        });
      }
      const v = pick([60, 80, 90, 100, 120]), min = pick([15, 30, 45, 75, 90, 105, 12, 20, 40].filter((t) => (v * t) % 6 === 0));
      if (tier === 2) {
        const dist = v * min / 60;
        return exo({
          title: 'Distance, durée et vitesse', skill: 'Utiliser une grandeur composée', statement: `Une voiture roule à la vitesse constante de $${v}$ km/h pendant $${min}$ minutes. Quelle distance parcourt-elle, en km ?`, answer: txt(dist),
          hint1: 'La distance est proportionnelle à la durée.', hint2: 'Convertis la durée en heures, ou cherche la distance parcourue en une minute.',
          solution: `En $60$ minutes, elle parcourt $${v}$ km. En $${min}$ minutes : $\\dfrac{${v} \\times ${min}}{60} = ${dec(dist)}$ km.\n\nLa fonction qui donne la distance en fonction de la durée est linéaire.`
        });
      }
      if (tier === 3) {
        const q = pick([6, 8, 9, 12, 15, 18, 20]), h = rnd(2, 9), V = q * 60 * h / 1000;
        return exo({
          title: 'Débit d\'un robinet', skill: 'Utiliser une grandeur composée', statement: `Un robinet a un débit de $${q}$ litres par minute. Quel volume d'eau s'écoule en $${h}$ heures, en m³ ?`, answer: txt(V),
          hint1: 'Calcule d\'abord le volume en litres.', hint2: `$1$ m³ $= 1\\,000$ L et $${h}$ h $= ${60 * h}$ min.`,
          solution: `$${h}$ h $= ${60 * h}$ min. Volume : $${q} \\times ${60 * h} = ${q * 60 * h}$ L. Comme $1$ m³ $= 1\\,000$ L, on obtient $${q * 60 * h} \\div 1000 = ${dec(V)}$ m³.`
        });
      }
      const p = pick([[60, 30], [60, 20], [90, 45], [120, 60], [120, 40], [80, 20], [60, 40], [100, 25], [120, 80], [90, 60]]), D = pick([60, 120, 180, 240, 360].filter((x) => x % p[0] === 0 && x % p[1] === 0).concat(p[0] * p[1] / 10)), t = D / p[0] + D / p[1], moy = 2 * D / t;
      return exo({
        title: 'Défi : vitesse moyenne d\'un aller-retour', skill: 'Raisonner sur une grandeur composée', statement: `Un trajet de $${dec(D)}$ km est parcouru à $${p[0]}$ km/h à l'aller, puis à $${p[1]}$ km/h au retour. Quelle est la vitesse moyenne sur l'ensemble, en km/h ?`, answer: txt(moy),
        hint1: 'La vitesse moyenne est la distance totale divisée par la durée totale : ce n\'est pas la moyenne des deux vitesses.', hint2: 'Calcule la durée de l\'aller, puis celle du retour.',
        solution: `Aller : $${dec(D)} \\div ${p[0]} = ${dec(D / p[0])}$ h. Retour : $${dec(D)} \\div ${p[1]} = ${dec(D / p[1])}$ h. Durée totale : $${dec(t)}$ h pour $${dec(2 * D)}$ km.\n\nVitesse moyenne : $${dec(2 * D)} \\div ${dec(t)} = ${dec(moy)}$ km/h. Le trajet lent dure plus longtemps, donc il compte davantage.`
      });
    },

    complement_G4(tier) {
      const mat = pick([['en acier', 7.8], ['en aluminium', 2.7], ['en cuivre', 8.9], ['en or', 19.3], ['en verre', 2.5], ['en chêne', 0.7]]), V = 10 * rnd(1, 20), m = Math.round(mat[1] * V * 10) / 10;
      if (tier === 1) {
        return exo({
          title: 'Masse volumique : calculer une masse', skill: 'Utiliser une masse volumique', statement: `Un objet plein ${mat[0]} a un volume de $${V}$ cm³. La masse volumique du matériau est $${dec(mat[1])}$ g/cm³. Quelle est la masse de l'objet, en grammes ?`, answer: txt(m),
          hint1: `Que signifie « $${dec(mat[1])}$ g/cm³ » pour $1$ cm³ de matière ?`, hint2: 'La masse est proportionnelle au volume.', solution: `$1$ cm³ pèse $${dec(mat[1])}$ g, donc $${V}$ cm³ pèsent $${V} \\times ${dec(mat[1])} = ${dec(m)}$ g.`
        });
      }
      if (tier === 2) {
        return exo({
          title: 'Masse volumique : retrouver un volume', skill: 'Utiliser une masse volumique', statement: `Un objet plein ${mat[0]} pèse $${dec(m)}$ g. La masse volumique du matériau est $${dec(mat[1])}$ g/cm³. Quel est son volume, en cm³ ?`, answer: String(V),
          hint1: 'Le volume et la masse sont proportionnels.', hint2: `Combien de fois $${dec(mat[1])}$ g y a-t-il dans $${dec(m)}$ g ?`, solution: `$${dec(m)} \\div ${dec(mat[1])} = ${V}$ : le volume est $${V}$ cm³.`
        });
      }
      const r = rnd(2, mat[1] > 10 ? 3 : 9), vol = 4 / 3 * Math.PI * r ** 3, masse = Math.round(vol * mat[1]); // une boule en or de 9 cm de rayon pèserait 59 kg
      if (tier === 3) {
        return exo({
          title: 'Masse d\'une boule', skill: 'Utiliser une masse volumique', statement: `Une boule pleine ${mat[0]} a pour rayon $${r}$ cm. La masse volumique du matériau est $${dec(mat[1])}$ g/cm³. Quelle est sa masse, arrondie au gramme ?`, answer: String(masse),
          hint1: 'Calcule d\'abord le volume de la boule, sans l\'arrondir.', hint2: 'Le volume d\'une boule de rayon $r$ est $\\dfrac{4}{3}\\pi r^3$.', solution: `Volume : $\\dfrac{4}{3} \\times \\pi \\times ${r}^3$ cm³, soit environ $${dec(Math.round(vol * 100) / 100)}$ cm³.\n\nMasse : on multiplie la valeur exacte du volume par $${dec(mat[1])}$ et on obtient environ $${G.formatThousands(masse)}$ g.`
        });
      }
      const k = pick([2, 3]);
      return exo({
        title: 'Défi : masses de deux boules du même matériau', skill: 'Raisonner sur une masse volumique', statement: `Une boule pleine pèse $${10 * r}$ g. Une seconde boule pleine, du même matériau, a un rayon $${k}$ fois plus grand. Combien pèse-t-elle, en grammes ?`, answer: String(10 * r * k ** 3),
        hint1: 'Par combien le volume est-il multiplié quand le rayon est multiplié par ce nombre ?', hint2: 'À matériau égal, la masse est proportionnelle au volume.',
        solution: `Le volume d'une boule est $\\dfrac{4}{3}\\pi r^3$. Si le rayon est multiplié par $${k}$, le volume est multiplié par $${k}^3 = ${k ** 3}$, et la masse aussi.\n\n$${10 * r} \\times ${k ** 3} = ${10 * r * k ** 3}$ g.`
      });
    }
  });
})();

/**
 * 4G3 (4e, Translations) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Figures : en bleu la figure de départ, en rouge son image, en vert le glissement. Recalcul indépendant : scripts/tests/familles/4G3.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, pl, exo, qcm, ordre, multi, programme } = G.atelier;
  const { C, fig, rect, polygone, ligne, L, T, point, fleche, cote } = G.atelierFigures;
  const va = Math.abs, V = { c: C.vert, w: 2.6 };
  const suite = (n, f) => Array.from({ length: n }, (_, k) => f(k));

  // Motifs sans aucune symétrie, en cases [colonne, ligne], y vers le haut
  const PETITS = [[[0, 0], [0, 1], [0, 2], [1, 0]], [[0, 0], [0, 1], [1, 0], [1, 1], [0, 2]]];
  const GRANDS = [[[0, 1], [1, 0], [1, 1], [1, 2], [2, 2]], [[0, 0], [0, 1], [1, 1], [0, 2], [1, 2]], [[0, 0], [0, 1], [0, 2], [1, 0]]];
  const norme = (M) => { const a = Math.min(...M.map((p) => p[0])), b = Math.min(...M.map((p) => p[1])); return M.map(([x, y]) => [x - a, y - b]); };
  const quart = (M) => norme(M.map(([x, y]) => [y, -x])), miroir = (M) => norme(M.map(([x, y]) => [-x, y])), demi = (M) => quart(quart(M));
  const motif = (liste) => { let M = pick(liste); for (let k = rnd(0, 3); k > 0; k--) M = quart(M); return rnd(0, 1) ? miroir(M) : M; };
  const taille = (M) => [Math.max(...M.map((p) => p[0])) + 1, Math.max(...M.map((p) => p[1])) + 1];
  const place = (M, x, y) => M.map(([a, b]) => [a + x, b + y]);
  const cadrille = (c, l, u) => suite(c + 1, (i) => L(i * u, 0, i * u, l * u, { c: C.gris, w: 0.5 })).join('') + suite(l + 1, (j) => L(0, j * u, c * u, j * u, { c: C.gris, w: 0.5 })).join('');
  const cases = (M, l, u, c, f = 0.45) => M.map(([x, y]) => rect(x * u, (l - 1 - y) * u, u, u, { fond: c, f, c, w: 1.4 })).join('');
  const zone = (M) => { const X = M.map((p) => p[0] + 1), Y = M.map((p) => p[1] + 1); return `colonnes ${Math.min(...X)} à ${Math.max(...X)}, lignes ${Math.min(...Y)} à ${Math.max(...Y)}`; };
  const dites = (M) => M.map(([x, y]) => `(${x + 1} ; ${y + 1})`).join(', ');
  const carr = (n) => `$${va(n)}$ ${pl(n, 'carreau', 'carreaux')}`;
  const horiz = (n) => `vers la ${n > 0 ? 'droite' : 'gauche'}`, vert = (n) => `vers le ${n > 0 ? 'haut' : 'bas'}`;
  const trajet = (x, y) => [x && `${carr(x)} ${horiz(x)}`, y && `${carr(y)} ${vert(y)}`].filter(Boolean).join(' et ');
  const LET = 'EFGHJKLMNPRSTU'.split('');

  /** Points nommés d'un quadrillage de l'exercice : { nom: [colonne, ligne] } ; carreaux de 22 pixels */
  const lus = (s) => { const P = {}; for (const m of s.matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)"[^>]*><text[^>]*>(\w)</g)) P[m[3]] = [m[1] / 22, -m[2] / 22]; return P; };
  /** Motifs de cinq cases d'une frise : largeur du motif et longueur du glissement, en carreaux */
  const friseLue = (s) => {
    const R = [...s.matchAll(/<rect x="([\d.]+)" y="[\d.]+" width="([\d.]+)"/g)].map((m) => [+m[1], +m[2]]), u = R[0][1], b = (k) => Math.min(...R.slice(5 * k, 5 * k + 5).map((p) => p[0]));
    return { w: Math.round((Math.max(...R.slice(0, 5).map((p) => p[0])) - b(0)) / u + 1), p: Math.round((b(1) - b(0)) / u) };
  };
  /** Erreurs déclarées sans doublon : un nombre qui est la bonne réponse, ou que deux erreurs donnent, ne prouve rien */
  const net = (q, L) => {
    const cle = (x) => String(x).replace(/[$\s]/g, '').replace('.', ','), listes = L.map((f) => [].concat(f.a).filter((x) => x instanceof RegExp || cle(x) !== cle(q.answer)));
    const fois = {}; listes.forEach((l) => new Set(l.filter((x) => !(x instanceof RegExp)).map(cle)).forEach((x) => { fois[x] = (fois[x] || 0) + 1; }));
    return L.map((f, i) => ({ a: listes[i].filter((x) => x instanceof RegExp || fois[cle(x)] === 1), m: f.m })).filter((f) => f.a.length);
  };
  const lettre = (t) => t.replace(/[$\s]/g, '');

  function connues(q, o) {
    const texte = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' '), N = o.nombres(texte), rep = Number(String(q.answer).replace(',', '.'));
    const titre = q.title.replace(/ \(4ème\)$/, ''), autres = (m) => (q.options || []).filter((_, i) => i !== q.correctIndex).map((t) => ({ a: t, m }));
    const couple = (x, y) => `(${o.decimal(x)};${o.decimal(y)})`, points = o.nombres(texte.replace(/~/g, ' '));
    switch (titre) {
      case 'Reconnaître l\'image d\'un motif par translation':
        return autres('Compare cette figure au motif, détail par détail : elle a tourné, ou elle s\'est retournée comme dans un miroir. Un glissement ne fait ni l\'un ni l\'autre.');
      case 'Frise : repérer le motif qui ne convient pas':
        return autres('Ce motif a la même orientation que le motif $1$ : on l\'obtient bien en faisant glisser le premier. Compare les autres.');
      case 'Frise : compter les glissements': {
        if (!/<rect/.test(q.statement)) { const [p, n] = N; return [{ a: String(p * n), m: 'Tu as compté autant de glissements que de motifs. Entre deux motifs voisins, il n\'y a qu\'un seul glissement : compte les passages.' }, { a: String(p), m: 'C\'est la longueur d\'un seul glissement : elle mène au motif suivant.' }]; }
        const { w, p } = friseLue(q.statement), k = rep / p + 1;
        return [{ a: String(p), m: 'C\'est la longueur d\'un seul glissement : elle mène seulement au motif suivant.' },
          { a: String(k * p), m: 'Tu as compté autant de glissements que de motifs. Pose ton doigt sur le motif $1$ et compte les passages d\'un motif au suivant.' },
          { a: [String((k - 1) * (p - w)), String(p - w)], m: 'As-tu compté les carreaux vides entre les motifs ? Un glissement se mesure d\'un coin d\'un motif au même coin du motif suivant.' },
          { a: String((k - 1) * p + w), m: 'As-tu mesuré jusqu\'au bord droit du dernier motif ? Compte d\'un coin du motif $1$ au même coin de l\'autre motif.' }];
      }
      case 'Translation et parallélogramme : nommer le quadrilatère': case 'Nature du quadrilatère formé par translation': case 'Nature du quadrilatère formé': {
        if (/précision/.test((q.options || []).join())) return [ // variantes : aucune donnée de plus, deux côtés égaux, un angle droit
          { a: /précision/, m: 'C\'est bien un parallélogramme, mais l\'énoncé donne une information de plus sur deux côtés qui se suivent. Que permet-elle de dire ?' },
          { a: /losange/i, m: 'Pour un losange, il faut deux côtés qui se suivent de même longueur. L\'énoncé le dit-il ?' },
          { a: /rectangle/i, m: 'Pour un rectangle, il faut un angle droit. L\'énoncé en donne-t-il un ?' },
          { a: /trap/i, m: 'Les deux segments « point, image » sont parallèles, mais ils ont aussi la même longueur. Que peut-on dire de plus ?' }];
        if (/losange|rectangle/i.test((q.options || []).join())) return [
          { a: /losange/i, m: 'Il faudrait que deux côtés qui se suivent aient la même longueur. L\'énoncé ne le dit pas.' },
          { a: /rectangle/i, m: 'Il faudrait un angle droit. L\'énoncé n\'en donne pas.' },
          { a: /trap/i, m: 'Les deux segments « point, image » sont parallèles, mais ils ont aussi la même longueur. Que peut-on dire de plus ?' }];
        return autres('Fais un dessin, puis suis les sommets dans l\'ordre de ce nom : deux des côtés se croisent.');
      }
      case 'Image d\'un point lue sur un quadrillage': {
        const P = lus(q.statement), [a, b, c] = [...texte.matchAll(/\$(\w)\$/g)].map((m) => P[m[1]]), d = [b[0] - a[0], b[1] - a[1]];
        return q.options.filter((_, i) => i !== q.correctIndex).map((t) => {
          const p = P[lettre(t)], e = [Math.round(p[0] - c[0]), Math.round(p[1] - c[1])], x = Math.round(d[0]) === e[0], y = Math.round(d[1]) === e[1];
          return { a: t, m: x ? 'Le déplacement horizontal est bon. Vérifie si l\'on monte ou si l\'on descend.' : y ? 'Le déplacement vertical est bon. Vérifie si l\'on va vers la droite ou vers la gauche.' : 'Tu as fait le glissement à l\'envers, de l\'arrivée vers le départ. Dans l\'énoncé, repère le point de départ, puis son image.' };
        });
      }
      case 'Conservation de la distance par translation':
        return [{ a: N.filter((n) => n !== rep).map(String), m: 'C\'est la longueur d\'un autre côté. Enlève les « prime » du segment demandé : tu trouves le côté de départ qui lui correspond.' },
          { a: String(N.reduce((s, n) => s + n, 0)), m: 'Tu as calculé le périmètre du triangle. On demande la longueur d\'un seul côté.' }];
      case 'Conservation des angles par translation': {
        const [a, b] = N;
        return [{ a: String(a === rep ? b : a), m: 'C\'est la mesure d\'un autre angle. Le sommet d\'un angle est la lettre du milieu : retrouve l\'angle de départ qui correspond.' },
          { a: String(180 - a - b), m: 'C\'est la mesure du troisième angle du triangle. Regarde la lettre du milieu dans l\'angle demandé.' }];
      }
      case 'Conservation de l\'aire par translation': {
        const [a, b] = N;
        return [{ a: String(2 * (a + b)), m: 'C\'est ce qu\'on obtient pour le périmètre. L\'aire d\'un rectangle est le produit de sa longueur et de sa largeur.' }, { a: String(a + b), m: 'Tu as additionné les deux dimensions. Pour une aire, on les multiplie.' },
          { a: o.decimal(a * b / 2), m: 'Tu as divisé par $2$ : c\'est l\'aire d\'un triangle rectangle, pas celle d\'un rectangle.' }];
      }
      case 'Longueurs dans le parallélogramme d\'une translation': {
        const [a, b] = N;
        return [{ a: String(a === rep ? b : a), m: 'Tu as pris un côté voisin. Trace le parallélogramme : le côté demandé a la même longueur que le côté opposé.' }, { a: [String(a + b), String(2 * (a + b))], m: 'Tu as additionné des côtés. On demande un seul côté, égal au côté opposé.' }];
      }
      case 'Image d\'un point par translation sur un quadrillage': {
        const P = lus(q.statement), k = ([x, y]) => [Math.round(x) - 6, Math.round(y) + 5], [a, b, c] = ['A', 'B', 'C'].map((n) => k(P[n]));
        return [{ a: couple(2 * c[0] - (c[0] + b[0] - a[0]), c[1] - b[1] + a[1]), m: 'Tu as fait le glissement de $B$ vers $A$. On part de $A$ et on arrive en $B$ : même sens pour le point $C$.' },
          { a: couple(b[0] - a[0], b[1] - a[1]), m: 'C\'est le déplacement de $A$ à $B$. Il reste à l\'appliquer en partant de $C$.' }, { a: couple(...c), m: 'Ce sont les coordonnées de $C$ lui-même. Fais-le glisser.' },
          { a: couple(b[0] + b[0] - a[0], b[1] + b[1] - a[1]), m: 'Tu as fait glisser $B$. C\'est le point $C$ que l\'on déplace.' }];
      }
      case 'Image d\'un point par une translation (repère)': case 'Quatrième sommet d\'un parallélogramme': {
        const [xa, ya, xb, yb, xc, yc] = points, quatre = /Quatr/.test(titre);
        return [{ a: couple(xc - xb + xa, yc - yb + ya), m: quatre ? 'Avec ce point, c\'est $ABCD$ qui serait un parallélogramme. Dans $ABDC$, on va de $C$ à $D$ comme de $A$ à $B$.' : 'Tu as fait le glissement à l\'envers. Le déplacement se calcule « arrivée moins départ ».' },
          { a: couple(xb - xa, yb - ya), m: 'C\'est le déplacement du premier point au deuxième. Il reste à l\'ajouter aux coordonnées du troisième point.' },
          { a: couple(xb - xc + xa, yb - yc + ya), m: quatre ? 'Avec ce point, $[AB]$ serait une diagonale. Dans $ABDC$, $[AB]$ est un côté : suis les lettres en faisant le tour.' : 'Le point placé forme bien un parallélogramme, mais il n\'est pas l\'image demandée. Pars du troisième point et refais le premier trajet.' },
          { a: couple(xc + xb + xa, yc + yb + ya), m: 'Tu as additionné les coordonnées. Le déplacement est une différence : « arrivée moins départ ».' }];
      }
      case 'Pavage : image d\'un carreau': case 'Pavage : translation en diagonale': case 'Pavage : deux fois la même translation': {
        const col = /<polygon/.test(q.statement) && /image d'un carreau/.test(titre) ? 4 : 5, n = [...texte.matchAll(/carreau \$(\d+)\$/g)].map((m) => +m[1]).pop(), e = rep - n, dr = va(e) < col - 1 ? 0 : e > 0 ? 1 : -1;
        const l = [{ a: String(n), m: 'C\'est le carreau de départ. La translation le fait glisser ailleurs.' }];
        if (/deux fois/.test(titre)) l.push({ a: String(n + e / 2), m: 'Tu as fait glisser le carreau une seule fois. L\'énoncé demande de recommencer.' });
        if (/diagonale/.test(titre)) l.push({ a: [String(n + dr * col), String(n + e - dr * col)], m: 'Tu as fait une partie du trajet. En diagonale, on change de rangée et on avance aussi sur la rangée.' });
        l.push({ a: String(n - e), m: 'C\'est ce qu\'on obtient en allant du second point vers le premier. Respecte l\'ordre : « qui transforme … en … ».' },
          { a: suite(3 * col, (k) => k + 1).filter((k) => k !== rep && ![n, n - e, n + e / 2, n + dr * col, n + e - dr * col].includes(k)).map(String), m: 'Suis du doigt, sur le carreau $1$, le trajet du premier point au second. Refais exactement ce trajet à partir du carreau donné.' });
        return l;
      }
      case 'Trouver l\'erreur : translation':
        return [{ a: ['1', '2', '3'].filter((k) => k !== String(q.answer)), m: 'Cette ligne est juste. Demande-toi, ligne par ligne, si l\'élève garde les mesures de départ.' }];
      case 'Corriger l\'erreur : translation': {
        const faux = texte.match(/\$(\d+) \+ (\d+) = (\d+)\$/), t = (texte.match(/translation de \$(\d+)\$/) || [])[1];
        return (faux ? [{ a: faux[3], m: 'C\'est le résultat de l\'élève, et il est faux. En glissant, la figure change-t-elle de forme ou de taille ?' }] : []).concat(t && Number(t) !== rep ? [{ a: t, m: 'C\'est la longueur du glissement. Relis la question : que demande-t-on ?' }] : []);
      }
      case 'Glissement d\'une translation':
        return [{ a: /tournant/, m: 'Tourner autour d\'un point, c\'est l\'effet d\'une rotation. Ici, la figure ne tourne pas.' }, { a: /autre côté/, m: 'Passer de l\'autre côté d\'une droite, c\'est l\'effet d\'une symétrie axiale.' }, { a: /éloignant/, m: 'La figure changerait de taille. Une translation garde les longueurs.' },
          { a: /dépend/, m: 'La position du point ne joue pas : tous les points glissent de la même façon.' }, { a: /^De/, m: 'Lis la consigne dans l\'ordre : « qui transforme … en … ». Le glissement va du premier point vers le second.' }, { a: /cm/, m: 'Tous les points glissent de la même longueur que le premier point de l\'énoncé, ni plus, ni moins.' }];
      case 'Image d\'une droite par translation':
        return [{ a: /confondues|identique/i, m: 'Ce n\'est vrai que si la droite a la même direction que le glissement. Prends un point de la droite et fais-le glisser : y reste-t-il ?' }, { a: /distinctes/, m: 'Prends un point de $(d)$ et fais-le glisser : il avance dans la direction de $(d)$. En sort-il ?' }, { a: /perpendiculaire|sécante/i, m: 'La droite glisse sans tourner : elle garde donc sa direction.' }];
      case 'Longueur d\'une frise': {
        const [n, l, p] = N;
        return [{ a: String((n - 1) * p), m: 'Tu as compté jusqu\'au bord gauche du dernier motif. Il reste à ajouter la largeur de ce motif.' }, { a: String(n * p), m: 'Tu as compté autant de glissements que de motifs. Il y en a un de moins, puis il faut ajouter la largeur du dernier motif.' },
          { a: String(n * p + l), m: 'Tu as compté un glissement de trop : place les motifs un par un et compte les passages.' }, { a: String(n * l), m: 'Tu as collé les motifs les uns aux autres. Ici, il y a un vide entre deux motifs, car le glissement est plus long que le motif.' }, { a: String(n * (p + l)), m: 'Le glissement va d\'un bord gauche au bord gauche suivant : il contient déjà la largeur du motif.' }];
      }
      case 'Image d\'un sommet dans un parallélogramme':
        return [{ a: /Aucun/, m: 'Cherche le côté opposé à celui qui porte le glissement. Dans quel sens le parcourt-on à partir du point donné ?' }, { a: /^[A-Z]$/, m: 'Dessine le parallélogramme et la flèche du glissement. Trace ensuite la même flèche à partir du point donné : arrive-t-elle sur ce sommet ?' }];
      case 'Angle de l\'image d\'un triangle': {
        const [a, b] = N;
        return [{ a: [String(a), String(b)], m: 'C\'est un angle de l\'énoncé. L\'angle demandé a pour sommet $C\'$ : il correspond au troisième angle du triangle.' }, { a: String(a + b), m: 'Tu as additionné les deux angles connus. Il reste à utiliser la somme des angles d\'un triangle, $180^\\circ$.' }];
      }
      case 'Image d\'un cercle et parallélogramme': case 'Image d\'un cercle : raisonner sur un parallélogramme': {
        const [a, d] = N;
        return [{ a: String(a + d), m: 'C\'est la somme de deux côtés seulement. Un parallélogramme a quatre côtés.' }, { a: String(a * d), m: 'Tu as multiplié les deux longueurs. Un périmètre est la somme des longueurs des côtés.' }, { a: String(2 * (2 * a + d)), m: 'Tu as pris le diamètre. Le côté $[OM]$ relie le centre à un point du cercle.' }];
      }
      case 'Image du milieu d\'un segment': {
        const [l, d] = N;
        return [{ a: String(2 * (l + d)), m: 'Tu as pris toute la longueur $AB$. Le côté du quadrilatère est $[AI]$, et $I$ est le milieu de $[AB]$.' }, { a: String(l / 2 + d), m: 'C\'est la somme de deux côtés seulement. Un parallélogramme a quatre côtés.' }, { a: String(l + d), m: 'Fais la liste des quatre côtés du quadrilatère avec leur longueur, puis additionne-les.' }];
      }
      case 'Périmètre d\'un parallélogramme formé par une translation': {
        const [a, b, c, d] = N;
        return [{ a: String(rep / 2), m: 'C\'est la somme de deux côtés seulement. Un parallélogramme a quatre côtés.' }, { a: String(a + b + c), m: 'C\'est le périmètre du triangle. On demande celui du quadrilatère formé par deux sommets et leurs images.' }, { a: [a, b, c].map((x) => 2 * (x + d)).filter((x) => x !== rep).map(String), m: 'Le glissement est bien compté, mais tu as pris un autre côté du triangle. Relis le nom du quadrilatère.' }];
      }
      case 'Défi : carreler un mur': {
        const [L0, H0, a, b] = N, m = Math.round(100 * L0 / a), k = Math.round(100 * H0 / b);
        return [{ a: String(m + k), m: 'Tu as additionné. Chaque rangée contient le même nombre de carreaux : on multiplie par le nombre de rangées.' }, { a: String(m), m: 'C\'est le nombre de carreaux d\'une seule rangée. Combien y a-t-il de rangées ?' }, { a: String(k), m: 'C\'est le nombre de rangées. Combien de carreaux contient chacune ?' }, { a: o.decimal(m * k / 10000), m: 'Les dimensions du mur sont en mètres et celles des carreaux en centimètres : choisis une seule unité.' }, { a: [o.decimal(m * k / 100), o.decimal(m * k / 10)], m: 'Vérifie la conversion : $1$ m vaut $100$ cm, dans les deux dimensions.' }];
      }
      case 'Défi : aire de l\'image d\'un triangle':
        return [{ a: o.decimal(2 * rep), m: 'C\'est l\'aire du rectangle qui a les mêmes côtés. Le triangle rectangle en occupe la moitié.' }, { a: N.map((n) => o.decimal(rep + n)), m: 'As-tu ajouté le glissement à l\'aire ? La figure se déplace sans changer de taille.' }];
      case 'Défi : frise sur un bandeau': {
        const [B, l, p] = N;
        return [{ a: String(rep - 1), m: 'C\'est le nombre de glissements possibles. N\'oublie pas le premier motif, posé avant tout glissement.' }, { a: [String(rep + 1), String(Math.floor(B / p) + 1)], m: 'Avec ce nombre de motifs, le dernier dépasse du bandeau. Calcule où se trouve son bord droit.' }, { a: String(Math.floor(B / l)), m: 'Tu as collé les motifs les uns aux autres. Le glissement est plus long que le motif : il laisse un vide.' }];
      }
      case 'Défi : deux translations dans un parallélogramme':
        if (q.options) return [{ a: /milieu/, m: 'Fais la figure. Le point ajouté prolonge un côté du parallélogramme : place-le, puis regarde quel point est entre les deux autres.' }];
        return [{ a: String(rep / 2), m: 'C\'est la longueur d\'un seul glissement. Fais la figure : combien de glissements séparent les deux points ?' }, { a: String(2 * N.slice(0, 2).find((x) => 2 * x !== rep)), m: 'Tu as pris l\'autre côté du parallélogramme. Repère d\'abord le côté qui porte la translation.' }, { a: String(N[0] + N[1]), m: 'Tu as additionné deux côtés voisins. Les trois points sont alignés : suis deux fois le même glissement.' }];
      case 'Défi : enchaîner deux translations': {
        const [x, y] = points, D = [...texte.matchAll(/(\d+) unités? vers (la droite|la gauche|le haut|le bas)/g)].map((m) => [m.index, /droite|gauche/.test(m[2]) ? 0 : 1, /droite|haut/.test(m[2]) ? +m[1] : -m[1]]), s = texte.indexOf('$t_2$'), a = [0, 0], b = [0, 0];
        D.forEach(([i, k, v]) => { (i < s ? a : b)[k] += v; });
        return [{ a: couple(x + a[0], y + a[1]), m: 'C\'est le point obtenu après la première translation. Applique-lui la seconde.' }, { a: couple(x + b[0], y + b[1]), m: 'Tu as appliqué seulement la seconde translation. Elle part du point obtenu avec la première.' }, { a: couple(a[0] + b[0], a[1] + b[1]), m: 'C\'est le déplacement total. Il reste à l\'appliquer en partant de $M$.' }];
      }
      case 'Défi : Coordonnées et translation': case 'Défi : Translation avec coordonnées négatives': case 'Défi : Translation de points relatifs': {
        const [a, b, x, y] = points;
        return [{ a: couple(x - a, y - b), m: 'Tu as soustrait les décalages : c\'est le glissement inverse. Pour trouver l\'image, on les ajoute.' }, { a: couple(b + x, a + y), m: 'Tu as échangé les deux décalages. Le premier s\'ajoute à l\'abscisse, le second à l\'ordonnée.' }];
      }
      case 'Défi : Retrouver les coordonnées de départ': {
        const [a, b, x, y] = points;
        return [{ a: couple(x + a, y + b), m: 'Tu as ajouté les décalages : tu as fait glisser l\'image une fois de plus. Ici, on revient en arrière.' }, { a: couple(x - b, y - a), m: 'Tu as échangé les deux décalages. Le premier concerne l\'abscisse, le second l\'ordonnée.' }];
      }
      case 'Défi : Translation et repère':
        return [{ a: /1 ; 3/, m: 'Tu as calculé l\'écart entre $M$ et $T$. Il faut faire glisser $M$ comme $O$ a glissé jusqu\'à $T$.' }, { a: /6 ; 4/, m: 'Tu as multiplié les coordonnées. Un glissement s\'ajoute.' }, { a: /-1 ; -3/, m: 'Tu as soustrait le déplacement : c\'est le glissement inverse.' }];
      case 'Pavage d\'un rectangle par translation':
        return [{ a: '9', m: 'C\'est le nombre de rectangles d\'une seule rangée. Combien y a-t-il de rangées ?' }, { a: '6', m: 'C\'est le nombre de rangées. Combien de rectangles contient chacune ?' }, { a: '15', m: 'Tu as additionné. Chaque rangée contient le même nombre de rectangles : on multiplie.' }];
      default: return [];
    }
  }

  Object.assign(G, {
    fautes_4G3(q, o) { return net(q, connues(q, o)); },

    familles_4G3() {
      return {
        1: [
          () => { // le glissement se compte d'un point à son image
            const M = motif(GRANDS), [w, h] = taille(M), u = 27, sx = pick([1, -1]);
            const [d, dy, x, y] = cherche(() => [rnd(w + 1, 11 - w), rnd(-3, 3), rnd(0, 11), rnd(0, 6)], ([a, b, c, e]) => a <= 8 && a !== va(b) && a !== 2 * w && a - w !== va(b) && c + a + w <= 12 && e + h <= 7 && e + b >= 0 && e + b + h <= 7);
            const x0 = sx > 0 ? x : x + d, dx = sx * d, P = place(M, x0, y), Q = place(M, x0 + dx, y + dy), [px, py] = M[0], sens = horiz(dx);
            const dessin = (plus) => cadrille(12, 7, u) + cases(P, 7, u, C.bleu) + cases(Q, 7, u, C.rouge) + plus, coin = (X, Y) => [X * u, (7 - Y) * u];
            const dit = `Quadrillage de 12 colonnes et 7 lignes. Colonnes comptées de gauche à droite, lignes comptées de bas en haut. Motif bleu : ${zone(P)}. Motif rouge : ${zone(Q)}.`, A = coin(x0 + px, y + py), B = coin(x0 + dx + px, y + py), D = coin(x0 + dx + px, y + dy + py);
            return exo({
              title: 'De combien la figure a-t-elle glissé ?', skill: 'Lire un glissement sur un quadrillage',
              statement: `Le motif rouge est l'image du motif bleu par une translation.${fig(dit, dessin(''))}De combien de carreaux le motif a-t-il glissé **${sens}** ?`, answer: String(d),
              hint1: 'Choisis un coin du motif bleu. Où se trouve le même coin sur le motif rouge ?', hint2: 'Compte les carreaux de ce coin jusqu\'à son image, et non les carreaux vides entre les deux motifs.',
              solution: `On choisit un coin du motif bleu, puis on compte jusqu'au même coin du motif rouge.${fig(`Les mêmes motifs. Une flèche horizontale de ${d} carreaux part d'un coin du motif bleu${dy ? `, puis une flèche verticale de ${va(dy)} ${pl(dy, 'carreau', 'carreaux')} mène` : ' et mène'} au même coin du motif rouge.`, dessin(fleche(A, B, V) + (dy ? fleche(B, D, V) : '') + point(A, C.vert) + point(dy ? D : B, C.vert)))}On compte $${d}$ carreaux ${sens}${dy ? ` (et ${carr(dy)} ${vert(dy)})` : ''} : le motif a glissé de $${d}$ carreaux ${sens}.`,
              fautes: [{ a: String(d - w), m: 'Tu as compté les carreaux vides entre les deux motifs. Un glissement se mesure d\'un coin du motif au même coin de son image.' }, { a: String(d + w), m: 'As-tu compté d\'un bord du premier motif au bord opposé du second ? Choisis le même coin sur les deux motifs.' }]
                .concat(dy ? [{ a: String(va(dy)), m: `C'est le déplacement ${vert(dy)}. On demande celui ${sens}.` }] : []).concat([{ a: [d - 1, d + 1].filter((n) => n !== va(dy)).map(String), m: 'Tu y es presque. Compte les carreaux traversés, sans compter le trait de départ.' }])
            });
          },
          () => { // glisser, plier, tourner
            const M = motif(GRANDS), k = rnd(0, 3), I = [M, miroir(M), demi(M), rnd(0, 1) ? quart(M) : quart(demi(M))][k], [w, h] = taille(M), [a, b] = taille(I), u = 27;
            const [x, y, z, t] = cherche(() => [rnd(0, 4), rnd(0, 4), rnd(5, 11), rnd(0, 4)], ([e, f, g, i]) => g >= e + w + 1 && g + a <= 11 && f + h <= 5 && i + b <= 5 && (k !== 1 || f === i) && (k !== 0 || f !== i));
            const P = place(M, x, y), Q = place(I, z, t), X = ['Une translation', 'Une symétrie axiale', 'Une symétrie centrale', 'Aucune de ces trois transformations'];
            const E = ['Par une translation, le motif garderait la même orientation. Choisis un détail du motif bleu et cherche-le sur le motif rouge.', 'Par une symétrie axiale, l\'image est retournée, comme dans un miroir. En pliant la feuille, les deux motifs se superposeraient-ils ?', 'Par une symétrie centrale, le motif fait un demi-tour : il a la tête en bas. Tourne ton écran ou ta feuille pour vérifier.', 'Essaie le glissement, puis le pliage, puis le demi-tour : l\'un des trois fonctionne.'];
            return qcm({
              title: 'Translation ou symétrie ?', skill: 'Reconnaître une transformation',
              statement: `Quelle transformation fait passer du motif bleu au motif rouge ?${fig(`Quadrillage. Colonnes comptées de gauche à droite, lignes comptées de bas en haut. Cases du motif bleu, colonne puis ligne : ${dites(P)}. Cases du motif rouge : ${dites(Q)}.`, cadrille(11, 5, u) + cases(P, 5, u, C.bleu) + cases(Q, 5, u, C.rouge))}`,
              bon: X[k], faux: [0, 1, 2, 3].filter((i) => i !== k).map((i) => [X[i], E[i]]),
              hint1: 'Imagine le motif bleu découpé dans du papier. Faut-il le glisser, le retourner ou le tourner ?', hint2: 'Une translation ne change pas l\'orientation. Une symétrie axiale retourne la figure. Une symétrie centrale lui fait faire un demi-tour.',
              solution: ['Le motif rouge a la même forme et la même orientation que le motif bleu : le motif a seulement glissé.\n\nC\'est **une translation**.', 'Le motif rouge est retourné, comme dans un miroir, à la même hauteur que le motif bleu. En pliant la feuille le long d\'un axe vertical, placé à mi-chemin, les deux motifs se superposent.\n\nC\'est **une symétrie axiale**.', 'Le motif rouge a la tête en bas : le motif bleu a fait un demi-tour.\n\nC\'est **une symétrie centrale**.', 'Le motif rouge a fait un quart de tour : il est « couché » par rapport au motif bleu. Une translation garde l\'orientation, une symétrie centrale fait un demi-tour, et un pliage retourne la figure.\n\n**Aucune de ces trois transformations** ne convient.'][k]
            });
          },
          () => { // la flèche peut se dessiner n'importe où
            const M = motif(PETITS), [w, h] = taille(M), u = 26, s = pick([1, -1]);
            const [d, dy, x, y] = cherche(() => [rnd(3, 5), pick([-2, -1, 1, 2]), rnd(0, 8), rnd(6, 9)], ([a, b, c, e]) => a > w && c + a + w <= 11 && e + h <= 10 && e + b >= 6 && e + b + h <= 10);
            const x0 = s > 0 ? x : x + d, dx = s * d, P = place(M, x0, y), Q = place(M, x0 + dx, y + dy);
            const F = melange([{ v: [dx, dy] }, { v: [-dx, -dy], m: 'Cette flèche va dans le mauvais sens : elle mène du motif rouge au motif bleu.' }, { v: [dx, -dy], m: 'Le déplacement horizontal est bon. Regarde si le motif monte ou descend.' }, { v: [s * (d - w), dy], m: 'Cette flèche mesure le vide entre les deux motifs. Compte d\'un coin du motif bleu au même coin du motif rouge.' }]);
            const r = F.findIndex((f) => !f.m), fl = F.map(({ v: [a, b] }, i) => { const X = (i % 2) * 6 + (a > 0 ? 0 : -a), Y = (i < 2 ? 3 : 0) + (b > 0 ? 0 : -b); return { p: [X * u, (10 - Y) * u], q: [(X + a) * u, (10 - Y - b) * u], a, b }; });
            const mots = ({ a, b }) => `${va(a)} vers la ${a > 0 ? 'droite' : 'gauche'}, ${va(b)} vers le ${b > 0 ? 'haut' : 'bas'}`;
            const dessin = cadrille(11, 10, u) + cases(P, 10, u, C.bleu) + cases(Q, 10, u, C.rouge) + fl.map((f) => fleche(f.p, f.q, V)).join('')
              + fl.map((f, i) => { const [X, Y] = f.p; return `<circle cx="${X}" cy="${Y}" r="9" fill="${C.fond}" fill-opacity="1" stroke="${C.vert}" stroke-width="1.8"/>` + T(X, Y + 5, i + 1, { t: 13, g: 700 }); }).join('');
            return qcm({
              title: 'Quelle flèche décrit le glissement ?', skill: 'Représenter une translation par une flèche',
              statement: `Le motif rouge est l'image du motif bleu par une translation. Chaque flèche part de son numéro.${fig(`Quadrillage. Colonnes comptées de gauche à droite, lignes comptées de bas en haut. Motif bleu : ${zone(P)}. Motif rouge : ${zone(Q)}. ${fl.map((f, i) => `Flèche ${i + 1} : ${mots(f)}`).join('. ')}.`, dessin)}Quelle flèche décrit ce glissement ?`,
              bon: `La flèche ${r + 1}`, faux: F.map((f, i) => [`La flèche ${i + 1}`, f.m]).filter((f) => f[1]),
              hint1: 'La flèche n\'est pas dessinée sur le motif : seuls comptent sa direction, son sens et sa longueur.', hint2: 'Choisis un coin du motif bleu, et compte les carreaux jusqu\'au même coin du motif rouge : horizontalement, puis verticalement.',
              solution: `D'un coin du motif bleu au même coin du motif rouge, on compte ${trajet(dx, dy)}.\n\nLa flèche $${r + 1}$ avance exactement de la même façon.`
            });
          }
        ],
        2: [
          () => { // placer l'image : ni trop près, ni trop loin
            const M = motif(PETITS), [w, h] = taille(M), u = 26, c = 12, l = 10, boite = ([x, y]) => [x, y, x + w, y + h], dedans = ([a, b, e, f]) => a >= 0 && b >= 0 && e <= c && f <= l;
            const libre = (A, B) => A[2] <= B[0] || B[2] <= A[0] || A[3] <= B[1] || B[3] <= A[1];
            const t = cherche(() => {
              const dx = rnd(2, 5) * pick([1, -1]), dy = rnd(1, 4) * pick([1, -1]), s = Math.sign(dx), v = Math.sign(dy), x = rnd(0, c - w), y = rnd(0, l - h);
              const E = [[-dx, -dy, 'Le sens est inversé : ici, le motif a glissé de l\'autre côté, horizontalement et verticalement.'], [dx, -dy, 'Le déplacement horizontal est bon, mais pas le déplacement vertical : faut-il monter ou descendre ?'], [-dx, dy, 'Le déplacement vertical est bon, mais pas le déplacement horizontal : faut-il aller vers la droite ou vers la gauche ?'], [s * va(dy), v * va(dx), 'Tu as échangé les deux nombres de carreaux : relis lequel est horizontal et lequel est vertical.']];
              return { dx, dy, x, y, R: [[dx, dy, ''], [dx + s * w, dy, 'Tu as laissé tout le glissement en carreaux vides : l\'image est trop loin. On compte d\'un coin du motif au même coin de l\'image.'], ...tire(E, 2)] };
            }, ({ dx, dy, x, y, R }) => va(dx) !== va(dy) && [[0, 0], ...R].every(([a, b]) => dedans(boite([x + a, y + b]))) && [[0, 0], ...R].every((A, i, K) => K.slice(i + 1).every((B) => libre(boite(A), boite(B)))));
            const { dx, dy, x, y } = t, R = melange(t.R), r = R.findIndex((p) => !p[2]);
            const cent = (Q) => { const [X, Y] = Q.find(([a, b]) => Q.filter(([e, f]) => va(a - e) + va(b - f) === 1).length > 1) || Q[0]; return [(X + 0.5) * u, (l - Y - 0.5) * u + 5]; };
            const dessin = cadrille(c, l, u) + cases(place(M, x, y), l, u, C.bleu) + R.map(([a, b], i) => { const Q = place(M, x + a, y + b); return cases(Q, l, u, [C.rouge, C.orange, C.vert, C.violet][i], 0.25) + T(...cent(Q), i + 1, { g: 700, t: 15 }); }).join('');
            return qcm({
              title: 'Poser l\'image au bon endroit', skill: 'Construire l\'image d\'une figure par translation',
              statement: `On fait glisser le motif bleu de ${trajet(dx, dy)}.${fig(`Quadrillage de 12 colonnes et 10 lignes. Colonnes comptées de gauche à droite, lignes comptées de bas en haut. Motif bleu : ${zone(place(M, x, y))}. ${R.map(([a, b], i) => `Position ${i + 1} : ${zone(place(M, x + a, y + b))}`).join('. ')}.`, dessin)}Quelle position numérotée est la bonne ?`,
              bon: `La position ${r + 1}`, faux: R.map((p, i) => [`La position ${i + 1}`, p[2]]).filter((p) => p[1]),
              hint1: 'Choisis un seul coin du motif bleu et déplace-le.', hint2: `À partir de ce coin, compte ${carr(dx)} ${horiz(dx)}. Tu dois arriver sur le même coin de l'image.`,
              solution: `On suit un coin du motif bleu : ${trajet(dx, dy)}. On arrive sur le même coin de la position $${r + 1}$.\n\nTout le motif glisse comme ce coin : son image est la position $${r + 1}$.`
            });
          },
          () => { // une propriété pour chaque affirmation
            const [X, Y, Z] = tire(LET, 3), k = rnd(3, 12), a = rnd(25, 120), s = rnd(8, 40), n = (t) => t.split('').map((c) => `${c}'`).join('');
            const PR = {
              L: ['Une translation conserve les longueurs.', 'Cette propriété sert à comparer des longueurs. Est-ce bien d\'une longueur que parle l\'affirmation ?'],
              A: ['Une translation conserve les angles.', 'Cette propriété sert à comparer des angles. L\'affirmation parle-t-elle d\'un angle ?'],
              S: ['Une translation conserve les aires.', 'Cette propriété sert à comparer des aires. L\'affirmation parle-t-elle d\'une aire ?'],
              D: ['L\'image d\'une droite par une translation est une droite parallèle.', 'Cette propriété compare la direction d\'une droite et celle de son image. Est-ce le sujet ici ?'],
              P: ['Deux points et leurs images forment un parallélogramme.', 'Cette propriété porte sur un quadrilatère formé par deux points et leurs images. En vois-tu un dans l\'affirmation ?'],
              M: ['Une translation conserve les milieux.', 'Cette propriété parle du milieu d\'un segment et de son image. L\'énoncé cite-t-il un milieu ?']
            };
            const [cle, donnee, conclusion, faux] = pick([
              ['L', `On sait que $${X}${Y} = ${k}$ cm.`, `$${n(X + Y)} = ${k}$ cm`, 'ASDM'], ['A', `On sait que $\\widehat{${X}${Y}${Z}} = ${a}^\\circ$.`, `$\\widehat{${n(X + Y + Z)}} = ${a}^\\circ$`, 'SDMP'],
              ['S', `L'aire du triangle $${X}${Y}${Z}$ est $${s}$ cm².`, `l'aire de $${n(X + Y + Z)}$ est $${s}$ cm²`, 'ADMP'], ['D', `La droite $(${X}${Y})$ a pour image la droite $(${n(X + Y)})$.`, `$(${n(X + Y)})$ est parallèle à $(${X}${Y})$`, 'LASM'],
              ['P', `Le point $${X}'$ n'est pas sur la droite $(${X}${Y})$.`, `$${X}${X}'${Y}'${Y}$ est un parallélogramme`, 'ASM'], ['M', `Le point $I$ est le milieu de $[${X}${Y}]$, et $I'$ est son image.`, `$I'$ est le milieu de $[${n(X + Y)}]$`, 'ASDP']
            ]);
            return qcm({
              title: 'Choisir la bonne justification', skill: 'Justifier avec une propriété de la translation',
              statement: `Par une translation, le triangle $${X}${Y}${Z}$ a pour image le triangle $${n(X + Y + Z)}$. ${donnee}\n\nOn en déduit : ${conclusion}.\n\nQuelle propriété permet de l'affirmer ?`,
              bon: PR[cle][0], faux: melange(faux.split('')).map((c) => PR[c]),
              hint1: 'De quoi parle la conclusion : d\'une longueur, d\'un angle, d\'une aire, d\'une droite, d\'un milieu ou d\'un quadrilatère ?', hint2: 'La bonne propriété part de ce que dit l\'énoncé et mène directement à la conclusion.',
              solution: `La conclusion est : ${conclusion}. Elle compare ${{ L: 'une longueur et son image', A: 'un angle et son image', S: 'une aire et celle de l\'image', D: 'la direction d\'une droite et celle de son image', P: 'deux points et leurs images, qui forment un quadrilatère', M: 'le milieu d\'un segment et son image' }[cle]}.\n\nOn utilise la propriété : « ${PR[cle][0].slice(0, -1)} ».`
            });
          },
          () => { // vrai ou faux après un glissement
            const [a, d, g, b] = cherche(() => [rnd(4, 12), rnd(3, 15), rnd(35, 75), rnd(5, 13)], ([x, y, , z]) => new Set([x, y, z]).size === 3 && va(x - z) > 1), f = () => rnd(0, 1) === 1;
            const B = [
              (v) => [`$A'B' = ${v ? a : a + d}$ cm`, `Une translation conserve les longueurs : $A'B' = AB = ${a}$ cm.`],
              (v) => [`$BB' = ${v ? d : a}$ cm`, `Tous les points glissent de la même longueur : $BB' = AA' = ${d}$ cm.`],
              (v) => [`$\\widehat{A'B'C'} = ${v ? g : 180 - g}^\\circ$`, `Une translation conserve les angles : $\\widehat{A'B'C'} = \\widehat{ABC} = ${g}^\\circ$.`],
              (v) => [`Les droites $(BC)$ et $(B'C')$ sont ${v ? 'parallèles' : 'sécantes'}.`, 'L\'image d\'une droite par une translation est une droite parallèle.'],
              (v) => [`Le quadrilatère $AA'B'B$ a pour périmètre $${v ? 2 * (a + d) : a + d}$ cm.`, `$AA'B'B$ est un parallélogramme : son périmètre est $2 \\times (${d} + ${a}) = ${2 * (a + d)}$ cm.`]
            ];
            const choix = cherche(() => tire(B, 4).map((h) => { const v = f(), [t, p] = h(v); return { t, v, p }; }), (l) => l.some((x) => x.v) && l.some((x) => !x.v));
            return multi({
              titre: 'Ce que l\'on sait après un glissement', competence: 'Utiliser les propriétés de la translation',
              sujet: `Un triangle $ABC$ vérifie $AB = ${a}$ cm, $BC = ${b}$ cm et $\\widehat{ABC} = ${g}^\\circ$. Une translation le transforme en $A'B'C'$, avec $AA' = ${d}$ cm. La droite $(AA')$ n'est parallèle à aucun côté du triangle.`, propositions: choix,
              indice: 'Fais un schéma. Quelles mesures le triangle garde-t-il en glissant ?', indice2: `Chaque sommet avance de $${d}$ cm, comme $A$. Deux sommets et leurs images forment un parallélogramme.`
            });
          }
        ],
        3: [
          () => { // programme : estampiller avant ou après avoir avancé
            const n = rnd(4, 7), dx = pick([30, 40, 50, 60]), seuls = (z, d) => new Set([z + n * d, z + (n - 1) * d, z, z + d, n * d, (n - 1) * d, 0]).size === 7, x0 = cherche(() => 10 * rnd(-23, -3), (x) => x + n * dx <= 230 && seuls(x, dx)), [dy, y0] = cherche(() => [pick([-15, -10, 10, 15, 20]), 10 * rnd(-7, 7, [0])], ([d, y]) => seuls(y, d) && va(y + n * d) <= 150), fin = rnd(0, 1), sx = rnd(0, 2) > 0;
            const [p0, d, mot] = sx ? [x0, dx, 'abscisse'] : [y0, dy, 'ordonnée'], k = fin ? n : n - 1, res = p0 + k * d, p = prenom();
            return exo({
              title: 'Un lutin qui dessine une frise', skill: 'Lire un programme qui répète une translation',
              statement: `${p.nom} programme un lutin avec Scratch. Le bloc « estampiller » dessine une copie du lutin là où il se trouve.${programme(['quand le drapeau est cliqué', `aller à x: ${x0} y: ${y0}`, `répéter ${n} fois`, '    estampiller', `    ajouter ${dx} à x`, `    ajouter ${dy} à y`])}${fin ? `Quelle est l'${mot} **du lutin** quand le programme s'arrête ?` : `Quelle est l'${mot} de la **dernière copie** dessinée ?`}`, answer: String(res),
              hint1: 'Fais un tableau : note la position du lutin à chaque « estampiller ».', hint2: fin ? 'Après la dernière copie, le lutin avance encore une fois.' : 'La première copie est dessinée avant le premier glissement.',
              solution: `La première copie est dessinée au point de départ, puis le lutin glisse après chaque copie.\n\n${fin ? `Le lutin fait $${n}$ glissements en tout, dont un après la dernière copie.` : `Il y a $${n}$ copies, donc $${n} - 1 = ${n - 1}$ glissements entre la première et la dernière.`}\n\n$$${p0} + ${k} \\times ${d < 0 ? `(${d})` : d} = ${res}$$\n\nL'${mot} cherchée est $${res}$.`,
              fautes: [{ a: String(p0 + (fin ? n - 1 : n) * d), m: fin ? 'C\'est la position de la dernière copie. Regarde ce que fait encore le lutin après l\'avoir dessinée.' : 'C\'est la position du lutin à la fin. Il a encore avancé après avoir dessiné la dernière copie.' },
                { a: String(p0), m: 'C\'est la position de départ. Suis le lutin à chaque répétition.' }, { a: String(p0 + d), m: 'Tu as fait un seul glissement. Regarde combien de fois la boucle se répète.' },
                { a: [String(n * d), String((n - 1) * d)], m: 'Tu as calculé un déplacement. Le lutin ne part pas de $0$ : ajoute-le à la position de départ.' }]
            });
          },
          () => { // démonstration avec une même translation
            const [A, B, D, E, F, H] = tire(LET, 6);
            if (rnd(0, 1)) {
              const P = { A: [0, 60], B: [118, 60], C: [148, 0], D: [30, 0], E: [96, 118], F: [-22, 118] }, S = (l) => l.split('').map((c) => P[c]), nm = (c, t, x, y) => T(P[c][0] + x, P[c][1] + y, t, { g: 700, h: 1 });
              return ordre({
                titre: 'Démontrer avec une même translation', competence: 'Démontrer à l\'aide d\'une translation',
                sujet: `$${D}${E}${B}${A}$ et $${A}${B}${H}${F}$ sont deux parallélogrammes qui ont le côté $[${A}${B}]$ en commun.${fig(`Deux parallélogrammes ${D}${E}${B}${A} et ${A}${B}${H}${F}, l'un au-dessus de l'autre, avec le côté ${A}${B} en commun.`, polygone(S('ABCD'), { fond: C.bleu }) + polygone(S('ABEF'), { fond: C.orange }) + nm('A', A, -14, 2) + nm('B', B, 16, 6) + nm('C', E, 12, 0) + nm('D', D, -12, 0) + nm('E', H, 14, 8) + nm('F', F, -13, 8))}On veut démontrer que $${D}${E}${H}${F}$ est un parallélogramme (on admet qu'il n'est pas aplati).`,
                etapes: [`On considère la translation qui transforme $${D}$ en $${E}$.`, `Comme $${D}${E}${B}${A}$ est un parallélogramme, elle transforme aussi $${A}$ en $${B}$.`, `C'est donc aussi la translation qui transforme $${A}$ en $${B}$. Comme $${A}${B}${H}${F}$ est un parallélogramme, elle transforme $${F}$ en $${H}$.`, `Finalement, la translation de départ transforme $${D}$ en $${E}$ et $${F}$ en $${H}$.`, `Donc $${D}${E}${H}${F}$ est un parallélogramme.`],
                retenir: 'Une même translation passe d\'un parallélogramme à l\'autre grâce au côté commun.', indice: 'On commence par choisir une translation. On finit par ce que l\'on veut démontrer.', redaction: true
              });
            }
            return ordre({
              titre: 'Démontrer avec une même translation', competence: 'Démontrer à l\'aide d\'une translation',
              sujet: `$${A}${B}${D}${E}$ est un parallélogramme (sommets cités en faisant le tour). Le point $${F}$ est l'image de $${D}$ par la translation qui transforme $${A}$ en $${B}$.\n\nOn veut démontrer que $${D}$ est le milieu de $[${E}${F}]$.`,
              etapes: [`On considère la translation qui transforme $${A}$ en $${B}$.`, `Comme $${A}${B}${D}${E}$ est un parallélogramme, elle transforme aussi $${E}$ en $${D}$.`, `D'après l'énoncé, elle transforme ensuite ce point $${D}$ en $${F}$.`, `De $${E}$ à $${D}$, puis de $${D}$ à $${F}$, on avance donc dans la même direction, dans le même sens et de la même longueur.`, `Donc $${D}$ est le milieu de $[${E}${F}]$.`],
              retenir: 'Deux glissements identiques à la suite donnent un milieu.', indice: 'On commence par choisir une translation. On finit par ce que l\'on veut démontrer.', redaction: true
            });
          },
          () => { // question inverse : quelle translation ?
            const b = 62, h = 40, i = 18, S = (x, y) => [x * b + y * i, 3 * h - y * h], N = (x, y) => y * 4 + x + 1, dans = ([x, y]) => x >= 0 && x <= 4 && y >= 0 && y <= 3;
            const t = cherche(() => ({ m: [rnd(0, 3), rnd(0, 2)], n: [rnd(0, 3), rnd(0, 2)], p: [rnd(0, 4), rnd(0, 3)] }), ({ m, n, p }) => {
              const dx = n[0] - m[0], dy = n[1] - m[1]; return dx && dy && [[dx, dy], [-dx, -dy], [dx, -dy], [dx, 0], [0, dy], [-dx, dy]].filter(([x, y]) => dans([p[0] + x, p[1] + y])).length >= 4 && dans([p[0] + dx, p[1] + dy]);
            });
            const { m, n, p } = t, dx = n[0] - m[0], dy = n[1] - m[1], [O, ...K] = tire(LET, 7), pas = 'Compte de nouveau : de combien de carreaux avance-t-on sur la rangée, et de combien de rangées change-t-on ?';
            const Z = melange([[-dx, -dy, 'Ce glissement est l\'inverse : il va du carreau image vers le carreau de départ.'], [dx, -dy, 'On avance bien sur la rangée, mais on change de rangée dans le mauvais sens.'], [-dx, dy, 'On change bien de rangée, mais on avance dans le mauvais sens.'], [dx, 0, 'Tu as avancé sur la rangée. Il faut aussi changer de rangée.'], [0, dy, 'Tu as changé de rangée. Il faut aussi avancer sur la rangée.'], [dx + Math.sign(dx), dy, pas]].filter(([x, y]) => dans([p[0] + x, p[1] + y]))).slice(0, 3);
            const pts = [[dx, dy], ...Z].map(([x, y, z], k) => ({ l: K[k], q: [p[0] + x, p[1] + y], z })); let s = '';
            for (let y = 0; y < 3; y++) for (let x = 0; x < 4; x++) { const c = N(x, y) === N(...m) ? C.bleu : N(x, y) === N(...n) ? C.rouge : null; s += polygone([S(x, y), S(x + 1, y), S(x + 1, y + 1), S(x, y + 1)], { fond: c || undefined, f: 0.28, w: 1.3 }) + T((S(x, y)[0] + S(x + 1, y + 1)[0]) / 2, 3 * h - y * h - h / 2 + 5, N(x, y), { t: 13 }); }
            s += [{ l: O, q: p, o: 1 }, ...pts].map(({ l, q, o }) => { const [X, Y] = S(...q); return point([X, Y], o ? C.vert : C.encre) + T(X - 9, Y - 6, l, { g: 700, h: 1, c: o ? C.vert : C.encre }); }).join('');
            const v = { l: `${va(dx)} ${pl(dx, 'carreau', 'carreaux')} ${horiz(dx)}`, r: `${va(dy)} ${pl(dy, 'rangée')} ${vert(dy)}` };
            return qcm({
              title: 'Quelle translation pour ce carreau ?', skill: 'Trouver une translation qui convient dans un pavage',
              statement: `Ce pavage est formé de parallélogrammes identiques.${fig(`Pavage de parallélogrammes : 3 rangées de 4, numérotées de 1 à 12, de gauche à droite puis de bas en haut. Points placés sur les sommets, repérés par leur position, de gauche à droite puis de bas en haut à partir de 0 : ${[{ l: O, q: p }, ...pts].sort((x, y) => x.l.localeCompare(y.l)).map(({ l, q }) => `${l} (${q[0]} ; ${q[1]})`).join(', ')}.`, s)}Le carreau $${N(...n)}$ est l'image du carreau $${N(...m)}$ par la translation qui transforme $${O}$ en un autre point. Lequel ?`,
              bon: `$${pts[0].l}$`, faux: pts.slice(1).map((e) => [`$${e.l}$`, e.z]),
              hint1: `Comment passe-t-on du carreau $${N(...m)}$ au carreau $${N(...n)}$ ? Compte les carreaux et les rangées.`, hint2: `On avance de ${v.l}, puis on change de rangée : ${v.r}. Fais le même trajet en partant de $${O}$, le long des côtés des carreaux.`,
              solution: `Du carreau $${N(...m)}$ au carreau $${N(...n)}$, le glissement est de ${v.l} et ${v.r}.\n\nTous les points glissent de la même façon. En partant de $${O}$, ce trajet mène au point $${pts[0].l}$.`
            });
          }
        ],
        4: [
          () => { // on recolle la pelouse en faisant glisser une partie
            const [l, h, w] = cherche(() => [rnd(14, 32), rnd(8, 20), rnd(2, 4)], ([a, b, c]) => a > b + 3 && b !== 2 * c && 280 * c >= 34 * a && (a - c) * (b - c) !== (a - 2 * c) * b), pel = rnd(0, 2) > 0, u = 280 / l, H = h * u, W = w * u;
            const onde = (x0) => suite(25, (k) => [x0 + 20 * Math.sin(k / 24 * 2 * Math.PI) + k * 1.2, k / 24 * H]), g = 105, A = onde(g), B = onde(g + W), R = pel ? (l - w) * h : w * h, O = { fond: C.vert, f: 0.2, w: 1.8 };
            const s = polygone([[0, 0], ...A, [0, H]], O) + polygone([...B, [280, H], [280, 0]], O) + ligne(A, { w: 1.8 }) + ligne(B, { w: 1.8 }) + rect(0, 0, 280, H, { w: 2 }) + fleche(A[12], B[12], { c: C.rouge, w: 2 }) + T((A[12][0] + B[12][0]) / 2, A[12][1] - 9, `${w} m`, { c: C.rouge, t: 13, h: 1 }) + cote([0, H], [280, H], `${l} m`, [140, 0]) + cote([280, 0], [280, H], `${h} m`, [0, H / 2]);
            const colle = polygone([[0, 0], ...A, [0, H]], O) + polygone([...B.map(([x, y]) => [x - W, y]), [280 - W, H], [280 - W, 0]], O) + cote([0, H], [280 - W, H], `${l - w} m`, [140, 0]) + cote([280 - W, 0], [280 - W, H], `${h} m`, [0, H / 2]);
            return exo({
              title: 'Une allée qui serpente', skill: 'Utiliser une translation pour calculer une aire',
              statement: `Une pelouse rectangulaire est traversée par une allée. Le bord droit de l'allée est l'image de son bord gauche par une translation de $${w}$ m vers la droite.${fig(`Rectangle de ${l} m sur ${h} m traversé de haut en bas par une allée courbe. Une flèche horizontale de ${w} m va du bord gauche au bord droit de l'allée.`, s)}Quelle est l'aire, en m², **${pel ? 'de la pelouse qui reste' : 'de l\'allée'}** ?`, answer: String(R),
              hint1: 'Imagine que tu enlèves l\'allée. Peux-tu faire glisser la partie droite de la pelouse ?', hint2: `En glissant de $${w}$ m vers la gauche, la partie droite vient se coller à la partie gauche. Quelle figure obtient-on ?`,
              solution: `On enlève l'allée, puis on fait glisser la partie droite de $${w}$ m vers la gauche. Les deux bords courbes se superposent.${fig(`Les deux parties de la pelouse collées : un rectangle de ${l - w} m sur ${h} m.`, colle)}On obtient un rectangle de $${l} - ${w} = ${l - w}$ m sur $${h}$ m. Une translation conserve les aires : la pelouse mesure $${l - w} \\times ${h} = ${(l - w) * h}$ m².${pel ? '' : `\n\nLe terrain entier mesure $${l} \\times ${h} = ${l * h}$ m². L'allée occupe $${l * h} - ${(l - w) * h} = ${w * h}$ m².`}`,
              fautes: [{ a: String(l * h), m: 'C\'est l\'aire du terrain entier, pelouse et allée ensemble.' }, { a: String(pel ? w * h : (l - w) * h), m: pel ? 'C\'est l\'aire de l\'allée. On demande celle de la pelouse.' : 'C\'est l\'aire de la pelouse. On demande celle de l\'allée.' }, { a: String(pel ? (l - w) * (h - w) : l * w), m: pel ? 'As-tu raccourci les deux dimensions ? La partie droite glisse seulement vers la gauche.' : 'As-tu multiplié la largeur de l\'allée par la longueur du terrain ? L\'allée va d\'un grand côté à l\'autre.' }]
                .concat(pel ? [{ a: String((l - 2 * w) * h), m: 'Tu as enlevé la largeur de l\'allée deux fois. Une seule partie glisse, une seule fois.' }] : [])
            });
          },
          () => { // combien de fois chaque glissement
            const total = rnd(4, 8), t = cherche(() => { const n = rnd(1, total - 1); return { a: [rnd(1, 3), rnd(1, 3)], b: [rnd(1, 3), -rnd(1, 3)], p: n, q: total - n }; }, ({ a, b, p, q }) => { const X = p * a[0] + q * b[0], Y = p * a[1] + q * b[1]; return p !== q && X <= 11 && Y && va(Y) <= 5 && !(a[0] === b[0] && a[1] === -b[1]) && p + q !== X; });
            const { a, b, p, q } = t, X = p * a[0] + q * b[0], Y = p * a[1] + q * b[1], u = 26, lig = va(Y) + 2, y0 = Y > 0 ? 1 : lig - 1, W = X + 1, P = (x, y) => [x * u, (lig - y) * u], D = P(0.5, y0 - 0.5 + 0), F = P(X + 0.5, y0 + Y - 0.5);
            const chemin = (() => { const l = [[0, 0]]; let x = 0, y = 0, i = p, j = q; while (i || j) { const haut = i && (!j || (Y > 0 ? y <= 0 : y <= -1)); if (haut) { x += a[0]; y += a[1]; i--; } else { x += b[0]; y += b[1]; j--; } l.push([x, y]); } return l; })();
            const jeton = (Z, c, s) => `<circle cx="${Z[0]}" cy="${Z[1]}" r="10" fill="${c}" fill-opacity="1" stroke="${c}" stroke-width="1"/>` + T(Z[0], Z[1] + 5, s, { c: C.fond, t: 13, g: 700 });
            return exo({
              title: 'Un jeton, deux glissements permis', skill: 'Enchaîner des translations',
              statement: `Un jeton va de la case D (départ) à la case F (fin). Il n'a droit qu'à deux glissements, répétés autant de fois qu'on veut :\n\n- le **saut** : ${trajet(...a)} ;\n- la **glissade** : ${trajet(...b)}.${fig(`Quadrillage. Pour aller de la case D à la case F : ${X} carreaux vers la droite et ${va(Y)} ${pl(Y, 'carreau', 'carreaux')} vers le ${Y > 0 ? 'haut' : 'bas'}.`, cadrille(W, lig, u) + jeton(D, C.bleu, 'D') + jeton(F, C.rouge, 'F'))}Le jeton peut sortir du quadrillage en chemin. Combien de déplacements fait-il **en tout** ?`, answer: String(p + q),
              hint1: 'Compte d\'abord le trajet total de D à F : vers la droite, puis vers le haut ou vers le bas.', hint2: `Il faut avancer de $${X}$ carreaux vers la droite et de ${carr(Y)} ${vert(Y)}. Essaie avec un saut, deux sauts, etc., et complète avec des glissades.`,
              solution: `De D à F, il faut ${trajet(X, Y)}. L'ordre des déplacements ne change pas l'arrivée : seuls comptent leurs nombres.\n\nOn essaie avec un saut, deux sauts, etc. Avec $${p}$ ${pl(p, 'saut')} et $${q}$ ${pl(q, 'glissade')} :\n\n- vers la droite : $${p} \\times ${a[0]} + ${q} \\times ${b[0]} = ${X}$ ;\n- vers le haut : $${p} \\times ${a[1]} - ${q} \\times ${-b[1]} = ${Y}$${Y < 0 ? ', donc on descend' : ''}.\n\nLe jeton fait $${p} + ${q} = ${p + q}$ déplacements.`,
              fautes: [{ a: String(X), m: 'C\'est le nombre de carreaux vers la droite. On demande le nombre de déplacements.' }, { a: String(p), m: 'As-tu compté seulement les sauts ? Vérifie que tu arrives sur la case F, puis compte tous les déplacements.' }, { a: String(q), m: 'As-tu compté seulement les glissades ? Vérifie que tu arrives sur la case F, puis compte tous les déplacements.' }]
            });
          },
          () => { // partie commune et réunion
            const seuls = (K) => new Set(K).size === K.length, [a, b, x, y] = cherche(() => [rnd(9, 18), rnd(6, 13), rnd(2, 12), rnd(1, 9)], ([l, h, c, d]) => l > h && c <= l - 3 && d <= h - 3 && l - c !== c && h - d !== d && c !== d && l - c !== h - d && seuls([(l - c) * (h - d), 2 * l * h - (l - c) * (h - d), c * d, l * h, (l - c) * h, l * (h - d)]) && seuls([2 * l * h - (l - c) * (h - d), 2 * l * h, (l + c) * (h + d), 2 * l * h - 2 * (l - c) * (h - d), (l - c) * (h - d), c * d, l * h])), com = (a - x) * (b - y), tot = rnd(0, 1), u = Math.min(270 / (a + x), 190 / (b + y)), haut = pick([1, -1]);
            const P = (X, Y) => [X * u, haut > 0 ? (b + y - Y) * u : Y * u], R = (X, Y, l, h) => [P(X, Y), P(X + l, Y), P(X + l, Y + h), P(X, Y + h)], s = polygone(R(0, 0, a, b), { fond: C.bleu, c: C.bleu, f: 0.2 }) + polygone(R(x, y, a, b), { fond: C.rouge, c: C.rouge, f: 0.2 }) + fleche(P(0, 0), P(x, 0), V) + fleche(P(x, 0), P(x, y), V);
            const p = prenom(), autre = tot ? com : 2 * a * b - com, rep = tot ? 2 * a * b - com : com, m2 = 2 * a * b;
            return exo({
              title: 'Deux feuilles qui se recouvrent', skill: 'Utiliser la conservation des aires dans un problème',
              statement: `${p.nom} pose deux feuilles rectangulaires identiques de $${a}$ cm sur $${b}$ cm, exactement l'une sur l'autre. ${p.il === 'elle' ? 'Elle' : 'Il'} fait glisser celle du dessus de $${x}$ cm vers la droite et de $${y}$ cm vers le ${haut > 0 ? 'haut' : 'bas'}.${fig(`Deux rectangles identiques de ${a} cm de large et ${b} cm de haut, décalés de ${x} cm horizontalement et de ${y} cm verticalement. Ils se recouvrent en partie.`, s)}Quelle est l'aire, en cm², **${tot ? 'de toute la surface couverte par les deux feuilles' : 'de la partie où les deux feuilles se recouvrent'}** ?`, answer: String(rep),
              hint1: 'La partie commune est un rectangle. Que mesure sa largeur, si la feuille a glissé vers la droite ?', hint2: `La partie commune mesure $${a} - ${x} = ${a - x}$ cm de large. Fais de même pour sa hauteur.${tot ? ' Ensuite, ne la compte pas deux fois.' : ''}`,
              solution: `La partie commune est un rectangle. Le glissement lui enlève $${x}$ cm en largeur et $${y}$ cm en hauteur : il reste $${a - x}$ cm sur $${b - y}$ cm.\n\nSon aire est $${a - x} \\times ${b - y} = ${com}$ cm².${tot ? `\n\nUne feuille mesure $${a} \\times ${b} = ${nb(a * b)}$ cm², et son image a la même aire. En additionnant les deux, on compte deux fois la partie commune. On l'enlève une fois :\n\n$$2 \\times ${a * b} - ${com} = ${rep}$$\n\nLa surface couverte mesure $${rep}$ cm².` : ''}`,
              fautes: [{ a: String(autre), m: tot ? 'C\'est l\'aire de la partie commune. On demande toute la surface couverte.' : 'C\'est l\'aire de toute la surface couverte. On demande seulement la partie commune.' }, { a: String(x * y), m: 'Tu as multiplié les deux déplacements. La partie commune est ce qui reste de la feuille une fois ces longueurs enlevées.' }, { a: String(a * b), m: 'C\'est l\'aire d\'une seule feuille. Regarde la figure : que demande-t-on ?' }]
                .concat(tot ? [{ a: String(m2), m: 'Tu as additionné les deux feuilles : la partie commune est comptée deux fois.' }, { a: String((a + x) * (b + y)), m: 'C\'est l\'aire du grand rectangle qui entoure les deux feuilles. Deux coins ne sont pas couverts.' }, { a: String(m2 - 2 * com), m: 'Tu as enlevé la partie commune deux fois. Elle est couverte : il faut la compter une fois.' }]
                  : [{ a: [String((a - x) * b), String(a * (b - y))], m: 'Tu as tenu compte d\'un seul déplacement. La feuille a glissé dans les deux directions.' }])
            });
          }
        ]
      };
    }
  });
})();

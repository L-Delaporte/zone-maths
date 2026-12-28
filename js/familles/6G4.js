/**
 * 6G4 (6e, Triangles : constructions, triangles particuliers et somme des angles) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/6G4.js, qui lit les énoncés et les descriptions des figures.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, rep, exo, qcm, multi, ordre } = G.atelier;
  const { C, fig, T, L, polygone, cercle, point, nom, droit, angle, code } = G.atelierFigures;
  const BLEU = { fond: C.bleu, c: C.bleu, w: 2.2 }, V = { c: C.vert };
  /** Noms de points : jamais A à E, lettres des boutons */
  const pts = (n) => tire([...'FGHKLMNPRSTUV'], n);
  const h = (x) => `\\widehat{${x}}`, D = (n) => `$${n}^\\circ$`;
  const range = (n) => [...Array(n).keys()];
  const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o);
  /** Point à la distance d de S, angle t en degrés, y vers le bas */
  const pol = (S, d, t) => [S[0] + d * Math.cos(t * Math.PI / 180), S[1] + d * Math.sin(t * Math.PI / 180)];
  const sin = (t) => Math.sin(t * Math.PI / 180);
  /** Triangle dont les deux premiers angles sont a et b, plus grand côté de longueur l, tourné de t degrés */
  const tri = (a, b, l, t) => {
    const c = 180 - a - b, k = l / Math.max(sin(a), sin(b), sin(c)), P = [0, 0];
    return [P, pol(P, k * sin(c), t), pol(P, k * sin(b), t + a)];
  };
  /** Rotation qui laisse toujours le triangle penché */
  const penche = () => pick([0, 90, 180, 270]) + rnd(14, 34);
  const centre = (P) => [0, 1].map((i) => P.reduce((s, p) => s + p[i], 0) / P.length);
  const noms = (P, N) => { const c = centre(P); return P.map((p, i) => nom(p, N[i], c)).join(''); };
  /** Arc d'angle et sa mesure, au sommet i du polygone P */
  const arc = (P, i, s) => angle(P[i], P[(i + 1) % P.length], P[(i + P.length - 1) % P.length], s, V);
  const TOUS = (n, sauf) => range(n).map((k) => String(k + 1)).filter((x) => x !== String(sauf));

  // Natures d'un triangle
  const NATURE = {
    rect: 'rectangle, mais pas isocèle', iso: 'isocèle, mais ni équilatéral ni rectangle', equi: 'équilatéral',
    rectiso: 'rectangle et isocèle', quel: 'quelconque (ni isocèle ni rectangle)'
  };

  // Points du quadrillage à la même distance du centre : p carreaux dans un sens, q dans l'autre
  const autour = (p, q) => [[p, q], [q, p]].flatMap(([a, b]) => [[a, b], [a, -b], [-a, b], [-a, -b]]);
  const d2 = (A, B) => (A[0] - B[0]) ** 2 + (A[1] - B[1]) ** 2;
  const pion = (P, u, s) => cercle(P[0] * u, P[1] * u, 9, { fond: C.orange, c: C.orange, f: 1, w: 1 }) + T(P[0] * u, P[1] * u + 4.5, s, { t: 12, g: 700, c: C.fond });

  // Deux erreurs mènent parfois au même nombre : on garde alors un constat, toujours vrai (« C'est… »), sinon on se tait
  const sansDoute = (L) => {
    const vus = new Map();
    L.forEach((f, i) => [].concat(f.a).forEach((v) => vus.set(v, (vus.get(v) || []).concat(i))));
    const garde = (v) => { const I = vus.get(v), i = I.find((j) => /^(C'est|Ce sont) /.test(L[j].m)); return I.length === 1 ? I[0] : i; };
    return L.map((f, i) => ({ ...f, a: [].concat(f.a).filter((v) => garde(v) === i) })).filter((f) => f.a.length);
  };

  Object.assign(G, {
    fautes_6G4(q, o) { return sansDoute(this.erreurs_6G4(q, o)); },
    erreurs_6G4(q, o) {
      const titre = q.title.replace(/^Défi : /, '').replace(/’/g, "'"), s = q.statement;
      const A = [...s.matchAll(/(\d+)\^\\circ/g)].map((m) => +m[1]);
      const N = [...s.replace(/<svg[\s\S]*?<\/svg>/g, ' ').matchAll(/(\d+(?:\{,\}\d+)?)\$ cm/g)].map((m) => +m[1].replace('{,}', '.'));
      const x = (v) => o.decimal(v, 3), [a, b] = A, [n, m, p] = N;
      switch (titre) {
        case 'Somme des angles d\'un triangle': case 'Troisième angle':
          return [
            { a: x(a + b), m: 'Tu as additionné les deux angles connus. C\'est la première étape : cherche ensuite ce qui manque pour atteindre la somme des trois angles.' },
            { a: [x(180 - a), x(180 - b)], m: 'Tu n\'as retiré qu\'un seul angle de $180^\\circ$. Il faut retirer les deux angles connus.' },
            { a: x(360 - a - b), m: 'Tu es parti de $360^\\circ$ : c\'est un tour complet. La somme des angles d\'un triangle est celle d\'un angle plat.' },
            { a: x(Math.abs(a - b)), m: 'Tu as calculé la différence des deux angles. Utilise plutôt la somme des trois angles du triangle.' }
          ];
        case 'Périmètre d\'un triangle isocèle':
          return [
            { a: x(n + m), m: 'Tu as additionné deux longueurs. Un triangle a trois côtés : quelle est la longueur du troisième ?' },
            { a: x(n + 2 * m), m: 'Tu as compté deux fois la base. Les deux côtés égaux sont ceux qui partent du sommet principal.' },
            { a: x(n * m), m: 'Tu as multiplié les deux longueurs. Un périmètre se calcule en additionnant les trois côtés.' }
          ];
        case 'Périmètre d\'un triangle équilatéral':
          return [
            { a: x(n), m: 'C\'est la longueur d\'un seul côté. Le périmètre est la longueur du tour complet.' },
            { a: x(2 * n), m: 'Tu as compté deux côtés. Combien de côtés a un triangle ?' },
            { a: x(4 * n), m: 'Tu as multiplié par $4$ : c\'est le calcul pour un carré. Combien de côtés a un triangle ?' }
          ];
        case 'Triangle équilatéral : côté à partir du périmètre': {
          const v = +s.match(/mesure \$([\d{},]+)\$ cm/)[1].replace('{,}', '.');
          return [
            { a: x(v), m: 'C\'est le périmètre, donc la longueur des trois côtés réunis. On demande un seul côté.' },
            { a: x(3 * v), m: 'Tu as multiplié par $3$. Le périmètre est déjà la somme des trois côtés : un côté est plus court.' },
            { a: x(v / 2), m: 'Tu as divisé par $2$. En combien de côtés égaux le périmètre est-il partagé ?' },
            { a: x(v / 4), m: 'Tu as divisé par $4$ : c\'est le calcul pour un carré. Combien de côtés a un triangle ?' }
          ];
        }
        case 'Nature d\'un triangle d\'après ses côtés':
          return [
            { a: 'équilatéral', m: 'Un triangle équilatéral a ses trois côtés de même longueur. Compare les trois nombres de l\'énoncé.' },
            { a: 'isocèle (non équilatéral)', m: 'Cette réponse convient quand exactement deux des trois côtés ont la même longueur. Compare les trois nombres de l\'énoncé.' },
            { a: 'quelconque (aucun côté égal)', m: '« Quelconque » veut dire que les trois longueurs sont différentes. Relis bien les trois nombres.' }
          ];
        case 'Nature d\'un triangle d\'après ses angles':
          return [
            { a: NATURE.equi, m: 'Dans un triangle équilatéral, les trois angles ont la même mesure. As-tu calculé le troisième angle ?' },
            { a: NATURE.iso, m: 'Avec cette réponse, deux angles ont la même mesure, et aucun ne mesure $90^\\circ$. Vérifie avec les trois mesures.' },
            { a: NATURE.rect, m: 'Avec cette réponse, un angle mesure $90^\\circ$ et les deux autres sont différents. Vérifie avec les trois mesures.' },
            { a: NATURE.rectiso, m: 'Avec cette réponse, un angle mesure $90^\\circ$ et les deux autres sont égaux. Vérifie avec les trois mesures.' },
            { a: NATURE.quel, m: '« Quelconque » veut dire : trois angles différents et aucun angle droit. As-tu calculé le troisième angle ?' }
          ];
        case 'Angles d\'un triangle isocèle codé': {
          const [, S, t] = s.match(/Angle ([AB]) : (\d+) degrés/), v = +t;
          return S === 'B'
            ? [
              { a: x(v), m: 'C\'est la mesure de $\\widehat{B}$. D\'après le codage, avec quel autre angle est-il égal ?' },
              { a: x(180 - v), m: 'Tu n\'as retiré qu\'un seul angle de $180^\\circ$. Le triangle a un autre angle à la base.' },
              { a: x((180 - v) / 2), m: 'Tu as fait comme si $\\widehat{B}$ était l\'angle au sommet principal. Les côtés codés partent de $A$.' },
              { a: x(2 * v), m: 'C\'est la somme des deux angles à la base. Il reste à trouver le troisième angle.' }]
            : [
              { a: x(v), m: 'C\'est la mesure de $\\widehat{A}$, l\'angle au sommet principal. Les angles égaux sont les deux autres.' },
              { a: x(180 - v), m: 'C\'est la somme des deux angles à la base. On demande un seul de ces deux angles.' },
              { a: x(180 - 2 * v), m: 'Tu as retiré deux fois $\\widehat{A}$. Cet angle est seul de sa mesure : les angles égaux sont ceux de la base.' }];
        }
        case 'Angles d\'un triangle rectangle': case 'Triangle rectangle':
          return [
            { a: x(180 - a), m: 'Tu as retiré un seul angle de $180^\\circ$. Le triangle est rectangle : tu connais un deuxième angle.' },
            { a: x(90 + a), m: 'C\'est la somme de l\'angle droit et de l\'angle donné. Il reste à la comparer à $180^\\circ$.' },
            { a: '90', m: 'C\'est la mesure de l\'angle droit. Relis la question : quel sommet est demandé ?' },
            { a: x(a), m: 'C\'est l\'angle donné. Rien ne dit que les deux angles aigus sont égaux.' }
          ];
        case 'Triangle isocèle : angles à la base':
          return [
            { a: x(a), m: 'C\'est l\'angle au sommet principal. Les deux angles égaux sont les deux autres.' },
            { a: x(180 - a), m: 'C\'est la somme des deux angles à la base. On demande un seul de ces deux angles.' },
            { a: x(180 - 2 * a), m: 'Tu as retiré deux fois l\'angle donné. Il est au sommet principal : il ne compte qu\'une fois.' },
            { a: x(a / 2), m: 'Tu as partagé l\'angle donné en deux. Ce sont les deux angles à la base qui se partagent ce qui reste.' }
          ];
        case 'Triangle isocèle : angle au sommet principal': case 'Triangle isocèle':
          return [
            { a: x(a), m: 'C\'est la mesure d\'un angle à la base. On demande l\'angle au sommet principal.' },
            { a: x(180 - a), m: 'Tu as retiré un seul angle à la base. Le triangle isocèle en a deux, de même mesure.' },
            { a: x((180 - a) / 2), m: 'Tu as fait comme si l\'angle donné était au sommet principal. Fais un dessin et code les côtés égaux.' },
            { a: x(2 * a), m: 'C\'est la somme des deux angles à la base. Il reste à trouver le troisième angle.' }
          ];
        case 'Construire un triangle connaissant ses trois côtés': {
          const [, P, Q, R] = s.match(/triangle \$(.)(.)(.)\$/), [PQ, PR, QR] = N;
          return [
            { a: new RegExp(`centre ${P} et de rayon ${QR} cm`), m: `Le rayon $${QR}$ cm est la distance entre $${Q}$ et $${R}$. Le centre de cet arc doit donc être une extrémité de $[${Q}${R}]$.` },
            { a: new RegExp(`centre ${Q} et de rayon ${PR} cm`), m: `Le rayon $${PR}$ cm est la distance entre $${P}$ et $${R}$. Le centre de cet arc doit donc être une extrémité de $[${P}${R}]$.` },
            { a: new RegExp(`centre ${P} et de rayon ${PQ} cm`), m: `$${PQ}$ cm est la longueur du segment déjà tracé. Quelle distance connaît-on entre $${R}$ et chaque extrémité ?` }
          ];
        }
        case 'Peut-on construire ce triangle ?':
          return [
            { a: /^Oui/, m: 'Compare le plus grand côté à la somme des deux autres : les deux arcs de cercle se rejoignent-ils ?' },
            { a: /^Non/, m: 'Additionne les deux plus petites longueurs, puis compare leur somme à la plus grande.' }
          ];
        case 'Ces angles peuvent-ils être ceux d\'un triangle ?':
          return [{ a: [/^Oui/, /^Non/], m: 'Refais l\'addition des trois mesures, en commençant par les unités et sans oublier les retenues.' }];
        case 'Triangle constructible ?':
          return [
            { a: /^2\D/, m: 'Les deux petits côtés mesurent ensemble $5$ cm. Peuvent-ils rejoindre les deux bouts d\'un côté de $6$ cm ?' },
            { a: /^3\D/, m: 'Les deux petits côtés mesurent ensemble $7$ cm, exactement comme le grand. Le triangle serait aplati.' },
            { a: /^1\D/, m: 'Les deux petits côtés mesurent ensemble $6$ cm. Peuvent-ils rejoindre les deux bouts d\'un côté de $8$ cm ?' }
          ];
        case 'Inégalité triangulaire : longueur possible':
          return (q.options || []).map((c) => {
            const v = +c.replace(/\D/g, ''), g = Math.max(n, m, v), r = n + m + v - g;
            if (g < r) return null;
            return { a: c, m: g === r ? `Avec $${v}$ cm, le plus grand côté est égal à la somme des deux autres : les trois points sont alignés.` : `Avec $${v}$ cm, le plus grand côté est plus long que les deux autres réunis : ils sont trop courts pour se rejoindre.` };
          }).filter(Boolean);
        case 'Triangle isocèle et périmètre':
          return [
            { a: x(m - n), m: 'Tu as retiré un seul des deux côtés égaux. L\'autre côté qui part du sommet principal a la même longueur.' },
            { a: x((m - n) / 2), m: 'Tu as partagé en deux ce qui reste. Les deux côtés égaux partent du sommet principal : tu connais donc déjà deux côtés.' },
            { a: x(n), m: 'C\'est la longueur d\'un des deux côtés égaux. On demande la base, le côté en face du sommet principal.' },
            { a: x(2 * n), m: 'C\'est la longueur des deux côtés égaux réunis. Il reste à la comparer au périmètre.' }
          ];
        case 'Angles liés par une relation': {
          const k = /double/.test(s) ? 2 : /triple/.test(s) ? 3 : 4;
          return [
            { a: x(k * a), m: 'C\'est la mesure du deuxième angle. Il reste à trouver le troisième.' },
            { a: x((k + 1) * a), m: 'C\'est la somme des deux premiers angles. Il reste à trouver le troisième.' },
            { a: x(180 - k * a), m: 'Tu as retiré un seul angle de $180^\\circ$, le deuxième. Le premier compte aussi.' },
            { a: x(180 - a), m: 'Tu as retiré seulement le premier angle. Le deuxième compte aussi.' }
          ];
        }
        case 'Trouver l\'erreur : triangle isocèle':
          return [{ a: TOUS(3, q.answer), m: 'Fais le dessin et écris les longueurs dessus. Relis ensuite les lignes dans l\'ordre, et compare chacune au dessin.' }];
        case 'Corriger l\'erreur : triangle isocèle': {
          const f = s.match(/= (\d+)\$ cm/g), v = f && f[f.length - 1].match(/\d+/)[0];
          return [
            { a: v, m: 'C\'est le résultat du travail faux. Reprends les trois côtés un par un.' },
            { a: [x(n + m), x(n + 2 * m)].filter((t) => t !== v), m: 'Les deux côtés égaux partent du sommet principal. Écris la longueur de chacun des trois côtés, puis additionne.' }
          ];
        }
        case 'Triangle isocèle : angle au sommet et angles à la base': {
          const k = /autant/.test(s) ? 1 : +s.match(/\$(\d+)\$ fois/)[1];
          return [
            { a: x(k * 180 / (k + 2)), m: 'C\'est l\'angle au sommet principal. On demande un angle à la base.' },
            { a: x(180 / (k + 1)), m: 'Tu as compté une seule part pour la base. Un triangle isocèle a deux angles à la base.' },
            { a: x(180 / k), m: 'Tu as partagé $180^\\circ$ sans compter les angles à la base. Combien de parts y a-t-il en tout ?' },
            { a: x(2 * 180 / (k + 2)), m: 'Ce sont les deux angles à la base réunis. On demande un seul angle.' }
          ];
        }
        case 'Longueurs entières possibles d\'un côté': {
          const c = Math.abs(n - m);
          if (/Combien/.test(s)) return [{ a: x(n + m), m: 'C\'est la somme des deux longueurs données. On demande combien de longueurs conviennent : cherche la plus petite, puis la plus grande.' }];
          return /plus grande valeur/.test(s)
            ? [{ a: x(n + m), m: 'Avec cette longueur, les trois points sont alignés : le triangle est aplati.' }, { a: x(Math.max(n, m)), m: 'Le côté cherché peut être plus long que les deux autres. Jusqu\'où peut-il aller ?' }]
            : [{ a: x(c), m: 'Avec cette longueur, les trois points sont alignés : le triangle est aplati.' }, { a: '1', m: 'Avec $1$ cm, compare le plus grand côté à la somme des deux autres.' }, { a: x(Math.min(n, m)), m: 'Le côté cherché peut-il être plus court que les deux autres ? Fais des essais.' }];
        }
        case 'Médiatrices et cercle circonscrit': {
          const r = (n - m) / 2;
          return /la somme/.test(s)
            ? [{ a: x(2 * r), m: 'C\'est la somme de deux rayons seulement. Dans la somme demandée, combien y a-t-il de rayons ?' }, { a: x(r), m: 'C\'est la longueur d\'un seul rayon. On demande une somme.' }, { a: x(n), m: 'C\'est le périmètre donné. On demande une autre somme de longueurs.' }]
            : /diamètre/.test(s)
              ? [{ a: x(r), m: 'C\'est le rayon du cercle. On demande le diamètre.' }, { a: x(4 * r), m: 'Tu as doublé une fois de trop : deux rayons mis bout à bout donnent déjà le diamètre.' }, { a: x(n), m: 'C\'est le périmètre donné. Il contient deux rayons et un côté du triangle.' }]
              : [{ a: x(2 * r), m: 'C\'est la somme de deux rayons. Un triangle a trois côtés.' }, { a: x(r + p), m: 'Tu as compté un seul rayon. Deux côtés du triangle demandé sont des rayons.' }, { a: x(n), m: 'C\'est le périmètre du premier triangle. Le triangle demandé n\'a pas les mêmes côtés.' }];
        }
        case 'Triangle isocèle et angle extérieur': {
          const e = (180 - a) / 2;
          return [
            { a: x(e), m: 'C\'est un angle à la base. L\'angle demandé est de l\'autre côté, à l\'extérieur du triangle.' },
            { a: x(180 - a), m: 'C\'est la somme des deux angles à la base. Partage-la, puis regarde les trois points alignés.' },
            { a: x(180 - 2 * a), m: 'L\'angle donné est au sommet principal : les deux angles égaux sont les autres.' }
          ];
        }
        case 'Deux triangles imbriqués': {
          const [, P, Q] = s.match(/triangle \$(.)(.)/), adb = new RegExp(`\\{${P}.${Q}\\}\\$, en degr`).test(s);
          return adb
            ? [{ a: x(a + b), m: 'C\'est la somme des deux angles connus. Il reste à trouver le troisième angle du petit triangle.' }, { a: [x(180 - a), x(180 - b)], m: 'Tu as retiré un seul angle. Le petit triangle a deux angles connus.' }]
            : [{ a: x(180 - a - b), m: 'C\'est le troisième angle du petit triangle. L\'angle demandé est de l\'autre côté, le long de la même droite.' }, { a: [x(180 - a), x(180 - b)], m: 'Tu as retiré un seul angle. Commence par le troisième angle du petit triangle, qui a deux angles connus.' }];
        }
        case 'Triangle isocèle et équilatéral accolés':
          return [
            { a: '40', m: 'C\'est un angle à la base du triangle isocèle. Il reste à ajouter l\'angle du triangle équilatéral.' },
            { a: '60', m: 'C\'est l\'angle du triangle équilatéral. Il reste à ajouter celui du triangle isocèle.' },
            { a: '160', m: 'Tu as ajouté l\'angle $\\widehat{BCD}$ en entier. Son sommet est $C$, alors que l\'angle demandé a pour sommet $B$.' },
            { a: '140', m: 'As-tu ajouté les deux angles à la base du triangle isocèle ? Un seul des deux est en $B$.' }
          ];
        default: return [];
      }
    },

    familles_6G4() {
      return {
        1: [
          () => { // nature lue sur le codage, triangle penché
            const [R, S, U] = pts(3), k = pick(['rect', 'iso', 'equi', 'rectiso', 'quel']);
            const [a, b] = k === 'rect' ? [90, pick([rnd(26, 38), rnd(52, 64)])] : k === 'iso' ? cherche(() => { const s = pick([rnd(32, 48), rnd(70, 80), rnd(100, 116)]); return [s, (180 - s) / 2]; }, () => true) : k === 'equi' ? [60, 60] : k === 'rectiso' ? [90, 45] : pick([[74, 40], [48, 100], [38, 66]]);
            const P = tri(a, b, 150, penche()), [A, B, E] = P, co = { rect: [], iso: [[A, B, 1], [A, E, 1]], equi: [[A, B, 1], [A, E, 1], [B, E, 1]], rectiso: [[A, B, 1], [A, E, 1]], quel: [[A, B, 1], [A, E, 2], [B, E, 3]] }[k];
            const dr = a === 90, dit = `Triangle ${R}${S}${U} posé de travers.${dr ? ` Angle droit codé en ${R}.` : ' Aucun angle droit codé.'} ${{ rect: 'Aucun côté codé.', iso: `Même codage sur ${R}${S} et ${R}${U}.`, rectiso: `Même codage sur ${R}${S} et ${R}${U}.`, equi: 'Même codage sur les trois côtés.', quel: 'Trois codages différents sur les trois côtés.' }[k]}`;
            const M = {
              rect: 'Un triangle rectangle porte le codage de l\'angle droit, un petit carré. Le vois-tu sur la figure ? Et que disent les traits sur les côtés ?',
              iso: 'Avec cette réponse, exactement deux côtés portent le même codage, et il n\'y a pas de petit carré. Compare avec la figure.',
              equi: 'Pour un triangle équilatéral, les trois côtés portent le même codage. Compare les traits sur chaque côté.',
              rectiso: 'Avec cette réponse, il y a un petit carré et deux côtés de même codage. Vois-tu les deux sur la figure ?',
              quel: '« Quelconque » veut dire : aucun angle droit codé, et aucun côté de même codage qu\'un autre. Tourne la figure si elle te gêne.'
            };
            return qcm({
              title: 'Un triangle posé de travers', skill: 'Reconnaître un triangle particulier à son codage',
              statement: `Voici un triangle avec son codage.${fig(dit, polygone(P, BLEU) + (dr ? droit(A, B, E, V) : '') + co.map(([X, Y, n]) => code(X, Y, n, V)).join('') + noms(P, [R, S, U]))}D'après ce codage, quelle est la nature du triangle $${R}${S}${U}$ ?`,
              bon: NATURE[k], faux: melange(Object.keys(NATURE).filter((x) => x !== k)).map((x) => [NATURE[x], M[x]]),
              hint1: 'Ne regarde pas si le triangle est penché. Regarde les petits traits sur les côtés et le petit carré dans un angle.', hint2: 'Un petit carré indique un angle droit. Des côtés qui portent le même nombre de traits ont la même longueur.',
              solution: {
                rect: `Le petit carré indique un angle droit en $${R}$. Aucun codage n'indique de côtés égaux.`, iso: `Les côtés $[${R}${S}]$ et $[${R}${U}]$ portent le même codage : ils ont la même longueur. Aucun angle droit n'est codé.`,
                equi: 'Les trois côtés portent le même codage : ils ont la même longueur.', rectiso: `Le petit carré indique un angle droit en $${R}$. Les côtés $[${R}${S}]$ et $[${R}${U}]$ portent le même codage : ils ont la même longueur.`,
                quel: 'Les trois côtés portent des codages différents : ils n\'ont pas la même longueur. Aucun angle droit n\'est codé.'
              }[k] + `\n\nLe triangle est **${NATURE[k]}**.`
            });
          },
          () => { // sommet principal bien placé : quels angles sont égaux ?
            const N = pts(3), i = rnd(0, 2), S = N[i], [X, Y] = N.filter((_, j) => j !== i), t = N.join(''), v = pick(['nom', 'nom', 'longueurs', 'base', 'codage']);
            const a = pick([rnd(34, 48), rnd(74, 80), rnd(96, 110)]), Q = tri(a, (180 - a) / 2, 150, penche()), paire = (u, w) => `$${h(u)}$ et $${h(w)}$`;
            const donnee = { nom: `Le triangle $${t}$ est isocèle en $${S}$, et il n'est pas équilatéral.`, longueurs: `Dans le triangle $${t}$, $${S}${X} = ${S}${Y}$. Ce triangle n'est pas équilatéral.`, base: `Le triangle $${t}$ est isocèle et sa base est $[${X}${Y}]$. Il n'est pas équilatéral.`, codage: `Voici un triangle isocèle avec son codage.${fig(`Triangle ${t} posé de travers. Même codage sur ${S}${X} et ${S}${Y}.`, polygone(Q, BLEU) + code(Q[0], Q[1], 1, V) + code(Q[0], Q[2], 1, V) + noms(Q, [S, X, Y]))}` }[v];
            const M = 'En quel point se rejoignent les deux côtés de même longueur ? C\'est le sommet principal : son angle n\'est pas l\'un des deux angles égaux.';
            return qcm({
              title: 'Les deux angles égaux', skill: 'Repérer le sommet principal et la base d\'un triangle isocèle',
              statement: `${donnee}${v === 'codage' ? '' : ' '}Quels sont les deux angles de même mesure ?`,
              bon: paire(...[X, Y].sort()), faux: [[paire(...[S, X].sort()), M], [paire(...[S, Y].sort()), M], ['Les trois angles ont la même mesure', 'C\'est vrai pour un triangle équilatéral seulement. Ici, deux côtés seulement ont la même longueur.']],
              hint1: 'Trace le triangle à main levée et code les deux côtés égaux.', hint2: 'Les angles égaux sont aux deux extrémités de la base, le côté en face du sommet principal.',
              solution: `Les deux côtés égaux sont $[${S}${X}]$ et $[${S}${Y}]$. Ils se rejoignent en $${S}$, le sommet principal.\n\nLa base est donc $[${X}${Y}]$. Les angles à la base ont la même mesure : $${h(X)} = ${h(Y)}$.`
            });
          },
          () => { // deux angles lus sur la figure, l'angle droit parfois donné par son seul codage
            const N = pts(3), dr = Math.random() < 0.5, [a, b] = dr ? [90, rnd(34, 56, [45])] : cherche(() => [rnd(34, 108), rnd(34, 80)], ([x, y]) => { const z = 180 - x - y; return z >= 34 && x !== y && z !== x && z !== y && [x, y, z].every((u) => Math.abs(u - 90) > 4); }), c = 180 - a - b;
            const P = tri(a, b, 170, penche());
            return exo({
              title: 'Angles lus sur une figure', skill: 'Calculer un angle à partir d\'une figure codée',
              statement: `Voici le triangle $${N.join('')}$.${fig(`Triangle ${N.join('')} posé de travers. ${dr ? `Angle droit codé en ${N[0]}` : `Angle en ${N[0]} : ${a}°`}. Angle en ${N[1]} : ${b}°. Angle en ${N[2]} : point d'interrogation.`, polygone(P, BLEU) + (dr ? droit(P[0], P[1], P[2], V) : arc(P, 0, `${a}°`)) + arc(P, 1, `${b}°`) + arc(P, 2, '?') + noms(P, N))}Calculer la mesure de l'angle $${h(N[2])}$, en degrés, sans la mesurer.`, answer: String(c),
              hint1: dr ? 'Deux angles sont connus : l\'un est écrit, l\'autre est codé.' : 'Quelle est la somme des trois angles d\'un triangle ?', hint2: dr ? 'Un petit carré indique un angle de $90^\\circ$.' : `Commence par $${a} + ${b}$.`,
              solution: `${dr ? `Le petit carré indique un angle droit : $${h(N[0])} = 90^\\circ$.` : `On connaît $${h(N[0])} = ${a}^\\circ$ et $${h(N[1])} = ${b}^\\circ$.`}\n\nLa somme des trois angles vaut $180^\\circ$. Or $${a} + ${b} = ${a + b}$ et $180 - ${a + b} = ${c}$.\n\nDonc $${h(N[2])} = ${c}^\\circ$.`,
              fautes: [{ a: String(a + b), m: 'C\'est la somme des deux angles connus. Il reste à trouver ce qui manque pour faire $180^\\circ$.' }].concat(dr ? [{ a: String(180 - b), m: 'As-tu vu le petit carré sur la figure ? Lui aussi donne la mesure d\'un angle.' }, { a: String(b), m: 'C\'est l\'angle écrit sur la figure. Les deux angles aigus d\'un triangle rectangle ne sont pas toujours égaux.' }] : [{ a: [String(180 - a), String(180 - b)], m: 'Tu n\'as retiré qu\'un seul angle de $180^\\circ$. Deux angles sont écrits sur la figure.' }])
            });
          }
        ],
        2: [
          () => { // constructions à remettre dans l'ordre
            const [R, S, U] = pts(3), [x, y, z] = cherche(() => [rnd(6, 10), rnd(4, 9), rnd(4, 9)], ([a, b, c]) => new Set([a, b, c]).size === 3 && Math.max(a, b, c) < a + b + c - Math.max(a, b, c)), a = 5 * rnd(6, 14), b = cherche(() => 5 * rnd(6, 14), (t) => t !== a && a + t < 145), O = 'O';
            const [but, etapes, retenir] = pick([
              [`le triangle $${R}${S}${U}$ tel que $${R}${S} = ${x}$ cm, $${R}${U} = ${y}$ cm et $${S}${U} = ${z}$ cm`,
                [`Tracer le segment $[${R}${S}]$ de $${x}$ cm.`, `Tracer un premier arc, de centre $${R}$ et de rayon $${y}$ cm.`, `Tracer un deuxième arc, de centre $${S}$ et de rayon $${z}$ cm, qui coupe le premier.`, `Nommer $${U}$ le point où les deux arcs se coupent.`, `Relier $${U}$ à $${R}$ et à $${S}$.`], 'Trois longueurs : un côté, puis deux arcs de cercle.'],
              [`le triangle $${R}${S}${U}$ tel que $${R}${S} = ${x}$ cm, $${R}${U} = ${y}$ cm et $${h(R)} = ${a}^\\circ$`,
                [`Tracer le segment $[${R}${S}]$ de $${x}$ cm.`, `Au rapporteur, tracer une demi-droite d'origine $${R}$ qui fait un angle de $${a}^\\circ$ avec $[${R}${S}]$.`, `Sur cette demi-droite, placer $${U}$ à $${y}$ cm de $${R}$.`, `Tracer le segment $[${S}${U}]$.`], 'Deux longueurs et l\'angle entre ces côtés : un côté, l\'angle, puis la deuxième longueur.'],
              [`le triangle $${R}${S}${U}$ tel que $${R}${S} = ${x}$ cm, $${h(R)} = ${a}^\\circ$ et $${h(S)} = ${b}^\\circ$`,
                [`Tracer le segment $[${R}${S}]$ de $${x}$ cm.`, `Tracer une première demi-droite, d'origine $${R}$, qui fait un angle de $${a}^\\circ$ avec $[${R}${S}]$.`, `Tracer une deuxième demi-droite, d'origine $${S}$, qui fait un angle de $${b}^\\circ$ avec $[${S}${R}]$ et qui coupe la première.`, `Nommer $${U}$ le point où les deux demi-droites se coupent.`], 'Une longueur et deux angles : un côté, puis un angle à chaque extrémité.'],
              [`le cercle circonscrit à un triangle $${R}${S}${U}$`,
                [`Tracer un triangle $${R}${S}${U}$.`, `Construire une première médiatrice, celle de $[${R}${S}]$.`, `Construire une deuxième médiatrice, celle de $[${S}${U}]$, qui coupe la première.`, `Nommer $${O}$ le point où les deux médiatrices se coupent.`, `Placer la pointe du compas en $${O}$ et l'ouvrir jusqu'à $${R}$.`, `Tracer le cercle : il passe aussi par $${S}$ et par $${U}$.`], 'Cercle circonscrit : deux médiatrices donnent le centre.']
            ]);
            return ordre({ titre: 'Une construction dans le désordre', competence: 'Écrire un programme de construction', sujet: `On veut construire ${but}. Les étapes sont mélangées.`, etapes, retenir, indice: 'Une étape ne peut utiliser que des points déjà placés et des traits déjà tracés.' });
          },
          () => { // choisir la construction d'après les données
            const [R, S, U] = pts(3), l = rnd(6, 10), m = rnd(4, 9, [l]), n = cherche(() => rnd(4, 9), (t) => t !== l && t !== m && t < l + m && l < t + m && m < l + t), a = 5 * rnd(5, 15), b = 5 * rnd(5, 15, [a / 5]), g = cherche(() => rnd(4, 9), (t) => 2 * t > l && t !== l), tr = `$${R}${S}${U}$`;
            const X = {
              arcs: [`deux arcs de cercle, un de centre $${R}$ et un de centre $${S}$`, `Pour tracer ces deux arcs, il faut deux rayons : $${R}${U}$ et $${S}${U}$. Les données permettent-elles de connaître les deux ?`],
              angLong: [`un angle en $${R}$ au rapporteur, puis la longueur $${R}${U}$ sur le côté de cet angle`, `Ce tracé demande deux mesures : l'angle $${h(R)}$ et la longueur $${R}${U}$. Les connaît-on toutes les deux ?`],
              deuxAng: [`un angle en $${R}$ et un angle en $${S}$, au rapporteur`, `Ce tracé demande les angles $${h(R)}$ et $${h(S)}$. Les données permettent-elles de connaître les deux ?`],
              equerre: [`la perpendiculaire à $[${R}${S}]$ passant par $${R}$, puis la longueur $${R}${U}$ sur cette perpendiculaire`, `Cette perpendiculaire donne un angle droit en $${R}$. L'énoncé dit-il que le triangle est rectangle en $${R}$ ?`]
            };
            const [k, d, pq] = pick([
              ['arcs', `$${R}${S} = ${l}$ cm, $${R}${U} = ${m}$ cm et $${S}${U} = ${n}$ cm`, `On connaît les distances de $${U}$ à $${R}$ et à $${S}$ : chacune donne un cercle.`],
              ['arcs', `${tr} est isocèle en $${U}$, $${R}${S} = ${l}$ cm et $${R}${U} = ${g}$ cm`, `Le triangle est isocèle en $${U}$, donc $${S}${U} = ${R}${U} = ${g}$ cm. On connaît les distances de $${U}$ à $${R}$ et à $${S}$ : chacune donne un cercle.`],
              ['angLong', `$${R}${S} = ${l}$ cm, $${R}${U} = ${m}$ cm et $${h(R)} = ${a}^\\circ$`, `L'angle $${h(R)}$ donne la direction de $${U}$ à partir de $${R}$. La longueur $${R}${U}$ dit où s'arrêter.`],
              ['deuxAng', `$${R}${S} = ${l}$ cm, $${h(R)} = ${a}^\\circ$ et $${h(S)} = ${b}^\\circ$`, `Chaque angle donne une demi-droite. $${U}$ est le point où elles se coupent.`],
              ['deuxAng', `${tr} est isocèle en $${U}$, $${R}${S} = ${l}$ cm et $${h(R)} = ${a}^\\circ$`, `Le triangle est isocèle en $${U}$ : les angles à la base sont égaux, donc $${h(S)} = ${h(R)} = ${a}^\\circ$. $${U}$ est le point où les deux demi-droites se coupent.`],
              ['equerre', `${tr} est rectangle en $${R}$, $${R}${S} = ${l}$ cm et $${R}${U} = ${m}$ cm`, `L'angle droit en $${R}$ se trace à l'équerre. La longueur $${R}${U}$ dit où s'arrêter.`]
            ]);
            return qcm({
              title: 'Quel tracé pour placer le troisième sommet ?', skill: 'Choisir une construction d\'après les données',
              statement: `On veut construire le triangle ${tr} avec ces données : ${d}.\n\nLe segment $[${R}${S}]$ est déjà tracé. Quel tracé permet de placer le point $${U}$ ?`, bon: X[k][0],
              faux: Object.keys(X).filter((t) => t !== k && !(k === 'equerre' && t === 'angLong')).map((t) => X[t]).concat([[`la médiatrice de $[${R}${S}]$, puis la longueur $${l}$ cm sur cette médiatrice`, `$${l}$ cm est la longueur du segment déjà tracé, pas la distance d'un point de la médiatrice au segment.`]]),
              hint1: `Que sait-on sur $${U}$ : ses distances à $${R}$ et à $${S}$, ou des angles ?`, hint2: `Fais un dessin à main levée et écris les données dessus${/isocèle/.test(d) ? ', sans oublier ce que « isocèle » ajoute' : ''}.`,
              solution: `${pq}\n\nOn trace donc ${X[k][0]}.`
            });
          },
          () => { // objets : échelle, câble, toit, escabeau
            const k = pick(['echelle', 'cable', 'toit', 'escabeau']), sol = (x1, x2, y) => L(x1, y, x2, y, { w: 2.4 });
            const a = { echelle: rnd(62, 72), cable: rnd(28, 58, [45]), toit: rnd(24, 52, [36, 45]), escabeau: 2 * rnd(12, 24) }[k], dr = k === 'echelle' || k === 'cable', rs = dr ? 90 - a : k === 'toit' ? 180 - 2 * a : (180 - a) / 2;
            const base = k === 'escabeau' ? (180 - a) / 2 : a;
            let P, d;
            if (dr) { const s = k === 'echelle' ? a : 90 - a, l = 150; P = [[0, 0], [-l * Math.cos(s * Math.PI / 180), 0], [0, -l * sin(s)]]; d = sol(P[1][0] - 26, 30, 0) + L(0, 0, 0, P[2][1] - (k === 'echelle' ? 18 : 0), { w: 2.4 }) + trait(P[1], P[2], { c: C.bleu, w: 4 }) + droit(P[0], P[1], P[2], V) + (k === 'echelle' ? angle(P[1], P[0], P[2], `${a}°`, V) + angle(P[2], P[1], P[0], '?', { ...V, r: 44 }) : angle(P[2], P[1], P[0], `${a}°`, { ...V, r: 30 }) + angle(P[1], P[0], P[2], '?', V)); } else {
              const w = k === 'toit' ? 105 : 48 + (a - 24) * 1.2, H = w * Math.tan(base * Math.PI / 180); P = [[0, -H], [-w, 0], [w, 0]];
              d = (k === 'toit' ? polygone(P, BLEU) + L(-w, 0, -w, 34) + L(w, 0, w, 34) + sol(-w - 16, w + 16, 34) : sol(-w - 26, w + 26, 0) + trait(P[0], P[1], { c: C.bleu, w: 4 }) + trait(P[0], P[2], { c: C.bleu, w: 4 })) + code(P[0], P[1], 1, V) + code(P[0], P[2], 1, V)
                + (k === 'toit' ? angle(P[1], P[0], P[2], `${a}°`, V) + angle(P[0], P[1], P[2], '?', V) : angle(P[0], P[1], P[2], `${a}°`, { ...V, r: 46 }) + angle(P[1], P[0], P[2], '?', { ...V, r: 18 }));
            }
            const [t, dit, but] = {
              echelle: [`Une échelle est appuyée contre un mur vertical. Le sol est horizontal. L'échelle fait un angle de $${a}^\\circ$ avec le sol.`, `Un mur et le sol forment un angle droit codé. Une échelle va du sol au mur. Angle entre l'échelle et le sol : ${a}°. Angle entre l'échelle et le mur : point d'interrogation.`, 'l\'échelle et le mur'],
              cable: [`Un mât vertical est tenu par un câble bien tendu, fixé à son sommet et au sol. Le sol est horizontal. Le câble fait un angle de $${a}^\\circ$ avec le mât.`, `Un mât et le sol forment un angle droit codé. Un câble va du sol au sommet du mât. Angle entre le câble et le mât : ${a}°. Angle entre le câble et le sol : point d'interrogation.`, 'le câble et le sol'],
              toit: [`Vue de face, une maison a un toit dont les deux pentes ont la même longueur. Chaque pente fait un angle de $${a}^\\circ$ avec le plancher du grenier.`, `Maison vue de face : le toit et le plancher du grenier forment un triangle. Les deux pentes portent le même codage. Angle entre une pente et le plancher : ${a}°. Angle entre les deux pentes, en haut : point d'interrogation.`, 'les deux pentes, tout en haut du toit'],
              escabeau: [`Un escabeau est ouvert sur un sol horizontal. Vus de côté, ses deux montants ont la même longueur. Ils font entre eux un angle de $${a}^\\circ$.`, `Un escabeau vu de côté forme un triangle avec le sol. Ses deux montants portent le même codage. Angle entre les deux montants, en haut : ${a}°. Angle entre un montant et le sol : point d'interrogation.`, 'un montant et le sol']
            }[k];
            return exo({
              title: 'Un triangle caché dans un objet', skill: 'Utiliser la somme des angles dans une situation réelle',
              statement: `${t}${fig(dit, d)}Combien mesure l'angle entre ${but}, en degrés ?`, answer: rep(rs),
              hint1: dr ? 'L\'objet, le sol et la partie verticale forment un triangle. Quel est son angle droit ?' : 'Deux côtés du triangle ont la même longueur. Quels sont ses deux angles égaux ?', hint2: 'La somme des trois angles vaut $180^\\circ$.',
              solution: dr ? `${k === 'echelle' ? 'Le mur est vertical' : 'Le mât est vertical'} et le sol est horizontal : ils forment un angle droit. Le triangle est rectangle.\n\nSes deux angles aigus ont pour somme $90^\\circ$. Or $90 - ${a} = ${rs}$.\n\nL'angle cherché mesure $${rs}^\\circ$.`
                : k === 'toit' ? `Les deux pentes ont la même longueur : le triangle est isocèle. Ses deux angles à la base mesurent $${a}^\\circ$.\n\n$${a} + ${a} = ${2 * a}$ et $180 - ${2 * a} = ${rs}$.\n\nLes deux pentes font un angle de $${rs}^\\circ$.` : `Les deux montants ont la même longueur : le triangle est isocèle. Son angle au sommet principal mesure $${a}^\\circ$.\n\n$180 - ${a} = ${180 - a}$. Les deux angles à la base sont égaux : $${180 - a} \\div 2 = ${rs}$.\n\nUn montant fait un angle de $${rs}^\\circ$ avec le sol.`,
              fautes: dr ? [{ a: String(180 - a), m: 'Tu as retiré un seul angle de $180^\\circ$. Que forment le sol et la partie verticale ?' }, { a: String(a), m: 'C\'est l\'angle donné. L\'angle demandé est à l\'autre bout.' }, { a: String(90 + a), m: 'C\'est la somme de l\'angle droit et de l\'angle donné. Il reste à trouver le troisième angle.' }]
                : k === 'toit' ? [{ a: String(180 - a), m: 'Tu as retiré un seul angle. Les deux pentes ont la même longueur : que sait-on de l\'autre angle, en bas ?' }, { a: rep((180 - a) / 2), m: 'Tu as fait comme si l\'angle donné était en haut. Il est en bas, entre une pente et le plancher.' }, { a: String(2 * a), m: 'C\'est la somme des deux angles du bas. Il reste à trouver celui du haut.' }]
                  : [{ a: String(180 - a), m: 'C\'est la somme des deux angles du bas. On demande un seul de ces angles.' }, { a: String(180 - 2 * a), m: 'Tu as retiré deux fois l\'angle du haut. Ce sont les deux angles du bas qui sont égaux.' }, { a: rep(90 - a), m: 'L\'escabeau et le sol ne forment pas d\'angle droit. Utilise plutôt les deux montants de même longueur.' }]
            });
          }
        ],
        3: [
          () => { // une mesure lue sur la mauvaise graduation
            const N = pts(3), p = prenom(), [v, i] = cherche(() => { const a = rnd(22, 130), b = rnd(22, 130); return [[a, b, 180 - a - b], rnd(0, 2)]; }, ([w, j]) => w[2] >= 22 && new Set(w).size === 3 && w.every((x) => Math.abs(x - 90) > 12) && (Math.max(...w) < 90 || Math.random() < 0.7));
            const lu = v.map((x, j) => (j === i ? 180 - x : x)), j = [0, 1, 2].filter((x) => x !== i);
            return exo({
              title: 'Une mesure lue sur la mauvaise graduation', skill: 'Contrôler des mesures avec la somme des angles',
              statement: `${p.nom} mesure au rapporteur les trois angles d'un triangle et note : $${h(N[0])} = ${lu[0]}^\\circ$, $${h(N[1])} = ${lu[1]}^\\circ$ et $${h(N[2])} = ${lu[2]}^\\circ$.\n\nUn seul de ces trois angles a été lu sur la mauvaise graduation du rapporteur. Quelle est la vraie mesure de cet angle, en degrés ?`, answer: String(v[i]),
              hint1: 'Avec les vraies mesures, combien doit-on trouver en additionnant les trois angles ?', hint2: 'Les deux graduations d\'un rapporteur donnent deux nombres dont la somme est $180$. Corrige un angle à la fois, et refais la somme.',
              solution: `On trouve $${lu[0]} + ${lu[1]} + ${lu[2]} = ${lu[0] + lu[1] + lu[2]}$, et non $180$. Sur l'autre graduation, un angle noté $${lu[i]}^\\circ$ se lit $180 - ${lu[i]} = ${v[i]}$, soit $${v[i]}^\\circ$.\n\nOn corrige un angle à la fois :\n${[0, 1, 2].map((x) => { const w = lu.map((y, z) => (z === x ? 180 - y : y)), t = w[0] + w[1] + w[2]; return `• $${h(N[x])}$ corrigé : $${w.join(' + ')} = ${t}$${t === 180 ? ', cela convient' : ''}.`; }).join('\n')}\n\nL'angle mal lu est $${h(N[i])}$ : il mesure $${v[i]}^\\circ$.`,
              fautes: [{ a: String(lu[i]), m: 'Cette mesure est écrite dans l\'énoncé. On demande ce qu\'il fallait lire sur l\'autre graduation.' }, { a: j.map((x) => String(lu[x])), m: 'Cette mesure est écrite dans l\'énoncé. On demande ce qu\'il fallait lire sur l\'autre graduation.' }, { a: j.map((x) => String(180 - lu[x])), m: 'Remplace l\'angle correspondant par ta réponse et additionne les trois mesures : trouves-tu $180$ ?' }]
            });
          },
          () => { // triangles possibles ou impossibles
            const o1 = rnd(92, 130), o2 = Math.random() < 0.5 ? rnd(92, 110) : rnd(20, 175 - o1), r1 = pick([rnd(20, 80), rnd(92, 130)]), b1 = pick([rnd(20, 85), rnd(91, 120)]), s1 = pick([rnd(100, 160), rnd(20, 80)]);
            const [x, y] = cherche(() => [rnd(3, 9), rnd(3, 9)], ([u, v]) => u !== v), z = pick([x + y, x + y + rnd(1, 4), x + y - 1, x + y - 1]);
            const pool = [
              [{ t: `Un triangle avec un angle de $${o1}^\\circ$ et un angle de $${o2}^\\circ$.`, v: o1 + o2 < 180, p: o1 + o2 < 180 ? `$${o1} + ${o2} = ${o1 + o2}$ : il reste $${180 - o1 - o2}^\\circ$ pour le troisième angle.` : `$${o1} + ${o2} = ${o1 + o2}$ : la somme dépasse déjà $180^\\circ$.` }],
              [{ t: `Un triangle rectangle avec un angle de $${r1}^\\circ$.`, v: r1 < 90, p: r1 < 90 ? `Il reste $180 - 90 - ${r1} = ${90 - r1}$ degrés pour le troisième angle.` : `$90 + ${r1} = ${90 + r1}$ : la somme dépasse déjà $180^\\circ$.` }],
              [{ t: `Un triangle isocèle dont chaque angle à la base mesure $${b1}^\\circ$.`, v: b1 < 90, p: b1 < 90 ? `$2 \\times ${b1} = ${2 * b1}$ : il reste $${180 - 2 * b1}^\\circ$ pour le sommet principal.` : `$2 \\times ${b1} = ${2 * b1}$ : la somme dépasse déjà $180^\\circ$.` }, { t: `Un triangle isocèle dont l'angle au sommet principal mesure $${s1}^\\circ$.`, v: true, p: `Il reste $${180 - s1}^\\circ$ à partager entre les deux angles à la base.` }],
              [{ t: `Un triangle dont les côtés mesurent $${x}$ cm, $${y}$ cm et $${z}$ cm.`, v: z < x + y, p: z < x + y ? `Le plus grand côté est ${z >= Math.max(x, y) ? `$${z}$ cm, et $${z} < ${x} + ${y}$` : 'plus petit que la somme des deux autres'}.` : z === x + y ? `$${x} + ${y} = ${z}$ : le triangle est aplati.` : `$${x} + ${y} = ${x + y}$ et $${x + y} < ${z}$ : les deux petits côtés sont trop courts.` }],
              [{ t: 'Un triangle à la fois rectangle et isocèle.', v: true, p: 'Ses angles mesurent $90^\\circ$, $45^\\circ$ et $45^\\circ$.' }, { t: 'Un triangle à la fois rectangle et équilatéral.', v: false, p: 'Les angles d\'un triangle équilatéral mesurent tous $60^\\circ$.' }, { t: 'Un triangle isocèle avec un seul angle de $60^\\circ$.', v: false, p: 'Si un angle d\'un triangle isocèle mesure $60^\\circ$, les deux autres aussi : ses trois angles sont égaux.' }]
            ];
            const l = cherche(() => melange(pool.map((c) => pick(c))), (c) => c.some((e) => e.v) && c.some((e) => !e.v));
            return multi({ titre: 'Triangles possibles ou impossibles', competence: 'Savoir si un triangle existe', sujet: 'On cherche les triangles que l\'on peut vraiment construire. Un triangle aplati ne compte pas.', question: 'Quels triangles peut-on construire ?', propositions: l, indice: 'Pour des angles, regarde ce qu\'il reste pour arriver à $180^\\circ$. Pour des longueurs, compare la plus grande à la somme des deux autres.', indice2: 'Un angle peut être donné sans son nombre : « rectangle » donne un angle de $90^\\circ$, « isocèle » donne deux angles égaux.' });
          },
          () => { // deux longueurs, triangle isocèle : quel côté est répété ?
            const seul = Math.random() < 0.6, [a, b] = cherche(() => [rnd(3, 11), rnd(5, 20)], ([x, y]) => (seul ? 2 * x <= y && y <= 3 * x + 1 : x < y && y < 2 * x)), r = seul ? 2 * b + a : 2 * a + b, p = prenom();
            return exo({
              title: 'Isocèle avec deux longueurs connues', skill: 'Étudier deux cas et contrôler que le triangle existe',
              statement: `Avec des baguettes, ${p.nom} forme un triangle isocèle, non aplati. Un côté mesure $${a}$ cm et un autre mesure $${b}$ cm. La longueur du troisième côté n'est pas donnée.\n\nQuel est le plus petit périmètre possible de ce triangle, en cm ?`, answer: String(r),
              hint1: 'Deux côtés ont la même longueur. Quelles sont les deux possibilités pour le troisième côté ?', hint2: 'Pour chaque possibilité, compare le plus grand côté à la somme des deux autres.',
              solution: `Le troisième côté mesure $${a}$ cm ou $${b}$ cm.\n\n• Côtés $${a}$, $${a}$ et $${b}$ cm : $${a} + ${a} = ${2 * a}$ et ${2 * a > b ? `$${b} < ${2 * a}$. Ce triangle existe, son périmètre est $${2 * a} + ${b} = ${2 * a + b}$ cm.` : 2 * a === b ? 'c\'est la longueur du plus grand côté. Ce triangle est aplati.' : `$${2 * a} < ${b}$. Ce triangle n'existe pas.`}\n• Côtés $${b}$, $${b}$ et $${a}$ cm : $${b} < ${b} + ${a}$. Ce triangle existe, son périmètre est $${2 * b} + ${a} = ${2 * b + a}$ cm.\n\nLe plus petit périmètre possible est $${r}$ cm.`,
              fautes: [{ a: String(seul ? 2 * a + b : 2 * b + a), m: seul ? `Tu as pris deux côtés de $${a}$ cm. Compare le plus grand côté à la somme des deux autres : ce triangle existe-t-il ?` : `Tu as pris deux côtés de $${b}$ cm. As-tu étudié aussi l'autre possibilité ?` }, { a: String(a + b), m: 'Tu as additionné deux côtés. Un triangle en a trois.' }]
            });
          },
          () => { // centre du cercle circonscrit sur un quadrillage
            const u = 30, nx = 9, ny = 8, dans = ([x, y]) => x >= 0 && y >= 0 && x <= nx && y <= ny, N = pts(3);
            const { S, l, pq } = cherche(() => {
              const pq = pick([[2, 1], [3, 1], [3, 2], [4, 1]]), O = [rnd(2, 7), rnd(2, 6)], S = tire(autour(...pq), 3).map(([x, y]) => [O[0] + x, O[1] + y]);
              const e = (X) => new Set(S.map((s) => d2(X, s))).size, libres = [];
              for (let x = 1; x < nx; x++) for (let y = 1; y < ny; y++) if (S.every((s) => d2([x, y], s) > 0) && d2([x, y], O) > 0) libres.push([x, y]);
              const c = centre(S), pres = (X) => d2(X, c), M = libres.filter((X) => e(X) === 2).sort((a, b) => pres(a) - pres(b)).slice(0, 6), Z = libres.filter((X) => e(X) === 3).sort((a, b) => pres(a) - pres(b)).slice(0, 5);
              const autres = tire(M, 2).concat(tire(Z, 2));
              return { S, l: melange([O].concat(autres).map((X, i) => ({ X, ok: i === 0 }))), pq };
            }, ({ S: [A, B, E], l }) => [A, B, E].every(dans) && l.length === 5 && Math.abs((B[0] - A[0]) * (E[1] - A[1]) - (B[1] - A[1]) * (E[0] - A[0])) >= 5 && new Set(l.map(({ X }) => X.join())).size === 5);
            const n = l.findIndex((e) => e.ok) + 1, px = (X) => [X[0] * u, X[1] * u], cx = (k) => `$${k}$ ${k > 1 ? 'carreaux' : 'carreau'}`, ici = ([x, y]) => `(${x} ; ${ny - y})`;
            let g = ''; for (let i = 0; i <= nx; i++) g += L(i * u, 0, i * u, ny * u, { c: C.gris, w: 0.6 }); for (let j = 0; j <= ny; j++) g += L(0, j * u, nx * u, j * u, { c: C.gris, w: 0.6 });
            const Q = S.map(px);
            return exo({
              title: 'Trouver le centre du cercle circonscrit', skill: 'Reconnaître un point à égale distance des trois sommets',
              statement: `Un seul des points numérotés est le centre du cercle circonscrit au triangle $${N.join('')}$. Quel est son numéro ?${fig(`Quadrillage. On compte les carreaux depuis le coin en bas à gauche : vers la droite, puis vers le haut. Sommets : ${N.map((s, i) => `${s} ${ici(S[i])}`).join(', ')}. Points numérotés : ${l.map(({ X }, i) => `${i + 1} ${ici(X)}`).join(', ')}.`, g + polygone(Q, Object.assign({}, BLEU, { f: 0.12 })) + Q.map((s) => point(s)).join('') + Q.map((s, i) => nom(s, N[i], centre(Q), { h: 1 })).join('') + l.map(({ X }, i) => pion(X, u, i + 1)).join(''))}`, answer: String(n),
              hint1: 'Le centre du cercle circonscrit est à la même distance des trois sommets.', hint2: 'Pour chaque point, compte les carreaux pour aller vers chaque sommet : tant à l\'horizontale, tant à la verticale. Il peut être en dehors du triangle.',
              solution: `Le centre est à égale distance de $${N[0]}$, de $${N[1]}$ et de $${N[2]}$.\n\nÀ partir du point $${n}$, on rejoint chaque sommet en avançant de ${cx(pq[0])} dans un sens et de ${cx(pq[1])} dans l'autre. Les trois distances sont donc égales. Ce n'est vrai pour aucun autre point numéroté.\n\nLe centre du cercle circonscrit est le point $${n}$.`,
              fautes: [{ a: TOUS(5, n), m: 'Ce point n\'est pas à la même distance des trois sommets. Compte les carreaux pour aller vers chacun d\'eux, ou ouvre un compas.' }]
            });
          }
        ],
        4: [
          () => { // un angle connu, sans dire lequel
            const x = cherche(() => pick([rnd(12, 44), rnd(12, 44), rnd(31, 43), rnd(46, 58), rnd(62, 84)]) * 2 / 2, (t) => t % 2 === 0), grand = Math.random() < 0.5, y = 180 - 2 * x, r = grand ? Math.max(x, y) : Math.min(x, y), z = (180 - x) / 2;
            return exo({
              title: 'Un angle connu, mais lequel ?', skill: 'Étudier tous les cas d\'une figure',
              statement: `Un triangle isocèle a un angle de ${D(x)}. On ne sait pas si cet angle est au sommet principal ou à la base.\n\nQuelle est la plus ${grand ? 'grande' : 'petite'} mesure possible de l'angle au sommet principal, en degrés ?`, answer: String(r),
              hint1: 'Fais deux dessins : un pour chaque place de l\'angle connu.', hint2: 'Dans chaque cas, écris les trois angles du triangle. Regarde ensuite celui du sommet principal.',
              solution: `**Premier cas : l'angle connu est au sommet principal.** L'angle au sommet principal mesure ${D(x)}. Il reste ${D(180 - x)} pour la base, soit ${D(z)} chacun : ce triangle existe.\n\n**Deuxième cas : l'angle connu est à la base.** L'autre angle à la base mesure aussi ${D(x)}. Or $180 - 2 \\times ${x} = ${y}$ : l'angle au sommet principal mesure ${D(y)}.\n\nOn compare $${x}$ et $${y}$ : la plus ${grand ? 'grande' : 'petite'} mesure possible est ${D(r)}.`,
              fautes: [{ a: String(x + y - r), m: 'Cet angle est possible, mais il y a deux cas à étudier. As-tu comparé les deux ?' }, { a: String(z), m: 'C\'est un angle à la base, quand l\'angle connu est au sommet principal. On demande l\'angle au sommet principal.' }, { a: String(180 - x), m: 'C\'est la somme des deux autres angles. Lesquels sont égaux ? Étudie les deux cas.' }]
            });
          },
          () => { // deux triangles isocèles accolés
            const [A, B, E, F] = pts(4), b = 2 * rnd(23, 37, [30, 36]), c = b / 2, k = pick(['D', 'BAD', 'B', 'BAC']), s = 112, P = [[0, 0], pol([0, 0], s, -b), [2 * s * Math.cos(b * Math.PI / 180), 0]], X = [P[2][0] + s, 0], ang = (u, v, w) => h(u + v + w);
            const Q = [P[1], P[0], P[2], X], inv = k === 'B' || k === 'BAC', donne = inv ? [ang(E, F, A), c, `${F} : ${c}`] : [ang(A, B, E), b, `${B} : ${b}`], but = { D: ang(E, F, A), BAD: ang(B, A, F), B: ang(A, B, E), BAC: ang(B, A, E) }[k], r = { D: c, BAD: 180 - b - c, B: b, BAC: 180 - 2 * b }[k];
            const ext = 180 - b, f = {
              D: [[b, `C'est l'angle en $${B}$. Le deuxième triangle isocèle n'a pas les mêmes angles que le premier.`], [ext, `C'est l'angle $${ang(A, E, F)}$. Dans le triangle $${A}${E}${F}$, il est au sommet principal.`], [180 - 2 * b, `C'est l'angle $${ang(B, A, E)}$ du premier triangle. Passe maintenant au deuxième.`]],
              BAD: [[180 - 2 * b, `C'est seulement l'angle $${ang(B, A, E)}$. Il reste à ajouter celui du deuxième triangle.`], [c, `C'est seulement l'angle $${ang(E, A, F)}$. Il reste à ajouter celui du premier triangle.`], [ext, `C'est l'angle $${ang(A, E, F)}$. L'angle demandé est en $${A}$.`]],
              B: [[c, `C'est l'angle donné. Le premier triangle n'a pas les mêmes angles que le deuxième.`], [ext, `C'est l'angle $${ang(A, E, F)}$. Les points $${B}$, $${E}$ et $${F}$ sont alignés : que peut-on en déduire ?`], [180 - c, 'Tu as retiré un seul angle de $180^\\circ$. Le deuxième triangle est isocèle : il a deux angles à la base.']],
              BAC: [[b, `C'est un angle à la base du premier triangle. On demande l'angle en $${A}$.`], [ext, `C'est l'angle $${ang(A, E, F)}$. Il aide à trouver les angles du premier triangle.`], [c, 'C\'est l\'angle donné. On demande un angle de l\'autre triangle.']]
            }[k];
            return exo({
              title: 'Deux triangles isocèles côte à côte', skill: 'Enchaîner plusieurs calculs d\'angles',
              statement: `Les points $${B}$, $${E}$ et $${F}$ sont alignés dans cet ordre. On sait que $${A}${B} = ${A}${E}$, que $${E}${A} = ${E}${F}$ et que $${donne[0]} = ${donne[1]}^\\circ$.${fig(`Triangle ${A}${B}${F}. Le point ${E} est sur le côté [${B}${F}], et le segment [${A}${E}] est tracé. Même codage sur ${A}${B}, ${A}${E} et ${E}${F}. Angle en ${donne[2]}°.`, polygone([P[0], P[1], X], BLEU) + trait(P[1], P[2], { c: C.bleu, w: 2.2 }) + code(P[0], P[1], 1, V) + code(P[1], P[2], 1, V) + code(P[2], [X[0] - (inv ? 36 : 0), 0], 1, V) + (inv ? angle(X, P[2], P[1], `${c}°`, { ...V, r: 34 }) : angle(P[0], P[2], P[1], `${b}°`, V)) + Q.map((p) => point(p)).join('') + noms([P[1], P[0], X], [A, B, F]) + T(P[2][0], 20, E, { g: 700 }))}Calculer $${but}$, en degrés.`, answer: String(r),
              hint1: inv ? `Commence par le triangle $${A}${E}${F}$ : quel est son sommet principal ?` : `Commence par le triangle $${A}${B}${E}$ : quel est son sommet principal ?`, hint2: `L'angle $${ang(B, E, F)}$ est plat : si on connaît l'un des deux angles en $${E}$, on trouve l'autre.`,
              solution: (inv ? [`$${E}${A} = ${E}${F}$ : le triangle $${A}${E}${F}$ est isocèle en $${E}$, donc $${ang(E, A, F)} = ${ang(E, F, A)} = ${c}^\\circ$. Alors $180 - 2 \\times ${c} = ${ext}$ : $${ang(A, E, F)} = ${ext}^\\circ$.`, `$${B}$, $${E}$ et $${F}$ sont alignés, et $180 - ${ext} = ${b}$. Donc $${ang(A, E, B)} = ${b}^\\circ$.`, `$${A}${B} = ${A}${E}$ : le triangle $${A}${B}${E}$ est isocèle en $${A}$, donc $${ang(A, B, E)} = ${ang(A, E, B)} = ${b}^\\circ$.`].concat(k === 'BAC' ? [`La somme des angles vaut $180^\\circ$, et $180 - 2 \\times ${b} = ${r}$. Donc $${but} = ${r}^\\circ$.`] : [])
                : [`$${A}${B} = ${A}${E}$ : le triangle $${A}${B}${E}$ est isocèle en $${A}$, donc $${ang(A, E, B)} = ${ang(A, B, E)} = ${b}^\\circ$.`, `$${B}$, $${E}$ et $${F}$ sont alignés, et $180 - ${b} = ${ext}$. Donc $${ang(A, E, F)} = ${ext}^\\circ$.`, `$${E}${A} = ${E}${F}$ : le triangle $${A}${E}${F}$ est isocèle en $${E}$. Il reste $${b}^\\circ$ pour ses deux angles égaux, et $${b} \\div 2 = ${c}$. Donc $${ang(E, F, A)} = ${c}^\\circ$.`].concat(k === 'BAD' ? [`Dans le grand triangle $${A}${B}${F}$ : $180 - ${b} - ${c} = ${r}$. Donc $${but} = ${r}^\\circ$.`] : [])).join('\n\n'),
              fautes: f.map(([a, m]) => ({ a: String(a), m }))
            });
          },
          () => { // quatrième angle d'un quadrilatère
            const N = pts(4), dr = Math.random() < 0.35, [a1, l, a2, n] = cherche(() => { const x = rnd(26, 64), y = rnd(26, 64); return dr ? [x, 90, y, 90] : [x, rnd(55, 125), y, rnd(55, 125)]; }, ([x, m, y, w]) => { const c1 = 180 - x - m, c2 = 180 - y - w; return c1 >= 24 && c2 >= 24 && x + y <= 125 && c1 + c2 <= 135 && new Set([x + y, m, w, c1 + c2]).size === (dr ? 3 : 4) && [x + y, c1 + c2].every((t) => Math.abs(t - 90) > 3) && (dr || [m, w].every((t) => Math.abs(t - 90) > 3)); });
            const K = a1 + a2, r = 360 - K - l - n, t = rnd(8, 28), d = 165, P0 = [0, 0], P = [P0, pol(P0, d * sin(180 - a1 - l) / sin(l), t - a1), pol(P0, d, t), pol(P0, d * sin(180 - a2 - n) / sin(n), t + a2)], [A, B, E, F] = N;
            return exo({
              title: 'Le quatrième angle d\'un quadrilatère', skill: 'Découper une figure en triangles pour calculer un angle',
              statement: `Voici le quadrilatère $${N.join('')}$.${fig(`Quadrilatère ${N.join('')}. ${dr ? `Angle en ${A} : ${K}°. Angles droits codés en ${B} et en ${F}` : `Angle en ${A} : ${K}°. Angle en ${B} : ${l}°. Angle en ${F} : ${n}°`}. Angle en ${E} : point d'interrogation.`, polygone(P, BLEU) + arc(P, 0, `${K}°`) + (dr ? droit(P[1], P[0], P[2], V) + droit(P[3], P[0], P[2], V) : arc(P, 1, `${l}°`) + arc(P, 3, `${n}°`)) + arc(P, 2, '?') + noms(P, N))}Calculer la mesure de l'angle $${h(E)}$, en degrés.`, answer: String(r),
              hint1: 'On connaît la somme des angles d\'un triangle. Comment découper cette figure en triangles ?', hint2: `Trace la diagonale $[${A}${E}]$ : que vaut la somme des angles des deux triangles réunis ?`,
              solution: `On trace la diagonale $[${A}${E}]$. Elle coupe le quadrilatère en deux triangles.\n\nLes angles de ces deux triangles, réunis, forment les quatre angles du quadrilatère. Leur somme vaut $2 \\times 180^\\circ = 360^\\circ$.\n\n${dr ? 'Les deux angles codés sont droits. ' : ''}On additionne les trois angles connus : $${K} + ${l} + ${n} = ${K + l + n}$.\n\n$360 - ${K + l + n} = ${r}$, donc $${h(E)} = ${r}^\\circ$.`,
              fautes: [{ a: String(K + l + n), m: 'C\'est la somme des trois angles connus. Compare-la à la somme des quatre angles.' }, { a: String(360 - K - l), m: dr ? 'As-tu compté les deux angles droits de la figure ?' : 'Tu as retiré deux angles seulement. La figure en donne trois.' }, { a: String(K), m: `C'est l'angle en $${A}$. Rien ne dit que deux angles opposés sont égaux ici.` }, { a: String(360 - K), m: `Tu as retiré seulement l'angle en $${A}$. Deux autres angles sont connus sur la figure.` }]
            });
          },
          () => { // triangles isocèles autour d'un point
            const n = pick([5, 9, 10, 12, 15, 18, 20]), o = 360 / n, b = (180 - o) / 2, k = pick(['base', 'coin', 'nombre']), R = 100, p = (i) => pol([0, 0], R, -90 + i * o), inv = k === 'nombre', m = inv ? 2 : n;
            const s = range(m).map((i) => polygone([[0, 0], p(i), p(i + 1)], { fond: i % 2 ? C.bleu : n % 2 && i === n - 1 ? C.vert : C.orange, c: C.encre, w: 1.6, f: 0.22 })).join('') + point([0, 0]) + T(inv ? -14 : 0, inv ? 6 : -9, 'O', { g: 700, h: 1 }) + (inv ? code([0, 0], p(0), 1, V) + code([0, 0], p(1), 1, V) + code([0, 0], p(2), 1, V) : '');
            const objet = pick(['une assiette', 'une table', 'un vitrail', 'un plateau de jeu']);
            const dit = inv ? 'Début de l\'assemblage : deux triangles isocèles identiques posés côte à côte, avec le même sommet principal O.' : `${n} triangles isocèles identiques, posés côte à côte, font le tour complet du point O.`;
            const Z = {
              base: [`$${n}$ triangles isocèles identiques sont assemblés autour de leur sommet principal $O$. Ils font un tour complet, sans trou.`, 'Combien mesure un angle à la base de chaque triangle, en degrés ?', b, `Chaque angle à la base mesure $${180 - o} \\div 2 = ${b}$ degrés.`],
              coin: [`$${n}$ triangles isocèles identiques sont assemblés autour de leur sommet principal $O$. Ils font un tour complet, sans trou, et forment un polygone.`, 'Combien mesure l\'angle de ce polygone à chacun de ses sommets, en degrés ?', 2 * b, `À chaque sommet du polygone, deux angles à la base sont côte à côte. À eux deux, ils mesurent $${180 - o}^\\circ$, comme les deux angles à la base d'un seul triangle.`],
              nombre: [`On assemble des triangles isocèles identiques autour de leur sommet principal $O$, pour faire un tour complet, sans trou. Chaque angle à la base mesure ${D(b)}. La figure montre les deux premiers triangles.`, 'Combien de triangles faut-il en tout ?', n, '']
            }[k];
            return exo({
              title: 'Des triangles autour d\'un point', skill: 'Relier un tour complet et la somme des angles',
              statement: `Pour décorer ${objet}, on prépare ce motif. ${Z[0]}${fig(dit, s)}${Z[1]}`, answer: String(Z[2]),
              hint1: 'Combien de degrés y a-t-il dans un tour complet autour de $O$ ?', hint2: inv ? 'Calcule d\'abord l\'angle en $O$ d\'un seul triangle.' : `Le tour complet est partagé en $${n}$ angles égaux.`,
              solution: inv ? `Les deux angles à la base mesurent ensemble $2 \\times ${b}^\\circ = ${2 * b}^\\circ$. L'angle en $O$ de chaque triangle mesure $180^\\circ - ${2 * b}^\\circ = ${o}^\\circ$.\n\nUn tour complet mesure $360^\\circ$, et $360 \\div ${o} = ${n}$.\n\nIl faut $${n}$ triangles.` : `Un tour complet mesure $360^\\circ$. Chaque triangle a donc en $O$ un angle de $360^\\circ \\div ${n} = ${o}^\\circ$.\n\nDans un triangle, il reste $180^\\circ - ${o}^\\circ = ${180 - o}^\\circ$ pour les deux angles à la base, qui sont égaux.\n\n${Z[3]}`,
              fautes: inv ? [{ a: String(o), m: 'C\'est l\'angle en $O$ d\'un seul triangle. Combien en faut-il pour faire un tour complet ?' }, { a: String(180 / o), m: 'Tu as rempli un angle plat. Un tour complet est deux fois plus grand.' }, { a: '2', m: 'La figure montre seulement le début de l\'assemblage. On demande le nombre total de triangles.' }]
                : [{ a: String(o), m: 'C\'est l\'angle en $O$ de chaque triangle. On demande un autre angle.' }, k === 'base' ? { a: String(180 - o), m: 'C\'est la somme des deux angles à la base. On demande un seul de ces angles.' } : { a: String(b), m: 'C\'est un seul angle à la base. Regarde un sommet du polygone : combien de triangles s\'y touchent ?' }, { a: rep(180 / n), m: 'Tu as partagé $180^\\circ$. Autour d\'un point, un tour complet est plus grand.' }]
            });
          }
        ]
      };
    }
  });
})();

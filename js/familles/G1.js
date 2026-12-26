/**
 * G1 (3e, Théorème de Thalès et réciproque) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Sur les figures, comme dans le cours : le petit triangle en bleu, le grand en orange.
 * Recalcul indépendant : scripts/tests/familles/G1.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, frac, rep, exo, qcm } = G.atelier;
  const { C, T, L, rect, polygone, cercle, ellipse, point, fig } = G.atelierFigures;

  // ------------------------------------------------------------------ messages
  const PROPORTION = 'Les longueurs sont proportionnelles : on multiplie par un même nombre.';
  /** Quotients d'un choix de QCM : [['RP', 'RF'], …] */
  const quotients = (t) => [...String(t).matchAll(/\\frac\{(\w\w)\}\{(\w\w)\}/g)].map((m) => [m[1], m[2]]);
  /** Pourquoi une égalité de quotients est fausse */
  const mauvaisQuotient = (choix, bon) => {
    const V = quotients(bon), F = quotients(choix), k = F.findIndex((x, i) => x.join() !== V[i].join()), [haut, bas] = F[k], S = [...V[k][0]].find((x) => V[k][1].includes(x));
    if (haut === V[k][1] && bas === V[k][0]) return F.length > 1 ? 'Les trois quotients ne sont pas dans le même sens. Le même triangle doit être en haut partout.' : 'Ce quotient est retourné. Dans celui de l\'énoncé, c\'est le côté du petit triangle qui est en haut.';
    if (S && !bas.includes(S) && [...bas].every((x) => V[k].join('').includes(x))) return `$[${bas}]$ n'est le côté d'aucun des deux triangles. Sur les sécantes, les longueurs partent du point commun $${S}$.`;
    return `$[${haut}]$ et $[${bas}]$ ne se correspondent pas. Deux côtés correspondants sont sur la même droite, ou sont parallèles.`;
  };

  /** Une même réponse fausse n'a qu'un message : le premier, le plus probable */
  const uniques = (l) => l.filter((e, i) => !l.slice(0, i).some((d) => Array.isArray(d.a) && Array.isArray(e.a) && d.a.some((v) => e.a.includes(v))));

  /** Une valeur fausse et ses arrondis au centième et au dixième ; rien si elle est négative ou juste */
  const valeurs = (x, juste) => (x > 0 && Number.isFinite(x) && Math.abs(x - juste) > 1e-9 ? [x, +x.toFixed(2), +x.toFixed(1)] : []).filter((v, i, t) => t.indexOf(v) === i && Math.abs(v - x) <= x / 20 && Math.abs(v - juste) > 1e-9).map((v) => String(+v.toFixed(6)).replace('.', ','));
  /** Erreurs prévues : [valeur ou liste de valeurs, message] */
  const prevues = (juste, l) => uniques(l.map(([v, m]) => ({ a: [...new Set([].concat(v).flatMap((x) => valeurs(x, juste)))], m })).filter((e) => e.a.length));

  /** Deux noms de triangles emboîtés ou en papillon : [point commun, petit triangle, grand triangle] */
  const NOMS = [['S', 'M', 'N', 'P', 'Q'], ['O', 'E', 'F', 'G', 'H'], ['I', 'J', 'K', 'L', 'M'], ['R', 'S', 'T', 'U', 'V'], ['A', 'M', 'N', 'B', 'C'], ['K', 'P', 'R', 'S', 'T']], SANS = NOMS.filter((n) => !/[A-F]/.test(n.join('')));
  const petit = (...P) => polygone(P, { fond: C.bleu, f: 0.2, c: C.bleu, w: 2.4 }), grand = (...P) => polygone(P, { fond: C.orange, f: 0.1, c: C.orange, w: 5 });
  const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o), gras = { g: 700, h: 1 };

  /** Deux sécantes en S. M est à la position m sur [SP) et N à la position n sur [SQ) : 1 pour P ou Q, négatif de l'autre côté de S. plein : triangles coloriés */
  const secantes = ([S, M, N, P, Q], m, n, plein) => {
    const a = pick([0, 90, 180, 270]) * Math.PI / 180, s = pick([1, -1]), tourne = (x, y) => [s * x * Math.cos(a) - y * Math.sin(a), s * x * Math.sin(a) + y * Math.cos(a)], fois = (v, k) => [v[0] * k, v[1] * k], unite = (v) => fois(v, 1 / Math.hypot(...v));
    const p = tourne(-62, 100), q = tourne(78, 100), O = [0, 0], [u, v] = [unite(p), unite(q)], e = p[0] * q[1] - p[1] * q[0] > 0 ? 1 : -1;
    // h : le nom est placé vers le bout de la sécante (1), sur le côté (0), ou à l'opposé du prolongement de la parallèle (-0.55)
    const cote = plein ? 1 : -0.55, milieu = (t) => (plein ? (t > 0 ? 0 : 1) : m * n > 0 ? -0.55 : 0), nomme = (X, t, w, f, c, h) => { const r = Math.sign(t) * (h === 1 ? 11.5 : 14); return T(X[0] * t + (w[1] * f + w[0] * h) * r, X[1] * t + (w[1] * h - w[0] * f) * r + 5, c, gras); }, d = m > 0 && n > 0 ? [-u[0] - v[0], -u[1] - v[1]] : m < 0 && n > 0 ? [u[0] - v[0], u[1] - v[1]] : [v[0] - u[0], v[1] - u[1]], l = unite(d);
    const [A, B] = [fois(p, m), fois(q, n)], long = (X, Y, c) => { const w = unite([Y[0] - X[0], Y[1] - X[1]]); return L(X[0] - 14 * w[0], X[1] - 14 * w[1], Y[0] + 14 * w[0], Y[1] + 14 * w[1], { c, w: 2.4 }); };
    return (plein ? grand(O, p, q) + petit(O, A, B) : [[p, m], [q, n]].map(([X, t]) => trait(fois(X, Math.min(0, t) - 0.12), fois(X, 1.12))).join('') + long(A, B, C.bleu) + long(p, q, C.orange) + [O, A, B, p, q].map((X) => point(X)).join(''))
      + nomme(p, m, u, e, M, milieu(m)) + nomme(p, 1, u, e, P, cote) + nomme(q, n, v, -e, N, milieu(n)) + nomme(q, 1, v, -e, Q, cote) + T(l[0] * (plein || m < 0 || n < 0 ? 16 : 23), l[1] * (plein || m < 0 || n < 0 ? 16 : 23) + 5, S, gras);
  };

  // Palier 1 : six croquis, dont deux seulement sont des configurations de Thalès. b : droites bleues, n : autres traits
  const CROQUIS = {
    emboites: { b: [[-0.62, 0.9, 0.7, 0.9], [-1.3, 2, 1.45, 2]], n: [[0, 0, -1.17, 2.1], [0, 0, 1.33, 2.1]], d: 'deux droites se coupent en un point, et deux droites bleues les coupent toutes les deux, du même côté de ce point', m: '' },
    papillon: { b: [[-0.62, -0.8, 0.56, -0.8], [-0.8, 1.2, 0.98, 1.2]], n: [[0.52, -0.96, -0.73, 1.35], [-0.58, -0.92, 0.85, 1.35]], d: 'deux droites se coupent en un point, et deux droites bleues les coupent toutes les deux, de part et d\'autre de ce point', m: '' },
    penchees: { b: [], n: [[0, 0, -1.17, 2.1], [0, 0, 1.33, 2.1], [-0.72, 0.8, 0.98, 1.24], [-1.3, 2.02, 1.35, 1.7]], d: 'deux droites se coupent en un point, deux autres droites les coupent, aucune droite n\'est bleue', m: 'aucune droite n\'est bleue. Rien ne dit que deux droites sont parallèles.' },
    paralleles: { b: [[-1, 0.4, 1.35, 0.4], [-1.3, 1.6, 1.05, 1.6]], n: [[-0.45, 0, -0.95, 2], [1, 0, 0.5, 2]], d: 'deux droites bleues sont coupées par deux autres droites, qui ne se coupent pas entre elles', m: 'les deux droites qui coupent les bleues ne se coupent pas entre elles. Sans point commun, il n\'y a pas deux triangles.' },
    brisee: { b: [[-0.62, 0.9, 0.3, 0.9], [-1.3, 2, 1.75, 2]], n: [[0, 0, -1.17, 2.1], [0, 0, 0.12, 0.9], [0.12, 0.9, 1.7, 2.1]], d: 'deux droites bleues coupent deux traits partis du même point, mais l\'un de ces traits change de direction', m: 'un des traits change de direction. Les points ne sont pas alignés de ce côté.' },
    sommet: { b: [[-0.95, 0, 0.95, 0], [-1.3, 1.7, 1.45, 1.7]], n: [[0, 0, -1.17, 1.9], [0, 0, 1.33, 1.9]], d: 'deux droites se coupent en un point, une droite bleue passe par ce point et une autre droite bleue les coupe', m: 'une droite bleue passe par le point commun. Il n\'y a qu\'un seul triangle.' }
  };
  /** Croquis k, tourné ou retourné au hasard, dans un cadre de 130 sur 84 placé en (x, y) */
  const croquis = (k, x, y) => {
    const a = pick([0, 0, 90, 180, 270, 25, -30, 155]) * Math.PI / 180, s = pick([1, -1]), tourne = ([u, v]) => [s * u * Math.cos(a) - v * Math.sin(a), s * u * Math.sin(a) + v * Math.cos(a)];
    const seg = [...CROQUIS[k].b.map((t) => [t, C.bleu]), ...CROQUIS[k].n.map((t) => [t, C.encre])].map(([t, c]) => [tourne(t.slice(0, 2)), tourne(t.slice(2)), c]);
    const X = seg.flatMap((t) => [t[0][0], t[1][0]]), Y = seg.flatMap((t) => [t[0][1], t[1][1]]), [x0, x1, y0, y1] = [Math.min(...X), Math.max(...X), Math.min(...Y), Math.max(...Y)], u = Math.min(130 / (x1 - x0), 84 / (y1 - y0));
    const place = ([p, q]) => [x + 65 + (p - (x0 + x1) / 2) * u, y + 42 + (q - (y0 + y1) / 2) * u];
    return seg.reverse().map(([p, q, c]) => trait(place(p), place(q), { c, w: c === C.bleu ? 3.4 : 2 })).join('');
  };

  /** Erreurs fréquentes des exercices qui existaient déjà, d'après leur titre et les nombres de l'énoncé */
  const erreurs = (q, o) => {
    const S = q.statement.replace(/<svg[\s\S]*?<\/svg>|<[^>]*>/g, ' '), n = o.nombres(S), juste = Number(String(q.answer).replace(',', '.')), bon = q.options && q.options[q.correctIndex];
    const V = Object.fromEntries([...S.matchAll(/\b([A-Z]{2}) = (\d+(?:\{,\}\d+)?)/g)].map((m) => [m[1], Number(m[2].replace('{,}', '.'))]));
    const f = (x, m) => prevues(juste, [[x, m]]);
    /** Longueur x cherchée à partir de k, avec x / k = p / q. r : segment pris à tort à la place d'un côté, S : point commun */
    const longueur = (x, k, p, q, r, s) => {
      const [K, P, Q] = [V[k], V[p], V[q]], mot = P > Q ? 'grand' : 'petit', reste = s === 'O' ? P + Q : Math.abs(P - Q), long = s === 'O' ? 'OB' : 'AB';
      const faux = s === 'O' ? K * reste / Q : P > Q ? K * reste / Q : K * P / reste;
      return [
        ...f(K * Q / P, `Tu as retourné un quotient. Comme $${p}$ est plus ${mot} que $${q}$, $${x}$ est plus ${mot} que $${k}$.`),
        ...f(faux, x === 'AC' ? 'C\'est la longueur $NC$. On demande $AC$, mesurée depuis le point commun $A$.' : `C'est ce qu'on obtient avec $${r}$ à la place de $${long}$. $[${r}]$ n'est pas un côté de triangle : on part du point commun $${s}$.`),
        ...f(K + P - Q, `C'est ce qu'on obtient en gardant le même écart qu'entre $${p}$ et $${q}$. ${PROPORTION}`),
        ...f(K, `C'est la longueur $${k}$, déjà connue. $${x}$ est dans l'autre triangle : écris un quotient qui contient $${x}$ et $${k}$.`)
      ];
    };
    const AN = () => longueur('AN', 'AC', 'AM', 'AB', 'MB', 'A'), AC = () => longueur('AC', 'AN', 'AB', 'AM', 'MB', 'A'), MN = () => longueur('MN', 'BC', 'AM', 'AB', 'MB', 'A'), BC = () => longueur('BC', 'MN', 'AB', 'AM', 'MB', 'A');
    const OD = () => longueur('OD', 'OC', 'OB', 'OA', 'AB', 'O');
    switch (q.title) {
      case 'Écrire l\'égalité de Thalès (triangles emboîtés)': case 'Écrire l\'égalité de Thalès (configuration papillon)':
        return q.options.filter((t) => t !== bon).map((t) => ({ a: t, m: mauvaisQuotient(t, bon) }));
      case 'Coefficient de réduction dans une configuration de Thalès':
        return [...f(V.AB / V.AM, 'C\'est le coefficient d\'agrandissement, de $AMN$ vers $ABC$. Celui d\'une réduction est plus petit que $1$.'), ...f(V.AM / (V.AB - V.AM), 'Tu as divisé par $MB$. Le coefficient compare deux côtés correspondants : ils partent tous les deux de $A$.'),
          ...f((V.AB - V.AM) / V.AB, 'Tu as comparé $MB$ et $AB$. Or $[MB]$ n\'est pas un côté du petit triangle.'), ...f(V.AB - V.AM, 'C\'est une différence. Un coefficient est un quotient : par quel nombre multiplie-t-on les longueurs de $ABC$ ?')];
      case 'Thalès direct : calcul de AN (Configuration emboîtée)': case 'Configuration emboîtée classique': case 'Réciproque de Thalès : trouver la bonne position': return AN();
      case 'Thalès direct : calcul de AC (Configuration emboîtée)': return AC();
      case 'Thalès direct : calcul de la base BC': return BC();
      case 'Thalès direct : calcul de MN': return MN();
      case 'Thalès avec calcul de longueur totale': V.AB = V.AM + V.MB; return BC();
      case 'Thalès puis soustraction : calcul de NC':
        return [...f(V.AC * V.AM / V.AB, 'C\'est la longueur $AN$. On demande $NC$, le reste du côté $[AC]$.'), ...f(V.AB - V.AM, 'C\'est la longueur $MB$. Les deux restes, $MB$ et $NC$, ne sont pas égaux : les longueurs sont proportionnelles.'),
          ...f(V.AC * V.AM / (V.AB - V.AM), 'C\'est ce qu\'on obtient avec $MB$ à la place de $AB$. Calcule d\'abord $AN$, avec des côtés qui partent de $A$.')];
      case 'Problème : mesurer une hauteur grâce à l\'ombre': {
        const [b, s, g] = n, mot = b > s ? 'plus haut' : 'moins haut';
        return [...f(g * s / b, `Tu as retourné un quotient. Le bâton est ${mot} que la longueur de son ombre : c'est pareil pour l'autre objet.`), ...f(g + b - s, `C'est ce qu'on obtient en gardant le même écart entre la hauteur et l'ombre. ${PROPORTION}`)];
      }
      case 'Thalès et périmètres': {
        const [a, b, p] = n, g = /périmètre du triangle \$ABC\$, en/.test(S), k = g ? b / a : a / b;
        return [...f(p / k, `Tu as utilisé le coefficient à l'envers. $${g ? 'ABC' : 'AMN'}$ est le ${g ? 'grand' : 'petit'} triangle : son périmètre est le plus ${g ? 'grand' : 'petit'} des deux.`),
          ...f(p * k * k, 'Tu as multiplié par le carré du coefficient. C\'est la règle des aires. Un périmètre est une somme de longueurs.'), ...f(p + (g ? b - a : a - b), `C'est ce qu'on obtient en gardant l'écart entre les deux côtés donnés. ${PROPORTION}`)];
      }
      case 'Trouver l\'erreur : théorème de Thalès':
        return ['1', '2', '3'].filter((k) => k !== q.answer).map((a) => ({ a, m: a > q.answer ? 'Cette ligne découle d\'une ligne fausse, placée plus haut. On demande la première ligne fausse.' : a === '1' ? 'Cette ligne est juste : ce sont des côtés correspondants, avec le petit triangle en haut. Contrôle la suite.' : 'Cette ligne est juste : chaque longueur est à sa place. Contrôle le calcul qui suit.' }));
      case 'Corriger l\'erreur : théorème de Thalès': {
        const copie = (S.match(/Ligne 3\*\* : \$MN = ([^$]+)\$/) || ['', ''])[1], [h, d] = [...copie.matchAll(/\d+/g)].map(Number);
        V.AB = V.AM + V.MB;
        return [...f(h / (d || 1), 'C\'est encore le résultat de la copie. Cherche la première ligne fausse, puis refais le calcul à partir d\'elle.'), ...MN()];
      }
      case 'Les droites sont-elles parallèles ?': case 'Les droites sont-elles parallèles ? (configuration papillon)': {
        const produits = `Compare les produits en croix, $${nb(n[0])} \\times ${nb(n[3])}$ et $${nb(n[1])} \\times ${nb(n[2])}$.`;
        return [{ a: /^On ne peut pas/, m: 'Aucun angle n\'est nécessaire. Avec quatre longueurs, prises depuis le point commun, on compare deux quotients.' },
          { a: /\(théorème/, m: 'Ce théorème s\'utilise quand on sait déjà que les droites sont parallèles. Ici, c\'est justement la question.' },
          { a: /^Oui/, m: `${produits} La réciproque demande deux quotients égaux.` }, { a: /^Non/, m: `${produits} La contraposée demande deux quotients différents.` }];
      }
      case 'Les droites sont-elles parallèles ? (calcul préalable)':
        return [{ a: /^Oui|^Non/, m: 'Calcule d\'abord les longueurs qui partent de $A$. Compare ensuite $\\dfrac{AM}{AB}$ et $\\dfrac{AN}{AC}$ avec les produits en croix.' }];
      case 'Thalès en configuration papillon (Droites sécantes)': return OD();
      case 'Thalès papillon avec calcul préalable': V.OB = V.AB - V.OA; return OD();
      case 'Configuration Papillon': return longueur('OC', 'OD', 'OB', 'OA', 'AB', 'O');
      case 'Problème type brevet : largeur d\'une rivière': return longueur('BD', 'AC', 'OB', 'OA', 'AB', 'O');
      case 'Problème type brevet : réciproque puis calcul': V.AB = V.AM + V.MB; return V.MN ? BC() : MN();
      case 'Défi : Thalès algébrique avec inconnue $x$': case 'Défi Seconde : Thalès et équation avec $x$': {
        const b = V.MB, a = V.AN, c = /Seconde/.test(q.title) ? V.AC - a : V.NC;
        return [...f(juste + b, 'C\'est la longueur $AB$, c\'est-à-dire $x$ plus $MB$. On demande $x$, la longueur $AM$.'), ...f(b * a / (a + c), 'C\'est ce qu\'on obtient en mettant $MB$ en face de $AC$. Dans $\\dfrac{x}{AB} = \\dfrac{AN}{AC}$, le côté $[AB]$ part de $A$.'),
          ...f(b * c / a, `Tu as retourné un quotient. Comme $AN$ est plus ${a > c ? 'grand' : 'petit'} que $NC$, $AM$ est plus ${a > c ? 'grand' : 'petit'} que $MB$.`), ...f(b + a - c, `C'est ce qu'on obtient en gardant l'écart entre $AN$ et $NC$. ${PROPORTION}`)];
      }
      case 'Problème type brevet : Thalès et aires': {
        const [a, b, s] = n, k = a / b;
        return [...f(s * k, 'Tu as multiplié l\'aire par le coefficient des longueurs. Une aire se multiplie par le carré de ce coefficient.'), ...f(s - s * k * k, 'C\'est l\'aire qui reste, celle du quadrilatère $MBCN$. On demande celle du triangle $AMN$.'), ...f(s / k / k, 'C\'est ce qu\'on obtient en agrandissant. $AMN$ est le petit triangle : son aire est plus petite que celle de $ABC$.')];
      }
      case 'Problème type brevet : Pythagore puis Thalès':
        V.BC = Math.hypot(V.AB, V.AC);
        return [...f(V.BC, 'C\'est la longueur $BC$, l\'hypoténuse du grand triangle. Il reste une étape, avec le théorème de Thalès.'), ...f(V.AC * V.AM / V.AB, 'C\'est la longueur $AN$. Pour $MN$, le côté correspondant est $[BC]$ : calcule-le d\'abord.'), ...MN()];
      case 'Produit en croix dans Thalès':
        return [...f(4.5, 'Tu as retourné un quotient. Dans $\\dfrac{4}{3}$, le nombre du haut est le plus grand : c\'est pareil dans l\'autre quotient.'), ...f(7, `C'est ce qu'on obtient en gardant l'écart entre $4$ et $3$. Dans deux quotients égaux, on multiplie en haut et en bas par un même nombre.`)];
      case 'Thalès et homothétie':
        return [...f(0.25, 'C\'est le rapport dans l\'autre sens, de $ABC$ vers $AMN$. Ici, on agrandit.'), { a: '-4', m: 'Un rapport négatif correspond à un papillon. Ici, $M$ et $B$ sont du même côté de $A$.' }, ...f(9, 'C\'est la longueur $MB$. Le rapport est un quotient de deux longueurs qui partent de $A$.')];
      default: return [];
    }
  };

  Object.assign(G, {
    fautes_G1(q, o) { return uniques(erreurs(q, o)); },

    familles_G1() {
      return {
        1: [
          () => { // longueurs obliques : le quotient se lit sur les horizontales. sens = 1 : grand triangle vers le bas
            const [S, M, N, P, Q] = pick(NOMS), pap = rnd(0, 1), sens = pick([1, -1]), c = pick([0.6, 0.7, 0.8, 1.2, 1.3, 1.4, 1.5, 1.6, 1.8, 2.5]), bas = rnd(0, 1);
            const [w, x, i, j] = cherche(() => [rnd(1, 3), rnd(-2, 1), rnd(1, 4), rnd(2, 6)], ([w, x, i, j]) => i < j && w * i > 1 && (pap ? i + j < 9 : w * (j - i) > 1) && w * j < 13 && (Math.max(0, (x + w) * j, pap ? -x * i : 0) - Math.min(0, x * j, pap ? -(x + w) * i : 0)) < 13
              && ![i, j, w * i, w * j].includes(+(c * i).toFixed(2)) && ![i, j, w * i, w * j].includes(+(c * j).toFixed(2)));
            const e = pap ? -i : i, pts = { [S]: [0, 0], [M]: [x * e, sens * e], [N]: [(x + w) * e, sens * e], [P]: [x * j, sens * j], [Q]: [(x + w) * j, sens * j] }, X = Object.values(pts).map((p) => p[0]), Y = Object.values(pts).map((p) => p[1]);
            const x0 = Math.min(...X) - 1, x1 = Math.max(...X) + 1, y0 = Math.min(...Y) - 1, y1 = Math.max(...Y) + 1, u = 21, D = Object.fromEntries(Object.entries(pts).map(([k, p]) => [k, [u * p[0], u * p[1]]]));
            let g = ''; for (let k = x0; k <= x1; k++) g += L(k * u, y0 * u, k * u, y1 * u, { c: C.gris, w: 0.6 }); for (let k = y0; k <= y1; k++) g += L(x0 * u, k * u, x1 * u, k * u, { c: C.gris, w: 0.6 });
            const oblique = x && (rnd(0, 1) || !(x + w)) ? [M, P] : [N, Q], [k, d] = bas ? [oblique[0], oblique[1]] : [oblique[1], oblique[0]], [ck, cd] = bas ? [i, j] : [j, i], v = +(c * cd).toFixed(2), r = +(c * ck).toFixed(2); // on donne S d, on cherche S k
            const ecrire = (k, dx, dy) => T(D[k][0] + dx, D[k][1] + dy, k, gras), bout = (s) => (s > 0 ? 17 : -7), ecrit = g + grand(D[S], D[P], D[Q]) + petit(D[S], D[M], D[N]) + ecrire(P, -5, bout(sens)) + ecrire(Q, 5, bout(sens))
              + (pap ? ecrire(M, 5, bout(-sens)) + ecrire(N, -5, bout(-sens)) + (x < 0 && x + w > 0 ? ecrire(S, -15, 5) : ecrire(S, (x < 0 ? -11 : 11) * sens, -6)) : ecrire(M, -13, 5 - 4 * sens) + ecrire(N, 13, 5 - 4 * sens) + ecrire(S, 0, bout(-sens)));
            const faux = prevues(r, [[v * v / r, `Tu as retourné le quotient. Sur la figure, $[${S}${k}]$ est plus ${ck > cd ? 'long' : 'court'} que $[${S}${d}]$.`], ...(pap ? [] : bas ? [[v - r, `C'est la longueur $${k}${d}$. On demande $${S}${k}$, à partir du point commun $${S}$.`]] : [[r - v, `C'est la longueur $${d}${k}$. On demande $${S}${k}$, à partir du point commun $${S}$.`]]),
              [w * ck, 'C\'est un nombre de carreaux. On demande une longueur en centimètres : sers-toi d\'un quotient.'], [v + w * (ck - cd), `Tu as ajouté ou retiré les carreaux d'écart. ${PROPORTION}`]]);
            return exo({
              title: 'Thalès sur un quadrillage', skill: 'Lire un coefficient sur une figure',
              statement: `Les droites $(${M}${P})$ et $(${N}${Q})$ se coupent en $${S}$.${fig(`Quadrillage. Chaque point est repéré par sa colonne et sa ligne : ${[S, M, N, P, Q].map((k) => `${k} (${pts[k][0] - x0} ; ${pts[k][1] - y0})`).join(', ')}. Les segments [${M}${N}] et [${P}${Q}] suivent les lignes du quadrillage.`, ecrit)}On donne $${S}${d} = ${nb(v)}$ cm. Quelle est la longueur $${S}${k}$, en cm ?\n\n*Un carreau ne mesure pas $1$ cm.*`,
              answer: rep(r), hint1: `$[${S}${d}]$ et $[${S}${k}]$ sont penchés : on ne peut pas y compter les carreaux. Quels côtés des deux triangles suivent les lignes ?`,
              hint2: `$[${M}${N}]$ mesure $${w * i}$ carreaux et $[${P}${Q}]$ en mesure $${w * j}$. Le quotient $\\dfrac{${S}${k}}{${S}${d}}$ est égal à $${frac(w * ck, w * cd)}$.`,
              solution: `$[${M}${N}]$ et $[${P}${Q}]$ suivent les lignes du quadrillage : ils sont parallèles. Ils mesurent $${w * i}$ et $${w * j}$ carreaux.\n\nD'après le théorème de Thalès, $\\dfrac{${S}${k}}{${S}${d}} = ${frac(w * ck, w * cd)}$.\n\nDonc $${S}${k} = ${nb(v)} \\times ${frac(w * ck, w * cd)} = ${nb(r)}$ cm.`,
              fautes: faux
            });
          },
          () => { // une seule bonne figure sur quatre
            const b = pick(['emboites', 'papillon']), l = melange([b, ...tire(['penchees', 'paralleles', 'brisee', 'sommet'], 3)]), k = l.indexOf(b) + 1, autres = l.map((x, i) => [i + 1, CROQUIS[x].m]).filter((x) => x[1]);
            return exo({
              title: 'Reconnaître une configuration de Thalès', skill: 'Vérifier les conditions du théorème', placeholder: 'Un numéro',
              statement: `Sur ces figures, les droites **bleues** sont parallèles.${fig(l.map((x, i) => `Figure ${i + 1} : ${CROQUIS[x].d}.`).join(' '), l.map((x, i) => croquis(x, 168 * (i % 2), 122 * (i > 1)) + T(168 * (i % 2) + 65, 122 * (i > 1) + 106, `Figure ${i + 1}`, { t: 13, g: 700 })).join(''))}Sur quelle figure peut-on utiliser le théorème de Thalès ?\n\n*Écrire seulement son numéro.*`,
              answer: String(k), acceptedAnswers: [`figure ${k}`, `la figure ${k}`], hint1: 'Il faut deux droites qui se coupent en un point, et deux droites parallèles qui les coupent toutes les deux, sans passer par ce point.',
              hint2: `Figure ${autres[0][0]} : ${autres[0][1]}`,
              solution: `C'est la **figure ${k}** : deux droites se coupent en un point, et deux parallèles les coupent. ${b === 'papillon' ? 'Les triangles sont en papillon.' : 'Les triangles sont emboîtés.'}\n\n${autres.map(([i, m]) => `• Figure ${i} : ${m}`).join('\n')}`,
              fautes: autres.map(([i, m]) => ({ a: String(i), m: `Figure ${i} : ${m}` }))
            });
          }
        ],
        2: [
          () => { // une égalité à choisir, sans calculer. mode 0 : SP à calculer ; 1 : SM à calculer ; 2 : les deux sont donnés
            const n = pick(SANS), [S, M, N, P, Q] = n, pap = rnd(0, 1), mode = pick([0, 0, 1, 2]), i = rnd(0, 3), sens = rnd(0, 1), grandCherche = i % 2, [x, X] = i < 2 ? [S + N, S + Q] : [M + N, P + Q];
            const [a, b, c] = cherche(() => [rnd(3, 12), rnd(5, 18), rnd(4, 20)], ([a, b, c]) => a < b && 4 * a >= b && 5 * a <= 4 * b && (grandCherche ? c < 13 : c > 6) && new Set([a, b, c, pap ? a + b : b - a, pap ? 1 : a + b]).size === 5), r = pap ? a + b : b - a;
            const [SM, SP, MP] = [S + M, S + P, M + P], q = (u, v) => `\\dfrac{${sens ? v : u}}{${sens ? u : v}}`, [h, d] = grandCherche ? [c, X] : [x, c], donne = [[SM, a], [MP, r], [SP, b]].filter((t, k) => k !== [2, 0, 1][mode]);
            const calcul = [`$${SP} = ${pap ? `${MP} - ${SM} = ${r} - ${a}` : `${SM} + ${MP} = ${a} + ${r}`} = ${b}$ cm`, `$${SM} = ${pap ? `${MP} - ${SP}` : `${SP} - ${MP}`} = ${pap ? r : b} - ${pap ? b : r} = ${a}$ cm`][mode];
            return qcm({
              title: 'Quelle égalité faut-il écrire ?', skill: 'Traduire une figure par une égalité de quotients',
              statement: `Sur la figure, $(${M}${N}) \\parallel (${P}${Q})$. On donne ${donne.map(([t, v]) => `$${t} = ${v}$ cm`).join(', ')} et $${grandCherche ? x : X} = ${c}$ cm.${fig(`Deux droites se coupent en ${S}. ${pap ? `${S} est entre ${M} et ${P}, et entre ${N} et ${Q}` : `${M} est entre ${S} et ${P}, et ${N} est entre ${S} et ${Q}`}. Les droites (${M}${N}) et (${P}${Q}) sont parallèles.`, secantes(n, (pap ? -1 : 1) * a / b, (pap ? -1 : 1) * a / b, 1))}On cherche $${grandCherche ? X : x}$. Quelle égalité est juste ?`,
              bon: `$${q(a, b)} = ${q(h, d)}$`,
              faux: [[`$${mode === 1 ? q(r, b) : q(a, r)} = ${q(h, d)}$`, `$${r}$ cm, c'est la longueur $${MP}$. Or $[${MP}]$ n'est un côté d'aucun des deux triangles : pars du point commun $${S}$.`],
                [`$${q(a, b)} = ${q(d, h)}$`, 'Les deux quotients ne sont pas dans le même sens. Le même triangle doit être en haut à gauche et à droite du signe égal.'],
                [`$${q(a, d)} = ${q(h, b)}$`, `Dans le premier quotient, $[${SM}]$ et $[${X}]$ ne se correspondent pas. Deux côtés correspondants sont sur la même droite, ou sont parallèles.`]],
              hint1: 'Quels sont les deux triangles, et quel est leur point commun ? Cherche ensuite dans quel triangle se trouve chaque longueur.', hint2: calcul ? `Il faut d'abord une longueur qui part de $${S}$ : ${calcul}.` : `$[${SM}]$ et $[${SP}]$ se correspondent : ils sont sur la même droite. Fais de même pour $[${x}]$.`,
              solution: `Le petit triangle est $${S}${M}${N}$, le grand est $${S}${P}${Q}$.\n\n${calcul ? `On calcule d'abord ${calcul}.\n\n` : ''}D'après le théorème de Thalès, $${q(SM, SP)} = ${q(x, X)}$.\n\nOn remplace par les longueurs connues : $${q(a, b)} = ${q(h, d)}$.`
            });
          },
          () => { // l'ordre des points se lit sur la figure, l'égalité se calcule. cas 0 : oui ; 1 : ordre différent ; 2 : quotients différents
            const n = pick(SANS), [S, M, N, P, Q] = n, cas = rnd(0, 2), [s, t] = cas === 1 ? pick([[1, -1], [-1, 1]]) : pick([[1, 1], [-1, -1]]);
            const [a, b, c, d] = cherche(() => { const [p, q] = pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5]]), [u, v] = [rnd(10, 30), rnd(10, 30)], e = cas === 2 ? pick([-5, 5, 10, -10]) : 0; return [p * u, q * u, p * v, q * v + e]; }, ([a, b, c, d]) => [a, b, c, d].every((x) => x % 5 === 0 && x >= 20 && x <= 120) && new Set([a, b, c, d]).size === 4 && c < d && (a * d === b * c) === (cas !== 2)).map((x) => x / 10);
            const ordre = (X, Y, e) => (e > 0 ? `${S}, ${X}, ${Y}` : `${X}, ${S}, ${Y}`), croix = `$${nb(a)} \\times ${nb(d)}$ et $${nb(b)} \\times ${nb(c)}$`, [Oui, Suffit, Quot, Ordre] = ['Oui : les quotients sont égaux et les points sont dans le même ordre.', 'Oui : les quotients sont égaux, et cela suffit.', 'Non : les quotients ne sont pas égaux.', 'Non : les points ne sont pas dans le même ordre.'];
            const lire = `Lis les points le long de chaque droite : $${S}$ est-il entre $${M}$ et $${P}$ ? Est-il entre $${N}$ et $${Q}$ ?`, produits = `Compare les produits en croix : ${croix}. Sont-ils égaux ?`;
            const message = { [Oui]: cas === 1 ? lire : produits, [Suffit]: cas === 2 ? produits : `L'égalité ne suffit pas : il faut aussi regarder de quel côté de $${S}$ sont les points. ${lire}`, [Quot]: produits, [Ordre]: lire }, bon = [Oui, Ordre, Quot][cas];
            return qcm({
              title: 'La réciproque s\'applique-t-elle ?', skill: 'Vérifier les deux conditions de la réciproque',
              statement: `Les droites $(${M}${P})$ et $(${N}${Q})$ se coupent en $${S}$. La figure n'est pas à l'échelle.${fig(`Deux droites se coupent en ${S}. Sur la première, on lit dans l'ordre ${ordre(M, P, s)}. Sur la deuxième, on lit dans l'ordre ${ordre(N, Q, t)}. Les droites (${M}${N}) et (${P}${Q}) sont tracées.`, secantes(n, 0.55 * s, 0.55 * t))}On donne $${S}${M} = ${nb(a)}$ cm, $${S}${P} = ${nb(b)}$ cm, $${S}${N} = ${nb(c)}$ cm et $${S}${Q} = ${nb(d)}$ cm.\n\nPeut-on affirmer que $(${M}${N})$ et $(${P}${Q})$ sont parallèles, avec la réciproque du théorème de Thalès ?`,
              bon, faux: [Oui, Suffit, Quot, Ordre].filter((x) => x !== bon).map((x) => [x, message[x]]),
              hint1: 'La réciproque demande deux choses : une égalité à calculer, et un ordre à lire sur la figure.', hint2: `Pour l'égalité, compare ${croix}. Pour l'ordre, regarde si $${S}$ est entre les deux points de chaque droite.`,
              solution: `**Les quotients.** On compare $\\dfrac{${S}${M}}{${S}${P}}$ et $\\dfrac{${S}${N}}{${S}${Q}}$ avec les produits en croix.\n\n$${nb(a)} \\times ${nb(d)} = ${nb(a * d)}$ et $${nb(b)} \\times ${nb(c)} = ${nb(b * c)}$ : les quotients ${cas === 2 ? 'ne sont pas égaux' : 'sont égaux'}.\n\n**L'ordre.** On lit ${ordre(M, P, s)} sur une droite et ${ordre(N, Q, t)} sur l'autre : ${cas === 1 ? 'ce n\'est pas le même ordre' : 'c\'est le même ordre'}.\n\n${['Les deux conditions sont remplies : les droites sont parallèles.', 'La réciproque ne s\'applique pas. Ici, les droites ne sont pas parallèles.', 'La réciproque ne s\'applique pas. Si les droites étaient parallèles, les quotients seraient égaux : elles ne sont donc pas parallèles.'][cas]}`
            });
          }
        ],
        3: [
          () => { // chambre noire : r fois plus petit. cas 0 : l'image ; 1 : l'objet ; 2 : la distance
            const { nom } = prenom(), cas = rnd(0, 2), [d, r, h] = cherche(() => [pick([20, 24, 25, 30, 36, 40]), pick([20, 25, 30, 40, 50]), rnd(5, 18)], ([d, r, h]) => d * r % 10 === 0 && h * r % 10 === 0 && d * r >= 400 && h * r >= 150 && h * r <= 900 && h < d && ![h, d].includes(h * r / 100) && ![h, d].includes(d * r / 100));
            const [OB, AB] = [d * r / 100, h * r / 100], [un, de, le] = AB < 3 ? ['d\'une statue', 'de la statue', 'la statue'] : AB > 6 ? ['d\'une maison', 'de la maison', 'la maison'] : ['d\'un arbre', 'de l\'arbre', 'l\'arbre'], juste = [h, AB, OB][cas], unite = cas ? 'mètres' : 'centimètres';
            const B = [0, 0], A = [0, -84], O = [176, 0], D = [238, 0], K = [238, 29.6], dessin = (AB > 6 ? polygone([[-24, 0], [-24, -56], [0, -84], [24, -56], [24, 0]], { fond: C.gris, c: C.gris, w: 1 }) : AB < 3 ? polygone([[-10, 0], [-5, -56], [0, -84], [5, -56], [10, 0]], { fond: C.gris, c: C.gris, w: 1 }) : rect(-7, -34, 14, 34, { fond: C.gris, f: 0.5, c: C.gris, w: 1 }) + ellipse(0, -56, 26, 28, { fond: C.vert, f: 0.4, c: C.vert, w: 1 }))
              + grand(O, A, B) + petit(O, D, K) + L(176, -44, 176, -5, { w: 3 }) + L(176, 5, 176, 48, { w: 3 }) + L(176, -44, 238, -44, { w: 3 }) + L(238, -44, 238, 48, { w: 3 }) + L(176, 48, 238, 48, { w: 3 }) + T(0, -91, 'A', gras) + T(0, 18, 'B', gras) + T(166, -9, 'O', gras) + T(250, 5, 'D', gras) + T(250, 36, 'C', gras) + T(207, 66, 'boîte', { t: 13 });
            return exo({
              title: 'La boîte qui renverse les images', skill: 'Utiliser le papillon avec deux unités',
              statement: `${nom} perce un petit trou $O$ dans une boîte fermée. La lumière passe par ce trou et dessine sur le fond l'image renversée ${un}.${fig('Vue de côté. À gauche, un objet vertical [AB], A en haut. À droite, une boîte percée d\'un trou O. Au fond de la boîte, l\'image [CD], C en bas. A, O, C sont alignés, et B, O, D sont alignés sur une horizontale.', dessin)}Sur ce schéma, $(AB)$ et $(CD)$ sont parallèles. ${[`On donne $AB = ${nb(AB)}$ m, $OB = ${nb(OB)}$ m et $OD = ${d}$ cm. Quelle est la hauteur $CD$ de l'image, en **cm** ?`, `On donne $OB = ${nb(OB)}$ m, $OD = ${d}$ cm et $CD = ${h}$ cm. Quelle est la hauteur $AB$ ${de}, en **m** ?`, `On donne $AB = ${nb(AB)}$ m et $OD = ${d}$ cm. ${nom} veut une image de $${h}$ cm de haut. Quelle doit être la distance $OB$ entre le trou et ${le}, en **m** ?`][cas]}`,
              answer: rep(juste), hint1: 'Quels sont les deux triangles, et quel est leur point commun ? Regarde aussi les unités.', hint2: `Mets tout en centimètres : $${cas === 1 ? 'OB' : 'AB'} = ${nb(cas === 1 ? 100 * OB : 100 * AB)}$ cm${cas ? '' : ` et $OB = ${nb(100 * OB)}$ cm`}. Écris ensuite $\\dfrac{OD}{OB} = \\dfrac{CD}{AB}$.`,
              solution: `$(AC)$ et $(BD)$ se coupent en $O$, et $(AB) \\parallel (CD)$. D'après le théorème de Thalès, $\\dfrac{OD}{OB} = \\dfrac{CD}{AB}$.\n\nOn met tout en centimètres : ${[`$\\dfrac{${d}}{${nb(100 * OB)}} = \\dfrac{CD}{${nb(100 * AB)}}$.\n\nDonc $CD = \\dfrac{${d} \\times ${nb(100 * AB)}}{${nb(100 * OB)}} = ${h}$ cm.\n\nL'image mesure $${h}$ cm de haut.`, `$\\dfrac{${d}}{${nb(100 * OB)}} = \\dfrac{${h}}{AB}$.\n\nDonc $AB = \\dfrac{${nb(100 * OB)} \\times ${h}}{${d}} = ${nb(100 * AB)}$ cm.\n\nLa hauteur ${de} est de $${nb(AB)}$ m.`, `$\\dfrac{${d}}{OB} = \\dfrac{${h}}{${nb(100 * AB)}}$.\n\nDonc $OB = \\dfrac{${d} \\times ${nb(100 * AB)}}{${h}} = ${nb(100 * OB)}$ cm.\n\nLa distance $OB$ doit être de $${nb(OB)}$ m.`][cas]}`,
              fautes: prevues(juste, [[cas ? 100 * juste : juste / 100, `C'est la bonne longueur, mais en ${cas ? 'centimètres' : 'mètres'}. Relis l'unité demandée.`],
                [cas === 0 ? [AB * OB / d, 100 * AB * OB / d, 1e4 * AB * OB / d] : cas === 1 ? [h * d / OB, h * d / OB / 100, h * d / OB / 1e4] : [AB * h / d, 100 * AB * h / d, h * d / AB, h * d / AB / 100, h * d / AB / 1e4], 'C\'est ce qu\'on obtient en retournant un quotient. $OD$ et $CD$ sont dans le petit triangle, $OB$ et $AB$ dans le grand.'],
                [cas ? juste / 100 : 100 * juste, 'Toutes les longueurs ne sont pas dans la même unité. Convertis avant d\'écrire les quotients.']])
            });
          },
          () => { // la longueur utile part du bas du toit, pas du mur. Longueurs en cm ; debout : la distance, sinon la hauteur
            const { nom, il } = prenom(), debout = rnd(0, 1), [n, m, u, v] = cherche(() => [pick([4, 5, 6, 8, 10, 12]), rnd(2, 11), 5 * rnd(3, 16), 5 * rnd(5, 28)], ([n, m, u, v]) => { const [H, S, h, p] = [n * u, n * v, m * u, (n - m) * v]; return m < n && u !== v && H % 10 === 0 && S % 10 === 0 && H >= 200 && H <= 360 && S >= 320 && S <= 640 && H < 0.72 * S && (debout ? h >= 125 && h <= 185 && p >= 60 && p !== m * v : p >= 40 && p <= 80 && h >= 140) && new Set([H, S, h, p, H - h]).size === 5; });
            const [H, S, h, p, x] = [n * u, n * v, m * u, (n - m) * v, m * v], k = 250 / S, f = (z) => nb(z / 100), O = [0, 0], M = [x * k, 0], N = [x * k, -h * k], P = [S * k, 0], Q = [S * k, -H * k], juste = (debout ? p : h) / 100;
            return exo({
              title: 'Sous un toit en pente', skill: 'Trouver la longueur qui part du point commun',
              statement: `Dans un grenier, le toit rejoint le sol en $S$. Le mur $[PQ]$, vertical, mesure $${f(H)}$ m. Le sol $[SP]$ mesure $${f(S)}$ m.${fig(`Schéma : triangle SPQ, avec [SP] horizontal, [PQ] vertical et le toit [SQ]. M est sur [SP], N est sur [SQ] et [MN] est vertical. ${debout ? `[MN] représente ${nom}` : 'Une armoire occupe l\'espace entre [MN] et le mur'}.`, grand(O, P, Q) + petit(O, M, N) + (debout ? '' : rect(M[0], N[1], P[0] - M[0], -N[1], { fond: C.violet, f: 0.22, c: C.violet, w: 2.4 })) + L(M[0], M[1], N[0], N[1], { c: C.violet, w: 4 }) + T(-10, 16, 'S', gras) + T(M[0], 18, 'M', gras) + T(P[0] + 4, 18, 'P', gras) + T(Q[0] + 4, Q[1] - 8, 'Q', gras) + T(N[0] - 8, N[1] - 9, 'N', gras))}${debout ? `${nom} mesure $${f(h)}$ m. ${il === 'il' ? 'Il' : 'Elle'} part du mur et marche vers $S$, le dos droit. Quelle distance $PM$, en m, peut-${il} parcourir avant de toucher le toit ?` : `Une armoire, profonde de $${p}$ cm, est poussée contre le mur. Quelle hauteur $MN$, en m, peut-elle avoir au maximum ?`}`,
              answer: rep(juste), hint1: 'Des longueurs verticales sont parallèles. Quel est le point commun des deux triangles ? Quelles longueurs partent de ce point ?',
              hint2: debout ? `Calcule d'abord $SM$ : $\\dfrac{SM}{${f(S)}} = \\dfrac{${f(h)}}{${f(H)}}$. La question porte ensuite sur $PM$.` : `$[SM]$ part du point commun : $SM = SP - MP = ${f(S)} - ${f(p)} = ${f(x)}$ m.`,
              solution: `$(MN)$ et $(PQ)$ sont verticales, donc parallèles. Les triangles $SMN$ et $SPQ$ sont emboîtés.\n\nD'après le théorème de Thalès, $\\dfrac{SM}{SP} = \\dfrac{MN}{PQ}$.\n\n${debout ? `Donc $SM = ${f(S)} \\times \\dfrac{${f(h)}}{${f(H)}} = ${f(x)}$ m.\n\nOn part du mur : $PM = ${f(S)} - ${f(x)} = ${f(p)}$ m. ${nom} peut avancer de $${f(p)}$ m avant de toucher le toit.` : `$MP = ${p}$ cm, soit $${f(p)}$ m. Donc $SM = ${f(S)} - ${f(p)} = ${f(x)}$ m.\n\n$MN = ${f(H)} \\times \\dfrac{${f(x)}}{${f(S)}} = ${f(h)}$ m. L'armoire peut mesurer $${f(h)}$ m de haut au maximum.`}`,
              fautes: prevues(juste, debout ? [[x / 100, 'C\'est la distance $SM$, mesurée depuis le bas du toit. On demande $PM$, mesurée depuis le mur.'], [(H - h) / 100, `C'est l'écart entre $PQ$ et $MN$. Le toit ne descend pas d'autant de mètres qu'on avance : écris des quotients.`], [Math.abs(S * H / h - S) / 100, 'C\'est ce qu\'on obtient en retournant un quotient. $[SM]$ est dans le petit triangle : $SM$ est plus court que $SP$.']]
                : [[H * p / S / 100, 'C\'est ce qu\'on obtient en mesurant depuis $S$. L\'armoire est contre le mur : quelle distance y a-t-il entre $S$ et $M$ ?'], [H * S / x / 100, 'Ce serait plus haut que le mur. Un quotient est retourné : le même triangle doit être en haut des deux côtés du signe égal.'], [(H - p) / 100, `Tu as retiré la profondeur à la hauteur du mur. Le toit ne descend pas d'autant de mètres qu'on avance : écris des quotients.`]])
            });
          }
        ],
        4: [
          () => { // deux papillons à la suite : la hauteur du croisement ne dépend pas de l'écart entre les poteaux
            const [a, b] = cherche(() => [rnd(4, 32) / 2, rnd(4, 32) / 2], ([a, b]) => a !== b && 10 * a * b % (a + b) === 0 && a < 5 * b && b < 5 * a && ![a, b, Math.abs(a - b)].includes(a * b / (a + b))), h = a * b / (a + b), ils = pick(['poteau', 'mât']), s = ils === 'mât' ? 's' : 'x';
            const k = 120 / Math.max(a, b), l = 250, A = [0, -a * k], B = [0, 0], Cc = [l, -b * k], D = [l, 0], K = [l * a / (a + b), -h * k], H = [K[0], 0], pgcd = G.gcd(2 * a, 2 * b), [p, q] = [2 * a / pgcd, 2 * b / pgcd], quotient = p > 1 ? frac(q, p) : String(q);
            return exo({
              title: 'Deux câbles croisés', skill: 'Enchaîner deux configurations de Thalès',
              statement: `Deux ${ils}${s} verticaux, $[AB]$ et $[CD]$, mesurent $${nb(a)}$ m et $${nb(b)}$ m. Deux câbles tendus relient le haut de chaque ${ils} au pied de l'autre. Ils se croisent en $K$.${fig('Deux segments verticaux [AB] et [CD], B et D sur le sol. Les segments [AD] et [CB] se croisent en K. H est le point du sol situé sous K.', L(-22, 0, l + 22, 0, { c: C.gris }) + trait(A, D, { c: C.bleu, w: 2.4 }) + trait(Cc, B, { c: C.orange, w: 2.4 }) + trait(A, B, { w: 5 }) + trait(Cc, D, { w: 5 }) + trait(K, H, { c: C.rouge, w: 2.4, d: '5 4' }) + point(K) + T(0, A[1] - 9, 'A', gras) + T(0, 19, 'B', gras) + T(l, Cc[1] - 9, 'C', gras) + T(l, 19, 'D', gras) + T(K[0], K[1] - 13, 'K', gras) + T(H[0], 19, 'H', gras))}À quelle hauteur $KH$ du sol se croisent-ils, en m ?\n\n*L'écart entre les ${ils}${s} n'est pas donné : on peut s'en passer.*`,
              answer: rep(h), hint1: 'Cherche deux configurations de Thalès. Un papillon de sommet $K$ d\'abord, puis deux triangles emboîtés de sommet $D$.', hint2: `Dans le papillon, $\\dfrac{KD}{KA} = \\dfrac{CD}{AB} = ${quotient}$. Donc $[DA]$ est formé de $${p + q}$ parts égales, dont $${q}$ pour $[DK]$.`,
              solution: `**Le papillon de sommet $K$.** $(AB)$ et $(CD)$ sont verticales, donc parallèles : $\\dfrac{KD}{KA} = \\dfrac{CD}{AB} = \\dfrac{${nb(b)}}{${nb(a)}}${p === a ? '' : ` = ${quotient}`}$.\n\nSi $KD$ mesure $${q}$ part${q > 1 ? 's' : ''}, $KA$ en mesure $${p}$ et $DA$ en mesure $${p + q}$. Donc $\\dfrac{DK}{DA} = ${frac(q, p + q)}$.\n\n**Le triangle $DAB$.** $(KH)$ et $(AB)$ sont parallèles : $\\dfrac{KH}{AB} = \\dfrac{DK}{DA} = ${frac(q, p + q)}$.\n\nDonc $KH = ${nb(a)} \\times ${frac(q, p + q)} = ${nb(h)}$ m.`,
              fautes: prevues(h, [[(a + b) / 2, `C'est la moyenne des deux hauteurs. Regarde la figure : le croisement est plus bas que le haut du plus petit ${ils}.`], [[a * a / (a + b), b * b / (a + b)], 'C\'est ce qu\'on obtient en échangeant les parts de $[KA]$ et de $[KD]$. Dans le triangle $DAB$, on part du sommet $D$.'], [Math.min(a, b) / 2, `C'est la moitié du plus petit ${ils}. Le croisement serait à mi-hauteur si les deux ${ils}${s} étaient égaux.`], [[a * a / b, b * b / a], `Attention, $\\dfrac{CD}{AB}$ compare $KD$ et $KA$. Pour calculer $KH$, il faut $\\dfrac{DK}{DA}$, avec la longueur totale $DA$.`]])
            });
          },
          () => { // AP/AN = AM/AB = AN/AC : le même quotient intermédiaire. cas 0 : AC ; 1 : NC ; 2 : AP ; 3 : AN
            const cas = rnd(0, 3), [x, y, z] = cherche(() => { const [p, q] = pick([[2, 3], [3, 4], [3, 5], [4, 5], [5, 6], [5, 7], [4, 7], [5, 8], [6, 7], [7, 10], [5, 9]]), u = pick([1, 2, 4, 5, 10, 15, 20, 30]); return [p * p * u, p * q * u, q * q * u]; }, ([x, y, z]) => x >= 15 && z <= 300 && new Set([x, y, z, z - y, y - x]).size === 5).map((v) => v / 10), t = y / z;
            const A = [80, 0], B = [0, 150], D = [255, 150], sur = (P, k) => [A[0] + (P[0] - A[0]) * k, A[1] + (P[1] - A[1]) * k], M = sur(B, t), N = sur(D, t), P = sur(D, t * t), u = ['AC', 'NC', 'AP', 'AN'][cas], juste = [z, z - y, x, y][cas], [d1, d2] = [[['AP', x], ['AN', y]], [['AP', x], ['AN', y]], [['AN', y], ['AC', z]], [['AP', x], ['AC', z]]][cas];
            return exo({
              title: 'Deux paires de parallèles', skill: 'Utiliser un quotient intermédiaire',
              statement: `$M$ est sur $[AB]$, $P$ et $N$ sont sur $[AC]$. En bleu, $(MN) \\parallel (BC)$. En violet, $(MP) \\parallel (BN)$.${fig('Trois points A, B et C reliés par des segments. M est sur [AB]. P et N sont sur [AC], dans l\'ordre A, P, N, C. En bleu : (MN), parallèle à (BC). En violet : (MP), parallèle à (BN).', polygone([A, B, D]) + trait(M, N, { c: C.bleu, w: 2.8 }) + trait(B, D, { c: C.bleu, w: 2.8 }) + trait(M, P, { c: C.violet, w: 2.8 }) + trait(B, N, { c: C.violet, w: 2.8 }) + T(A[0], -8, 'A', gras) + T(-10, 162, 'B', gras) + T(265, 162, 'C', gras) + T(M[0] - 13, M[1] + 1, 'M', gras) + T(N[0] + 13, N[1], 'N', gras) + T(P[0] + 13, P[1], 'P', gras))}On donne $${d1[0]} = ${nb(d1[1])}$ cm et $${d2[0]} = ${nb(d2[1])}$ cm. Calculer $${u}$, en cm.`,
              answer: rep(juste), hint1: 'Écris les quotients égaux donnés par les droites bleues, puis ceux donnés par les droites violettes. Lequel se retrouve deux fois ?', hint2: 'Les droites bleues donnent $\\dfrac{AM}{AB} = \\dfrac{AN}{AC}$. Les violettes donnent $\\dfrac{AM}{AB} = \\dfrac{AP}{AN}$.',
              solution: `Dans les triangles $AMN$ et $ABC$, $(MN) \\parallel (BC)$ : $\\dfrac{AM}{AB} = \\dfrac{AN}{AC}$.\n\nDans les triangles $AMP$ et $ABN$, $(MP) \\parallel (BN)$ : $\\dfrac{AM}{AB} = \\dfrac{AP}{AN}$.\n\nLes deux quotients sont égaux à $\\dfrac{AM}{AB}$. Donc $\\dfrac{AP}{AN} = \\dfrac{AN}{AC}$.\n\n${cas < 2 ? `$\\dfrac{${nb(x)}}{${nb(y)}} = \\dfrac{${nb(y)}}{AC}$, donc $AC = \\dfrac{${nb(y)} \\times ${nb(y)}}{${nb(x)}} = ${nb(z)}$ cm.${cas ? `\n\nEnfin, $NC = AC - AN = ${nb(z)} - ${nb(y)} = ${nb(z - y)}$ cm.` : ''}` : cas === 2 ? `$\\dfrac{AP}{${nb(y)}} = \\dfrac{${nb(y)}}{${nb(z)}}$, donc $AP = \\dfrac{${nb(y)} \\times ${nb(y)}}{${nb(z)}} = ${nb(x)}$ cm.` : `$\\dfrac{${nb(x)}}{AN} = \\dfrac{AN}{${nb(z)}}$, donc $AN^2 = ${nb(x)} \\times ${nb(z)} = ${nb(x * z)}$.\n\n$AN$ est une longueur : c'est le nombre positif dont le carré est $${nb(x * z)}$. $AN = ${nb(y)}$ cm.`}`,
              fautes: prevues(juste, [
                [[[2 * y - x, x + y], [y - x], [2 * y - z, z - y], [(x + z) / 2]][cas], cas === 3 ? 'C\'est la moyenne de $AP$ et de $AC$. Or les longueurs ne sont pas régulièrement espacées : ce sont les quotients qui sont égaux.' : 'C\'est ce qu\'on obtient en ajoutant ou en retirant des longueurs. Or les écarts ne sont pas égaux : ce sont les quotients qui sont égaux.'],
                ...(cas === 1 ? [[z, 'C\'est la longueur $AC$. On demande $NC$, le reste du côté $[AC]$ après $N$.']] : cas === 3 ? [[x * z, 'C\'est la valeur de $AN^2$. Quel nombre positif a ce carré ?'], [x * z / 2, 'Tu as pris la moitié de $AN^2$. On cherche le nombre positif qui, multiplié par lui-même, donne $AN^2$.']] : []),
                ...(cas === 0 ? [[[x, x * x / y], 'Cette longueur est trop petite. Sur $[AC]$, on lit $A$, $P$, $N$, $C$ dans cet ordre : $AC$ est plus grand que $AN$. Vérifie le sens de tes quotients.']] : cas === 2 ? [[[z, z * z / y], 'Cette longueur est trop grande. Sur $[AC]$, on lit $A$, $P$, $N$, $C$ dans cet ordre : $AP$ est plus petit que $AN$. Vérifie le sens de tes quotients.']] : [])])
            });
          },
          () => { // plus la marionnette est près de la lampe, plus l'ombre est grande. Longueurs en cm
            const { nom } = prenom(), [D, h, r, x] = cherche(() => [pick([200, 240, 250, 300, 360, 400]), pick([15, 20, 24, 25, 30, 36, 40]), pick([2, 2.5, 3, 4, 5, 6]), 10 * rnd(3, 25)], ([D, h, r, x]) => D / r % 5 === 0 && D / r >= 40 && h * r % 1 === 0 && h * r >= 50 && h * r <= 160 && x < D - 30 && Math.abs(x - D / r) >= 10 && h * D / x % 1 === 0 && h * D / x <= 200 && new Set([D, h, h * r, x, D / r, Math.abs(x - D / r)]).size === 6), S = h * r, y = D / r, juste = Math.abs(x - y), s1 = h * D / x, m = (z) => nb(z / 100);
            const X = Math.max(60, Math.min(200, 270 * x / D)), lampe = [0, 0], M = [X, 0], N = [X, -52 * X / 135], P = [270, 0], Q = [270, -104];
            return exo({
              title: 'L\'ombre d\'une marionnette', skill: 'Trouver la position qui donne une taille voulue',
              statement: `Une lampe $L$ éclaire un mur, à $LP = ${m(D)}$ m. ${nom} tient une marionnette $[MN]$, haute de $${h}$ cm, à $${m(x)}$ m de la lampe. Son ombre sur le mur est $[PQ]$.${fig('Schéma vu de côté : la lampe L, la marionnette [MN] et le mur [PQ]. L, M, P sont alignés sur une horizontale, L, N, Q sont alignés, et [MN] et [PQ] sont verticaux.', grand(lampe, P, Q) + petit(lampe, M, N) + trait(M, N, { c: C.violet, w: 5 }) + L(270, 12, 270, -124, { w: 3 }) + L(273, -104, 273, 0, { c: C.gris, w: 6 }) + cercle(0, 0, 6, { fond: C.orange, f: 1, c: C.orange }) + T(0, 22, 'L', gras) + T(M[0], 19, 'M', gras) + T(N[0] - 6, N[1] - 9, 'N', gras) + T(284, 6, 'P', gras) + T(286, -100, 'Q', gras) + T(270, -131, 'mur', { t: 13 }))}${nom} veut une ombre de $${S}$ cm de haut. De combien de centimètres faut-il déplacer la marionnette ?\n\n*Elle reste verticale, et $M$ reste sur $[LP]$.*`,
              answer: rep(juste), hint1: 'Cherche d\'abord à quelle distance de la lampe la marionnette doit être. Mets toutes les longueurs dans la même unité.', hint2: `Dans la nouvelle position, $\\dfrac{LM}{LP} = \\dfrac{MN}{PQ}$, soit $\\dfrac{LM}{${D}} = \\dfrac{${h}}{${S}}$.`,
              solution: `**La nouvelle position.** $(MN)$ et $(PQ)$ sont verticales, donc parallèles. D'après le théorème de Thalès, $\\dfrac{LM}{LP} = \\dfrac{MN}{PQ}$.\n\nEn centimètres : $\\dfrac{LM}{${D}} = \\dfrac{${h}}{${S}}$, donc $LM = ${D} \\times \\dfrac{${h}}{${S}} = ${nb(y)}$ cm.\n\n**Le déplacement.** La marionnette était à $${x}$ cm de la lampe. Il faut ${y < x ? `la rapprocher de $${x} - ${nb(y)} = ${nb(juste)}$ cm` : `l'éloigner de $${nb(y)} - ${x} = ${nb(juste)}$ cm`}.\n\nPlus la marionnette est ${y < x ? 'près' : 'loin'} de la lampe, plus l'ombre est ${y < x ? 'grande' : 'petite'}.`,
              fautes: prevues(juste, [[y, 'C\'est la nouvelle distance entre la lampe et la marionnette. On demande de combien il faut la déplacer.'], [D - y, 'C\'est la distance entre la nouvelle position et le mur. Dans les triangles, les longueurs partent de la lampe $L$.'], [Math.abs(x * S / s1 - x), 'C\'est ce qu\'on obtient en pensant « distance plus grande, ombre plus grande ». C\'est l\'inverse : en approchant la marionnette de la lampe, on agrandit l\'ombre.'], [juste / 100, 'C\'est la bonne longueur, mais en mètres. Relis l\'unité demandée.'], [Math.abs(S - s1), 'C\'est la différence entre les deux ombres. On demande le déplacement de la marionnette.']])
            });
          }
        ]
      };
    }
  });
})();

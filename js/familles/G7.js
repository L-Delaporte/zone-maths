/**
 * G7 (3e, Triangles semblables) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Sur les figures, comme dans le cours : un arc rouge, deux arcs bleus, trois arcs verts ; le même codage marque le même angle.
 * Recalcul indépendant : scripts/tests/familles/G7.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, nb, fr, frac, rep, liste, exo, qcm, multi, ordre } = G.atelier;
  const { C, T, L, polygone, cercle, nom, cote, droit, angle, fig } = G.atelierFigures;

  // ------------------------------------------------------------------ messages
  const MULTIPLIE = 'Dans des triangles semblables, on multiplie toutes les longueurs par un même nombre. On n\'ajoute pas.';
  /** Une valeur fausse et ses arrondis au centième et au dixième ; rien si elle est négative ou juste */
  const valeurs = (x, juste) => (x > 0 && Number.isFinite(x) && Math.abs(x - juste) > 1e-9 ? [x, +x.toFixed(2), +x.toFixed(1)] : []).filter((v, i, t) => t.indexOf(v) === i && Math.abs(v - x) <= x / 20 && Math.abs(v - juste) > 1e-9).map((v) => String(+v.toFixed(6)).replace('.', ','));
  /** Erreurs prévues : [valeur ou liste de valeurs, message]. Une même réponse n'a qu'un message : le premier, le plus probable */
  const prevues = (juste, l) => { const vues = new Set(); return l.map(([v, m]) => ({ a: [...new Set([].concat(v).flatMap((x) => valeurs(x, juste)))].filter((t) => !vues.has(t) && vues.add(t)), m })).filter((e) => e.a.length); };

  // ------------------------------------------------------------------ figures
  const RAD = Math.PI / 180, sin = (d) => Math.sin(d * RAD), TEINTES = [C.encre, C.rouge, C.bleu, C.vert], ARCS = ['un arc', 'deux arcs', 'trois arcs'];
  const centre = (P) => [0, 1].map((i) => P.reduce((s, p) => s + p[i], 0) / P.length);
  const cadre = (P) => [0, 1].map((i) => { const v = P.map((p) => p[i]); return [Math.min(...v), Math.max(...v)]; });
  const decale = (P, x, y) => P.map((p) => [p[0] + x, p[1] + y]);
  /** Point à la distance l de l'origine, dans la direction de a degrés */
  const dir = (l, a) => [l * Math.cos(a * RAD), l * sin(a)];
  /** Triangle d'angles a et b (en degrés) à ses deux premiers sommets ; son plus grand côté mesure 1 */
  const gabarit = (a, b) => { const l = [sin(a), sin(b), sin(a + b)].map((v, i, t) => v / Math.max(...t)); return [[0, 0], [l[2], 0], [l[1] * Math.cos(a * RAD), -l[1] * sin(a)]]; };
  /** P multiplié par k, retourné si m vaut -1, tourné de t degrés, puis posé dans le coin (0, 0) */
  const pose = (P, k, t, m = 1) => { const c = Math.cos(t * RAD), s = sin(t), Q = P.map(([a, b]) => [k * (m * a * c - b * s), k * (m * a * s + b * c)]), [X, Y] = cadre(Q); return decale(Q, -X[0], -Y[0]); };
  /** Angle marqué de n arcs, avec sa couleur */
  const marque = (S, A, B, n, R) => {
    const a = Math.atan2(A[1] - S[1], A[0] - S[0]), P = [S]; let e = Math.atan2(B[1] - S[1], B[0] - S[0]) - a, s = '';
    while (e > Math.PI) e -= 2 * Math.PI; while (e < -Math.PI) e += 2 * Math.PI;
    for (let i = 0; i <= 8; i++) P.push([S[0] + R * Math.cos(a + e * i / 8), S[1] + R * Math.sin(a + e * i / 8)]);
    for (let i = 0; i < n; i++) s += angle(S, A, B, '', { c: TEINTES[n], r: R - 4 * i });
    return polygone(P, { fond: TEINTES[n], f: 0.25, w: 0 }) + s;
  };
  /** Triangle P dont les angles portent un, deux et trois arcs, avec les noms de ses sommets */
  const code3 = (P, noms) => polygone(P, { fond: C.gris, f: 0.07, w: 2.2 }) + P.map((S, i) => marque(S, P[(i + 1) % 3], P[(i + 2) % 3], i + 1, 20)).join('') + P.map((S, i) => nom(S, noms[i], centre(P))).join('');
  const codes = (n) => liste(n.map((s, i) => `${ARCS[i]} en ${s}`));
  /** Deux triangles semblables côte à côte ; n1[i] et n2[i] portent i + 1 arcs. Le second a tourné, et il est parfois retourné */
  const paire = (n1, n2) => {
    const [a, b] = cherche(() => [rnd(34, 104), rnd(34, 104)], ([x, y]) => { const l = [x, y, 180 - x - y].sort((u, v) => u - v); return l[0] > 33 && l[1] - l[0] > 13 && l[2] - l[1] > 13; }), M = gabarit(a, b);
    const k = pick([0.75, 0.8, 1.2, 1.3]), u = k > 1 ? 112 : 142, m = pick([1, -1]);
    const [P, Q] = cherche(() => [pose(M, u, pick([0, 0, 180, 20, -25])), pose(M, u * k, rnd(5, 31) * 10, m)], (t) => { const [p, q] = t.map(cadre); return p[0][1] + q[0][1] < 242 && Math.max(p[1][1], q[1][1]) < 150; });
    const [p, q] = [P, Q].map(cadre), h = Math.max(p[1][1], q[1][1]);
    return { k, P, Q, dessin: fig(`Deux triangles semblables. Celui de gauche a ${codes(n1)}. Celui de droite${m < 0 ? ', retourné,' : ', tourné,'} a ${codes(n2)}.`, code3(decale(P, 0, (h - p[1][1]) / 2), n1) + code3(decale(Q, p[0][1] + 46, (h - q[1][1]) / 2), n2)) };
  };
  /** Deux noms de triangles sans lettre commune */
  const PAIRES = [['KLM', 'RST'], ['GHK', 'UVW'], ['RST', 'MNP'], ['LMN', 'UVW'], ['EFG', 'RST'], ['PRS', 'KLM'], ['FGH', 'MNP'], ['MNP', 'UVW'], ['RST', 'EFG'], ['UVW', 'KLM']];
  const lettres = () => pick(PAIRES).map((s) => s.split(''));
  /** Pour une réponse de deux lettres : ces paires ne se lisent dans aucun message, même sans ses espaces (« il joint » contient LJ) */
  const RARES = [['KLM', 'GHJ'], ['KLM', 'VWX'], ['GHJ', 'VWX'], ['FGH', 'KLM'], ['FGH', 'VWX'], ['JKL', 'FGH'], ['JKL', 'VWX']];

  // ------------------------------------------------------------------ palier 1
  const palier1 = [
    () => {
      // nom demandé : lettres de A à H (sinon l'aide sous le champ dit « en toutes lettres »), dont G ou H (sinon le site le prend pour des étapes à ranger)
      const [N1, N2] = [['KLM', 'RST', 'MNP', 'UVW', 'LMN', 'PRS'], ['EFG', 'FGH', 'EFH', 'EGH', 'DFG']].map((l) => pick(l).split('')), { n1, n2, o } = cherche(() => ({ n1: melange(N1), n2: melange(N2), o: melange([0, 1, 2]) }), (x) => x.o.map((i) => x.n2[i]).join('') !== N2.join(''));
      const un = o.map((i) => n1[i]).join(''), bon = o.map((i) => n2[i]).join(''), ordres = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map((p) => p.map((i) => N2[i]).join(''));
      const message = (r) => {
        const places = [0, 1, 2].filter((i) => r[i] === bon[i]).length;
        if (r === N2.join('')) return `Ces lettres sont dans l'ordre alphabétique. L'ordre à suivre est celui des arcs du triangle $${un}$.`;
        if (r === n2.join('')) return `Tu as suivi le nombre d'arcs : un, deux, trois. Mais dans le nom $${un}$, les arcs ne viennent pas dans cet ordre.`;
        return places ? 'Un seul sommet est à sa place. Compare les arcs des deux autres, un par un.' : `Aucun sommet n'est à sa place. Commence par $${un[0]}$ : combien d'arcs porte-t-il ? Cherche le même codage dans l'autre triangle.`;
      };
      return exo({
        title: 'Nommer les triangles dans le même ordre', skill: 'Associer les sommets homologues',
        statement: `${paire(n1, n2).dessin}Les angles codés de la même façon ont la même mesure : ces triangles sont semblables. Celui de gauche s'appelle $${un}$.\n**Comment nommer celui de droite, en gardant l'ordre des sommets homologues ?**\n\n*Écrire trois lettres à la suite, par exemple XYZ.*`,
        answer: bon, placeholder: '3 lettres', acceptedAnswers: [...[' ', '-', ', ', ' - '].map((s) => bon.split('').join(s)), `triangle ${bon}`],
        hint1: `Lis le nom $${un}$ lettre par lettre. Combien d'arcs porte le sommet $${un[0]}$ ?`,
        hint2: `Dans $${un}$, on rencontre ${ARCS[o[0]]}, puis ${ARCS[o[1]]}, puis ${ARCS[o[2]]}. Suis le même ordre dans l'autre triangle.`,
        solution: `On associe les sommets qui portent le même codage :\n${o.map((i) => `• $${n1[i]}$ porte ${ARCS[i]}, comme $${n2[i]}$.`).join('\n')}\nLe triangle de droite se nomme donc $${bon}$.`,
        fautes: [...ordres.filter((r) => r !== bon).map((r) => ({ a: r, m: message(r) })), { a: un, m: 'C\'est le nom du triangle de gauche. On cherche celui de l\'autre triangle.' }, { a: /./, m: 'Écris les trois lettres du triangle de droite à la suite, une seule fois chacune.' }]
      });
    },

    () => {
      const [u, v] = tire(pick(RARES), 2).map((l) => melange(l.split('')).join('')), [[i, j], [k, l]] = tire([[0, 1], [1, 2], [0, 2]], 2), RANG = ['la première', 'la deuxième', 'la troisième'];
      const c = (s, a, b) => s[a] + s[b], bon = c(v, k, l), reste = [[0, 1], [1, 2], [0, 2]].find(([a, b]) => c(v, a, b) !== bon && c(v, a, b) !== c(v, i, j));
      return exo({
        title: 'Lire les côtés homologues dans les noms', skill: 'Associer les côtés homologues',
        statement: `Les triangles $${u}$ et $${v}$ sont semblables. Leurs noms sont écrits dans l'ordre des sommets homologues.\n$$\\frac{${c(v, i, j)}}{${c(u, i, j)}} = \\frac{?}{${c(u, k, l)}}$$\n**Quels sommets faut-il écrire à la place du point d'interrogation ?**\n\n*Écrire leurs lettres, par exemple AB.*`,
        answer: bon, answerType: 'lettres', placeholder: '2 lettres',
        hint1: `Quelles lettres du nom $${u}$ sont dans $[${c(u, k, l)}]$ : la première, la deuxième, la troisième ?`,
        hint2: `$[${c(u, k, l)}]$ joint ${RANG[k]} et ${RANG[l]} lettre de $${u}$. Prends les lettres de même rang dans $${v}$.`,
        solution: `Les lettres de même rang se correspondent : ${liste([0, 1, 2].map((x) => `$${u[x]}$ avec $${v[x]}$`))}.\nLe côté $[${c(u, k, l)}]$ joint ${RANG[k]} et ${RANG[l]} lettre de $${u}$. Son homologue est donc $[${bon}]$ :\n$$\\frac{${c(v, i, j)}}{${c(u, i, j)}} = \\frac{${bon}}{${c(u, k, l)}}$$`,
        fautes: [{ a: c(v, i, j), m: `Ce côté est déjà dans le premier quotient : il correspond à $[${c(u, i, j)}]$.` },
          { a: c(v, ...reste), m: `Ce côté joint ${RANG[reste[0]]} et ${RANG[reste[1]]} lettre de son triangle. Et $[${c(u, k, l)}]$, quelles lettres de $${u}$ joint-il ?` },
          { a: [[0, 1], [1, 2], [0, 2]].map(([a, b]) => c(u, a, b)), m: `C'est un côté de $${u}$. Dans chaque quotient, il faut un côté de chaque triangle.` },
          { a: [0, 1, 2].flatMap((a) => [0, 1, 2].map((b) => u[a] + v[b])), m: 'Ces deux sommets ne sont pas dans le même triangle : ils ne forment pas un côté.' },
          { a: /./, m: 'On attend deux lettres, prises dans les noms des triangles : les extrémités d\'un côté.' }]
      });
    },

    () => {
      const cas = pick(['égaux', 'semblables', 'semblables', 'ajout', 'presque']), d = rnd(1, 4);
      // le second triangle existe vraiment, et il n'est pas presque plat (« presque » allonge un seul côté)
      const { base, second } = cherche(() => {
        const b = pick([[3, 5, 6], [4, 5, 7], [5, 6, 9], [4, 7, 9], [6, 7, 9], [5, 7, 10], [3, 4, 6], [5, 8, 9], [6, 8, 11], [7, 8, 10]]), k = pick([2, 3, 10, 0.5]), i = rnd(0, 2);
        return { base: b, second: cas === 'égaux' ? b : cas === 'ajout' ? b.map((x) => x + d) : b.map((x, r) => x * k + (cas === 'presque' && r === i ? pick(k === 0.5 ? [0.5, 1] : [1, 2]) : 0)) };
      }, ({ second: s }) => 2 * Math.max(...s) < 0.98 * (s[0] + s[1] + s[2]));
      const [p, s] = cherche(() => [melange(base), melange(second)], ([x, y]) => cas !== 'égaux' || x.join() !== y.join()), dit = (l) => liste(l.map((x) => `$${nb(x)}$ cm`)), tri = [...second].sort((x, y) => x - y);
      const E = 'Semblables et égaux', S = 'Semblables, mais pas égaux', X = 'Égaux, mais pas semblables', N = 'Ni semblables ni égaux', IMPOSSIBLE = 'Deux triangles égaux sont superposables : ils ont aussi les mêmes angles. Relis la définition de deux triangles semblables.', RANGE = 'L\'ordre dans lequel les longueurs sont écrites ne compte pas. Compare petit avec petit, moyen avec moyen, grand avec grand.';
      const [bon, faux] = cas === 'égaux' ? [E, [[S, RANGE], [X, IMPOSSIBLE], [N, RANGE]]] : cas === 'semblables' ? [S, [[E, 'Deux triangles égaux ont les mêmes longueurs. Est-ce le cas ici ?'], [X, IMPOSSIBLE], [N, `${RANGE} Calcule les trois quotients.`]]]
        : [N, [[E, 'Deux triangles égaux ont les mêmes longueurs. Est-ce le cas ici ?'], [S, cas === 'ajout' ? `Compare les différences, puis les quotients. ${MULTIPLIE}` : 'Calcule les trois quotients, petit sur petit, moyen sur moyen, grand sur grand. Il faut les trois, pas un ou deux.'], [X, IMPOSSIBLE]]];
      const quot = tri.map((x, r) => [x, base[r]]), ecrit = ([x, y]) => `$${frac(x, y)} ${Number.isInteger(+(x / y * 100).toFixed(8)) ? '=' : '\\approx'} ${nb(+(x / y).toFixed(2))}$`;
      return qcm({
        title: 'Semblables, égaux, ou ni l\'un ni l\'autre ?', skill: 'Distinguer triangles semblables et triangles égaux',
        statement: `Un premier triangle a des côtés de ${dit(p)}. Un second triangle a des côtés de ${dit(s)}.\n**Que peut-on dire de ces deux triangles ?**`,
        bon, faux,
        hint1: 'Range les longueurs de chaque triangle dans l\'ordre croissant. Sont-elles égales ? Sont-elles proportionnelles ?',
        hint2: `Dans l'ordre croissant : $${base.map(nb).join('$ ; $')}$ pour le premier, $${tri.map(nb).join('$ ; $')}$ pour le second.`,
        solution: `Dans l'ordre croissant, le premier triangle a pour côtés $${base.map(nb).join('$ ; $')}$ et le second $${tri.map(nb).join('$ ; $')}$ (en cm).\n${cas === 'égaux' ? 'Les longueurs sont les mêmes : les triangles sont **égaux**. Ils ont donc les mêmes angles, et ils sont aussi **semblables**.' : `Les trois quotients : ${quot.map(ecrit).join(' ; ')}.\n${cas === 'semblables' ? 'Ils sont égaux : les triangles sont **semblables**. Leurs longueurs sont différentes : ils ne sont pas égaux.' : `Ils ne sont pas tous égaux : les triangles ne sont pas semblables, et donc pas égaux non plus.${cas === 'ajout' ? ` On a ajouté $${d}$ cm à chaque côté, ce qui change la forme.` : ''}`}`}`
      });
    },

    () => {
      // côtés de l'angle droit, dans le triangle bleu puis dans le bon triangle
      const [a, b, c, d] = pick([[1, 2, 2, 4], [1, 2, 3, 6], [2, 4, 1, 2], [2, 4, 3, 6], [3, 6, 1, 2], [3, 6, 2, 4], [2, 3, 4, 6], [4, 6, 2, 3], [1, 3, 2, 6], [2, 6, 1, 3]]), semblable = (x, y) => x * b === y * a;
      const ajout = melange([1, 2, 3, -1, -2]).map((e) => [a + e, b + e, e]).find(([x, y]) => x > 0 && y < 7), autres = [];
      for (let x = 1; x < 6; x++) for (let y = x + 1; y < 7; y++) if (!semblable(x, y) && (x !== ajout[0] || y !== ajout[1])) autres.push([x, y, 0]);
      const u = 15, T4 = melange([[c, d, 0], ajout, ...tire(autres, 2)]), n = T4.findIndex(([x, y]) => x === c && y === d) + 1;
      // Triangle rectangle de côtés x et y carreaux dans une case de l carreaux sur h, placée en (X, Y) ; renvoie aussi le coin opposé à l'angle droit
      const place = ([x, y], X, Y, l, h, couche) => {
        const [w, v] = couche ? [y, x] : [x, y], i = X + Math.floor((l - w) / 2), j = Y + Math.floor((h - v) / 2), P = [[i, j], [i + w, j], [i + w, j + v], [i, j + v]].map((p) => [p[0] * u, p[1] * u]), s = rnd(0, 3);
        return [[P[s], P[(s + 1) % 4], P[(s + 3) % 4]], P[(s + 2) % 4]];
      };
      let g = ''; for (let i = 0; i <= 22; i++) g += L(i * u, 0, i * u, 14 * u, { c: C.gris, w: 0.5 }); for (let j = 0; j <= 14; j++) g += L(0, j * u, 22 * u, j * u, { c: C.gris, w: 0.5 });
      const [D] = place([a, b], 0, 3, 8, 8, b < 6 && pick([true, false])), dessins = T4.map((t, i) => {
        const [P, Z] = place(t, i % 2 ? 15 : 8, i > 1 ? 7 : 0, 7, 7, pick([true, false])), m = centre(P), e = Math.hypot(Z[0] - m[0], Z[1] - m[1]), z = [Z[0] - (Z[0] - m[0]) * 4 / e, Z[1] - (Z[1] - m[1]) * 4 / e];
        return polygone(P, { fond: C.orange, f: 0.35, w: 2 }) + cercle(z[0], z[1], 10, { fond: C.fond, f: 1, c: C.encre, w: 1.4 }) + T(z[0], z[1] + 5, String(i + 1), { g: 700 });
      }).join('');
      const quot = (x, y) => { const q = Number.isInteger(2 * x / y) ? nb(x / y) : fr(x, y), f = frac(x, y); return f === q ? `$${f}$` : `$${f} = ${q}$`; }, V = c > a ? 'agrandissement' : 'réduction';
      return exo({
        title: 'Même forme sur un quadrillage', skill: 'Reconnaître des triangles semblables',
        statement: `${fig(`Quadrillage avec cinq triangles rectangles. Le triangle bleu, à gauche : les côtés de son angle droit mesurent ${a} et ${b} carreaux. ${T4.map(([x, y], i) => `Triangle ${i + 1} : ${x} et ${y} carreaux.`).join(' ')}`, g + polygone(D, { fond: C.bleu, f: 0.45, w: 2 }) + dessins, 3)}Tous ces triangles sont rectangles.\n**Quel triangle numéroté est semblable au triangle bleu ?**\n\n*Écrire son numéro.*`,
        answer: String(n), acceptedAnswers: ['triangle ', 'le triangle ', 'n° ', 'n°', 'numéro '].map((s) => s + n),
        hint1: 'Compte les carreaux des deux côtés de l\'angle droit, dans le triangle bleu puis dans les autres.',
        hint2: 'Divise le petit côté par le petit côté, puis le grand par le grand. Les deux quotients doivent être égaux.',
        solution: `Dans le triangle bleu, les côtés de l'angle droit mesurent $${a}$ et $${b}$ carreaux. Dans le triangle ${n}, ils mesurent $${c}$ et $${d}$ carreaux.\nOn compare petit avec petit, et grand avec grand : ${quot(c, a)} et ${quot(d, b)}.\nLes deux côtés sont multipliés par le même nombre, et l'angle droit est gardé : c'est une ${V}, donc les triangles sont semblables.`.replace('une agrandissement', 'un agrandissement'),
        fautes: T4.map(([x, y, e], i) => ({ a: [String(i + 1), `triangle ${i + 1}`], m: e ? `Dans le triangle ${i + 1}, les côtés de l'angle droit mesurent $${x}$ et $${y}$ carreaux : on a ${e > 0 ? 'ajouté' : 'enlevé'} $${Math.abs(e)}$ à chacun. Pour garder la forme, il faut multiplier.` : `Dans le triangle ${i + 1}, les côtés de l'angle droit mesurent $${x}$ et $${y}$ carreaux. Divise-les par $${a}$ et $${b}$ : trouves-tu deux fois le même nombre ?` })).filter((f, i) => i !== n - 1).concat({ a: /./, m: 'Les triangles sont numérotés de 1 à 4 : écris un seul numéro.' })
      });
    }
  ];

  // ------------------------------------------------------------------ palier 2
  const palier2 = [
    () => {
      const [N1, N2] = lettres(), n1 = melange(N1), n2 = melange(N2), { k, P, dessin } = paire(n1, n2), [s, t, r] = melange([[0, 1], [1, 2], [0, 2]]), haut = pick([1, 2]);
      /** Nom du côté qui joint les sommets de rangs i et j dans l'un des triangles, et sa longueur */
      const cote = (n, [i, j]) => [n[i], n[j]].sort().join(''), c1 = (x) => cote(n1, x), c2 = (x) => cote(n2, x), l = ([i, j]) => Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]), q = (a, b) => `\\dfrac{${a}}{${b}}`;
      /** Quotient d'un côté x du triangle de droite par un côté y du triangle de gauche, ou l'inverse si le triangle de gauche est en haut : [texte, valeur] */
      const quot = (x, y, sens = haut) => (sens === 2 ? [q(c2(x), c1(y)), k * l(x) / l(y)] : [q(c1(y), c2(x)), l(y) / l(x) / k]), egal = (a, b) => `$${a[0]} = ${b[0]}$`;
      const alpha = (x) => x.map((i) => n2.indexOf(N2[N1.indexOf(n1[i])])), codage = (x) => `${ARCS[Math.min(...x)]} et à ${ARCS[Math.max(...x)]}`;
      const faux = [[quot(alpha(s), s), quot(alpha(t), t), 'Tu as peut-être suivi l\'ordre alphabétique. Ce sont les codages qui disent quels sommets se correspondent.'],
        [quot(s, s), quot(t, t, 3 - haut), 'Les côtés sont bien associés. Mais regarde quel triangle est en haut dans chaque quotient : ce doit être toujours le même.'],
        [quot(s, s), quot(r, t), `Le premier quotient est bon. Dans le second, regarde les codages aux extrémités de $[${c1(t)}]$ et de $[${c2(r)}]$ : sont-ils les mêmes ?`],
        [quot(t, s), quot(s, t), `Aucun des deux quotients n'associe des côtés homologues. Commence par $[${c1(s)}]$ : quels codages portent ses extrémités ?`]].filter(([a, b]) => Math.abs(a[1] / b[1] - 1) > 0.04).map(([a, b, m]) => [egal(a, b), m]);
      return qcm({
        title: 'Choisir la bonne égalité de quotients', skill: 'Écrire l\'égalité des quotients',
        statement: `${dessin}Les angles codés de la même façon ont la même mesure : ces triangles sont semblables.\n**Quelle égalité est vraie ?**`,
        bon: egal(quot(s, s), quot(t, t)), faux: melange(faux),
        hint1: 'Pour chaque côté, regarde les codages à ses deux extrémités. Quel côté de l\'autre triangle a les mêmes ?',
        hint2: `$[${c1(s)}]$ joint l'angle à ${codage(s)}, comme $[${c2(s)}]$. Fais de même avec un autre côté, puis garde le même triangle en haut.`,
        solution: `Deux côtés homologues ont les mêmes codages à leurs extrémités :\n${[s, t].map((x) => `• $[${c1(x)}]$ et $[${c2(x)}]$ joignent l'angle à ${codage(x)}.`).join('\n')}\nOn garde le même triangle en haut dans les deux quotients :\n$${egal(quot(s, s), quot(t, t)).replace(/dfrac/g, 'frac')}$`
      });
    },

    () => {
      const x = rnd(20, 41), y = 2 * rnd(48, 69), z = pick([30, 40, 50, 70, 80]), u = rnd(34, 56), v = rnd(61, 84), w = pick([35, 45, 50, 60, 65, 70]), d = (a) => `$${nb(a)}^\\circ$`;
      const vrais = [['Deux triangles équilatéraux.', `Tous leurs angles mesurent ${d(60)}.`],
        [`Deux triangles rectangles qui ont chacun un angle de ${d(x)}.`, `Leurs angles mesurent ${d(90)}, ${d(x)} et ${d(90 - x)} : ce sont les mêmes.`],
        [`Deux triangles isocèles qui ont chacun un angle de ${d(y)}.`, `Un triangle n'a pas deux angles de ${d(y)}. Les deux autres angles sont donc égaux, et mesurent ${d((180 - y) / 2)}.`],
        ['Deux triangles à la fois rectangles et isocèles.', `Leurs angles mesurent ${d(90)}, ${d(45)} et ${d(45)}.`],
        [`Deux triangles qui ont chacun un angle de ${d(u)} et un angle de ${d(v)}.`, `Le troisième angle mesure ${d(180 - u - v)} dans les deux triangles.`],
        ['Un triangle, et le même triangle retourné.', 'Retourner un triangle ne change pas ses angles. Ces triangles sont même égaux.']];
      const fausses = [['Deux triangles rectangles.', `On ne connaît qu'un seul angle. Les deux autres peuvent mesurer ${d(30)} et ${d(60)}, ou bien ${d(45)} et ${d(45)}.`],
        [`Deux triangles isocèles qui ont chacun un angle de ${d(z)}.`, `Les angles peuvent être ${d(z)}, ${d(z)} et ${d(180 - 2 * z)}, ou bien ${d(z)}, ${d((180 - z) / 2)} et ${d((180 - z) / 2)}.`],
        [`Deux triangles qui ont chacun un angle de ${d(w)}.`, `On ne connaît qu'un seul angle. Les deux autres peuvent mesurer ${d(20)} et ${d(160 - w)}, ou bien ${d(40)} et ${d(140 - w)}.`],
        ['Deux triangles de même aire.', 'Un triangle très plat et un triangle équilatéral peuvent avoir la même aire. Leurs angles sont pourtant différents.'],
        ['Deux triangles de même périmètre.', 'Avec $12$ cm de fil, on peut faire un triangle de côtés $4$, $4$ et $4$ cm, ou un triangle de côtés $3$, $4$ et $5$ cm. Ils n\'ont pas la même forme.'],
        ['Deux triangles isocèles.', `Les angles peuvent être ${d(20)}, ${d(80)} et ${d(80)}, ou bien ${d(100)}, ${d(40)} et ${d(40)}.`]];
      const n = pick([2, 3]), props = cherche(() => melange([...tire(vrais, n).map(([t, p]) => ({ t, v: true, p })), ...tire(fausses, 5 - n).map(([t, p]) => ({ t, v: false, p }))]), (l) => l.filter((e) => /isocèles/.test(e.t)).length < 3 && l.filter((e) => /^Deux triangles (isocèles|rectangles)\.$/.test(e.t)).length < 2);
      return multi({
        titre: 'Semblables à coup sûr', competence: 'Savoir ce qui suffit pour conclure', sujet: 'On trace deux triangles. On sait seulement ce qui est écrit.', question: 'Quels cas donnent toujours deux triangles semblables ?', propositions: props,
        indice: 'Dans chaque cas, peux-tu trouver les trois angles des deux triangles ?', indice2: 'Deux angles connus suffisent. Avec un seul angle connu, essaie de dessiner deux triangles de formes différentes.'
      });
    }
  ];

  // ------------------------------------------------------------------ palier 3
  /** Triangles d'angles entiers et de côtés décimaux (à 0,3 degré près) : [angles en 1, 2, 3 ; côtés 1-2, 1-3, 2-3] */
  const REELS = [[33, 68, 79, 9, 8.5, 5], [38, 108, 34, 5, 8.5, 5.5], [37, 34, 109, 11, 6.5, 7], [36, 78, 66, 7, 7.5, 4.5], [47, 56, 77, 10, 8.5, 7.5]];

  const palier3 = [
    () => {
      const [K, L1, M, N] = pick(['KLMN', 'RSTU', 'EFGH', 'JKLM']).split(''), mn = pick([true, false]), O = 'O';
      // OK, OL, KL, puis le coefficient ; la figure est tournée jusqu'à ce qu'elle soit plus large que haute
      const [p, q, r, k, P, u] = cherche(() => {
        const l = pick([[5, 7, 6], [6, 4, 5], [4, 7, 6], [8, 5, 7], [5, 8, 7], [6, 8, 7], [7, 5, 6], [8, 6, 7], [6, 9, 7], [6, 9, 8], [7, 9, 8], [9, 6, 7], [4, 6, 5], [9, 7, 8]]), x = pick([0.5, 0.6, 0.8, 1.2, 1.4, 1.5, 1.6]), t = 5 * rnd(0, 71), f = t + pick([1, -1]) * Math.acos((l[0] ** 2 + l[1] ** 2 - l[2] ** 2) / (2 * l[0] * l[1])) / RAD;
        const Q = [dir(l[0], t), dir(l[1], f), dir(-x * l[1], t), dir(-x * l[0], f)], [X, Y] = cadre(Q).map(([a, b]) => b - a); return [...l, x, Q, Math.min(236 / X, 160 / Y), X / Y];
      }, ([a, b, , x, , v, large]) => large > 1.1 && v * Math.min(a, b, x * a, x * b) > 50 && Math.abs(x * a - b) > 0.1 && Math.abs(x * b - a) > 0.1);
      const [on, om, rep1] = [p, q, mn ? r : q].map((x) => +(k * x).toFixed(6));
      const [k1, l1, m1, n1] = P.map((s) => [s[0] * u, s[1] * u]), Z = [0, 0], c = (x) => `${rep(x)} cm`, [g, h] = q > p ? [l1, m1] : [k1, n1], o1 = [g[0] + h[0], g[1] + h[1]].map((x, i, t) => 17 * x / Math.hypot(...t)), INC = { c: C.rouge, g: 700 };
      const donnees = [[`${O}${K}`, p], [`${O}${L1}`, q], [`${O}${N}`, on], ...(mn ? [[`${K}${L1}`, r]] : [])], cherchee = mn ? `${M}${N}` : `${O}${M}`;
      const dessin = polygone([Z, k1, l1], { fond: C.bleu, f: 0.1, w: 2.2 }) + polygone([Z, n1, m1], { fond: C.orange, f: 0.12, w: 2.2 }) + marque(k1, Z, l1, 1, 20) + marque(n1, Z, m1, 1, 20) + cote(Z, k1, c(p), l1) + cote(Z, l1, c(q), k1) + cote(Z, n1, c(on), m1) + (mn ? cote(k1, l1, c(r), Z) + cote(m1, n1, '?', Z, INC) : cote(Z, m1, '?', n1, INC))
        + nom(k1, K, centre([Z, k1, l1])) + nom(l1, L1, centre([Z, k1, l1])) + nom(m1, M, centre([Z, n1, m1])) + nom(n1, N, centre([Z, n1, m1])) + T(o1[0], o1[1] + 5, O, { g: 700, h: 1 });
      return exo({
        title: 'Un papillon sans parallèles', skill: 'Démontrer que deux triangles sont semblables, puis calculer',
        statement: `${fig(`Les segments [${K}${M}] et [${L1}${N}] se coupent en ${O} et forment deux triangles, ${O}${K}${L1} et ${O}${N}${M}. ${donnees.map(([a, b]) => `${a} : ${c(b)}`).join(', ')}. ${cherchee} : longueur cherchée. Un même arc en ${K} et en ${N}.`, dessin)}Les segments $[${K}${M}]$ et $[${L1}${N}]$ se coupent en $${O}$. Les angles codés en $${K}$ et en $${N}$ ont la même mesure.\n**Quelle est la longueur $${cherchee}$, en cm ?**`,
        answer: rep(rep1),
        hint1: `Deux angles sont codés. Quels autres angles des triangles $${O}${K}${L1}$ et $${O}${N}${M}$ ont la même mesure ? Regarde autour de $${O}$.`,
        hint2: `Les triangles $${O}${K}${L1}$ et $${O}${N}${M}$ sont semblables : $${K}$ correspond à $${N}$, donc $${L1}$ correspond à $${M}$. Écris l'égalité des quotients.`,
        solution: `Les angles $\\widehat{${K}${O}${L1}}$ et $\\widehat{${N}${O}${M}}$ sont opposés par le sommet : ils ont la même mesure. Les angles codés en $${K}$ et en $${N}$ aussi.\nDeux paires d'angles ont la même mesure : les triangles $${O}${K}${L1}$ et $${O}${N}${M}$ sont semblables, dans cet ordre.\n$$\\frac{${O}${N}}{${O}${K}} = \\frac{${O}${M}}{${O}${L1}} = \\frac{${N}${M}}{${K}${L1}}$$\nLe coefficient est $${frac(on, p)} = ${nb(k)}$. Donc $${cherchee} = ${nb(mn ? r : q)} \\times ${nb(k)} = ${nb(rep1)}$ cm.`,
        fautes: prevues(rep1, [[(mn ? r : p) * on / q, `C'est ce que donne l'égalité de Thalès. Elle demande deux droites parallèles, ce que l'énoncé ne dit pas. Ici, $${K}$ correspond à $${N}$.`], [(mn ? r : q) / k, `Tu as utilisé le coefficient à l'envers. Lequel des deux triangles est le plus grand ?`], [(mn ? r : q) + on - p, `Tu as gardé le même écart qu'entre $${O}${K}$ et $${O}${N}$. ${MULTIPLIE}`], [k, 'C\'est le coefficient. Il reste à l\'appliquer au côté homologue.'], [mn ? r : q, `C'est la longueur du côté homologue dans l'autre triangle. Il reste à la multiplier par le coefficient.`]])
      });
    },

    () => {
      const [N1, N2] = pick(PAIRES.filter((x) => !/[A-F]/.test(x.join('')))).map((s) => melange(s.split(''))), [a, b, c, ab, ac, bc] = pick(REELS), k = pick([1.2, 1.4, 1.5, 1.6, 2, 0.8, 0.6]), v = (x) => nb(+x.toFixed(4)), A = (s) => `$\\widehat{${s}}$`, d = (x) => `${x}^\\circ`, [u0, u1, u2] = N1, [v0, v1, v2] = N2, T1 = N1.join(''), T2 = N2.join('');
      const tri = [[ab, u0 + u1], [ac, u0 + u2], [bc, u1 + u2]].sort((x, y) => x[0] - y[0]).map((x) => x[0]), angles = pick([true, false]);
      const [sujet, but, etapes, retenir] = angles
        ? [`Dans le triangle $${T1}$, $\\widehat{${u0}} = ${d(a)}$, $\\widehat{${u1}} = ${d(b)}$, $${u0}${u1} = ${v(ab)}$ cm et $${u0}${u2} = ${v(ac)}$ cm.\nDans le triangle $${T2}$, $\\widehat{${v0}} = ${d(a)}$, $\\widehat{${v2}} = ${d(c)}$ et $${v0}${v1} = ${v(k * ab)}$ cm.`, `la longueur $${v0}${v2}$`, [
          `Dans le triangle $${T1}$, la somme des angles vaut $180^\\circ$ : $180 - ${a} - ${b} = ${c}$, donc $\\widehat{${u2}} = ${d(c)}$.`,
          `Donc $\\widehat{${u2}} = \\widehat{${v2}}$. Et on sait que $\\widehat{${u0}} = \\widehat{${v0}}$.`,
          `Deux paires d'angles ont la même mesure : les triangles $${T1}$ et $${T2}$ sont semblables.`,
          `Leurs côtés homologues sont donc proportionnels : $\\dfrac{${v0}${v1}}{${u0}${u1}} = \\dfrac{${v0}${v2}}{${u0}${u2}}$.`,
          `On remplace par les longueurs connues : $\\dfrac{${v(k * ab)}}{${v(ab)}} = \\dfrac{${v0}${v2}}{${v(ac)}}$.`,
          `Donc $${v0}${v2} = \\dfrac{${v(ac)} \\times ${v(k * ab)}}{${v(ab)}} = ${v(k * ac)}$ cm.`], 'On démontre d\'abord que les triangles sont semblables. On écrit les quotients seulement après.']
        : [`Le triangle $${T1}$ est tel que $${u0}${u1} = ${v(ab)}$ cm, $${u1}${u2} = ${v(bc)}$ cm, $${u0}${u2} = ${v(ac)}$ cm et $\\widehat{${u1}} = ${d(b)}$.\nLe triangle $${T2}$ est tel que $${v0}${v1} = ${v(k * ab)}$ cm, $${v1}${v2} = ${v(k * bc)}$ cm et $${v0}${v2} = ${v(k * ac)}$ cm.`, `la mesure de l'angle ${A(v1)}`, [
          `On range les longueurs dans l'ordre croissant : $${tri.map(v).join('$ ; $')}$ pour $${T1}$, et $${tri.map((x) => v(k * x)).join('$ ; $')}$ pour $${T2}$.`,
          `On calcule les quotients dans cet ordre : ${liste(tri.map((x) => `$\\dfrac{${v(k * x)}}{${v(x)}} = ${v(k)}$`))}.`,
          'Les trois quotients sont égaux : les longueurs des deux triangles sont proportionnelles.',
          `Les triangles $${T1}$ et $${T2}$ sont donc semblables.`,
          `Leurs angles homologues ont alors la même mesure, et ${A(v1)} correspond à ${A(u1)}.`,
          `On conclut : $\\widehat{${v1}} = ${d(b)}$.`], 'Trois quotients égaux suffisent pour dire que deux triangles sont semblables. On peut alors comparer leurs angles.'];
      return ordre({ titre: 'Une rédaction de brevet en désordre', competence: 'Rédiger une démonstration', redaction: true, sujet: `${sujet}\n\nVoici, dans le désordre, la rédaction d'un élève qui cherche ${but}.`, etapes, retenir, indice: 'Quelle étape n\'utilise que les données de l\'énoncé ? Les mots « donc » et « alors » renvoient à une étape déjà écrite.' });
    }
  ];

  // ------------------------------------------------------------------ palier 4
  /** Quatre longueurs : chacune est multipliée par n/d pour donner la suivante */
  const suite = () => { const [a, n, d] = pick([[4, 3, 2], [8, 3, 2], [12, 3, 2], [16, 3, 2], [20, 3, 2], [24, 3, 2], [16, 5, 4], [32, 5, 4], [48, 5, 4], [64, 5, 4], [25, 6, 5], [50, 6, 5], [75, 6, 5], [27, 4, 3], [54, 4, 3], [25, 7, 5], [50, 7, 5]]); return [[0, 1, 2, 3].map((i) => +(a * (n / d) ** i).toFixed(4)), n, d]; };
  /** Coefficient n/d : décimal s'il le peut, sinon fraction */
  const coef = (n, d) => (Number.isInteger(100 * n / d) ? nb(n / d) : fr(n, d));
  /** Feuille carrée dont un coin est ramené sur un bord : [côté, LP, LM] */
  const PLIS = [[24, 12, 9], [18, 6, 8], [20, 12, 6.4], [16, 4, 7.5], [36, 12, 16], [36, 18, 13.5], [30, 6, 14.4], [15, 9, 4.8], [15, 3, 7.2], [27, 9, 12], [32, 8, 15], [24, 6, 11.25], [18, 12, 5], [25, 15, 8], [12, 6, 4.5], [30, 15, 11.25]];

  const palier4 = [
    () => {
      const [l, n, d] = suite(), k = n / d, forme = pick(['aller', 'retour', 'nombre', 'nombre']), al = Math.acos(d / n) / RAD, s = pick([1, -1]), Z = [0, 0], cm = (x) => `$${nb(x)}$ cm`;
      const P = cherche(() => { const t = 5 * rnd(0, 71); return l.map((x, i) => dir(x * 160 / l[3], t + s * al * i)); }, (Q) => { const [X, Y] = cadre([Z, ...Q]); return X[1] - X[0] < 280 && Y[1] - Y[0] < 190; });
      const dessin = [0, 1, 2].map((i) => polygone([Z, P[i], P[i + 1]], { fond: [C.bleu, C.vert, C.orange][i], f: 0.16, w: 2 }) + droit(P[i], Z, P[i + 1], { c: C.encre }) + angle(Z, P[i], P[i + 1], '', { r: 20 + 7 * (i % 2) })).join('') + P.map((p, i) => nom(p, 'KLMN'[i], Z)).join('') + nom(Z, 'O', centre(P));
      // nombre de triangles : loin du seuil avant et après, pour que les arrondis ne changent rien
      const [m, N] = cherche(() => { const x = pick([1, 2, 3, 5, 10]); let i = 1; while (l[0] * k ** i <= 100 * x) i++; return [x, i]; }, ([x, i]) => i > 4 && i < 15 && l[0] * k ** i > 103 * x && l[0] * k ** (i - 1) < 97 * x), h = (i) => nb(Math.round(l[0] * k ** i));
      const juste = { aller: l[3], retour: l[0], nombre: N }[forme], PAS = 'Compte bien les triangles qui séparent les deux longueurs : on multiplie ou on divise une fois par triangle.', c = coef(n, d);
      return exo({
        title: 'Un escargot de triangles', skill: 'Utiliser plusieurs fois un coefficient',
        statement: `${fig('Trois triangles collés autour du point O, de plus en plus grands : OKL, rectangle en K, puis OLM, rectangle en L, puis OMN, rectangle en M. Le même arc marque les trois angles en O.', dessin)}Tous les triangles de cet escargot sont rectangles, et leurs angles codés en $O$ ont la même mesure. On sait que ${forme === 'retour' ? `$OM = ${nb(l[2])}$ cm et $ON = ${nb(l[3])}$ cm` : `$OK = ${nb(l[0])}$ cm et $OL = ${nb(l[1])}$ cm`}.\n${forme === 'nombre' ? `On ajoute d'autres triangles de la même façon${N * al > 360 ? ', même s\'ils finissent par se recouvrir' : ''}. **Combien de triangles faut-il en tout pour que la plus grande hypoténuse dépasse $${m}$ m ?**` : `**Quelle est la longueur $${forme === 'aller' ? 'ON' : 'OK'}$, en cm ?**`}`,
        answer: rep(juste),
        hint1: 'Compare deux triangles qui se suivent, comme $OKL$ et $OLM$. Combien d\'angles égaux ont-ils ?',
        hint2: `Ces triangles sont semblables. ${forme === 'retour' ? 'De $OM$ à $ON$, on multiplie par un nombre. Trouve-le, puis reviens en arrière en divisant.' : 'De $OK$ à $OL$, on multiplie par un nombre. Trouve-le : c\'est le même pour passer de $OL$ à $OM$, et ainsi de suite.'}`,
        solution: `Chaque triangle a un angle droit, et le même angle en $O$ : tous ces triangles sont semblables. D'un triangle au suivant, toutes les longueurs sont donc multipliées par le même nombre.\n${forme === 'retour' ? `On le trouve avec les longueurs connues :\n$$\\frac{ON}{OM} = \\frac{${nb(l[3])}}{${nb(l[2])}} = ${c}$$\nPour revenir en arrière, on divise :\n• $OL = OM \\div ${c} = ${nb(l[1])}$ cm\n• $OK = OL \\div ${c} = ${nb(l[0])}$ cm` : `On le trouve avec les longueurs connues :\n$$\\frac{OL}{OK} = \\frac{${nb(l[1])}}{${nb(l[0])}} = ${c}$$\n${forme === 'aller' ? `• $OM = ${nb(l[1])} \\times ${c} = ${nb(l[2])}$ cm\n• $ON = ${nb(l[2])} \\times ${c} = ${nb(l[3])}$ cm` : `On multiplie par $${c}$ jusqu'à dépasser $${nb(100 * m)}$ cm. Les hypoténuses, arrondies au cm : ${[...Array(N).keys()].map((i) => `$${h(i + 1)}$`).join(' ; ')}.\nLa ${N - 1}e n'atteint pas $${nb(100 * m)}$ cm, la ${N}e les dépasse : il faut $${N}$ triangles.`}`}`,
        fautes: [...prevues(juste, { aller: [[l[2], `C'est la longueur $OM$. ${PAS}`], [l[1] + 2 * (l[1] - l[0]), `Tu as ajouté chaque fois $${nb(l[1] - l[0])}$ cm. ${MULTIPLIE}`], [l[3] * k, PAS], [k, 'C\'est le coefficient. Il reste à l\'appliquer, autant de fois qu\'il le faut.']],
          retour: [[l[1], `C'est la longueur $OL$. ${PAS}`], [l[2] - 2 * (l[3] - l[2]), `Tu as enlevé chaque fois $${nb(l[3] - l[2])}$ cm. ${MULTIPLIE}`], [l[0] / k, PAS], [[k, 1 / k], 'C\'est le coefficient. Il reste à l\'appliquer, autant de fois qu\'il le faut.']],
          nombre: [[[N - 1, N + 1], 'Vérifie ton compte. Le premier triangle est $OKL$, et son hypoténuse est $OL$, pas $OK$.'], [Math.floor((100 * m - l[0]) / (l[1] - l[0])) + 1, `Tu as ajouté la même longueur à chaque fois. ${MULTIPLIE}`], [Math.floor(100 * m / l[1]) + 1, 'Tu as divisé par la première hypoténuse. Les hypoténuses n\'ont pas toutes la même longueur : elles grandissent.']] }[forme]), ...(forme === 'nombre' ? [{ a: /./, m: 'Écris les hypoténuses l\'une après l\'autre : $OL$, $OM$, $ON$… Puis compte les triangles.' }] : [])]
      });
    },

    () => {
      const [c, lp, lm] = pick(PLIS), kp = c - lp, mp = c - lm, k = kp / lm, [kn, pn] = [lp * k, mp * k].map((x) => +x.toFixed(4)), oblique = pick([true, false]), juste = oblique ? pn : kn, u = 184 / c, m = pick([1, -1]), pt = (x, y) => [m * x * u, y * u], INC = { g: 700 };
      const [K, L1, R, S, P, M, N, Q] = [[0, 0], [c, 0], [c, c], [0, c], [kp, 0], [c, lm], [0, kn], [0, c - kp * kp / 2 / c]].map(([x, y]) => pt(x, y)), S2 = [0, 1].map((i) => P[i] + (N[i] - P[i]) * c / pn), O = pt(c / 2, c / 2), rabat = [M, P, S2, Q], t = (x, y, s) => T(x, y, s, { g: 700, h: 1 });
      const dessin = polygone([K, L1, R, S], { c: C.gris, w: 1.4, d: '5 4' }) + polygone([K, L1, M, Q], { fond: C.bleu, f: 0.16, w: 2 }) + polygone(rabat, { fond: C.fond, f: 1, w: 0 }) + polygone(rabat, { fond: C.orange, f: 0.3, w: 2 })
        + cote(L1, P, `${rep(lp)} cm`, O) + cote(L1, M, `${rep(lm)} cm`, O) + (oblique ? cote(N, P, '?', K, INC) : cote(K, N, '?', O, INC)) + t(K[0] - m * 11, -4, 'K') + t(L1[0] + m * 11, -4, 'L') + t(P[0] - m * 5, -9, 'P') + t(M[0] + m * 14, M[1] + 9, 'M') + t(N[0] - m * 13, N[1] - 1, 'N') + t(R[0] + m * 11, R[1] + 11, 'R');
      return exo({
        title: 'Plier une feuille carrée', skill: 'Trouver des triangles semblables dans un pliage',
        statement: `${fig(`Feuille carrée de côté ${rep(c)} cm, posée à plat, dont un coin est rabattu. K et L sont les deux coins du haut, R est la place d'origine du coin rabattu, sous L. Ce coin touche maintenant P, sur le bord [KL]. Le pli part de M, sur le bord [LR]. Le bord rabattu part de P et coupe le bord opposé en N, sous K. LP : ${rep(lp)} cm, LM : ${rep(lm)} cm, ${oblique ? 'PN' : 'KN'} : longueur cherchée.`, dessin)}On plie une feuille carrée de $${nb(c)}$ cm de côté : son coin $R$ vient se poser en $P$, sur le bord $[KL]$. On mesure $LP = ${nb(lp)}$ cm et $LM = ${nb(lm)}$ cm.\n**Quelle est la longueur $${oblique ? 'PN' : 'KN'}$, en cm ?**`,
        answer: rep(juste),
        hint1: 'L\'angle $\\widehat{MPN}$ est un coin de la feuille : combien mesure-t-il ? Compare ensuite les angles des triangles $KPN$ et $LMP$.',
        hint2: `Les triangles $KPN$ et $LMP$ sont semblables, dans cet ordre. Il te manque $KP$${oblique ? ' et $MP$' : ''} : utilise ${oblique ? 'le côté de la feuille et le théorème de Pythagore' : 'le côté de la feuille'}.`,
        solution: `L'angle $\\widehat{MPN}$ est un coin de la feuille : il mesure $90^\\circ$.\n• En $P$, les trois angles forment un angle plat : $\\widehat{KPN} = 180^\\circ - 90^\\circ - \\widehat{LPM}$.\n• Dans le triangle $LMP$, rectangle en $L$ : $\\widehat{LMP} = 180^\\circ - 90^\\circ - \\widehat{LPM}$.\nDonc $\\widehat{KPN} = \\widehat{LMP}$. Les triangles $KPN$ et $LMP$ ont aussi un angle droit, en $K$ et en $L$ : ils sont semblables.\n$$\\frac{KP}{LM} = \\frac{KN}{LP} = \\frac{PN}{MP}$$\nOn calcule $KP = ${nb(c)} - ${nb(lp)} = ${nb(kp)}$ cm.${oblique ? ` Et $MP^2 = LP^2 + LM^2 = ${nb(+(mp * mp).toFixed(4))}$, donc $MP = ${nb(mp)}$ cm.` : ''}\nAlors $${oblique ? 'PN' : 'KN'} = ${nb(oblique ? mp : lp)} \\times ${frac(kp, lm)} = ${nb(juste)}$ cm.`,
        fautes: prevues(juste, oblique ? [[kn, 'C\'est la longueur $KN$. On demande l\'hypoténuse $PN$.'], [mp, 'C\'est la longueur $MP$, dans l\'autre triangle. Il reste à la multiplier par le coefficient.'], [mp * kp / lp, 'Les côtés sont mal associés. L\'angle en $P$ du triangle $KPN$ correspond à l\'angle en $M$ de l\'autre triangle.'], [mp / k, 'Un quotient est retourné. Lequel des deux triangles est le plus grand ?'], [mp * c / lm, 'Tu as pris tout le bord de la feuille. Le côté du triangle est seulement $KP$.'], [c, 'C\'est le côté de la feuille. Le bord rabattu dépasse : $PN$ n\'en est qu\'une partie.']]
          : [[lm * kp / lp, 'Les côtés sont mal associés. L\'angle en $P$ du triangle $KPN$ correspond à l\'angle en $M$ de l\'autre triangle.'], [lp * c / lm, 'Tu as pris tout le bord de la feuille. Le côté du triangle est seulement $KP$.'], [lp / k, 'Un quotient est retourné. Lequel des deux triangles est le plus grand ?'], [kp, 'C\'est la longueur $KP$. Elle sert dans l\'égalité des quotients, mais on demande $KN$.'], [pn, 'C\'est la longueur $PN$, l\'hypoténuse. On demande $KN$, sur le bord de la feuille.']])
      });
    },

    () => {
      const [l, n, d] = suite(), plus = pick([true, false]), T1 = plus ? l.slice(0, 3) : l.slice(1), juste = plus ? l[3] : l[0], [a, b] = [l[1], l[2]], h = (x) => `$${nb(x)}$ cm`, c = plus ? coef(n, d) : coef(d, n), paires = plus ? [[a, l[0]], [b, a]] : [[a, b], [b, l[3]]], reste = plus ? b : a, autre = plus ? l[0] : l[3];
      return exo({
        title: 'Deux triangles presque égaux', skill: 'Distinguer triangles semblables et triangles égaux',
        statement: `Un premier triangle a des côtés de ${liste(melange(T1).map(h))}. Un second triangle lui est semblable, sans lui être égal. Pourtant, deux de ses côtés mesurent aussi ${liste(melange([a, b]).map(h))}.\n**Quelle est la longueur de son troisième côté, en cm ?**`,
        answer: rep(juste),
        hint1: `Dans le second triangle, le côté de ${h(a)} ne correspond pas à celui de ${h(a)} du premier. Sinon, les triangles seraient égaux.`,
        hint2: `Essaie d'associer ${h(paires[0][0])} avec ${h(paires[0][1])}, et ${h(paires[1][0])} avec ${h(paires[1][1])}. Les quotients sont-ils égaux ?`,
        solution: `Si le côté de ${h(a)} correspondait à celui de ${h(a)}, le coefficient serait $1$ et les triangles seraient égaux. Les côtés se correspondent donc autrement.\nOn cherche deux quotients égaux : ${paires.map(([x, y]) => `$${frac(x, y)} = ${c}$`).join(' et ')}. Pour passer du premier triangle au second, on multiplie par $${c}$.\nLe troisième côté correspond à celui de ${h(reste)} : $${nb(reste)} \\times ${c} = ${nb(juste)}$ cm.\nCes deux triangles ont les mêmes angles et deux longueurs en commun. Ils ne sont pourtant pas égaux.`,
        fautes: prevues(juste, [[autre, 'Avec ce troisième côté, les deux triangles auraient les mêmes longueurs. Ils seraient égaux.'], [plus ? b + b - a : a - (b - a), `Tu as gardé le même écart entre les côtés. ${MULTIPLIE}`], [plus ? n / d : d / n, 'C\'est le coefficient. Il reste à l\'appliquer au troisième côté.'], [plus ? a * n / d * n / d * n / d : a * d / n * d / n, 'Tu as appliqué le coefficient une fois de trop. À quel côté du premier triangle correspond le troisième côté ?']])
      });
    },

    () => {
      const [t, x] = cherche(() => [pick([[4, 5, 6], [2, 3, 4], [3, 4, 6], [4, 5, 8], [5, 6, 10], [5, 8, 10], [4, 6, 9], [3, 5, 6], [6, 8, 12], [2, 4, 5], [6, 10, 12], [5, 6, 8], [8, 10, 12], [5, 7, 10], [4, 7, 10], [6, 9, 10], [8, 12, 15]]), rnd(12, 72)], ([l, y]) => y > l[2] * 1.4 && l.every((z) => Number.isInteger(+(10 * y / z).toFixed(6)))), min = pick([true, false]), somme = t[0] + t[1] + t[2], per = t.map((z) => +(somme * x / z).toFixed(4)), juste = min ? per[2] : per[0], rang = ['petit', 'moyen', 'grand'], h = (y) => `$${nb(y)}$ cm`;
      return exo({
        title: 'Un côté connu, mais lequel ?', skill: 'Envisager tous les cas',
        statement: `Un triangle a des côtés de ${liste(melange(t).map(h))}. Avec du fil de fer, on fabrique un triangle semblable. L'un de ses côtés mesure ${h(x)}, mais on ne sait pas lequel.\n**Quelle est la plus ${min ? 'petite' : 'grande'} longueur de fil possible, en cm ?**`,
        answer: rep(juste),
        hint1: `Le côté de ${h(x)} peut correspondre à chacun des trois côtés du premier triangle. Cela fait trois triangles possibles.`,
        hint2: `Dans chaque cas, la longueur de fil est le périmètre du premier triangle multiplié par le coefficient. Avec quel côté le coefficient est-il le plus ${min ? 'petit' : 'grand'} ?`,
        solution: `La longueur de fil est le périmètre du nouveau triangle. Celui du premier est $${t.join(' + ')} = ${somme}$ cm. Il y a trois cas :\n${t.map((z, i) => `• ${h(x)} correspond à ${h(z)} : le coefficient est $${frac(x, z)} = ${nb(+(x / z).toFixed(4))}$, et le périmètre $${somme} \\times ${nb(+(x / z).toFixed(4))} = ${nb(per[i])}$ cm.`).join('\n')}\nLa plus ${min ? 'petite' : 'grande'} longueur de fil est ${h(juste)}. Le côté connu est alors le plus ${min ? 'grand' : 'petit'} du triangle.`,
        fautes: prevues(juste, [...[0, 1, 2].filter((i) => per[i] !== juste).map((i) => [per[i], `Dans ce cas, le côté de ${h(x)} correspond au ${i === 1 ? 'côté moyen' : `plus ${rang[i]} côté`} du premier triangle. As-tu essayé les autres cas ?`]), [t.map((z) => somme + 3 * (x - z)), `Tu as ajouté le même nombre à chaque côté. ${MULTIPLIE}`], [t.map((z) => somme - z + x), 'Tu n\'as changé qu\'un seul côté. Dans un triangle semblable, tous les côtés sont multipliés par le même nombre.'], [somme, 'C\'est le périmètre du premier triangle. Il reste à le multiplier par le bon coefficient.'], [t.map((z) => x / z), 'C\'est un coefficient. Il reste à trouver le périmètre du nouveau triangle.']])
      });
    }
  ];

  Object.assign(window.MathsGenerators, {
    /** Erreurs fréquentes dans les exercices de triangles semblables. a : réponse fausse ; m : ce qui a pu se passer */
    fautes_G7(q, o) {
      const S = q.statement, sansFigure = S.replace(/<svg[\s\S]*?<\/svg>/g, ' '), n = o.nombres(sansFigure.replace(/\^\d/g, '')), juste = Number(String(q.answer).replace(',', '.')), f = (l) => prevues(juste, l);
      /** Longueurs données : V.AB, V.BC… */
      const V = {}; for (const m of sansFigure.matchAll(/([A-Z]{2}) = ([\d{},.]+)/g)) V[m[1]] = Number(m[2].replace('{,}', '.').replace(',', '.'));
      const TROISIEME = 'Calcule le troisième angle de chaque triangle, puis compare les deux listes de trois angles.', LONGUEURS = 'Les longueurs ne servent pas ici. Avec deux angles, on trouve le troisième, et on sait conclure.';
      const oui = [{ a: /un angle commun/, m: 'Un seul angle ne fixe pas la forme d\'un triangle. Il faut deux paires d\'angles de même mesure.' }, { a: /sans les longueurs/, m: LONGUEURS }, { a: /^(Oui|Non) : leurs angles/, m: TROISIEME }];

      switch (q.title) {
        // ---------------------------------------------------------------- paliers 1 et 2
        case 'Coefficient d\'agrandissement ou de réduction': {
          const [a, b] = n;
          return f([[a / b, 'Tu as divisé la longueur de départ par celle d\'arrivée. Pour passer du premier triangle au second, on fait l\'inverse.'], [Math.abs(b - a), 'Tu as fait une soustraction. Le coefficient est le nombre par lequel on multiplie : il se trouve avec une division.']]);
        }
        case 'Angles de deux triangles semblables': {
          const [a, b] = n;
          return f([[a, 'C\'est la mesure d\'un angle déjà donné. Regarde quel sommet correspond à celui qu\'on demande.'], [b, 'C\'est la mesure d\'un angle déjà donné. Regarde quel sommet correspond à celui qu\'on demande.'], [a + b, 'C\'est la somme des deux angles connus. La somme des trois angles vaut $180^\\circ$ : il reste une soustraction.'], [180 - a, 'Tu n\'as retiré qu\'un seul angle de $180^\\circ$. Il faut retirer les deux angles connus.'], [180 - b, 'Tu n\'as retiré qu\'un seul angle de $180^\\circ$. Il faut retirer les deux angles connus.']]);
        }
        case 'Associer côtés homologues': {
          const [, s, t] = sansFigure.match(/côté \$\[(\w)(\w)\]\$ \?/) || [];
          return [{ a: /sans les longueurs/, m: 'Les longueurs ne servent pas ici. Le codage des angles permet d\'associer les sommets, puis les côtés.' }, { a: /^\[/, m: `Compare les codages. Les deux extrémités de ce côté doivent porter les mêmes arcs que $${s}$ et $${t}$.` }];
        }
        case 'Deux triangles sont-ils semblables ?': case 'Démontrer que deux triangles sont semblables (calcul d\'angle)': return oui;
        case 'Calculer une longueur dans des triangles semblables': {
          const [a, c, b] = n.slice(-3), [k1, , k3] = Object.keys(V);
          return f([[c + b - a, `Tu as gardé le même écart qu'entre $${k1}$ et $${k3}$. ${MULTIPLIE}`], [c * a / b, 'Tu as utilisé le coefficient à l\'envers. Dans quel sens passe-t-on du triangle connu à l\'autre ?'], [b / a, 'C\'est le coefficient. Il reste à l\'appliquer au côté homologue.'], [c, 'C\'est la longueur du côté homologue. Il reste à la multiplier par le coefficient.']]);
        }
        case 'Trouver l\'erreur : triangles semblables':
          return ['1', '2', '3'].filter((k) => k !== q.answer).map((a) => ({ a, m: a > q.answer ? 'Cette ligne découle d\'une ligne fausse, placée plus haut. On demande la première ligne fausse.' : 'Cette ligne est juste. Contrôle la suite : les côtés associés, la règle utilisée, puis le calcul.' }));
        case 'Corriger l\'erreur : triangles semblables': {
          const copie = o.nombres((S.match(/Ligne 3\*\* : ([^\n]+)/) || ['', '0'])[1]).pop(), [a, b, , c] = [V.KL, V.LM, V.KM, V.RS];
          return f([[copie, 'C\'est encore le résultat de la copie. Cherche la première ligne fausse, puis refais le calcul à partir d\'elle.'], ...(c ? [[b + c - a, `Tu as gardé un écart. ${MULTIPLIE}`], [b * a / c, 'Tu as utilisé le coefficient à l\'envers. Dans quel sens passe-t-on d\'un triangle à l\'autre ?'], [V.KM * c / a, 'Tu as pris un côté qui n\'est pas homologue. Compare les lettres des deux noms, rang par rang.']] : [])]);
        }
        case 'Reconnaître des triangles semblables par les côtés':
          return [{ a: /soit le double/, m: 'Un seul côté ne suffit pas. Les trois quotients doivent être égaux.' }, { a: /sans les angles/, m: 'Les angles ne sont pas nécessaires. Quand on connaît les trois côtés de chaque triangle, on compare les longueurs.' }, { a: /^(Oui|Non) : leurs côtés/, m: 'Range les longueurs dans l\'ordre croissant et calcule les trois quotients : petit sur petit, moyen sur moyen, grand sur grand.' }];
        case 'Périmètres de triangles semblables': {
          const [a, b, P] = n;
          return f([[P, 'Tu as gardé le même périmètre. Les côtés changent, donc leur somme change aussi.'], [[P + b - a, P + 3 * (b - a)], `Tu as ajouté au lieu de multiplier. ${MULTIPLIE}`], [P * b * b / a / a, 'Tu as multiplié par le carré du coefficient. C\'est la règle des aires. Un périmètre est une somme de longueurs.'], [P * a / b, 'Tu as utilisé le coefficient à l\'envers. Lequel des deux triangles est le plus grand ?'], [b / a, 'C\'est le coefficient. Il reste à l\'appliquer au périmètre.']]);
        }
        // ---------------------------------------------------------------- paliers 3 et 4
        case 'Triangles semblables : configuration non parallèle':
          return f([[V.AD * V.AB / V.AC, 'C\'est ce que donne l\'égalité de Thalès. Elle demande des droites parallèles. Ici, $D$ correspond à $B$ et $E$ à $C$.'], [V.AB * V.AC / V.AD, 'Un quotient est retourné. $E$ est sur $[AB]$ : $AE$ est plus petit que $AB$.'], [V.AD / V.AB, 'C\'est le coefficient. Il reste à l\'appliquer au côté homologue.'], [V.AC - V.AB + V.AD, MULTIPLIE]]);
        case 'Triangles semblables dans un triangle rectangle': {
          const { AB, BC } = V, AC = Math.sqrt(BC * BC - AB * AB);
          return f([[BC - AB * AB / BC, 'C\'est la longueur $HC$, l\'autre morceau de l\'hypoténuse. On demande $BH$.'], [AB * AC / BC, 'C\'est la hauteur $AH$. On demande $BH$, sur l\'hypoténuse.'], [AC, 'C\'est la longueur $AC$. On demande $BH$, un morceau de l\'hypoténuse.'], [BC / 2, 'C\'est la moitié de $BC$. Le pied de la hauteur n\'est pas au milieu de l\'hypoténuse.'], [AB / BC, 'C\'est le coefficient pour passer de $ABC$ à $HBA$. Il reste à l\'appliquer au bon côté.'], [BC * BC / AB, 'Un quotient est retourné. $H$ est sur $[BC]$ : $BH$ est plus petit que $BC$.'], [BC - AB, 'Tu as soustrait deux longueurs. Écris plutôt l\'égalité des quotients des triangles $HBA$ et $ABC$.']]);
        }
        case 'Aires de triangles semblables': {
          const [a, b, A] = n, k = b / a;
          return f([[A * k, 'Tu as multiplié par le coefficient $k$. Une aire dépend de deux longueurs : elle est multipliée par $k$ deux fois.'], [A * 2 * k, 'Tu as multiplié par $2 \\times k$. Le carré de $k$ est $k \\times k$.'], [A / k / k, 'Tu as divisé au lieu de multiplier. Lequel des deux triangles est le plus grand ?'], [A * k ** 3, 'Tu as multiplié par le cube du coefficient. C\'est la règle des volumes.'], [k * k, 'C\'est le coefficient des aires. Il reste à l\'appliquer à l\'aire donnée.'], [k, 'C\'est le coefficient des longueurs. On demande une aire.']]);
        }
        case 'Retrouver une longueur à partir des aires': {
          const [A, B, a] = n, K = B / A;
          return f([[a * K, 'Tu as multiplié la longueur par le quotient des aires. Ce quotient vaut $k^2$, pas $k$.'], [a / Math.sqrt(K), 'Tu as utilisé le coefficient à l\'envers. Lequel des deux triangles est le plus grand ?'], [Math.sqrt(K), 'C\'est le coefficient. Il reste à l\'appliquer à la longueur connue.'], [K, 'C\'est le quotient des aires, donc $k^2$. Cherche $k$, puis la longueur.'], [a * K / 2, 'Tu as pris la moitié du quotient des aires. Pour passer de $k^2$ à $k$, on prend la racine carrée.']]);
        }
        case 'Problème type brevet : la hauteur d\'un arbre avec un miroir': {
          const [d, e, h] = n;
          return f([[h * e / d, 'Un quotient est retourné. L\'arbre est plus loin du miroir que Yanis : il est plus haut que ses yeux.'], [h + d - e, `Tu as gardé un écart. ${MULTIPLIE}`], [d * e / h, 'Les côtés sont mal associés. Mets ensemble les deux hauteurs, puis les deux distances au sol.'], [d / e, 'C\'est le coefficient. Il reste à l\'appliquer à la hauteur des yeux.']]);
        }
        case 'Problème type brevet : triangles semblables puis aire': {
          const p = n.slice(-6, -3).sort((x, y) => x - y), g = n.slice(-3).sort((x, y) => x - y), k = g[0] / p[0], A = p[0] * p[1] / 2;
          return f([[g[0] * g[1], 'C\'est l\'aire d\'un rectangle. Pour un triangle rectangle, il faut encore diviser par $2$.'], [A, 'C\'est l\'aire du petit triangle. On demande celle du grand.'], [A * k, 'Une aire est multipliée par $k^2$, et non par $k$. Vérifie aussi que tu n\'as pas calculé un périmètre.'], [[g[0] * g[2] / 2, g[1] * g[2] / 2], 'Tu as utilisé l\'hypoténuse. L\'aire se calcule avec les deux côtés de l\'angle droit.'], [g[0] + g[1] + g[2], 'C\'est le périmètre du grand triangle. On demande son aire.']]);
        }
        case 'Défi : triangles semblables et équation': {
          const [k, c] = n;
          return f([[c / k, 'Tu as divisé l\'écart par le coefficient. L\'écart entre $kx$ et $x$ vaut $(k - 1)x$.'], [c * k / (k - 1), 'C\'est la longueur du grand côté. On demande celle du petit triangle.'], [c * k, 'Tu as multiplié l\'écart par le coefficient. Note $x$ la longueur cherchée, et écris l\'autre côté de deux façons.'], [c, 'C\'est l\'écart entre les deux côtés. Note $x$ la longueur cherchée, et écris l\'autre côté de deux façons.']]);
        }
        case 'Défi : volumes de solides semblables': {
          const [k, W] = n;
          return f([[W * k, 'Tu as multiplié par $k$ : c\'est la règle des longueurs. Un volume dépend de trois longueurs.'], [W * k * k, `Tu as multiplié par $${nb(k * k)}$, c'est-à-dire par $k^2$. C'est la règle des aires. Un volume dépend de trois longueurs.`], [W * 3 * k, 'Tu as multiplié par $3 \\times k$. Le cube de $k$ est $k \\times k \\times k$.'], [k ** 3, 'C\'est le coefficient des volumes. Il reste à l\'appliquer au volume donné.'], [W / k ** 3, 'Tu as divisé au lieu de multiplier. Laquelle des deux maquettes est la plus grande ?']]);
        }
        // ---------------------------------------------------------------- exercices rédigés
        case 'Proportionnalité des côtés (Brevet)': return f([[10, `Tu as ajouté $2$ cm, comme pour le petit côté. ${MULTIPLIE}`], [9, 'C\'est la longueur du côté moyen. On demande le plus grand.'], [1.5, 'C\'est le coefficient. Il reste à l\'appliquer au plus grand côté.'], [8 / 1.5, 'Tu as divisé par le coefficient. Le triangle $DEF$ est le plus grand des deux.']]);
        case 'Défi : Une hauteur et des triangles semblables': return f([[6.4, 'C\'est la longueur $CH$, l\'autre morceau de l\'hypoténuse. On demande $BH$.'], [4.8, 'C\'est la hauteur $AH$. On demande $BH$, sur l\'hypoténuse.'], [5, 'C\'est la moitié de $BC$. Le pied de la hauteur n\'est pas au milieu de l\'hypoténuse.'], [10, 'C\'est la longueur $BC$, l\'hypoténuse. On demande seulement un morceau, $BH$.'], [0.6, 'C\'est le coefficient pour passer de $ABC$ à $HBA$. Il reste à l\'appliquer à $AB$.']]);
      }
      return [];
    },

    familles_G7() { return { 1: palier1, 2: palier2, 3: palier3, 4: palier4 }; }
  });
})();

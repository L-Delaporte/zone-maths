/**
 * 2G1 (Seconde, repérage, milieu et distance) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/2G1.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, nb, par, pl, rep, exo, qcm, ordre, multi, programme } = G.atelier;
  const { C, fig, repere, T, L, fleche, cercle, polygone } = G.atelierFigures;
  const pt = (n, [x, y]) => `$${n}(${nb(x)} ; ${nb(y)})$`;
  const cpl = ([x, y]) => `(${rep(x)};${rep(y)})`;
  const mil = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
  const d2 = (P, Q) => (P[0] - Q[0]) ** 2 + (P[1] - Q[1]) ** 2;
  const ORTHO = 'Dans un repère orthonormé, ', COUPLE = '\n\n*Saisir les coordonnées sous la forme (x ; y).*';
  /** Racine simplifiée : 12 donne [2, 3] */
  const rac = (n) => { let k = 1; for (let i = 2; i * i <= n; i++) while (n % (i * i) === 0) { n /= i * i; k *= i; } return [k, n]; };
  const texRac = (n) => { const [k, m] = rac(n); return m === 1 ? `${k}` : `${k > 1 ? k : ''}\\sqrt{${m}}`; };
  const repRac = (n) => { const [k, m] = rac(n); return m === 1 ? `${k}` : `${k > 1 ? k : ''}√${m}`; };
  /** Écart entre deux coordonnées, écrit avec ses parenthèses */
  const moins = (a, b) => `${nb(a)} - ${par(b)}`;
  const TRIPLETS = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]];
  const signe = () => pick([-1, 1]);
  const seg = (X, Y, P, Q, o) => L(X(P[0]), Y(P[1]), X(Q[0]), Y(Q[1]), o);

  Object.assign(G, {
    fautes_2G1(q, o) {
      const s = q.statement.replace(/<text[\s\S]*?<\/text>/g, '').replace(/−/g, '-').replace(/\{,\}/g, ','), P = {}, num = (t) => Number(t.replace(',', '.'));
      for (const [, n, x, y] of s.matchAll(/([A-Z]'?) ?\((-?[\d,]+) ; (-?[\d,]+)\)/g)) P[n] = [num(x), num(y)];
      const d = (x) => o.decimal(x), c = ([x, y]) => `(${d(x)};${d(y)})`, { A, B, C: K, D } = P, R = (n) => repRac(n);
      const val = (n) => { const m = s.match(new RegExp(`\\$${n} = ([\\d,]+)`)); return m && num(m[1]); };
      /** Une remarque par choix faux d'un QCM */
      const choix = (f) => q.options.filter((t, i) => i !== q.correctIndex).map((t) => { const lu = t.replace(/\{,\}/g, ','); return { a: t, m: f(lu, (lu.match(/-?\d+(?:,\d+)?/g) || []).map(num)) }; });
      const meme = ([x, y], [u, v]) => x === u && y === v;
      const REPRENDS = 'Additionne les deux abscisses, puis divise par $2$. Fais de même avec les deux ordonnées, sans les mélanger.';
      const milieuFaux = (U, V) => [
        { p: [U[0] + V[0], U[1] + V[1]], m: 'Tu as additionné les coordonnées sans diviser par $2$. Le milieu est entre les deux points : c\'est une moyenne.' },
        { p: [(V[0] - U[0]) / 2, (V[1] - U[1]) / 2], m: 'Tu as soustrait les coordonnées : c\'est la moitié de l\'écart. Pour une position à mi-chemin, on additionne, puis on divise par $2$.' },
        { p: [(U[0] - V[0]) / 2, (U[1] - V[1]) / 2], m: 'Tu as soustrait les coordonnées : c\'est la moitié de l\'écart. Pour une position à mi-chemin, on additionne, puis on divise par $2$.' },
        { p: [(U[0] + U[1]) / 2, (V[0] + V[1]) / 2], m: 'Tu as mélangé l\'abscisse et l\'ordonnée d\'un même point. On fait la moyenne des deux abscisses, puis celle des deux ordonnées.' }
      ];
      const longueurFausse = (U, V) => {
        const x = Math.abs(U[0] - V[0]), y = Math.abs(U[1] - V[1]);
        const carre = { n: (x * x + y * y) ** 2, m: 'C\'est le carré de la distance : il reste à prendre la racine carrée.' };
        return !x || !y ? [carre] : [
          carre,
          { n: (x + y) ** 2, m: 'Tu as ajouté les deux écarts : c\'est la longueur du trajet le long du quadrillage. En ligne droite, utilise le théorème de Pythagore.' },
          { n: (U[0] + V[0]) ** 2 + (U[1] + V[1]) ** 2, m: 'C\'est ce qu\'on obtient en additionnant les coordonnées. Un écart est une différence : garde les parenthèses autour des nombres négatifs.' },
          ...(Math.abs(x - y) === 1 ? [{ n: x + y, m: 'Vérifie ce qui est sous la racine : il faut la somme des carrés des deux écarts.' }] : [{ n: Math.abs(x * x - y * y), m: 'Tu as soustrait les carrés des écarts. Dans le théorème de Pythagore, on les additionne.' }, { n: x + y, m: 'Tu as oublié d\'élever les écarts au carré avant de les additionner.' }])
        ];
      };
      const ecrit = (n) => { const r = Math.sqrt(n); return Number.isInteger(r) ? String(r) : n > 0 ? R(n) : '0'; };
      const natureTriangle = () => {
        const S = { A, B, C: K }, a2 = (u, v) => d2(S[u], S[v]);
        return choix((t) => {
          const v = (t.match(/\b([ABC])\b/) || [])[1], [u, w] = ['A', 'B', 'C'].filter((k) => k !== v);
          if (/quilat/.test(t)) return 'Calcule les trois carrés : un triangle est équilatéral seulement s\'ils sont tous les trois égaux.';
          if (/^Rectangle/.test(t)) return a2(v, u) + a2(v, w) === a2(u, w) ? 'L\'angle droit est bien placé. Compare maintenant les deux côtés de cet angle droit : ont-ils la même longueur ?' : `Un angle droit en $${v}$ demanderait $${u}${w}^2 = ${v}${u}^2 + ${v}${w}^2$. Vérifie cette égalité.`;
          if (/^Isocèle/.test(t)) return 'Vérifie les deux propriétés avec les carrés : y a-t-il deux côtés égaux ? Le plus grand carré est-il la somme des deux autres ?';
          return 'Calcule les trois carrés. Compare-les deux à deux, puis compare le plus grand à la somme des deux autres.';
        });
      };
      switch (q.title) {
        case 'Lire les coordonnées d\'un point dans un repère': {
          const n = (s.match(/du point \$(\w)\$/) || [])[1];
          return Object.keys(P).filter((k) => k !== n && P[n]).map((k) => ({ a: c(P[k]), m: `Ce sont les coordonnées du point $${k}$. La question porte sur $${n}$.` }));
        }
        case 'Coordonnées du milieu': case 'Milieu d\'un segment lu sur une figure': {
          const [U, V] = Object.values(P), F = milieuFaux(U, V), I = mil(U, V);
          if (q.options) return choix((t, v) => (meme(v, [I[1], I[0]]) ? 'Tu as échangé les deux nombres : l\'abscisse s\'écrit en premier.' : (F.find((f) => meme(f.p, v)) || { m: REPRENDS }).m));
          return F.filter(({ p }) => p[0] !== I[0] && p[1] !== I[1]).map(({ p, m }) => ({ a: c(p), m }));
        }
        case 'Longueur d\'un segment parallèle à un axe': {
          const i = A[0] === B[0] ? 1 : 0;
          return [{ a: d(Math.abs(A[i] + B[i])), m: 'C\'est ce qu\'on obtient en ajoutant les deux nombres. Une longueur est un écart : on soustrait, en gardant les signes.' },
            { a: d(Math.abs(A[1 - i])), m: 'Tu as regardé la coordonnée que les deux points ont en commun. Regarde celle qui change.' }];
        }
        case 'Distance d\'un point à un axe':
          return [{ a: d(Math.abs(A[/axe des abscisses/.test(s) ? 0 : 1])), m: 'C\'est la distance à l\'autre axe. Place le point à main levée et trace la perpendiculaire à l\'axe demandé.' }];
        case 'Calculer une longueur avec le théorème de Thalès': {
          const AM = val('AM'), MB = val('MB'), AB = val('AB') || AM + MB, petit = val('AN') || val('MN'), k = petit || val('AC') || val('BC'), x = (n, m) => o.fraction(n, m);
          return [
            ...(MB ? [{ a: petit ? x(k * MB, AM) : x(k * AM, MB), m: 'Tu as utilisé $MB$ dans le rapport. Les côtés du grand triangle partent de $A$ : calcule d\'abord $AB$.' }] : []),
            { a: petit ? x(k * AM, AB) : x(k * AB, AM), m: petit ? 'Le rapport est à l\'envers : le côté cherché est dans le grand triangle, il est plus long que le côté connu du petit.' : 'Le rapport est à l\'envers : le côté cherché est dans le petit triangle, il est plus court que le côté connu du grand.' },
            { a: d(petit ? k + AB - AM : Math.abs(k - AB + AM)), m: 'Tu as ajouté ou retiré la même longueur. Les côtés des deux triangles sont proportionnels : on multiplie par un même nombre.' }];
        }
        case 'Cosinus, sinus ou tangente d\'un angle aigu': {
          const v = (s.match(/\\widehat\{(\w)\}/) || [])[1], l = { AB: val('AB'), AC: val('AC'), BC: val('BC') }, [adj, opp] = v === 'B' ? ['AB', 'AC'] : ['AC', 'AB'];
          const dit = (n, m) => (m === 'BC' ? (n === adj ? 'le cosinus' : 'le sinus') : n === 'BC' ? '' : n === opp ? 'la tangente' : '');
          return [['AB', 'AC'], ['AC', 'AB'], ['AB', 'BC'], ['AC', 'BC'], ['BC', 'AB'], ['BC', 'AC']].filter(([n, m]) => o.fraction(l[n], l[m]) !== q.answer).map(([n, m]) => ({
            a: o.fraction(l[n], l[m]), m: dit(n, m) ? `Tu as calculé $\\dfrac{${n}}{${m}}$. Pour l'angle $\\widehat{${v}}$, c'est ${dit(n, m)}. Relis ce qui est demandé.` : `Tu as calculé $\\dfrac{${n}}{${m}}$ : le quotient est à l'envers. Quel côté doit être au dénominateur ?`
          }));
        }
        case 'Périmètre d\'un triangle dans un repère': {
          const a = Math.sqrt(d2(A, B)), b = Math.sqrt(d2(A, K));
          return [{ a: d(a + b), m: 'Tu as additionné deux côtés seulement. Il manque la longueur $BC$.' }, { a: d(2 * (a + b)), m: 'Tu as pris $BC = AB + AC$. Ce serait vrai si $A$ était sur le segment $[BC]$ : utilise la formule de la distance.' },
            { a: d(a + b + a * a + b * b), m: 'Tu as pris $BC^2$ pour $BC$ : il reste à prendre la racine carrée avant d\'additionner.' }];
        }
        case 'Distance entière entre deux points': case 'Distance lue dans un repère orthonormé': case 'Distance entre deux points': {
          const [U, V] = Object.values(P), F = longueurFausse(U, V);
          if (q.options) return choix((t) => { const z = t.split('=').pop(), m = z.match(/(\d*)\\sqrt\{(\d+)\}/), n = m ? (Number(m[1]) || 1) ** 2 * Number(m[2]) : num((z.match(/\d+/) || ['0'])[0]) ** 2; return (F.find((f) => f.n === n) || { m: 'Calcule d\'abord les deux écarts, en gardant les signes. Élève chacun au carré, additionne, puis prends la racine carrée.' }).m; });
          return F.map(({ n, m }) => ({ a: ecrit(n), m }));
        }
        case 'Volume d\'un solide usuel': {
          const r = num(s.match(/rayon \$(\d+)/)[1]), h = num((s.match(/hauteur \$(\d+)/) || ['', '0'])[1]), v = (n) => (Number.isInteger(n) ? `${n}π` : `${o.fraction(Math.round(3 * n), 3)}π`);
          if (/boule/.test(s)) return [{ a: v(4 * r ** 3), m: 'Tu as oublié de diviser par $3$. Le volume d\'une boule est $\\dfrac{4}{3}\\pi r^3$.' }, { a: v(4 * r * r), m: 'C\'est l\'aire de la sphère. Pour un volume, le rayon est au cube.' }, { a: v(4 * r * r / 3), m: 'Tu as pris $r^2$. Dans le volume de la boule, le rayon est au cube.' }, { a: v(r ** 3 / 3), m: 'Il manque le facteur $4$ : le volume d\'une boule est $\\dfrac{4}{3}\\pi r^3$.' }];
          const cone = /cône/.test(s), z = cone ? 3 : 1;
          return [cone ? { a: v(r * r * h), m: 'C\'est le volume du cylindre de même base et de même hauteur. Un cône en occupe le tiers.' } : r % 3 ? { a: v(r * r * h / 3), m: 'Tu as pris le tiers : c\'est la formule du cône. Pour un cylindre, on multiplie l\'aire de la base par la hauteur.' } : null,
            { a: v(r * h / z), m: 'Tu as oublié le carré du rayon : l\'aire de la base est $\\pi r^2$.' }, { a: v(2 * r * h / z), m: 'Tu as calculé $2 \\times r$ au lieu de $r^2$ : l\'aire de la base est $\\pi \\times r \\times r$.' }].filter((x, i) => x && (r > 2 || i < 2));
        }
        case 'Calculer une longueur par la trigonométrie': {
          const [, connu, l] = s.match(/avec \$(\w\w) = (\d+)\$/), [, v, t] = s.match(/\\widehat\{(\w)\} = (\d+)/), ch = s.match(/Calculer \$(\w\w)\$/)[1], [adj, opp] = v === 'B' ? ['AB', 'AC'] : ['AC', 'AB'];
          const Q = { cos: [adj, 'BC'], sin: [opp, 'BC'], tan: [opp, adj] }, NOM = { cos: 'le cosinus', sin: 'le sinus', tan: 'la tangente' }, LIE = { cos: 'le côté adjacent et l\'hypoténuse', sin: 'le côté opposé et l\'hypoténuse', tan: 'le côté opposé et le côté adjacent' };
          const f = Object.keys(Q).find((k) => Q[k].includes(connu) && Q[k].includes(ch)), foisJuste = Q[f][0] === ch, x = (k, fois, a) => { const y = Math[k](a); return d(+(fois ? l * y : l / y).toFixed(1)); }, a = t * Math.PI / 180;
          return [{ a: x(f, !foisJuste, a), m: `Le bon rapport est choisi, mais l'opération est à l'envers. Compare ta réponse à $${connu} = ${l}$ cm : l'hypoténuse est toujours le plus grand côté.`.replace(/ : l'hypoténuse.*$/, f === 'tan' ? ' et reprends l\'égalité : quel côté est au numérateur ?' : '$&') },
            ...['cos', 'sin', 'tan'].filter((k) => k !== f).flatMap((k) => [true, false].map((fois) => ({ a: x(k, fois, a), m: `C'est ce qu'on obtient avec ${NOM[k]}, qui relie ${LIE[k]}. Est-ce bien ce que l'on a ici ?` }))),
            { a: x(f, foisJuste, Number(t)), m: 'Ta calculatrice est peut-être en radians. Règle-la en degrés, puis recommence le même calcul.' }];
        }
        case 'Calculer un angle par la trigonométrie': {
          const [[, n, a], [, m, b]] = [...s.matchAll(/\$(\w\w) = (\d+)\$/g)], v = s.match(/\\widehat\{(\w)\}/)[1], adj = v === 'B' ? 'AB' : 'AC', f = m !== 'BC' ? 'atan' : n === adj ? 'acos' : 'asin', NOM = { acos: 'le cosinus', asin: 'le sinus', atan: 'la tangente' }, r = a / b;
          return ['acos', 'asin', 'atan'].filter((k) => k !== f && r <= 1).map((k) => ({ a: d(Math.round(Math[k](r) * 180 / Math.PI)), m: `C'est ce qu'on obtient avec ${NOM[k]}. Repère d'abord si $[${n}]$ et $[${m}]$ sont adjacent, opposé ou hypoténuse pour l'angle $\\widehat{${v}}$.` }))
            .concat([...(f === 'atan' ? [{ a: d(Math.round(90 - Math[f](r) * 180 / Math.PI)), m: 'C\'est la mesure de l\'autre angle aigu du triangle. Vérifie quel côté est adjacent à l\'angle demandé.' }] : []), { a: [d(+Math[f](r).toFixed(2)), d(+Math[f](r).toFixed(1)), d(Math.round(Math[f](r)))], m: 'Ta calculatrice est peut-être en radians. Règle-la en degrés, puis recommence le même calcul.' }]);
        }
        case 'Trouver l\'erreur : distance entre deux points': case 'Trouver l\'erreur : soustraire une coordonnée négative':
          return [{ a: ['1', '2', '3', '4'].filter((x) => x !== q.answer), m: 'Refais le calcul ligne par ligne, à partir des coordonnées. La première ligne fausse est la première qui ne se déduit pas correctement de ce qui la précède.' }];
        case 'Corriger l\'erreur : distance entre deux points': case 'Corriger l\'erreur : soustraire une coordonnée négative': {
          const h = Number(q.answer), fin = s.split('Ce travail')[0].match(/(\d+)\$\s*$/);
          return [...(fin && Number(fin[1]) !== h * h ? [{ a: fin[1], m: 'C\'est le dernier nombre écrit dans le travail, qui contient une erreur. Refais le calcul à partir des coordonnées.' }] : []),
            { a: d(h * h), m: 'C\'est la valeur de $AB^2$ : il reste à prendre la racine carrée.' }, { a: d(Math.abs(A[0] - B[0]) + Math.abs(A[1] - B[1])), m: 'Tu as ajouté les deux écarts. On ajoute leurs carrés, puis on prend la racine carrée.' }].filter((x, i, l) => l.findIndex((y) => y.a === x.a) === i);
        }
        case 'Nature d\'un triangle': case 'Nature d\'un triangle par les longueurs': return natureTriangle();
        case 'Aire d\'un triangle rectangle dans un repère': {
          const u = d2(A, B), v = d2(A, K), k = Math.round(Math.sqrt(u * v));
          return [{ a: d(k), m: 'C\'est l\'aire d\'un rectangle. Le triangle rectangle en est la moitié.' }, { a: o.fraction(u * v, 2), m: 'Tu as multiplié $AB^2$ et $AC^2$. L\'aire utilise les longueurs : prends d\'abord les racines carrées.' },
            { a: d(u + v), m: 'C\'est $BC^2$. L\'aire est la moitié du produit des deux côtés de l\'angle droit.' }];
        }
        case 'Centre du cercle circonscrit (triangle rectangle)':
          return [['A', 'B'], ['A', 'C'], ['B', 'C']].filter(([u, v]) => c(mil(P[u], P[v])) !== q.answer).map(([u, v]) => ({ a: c(mil(P[u], P[v])), m: `C'est le milieu de $[${u}${v}]$. Ce côté est-il l'hypoténuse ? Compare les trois carrés.` }))
            .concat([{ a: `(${[0, 1].map((i) => o.fraction(A[i] + B[i] + K[i], 3)).join(';')})`, m: 'Tu as fait la moyenne des trois sommets : c\'est un autre point du triangle. Le centre cherché est à égale distance des trois sommets.' }]);
        case 'Effet d\'un agrandissement ou d\'une réduction': {
          const N = o.nombres(s.replace(/cm[²³]/g, '')), aire = /une aire totale/.test(s.split('.')[0]);
          if (/rapport/.test(s)) { const [x, k] = N, e = aire ? 2 : 3; return [{ a: d(x * k), m: `Tu as multiplié par $${nb(k)}$ : c'est l'effet sur les longueurs, pas sur ${aire ? 'les aires' : 'les volumes'}.` }, { a: d(x * k ** (5 - e)), m: aire ? 'C\'est ce qu\'on obtient avec l\'effet sur les volumes. Une aire se calcule avec deux longueurs seulement.' : 'C\'est ce qu\'on obtient avec l\'effet sur les aires. Un volume se calcule avec trois longueurs.' }, { a: d(x * k * e), m: `Tu as multiplié $${nb(k)}$ par $${e}$ : il faut une puissance, pas un produit.` }]; }
          const [x1, y1, x2] = N, z = y1 / x1, k = Math.round(z ** (1 / (aire ? 2 : 3)));
          return [{ a: d(x2 * z), m: `Tu as utilisé le même multiplicateur pour l'aire et pour le volume. Cherche d'abord par quel nombre les longueurs sont multipliées.` }, { a: d(x2 * k), m: 'Tu as bien trouvé le rapport des longueurs. Une aire ou un volume n\'est pas multiplié par ce nombre, mais par une de ses puissances.' }];
        }
        case 'Quatrième sommet d\'un parallélogramme': {
          const x = (u, v, w) => [u[0] + v[0] - w[0], u[1] + v[1] - w[1]], F = [[x(B, K, A), 'Avec ce point, c\'est $ABDC$ qui est un parallélogramme. Dans $ABCD$, les diagonales sont $[AC]$ et $[BD]$.'], [x(A, B, K), 'Avec ce point, c\'est $ADBC$ qui est un parallélogramme. Dans $ABCD$, les diagonales sont $[AC]$ et $[BD]$.'],
            [mil(A, K), 'C\'est le milieu de $[AC]$, le centre du parallélogramme. Il reste à trouver le symétrique de $B$ par rapport à ce point.']];
          if (q.options) return choix((t, v) => (F.find(([p]) => meme(p, v)) || ['', 'Calcule le milieu de $[AC]$, puis celui de $[BD]$ avec ce point : ces deux milieux doivent être confondus.'])[1]);
          return F.map(([p, m]) => ({ a: c(p), m }));
        }
        case 'Symétrique d\'un point': {
          const F = [[mil(A, B), 'C\'est le milieu de $[AB]$. Ici, c\'est $B$ qui est au milieu : le symétrique est de l\'autre côté de $B$.'], [[2 * A[0] - B[0], 2 * A[1] - B[1]], 'C\'est le symétrique de $B$ par rapport à $A$. Relis lequel des deux points est le centre.'],
            [[B[0] - A[0], B[1] - A[1]], 'Ce sont les écarts entre $A$ et $B$. Il reste à repartir de $B$ en ajoutant ces écarts.'], [[-A[0], -A[1]], 'C\'est le symétrique de $A$ par rapport à l\'origine. Ici, le centre est $B$.']];
          if (q.options) return choix((t, v) => (F.find(([p]) => meme(p, v)) || ['', 'Vérifie : le milieu de $[AA\']$ doit être $B$.'])[1]);
          return F.map(([p, m]) => ({ a: c(p), m }));
        }
        case 'Point équidistant sur un axe': {
          const n = d2(B, [0, 0]) - d2(A, [0, 0]), k = B[0] - A[0];
          return [{ a: o.fraction(A[0] + B[0], 2), m: 'C\'est l\'abscisse du milieu de $[AB]$. Le point cherché est sur l\'axe des abscisses : n\'oublie pas les ordonnées de $A$ et de $B$ dans l\'équation.' },
            { a: o.fraction(n, k), m: 'Le double produit a sans doute été oublié : $(x - a)^2 = x^2 - 2ax + a^2$.' }, { a: o.fraction(-n, 2 * k), m: 'Il y a sans doute une erreur de signe en regroupant les termes : un terme qui change de membre change de signe. Contrôle en calculant $MA^2$ et $MB^2$.' }];
        }
        case 'Nature d\'un quadrilatère lue dans un repère': {
          const para = meme(mil(A, K), mil(B, D));
          return choix((t) => (/n'est pas un parall/.test(t) ? 'Calcule les milieux de $[AC]$ et de $[BD]$ : sont-ils confondus ?'
            : !para ? 'Commence par comparer les milieux de $[AC]$ et de $[BD]$ : la figure ne suffit pas.'
              : /carré$/.test(t) && !/qui/.test(t) ? 'Un carré demande deux égalités : $AC = BD$ et $AB = BC$. Vérifie les deux.'
                : 'C\'est bien un parallélogramme. Compare ensuite $AC$ et $BD$, puis $AB$ et $BC$, à l\'aide de leurs carrés.'));
        }
        default: return [];
      }
    },

    familles_2G1() {
      return {
        1: [
          () => { // le triangle rectangle caché
            const [a, b] = cherche(() => [rnd(2, 7), rnd(2, 6)], ([u, v]) => u !== v && (u + 1) !== v), A = [rnd(-4, 3 - a), rnd(-3, 3 - b)].map((x) => x + 1), h = pick([0, 1]), B = [A[0] + a, h ? A[1] + b : A[1]], D = [A[0], h ? A[1] : A[1] + b], H = [B[0], D[1]], P = [A, B, D, H];
            const [U, V, S] = h ? [A, B, [B[0], A[1]]] : [D, B, [D[0], B[1]]], x = [Math.min(-1, ...P.map((p) => p[0])) - 1, Math.max(1, ...P.map((p) => p[0])) + 1], y = [Math.min(-1, ...P.map((p) => p[1])) - 1, Math.max(1, ...P.map((p) => p[1])) + 1];
            const r = (t) => `$\\sqrt{${t}}$`;
            return qcm({
              title: 'Choisir le calcul d\'une longueur sur une figure', skill: 'Reconnaître le théorème de Pythagore dans un repère',
              statement: `On a tracé le segment $[AB]$ dans un repère orthonormé. Les traits en pointillés sont parallèles aux axes.${repere({ x, y, pasX: 1, pasY: 1, norme: true, l: 280, points: [[...U, 'A', C.bleu], [...V, 'B', C.bleu]], plus: ({ X, Y }) => seg(X, Y, U, V, { c: C.bleu, w: 2.4 }) + seg(X, Y, U, S, { c: C.orange, w: 1.8, d: '5 4' }) + seg(X, Y, S, V, { c: C.orange, w: 1.8, d: '5 4' }) })}Quel calcul donne la longueur $AB$ ?`,
              bon: r(`${a}^2 + ${b}^2`),
              faux: melange([[`$${a} + ${b}$`, 'C\'est la longueur du trajet en pointillés. Le segment $[AB]$ est plus court.'], [r(`${a} + ${b}`), 'Dans le théorème de Pythagore, ce sont les carrés des côtés que l\'on additionne.'], [`$${a}^2 + ${b}^2$`, 'Ce calcul donne $AB^2$, et non $AB$.']]).slice(0, 2)
                .concat([[r(`${a + 1}^2 + ${b + 1}^2`), 'Pour mesurer un écart, on compte les intervalles, pas les traits du quadrillage.']]),
              hint1: 'Regarde le triangle formé par $[AB]$ et les deux traits en pointillés. Quelle est sa nature ?', hint2: `Les côtés de l'angle droit mesurent $${a}$ et $${b}$ unités.`,
              solution: `Les traits en pointillés sont perpendiculaires : avec $[AB]$, ils forment un triangle rectangle d'hypoténuse $[AB]$. Ses autres côtés mesurent $${a}$ et $${b}$.\n\nD'après le théorème de Pythagore, $AB^2 = ${a}^2 + ${b}^2$, donc la longueur cherchée est ${r(`${a}^2 + ${b}^2`)}.`
            });
          },
          () => { // quatre repères
            const u = pick([24, 27]), w = pick([42, 45]), sortes = melange([['orthonormé', 1, u, u], ['orthogonal', 1, ...pick([[u, w], [w, u]])], ['oblique', 0, u, u], ['quelconque', 0, ...pick([[u, w], [w, u]])]]);
            const but = pick(['orthonormé', 'orthonormé', 'orthogonal']), k = sortes.findIndex((z) => z[0] === but);
            const un = (i) => {
              const [, droit, a, b] = sortes[i], O = [22 + 165 * (i % 2), 118 + 142 * (i > 1)], t = droit ? Math.PI / 2 : 1.05, v = [Math.cos(t), -Math.sin(t)], J = (n) => [O[0] + n * b * v[0], O[1] + n * b * v[1]];
              let s = fleche(O, [O[0] + 128, O[1]], { w: 1.6 }) + fleche(O, [O[0] + 104 * v[0], O[1] + 104 * v[1]], { w: 1.6 });
              for (let n = 1; n * a < 116; n++) s += L(O[0] + n * a, O[1] - 4, O[0] + n * a, O[1] + 4, { c: C.bleu, w: 2 });
              for (let n = 1; n * b < 92; n++) s += L(J(n)[0] - 4, J(n)[1], J(n)[0] + 4, J(n)[1], { c: C.bleu, w: 2 });
              return s + (droit ? L(O[0] + 9, O[1], O[0] + 9, O[1] - 9, { c: C.rouge, w: 1.6 }) + L(O[0], O[1] - 9, O[0] + 9, O[1] - 9, { c: C.rouge, w: 1.6 }) : '') + T(O[0] + a, O[1] + 18, '1', { t: 13 }) + T(J(1)[0] - 10, J(1)[1] + 4, '1', { t: 13 }) + T(O[0] + 92, O[1] - 74, `n° ${i + 1}`, { t: 15, g: 700 });
            };
            const dit = `Quatre repères numérotés. ${sortes.map(([, droit, a, b], i) => `N° ${i + 1} : axes ${droit ? 'perpendiculaires' : 'non perpendiculaires'}, unité de ${a} pixels sur l'axe des abscisses et de ${b} pixels sur l'axe des ordonnées.`).join(' ')}`;
            const [phrase, pourquoi] = but === 'orthogonal' ? ['Quel repère est orthogonal, mais pas orthonormé ?', 'Ses axes sont perpendiculaires, mais l\'unité n\'est pas la même sur les deux axes : il est orthogonal sans être orthonormé.']
              : pick([['Quel repère est orthonormé ?', 'Ses axes sont perpendiculaires et l\'unité est la même sur les deux axes : il est orthonormé.'], ['Dans quel repère peut-on utiliser la formule $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$ ?', 'Cette formule demande un repère orthonormé : des axes perpendiculaires et la même unité sur les deux axes.']]);
            return qcm({
              title: 'Reconnaître un type de repère', skill: 'Distinguer un repère orthogonal et un repère orthonormé',
              statement: `Voici quatre repères. Sur chaque axe, la première graduation est $1$.${fig(dit, [0, 1, 2, 3].map(un).join(''))}${phrase}`, bon: `Le repère n° ${k + 1}`,
              faux: sortes.map((z, i) => [`Le repère n° ${i + 1}`, z[1] ? 'Ses axes sont bien perpendiculaires. Compare maintenant l\'unité sur les deux axes, puis relis la question.' : 'Regarde l\'angle entre les deux axes de ce repère : est-ce un angle droit ?', i]).filter((z) => z[2] !== k).map(([a, b]) => [a, b]),
              hint1: 'Pose-toi deux questions pour chaque repère : les axes sont-ils perpendiculaires ? L\'unité est-elle la même sur les deux axes ?', hint2: 'Orthogonal : axes perpendiculaires. Orthonormé : axes perpendiculaires et même unité.',
              solution: `C'est le repère n° ${k + 1}. ${pourquoi}`
            });
          },
          () => { // rectangle aux côtés parallèles aux axes
            const [x1, x2, y1, y2] = cherche(() => [rnd(-7, 7), rnd(-7, 7), rnd(-7, 7), rnd(-7, 7)], ([a, b, c, d]) => Math.abs(a - b) > 1 && Math.abs(c - d) > 1 && Math.abs(a - b) !== Math.abs(c - d) && a !== d && new Set([a, b, c, d]).size === 4);
            const A = [x1, y1], S = [x2, y2], h = pick([0, 1]), B = h ? [x2, y1] : [x1, y2], D = h ? [x1, y2] : [x2, y1];
            return exo({
              title: 'Dernier sommet d\'un rectangle', skill: 'Repérer des points alignés sur une parallèle à un axe',
              statement: `$ABCD$ est un rectangle dont les côtés sont parallèles aux axes d'un repère orthonormé. On donne ${pt('A', A)}, ${pt('B', B)} et ${pt('C', S)}. Quelles sont les coordonnées du sommet $D$ ?${COUPLE}`, answer: cpl(D),
              hint1: 'Fais un dessin à main levée. Deux points sur une même verticale ont la même abscisse, deux points sur une même horizontale ont la même ordonnée.', hint2: `$D$ est relié à $A$ et à $C$. Le côté $[AB]$ est ${h ? 'horizontal' : 'vertical'}, donc $[AD]$ est ${h ? 'vertical' : 'horizontal'}.`,
              solution: h ? `Le côté $[AD]$ est vertical : $D$ a la même abscisse que $A$, soit $${x1}$. Le côté $[CD]$ est horizontal : $D$ a la même ordonnée que $C$, soit $${y2}$. Donc ${pt('D', D)}.` : `Le côté $[AD]$ est horizontal : $D$ a la même ordonnée que $A$, soit $${y1}$. Le côté $[CD]$ est vertical : $D$ a la même abscisse que $C$, soit $${x2}$. Donc ${pt('D', D)}.`,
              fautes: [{ a: cpl(mil(A, S)), m: 'C\'est le centre du rectangle, le milieu de $[AC]$. On demande un sommet.' }, { a: [cpl(A), cpl(B), cpl(S)], m: 'C\'est un des trois sommets déjà donnés. Le sommet $D$ est en face de $B$.' }, { a: cpl([D[1], D[0]]), m: 'Tu as échangé les deux nombres : l\'abscisse, lue sur l\'axe horizontal, s\'écrit en premier.' }]
            });
          }
        ],
        2: [
          () => { // diagnostic d'un milieu faux
            const p = prenom(), E = (A, B) => [
              ['soustraire les coordonnées au lieu de les additionner', [(B[0] - A[0]) / 2, (B[1] - A[1]) / 2]],
              ['oublier de diviser par $2$', [A[0] + B[0], A[1] + B[1]]],
              ['faire la moyenne de l\'abscisse et de l\'ordonnée d\'un même point', [(A[0] + A[1]) / 2, (B[0] + B[1]) / 2]],
              ['perdre le signe $-$ de l\'abscisse de $A$', [(-A[0] + B[0]) / 2, (A[1] + B[1]) / 2]],
              ['échanger l\'abscisse et l\'ordonnée du milieu', [(A[1] + B[1]) / 2, (A[0] + B[0]) / 2]]];
            const [A, B] = cherche(() => [[-rnd(1, 8), rnd(-7, 8, [0])], [rnd(-6, 9, [0]), rnd(-7, 8, [0])]], ([U, V]) => { const I = mil(U, V); return new Set([I, ...E(U, V).map((e) => e[1])].map(String)).size === 6; });
            const e = E(A, B), k = rnd(0, 4);
            return qcm({
              title: 'Retrouver l\'erreur dans un calcul de milieu', skill: 'Contrôler les coordonnées d\'un milieu',
              statement: `On donne ${pt('A', A)} et ${pt('B', B)}. ${p.nom} annonce que le milieu de $[AB]$ est ${pt('I', e[k][1])}. C'est faux.\n\nQuelle erreur donne ce résultat ?`,
              bon: e[k][0][0].toUpperCase() + e[k][0].slice(1), faux: melange(e.filter((z, i) => i !== k)).map(([t, v]) => [t[0].toUpperCase() + t.slice(1), `Avec cette erreur, on obtiendrait $(${nb(v[0])} ; ${nb(v[1])})$. Compare avec le résultat annoncé.`]),
              hint1: 'Calcule d\'abord le vrai milieu, puis compare.', hint2: `Le vrai milieu est $(${nb(mil(A, B)[0])} ; ${nb(mil(A, B)[1])})$. Teste chaque erreur proposée sur les abscisses.`,
              solution: `Le milieu est $(${nb(mil(A, B)[0])} ; ${nb(mil(A, B)[1])})$ : on additionne les abscisses et on divise par $2$, puis on fait de même avec les ordonnées.\n\nLe résultat annoncé, $(${nb(e[k][1][0])} ; ${nb(e[k][1][1])})$, s'obtient si on se trompe ainsi : ${e[k][0]}.`
            });
          },
          () => { // couverture d'une antenne
            const [r, sur, dans, hors] = pick([[5, [[3, 4], [4, 3]], [[4, 2], [3, 3], [2, 4], [1, 4]], [[4, 4], [5, 1], [3, 5], [5, 2]]], [10, [[6, 8], [8, 6]], [[7, 7], [9, 4], [5, 8], [4, 9]], [[9, 5], [8, 7], [10, 1], [6, 9]]]]);
            const n = rnd(1, 2), W = [rnd(-4, 4, [0]), rnd(-4, 4, [0])], choix = melange([pick(sur), ...melange(dans).slice(0, n), ...melange(hors).slice(0, 3 - n)]), lieux = melange(['Le refuge', 'La ferme', 'Le port', 'Le moulin', 'La gare', 'Le phare', 'Le château', 'Le barrage']);
            return multi({
              titre: 'Zone couverte par une antenne', competence: 'Comparer des distances à un rayon',
              sujet: `Sur une carte, le repère est orthonormé et l'unité est le kilomètre. Une antenne est placée en ${pt('A', W)}. Elle couvre tous les lieux situés à $${r}$ km ou moins.`, question: 'Quels lieux sont couverts ?',
              propositions: choix.map(([a, b], i) => { const e = [a * signe(), b * signe()], D = a * a + b * b; return { t: `${lieux[i]}, en $(${W[0] + e[0]} ; ${W[1] + e[1]})$`, v: D <= r * r, p: `Le carré de la distance est $${par(e[0])}^2 + ${par(e[1])}^2 = ${D}$, ${D < r * r ? `plus petit que $${r * r}$` : D > r * r ? `plus grand que $${r * r}$` : `égal à $${r}^2$ : ce lieu est à la limite, il est couvert`}.` }; }),
              indice: 'Un lieu est couvert si sa distance à l\'antenne ne dépasse pas le rayon. Un écart plus petit que le rayon ne suffit pas.', indice2: `Compare le carré de chaque distance à $${r}^2 = ${r * r}$.`
            });
          },
          () => { // par les rues ou en ligne droite
            const [a, b, h] = pick(TRIPLETS), u = pick([50, 60, 80, 100]), [x, y] = pick([[a, b], [b, a]]), S = [rnd(-6, 5), rnd(-6, 5)], F = [S[0] + x * signe(), S[1] + y * signe()], p = prenom(), g = (a + b - h) * u;
            return exo({
              title: 'Raccourci en ligne droite', skill: 'Comparer deux trajets dans un repère orthonormé',
              statement: `Sur le plan d'une ville, les rues sont parallèles aux axes d'un repère orthonormé. L'unité représente $${u}$ m. La gare est en ${pt('G', S)} et le stade en ${pt('S', F)}.\n\n${p.nom} suit les rues sans faire de détour. Un drone va de $G$ à $S$ en ligne droite. Combien de mètres le drone parcourt-il en moins ?`, answer: String(g),
              hint1: 'Calcule les deux trajets en unités du repère : les deux écarts bout à bout, puis la distance $GS$.', hint2: `Par les rues, il y a $${a + b}$ unités. Pour la ligne droite, $GS^2 = ${x}^2 + ${y}^2$.`,
              solution: `**Par les rues** : l'écart des abscisses est $${x}$ et celui des ordonnées est $${y}$, soit $${a + b}$ unités.\n\n**En ligne droite** : $GS^2 = ${x}^2 + ${y}^2 = ${h * h}$, donc $GS = ${h}$ unités.\n\nLa différence est de $${a + b - h}$ unités, soit $${a + b - h} \\times ${u} = ${g}$ m.`,
              fautes: [{ a: String(h * u), m: 'C\'est la longueur du trajet du drone. On demande la différence entre les deux trajets.' }, { a: String((a + b) * u), m: 'C\'est la longueur du trajet par les rues. On demande la différence entre les deux trajets.' }, { a: String(a + b - h), m: 'La différence est juste en unités du repère. Il reste à la convertir en mètres.' }, { a: '0', m: 'La ligne droite est toujours plus courte qu\'un trajet qui tourne : $GS$ n\'est pas la somme des deux écarts.' }]
            });
          },
          () => { // quelle égalité prouve quoi
            const [M, N, P, Q] = melange('EFGHJKLMNPRSTU'.split('')).slice(0, 4), n = M + N + P + Q;
            const COTES = 'Cette égalité est vraie dans tous les parallélogrammes : elle n\'apporte rien de nouveau.';
            const [quoi, bon, faux, h1, h2, sol] = pick([
              [`$${n}$ est un parallélogramme. Quelle égalité suffit pour prouver que c'est un **rectangle** ?`, `$${M}${P} = ${N}${Q}$`, [[`$${M}${N} = ${P}${Q}$`, COTES], [`$${N}${P} = ${M}${Q}$`, COTES], [`$${M}${N} = ${N}${P}$`, 'Avec deux côtés consécutifs égaux, un parallélogramme est un losange, pas forcément un rectangle.']], 'Qu\'ont de particulier les diagonales d\'un rectangle ?', `Les diagonales de $${n}$ sont $[${M}${P}]$ et $[${N}${Q}]$.`, `Un parallélogramme dont les diagonales ont la même longueur est un rectangle. Les diagonales de $${n}$ sont $[${M}${P}]$ et $[${N}${Q}]$.`],
              [`$${n}$ est un parallélogramme. Quelle égalité suffit pour prouver que c'est un **losange** ?`, `$${M}${N} = ${N}${P}$`, [[`$${M}${N} = ${P}${Q}$`, COTES], [`$${N}${P} = ${M}${Q}$`, COTES], [`$${M}${P} = ${N}${Q}$`, 'Avec des diagonales de même longueur, un parallélogramme est un rectangle, pas forcément un losange.']], 'Qu\'ont de particulier les côtés d\'un losange ?', 'Dans un parallélogramme, les côtés opposés sont déjà égaux. Quels côtés faut-il comparer ?', 'Un parallélogramme qui a deux côtés **consécutifs** de même longueur est un losange.'],
              [`Quelle égalité prouve que le triangle $${M}${N}${P}$ est **rectangle en $${N}$** ?`, `$${M}${P}^2 = ${M}${N}^2 + ${N}${P}^2$`, [[`$${M}${N}^2 = ${M}${P}^2 + ${N}${P}^2$`, `Avec cette égalité, l'hypoténuse serait $[${M}${N}]$. Où serait alors l'angle droit ?`], [`$${N}${P}^2 = ${M}${N}^2 + ${M}${P}^2$`, `Avec cette égalité, l'hypoténuse serait $[${N}${P}]$. Où serait alors l'angle droit ?`], [`$${M}${P} = ${M}${N} + ${N}${P}$`, 'Cette égalité sans carrés dit que les trois points sont alignés.']], 'Quel côté serait l\'hypoténuse ?', `L'hypoténuse est le côté en face de $${N}$.`, `Si le triangle est rectangle en $${N}$, l'hypoténuse est le côté opposé, $[${M}${P}]$. La réciproque du théorème de Pythagore demande donc cette égalité.`],
              [`$O$ est le milieu de $[${M}${N}]$. Quelle égalité prouve que $${P}$ est sur le **cercle de diamètre $[${M}${N}]$** ?`, `$O${P} = O${M}$`, [[`$O${M} = O${N}$`, `Cette égalité est vraie dès que $O$ est le milieu. Elle ne dit rien de $${P}$.`], [`$O${P} = ${M}${N}$`, `$${M}${N}$ est le diamètre. Un point du cercle est à une distance égale au rayon du centre.`], [`$${P}${M} = ${P}${N}$`, `Cette égalité place $${P}$ sur la médiatrice de $[${M}${N}]$, pas sur le cercle.`]], 'Quel est le centre de ce cercle ? Quel est son rayon ?', 'Un point est sur un cercle quand sa distance au centre est égale au rayon.', `Le centre est $O$ et le rayon est $O${M}$. Le point $${P}$ est sur le cercle quand sa distance au centre est égale au rayon.`],
              [`Quelle information suffit pour prouver que $${n}$ est un **parallélogramme** ? On sait que $${M}$, $${N}$ et $${P}$ ne sont pas alignés.`, `$[${M}${P}]$ et $[${N}${Q}]$ ont le même milieu`, [[`$[${M}${N}]$ et $[${P}${Q}]$ ont le même milieu`, `$[${M}${N}]$ et $[${P}${Q}]$ sont des côtés de $${n}$, pas ses diagonales.`], [`$[${N}${P}]$ et $[${M}${Q}]$ ont le même milieu`, `$[${N}${P}]$ et $[${M}${Q}]$ sont des côtés de $${n}$, pas ses diagonales.`], [`$${M}${P} = ${N}${Q}$`, 'Des diagonales de même longueur ne suffisent pas : certains trapèzes en ont aussi.']], 'Quelle propriété des diagonales caractérise un parallélogramme ?', `Pour trouver les diagonales de $${n}$, on prend une lettre sur deux.`, `Un quadrilatère dont les diagonales ont le même milieu est un parallélogramme. Les diagonales de $${n}$ sont $[${M}${P}]$ et $[${N}${Q}]$.`]
            ]);
            return qcm({ title: 'Choisir l\'égalité qui permet de conclure', skill: 'Choisir la propriété utile à une démonstration', statement: quoi, bon, faux, hint1: h1, hint2: h2, solution: `${sol}\n\nLa bonne réponse est : ${bon}.` });
          }
        ],
        3: [
          () => { // démonstration à remettre dans l'ordre
            const type = pick(['rectangle', 'losange', 'cercle']), [p, q] = cherche(() => [rnd(1, 4), rnd(1, 4)], ([a, b]) => a !== b), A = [rnd(-4, 3), rnd(-4, 3)], k = pick([-2, 2]);
            const u = [p, q], v = type === 'losange' ? pick([[q, p], [p, -q]]) : [-k * q, k * p], B = [A[0] + u[0], A[1] + u[1]], F = [A[0] + v[0], A[1] + v[1]], S = [B[0] + v[0], B[1] + v[1]], c = (M) => `$(${nb(M[0])} ; ${nb(M[1])})$`;
            if (type === 'cercle') return ordre({
              titre: 'Démonstration à remettre dans l\'ordre', competence: 'Enchaîner les étapes d\'une preuve avec des coordonnées', redaction: true,
              sujet: `${ORTHO}on donne ${pt('A', A)}, ${pt('B', B)} et ${pt('C', F)}. On veut trouver le centre du cercle qui passe par $A$, $B$ et $C$.`,
              etapes: ['On calcule les carrés des trois longueurs avec les coordonnées.', `On trouve $AB^2 = ${d2(A, B)}$, $AC^2 = ${d2(A, F)}$ et $BC^2 = ${d2(B, F)}$ : on remarque que $AB^2 + AC^2 = BC^2$.`, 'D\'après la réciproque du théorème de Pythagore, le triangle $ABC$ est donc rectangle en $A$.', 'Le cercle qui passe par les sommets de ce triangle rectangle a donc pour diamètre l\'hypoténuse $[BC]$.', `Le centre du cercle est le milieu de ce diamètre : c'est le point de coordonnées ${c(mil(B, F))}.`],
              retenir: 'On prouve d\'abord l\'angle droit ; c\'est lui qui permet de placer le centre au milieu de l\'hypoténuse.', indice: 'Aucune propriété du triangle rectangle ne s\'utilise avant d\'avoir prouvé l\'angle droit.'
            });
            const rect = type === 'rectangle';
            return ordre({
              titre: 'Démonstration à remettre dans l\'ordre', competence: 'Enchaîner les étapes d\'une preuve avec des coordonnées', redaction: true,
              sujet: `${ORTHO}on donne ${pt('A', A)}, ${pt('B', B)}, ${pt('C', S)} et ${pt('D', F)}. On veut prouver que $ABCD$ est un ${type}.`,
              etapes: [`Le milieu de la diagonale $[AC]$ a pour coordonnées ${c(mil(A, S))}.`, `L'autre diagonale $[BD]$ a aussi pour milieu ${c(mil(B, F))}, le même point.`, 'Les diagonales ont donc le même milieu : $ABCD$ est un parallélogramme.',
                rect ? `On compare les diagonales de ce parallélogramme : $AC^2 = ${d2(A, S)}$ et $BD^2 = ${d2(B, F)}$.` : `On compare deux côtés consécutifs de ce parallélogramme : $AB^2 = ${d2(A, B)}$ et $BC^2 = ${d2(B, S)}$.`,
                rect ? 'Ce parallélogramme a des diagonales de même longueur : $ABCD$ est donc un rectangle.' : 'Ce parallélogramme a deux côtés consécutifs de même longueur : $ABCD$ est donc un losange.'],
              retenir: `Des ${rect ? 'diagonales' : 'côtés consécutifs'} de même longueur ne ${rect ? 'prouvent un rectangle' : 'prouvent un losange'} que si l'on sait déjà que $ABCD$ est un parallélogramme.`, indice: 'Repère les mots « aussi », « donc » et « ce parallélogramme » : ils renvoient à une étape déjà écrite.'
            });
          },
          () => { // coordonnée inconnue
            const [a0, b0, h] = pick(TRIPLETS), [e, f] = pick([[a0, b0], [b0, a0]]), abs = pick([0, 1]), g = signe();
            const [m, n] = cherche(() => [rnd(-6, 6, [0]), rnd(-6, 6)], ([u]) => u + g * e !== 0 && ![e, h].includes(Math.abs(u + g * e)) && new Set([g * e, g * h, g * (h - f), g * e * e, -g * e].map((k) => u + k).concat(g * e)).size === 6), t = m + g * e, n2 = n + f * signe();
            const A = abs ? [m, n] : [n, m], z = abs ? 'x' : 'y', carre = m > 0 ? `(${z} - ${m})^2` : `(${z} + ${-m})^2`;
            return exo({
              title: 'Retrouver une coordonnée avec une distance', skill: 'Résoudre une équation issue d\'une distance',
              statement: `${ORTHO}on donne ${pt('A', A)} et $B(${abs ? `x ; ${n2}` : `${n2} ; y`})$. On sait que $AB = ${h}$ et que $${z} ${g > 0 ? '>' : '<'} ${m}$. Combien vaut $${z}$ ?`, answer: String(t),
              hint1: `Écris $AB^2$ avec la formule de la distance : c'est une équation d'inconnue $${z}$.`, hint2: `On obtient $${carre} + ${f}^2 = ${h}^2$. Isole le carré qui contient $${z}$.`,
              solution: `On élève la distance au carré : $${carre} + ${f}^2 = ${h}^2$, donc $${carre} = ${h * h} - ${f * f} = ${e * e}$.\n\nLe nombre au carré vaut donc $${e}$ ou $-${e}$. Comme $${z} ${g > 0 ? '>' : '<'} ${m}$, c'est $${g * e}$ : $${z} = ${m} ${g > 0 ? '+' : '-'} ${e} = ${t}$.`,
              fautes: [{ a: String(m - g * e), m: `Cette valeur donne la bonne distance, mais elle ne respecte pas la condition $${z} ${g > 0 ? '>' : '<'} ${m}$.` }, { a: String(g * e), m: `C'est l'écart entre les deux ${abs ? 'abscisses' : 'ordonnées'}. Il reste à en déduire $${z}$, à partir de la coordonnée de $A$.` }, { a: String(m + g * (h - f)), m: 'Tu as soustrait les longueurs. Dans la formule de la distance, ce sont les carrés qui s\'ajoutent.' }, { a: String(m + g * h), m: `Tu as avancé de $${h}$ unités le long d'un axe. Mais les deux points n'ont pas la même ${abs ? 'ordonnée' : 'abscisse'}.` }, { a: String(m + g * e * e), m: `C'est le carré de l'écart que tu as utilisé : il reste à prendre une racine carrée.` }]
            });
          },
          () => { // fonction Python
            const k = rnd(0, 2), [a, b, h] = pick(k === 1 ? [[6, 8, 10], [3, 4, 5], [12, 16, 20], [5, 12, 13], [10, 24, 26], [9, 12, 15]] : [[2, 3], [1, 4], [2, 5], [3, 5], [4, 5], [1, 6]]), [u, v] = pick([[a, b], [b, a]]);
            const [A, B] = cherche(() => { const U = [rnd(-6, 6, [0]), rnd(-6, 6, [0])]; return [U, [U[0] + u * signe(), U[1] + v * signe()]]; }, ([U, V]) => { const x = 2 * V[0] - U[0], y = 2 * V[1] - U[1], z = V[0] - U[0] + V[1] - U[1]; return z !== 2 && new Set([x, y, x + y, 2 * (U[0] + U[1]) - V[0] - V[1]]).size === 4; }), e = [B[0] - A[0], B[1] - A[1]];
            const [lignes, r, sens, calc, F] = [
              [['def f(xA, yA, xB, yB):', '    u = xB - xA', '    v = yB - yA', '    return u**2 + v**2'], u * u + v * v, 'le carré de la distance $AB$, dans un repère orthonormé', `\`u\` vaut $${e[0]}$ et \`v\` vaut $${e[1]}$. La fonction renvoie $${par(e[0])}^2 + ${par(e[1])}^2 = ${u * u + v * v}$`,
                [{ a: repRac(u * u + v * v), m: 'Tu as pris la racine carrée. Relis la dernière ligne : la fonction ne la calcule pas.' }, { a: String((e[0] + e[1]) ** 2), m: 'Tu as élevé la somme au carré. La fonction ajoute les deux carrés.' }, { a: String(2 * (e[0] + e[1])), m: 'En Python, `u**2` est le carré de `u`, pas son double.' }]],
              [['from math import sqrt', '', 'def f(xA, yA, xB, yB):', '    u = xB - xA', '    v = yB - yA', '    return sqrt(u**2 + v**2) / 2'], h / 2, 'le rayon du cercle de diamètre $[AB]$, dans un repère orthonormé', `\`u\` vaut $${e[0]}$ et \`v\` vaut $${e[1]}$. La racine carrée de $${a * a + b * b}$ est $${h}$, et la fonction renvoie $${h} \\div 2 = ${nb(h / 2)}$`,
                [{ a: String(h), m: 'Tu as calculé la distance $AB$. Relis la fin de la dernière ligne.' }, { a: rep(h * h / 2), m: 'Tu n\'as pas pris la racine carrée : c\'est le rôle de `sqrt`.' }, { a: rep((a + b) / 2), m: 'La racine carrée d\'une somme de carrés n\'est pas la somme des deux nombres.' }]],
              [['def f(xA, yA, xB, yB):', '    x = 2 * xB - xA', '    y = 2 * yB - yA', '    return x + y'], 2 * (B[0] + B[1]) - A[0] - A[1], 'la somme des coordonnées du symétrique de $A$ par rapport à $B$', `\`x\` vaut $2 \\times ${par(B[0])} - ${par(A[0])} = ${2 * B[0] - A[0]}$ et \`y\` vaut $2 \\times ${par(B[1])} - ${par(A[1])} = ${2 * B[1] - A[1]}$. La fonction renvoie leur somme, $${2 * (B[0] + B[1]) - A[0] - A[1]}$`,
                [{ a: String(2 * B[0] - A[0]), m: 'C\'est la valeur de la variable `x`. Relis ce que renvoie la fonction.' }, { a: String(2 * B[1] - A[1]), m: 'C\'est la valeur de la variable `y`. Relis ce que renvoie la fonction.' }, { a: String(2 * (A[0] + A[1]) - B[0] - B[1]), m: 'Tu as échangé les deux points. Les valeurs de l\'appel sont prises dans l\'ordre des paramètres.' }]]][k];
            return exo({
              title: 'Lire une fonction Python de géométrie', skill: 'Reconnaître une formule de géométrie dans un programme',
              statement: `Voici une fonction Python. Ses paramètres sont les coordonnées de deux points $A$ et $B$.\n\n${programme(lignes, 'python')}\n\nQuel nombre renvoie l'appel \`f(${[...A, ...B].join(', ')})\` ?`, answer: rep(r),
              hint1: `Associe d'abord chaque nombre de l'appel à son paramètre : \`xA\` vaut $${A[0]}$, \`yA\` vaut $${A[1]}$, etc.`, hint2: `Calcule les deux premières variables de la fonction, l'une après l'autre. La première vaut $${k === 2 ? 2 * B[0] - A[0] : e[0]}$.`,
              solution: `L'appel concerne ${pt('A', A)} et ${pt('B', B)}.\n\n${calc}.\n\nCette fonction calcule ${sens}.`, fautes: F
            });
          }
        ],
        4: [
          () => { // chemin le plus court en passant par une rivière
            const [dx, s, h] = pick([[6, 8, 10], [8, 6, 10], [12, 5, 13], [5, 12, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17]]), ya = cherche(() => rnd(2, s - 2), (y) => 2 * y !== s && Math.max(y, s - y) < 10), yb = s - ya, xa = rnd(-Math.ceil(dx / 2) - 1, -1), g = signe(), A = [g * xa, ya], B = [g * (xa + dx), yb], u = pick([50, 100]);
            const y1 = Math.max(ya, yb) + 1, X0 = [Math.min(A[0], B[0], 0) - 1, Math.max(A[0], B[0], 0) + 1], N = [A[0], -ya], zero = A[0] + (B[0] - A[0]) * ya / s;
            const entier = (n) => (Number.isInteger(Math.sqrt(n)) ? Math.sqrt(n) : null), parA = entier(dx * dx + yb * yb), parB = entier(dx * dx + ya * ya), direct = entier(dx * dx + (ya - yb) ** 2);
            const grand = y1 > 6 || dx > 6 ? 2 : 1, carte = (o) => repere({ x: X0, y: [o.bas, y1], pasX: grand, pasY: grand, norme: true, l: o.l, dit: o.dit, points: [[...A, 'A', C.bleu], [...B, 'B', C.bleu], ...(o.p || [])], plus: ({ X, Y }) => L(X(X0[0]), Y(0), X(X0[1]), Y(0), { c: C.bleu, w: 5 }) + (o.plus ? o.plus(X, Y) : '') });
            return exo({
              title: 'Le plus court chemin par la rivière', skill: 'Résoudre un problème d\'optimisation avec un symétrique',
              statement: `Sur une carte, l'axe des abscisses représente une rivière et l'unité représente $${u}$ m.${carte({ bas: -1, l: 280, dit: `Repère orthonormé. L'axe des abscisses est la rivière. A est en (${A[0]} ; ${A[1]}), B en (${B[0]} ; ${B[1]}).`.replace(/-/g, '−') })}Un cheval part de ${pt('A', A)}, va boire au bord de la rivière, puis rejoint ${pt('B', B)}. Il choisit l'endroit où il boit pour marcher le moins possible.\n\nQuelle est, en mètres, la longueur de ce chemin le plus court ?`, answer: String(h * u),
              hint1: 'Place le point $A\'$, symétrique de $A$ par rapport à l\'axe des abscisses. Pour un point $M$ de la rivière, que dire de $MA$ et de $MA\'$ ?', hint2: `Le chemin $A \\to M \\to B$ a la même longueur que le chemin $A' \\to M \\to B$, avec $A'(${N[0]} ; ${N[1]})$. Quand ce deuxième chemin est-il le plus court ?`,
              solution: `Soit $A'(${N[0]} ; ${N[1]})$ le symétrique de $A$ par rapport à la rivière. Pour tout point $M$ de la rivière, $MA = MA'$, donc $MA + MB = MA' + MB$.${carte({ bas: -ya - 1, l: 230, p: [[...N, 'A\'', C.rouge], [zero, 0, 'M', C.vert]], dit: 'Le point A\' est le symétrique de A par rapport à la rivière. Le segment [A\'B] coupe la rivière en M ; le chemin de A à M, puis de M à B, est tracé.', plus: (X, Y) => seg(X, Y, N, [zero, 0], { c: C.rouge, w: 2, d: '5 4' }) + seg(X, Y, A, [zero, 0], { c: C.vert, w: 2.4 }) + seg(X, Y, [zero, 0], B, { c: C.vert, w: 2.4 }) })}Ce trajet est le plus court quand $A'$, $M$ et $B$ sont alignés : il vaut alors $A'B$.\n\n$A'B = \\sqrt{(${moins(B[0], A[0])})^2 + (${moins(yb, -ya)})^2} = \\sqrt{${dx * dx} + ${s * s}} = ${h}$ unités, soit $${h} \\times ${u} = ${h * u}$ m.`,
              fautes: [{ a: String(h), m: 'La longueur est juste en unités du repère. Il reste à la convertir en mètres.' }, { a: String((dx + s) * u), m: 'Tu as suivi les axes : aller droit à la rivière, la longer, puis repartir. On peut couper en biais.' }, ...(direct ? [{ a: String(direct * u), m: 'C\'est la longueur $AB$ en ligne droite : ce chemin ne passe pas par la rivière.' }] : []),
                ...(parA ? [{ a: String((ya + parA) * u), m: 'Tu as fait boire le cheval juste en face de $A$. Un autre endroit donne un chemin plus court.' }] : []), ...(parB ? [{ a: String((yb + parB) * u), m: 'Tu as fait boire le cheval juste en face de $B$. Un autre endroit donne un chemin plus court.' }] : [])]
            });
          },
          () => { // trois parallélogrammes possibles
            const [A, B, K] = cherche(() => [0, 1, 2].map(() => [rnd(-5, 5), rnd(-5, 5)]), ([a, b, c]) => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) > 5 && new Set([a[0], b[0], c[0]]).size === 3 && new Set([a[1], b[1], c[1]]).size === 3);
            const S = [[A, B, K, 'ACBD'], [A, K, B, 'ABCD'], [B, K, A, 'ABDC']].map(([u, v, w, n]) => ({ p: [u[0] + v[0] - w[0], u[1] + v[1] - w[1]], n })), i = pick([0, 1]), max = pick([0, 1]);
            const tri = [...S].sort((u, v) => (max ? v.p[i] - u.p[i] : u.p[i] - v.p[i])), bon = tri[0], quoi = `la plus ${max ? 'grande' : 'petite'} ${i ? 'ordonnée' : 'abscisse'}`, tous = [A, B, K, ...S.map((z) => z.p)], borne = (j) => [Math.min(-1, ...tous.map((p) => p[j])) - 1, Math.max(1, ...tous.map((p) => p[j])) + 1];
            return exo({
              title: 'Trois parallélogrammes possibles', skill: 'Chercher tous les cas dans un problème de géométrie repérée',
              statement: `On donne ${pt('A', A)}, ${pt('B', B)} et ${pt('C', K)}. On cherche un point $D$ tel que $A$, $B$, $C$ et $D$ soient les quatre sommets d'un parallélogramme, **dans un ordre quelconque**.\n\nIl y a trois points possibles. Donner celui qui a ${quoi}.${COUPLE}`, answer: cpl(bon.p),
              hint1: 'Dans un parallélogramme, une diagonale passe par $D$. L\'autre peut être $[AB]$, $[AC]$ ou $[BC]$ : étudie les trois cas.', hint2: `Si $[${S[1].n[0]}${S[1].n[2]}]$ est une diagonale, $D$ est le symétrique de $B$ par rapport au milieu de $[AC]$. Fais de même dans les deux autres cas.`,
              solution: `On cherche $D$ pour chaque diagonale possible :\n\n- diagonale $[AB]$ : $D$ est le symétrique de $C$ par rapport au milieu de $[AB]$, soit $(${S[0].p.join(' ; ')})$ ;\n- diagonale $[AC]$ : symétrique de $B$, soit $(${S[1].p.join(' ; ')})$ ;\n- diagonale $[BC]$ : symétrique de $A$, soit $(${S[2].p.join(' ; ')})$.${repere({ x: borne(0), y: borne(1), norme: true, l: 240, dit: 'Triangle ABC et les trois positions possibles de D, qui forment un grand triangle autour de ABC.', points: [[...A, 'A', C.bleu], [...B, 'B', C.bleu], [...K, 'C', C.bleu], ...S.map((z) => [...z.p, '', C.rouge])], plus: ({ X, Y }) => polygone(S.map((z) => [X(z.p[0]), Y(z.p[1])]), { c: C.rouge, w: 1.4, d: '5 4' }) + polygone([A, B, K].map((p) => [X(p[0]), Y(p[1])]), { c: C.bleu, w: 2, fond: C.bleu, f: 0.12 }) })}Le point qui a ${quoi} est ${pt('D', bon.p)}.`,
              fautes: [...tri.slice(1).map((z) => ({ a: cpl(z.p), m: `Ce point convient : $${z.n}$ est un parallélogramme. Mais un autre point possible a une ${i ? 'ordonnée' : 'abscisse'} plus ${max ? 'grande' : 'petite'}.` })), { a: [cpl(mil(A, B)), cpl(mil(A, K)), cpl(mil(B, K))], m: 'C\'est le milieu d\'un côté du triangle $ABC$ : il peut servir de centre au parallélogramme. Il reste à prendre un symétrique.' }]
            });
          },
          () => { // corde découpée sur une route
            const [r, b, but] = cherche(() => [rnd(3, 13), rnd(1, 12), rnd(0, 2)], ([u, v, e]) => v < u && 3 * v > u && 5 * v !== 3 * u && u * u - v * v > 5 && (e ? Number.isInteger(Math.sqrt(u * u - v * v)) : rac(u * u - v * v)[0] > 1 && rac(u * u - v * v)[1] > 1)), n = r * r - b * b, sg = signe(), W = [rnd(-3, 3), sg * b], e = Math.sqrt(n), pas = r > 6 ? 5 : r > 3 ? 2 : 1;
            const y = sg > 0 ? [Math.min(-1, b - r) - 1, b + r + 1] : [-b - r - 1, Math.max(1, r - b) + 1];
            const dessin = (l, fini) => repere({ x: [Math.min(W[0] - r, 0) - 1, Math.max(W[0] + r, 0) + 1], y, pasX: pas, pasY: pas, norme: true, l, points: [[...W, 'A', C.rouge], ...(fini ? [[W[0], 0, 'H', C.vert], [W[0] + e, 0, 'M', C.vert]] : [])], dit: `Repère orthonormé, unité : le kilomètre. L'axe des abscisses est la route. Cercle de centre A (${W[0]} ; ${W[1]}) et de rayon ${r}.${fini ? ' H est le point de la route le plus proche de A ; le triangle rectangle formé par A, H et une extrémité de la portion couverte est tracé.' : ''}`.replace(/\(-|; -/g, (t) => t.replace('-', '−')),
              plus: ({ X, Y }) => cercle(X(W[0]), Y(W[1]), X(r) - X(0), { c: C.rouge, w: 2 }) + L(X(W[0] - e), Y(0), X(W[0] + e), Y(0), { c: C.bleu, w: 5 }) + (fini ? seg(X, Y, W, [W[0], 0], { c: C.vert, w: 2 }) + seg(X, Y, W, [W[0] + e, 0], { c: C.rouge, w: 2 }) : '') });
            return exo({
              title: 'Longueur de route couverte', skill: 'Calculer l\'intersection d\'un cercle et d\'un axe',
              statement: `Sur une carte en repère orthonormé, l'unité est le kilomètre et l'axe des abscisses représente une route rectiligne. Une antenne placée en ${pt('A', W)} couvre tous les lieux situés à $${r}$ km ou moins.${dessin(270)}Quelle longueur de route est couverte, en km ? Donner la valeur exacte.`, answer: repRac(4 * n),
              hint1: 'Les extrémités de la portion couverte sont sur la route **et** sur le cercle. À quelle distance de $A$ sont-elles ?', hint2: `Soit $M(x ; 0)$ une extrémité : $AM = ${r}$. L'antenne est à $${b}$ km de la route.`,
              solution: `Soit $H(${W[0]} ; 0)$ le point de la route le plus proche de $A$ : $AH = ${b}$. Soit $M$ une extrémité de la portion couverte : $AM = ${r}$, et le triangle $AHM$ est rectangle en $H$.${dessin(230, 1)}D'après le théorème de Pythagore, $HM^2 = ${r}^2 - ${b}^2 = ${n}$, donc $HM = ${rac(n)[0] === 1 || rac(n)[1] === 1 ? texRac(n) : `\\sqrt{${n}} = ${texRac(n)}`}$.\n\nLa portion s'étend de part et d'autre de $H$ : sa longueur est $2 \\times ${texRac(n)} = ${texRac(4 * n)}$ km.`,
              fautes: [{ a: repRac(n), m: 'C\'est la longueur d\'un seul côté. La route est couverte des deux côtés du point le plus proche de l\'antenne.' }, { a: String(2 * r), m: 'C\'est le diamètre du cercle. Il conviendrait si l\'antenne était au bord de la route.' }, { a: String(2 * (r - b)), m: 'Tu as soustrait les longueurs. Dans le triangle rectangle, ce sont les carrés que l\'on soustrait.' }, { a: repRac(4 * (r * r + b * b)), m: 'Tu as additionné les carrés. Ici, le rayon est l\'hypoténuse : on cherche un côté de l\'angle droit.' }]
            });
          },
          () => { // points entiers d'un cercle
            const [n, u] = pick(pick([[[2, [1, 1]], [8, [2, 2]], [18, [3, 3]]], [[5, [2, 1]], [10, [3, 1]], [13, [3, 2]], [17, [4, 1]], [20, [4, 2]]], [[25, pick([[4, 3], [5, 0]])], [50, pick([[5, 5], [7, 1]])]], [[65, pick([[8, 1], [7, 4]])], [85, pick([[9, 2], [7, 6]])]]]));
            const W = [rnd(-4, 4), rnd(-4, 4)], A = pick([u, [u[1], u[0]]]).map((x, i) => W[i] + x * signe()), S = []; for (let x = 0; x * x <= n; x++) { const y = Math.sqrt(n - x * x); if (Number.isInteger(y)) S.push([x, y]); }
            const compte = ([x, y]) => (x ? 2 : 1) * (y ? 2 : 1), N = S.reduce((t, z) => t + compte(z), 0);
            return exo({
              title: 'Points à coordonnées entières d\'un cercle', skill: 'Organiser une recherche de tous les cas',
              statement: `${ORTHO}le cercle de centre ${pt('K', W)} passe par le point ${pt('A', A)}. Combien de points de ce cercle, $A$ compris, ont deux coordonnées entières ?`, answer: String(N),
              hint1: 'Calcule $KA^2$. Un point du cercle à coordonnées entières est décalé de $K$ d\'un nombre entier d\'unités horizontalement, et d\'un nombre entier verticalement.', hint2: `$KA^2 = ${n}$. Cherche toutes les façons d'écrire $${n}$ comme somme de deux carrés d'entiers, puis pense aux signes et à l'ordre.`,
              solution: `$KA^2 = (${moins(A[0], W[0])})^2 + (${moins(A[1], W[1])})^2 = ${n}$. Pour un point du cercle à coordonnées entières, les deux écarts avec $K$ sont des entiers dont la somme des carrés vaut $${n}$.\n\nÉcarts possibles, sans les signes :\n\n${S.map((z) => `- $${z[0]}$ et $${z[1]}$, car $${z.filter((x) => x).map((x) => `${x}^2`).join(' + ')} = ${n}$ : $${compte(z)}$ points avec les signes`).join(' ;\n')}.\n\nEn tout, il y a $${N}$ points.`,
              fautes: [{ a: [2, 4, 6, 8, 10, 12, 14, 16, 20, 24].filter((x) => x !== N && x !== n).map(String), m: `Procède dans l'ordre : essaie un écart horizontal de $0$, puis $1$, puis $2$, etc. Pour chacun, l'écart vertical est-il entier ? Compte ensuite les signes possibles.` }, { a: String(n), m: 'C\'est le carré du rayon. On demande un nombre de points.' }]
            });
          }
        ]
      };
    }
  });
})();

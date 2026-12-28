/**
 * 2G3 (2nde, Droites du plan) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/2G3.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, nb, fr, par, plus, poly, rep, exo, qcm, multi, ordre, programme } = G.atelier;
  const { C, repere } = G.atelierFigures;
  const COUPLE = '\n\n*Saisir les coordonnées sous la forme (x ; y).*';
  const REDUITE = '\n\n**Écrire l\'équation réduite sous la forme $y = mx + p$.**';
  const abs = Math.abs, pgcd = (a, b) => G.gcd(a, b);
  const nz = (m) => rnd(-m, m, [0]);
  const col = (P) => `\\begin{pmatrix} ${P[0]} \\\\ ${P[1]} \\end{pmatrix}`;
  const pt = (n, P) => `$${n}(${P[0]} ; ${P[1]})$`;
  /** Somme de termes : [[3, 'x'], [-1, 'y'], [2, '']] donne 3x - y + 2 */
  const somme = (l) => { let s = ''; for (const [k, v] of l) if (k) s += (s ? (k < 0 ? ' - ' : ' + ') : k < 0 ? '-' : '') + (v && abs(k) === 1 ? '' : nb(abs(k))) + v; return s || '0'; };
  const cart = (a, b, c) => `${somme([[a, 'x'], [b, 'y'], [c, '']])} = 0`;
  const red = (m, p) => `y = ${poly([fr(m[0], m[1]), fr(p[0], p[1])])}`;
  /** Équation réduite comme l'élève la tape : dr('-1/2', '3') donne y=-1/2x+3 */
  const dr = (m, p) => `y=${m === '0' ? '' : m === '1' ? 'x' : m === '-1' ? '-x' : `${m}x`}${p === '0' ? (m === '0' ? '0' : '') : (m === '0' || p[0] === '-' ? '' : '+') + p}`;
  const drN = (m, p) => dr(rep(m[0], m[1]), rep(p[0], p[1]));
  /** Aucune erreur prévue ne donne la bonne réponse, ni la même réponse qu'une autre */
  const nets = (...l) => new Set(l.map((x) => Math.round(x * 1e6))).size === l.length;
  const LIGNE = 'Refais le calcul ligne par ligne. La première ligne fausse est la première qui ne se déduit pas correctement de ce qui la précède.';
  const ENVERS = 'La pente est à l\'envers : c\'est l\'écart des ordonnées, en haut, divisé par l\'écart des abscisses, en bas.';

  Object.assign(G, {
    fautes_2G3(q, o) {
      const s = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, ''), des = ((q.statement.match(/aria-label="([^"]*)"/) || ['', ''])[1]).replace(/−/g, '-');
      const f = (n, d = 1) => (d ? o.fraction(n, d) : 'impossible');
      const P = {}; for (const [, n, x, y] of s.matchAll(/([A-Z])\((-?\d+) ; (-?\d+)\)/g)) P[n] = [+x, +y];
      const { A, B } = P, lus = [...des.matchAll(/\((-?\d+) ; (-?\d+)\)/g)].map((m) => [+m[1], +m[2]]);
      const cf = (t) => (t === '' || t === '+' ? 1 : t === '-' ? -1 : +t.replace(/\s/g, ''));
      /** Nombre écrit en LaTeX : -\frac{3}{4} */
      const val = (t) => { const m = t.replace(/\s/g, '').match(/^([+-]?)(?:\\d?frac\{(\d+)\}\{(\d+)\}|(\d*))$/); return m ? (m[1] === '-' ? -1 : 1) * (m[2] ? m[2] / m[3] : m[4] === '' ? 1 : +m[4]) : NaN; };
      /** a, b, c lus dans « ax + by + c = 0 » */
      const abc = (t) => { const m = t.replace(/\$/g, '').match(/(?:^|[: ])((?:-? ?\d*x)?(?: ?[+-]? ?\d*y)?(?: ?[+-] ?\d+)?) = 0/) || ['', ''], g = (r) => { const k = m[1].match(r); return k ? cf(k[1].replace(/\s/g, '')) : 0; }; return [g(/(-? ?\d*)x/), g(/([+-]? ?\d*)y/), g(/([+-] ?\d+)$/)]; };
      /** m et p lus dans « y = mx + p » */
      const mp = (t) => { const e = (t.replace(/\$/g, '').match(/y = (.*)$/) || ['', ''])[1], m = e.match(/^(.*)x(.*)$/); return m ? [val(m[1]), m[2].trim() ? val(m[2]) : 0] : [0, val(e)]; };
      const eg = (a, b) => abs(a - b) < 1e-9;
      const choix = (g) => q.options.map((t, i) => (i === q.correctIndex ? null : { a: t, m: g(t.replace(/\$/g, '').trim()) })).filter((x) => x && x.m);
      /** Choix d'une équation réduite, connaissant la vraie pente et un point */
      const parEq = (m, X, nomX) => choix((t) => {
        const [k, p] = mp(t);
        if (eg(k, m)) return `Cette droite ne passe pas par ${nomX} : remplace $x$ par son abscisse dans l'équation et regarde l'ordonnée obtenue.`;
        if (eg(k * m, 1)) return ENVERS;
        if (eg(k, -m)) return 'Vérifie le signe de la pente : quand on avance vers la droite, est-ce que la droite monte ou descend ?';
        return `Vérifie cette équation avec les données : ${eg(k * X[0] + p, X[1]) ? 'sa pente ne convient pas.' : `elle n'est pas vérifiée par ${nomX}.`}`;
      });

      const liste = (() => { switch (q.title) {
        case 'Coefficient directeur': {
          const dx = B[0] - A[0], dy = B[1] - A[1];
          return [{ a: f(dx, dy), m: 'Tu as divisé l\'écart des abscisses par celui des ordonnées. La pente dit de combien on **monte** quand on avance de $1$ : l\'écart des ordonnées va en haut.' },
            { a: f(-dy, dx), m: 'Vérifie l\'ordre des points : si tu commences par $B$ en haut, commence aussi par $B$ en bas. Mets des parenthèses autour des nombres négatifs.' },
            { a: f(A[1] + B[1], A[0] + B[0]), m: 'Tu as additionné les coordonnées. La pente compare deux **écarts** : on soustrait, en haut comme en bas.' }];
        }
        case 'Coefficient directeur et équation cartésienne': {
          const [a, b] = abc(s);
          return [{ a: f(a, b), m: 'Vérifie le signe : quand on isole $y$, le terme en $x$ change de membre.' },
            { a: String(a), m: 'C\'est le nombre devant $x$ dans l\'équation cartésienne. La pente se lit seulement quand $y$ est seul : isole-le.' },
            { a: String(-a), m: 'Tu as fait passer le terme en $x$ de l\'autre côté. Le nombre devant $y$ est-il devenu $1$ ?' },
            { a: [f(-b, a), f(b, a)], m: 'Tu as divisé par le nombre qui est devant $x$. On isole $y$ : par quel nombre faut-il diviser ?' }];
        }
        case 'Lire le coefficient directeur d\'une droite tracée': {
          const [U, W] = lus, dx = W[0] - U[0], dy = W[1] - U[1], p = lus.find((X) => X[0] === 0);
          return [{ a: f(dx, dy), m: 'Tu as divisé le déplacement horizontal par le déplacement vertical. C\'est le contraire : « de combien on monte », divisé par « de combien on avance ».' },
            { a: f(-dy, dx), m: 'Regarde la droite de gauche à droite : monte-t-elle ou descend-elle ? Le signe de la pente le dit.' },
            ...(p ? [{ a: String(p[1]), m: 'C\'est l\'ordonnée du point situé sur l\'axe des ordonnées. La pente décrit l\'inclinaison de la droite.' }] : []),
            { a: [String(dy), String(-dy)], m: 'C\'est le déplacement vertical entre les deux points marqués. De combien avance-t-on en même temps vers la droite ?' }];
        }
        case 'Lire l\'ordonnée à l\'origine d\'une droite tracée': {
          const [U, W] = lus, dx = W[0] - U[0], dy = W[1] - U[1], Z = lus.find((X) => X[0] !== 0);
          return [...(Z ? [{ a: String(Z[1]), m: 'C\'est l\'ordonnée de l\'autre point marqué. Quel point de la droite a pour abscisse $0$ ?' }] : []),
            ...(dy ? [{ a: f(U[0] * dy - U[1] * dx, dy), m: 'C\'est l\'abscisse du point où la droite coupe l\'axe des **abscisses**. Regarde sur l\'autre axe, le vertical.' }] : []),
            { a: f(dy, dx), m: 'C\'est la pente de la droite. L\'ordonnée à l\'origine se lit directement sur l\'axe vertical.' }];
        }
        case 'Équation réduite d\'une droite': {
          const dx = B[0] - A[0], dy = B[1] - A[1], pp = [A[1] * dx - dy * A[0], dx];
          if (q.options) return parEq(dy / dx, A, '$A$');
          const m = f(dy, dx);
          return [{ a: [dr(f(dx, dy), f(A[1] * dy - dx * A[0], dy)), dr(f(dx, dy), f(...pp))], m: ENVERS },
            { a: dr(m, f(A[1] * dx + dy * A[0], dx)), m: 'Vérifie le calcul de $p$ : $y_A = m x_A + p$, donc on **soustrait** $m x_A$ à $y_A$.' },
            { a: dr(m, String(A[1])), m: 'Tu as pris l\'ordonnée de $A$ pour $p$. Ce serait juste si $A$ était sur l\'axe des ordonnées.' },
            { a: dr(m, String(B[1])), m: 'Tu as pris l\'ordonnée de $B$ pour $p$. Ce serait juste si $B$ était sur l\'axe des ordonnées.' },
            { a: dr(f(-dy, dx), f(A[1] * dx + dy * A[0], dx)), m: 'Vérifie le signe de la pente : l\'ordre des points doit être le même en haut et en bas. Contrôle ensuite avec $B$.' },
            { a: dr(m, f(-pp[0], pp[1])), m: 'Contrôle ton équation avec $A$ : remplace $x$ par son abscisse. Le signe de $p$ est à revoir.' }];
        }
        case 'Appartenance d\'un point à une droite': {
          const [m, p] = mp((s.match(/y = [^$]*/) || [''])[0]);
          return choix((t) => {
            const [, x, y] = t.match(/\((-?\d+) ; (-?\d+)\)/).map(Number);
            return eg(m * y + p, x) ? 'Tu as échangé les deux coordonnées : le premier nombre est l\'abscisse, il remplace $x$ ; le second est l\'ordonnée, il remplace $y$.'
              : `Dans l'équation, remplace $x$ par $${x}$ : le résultat n'est pas $${y}$. Pense aux parenthèses et aux signes.`;
          });
        }
        case 'Trouver l\'erreur : pente d\'une droite':
          return [{ a: ['1', '2', '3'].filter((x) => x !== q.answer), m: LIGNE }];
        case 'Corriger l\'erreur : pente d\'une droite': {
          const [, a, b] = s.match(/\\vec\{u\}\((-?\d+) ; (-?\d+)\)/).map(Number);
          if (/vaut \$m\$/.test(s)) return [{ a: f(a, b), m: 'C\'est la valeur écrite dans le travail, qui contient une erreur. Quand $x$ augmente de $1$, de combien $y$ augmente-t-il ?' }];
          return [{ a: f(A[1] * b - a * A[0], b), m: ENVERS },
            { a: f(A[1] * a + b * A[0], a), m: 'Tu as ajouté $m \\times x_A$ à $y_A$. De $y_A = m x_A + p$, on tire $p$ par une soustraction.' },
            { a: f(A[0] * a - b * A[1], a), m: 'Tu as échangé les coordonnées de $A$ : l\'abscisse remplace $x$, l\'ordonnée remplace $y$.' },
            { a: f(b, a), m: 'C\'est la pente $m$. On demande l\'ordonnée à l\'origine $p$.' }];
        }
        case 'Intersection avec l\'axe des abscisses': {
          const [m, p] = mp((s.match(/y = [^$]*/) || [''])[0]);
          return [{ a: String(p), m: 'C\'est l\'ordonnée du point situé sur l\'axe des **ordonnées**. Sur l\'axe des abscisses, c\'est $y$ qui vaut $0$.' },
            { a: f(p, m), m: 'Vérifie le signe : quand un terme change de membre, on lui ajoute son opposé des deux côtés.' },
            { a: [f(-m, p), f(m, p)], m: 'La division est à l\'envers : on divise par le nombre qui multiplie $x$.' },
            { a: String(-p), m: 'Il reste une étape : $x$ est encore multiplié par un nombre. Divise.' }];
        }
        case 'Point d\'une droite d\'abscisse donnée': {
          const [a, b, c] = abc(s.replace(/^[\s\S]*d : /, '$')), x = +s.match(/abscisse \$(-?\d+)\$/)[1];
          return [{ a: f(a * x + c, b), m: 'Vérifie les signes : quand on isole le terme en $y$, les deux autres termes changent de membre.' },
            { a: [f(-a * x + c, b), f(a * x - c, b)], m: 'Un seul des deux nombres a changé de signe. Isole le terme en $y$ : les deux nombres passent de l\'autre côté.' },
            { a: f(-b * x - c, a), m: 'Tu as remplacé $y$ au lieu de $x$ : le nombre donné est l\'abscisse de $M$.' },
            { a: String(-a * x - c), m: 'Il reste une étape : $y$ est encore multiplié par un nombre. Divise.' }];
        }
        case 'Équation réduite d\'une droite tracée': {
          const [U, W] = lus, dx = W[0] - U[0], dy = W[1] - U[1], p = f(U[1] * dx - dy * U[0], dx), m = f(dy, dx);
          if (!dy) return [{ a: dr('1', p), m: 'Dans ton équation, la pente est $1$. Entre les deux points marqués, de combien monte-t-on ?' }, { a: dr(p, '0'), m: 'Ton équation est celle d\'une droite qui passe par l\'origine du repère. Est-ce le cas ici ?' }];
          return [{ a: dr(f(dx, dy), p), m: ENVERS }, { a: dr(f(-dy, dx), p), m: 'Regarde la droite de gauche à droite : monte-t-elle ou descend-elle ? Le signe de la pente le dit.' },
            { a: dr(p, m), m: 'Tu as échangé $m$ et $p$. La pente $m$ multiplie $x$ ; l\'ordonnée à l\'origine $p$ est seule.' },
            { a: dr(m, f(-(U[1] * dx - dy * U[0]), dx)), m: 'Relis le point où la droite coupe l\'axe des ordonnées : est-il au-dessus ou au-dessous de l\'axe des abscisses ?' }];
        }
        case 'Associer une droite tracée à son équation': {
          const [U, W] = lus, dx = W[0] - U[0], dy = W[1] - U[1];
          return choix((t) => {
            if (!dx) return /x = /.test(t) ? 'Relis l\'abscisse des points marqués, en faisant attention au signe.' : /x/.test(t) ? 'Teste les deux points marqués : leurs coordonnées doivent toutes les deux vérifier l\'équation.' : 'Avec cette équation, tous les points ont la même **ordonnée**. Est-ce le cas des deux points marqués ?';
            if (/ x = /.test(t)) return 'Avec cette équation, tous les points ont la même **abscisse**. Est-ce le cas des deux points marqués ?';
            const [k, p] = mp(t), bon = (U[1] * dx - dy * U[0]) / dx;
            if (!dy) return k ? 'Cette équation est celle d\'une droite inclinée. Compare les ordonnées des deux points marqués.' : 'Relis l\'ordonnée des points marqués, en faisant attention au signe.';
            if (eg(k * dy, dx)) return ENVERS;
            if (eg(k * dx, -dy)) return 'Regarde la droite de gauche à droite : monte-t-elle ou descend-elle ? Le signe de la pente le dit.';
            return eg(p, bon) ? 'Compte de nouveau les carreaux entre les deux points marqués : horizontalement, puis verticalement.' : 'Relis l\'ordonnée du point où la droite coupe l\'axe des ordonnées.';
          });
        }
        case 'Droite par un point et sa pente': {
          const m = +s.match(/pente \$(-?\d+)\$/)[1], [x, y] = A;
          return [{ a: dr(String(m), String(y + m * x)), m: 'Vérifie le calcul de $p$ : $y_A = m x_A + p$, donc on **soustrait** $m x_A$ à $y_A$, avec des parenthèses.' },
            { a: dr(String(m), String(y)), m: 'Tu as pris l\'ordonnée de $A$ pour $p$. Ce serait juste si $A$ était sur l\'axe des ordonnées.' },
            { a: dr(String(m), String(x - m * y)), m: 'Tu as échangé les coordonnées de $A$ : l\'abscisse remplace $x$, l\'ordonnée remplace $y$.' }];
        }
        case 'Vecteur directeur d\'une droite': case 'Vecteur directeur d\'une équation cartésienne': {
          const [a, b] = abc(s.replace(/^[\s\S]*(?:d :|équation) ?/, '$'));
          return choix((t) => {
            const [, x, y] = t.match(/(-?\d+) \\\\ (-?\d+)/).map(Number);
            if (x * b === y * a) return 'Tu as recopié les nombres placés devant $x$ et $y$, dans cet ordre. Pour $ax + by + c = 0$, un vecteur directeur est $(-b ; a)$.';
            if (abs(x) === abs(b)) return 'Vérifie les signes : dans $(-b ; a)$, la première coordonnée est l\'**opposé** du nombre placé devant $y$.';
            return 'Dans $(-b ; a)$, le nombre placé devant $y$ donne la première coordonnée, et celui placé devant $x$ la seconde.';
          });
        }
        case 'Équation cartésienne d\'une droite': {
          const [, x, y] = s.match(/pmatrix\} (-?\d+) \\\\ (-?\d+)/).map(Number);
          return choix((t) => {
            const [a, b, c] = abc(t);
            if (a * x + b * y === 0) return 'Cette droite ne passe pas par $A$ : remplace $x$ et $y$ par ses coordonnées, tu ne trouves pas $0$.';
            if (a * y === b * x) return 'Tu as pris les coordonnées de $\\vec{u}$ pour $a$ et $b$. Or c\'est $(-b ; a)$ qui dirige la droite.';
            return `Un vecteur directeur de cette droite est $(${-b} ; ${a})$. Est-il colinéaire à $\\vec{u}$ ?${a * A[0] + b * A[1] + c ? '' : ' Passer par $A$ ne suffit pas.'}`;
          });
        }
        case 'Équation cartésienne vers équation réduite': {
          const [a, b, c] = abc(s.replace(/^[\s\S]*cartésienne /, ''));
          return [{ a: dr(f(a, b), f(c, b)), m: 'Vérifie les signes : quand on isole $y$, les deux autres termes changent de membre.' },
            { a: [dr(f(-a, b), f(c, b)), dr(f(a, b), f(-c, b))], m: 'Un seul des deux termes a changé de signe. Le terme en $x$ et le nombre seul passent tous les deux de l\'autre côté.' },
            { a: dr(String(-a), String(-c)), m: 'Il reste une étape : $y$ est encore multiplié par un nombre. Divise **chaque** terme.' },
            { a: [dr(f(-a, b), String(-c)), dr(String(-a), f(-c, b))], m: 'Tu n\'as divisé qu\'un des deux termes. Pour garder l\'égalité, on divise **chaque** terme par le nombre placé devant $y$.' }];
        }
        case 'Droites parallèles et paramètre': {
          const [, a, b] = s.match(/\((-?\d*)k ([+-] \d+)\)x/), k = cf(a), n = cf(b), [m, p] = mp((s.match(/d_2 : (y = [^$]*)/) || ['', ''])[1]);
          return [{ a: f(m + n, k), m: 'Vérifie le signe : quand le nombre seul change de membre, on lui ajoute son opposé des deux côtés.' },
            { a: String(m - n), m: 'Il reste une étape : $k$ est encore multiplié par un nombre. Divise.' },
            { a: f(p - n, k), m: 'Tu as utilisé l\'ordonnée à l\'origine de $d_2$. Pour des droites parallèles, ce sont les **pentes** qui sont égales.' },
            { a: String(m), m: 'C\'est la pente de $d_2$. C\'est l\'expression placée devant $x$ dans $d_1$ qui doit lui être égale, et non $k$ seul.' }];
        }
        case 'Intersection de deux droites tracées': {
          const [X, Y] = q.answer.match(/-?\d+/g).map(Number);
          return lus.filter(([x, y]) => x !== X && y !== Y).map((U) => ({ a: `(${U.join(';')})`, m: 'Ce point marqué est sur une seule des deux droites. On cherche le point où elles se croisent.' }));
        }
        case 'Point d\'intersection de deux droites': {
          const [[m, p], [n, r]] = [...s.matchAll(/d_\d : (y = [^$]*)/g)].map((t) => mp(t[1])), x = (r - p) / (m - n);
          return [{ a: `(${o.decimal(-x, 4)};${o.decimal(-m * x + p, 4)})`, m: 'Vérifie les signes en résolvant l\'équation : les $x$ d\'un côté, les nombres de l\'autre. Contrôle ensuite ton point dans les **deux** équations.' },
            { a: `(${f(r + p, m + n)};${f(m * (r + p) + p * (m + n), m + n)})`, m: 'Tu as additionné les termes au lieu de les soustraire en changeant de membre. Contrôle ton point dans les **deux** équations.' }]
            .filter((e) => { const [u, w] = q.answer.replace(/[()]/g, '').split(';'), [i, j] = e.a.replace(/[()]/g, '').split(';'); return i !== u && j !== w && !/impossible/.test(e.a); });
        }
        case 'Position relative de deux droites': {
          const [[a, b, c], [d, e, g]] = [...s.matchAll(/d_\d : ([^$]*= 0)/g)].map((t) => abc(t[1])), par = a * e === b * d, conf = par && a * g === c * d && b * g === c * e;
          return choix((t) => {
            if (/^Séc/.test(t)) return conf ? 'Deux droites sécantes ont un **seul** point commun. Compare les deux équations : ont-elles d\'autres solutions communes ?' : 'Teste ce point dans les **deux** équations : il doit vérifier l\'une et l\'autre. Compare aussi les directions des deux droites.';
            if (/^Conf/.test(t)) return 'Pour être confondues, les droites doivent avoir des équations proportionnelles : les **trois** nombres $a$, $b$ et $c$ sont multipliés par un même nombre.';
            if (/^Str/.test(t)) return par ? 'Deux droites strictement parallèles n\'ont aucun point commun. Cherche un point de $d_1$, puis teste-le dans $d_2$.' : 'Recalcule $ab\' - a\'b$ : pour des droites parallèles, ce nombre est nul.';
            return 'Des droites perpendiculaires se coupent à angle droit. Trace-les à main levée à partir de deux points chacune.';
          });
        }
        case 'Coefficient directeur d\'une droite':
          return choix((t) => (/frac/.test(t) ? ENVERS : t === '-2' ? 'De $A$ à $B$, on avance et on monte. Quel est alors le signe de la pente ?' : 'C\'est l\'écart des abscisses. Il faut aussi l\'écart des ordonnées, puis diviser.'));
        case 'Équation réduite et point donné':
          return parEq(-2, [3, -1], '$A$');
        case 'Droites parallèles et paramètres':
          return choix((t) => (/9$/.test(t) ? 'Tu as gardé la même différence entre les nombres. Des vecteurs colinéaires ont des coordonnées **proportionnelles**.' : /-1$/.test(t) ? 'Avec cette valeur, les nombres placés devant $x$ et $y$ ne sont pas proportionnels. Par quel nombre passe-t-on de $-3$ à $6$ ?' : 'Vérifie le signe : de $-3$ à $6$, on multiplie par un nombre négatif.'));
        default: return [];
      } })();
      // Une seule remarque par réponse
      const vus = new Set();
      return liste.map((e) => { const a = [].concat(e.a).filter((x) => !vus.has(x)); a.forEach((x) => vus.add(x)); return { a, m: e.m }; }).filter((e) => e.a.length);
    },

    familles_2G3() {
      return {
        1: [
          () => { // vecteur directeur sur une figure
            const { U, d, k, i } = cherche(() => ({ U: [rnd(-4, 1), rnd(-4, 4)], d: [rnd(2, 4), nz(4)], k: pick([-3, -2, 2, 3]), i: rnd(0, 1) }), ({ U: a, d: e, k: t, i: z }) => nets(t * e[z], e[z], -t * e[z], e[z] + (t - 1) * e[1 - z]) && a[1] + e[1] <= 4 && a[1] + e[1] >= -4 && a[0] + e[0] <= 4 && abs(e[1]) !== e[0] && pgcd(e[0], abs(e[1])) === 1);
            const W = [U[0] + d[0], U[1] + d[1]], V = [k * d[0], k * d[1]], j = 1 - i, mot = ['l\'abscisse', 'l\'ordonnée'], X = [V[0], V[1]]; X[i] = '?';
            return exo({
              title: 'Compléter un vecteur directeur', skill: 'Lire un vecteur directeur sur un graphique',
              statement: `La droite $d$ passe par les points $A$ et $B$.${repere({ x: [-5, 5], y: [-5, 5], l: 280, norme: true, pasX: 1, pasY: 1, courbes: [{ f: (x) => U[1] + d[1] / d[0] * (x - U[0]), nom: 'd', c: C.bleu }], points: [[...U, 'A'], [...W, 'B']], dit: `Repère orthonormé. La droite d passe par A(${U.join(' ; ')}) et B(${W.join(' ; ')}).`.replace(/-/g, '−') })}Le vecteur $\\vec{u}${col(X)}$ dirige $d$. Quelle est ${mot[i]} de $\\vec{u}$ ?`,
              answer: String(V[i]),
              hint1: 'Lis d\'abord le déplacement de $A$ à $B$ : horizontalement, puis verticalement.', hint2: `$\\overrightarrow{AB}${col(d)}$ dirige $d$. Par quel nombre faut-il multiplier $${d[j]}$ pour obtenir $${V[j]}$ ?`,
              solution: `De $A$ à $B$, on lit $\\overrightarrow{AB}${col(d)}$.\n\n$\\vec{u}$ est colinéaire à $\\overrightarrow{AB}$. On passe de $${d[j]}$ à $${V[j]}$ en multipliant par $${k}$.\n\n${i ? 'L\'ordonnée' : 'L\'abscisse'} de $\\vec{u}$ est donc $${k} \\times ${par(d[i])} = ${V[i]}$.`,
              fautes: [{ a: String(d[i]), m: `C'est ${mot[i]} de $\\overrightarrow{AB}$. Le vecteur $\\vec{u}$ a-t-il la même ${i ? 'abscisse' : 'ordonnée'} que $\\overrightarrow{AB}$ ?` }, { a: String(-V[i]), m: 'Vérifie le sens : compare les signes des deux coordonnées de $\\overrightarrow{AB}$, puis ceux de $\\vec{u}$.' },
                { a: String(d[i] + V[j] - d[j]), m: 'Tu as ajouté le même nombre aux deux coordonnées. Des vecteurs colinéaires ont des coordonnées **proportionnelles** : on multiplie.' }]
            });
          },
          () => { // horizontale, verticale, par l'origine
            const k = rnd(0, 3), n = rnd(2, 5), v = nz(6), a = rnd(2, 7), b = rnd(2, 7, [a]), c = nz(9), g = pick([-1, 1]);
            const E = [[`y = ${v}`, `${somme([[n, 'y'], [-n * v, '']])} = 0`, `${n}y = ${n * v}`], [`x = ${v}`, `${somme([[n, 'x'], [-n * v, '']])} = 0`, `${n}x = ${n * v}`],
              [`${a}x = ${somme([[g * b, 'y']])}`, `${somme([[a, 'x'], [g * b, 'y']])} = 0`, `y = ${somme([[g * a, 'x']])}`], [cart(a, g * b, c), `y = ${somme([[g * a, 'x'], [c, '']])}`, `${a}x = ${somme([[g * b, 'y'], [c, '']])}`]][k], e = pick(E);
            const X = [['Elle est parallèle à l\'axe des abscisses.', 'Une droite parallèle à l\'axe des abscisses a tous ses points à la même hauteur : c\'est $y$ qui est fixé.'], ['Elle est parallèle à l\'axe des ordonnées.', 'Une droite parallèle à l\'axe des ordonnées a tous ses points à la même abscisse : c\'est $x$ qui est fixé.'],
              ['Elle passe par l\'origine du repère.', 'Remplace $x$ et $y$ par $0$ dans l\'équation : l\'égalité est-elle vraie ?'], ['Elle coupe les deux axes, en deux points différents.', 'Cherche ses points communs avec les axes : essaie $x = 0$, puis $y = 0$.']];
            const P = [`Tous les points de la droite ont pour ordonnée $${v}$. Elle est parallèle à l'axe des abscisses.`, `Tous les points de la droite ont pour abscisse $${v}$. Elle est parallèle à l'axe des ordonnées.`, 'Avec $x = 0$ et $y = 0$, l\'équation est vérifiée : la droite passe par l\'origine. C\'est son seul point sur les axes : pour $x = 0$, on trouve $y = 0$, et réciproquement.',
              'Avec $x = 0$, on trouve une valeur de $y$ non nulle. Avec $y = 0$, on trouve une valeur de $x$ non nulle. La droite coupe donc les deux axes, en deux points différents.'];
            return qcm({
              title: 'Reconnaître une droite particulière', skill: 'Reconnaître une droite parallèle à un axe ou passant par l\'origine',
              statement: `La droite $d$ a pour équation $${e}$. Que peut-on dire de $d$ ?`, bon: X[k][0], faux: melange(X.filter((_, i) => i !== k)),
              hint1: 'Quelles lettres figurent dans l\'équation ? Cherche deux ou trois points qui la vérifient.', hint2: 'Essaie $x = 0$, puis $y = 0$ : que trouves-tu à chaque fois ?', solution: P[k]
            });
          },
          () => { // la pente en action
            const { A, m, h } = cherche(() => { const q = pick([1, 1, 2, 3, 4]); return { A: [nz(5), nz(8)], m: [nz(5), q], h: q * nz(4) }; }, ({ A: a, m: [n, q], h: t }) => pgcd(abs(n), q) === 1 && abs(t) > 1 && abs(t) < 9 && !(q === 1 && abs(n) === 1) && a[1] + n * t / q !== 0 && nets(a[1] + n * t / q, n * t / q, a[1] - n * t / q, a[1] + t, a[0] + n * t / q)), v = m[0] * h / m[1], y = A[1] + v;
            return exo({
              title: 'Se déplacer le long d\'une droite', skill: 'Interpréter la pente comme une variation',
              statement: `Une droite $d$ de pente $${fr(...m)}$ passe par ${pt('A', A)}. $M$ est un autre point de $d$ : son abscisse est celle de $A$ ${h > 0 ? 'augmentée' : 'diminuée'} de $${abs(h)}$. Quelle est l'ordonnée de $M$ ?`, answer: String(y),
              hint1: 'La pente est la variation de $y$ quand $x$ augmente de $1$.', hint2: `Quand $x$ varie de $${h}$, $y$ varie de $${fr(...m)} \\times ${par(h)}$.`,
              solution: `De $A$ à $M$, l'abscisse varie de $${h}$. L'ordonnée varie donc de $${fr(...m)} \\times ${par(h)} = ${v}$.\n\nL'ordonnée de $M$ est $${A[1]} ${plus(v)} = ${y}$.`,
              fautes: [{ a: String(v), m: 'C\'est la variation de l\'ordonnée entre $A$ et $M$. De quelle ordonnée part-on ?' }, { a: String(A[1] - v), m: 'Vérifie le sens de la variation : regarde le signe de la pente, puis si l\'on avance ou si l\'on recule.' },
                { a: String(A[1] + h), m: 'Tu as ajouté la variation de l\'abscisse. Pour l\'ordonnée, il faut utiliser la pente.' }, { a: String(A[0] + v), m: 'Tu es parti de l\'abscisse de $A$. On cherche une ordonnée : pars de celle de $A$.' }]
            });
          }
        ],
        2: [
          () => { // équations proportionnelles
            const [a, b, c] = cherche(() => [rnd(1, 5), nz(5), nz(7)], ([x, y, z]) => pgcd(x, abs(y)) === 1 && abs(y) > 1 && x !== abs(y) && abs(z) !== abs(y) && abs(z) !== x), k = pick([2, 3]), j = pick([-1, -2, -3]);
            const memes = melange([[cart(k * a, k * b, k * c), `On a multiplié les trois nombres par $${k}$.`], [cart(j * a, j * b, j * c), `On a multiplié les trois nombres par $${j}$.`], [red([-a, b], [-c, b]), 'On a isolé $y$.'], [`${somme([[a, 'x'], [b, 'y']])} = ${-c}`, 'Le nombre seul a changé de membre, avec son signe.']]).slice(0, rnd(1, 3));
            const double = pick([1, 3]); // -ax - by + c = 0 et ax + by = c sont la même droite : jamais ensemble
            const autres = melange([[cart(k * a, k * b, c), `$${a}$ et $${b}$ sont multipliés par $${k}$, mais pas $${c}$.`], [cart(-a, -b, c), `$${a}$ et $${b}$ ont changé de signe, mais pas $${c}$.`], [red([a, b], [-c, b]), 'Le terme en $x$ a changé de membre sans changer de signe.'], [`${somme([[a, 'x'], [b, 'y']])} = ${c}`, 'Le nombre seul a changé de membre sans changer de signe.'], [cart(b, a, c), 'Les nombres placés devant $x$ et $y$ sont échangés.']].filter((_, i) => i !== double)).slice(0, 5 - memes.length);
            return multi({
              titre: 'Plusieurs équations pour une même droite', competence: 'Reconnaître les équations d\'une même droite', sujet: `La droite $d$ a pour équation $${cart(a, b, c)}$.`, question: 'Quelles équations décrivent aussi la droite $d$ ?',
              propositions: [...memes.map(([t, p]) => ({ t: `$${t}$`, v: true, p })), ...autres.map(([t, p]) => ({ t: `$${t}$`, v: false, p }))],
              indice: 'Multiplier **tous** les termes par un même nombre non nul, ou changer un terme de membre avec son signe, donne la même droite.', indice2: 'Pour départager, cherche deux points de $d$ et teste-les dans chaque équation.'
            });
          },
          () => { // pente en pourcentage
            const k = rnd(0, 3); let S, R, U, H, F, V;
            if (k < 3) {
              const { p, L } = cherche(() => ({ p: rnd(4, 12, [10]), L: 50 * rnd(4, 30) }), ({ p: x, L: l }) => Number.isInteger(x * l / 100)), h = p * L / 100, route = pick(['Une route de montagne', 'Une piste forestière', 'La route d\'un col']);
              if (k === 0) { S = `${route} a une pente de $${p}\\,\\%$ sur une portion rectiligne. Mesurée à l'horizontale, cette portion est longue de $${nb(L)}$ m. De combien de mètres s'élève-t-on ?`; R = h; V = `La hauteur est égale à $${nb(p / 100)}$ fois la distance horizontale : $${nb(p / 100)} \\times ${nb(L)} = ${nb(h)}$. On s'élève de $${nb(h)}$ m.`; F = [{ a: rep(L / p), m: 'Tu as divisé par le pourcentage. La pente est un quotient : hauteur divisée par distance horizontale. Comment retrouver la hauteur ?' }, { a: rep(p * L), m: 'Vérifie l\'ordre de grandeur : une pente en pourcentage est une hauteur pour $100$ m, pas pour $1$ m.' }]; }
              else if (k === 1) { S = `${route} s'élève de $${nb(h)}$ m sur une portion rectiligne, longue de $${nb(L)}$ m à l'horizontale. Quelle est sa pente, en % ?`; R = p; V = `On divise la hauteur par la distance horizontale : $\\dfrac{${h}}{${L}} = ${nb(p / 100)}$. La pente est de $${p}\\,\\%$.`; F = [{ a: rep(p / 100), m: 'C\'est la pente écrite en nombre décimal. On la demande en pourcentage.' }, { a: rep(Math.round(100 * L / h) / 100), m: 'La pente est à l\'envers : on divise la hauteur par la distance horizontale.' }]; }
              else { S = `${route} a une pente de $${p}\\,\\%$ sur une portion rectiligne, où l'on s'élève de $${nb(h)}$ m. Quelle est la longueur de cette portion, mesurée à l'horizontale, en mètres ?`; R = L; V = `La hauteur est le produit de $${nb(p / 100)}$ par la longueur $L$ : $${nb(p / 100)}L = ${nb(h)}$, donc $L = ${nb(L)}$ m.`; F = [{ a: rep(h * p / 100), m: 'Tu as pris le pourcentage de la hauteur. C\'est la hauteur qui est un pourcentage de la distance horizontale.' }, { a: rep(L / 100), m: `Tu as divisé par $${p}$, et non par $${p}\\,\\%$. Écris d'abord ce pourcentage en nombre décimal.` }]; }
              U = `une pente de $${p}\\,\\%$`; H = k === 1 ? 'Divise la hauteur par la distance horizontale, puis écris le résultat en pourcentage.' : `La pente est $m = ${nb(p / 100)}$ : la hauteur est égale à $${nb(p / 100)}$ fois la distance horizontale.`;
            } else {
              const { p, h } = cherche(() => ({ p: rnd(4, 6), h: rnd(10, 45) }), ({ p: x, h: y }) => (y % x === 0 || 2 * y % x === 0) && y / x !== x);
              S = `L'entrée d'une bibliothèque est surélevée de $${h}$ cm. Pour les fauteuils roulants, on veut installer une rampe de pente $${p}\\,\\%$. Quelle longueur horizontale faut-il prévoir, en **mètres** ?`; R = h / p; V = `En mètres, la hauteur est $${nb(h / 100)}$. On cherche $L$ tel que $${nb(p / 100)}L = ${nb(h / 100)}$ : $L = ${nb(h / p)}$ m.`;
              F = [{ a: rep(100 * h / p), m: 'C\'est la longueur en centimètres : la rampe serait immense en mètres. Convertis.' }, { a: rep(h * p / 100), m: 'Tu as pris le pourcentage de la hauteur. C\'est la hauteur qui est un pourcentage de la longueur horizontale.' }]; H = `La hauteur, $${nb(h / 100)}$ m, est égale à $${nb(p / 100)}$ fois la longueur horizontale.`;
            }
            return exo({ title: 'Une pente en pourcentage', skill: 'Interpréter une pente dans une situation concrète', statement: S, answer: rep(R), hint1: 'Une pente de $1\\,\\%$, c\'est $1$ m de hauteur pour $100$ m à l\'horizontale. La pente est le quotient de la hauteur par la distance horizontale.', hint2: H, solution: V, fautes: F });
          },
          () => { // un point donne le coefficient manquant
            const k = rnd(0, 2), { a, b, A } = cherche(() => ({ a: nz(6), b: nz(6), A: [nz(5), nz(5)] }), ({ a: x, b: y, A: P }) => { const c = -(x * P[0] + y * P[1]); return c !== 0 && abs(c) < 30 && P[0] !== P[1] && abs(x) !== 1 && abs(y) !== 1 && x !== y && (k ? abs(P[k - 1]) > 1 : nets(c, -c, -(x * P[1] + y * P[0]))); }), c = -(a * A[0] + b * A[1]);
            const T = [cart(a, b, 1).replace(/1 = 0$/, 'c = 0'), `ax ${plus(b).replace(/$/, 'y')} ${plus(c)} = 0`, `${somme([[a, 'x']])} + by ${plus(c)} = 0`][k], l = ['c', 'a', 'b'][k], r = [c, a, b][k];
            const E = [`${a} \\times ${par(A[0])} ${b < 0 ? '-' : '+'} ${abs(b)} \\times ${par(A[1])} + c = 0`, `a \\times ${par(A[0])} ${b < 0 ? '-' : '+'} ${abs(b)} \\times ${par(A[1])} ${plus(c)} = 0`, `${a} \\times ${par(A[0])} + b \\times ${par(A[1])} ${plus(c)} = 0`][k];
            const F = k === 0 ? [{ a: String(-c), m: 'Tu as calculé la somme des deux premiers termes. Que faut-il lui ajouter pour obtenir $0$ ?' }, { a: String(-(a * A[1] + b * A[0])), m: 'Tu as échangé les coordonnées de $A$ : l\'abscisse remplace $x$, l\'ordonnée remplace $y$.' }]
              : [{ a: String(-r), m: 'Vérifie les signes : quand un nombre change de membre, on lui ajoute son opposé des deux côtés.' }, { a: String(r * A[k - 1]), m: `Il reste une étape : $${l}$ est encore multiplié par une coordonnée de $A$. Divise.` }];
            return exo({
              title: 'Le nombre manquant d\'une équation cartésienne', skill: 'Utiliser l\'appartenance d\'un point à une droite',
              statement: `La droite $d$ d'équation $${T}$ passe par ${pt('A', A)}. Combien vaut $${l}$ ?`, answer: String(r),
              hint1: 'Les coordonnées de $A$ vérifient l\'équation de $d$.', hint2: `Remplace $x$ par $${A[0]}$ et $y$ par $${A[1]}$, puis résous l'équation d'inconnue $${l}$.`,
              solution: `$A$ est sur $d$, donc ses coordonnées vérifient l'équation :\n\n$$${E}$$\n\nOn calcule les produits : $${[`${somme([[-c, '']])} + c = 0`, `${somme([[A[0], 'a'], [b * A[1] + c, '']])} = 0`, `${somme([[A[1], 'b'], [a * A[0] + c, '']])} = 0`][k]}$. Donc $${l} = ${r}$.`, fautes: F
            });
          }
        ],
        3: [
          () => { // équation réduite et équation cartésienne
            const { m, a, b, X, Y } = cherche(() => ({ m: nz(4), a: nz(5), b: rnd(-4, 4, [-1, 0, 1]), X: nz(5), Y: nz(8) }), ({ m: k, a: u, b: v, X: x, Y: y }) => { const p = y - k * x; return x !== y && p !== 0 && abs(p) < 13 && u + v * k !== 0 && pgcd(abs(u), abs(v)) === 1 && u * x + v * y !== 0 && u * x + v * y - p !== -x * (u + v * k); }), p = Y - m * X, c = -(a * X + b * Y), s = a + b * m;
            const x1 = [-c - p, s], y1 = [m * x1[0] + p * s, s], F = [{ a: `(${rep(...x1)};${rep(...y1)})`, m: `Tu as oublié de multiplier $${p}$ par $${b}$. En remplaçant $y$, mets des parenthèses, puis développe.` }, { a: `(${-X};${-m * X + p})`, m: 'Vérifie les signes en résolvant l\'équation, puis contrôle ton point dans les **deux** équations.' }].filter((e) => { const [i, j] = e.a.slice(1, -1).split(';'); return i !== String(X) && j !== String(Y); });
            const droites = [`$${red([m, 1], [p, 1])}$`, `$${cart(a, b, c)}$`], t = rnd(0, 1);
            return exo({
              title: 'Intersection de deux droites, deux écritures', skill: 'Calculer un point d\'intersection par substitution',
              statement: `Les droites $d_1$ : ${droites[t]} et $d_2$ : ${droites[1 - t]} sont sécantes. Calculer les coordonnées de leur point d'intersection.${COUPLE}`, answer: `(${X};${Y})`,
              hint1: 'Le point cherché vérifie les deux équations. Dans l\'une d\'elles, $y$ est déjà isolé : utilise-la.', hint2: `Remplace $y$ par $${poly([m, p])}$ dans l'autre équation, avec des parenthèses.`,
              solution: `On remplace $y$ par $${poly([m, p])}$ dans l'équation cartésienne :\n\n$$${somme([[a, 'x']])} ${plus(b)}(${poly([m, p])}) ${c ? plus(c) : ''} = 0$$\n\nOn développe et on réduit : $${somme([[s, 'x'], [b * p + c, '']])} = 0$, donc $x = ${X}$.\n\nL'ordonnée du point est $${m} \\times ${par(X)} ${plus(p)} = ${Y}$.\n\nContrôle : $${a} \\times ${par(X)} ${b < 0 ? '-' : '+'} ${abs(b)} \\times ${par(Y)} ${c ? plus(c) : ''} = 0$. Le point d'intersection est $(${X} ; ${Y})$.`, fautes: F
            });
          },
          () => { // trois alignés, un intrus
            const { n, P } = cherche(() => {
              const g = [nz(4), rnd(1, 3)], x = melange([-4, -3, -2, -1, 1, 2, 3, 4]).slice(0, 4).map((e) => e * g[1]), y0 = rnd(-5, 5), e = pick([-2, -1, 1, 2]), i = rnd(0, 3);
              return { n: i, m: g, P: x.map((t, j) => [t, y0 + g[0] * t / g[1] + (j === i ? e : 0)]), g };
            }, ({ P: l, g }) => pgcd(abs(g[0]), g[1]) === 1 && !(g[1] === 1 && abs(g[0]) === 1) && l.every((p) => abs(p[1]) < 16)), N = ['E', 'F', 'G', 'H'], J = [0, 1, 2, 3].filter((i) => i !== n), pente = (i, j) => fr(P[j][1] - P[i][1], P[j][0] - P[i][0]);
            return exo({
              title: 'L\'intrus parmi quatre points', skill: 'Établir que trois points sont alignés ou non',
              statement: `Dans un repère, on place ${pt('E', P[0])}, ${pt('F', P[1])}, ${pt('G', P[2])} et ${pt('H', P[3])}. Trois de ces points sont alignés. Lequel n'est pas sur la même droite que les autres ?\n\n*Écrire seulement la lettre.*`, answer: N[n],
              hint1: 'Trois points sont alignés quand les pentes calculées à partir de l\'un d\'eux sont égales.', hint2: 'Calcule les pentes de $(EF)$, $(EG)$ et $(EH)$. Deux d\'entre elles sont-elles égales ?',
              solution: `On compare des pentes. Celle de $(${N[J[0]]}${N[J[1]]})$ est $${pente(J[0], J[1])}$, et celle de $(${N[J[0]]}${N[J[2]]})$ est aussi $${pente(J[0], J[2])}$ : $${N[J[0]]}$, $${N[J[1]]}$ et $${N[J[2]]}$ sont alignés.\n\nLa pente de $(${N[J[0]]}${N[n]})$ est $${pente(J[0], n)}$ : $${N[n]}$ n'est pas sur cette droite.`,
              fautes: J.map((i) => ({ a: N[i], m: `Enlève $${N[i]}$ : les trois points qui restent sont-ils alignés ? Compare deux pentes calculées à partir d'un même point.` }))
            });
          },
          () => { // parallèle par un point
            const { a, b, c, A } = cherche(() => { const v = rnd(-5, 5, [-1, 0, 1]); return { a: nz(6), b: v, c: nz(9), A: [v * nz(2), nz(7)] }; }, ({ a: u, b: v, c: w, A: P }) => { const p = P[1] + u * P[0] / v; return pgcd(abs(u), abs(v)) === 1 && u * P[0] + v * P[1] + w !== 0 && p !== 0 && abs(p) < 15 && nets(p, -w / v, P[1] - u * P[0] / v, P[1]); }), p = A[1] + a * A[0] / b;
            return exo({
              title: 'Parallèle à une droite passant par un point', skill: 'Utiliser l\'égalité des pentes de deux droites parallèles',
              statement: `Soit $d$ la droite d'équation $${cart(a, b, c)}$. Déterminer l'équation réduite de la droite $d'$ parallèle à $d$ et passant par ${pt('A', A)}.${REDUITE}`, answer: drN([-a, b], [p, 1]), answerType: 'equationDroite',
              hint1: 'Deux droites parallèles ont la même pente. Isole $y$ pour lire celle de $d$.', hint2: `La pente est $${fr(-a, b)}$. Écris ensuite que les coordonnées de $A$ vérifient $y = ${fr(-a, b)}x + p$.`,
              solution: `On isole $y$ dans l'équation de $d$ : $${red([-a, b], [-c, b])}$. La pente de $d$ est $${fr(-a, b)}$, et celle de $d'$ aussi.\n\n$A$ est sur $d'$ : $${A[1]} = ${fr(-a, b)} \\times ${par(A[0])} + p$, soit $${A[1]} = ${-a * A[0] / b} + p$. Donc $p = ${p}$.\n\nL'équation réduite de $d'$ est $${red([-a, b], [p, 1])}$.`,
              fautes: [{ a: drN([a, b], [A[1] - a * A[0] / b, 1]), m: 'Vérifie le signe de la pente : quand on isole $y$ dans l\'équation de $d$, le terme en $x$ change de membre.' }, { a: drN([-a, b], [-c, b]), m: 'C\'est l\'équation de $d$ elle-même. La droite cherchée a la même pente, mais elle passe par $A$.' },
                { a: drN([-a, b], [A[1] - a * A[0] / b, 1]), m: 'Vérifie le calcul de $p$ : $y_A = m x_A + p$, donc on **soustrait** $m x_A$ à $y_A$.' }, { a: drN([-a, b], [A[1], 1]), m: 'Tu as pris l\'ordonnée de $A$ pour $p$. Ce serait juste si $A$ était sur l\'axe des ordonnées.' },
                { a: drN([-b, a], [A[1] * a + b * A[0], a]), m: 'La pente est à l\'envers : pour isoler $y$, on divise par le nombre placé devant $y$.' }]
            });
          },
          () => { // démonstration avec le déterminant
            const deux = rnd(0, 1), { A, u } = cherche(() => ({ A: [nz(5), nz(5)], u: [nz(5), nz(5)] }), ({ A: P, u: [x, y] }) => pgcd(abs(x), abs(y)) === 1 && abs(x) > 1 && abs(y) > 1 && y * P[0] !== x * P[1]), B = [A[0] + u[0], A[1] + u[1]], w = deux ? '\\overrightarrow{AB}' : '\\vec{u}';
            const [al, be] = u, c = al * A[1] - be * A[0], dx = `(x ${plus(-A[0])})`, dy = `(y ${plus(-A[1])})`;
            return ordre({
              titre: 'Rédiger la recherche d\'une équation cartésienne', competence: 'Établir une équation de droite avec le déterminant', redaction: true,
              sujet: deux ? `On cherche une équation cartésienne de la droite $d$ passant par ${pt('A', A)} et ${pt('B', B)}.` : `On cherche une équation cartésienne de la droite $d$ passant par ${pt('A', A)} et de vecteur directeur $\\vec{u}${col(u)}$.`,
              etapes: [...(deux ? [`Le vecteur $\\overrightarrow{AB}${col(u)}$ dirige la droite $d$.`] : []), `Un point $M(x ; y)$ est${deux ? ' donc' : ''} sur $d$ si, et seulement si, $\\overrightarrow{AM}$ et $${w}$ sont colinéaires.`,
                'Cette condition de colinéarité s\'écrit : leur déterminant est nul.', `Avec les coordonnées des deux vecteurs, ce déterminant nul donne $${be}${dx} ${plus(-al)}${dy} = 0$.`, `On développe cette égalité : $${somme([[be, 'x'], [-be * A[0], '']])} ${somme([[-al, 'y'], [al * A[1], '']]).replace(/^(-?)\s*/, (_, g) => (g ? '- ' : '+ '))} = 0$.`, `On réduit : $${cart(be, -al, c)}$. C'est une équation cartésienne de $d$.`],
              retenir: `On peut contrôler avec $A$ : ses coordonnées vérifient l'équation $${cart(be, -al, c)}$.`, indice: 'On part de la condition géométrique, on la traduit en calcul, puis on calcule.'
            });
          }
        ],
        4: [
          () => { // deux tarifs
            const K = pick([
              { un: 'km', q: 'Pour quelle distance, en km, les deux courses coûtent-elles le même prix ?', a: (n) => `une course de $${n}$ km`, S: 'Deux compagnies de taxis', f: [2, 8], r: [30, 56], D: [6, 25], fixe: 'une prise en charge', par: 'par km', le: 'la première compagnie', l2: 'La seconde', nom: 'compagnie' },
              { un: 't-shirts', q: 'Pour combien de t-shirts les deux ateliers demandent-ils le même prix ?', a: (n) => `une commande de $${n}$ t-shirts`, S: 'Deux ateliers d\'impression', f: [20, 80], r: [100, 240], D: [8, 40], fixe: 'des frais fixes', par: 'par t-shirt', le: 'le premier atelier', l2: 'Le second', nom: 'atelier' },
              { un: 'h', q: 'Pour quelle durée, en heures, les deux loueurs demandent-ils le même prix ?', a: (n) => `une location de $${n}$ heures`, S: 'Deux loueurs de vélos électriques', f: [3, 12], r: [60, 120], D: [3, 9], fixe: 'un forfait', par: 'par heure', le: 'le premier loueur', l2: 'Le second', nom: 'loueur' }
            ]);
            const { f1, f2, r1, r2, D, n1, n2 } = cherche(() => { const e = { f1: rnd(...K.f), f2: rnd(...K.f), r1: rnd(...K.r), D: rnd(...K.D), n1: rnd(2, K.D[1] - 2), n2: rnd(3, K.D[1]) }; e.r2 = e.r1 + 20 * (e.f1 - e.f2) / e.D; return e; }, (e) => Number.isInteger(e.r2) && e.r2 !== e.r1 && e.r2 >= K.r[0] && e.r2 <= K.r[1] && e.n2 > e.n1 + 1 && e.n1 !== e.D && e.n2 !== e.D && abs(e.r1 - e.r2) >= 2);
            const c = (n) => f1 + r1 * n / 20, prix = (x) => (Number.isInteger(x) ? nb(x) : nb(x).replace(/\{,\}(\d)$/, '{,}$10')), x0 = c(n1) !== f2 && (c(n1) - f2) * 20 / (r2 - r1);
            const F = [{ a: rep(f1 + r1 * D / 20), m: 'C\'est le prix, quand il est le même des deux côtés. On demande l\'autre coordonnée du point d\'intersection.' }, ...(x0 > 0 && Number.isInteger(x0) ? [{ a: rep(x0), m: `Tu as pris $${prix(c(n1))}$ € comme part fixe du premier tarif. C'est l'ordonnée du point d'abscisse $${n1}$, pas l'ordonnée à l'origine.` }] : [])];
            return exo({
              title: 'Deux tarifs, un même prix', skill: 'Modéliser par des droites et calculer leur intersection',
              statement: `${K.S} appliquent chacune un tarif formé d'une part fixe et d'un prix ${K.par}.`.replace('chacune', K.un === 'km' ? 'chacune' : 'chacun') + ` Avec ${K.le}, ${K.a(n1)} coûte $${prix(c(n1))}$ € et ${K.a(n2)} coûte $${prix(c(n2))}$ €. ${K.l2} demande ${K.fixe} de $${f2}$ €, puis $${prix(r2 / 20)}$ € ${K.par}.\n\n${K.q}`, answer: rep(D),
              hint1: 'Chaque prix est une fonction affine : sa courbe est une droite. Cherche l\'équation de chaque droite.', hint2: `Pour ${K.le}, la droite passe par $(${n1} ; ${prix(c(n1))})$ et $(${n2} ; ${prix(c(n2))})$ : calcule sa pente, puis son ordonnée à l'origine.`,
              solution: `**${K.un === 'km' ? 'Première' : 'Premier'} ${K.nom}.** La pente est $\\dfrac{${prix(c(n2))} - ${prix(c(n1))}}{${n2} - ${n1}} = ${nb(r1 / 20)}$. L'ordonnée à l'origine est $${prix(c(n1))} - ${nb(r1 / 20)} \\times ${n1} = ${f1}$. L'équation est $y = ${nb(r1 / 20)}x + ${f1}$.\n\n**${K.l2.slice(3).replace('s', 'S')} ${K.nom}.** $y = ${nb(r2 / 20)}x + ${f2}$.\n\n**Intersection.** $${nb(r1 / 20)}x + ${f1} = ${nb(r2 / 20)}x + ${f2}$ donne $${nb(abs(r1 - r2) / 20)}x = ${abs(f1 - f2)}$, donc $x = ${D}$.\n\nPour $${D}$ ${K.un}, les deux prix sont de $${prix(f1 + r1 * D / 20)}$ €.`, fautes: F
            });
          },
          () => { // point fixe d'une famille
            const { X, Y, s } = cherche(() => ({ X: nz(6), Y: nz(9), s: pick([0, 0, 0, 1, 2, 3, -1, -2, -3]) }), ({ X: x, Y: y, s: k }) => x !== y && x !== -y && abs(x) > 1 && y - k * x !== 0 && y - k * x !== x), q = Y - s * X, e = `y = ${s ? `(m ${plus(s)})` : 'm'}x ${plus(-X)}m ${plus(q)}`;
            return exo({
              title: 'Un point commun à une famille de droites', skill: 'Trouver un point commun à une infinité de droites',
              statement: `Pour chaque nombre réel $m$, on note $d_m$ la droite d'équation $${e}$. Toutes ces droites passent par un même point. Quelles sont ses coordonnées ?${COUPLE}`, answer: `(${X};${Y})`,
              hint1: 'Deux droites suffisent pour trouver ce point : choisis deux valeurs simples de $m$.', hint2: `Pour $m = 0$, la droite est $${red([s, 1], [q, 1])}$. Pour $m = 1$, c'est $${red([s + 1, 1], [q - X, 1])}$. Où se coupent-elles ?`,
              solution: `**On trouve le point avec deux droites.** Pour $m = 0$ : $${red([s, 1], [q, 1])}$. Pour $m = 1$ : $${red([s + 1, 1], [q - X, 1])}$. On égale les ordonnées : $${poly([s, q])} = ${poly([s + 1, q - X])}$, donc $x = ${X}$, puis $y = ${Y}$.\n\n**On vérifie pour tout $m$.** Avec $x = ${X}$, l'ordonnée est $${s ? `(m ${plus(s)})` : 'm'} \\times ${par(X)} ${plus(-X)}m ${plus(q)}$. Les termes en $m$ s'annulent : il reste $${Y}$, quel que soit $m$.\n\nLe point commun est $(${X} ; ${Y})$.`,
              fautes: [...(s ? [{ a: `(${-X};${-s * X + q})`, m: 'Vérifie les signes : avec cette abscisse, les termes en $m$ s\'ajoutent au lieu de s\'annuler.' }] : []), { a: `(0;${q})`, m: 'Ce point est sur la droite obtenue avec $m = 0$. Est-il aussi sur celle obtenue avec $m = 1$ ?' }].filter((x) => x.a !== `(0;${Y})`)
            });
          },
          () => { // deux directions, une position
            const K = pick([['Deux tours de guet', 'aperçoivent la même fumée. Depuis', 'la fumée est', 'elle est', 'Où est le départ du feu ?'], ['Deux postes de surveillance', 'repèrent le même voilier en détresse. Depuis', 'le voilier est', 'il est', 'Où est le voilier ?'], ['Deux antennes', 'captent le signal d\'une balise de randonneur. Depuis', 'la balise est', 'elle est', 'Où est la balise ?']]);
            const { A, B, u, v, M } = cherche(() => { const e = { M: [rnd(4, 18), rnd(4, 18)], u: [nz(4), nz(4)], v: [nz(4), nz(4)] }, a = rnd(2, 5), b = rnd(2, 5); e.A = [e.M[0] - a * e.u[0], e.M[1] - a * e.u[1]]; e.B = [e.M[0] - b * e.v[0], e.M[1] - b * e.v[1]]; return e; },
              ({ A: P, B: Q, u: x, v: y, M: Z }) => [...P, ...Q].every((t) => t >= 0 && t <= 20) && pgcd(abs(x[0]), abs(x[1])) === 1 && pgcd(abs(y[0]), abs(y[1])) === 1 && abs(x[0] * y[1] - x[1] * y[0]) > 2 && Z[0] !== Z[1] && Math.hypot(P[0] - Q[0], P[1] - Q[1]) > 4 && P[0] !== Z[0]);
            const E = (P, w) => [w[1], -w[0], w[0] * P[1] - w[1] * P[0]].map((t) => t * Math.sign(w[1]) || 0), [e1, e2] = [E(A, u), E(B, v)], ed = (P, w) => red([w[1], w[0]], [P[1] * w[0] - w[1] * P[0], w[0]]), bout = [A[0] + u[0], A[1] + u[1]], lim = (i) => Math.max(A[i], B[i], M[i]) + 1;
            return exo({
              title: 'Localiser avec deux directions', skill: 'Traduire une situation par l\'intersection de deux droites',
              statement: `${K[0]} $A$ et $B$ ${K[1]} ${pt('A', A)}, ${K[2]} dans la direction du vecteur $\\vec{u}${col(u)}$. Depuis ${pt('B', B)}, ${K[3]} dans la direction du vecteur $\\vec{v}${col(v)}$. Les coordonnées sont en kilomètres.\n\n${K[4]}${COUPLE}`, answer: `(${M.join(';')})`,
              hint1: 'Chaque direction donne une droite : tu connais un point et un vecteur directeur.', hint2: `La première droite a pour équation $${cart(...e1)}$. Écris celle de la seconde, puis cherche le point commun.`,
              solution: `La droite passant par $A$ et dirigée par $\\vec{u}$ a pour équation $${cart(...e1)}$, soit $${ed(A, u)}$.\n\nLa droite passant par $B$ et dirigée par $\\vec{v}$ a pour équation $${cart(...e2)}$, soit $${ed(B, v)}$.\n\nOn égale les ordonnées : $${ed(A, u).replace('y = ', '')} = ${ed(B, v).replace('y = ', '')}$. On trouve $x = ${M[0]}$, puis $y = ${M[1]}$. Le point cherché est $(${M.join(' ; ')})$ : ses coordonnées vérifient les deux équations.${repere({ x: [0, lim(0)], y: [0, lim(1)], l: 240, norme: true, pasX: 5, pasY: 5, courbes: [[A, u, C.bleu], [B, v, C.vert]].map(([P, w, c]) => ({ f: (x) => P[1] + w[1] / w[0] * (x - P[0]), c, de: Math.min(P[0], M[0]), a: Math.max(P[0], M[0]) })), points: [[...A, 'A', C.bleu], [...B, 'B', C.vert], [...M, '', C.rouge]], dit: `Repère. Un segment va de A(${A.join(' ; ')}) au point (${M.join(' ; ')}), un autre va de B(${B.join(' ; ')}) au même point.` })}`,
              fautes: [{ a: `(${bout.join(';')})`, m: 'C\'est le point obtenu en ajoutant une fois $\\vec{u}$ aux coordonnées de $A$. Le vecteur donne une **direction**, pas la distance à parcourir.' }, { a: `(${B[0] + v[0]};${B[1] + v[1]})`, m: 'C\'est le point obtenu en ajoutant une fois $\\vec{v}$ aux coordonnées de $B$. Le vecteur donne une **direction**, pas la distance à parcourir.' }]
            });
          },
          () => { // triangle limité par l'axe des ordonnées
            const { X, Y, m, n } = cherche(() => ({ X: rnd(-6, 6, [-1, 0, 1]), Y: nz(6), m: pick([-3, -2, -1, 1, 2, 3, 0.5, -0.5]), n: pick([-3, -2, -1, 0, 1, 2, 3, 0.5, -0.5, 1.5, -1.5]) }), ({ X: x, Y: y, m: a, n: b }) => { const p = y - a * x, q = y - b * x; return a !== b && Number.isInteger(p) && Number.isInteger(q) && abs(p) < 8 && abs(q) < 8 && abs(p - q) > 2 && nets(abs((p - q) * x) / 2, abs((p - q) * x), abs((p - q) * y) / 2, ...(p * q < 0 ? [abs((abs(p) - abs(q)) * x) / 2] : [])) && p !== 0 && q !== 0; }), p = Y - m * X, q = Y - n * X, S = abs((p - q) * X) / 2, F2 = (k) => (Number.isInteger(k) ? [k, 1] : [2 * k, 2]), I = [Math.min(X, 0) - 1, Math.max(X, 0) + 1];
            const bas = Math.min(p, q, Y, 0) - 1, haut = Math.max(p, q, Y, 0) + 1;
            return exo({
              title: 'Aire d\'un triangle entre deux droites', skill: 'Calculer une aire à partir d\'équations de droites',
              statement: `Dans un repère orthonormé, on donne les droites $d_1 : ${red(F2(m), [p, 1])}$ et $d_2 : ${red(F2(n), [q, 1])}$. Avec l'axe des ordonnées, elles délimitent un triangle.\n\nCalculer l'aire de ce triangle, en unités d'aire.`, answer: rep(S),
              hint1: 'Fais un dessin à main levée. Prends pour base le côté situé sur l\'axe des ordonnées. Où se lisent ses extrémités dans les équations ?', hint2: `La base mesure $${abs(p - q)}$. La hauteur est la distance du point d'intersection des droites à l'axe des ordonnées.`,
              solution: `**Base.** Les droites coupent l'axe des ordonnées en $(0 ; ${p})$ et $(0 ; ${q})$ : la base mesure $${abs(p - q)}$.\n\n**Hauteur.** $${poly([fr(...F2(m)), p])} = ${n ? poly([fr(...F2(n)), q]) : q}$ donne $x = ${X}$. Le sommet opposé est donc à la distance $${abs(X)}$ de l'axe des ordonnées.\n\n**Aire.** $\\dfrac{${abs(p - q)} \\times ${abs(X)}}{2} = ${nb(S)}$ unités d'aire.${repere({ x: I, y: [bas, haut], l: 240, norme: true, pasX: 1, pasY: 1, courbes: [{ f: (x) => m * x + p, nom: 'd1', c: C.bleu }, { f: (x) => n * x + q, nom: 'd2', c: C.vert }], dit: `Repère orthonormé. La droite d1 coupe l'axe des ordonnées en (0 ; ${p}), la droite d2 en (0 ; ${q}). Les deux droites se coupent ${X > 0 ? 'à droite' : 'à gauche'} de cet axe, au point (${X} ; ${Y}).`.replace(/-/g, '−') })}`,
              fautes: [{ a: rep(2 * S), m: 'C\'est l\'aire d\'un rectangle de mêmes dimensions. Pour un triangle, que faut-il faire du produit base × hauteur ?' }, { a: rep(abs((p - q) * Y) / 2), m: 'Tu as pris l\'ordonnée du point d\'intersection. La hauteur est sa distance à l\'axe des **ordonnées** : elle se lit sur l\'autre coordonnée.' }, ...(p * q < 0 ? [{ a: rep(abs((abs(p) - abs(q)) * X) / 2), m: 'Vérifie la base : les deux droites coupent l\'axe des ordonnées de part et d\'autre de l\'origine. Quelle distance sépare ces deux points ?' }] : [])]
            });
          },
          () => { // points à coordonnées entières d'une droite
            const { a, b, c, n } = cherche(() => { const e = { a: rnd(2, 6), b: rnd(2, 6), c: rnd(12, 48), g: rnd(1, 10) }; e.n = 0; for (let x = 0; x * e.a <= e.c; x++) if ((e.c - e.a * x) % e.b === 0) e.n++; return e; }, (e) => pgcd(e.a, e.b) === 1 && e.n > (e.g < 4 ? 1 : 2) && e.n < 7 && e.c / Math.min(e.a, e.b) <= 20 && Math.floor(e.c / e.a) + 1 !== e.n && ![e.a, e.b].includes(e.n)), L = []; for (let x = 0; x * a <= c; x++) if ((c - a * x) % b === 0) L.push(`(${x} ; ${(c - a * x) / b})`);
            const { nom, il } = prenom();
            return exo({
              title: 'Un programme qui compte des points', skill: 'Lire un programme et raisonner sur les points d\'une droite',
              statement: `${nom} exécute ce programme.\n\n${programme(['n = 0', 'for x in range(21):', '    for y in range(21):', `        if ${a}*x + ${b}*y == ${c}:`, '            n = n + 1', 'print(n)'], 'python')}\n\nQuel nombre ${il === 'il' ? 'voit-il' : 'voit-elle'} s'afficher ?`, answer: String(n),
              hint1: 'Le programme essaie des couples d\'entiers $(x ; y)$, de $0$ à $20$. Lesquels compte-t-il ?', hint2: `On cherche les points de la droite $${a}x + ${b}y = ${c}$ dont les deux coordonnées sont des entiers positifs ou nuls. Essaie $x = 0$, $x = 1$, etc.`,
              solution: `Le programme compte les points de la droite d'équation $${a}x + ${b}y = ${c}$ dont les coordonnées sont des entiers compris entre $0$ et $20$.\n\nOn essaie les valeurs de $x$, tant que $${a}x$ ne dépasse pas $${c}$, et on garde celles où $${c} - ${a}x$ est un multiple de $${b}$. On trouve : ${L.map((t) => `$${t}$`).join(', ')}.\n\nLe programme affiche $${n}$.`,
              fautes: [{ a: '441', m: 'C\'est le nombre de couples essayés par le programme. Le compteur augmente seulement quand le test est vrai.' }, { a: String(Math.floor(c / a) + 1), m: 'As-tu compté toutes les valeurs possibles de $x$ ? Pour chacune, $y$ doit aussi être un nombre entier.' }, { a: String(Math.floor(c / b) + 1), m: 'As-tu compté toutes les valeurs possibles de $y$ ? Pour chacune, $x$ doit aussi être un nombre entier.' }, { a: String(c), m: 'C\'est le nombre qui figure dans le test. Le programme affiche $n$ : combien de fois augmente-t-il ?' }]
            });
          }
        ]
      };
    }
  });
})();

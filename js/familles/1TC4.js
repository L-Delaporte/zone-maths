/**
 * 1TC4 (Première, maths hors spécialité : croissance linéaire) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/1TC4.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, txt, frac, par, plus, poly, pl, rep, repPoly, exo, qcm, multi, ordre, tableau, programme } = G.atelier;
  const { C, fig, rect, T, L, fleche, point } = G.atelierFigures;
  const R = (x, d = 6) => Math.round(x * 10 ** d) / 10 ** d;
  /** Nombre lu dans un énoncé : 1\,800 ou 2{,}5 */
  const lu = (s) => Number(String(s).replace(/\\,|\s/g, '').replace('{,}', '.'));
  const NB = '(-?[\\d\\\\,{}]+)';
  /** Couples (rang ou abscisse, valeur) écrits u(3) = 12 ou f(1{,}5) = 11 */
  const couples = (s) => [...s.matchAll(/[uf]\((-?[\d\\,{}]+)\) = (-?[\d\\,{}]+)/g)].map((m) => [lu(m[1]), lu(m[2])]);
  const CONTROLE = 'Contrôle ta réponse : calcule les valeurs pour ce nombre, puis pour le nombre juste avant. Où le seuil est-il franchi pour la première fois ?';
  const ANNEE = 'Contrôle ta réponse : calcule les valeurs pour cette année, puis pour l\'année d\'avant. Quand la condition est-elle vraie pour la première fois ?';

  /** Erreurs prévues sans doublon, ni réponse juste : seule la première explication d'un nombre est gardée */
  const trie = (bon, l) => { const vu = [bon]; return l.map((f) => ({ ...f, a: [].concat(f.a).filter((x) => !vu.includes(x) && vu.push(x)) })).filter((f) => f.a.length); };

  // ---- Motifs : [nom, raison, carreaux de l'étape k, description]
  const u = 14;
  const MOTIFS = [
    ['en forme de T', 3, 1, (k, e) => [...Array(2 * k + 1).keys()].map((i) => [i, 0]).concat([...Array(k + e).keys()].map((j) => [k, j + 1]))],
    ['en forme de croix', 4, 1, (k, e) => [...Array(2 * k + 1).keys()].map((i) => [i, k]).concat([...Array(k).keys()].map((j) => [k, j]), [...Array(k + e).keys()].map((j) => [k, k + 1 + j]))],
    ['en forme de L', 2, 1, (k, e) => [...Array(k + 1 + e).keys()].map((j) => [0, j]).concat([...Array(k).keys()].map((i) => [i + 1, k + e]))],
    ['en forme de cadre', 4, 4, (k) => { const l = []; for (let i = 0; i < k + 2; i++) for (let j = 0; j < k + 2; j++) if (!i || !j || i === k + 1 || j === k + 1) l.push([i, j]); return l; }]
  ];
  /** Un motif : forme, raison r, carreaux des trois premières étapes, figure */
  const motif = () => {
    const [forme, r, base, cases] = pick(MOTIFS), e = r === 4 && base === 4 ? 0 : rnd(0, 2), n = [1, 2, 3].map((k) => cases(k, e).length);
    let x = 0, s = '';
    const bas = u * (Math.max(...cases(3, e).map((c) => c[1])) + 1) + 20;
    [1, 2, 3].forEach((k) => { const l = cases(k, e), w = u * (Math.max(...l.map((c) => c[0])) + 1); s += l.map(([i, j]) => rect(x + i * u, j * u, u, u, { fond: C.bleu, f: 0.3, w: 1.2 })).join('') + T(x + Math.max(w, 44) / 2 - (w < 44 ? (44 - w) / 2 : 0), bas, `étape ${k}`, { t: 14 }); x += Math.max(w, 44) + 24; });
    return { forme, r, u1: n[0], c0: n[0] - r, n, dessin: fig(`Trois motifs ${forme}. Étape 1 : ${n[0]} carreaux coloriés. Étape 2 : ${n[1]} carreaux coloriés. Étape 3 : ${n[2]} carreaux coloriés.`, s) };
  };

  /** Droites sur un quadrillage : x de 0 à 10, y de 0 à ymax, une ligne tous les py ; D = [{ a, b, c, d, nom }], P = points marqués */
  const graphe = ({ ymax, py, nx, ny, D, P = [], dit }) => {
    const l = 230, h = 180, X = (x) => x * l / 10, Y = (y) => h - y * h / ymax, lignes = Math.round(ymax / py); let s = '';
    for (let x = 0; x <= 10; x++) s += L(X(x), 0, X(x), h, { c: C.gris, w: 0.6 }) + (x % 2 ? '' : T(X(x), h + 18, x, { t: 14 }));
    for (let i = 0; i <= lignes; i++) s += L(0, Y(i * py), l, Y(i * py), { c: C.gris, w: 0.6 }) + (lignes > 9 && i % 2 ? '' : T(-7, Y(i * py) + 5, i * py, { a: 'end', t: 14 }));
    s += fleche([0, h], [l + 16, h]) + fleche([0, h], [0, -16]) + (nx ? T(l + 8, h + 36, nx, { a: 'end', t: 14 }) : '') + T(8, -10, ny, { a: 'start', t: 14 });
    for (const d of D) { const fin = d.a < 0 ? Math.min(10, d.b / -d.a) : 10; s += L(X(0), Y(d.b), X(fin), Y(d.a * fin + d.b), { c: d.c, w: 2.8, d: d.d }) + (d.nom ? T(l + 7, Y(d.a * 10 + d.b) + 5, d.nom, { a: 'start', t: 14, c: d.c }) : ''); }
    return fig(dit, s + P.map(([x, y]) => point([X(x), Y(y)], C.rouge)).join(''));
  };

  Object.assign(G, {
    fautes_1TC4(q, o) {
      const s = q.statement, K = couples(s), nombres = [...s.replace(/<[^>]*>/g, ' ').matchAll(new RegExp(`\\$${NB}\\$`, 'g'))].map((m) => lu(m[1])), bon = q.answer === undefined ? null : String(q.answer);
      const S = (x) => rep(R(x));
      switch (q.title) {
        case 'Terme d\'une suite arithmétique': {
          const u0 = K[0][1], r = lu(s.match(/raison \$(?:r = )?(-?\d+)/)[1]), n = Number(s.match(/u\((\d+)\)\$ \?|Calculer \$u\((\d+)\)/).slice(1).find(Boolean));
          return [
            { a: S(n * r), m: `Tu as calculé $${n}$ fois la raison. Il manque la valeur de départ, $u(0)$.` },
            { a: S(u0 + r), m: 'C\'est $u(1)$ : la raison n\'a été ajoutée qu\'une fois.' },
            { a: [S(u0 + (n - 1) * r), S(u0 + (n + 1) * r)], m: `Compte les étapes de $u(0)$ à $u(${n})$ : c'est le nombre de fois où l'on ajoute la raison.` },
            { a: S(u0 - n * r), m: 'Relis le signe de la raison : la suite monte-t-elle ou descend-elle ?' },
            { a: S(u0 * n), m: 'Tu as multiplié le premier terme par le rang. C\'est la raison qui se répète à chaque étape.' }
          ];
        }
        case 'Relation de récurrence': {
          const u0 = nombres[0];
          return [
            { a: /times u\(n\)/, m: 'Cette relation multiplie le terme par un nombre. Dans la situation, on ajoute ou on retire toujours la même quantité.' },
            { a: /n$/, m: `Teste avec $n = 0$ : ta formule donne $u(1) = ${nb(u0)}$, la valeur de départ. Une relation de récurrence calcule $u(n+1)$ à partir du terme précédent, $u(n)$.` },
            { a: new RegExp(`u\\(n\\) [+-] ${nb(u0).replace(/[\\{}]/g, '\\$&')}$`), m: 'Tu fais varier la quantité de sa valeur de départ. De combien change-t-elle à chaque étape ?' }
          ];
        }
        case 'Raison lue sur un graphique': case 'Terme lointain d\'une suite lue sur un graphique': {
          const d = s.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-'), P = [...d.matchAll(/\((\d) ; (-?\d+)\)/g)].map((m) => +m[2]), dy = +d.match(/de (\d+) en \1 à partir/)[1], u0 = P[0], r = P[1] - u0;
          if (/^Raison/.test(q.title)) return [
            { a: String(u0), m: 'C\'est $u(0)$, le premier terme. La raison est l\'écart entre deux termes voisins.' },
            { a: String(P[1]), m: 'C\'est $u(1)$, un terme de la suite. La raison est l\'écart entre deux termes voisins.' },
            { a: String(-r), m: 'La raison a un signe. En avançant vers la droite, les points montent-ils ou descendent-ils ?' },
            { a: [String(r / dy), String(r + dy), String(r - dy), String(2 * r), '0'].filter((x) => x !== String(r)), m: 'Relis l\'axe vertical : combien vaut une graduation ? De combien change-t-on entre deux points voisins ?' }
          ];
          const n = Number(s.match(/Calculer \$u\((\d+)\)/)[1]);
          return [
            { a: S(n * r), m: `Tu as calculé $${n}$ fois la raison. Il manque la valeur de départ, à lire sur l'axe vertical.` },
            { a: [S(u0 + (n - 1) * r), S(u0 + (n + 1) * r)], m: `Compte les étapes de $u(0)$ à $u(${n})$ : c'est le nombre de fois où l'on ajoute la raison.` },
            { a: S(P[5] + n * r), m: `Tu es parti de $u(5)$, le dernier point. De $u(5)$ à $u(${n})$, il n'y a pas $${n}$ étapes.` },
            { a: S(u0 - n * r), m: 'Regarde les points de gauche à droite : montent-ils ou descendent-ils ? Le signe de la raison en dépend.' },
            ...(dy === 1 ? [] : [{ a: S(u0 + n * r / dy), m: `Relis l'axe vertical : une graduation vaut $${dy}$. De combien change-t-on entre deux points voisins ?` }])
          ];
        }
        case 'Raison et termes suivants': {
          const [[k, A], [, B]] = K, r = B - A;
          return [
            { a: S(r), m: 'C\'est la raison. Il reste à l\'ajouter à un terme connu, autant de fois qu\'il le faut.' },
            { a: S(B + r), m: `C'est $u(${k + 2})$, un terme de la suite. Quel rang demande-t-on ?` },
            { a: [S(B + 3 * r), S(B + 4 * r)], m: `Compte les étapes de $u(${k + 1})$ à $u(${k + 3})$ : c'est le nombre de fois où l'on ajoute la raison.` },
            { a: S(B), m: `C'est $u(${k + 1})$, donné par l'énoncé. Quel rang demande-t-on ?` },
            { a: r === -3 ? S(B + 2) : [S(A + 3), S(B + 2)], m: 'Tu as ajouté l\'écart entre les rangs. À chaque étape, c\'est la raison que l\'on ajoute.' },
            { a: S(B - 2 * r), m: `Compare $u(${k})$ et $u(${k + 1})$ : la suite monte-t-elle ou descend-elle ?` }
          ];
        }
        case 'Sens de variation d\'une suite arithmétique': case 'Sens de variation d\'une fonction affine': {
          const suite = /suite/.test(q.title), deux = /est (?:affine|arithmétique), avec/.test(s), quoi = suite ? 'le nombre ajouté à chaque étape' : 'le coefficient de $x$';
          return [
            { a: /puis|change de sens/, m: suite ? 'Une suite arithmétique ajoute toujours le même nombre : elle ne change jamais de sens.' : 'La courbe d\'une fonction affine est une droite : elle ne change jamais de sens.' },
            { a: /constante/, m: deux ? `${suite ? 'Une suite constante a tous ses termes égaux' : 'Une fonction constante prend partout la même valeur'}. Compare les deux valeurs de l'énoncé.` : suite ? 'Une suite est constante si sa raison est nulle. Est-ce le cas ici ?' : 'Une fonction affine est constante si le coefficient de $x$ est nul. Est-ce le cas ici ?' },
            { a: /croissante/, m: deux ? `Compare les deux valeurs de l'énoncé : quand ${suite ? 'le rang' : '$x$'} augmente, que devient ${suite ? 'le terme de la suite' : '$f(x)$'} ?` : `Le sens de variation dépend d'un seul nombre : ${quoi}. Est-il positif, négatif ou nul ? ${suite ? 'Le premier terme ne compte pas' : 'L\'ordonnée à l\'origine ne compte pas'}.` }
          ];
        }
        case 'Raison à partir de deux termes': {
          const [[p, A], [n, B]] = K, h = n - p, e = B - A;
          return trie(bon, [
            { a: S(e), m: `C'est tout l'écart entre $u(${p})$ et $u(${n})$. En combien d'étapes est-il parcouru ?` },
            { a: String(h), m: 'C\'est l\'écart entre les rangs. La raison mesure ce qu\'on ajoute à chaque étape.' },
            { a: S(-e / h), m: `Compare $u(${p})$ et $u(${n})$ : quand le rang augmente, la suite monte-t-elle ou descend-elle ?` },
            { a: [o.fraction(e, h + 1), o.fraction(e, h - 1)], m: `Compte les étapes de $u(${p})$ à $u(${n})$ : une étape fait passer d'un rang au suivant.` },
            { a: [o.fraction(B, n), o.fraction(A, p)], m: 'Tu as divisé un terme par son rang. Cela ne marche que si $u(0) = 0$, comme pour deux grandeurs proportionnelles.' },
            { a: o.fraction(e, n), m: `Tu as divisé l'écart par $${n}$, comme si l'on partait de $u(0)$. Ici, on part de $u(${p})$ : combien d'étapes jusqu'à $u(${n})$ ?` },
            { a: o.fraction(B, h), m: `Tu as partagé $u(${n})$ entre les étapes. Mais on part déjà de $u(${p})$ : quel écart reste-t-il à partager ?` },
            { a: [S(e / h - 1), S(e / h + 1)], m: `Contrôle : pars de $u(${p})$ et ajoute ta réponse à chaque étape, jusqu'au rang $${n}$. Retrouves-tu $u(${n})$ ?` }
          ]);
        }
        case 'Terme de rang n (départ au rang 1)': {
          const [u1, r] = nombres, n = Number(s.match(/\$(\d+)\$e/)[1]);
          return [
            { a: [S(u1 + n * r), S(u1 + (n - 2) * r)], m: `La suite commence à $u(1)$, et non à $u(0)$. Combien de fois ajoute-t-on $${nb(r)}$ entre $u(1)$ et $u(${n})$ ?` },
            { a: [S(n * r), S((n - 1) * r)], m: 'C\'est seulement ce qu\'on ajoute. Il manque la valeur de départ, $u(1)$.' },
            { a: S(u1 * n), m: 'Tu as multiplié la valeur de départ par le rang. Seule la hausse se répète à chaque étape.' }
          ];
        }
        case 'Fonction affine définie par deux valeurs': case 'Fonction affine par deux valeurs': {
          const [[x1, y1], [x2, y2]] = K, dy = R(y2 - y1), a = R(dy / (x2 - x1)), b = R(y1 - a * x1);
          const f = (m, p, msg) => {
            const [x, y] = Math.abs(m * x1 + p - y1) > 1e-6 ? [x1, y1] : [x2, y2];
            return Math.abs(m * x + p - y) < 1e-6 ? null : { a: q.options ? `f(x) = ${poly([R(m), R(p)])}` : o.polynome([R(m), R(p)]), m: `Vérifie : ton expression donne $f(${nb(x)}) = ${nb(R(m * x + p))}$, et non $${nb(y)}$. ${msg}` };
          };
          return [
            f(b, a, 'Le nombre qui multiplie $x$ est la variation pour une unité.'),
            f(-a, y1 + a * x1, 'Quand $x$ augmente, $f(x)$ augmente ou diminue ?'),
            f(a, y2 - a * x1, 'Pour trouver $b$, utilise l\'abscisse et l\'image du même point.'),
            f(a, y1 - a * x2, 'Pour trouver $b$, utilise l\'abscisse et l\'image du même point.'),
            f(a, y1, `$${nb(y1)}$ est l'image de $${nb(x1)}$. L'ordonnée à l'origine est l'image de $0$.`),
            f(a, y2, `$${nb(y2)}$ est l'image de $${nb(x2)}$. L'ordonnée à l'origine est l'image de $0$.`),
            f(dy, y1 - dy * x1, 'As-tu divisé la variation de $f$ par la variation de $x$ ?'),
            /\$f\(x\) = 4x \+ 3\$/.test(String(q.options)) ? f(4, 3, 'De combien $f(x)$ varie-t-il quand $x$ augmente de $1$ ?') : null
          ].filter(Boolean);
        }
        case 'Trouver l\'erreur : pente d\'une fonction affine': case 'Trouver l\'erreur : prévoir avec une fonction affine':
          return [{ a: ['1', '2', '3', '4'].filter((x) => x !== bon), m: 'Refais toi-même les calculs, ligne après ligne, et compare avec ce qui est écrit. On cherche la première ligne qui ne convient pas.' }];
        case 'Corriger l\'erreur : prévoir avec une fonction affine': {
          const [[x1, y1], [x2, y2]] = K, a = (y2 - y1) / (x2 - x1), b = y1 - a * x1, x3 = Number((/vaut \$f\((\d+)\)\$/.exec(q.statement) || [])[1]), d = y2 - y1;
          return trie(bon, [
            { a: S(d * x3 + y1 - d * x1), m: `Tu as pris $${d}$ pour coefficient de $x$. C'est la variation de $f$ de $${x1}$ à $${x2}$, pas pour une seule unité.` },
            { a: [S(a * x3 + y1), S(a * x3 + y2)], m: `Tu as pris une image donnée par l'énoncé pour ordonnée à l'origine. Que vaut $f(0)$ ?` },
            { a: S(a * (x3 + b)), m: 'Tu as multiplié aussi l\'ordonnée à l\'origine. Dans $ax + b$, le coefficient ne multiplie que $x$.' },
            { a: S(a * x3), m: 'Il manque l\'ordonnée à l\'origine. Une fonction affine n\'est pas forcément proportionnelle.' },
            { a: [S(a), S(b)], m: 'C\'est un des deux nombres de l\'expression de $f$. Il reste à calculer l\'image demandée.' },
            { a: [S(a * (x3 + 1) + b), S(a * (x3 - 1) + b)], m: `Contrôle ton calcul : ta réponse est l'image d'un nombre voisin de $${x3}$.` }
          ]);
        }
        case 'Corriger l\'erreur : pente d\'une fonction affine': {
          const [[x1, y1], [x2, y2]] = K, a = (y2 - y1) / (x2 - x1);
          return [
            { a: S(y2 - y1), m: `C'est la variation de $f$ de $${x1}$ à $${x2}$. Le nombre $a$ est la variation quand $x$ augmente de $1$ seulement.` },
            { a: S(x2 - x1), m: 'C\'est la variation de $x$. Le nombre $a$ compare la variation de $f$ à la variation de $x$.' },
            { a: S(y1 - a * x1), m: 'C\'est l\'ordonnée à l\'origine, $f(0)$. On demande le coefficient de $x$.' },
            { a: [o.fraction(x2 - x1, y2 - y1), o.fraction(y2, x2), o.fraction(y1, x1)], m: 'Le nombre $a$ est le quotient de deux variations : celle de $f$, divisée par celle de $x$.' }
          ].filter((x) => x.a !== bon);
        }
        case 'Terme lointain à partir de deux termes': {
          const [[p, A], [n, B]] = K, r = (B - A) / (n - p), m = Number(s.match(/Calculer \$u\((\d+)\)/)[1]);
          return trie(bon, [
            { a: S(r), m: 'C\'est la raison. Il reste à repartir d\'un terme connu.' },
            { a: S(m * r), m: 'C\'est seulement un multiple de la raison. Il faut repartir d\'un terme connu.' },
            { a: [S(A + m * r), S(B + m * r)], m: n === 2 * p ? `De quel terme pars-tu ? Compte les étapes à partir de son rang, jusqu'au rang $${m}$.` : `Tu as ajouté la raison $${m}$ fois : c'est ce qu'on fait en partant de $u(0)$. De quel terme pars-tu ?` },
            { a: [S(B + (m - p) * r), S(A + (m - n) * r)], m: `Tu as mélangé deux points de départ. Choisis $u(${p})$ ou $u(${n})$, puis compte les étapes à partir de ce rang.` },
            { a: S(A + (m - p) * (B - A)), m: `De $u(${p})$ à $u(${n})$, il y a plusieurs étapes : l'écart entre ces deux termes n'est pas la raison.` },
            { a: [S(A + (m - p - 1) * r), S(A + (m - p + 1) * r)], m: 'Compte de nouveau les étapes entre ton terme de départ et le terme demandé.' },
            { a: S(A - (m - p) * r), m: `Compare $u(${p})$ et $u(${n})$ : la suite monte-t-elle ou descend-elle ?` }
          ]);
        }
        case 'Comparer deux tarifs affines': case 'Comparer deux tarifs': {
          const [a1, b, a2] = nombres, e = [b / a2, b / a1];
          const M = 'Contrôle ta réponse : calcule les deux coûts pour ce nombre, puis pour le nombre juste avant. Quel tarif est le moins cher ?';
          return trie(bon, [
            { a: S(b), m: 'C\'est le prix de l\'abonnement, en euros. On demande un nombre de passages.' },
            { a: e.flatMap((x) => [Math.floor(x), Math.ceil(x), Math.floor(x) + 1]).map(String).filter((x) => x !== bon && Math.abs(x - b / (a1 - a2)) > 1.5), m: 'Tu as divisé le prix de l\'abonnement par un prix d\'entrée. Cherche plutôt ce qu\'on économise à chaque passage.' },
            { a: S(b / (a1 - a2)), m: 'Pour cette valeur, les deux tarifs coûtent autant. On veut un nombre entier de passages, avec un coût strictement plus petit.' },
            { a: [-2, -1, 0, 1, 2, 3].map((k) => String(Math.floor(b / (a1 - a2)) + k)).filter((x) => x !== bon), m: M }
          ]);
        }
        case 'Seuil d\'une croissance linéaire': {
          const [u0, r] = nombres, X = nombres[nombres.length - 1], N = Math.floor(Math.abs(X - u0) / r) + 1;
          return trie(bon, [
            { a: [X / r, Math.floor(X / r), Math.floor(X / r) + 1].map(S).filter((x) => Math.abs(lu(x.replace(',', '.')) - N) > 2), m: 'Tu as divisé le seuil par la variation, sans tenir compte de la quantité de départ.' },
            { a: S(R(u0 / r)), m: 'Tu as divisé la quantité de départ par la variation : le seuil n\'intervient pas dans ton calcul.' },
            ...(Number.isInteger((X - u0) / r) ? [] : [{ a: [o.fraction(Math.abs(X - u0), r), o.decimal(Math.abs(X - u0) / r, 1), o.decimal(Math.abs(X - u0) / r, 2)], m: 'On demande un nombre entier d\'étapes. À quel entier le seuil est-il franchi ?' }]),
            { a: [-2, -1, 0, 1, 2].map((k) => String(N + k)).filter((x) => x !== bon), m: CONTROLE }
          ]);
        }
        case 'Seuil dans un contexte': return [{ a: '2046', m: 'Calcule $u(20)$ : le nombre d\'abonnés est-il proche de $6\\,000$ ? Revois la division.' }, { a: /203\d/, m: ANNEE }];
        case 'Seuil avec Python': return [{ a: '200', m: 'C\'est la valeur de $u$ à la fin. Quelle variable le programme affiche-t-il ?' }, { a: /^(9|11)$/, m: 'Fais tourner la boucle à la main : elle continue tant que $u < 200$. Que vaut $u$ à la fin du dernier tour ?' }];
        case 'Modèle affine d\'une bougie': return [
          { a: /28/, m: 'C\'est la hauteur de la bougie à l\'allumage, en centimètres. On demande une durée.' },
          { a: /12/, m: 'Tu as divisé $24$ cm par la vitesse. Mais $24$ cm est la hauteur après $2$ heures, pas à l\'allumage.' },
          { a: /9/, m: 'Tu as divisé $18$ cm par la vitesse. Mais $18$ cm est la hauteur après $5$ heures, pas à l\'allumage.' }];
        case 'Deux croissances linéaires': {
          const [, A, ra, B, rb0] = nombres.length > 4 ? nombres : [0, ...nombres], rb = /perd/.test(s) ? -rb0 : rb0, x = (B - A) / (ra - rb), N = Math.floor(x) + 1;
          return trie(bon, [
            { a: [N, N - 1].map(String).concat(Number.isInteger(x) ? [] : S(x)), m: 'C\'est un nombre d\'années après 2026. On demande une année.' },
            { a: [Math.round((B - A) / ra), Math.floor((B - A) / ra) + 1].filter((k) => Math.abs(k - N) > 1).map((k) => String(2026 + k)), m: 'Tu as divisé l\'écart par la hausse d\'un seul des deux effectifs. L\'autre change aussi chaque année.' },
            { a: [-2, -1, 1, 2, 3].map((k) => String(2026 + N + k)), m: ANNEE }
          ]);
        }
        case 'Seuil et année correspondante': {
          const [, u1, r] = nombres.length > 3 ? nombres : [0, ...nombres], X = nombres[nombres.length - 1], n = Math.floor(Math.abs(X - u1) / r) + 2;
          return [
            { a: [n, n - 1].map(String), m: 'C\'est un nombre d\'années ou un rang. On demande l\'année correspondante.' },
            { a: String(2026 + n), m: 'Vérifie la correspondance entre rang et année : c\'est $u(1)$, et non $u(0)$, qui correspond à 2026.' },
            { a: [-3, -2, -1, 2].map((k) => String(2025 + n + k)), m: ANNEE }
          ];
        }
        case 'Interpolation et extrapolation affine': {
          const t = s.replace(/<[^>]*>/g, ' '), P = [...t.matchAll(new RegExp(`\\$${NB}\\$ (°C|cm|€|km|kg|m)(?![²³])`, 'g'))].map((m) => [lu(m[1]), m[2]]), un = /altitude/.test(t) ? 'm' : /taxi/.test(t) ? 'km' : 'kg';
          const X = P.filter((x) => x[1] === un).map((x) => x[0]), Y = P.filter((x) => x[1] !== un).map((x) => x[0]), a = (Y[1] - Y[0]) / (X[1] - X[0]), b = Y[0] - a * X[0], y = Y[2], x = (y - b) / a;
          return [
            { a: [...new Set([2, 1, 0].flatMap((d) => [S(R(y / a, d)), S(Math.abs(R(y / a, d)))]))], m: 'Tu as divisé par le coefficient directeur sans tenir compte de l\'ordonnée à l\'origine.' },
            { a: S(R(b, 4)), m: 'C\'est l\'ordonnée à l\'origine. Il reste à résoudre une équation.' },
            { a: [...new Set([4, 2].map((d) => S(R(a * y + b, d))))], m: 'Tu as calculé l\'image de cette valeur. Ici, la valeur donnée est $f(x)$ : c\'est $x$ que l\'on cherche.' },
            { a: S(R(a, 4)), m: 'C\'est le coefficient directeur. Il reste à trouver $b$, puis à résoudre une équation.' },
            { a: S(R(y * X[0] / Y[0], 1)), m: 'Tu as fait comme si les deux grandeurs étaient proportionnelles. Une fonction affine a aussi une ordonnée à l\'origine.' },
            { a: S(-x), m: 'Une altitude, une distance ou une masse ne peut pas être négative ici. Reprends l\'équation $f(x) =$ valeur donnée, étape par étape.' },
            { a: [S(x + X[0]), S(2 * x)], m: 'Remplace $x$ par ta réponse dans l\'expression de $f$ : retrouves-tu la valeur de l\'énoncé ?' }
          ];
        }
        default: return [];
      }
    },

    familles_1TC4() {
      return {
        1: [
          () => { // motif : quelques étapes plus loin
            const [M, n] = cherche(() => [motif(), rnd(5, 10)], ([m, k]) => m.u1 !== m.r), { r, u1 } = M, v = u1 + (n - 1) * r;
            return exo({
              title: 'Compter les carreaux d\'un motif', skill: 'Reconnaître une croissance linéaire dans un motif',
              statement: `Voici les trois premières étapes d'un motif ${M.forme}. On continue toujours de la même façon.${M.dessin}Combien de carreaux coloriés y a-t-il à l'étape $${n}$ ?`, answer: String(v),
              hint1: 'Combien de carreaux ajoute-t-on d\'une étape à la suivante ?', hint2: `On ajoute $${r}$ carreaux à chaque fois. Pars de l'étape $3$ et continue.`,
              solution: `Les trois étapes ont $${M.n[0]}$, $${M.n[1]}$ et $${M.n[2]}$ carreaux : on en ajoute toujours $${r}$.\n\nDe l'étape $1$ à l'étape $${n}$, on ajoute $${n - 1}$ fois $${r}$ carreaux :\n$$${u1} + ${n - 1} \\times ${r} = ${v}$$\n\nIl y a $${v}$ carreaux coloriés à l'étape $${n}$.`,
              fautes: trie(String(v), [{ a: [String(u1 + n * r), String(v - r)], m: `Pour passer de l'étape $1$ à l'étape $${n}$, combien de fois ajoute-t-on $${r}$ carreaux ? Essaie d'abord de l'étape $1$ à l'étape $3$.` }, { a: String(n * r), m: `Tu as compté $${r}$ carreaux par étape. L'étape $1$ en a-t-elle $${r}$ ?` },
                { a: [String(n * u1), rep(R(M.n[1] * n / 2)), rep(R(M.n[2] * n / 3, 1))], m: 'Tu as fait comme si le nombre de carreaux était proportionnel au numéro de l\'étape. Regarde plutôt combien on en ajoute à chaque fois.' }])
            });
          },
          () => { // rang et valeur
            const [def, u0, n, v, ap, gain, chaque, debut] = cherche(() => {
              const c = pick([
                () => { const a = 5 * rnd(6, 16), r = rnd(4, 9), k = rnd(5, 11); return ['$u(n)$ le nombre d\'adhérents d\'un club $n$ mois après son ouverture', a, k, a + r * k, (x, y) => `Au bout de $${x}$ mois, le club compte $${y}$ adhérents.`, (x, y) => `En $${x}$ mois, le club a gagné $${y}$ adhérents.`, (x, y) => `Le club gagne $${y}$ adhérents par mois pendant $${x}$ mois.`, `Le club compte $${a}$ adhérents à l'ouverture.`]; },
                () => { const a = rnd(5, 20), r = rnd(2, 4), k = rnd(8, 24); return ['$u(n)$ la hauteur d\'un tournesol, en cm, $n$ jours après sa mise en terre', a, k, a + r * k, (x, y) => `Au bout de $${x}$ jours, le tournesol mesure $${y}$ cm.`, (x, y) => `En $${x}$ jours, le tournesol a grandi de $${y}$ cm.`, (x, y) => `Le tournesol grandit de $${y}$ cm par jour pendant $${x}$ jours.`, `Le tournesol mesure $${a}$ cm à sa mise en terre.`]; },
                () => { const a = 10 * rnd(3, 12), r = 5 * rnd(2, 6), k = rnd(6, 20); return ['$u(n)$ la somme sur un livret, en euros, après $n$ semaines', a, k, a + r * k, (x, y) => `Au bout de $${x}$ semaines, il y a $${y}$ € sur le livret.`, (x, y) => `En $${x}$ semaines, on a ajouté $${y}$ € sur le livret.`, (x, y) => `On verse $${y}$ € par semaine pendant $${x}$ semaines.`, `Le livret contient $${a}$ € au départ.`]; },
                () => { const a = 50 * rnd(8, 20), r = 10 * rnd(1, 3), k = rnd(6, 15); return ['$u(n)$ le volume d\'eau d\'une cuve, en litres, après $n$ jours sans pluie', a, k, a - r * k, (x, y) => `Au bout de $${x}$ jours, il reste $${y}$ L dans la cuve.`, (x, y) => `En $${x}$ jours, on a prélevé $${y}$ L.`, (x, y) => `On prélève $${y}$ L par jour pendant $${x}$ jours.`, `La cuve contient $${nb(a)}$ L au départ.`]; }
              ]);
              return c();
            }, (t) => t[1] !== t[2] && t[2] !== t[3] && Math.abs(t[3]) !== 2 * t[2]);
            const base = { title: 'Le rang et la valeur', skill: 'Interpréter une égalité de la forme u(n) = valeur' }, W = nb(v);
            if (Math.random() < 0.5) return qcm({ ...base, statement: `On note ${def}. ${debut}\n\nQue signifie l'égalité $u(${n}) = ${W}$ ?`, bon: ap(n, W),
              faux: melange([[ap(W, n), 'Le nombre entre parenthèses est le rang : il compte les étapes. La valeur est de l\'autre côté du signe égal.'], [gain(n, W), 'Tu as lu une variation. Or $u(n)$ désigne la quantité présente à l\'étape $n$, en comptant celle du départ.'], [chaque(n, W), 'Cette phrase décrit ce qui change à chaque étape. L\'égalité donne la quantité à une seule étape.']]),
              hint1: 'Relis la définition de $u(n)$ : que compte la lettre $n$ ? Que mesure $u(n)$ ?', hint2: `Remplace $n$ par $${n}$ dans la définition de $u(n)$.`,
              solution: `Le rang $${n}$ compte les étapes. La valeur $${W}$ est la quantité à cette étape.\n\n${ap(n, W)}` });
            return qcm({ ...base, statement: `On note ${def}. ${debut}\n\n« ${ap(n, W)} » Quelle égalité traduit cette phrase ?`, bon: `$u(${n}) = ${W}$`,
              faux: melange([[`$u(${W}) = ${n}$`, 'Entre les parenthèses, on écrit le rang : le nombre d\'étapes. La quantité mesurée va après le signe égal.'], [`$u(n) = ${W}n$`, 'Cette formule donnerait $0$ au départ, et une quantité proportionnelle à $n$. La phrase ne parle que d\'une seule étape.'], [`$u(0) = ${W}$`, 'Le rang $0$ désigne le départ. De quelle étape parle la phrase ?'], [`$u(${n}) = ${n} \\times ${W}$`, 'La quantité est donnée directement par la phrase : il n\'y a rien à multiplier.']]),
              hint1: 'Dans la phrase, quel nombre compte les étapes ? Quel nombre mesure la quantité ?', hint2: 'Le nombre d\'étapes s\'écrit entre les parenthèses.',
              solution: `Le nombre d'étapes est $${n}$ : c'est le rang, entre parenthèses. La quantité est $${W}$ : c'est la valeur.\n\nLa phrase se traduit par $u(${n}) = ${W}$.` });
          },
          () => { // reconnaître une croissance linéaire
            const suite = (l) => l.map((x) => `$${nb(x)}$`).join(' ; '), a = rnd(3, 30), r = rnd(3, 12), g = rnd(2, 6), d = rnd(20, 40), c = pick([1.5, 2.5, 3.5]), t = pick([2, 3, 4]);
            const phrases = [
              { t: `Un loyer augmente de $${2 * r}$ € chaque année.`, v: true, p: `On ajoute toujours $${2 * r}$ €.` },
              { t: `Un loyer augmente de $${t}\\,\\%$ chaque année.`, v: false, p: 'Le pourcentage porte sur un loyer de plus en plus grand : la hausse en euros change.' },
              { t: `Une bougie perd $${nb(pick([1.5, 2, 2.5]))}$ cm par heure.`, v: true, p: 'La hauteur diminue toujours de la même valeur.' },
              { t: `Un stock diminue de $${pick([10, 20, 30])}\\,\\%$ chaque semaine.`, v: false, p: 'Le pourcentage porte sur un stock de plus en plus petit : la baisse change.' },
              { t: 'Le nombre de bactéries double toutes les heures.', v: false, p: 'On multiplie par $2$ : la quantité ajoutée est de plus en plus grande.' }];
            const listes = [
              { t: `${suite([a, a + r, a + 2 * r, a + 3 * r])}`, v: true, p: `Les écarts valent tous $${r}$.` },
              { t: `${suite([d, d - c, d - 2 * c, d - 3 * c])}`, v: true, p: `Les écarts valent tous $${nb(-c)}$.` },
              { t: `${suite([g, 2 * g, 4 * g, 8 * g])}`, v: false, p: `Les écarts valent $${g}$, puis $${2 * g}$, puis $${4 * g}$.` },
              { t: `${suite([a, a + r, a + 2 * r + 1, a + 3 * r + 3])}`, v: false, p: `Les écarts valent $${r}$, puis $${r + 1}$, puis $${r + 2}$.` },
              { t: `${suite([d, d - g, d - 2 * g, d - 2 * g - g - 1])}`, v: false, p: `Les écarts valent $-${g}$, encore $-${g}$, puis $-${g + 1}$.` }];
            const l = cherche(() => melange([...tire(phrases, 2), ...tire(listes, 3)]), (x) => { const k = x.filter((y) => y.v).length; return k >= 1 && k <= 3; });
            return multi({
              titre: 'Reconnaître une évolution linéaire', competence: 'Reconnaître une croissance linéaire',
              sujet: 'Voici des évolutions, décrites par une phrase ou par des valeurs relevées à intervalles réguliers.', question: 'Quelles évolutions sont linéaires ?', propositions: l,
              indice: 'Une évolution est linéaire si la quantité change de la même valeur à chaque étape. Elle peut aussi diminuer.', indice2: 'Pour une liste, calcule **tous** les écarts entre valeurs voisines, pas seulement les deux premiers.'
            });
          }
        ],
        2: [
          () => { // lire une fonction affine sur sa droite
            const [quoi, nx, ny, a, b] = cherche(() => pick([
              () => ['le prix d\'une course de taxi, en euros, selon la distance $x$, en km', 'km', '€', pick([1.5, 2, 2.5, 3]), 5],
              () => ['le coût d\'une saison de bowling, carte comprise, en euros, selon le nombre $x$ de parties', 'parties', '€', pick([3, 4, 5, 6]), pick([10, 15, 20])],
              () => ['le volume d\'un aquarium qui se vide, en litres, selon la durée $x$, en minutes', 'min', 'L', pick([-2, -2.5, -4, -5, -7.5]), pick([40, 50, 60])],
              () => ['la hauteur d\'une bougie, en cm, selon la durée $x$, en heures', 'h', 'cm', pick([-1, -1.5, -2, -2.5, -3]), pick([20, 25, 30])]
            ])(), ([, , , m, p]) => 10 * m + p >= 0 || m < -3);
            const xs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter((x) => (a * x) % 5 === 0 && a * x + b >= 5), x = xs[Math.min(xs.length - 1, rnd(0, 1))], y = a * x + b;
            const ymax = Math.max(b, 10 * a + b) + 5;
            return exo({
              title: 'Lire une fonction affine sur sa droite', skill: 'Lire a et b sur une droite',
              statement: `Cette droite représente une fonction affine $f$, où $f(x)$ est ${quoi}. Elle passe par les deux points marqués.${graphe({ ymax, py: 5, nx, ny, D: [{ a, b, c: C.bleu }], P: [[0, b], [x, y]], dit: `Quadrillage : une graduation vaut 1 sur l'axe horizontal et 5 sur l'axe vertical. Une droite passe par les points (0 ; ${b}) et (${x} ; ${y}).` })}Quelle est l'expression de $f(x)$ ?\n\n*Saisir sous la forme ax+b (par exemple 7x+12).*`,
              answer: repPoly([a, b]), answerType: 'developpement',
              hint1: 'Lis d\'abord l\'endroit où la droite coupe l\'axe vertical. Puis cherche de combien elle monte ou descend entre les deux points.', hint2: `Entre les deux points, $x$ augmente de $${x}$ et la valeur passe de $${b}$ à $${y}$.`,
              solution: `La droite coupe l'axe vertical en $${b}$, donc $b = ${b}$.\n\nEntre les deux points, $x$ augmente de $${x}$ et la valeur varie de $${y} - ${b} = ${y - b}$. Pour une unité :\n$$a = ${frac(y - b, x)} = ${nb(a)}$$\n\nL'expression est donc $${poly([a, b])}$.`,
              fautes: [...(x > 1 ? [{ a: repPoly([y - b, b]), m: `La valeur varie de $${y - b}$ quand $x$ augmente de $${x}$. Le coefficient de $x$ est la variation pour $1$ seulement.` }] : []),
                { a: repPoly([R((y - b) / 5 / x), b]), m: 'Relis l\'axe vertical : une graduation vaut $5$, pas $1$.' },
                { a: repPoly([-a, b]), m: 'De gauche à droite, la droite monte-t-elle ou descend-elle ? Le signe du coefficient de $x$ en dépend.' },
                { a: repPoly([b, a]), m: `Contrôle avec $x = 0$ : ton expression donne $${nb(a)}$. Que lit-on sur le graphique ?` },
                { a: repPoly([a, y]), m: `Contrôle avec $x = 0$ : ton expression donne $${y}$. Que lit-on sur le graphique ?` }]
            });
          },
          () => { // part fixe : pas de proportionnalité
            const [texte, u1, b, p, k] = pick([
              () => { const f = 5 * rnd(3, 8), x = rnd(5, 9), j = rnd(3, 6); return [(t) => `Dans un club d'escalade, on paie $${f}$ € d'inscription, puis le même prix pour chaque séance. Pour $${j}$ séances, on paie $${nb(t)}$ € en tout, inscription comprise.`, 'séances', f, x, j]; },
              () => { const f = 10 * rnd(3, 6), x = rnd(3, 7), j = 5 * rnd(2, 5); return [(t) => `Un imprimeur facture $${f}$ € de mise en page, puis le même prix pour chaque affiche. Pour $${j}$ affiches, la facture est de $${nb(t)}$ €, mise en page comprise.`, 'affiches', f, x, j]; },
              () => { const f = 5 * rnd(4, 8), x = 0.5, j = 10 * rnd(2, 6); return [(t) => `Louer une camionnette coûte $${f}$ € de forfait, puis le même prix pour chaque kilomètre. Pour $${j}$ km, on paie $${nb(t)}$ € en tout, forfait compris.`, 'km', f, x, j]; },
              () => { const f = 10 * rnd(3, 6), x = rnd(12, 18), j = 2 * rnd(5, 10); return [(t) => `Un traiteur facture $${f}$ € de livraison, puis le même prix pour chaque repas. Pour $${j}$ repas, la facture est de $${nb(t)}$ €, livraison comprise.`, 'repas', f, x, j]; }
            ])(), m = pick([2, 3]), t1 = b + p * k, v = b + p * k * m;
            return exo({
              title: 'Un prix avec une part fixe', skill: 'Distinguer croissance linéaire et proportionnalité',
              statement: `${texte(t1)} Combien paie-t-on en tout, en euros, pour $${m * k}$ ${u1} ?`, answer: rep(v),
              hint1: 'Une partie du prix ne change pas. Quelle partie dépend de la quantité ?', hint2: `Sans la part fixe, les $${k}$ ${u1} coûtent $${nb(t1)} - ${b} = ${nb(p * k)}$ €.`,
              solution: `On retire la part fixe : $${nb(t1)} - ${b} = ${nb(p * k)}$. C'est le prix des $${k}$ ${u1} seulement.\n\nPour $${m}$ fois plus, cette partie est multipliée par $${m}$, mais on ne paie la part fixe qu'une fois :\n$$${nb(p * k)} \\times ${m} + ${b} = ${nb(v)}$$\n\nOn paie $${nb(v)}$ € en tout.`,
              fautes: trie(rep(v), [{ a: rep(t1 * m), m: `Tu as multiplié toute la dépense par $${m}$. Paie-t-on la part fixe $${m}$ fois ?` }, { a: rep(p * k * m), m: 'C\'est le prix sans la part fixe. La question porte sur le total.' }, { a: rep(v + p * k), m: `Tu as gardé le premier total, puis ajouté $${m}$ fois la partie variable. Combien de fois cette partie est-elle payée en tout ?` }, { a: rep(p), m: 'C\'est la partie variable pour une seule unité. Il reste à calculer le total demandé.' }, { a: rep(t1 + m * k), m: 'La partie variable augmente du prix de chaque unité en plus, et non de $1$ € par unité.' }])
            });
          },
          () => { // terme calculé par un programme
            const forme = rnd(1, 3), [A, r, n] = cherche(() => [5 * rnd(4, 40), pick([-9, -7, -6, -4, -3, 3, 4, 6, 7, 8, 11, 12]), rnd(6, 15)], ([x, y, z]) => x + y * z > 20 && x !== z), op = `${r > 0 ? '+' : '-'} ${Math.abs(r)}`, tours = forme === 3 ? n + 1 : n, v = A + r * tours;
            const lignes = forme === 1 ? [`u = ${A}`, `for k in range(${n}):`, `    u = u ${op}`, 'print(u)'] : [`u = ${A}`, 'n = 0', `while n ${forme === 2 ? '<' : '<='} ${n}:`, `    u = u ${op}`, '    n = n + 1', 'print(u)'];
            return exo({
              title: 'Résultat affiché par une boucle', skill: 'Calculer un terme d\'une suite arithmétique à partir d\'un programme',
              statement: `Voici un programme Python.${programme(lignes, 'python')}Quel nombre affiche-t-il ?`, answer: String(v),
              hint1: 'Combien de fois la boucle tourne-t-elle ? Que fait-elle à chaque tour ?', hint2: ['', `« range($${n}$) » répète la boucle $${n}$ fois. À chaque tour, $u$ varie de $${r}$.`, `La variable $n$ part de $0$ et la boucle tourne tant que $n < ${n}$ : compte les valeurs $0$, $1$, $2$, etc.`, `La variable $n$ part de $0$ et la boucle tourne tant que $n \\leqslant ${n}$ : compte les valeurs $0$, $1$, $2$, etc.`][forme],
              solution: `${['', `« range($${n}$) » répète la boucle $${n}$ fois.`, `La boucle tourne pour $n = 0$, $1$, etc., jusqu'à $${n - 1}$ : cela fait $${n}$ tours.`, `La boucle tourne pour $n = 0$, $1$, etc., jusqu'à $${n}$ compris : cela fait $${n + 1}$ tours.`][forme]}\n\nÀ chaque tour, $u$ varie de $${r}$. On calcule donc un terme d'une suite arithmétique :\n$$${A} + ${tours} \\times ${par(r)} = ${v}$$\n\nLe programme affiche $${v}$.`,
              fautes: [{ a: [String(v - r), String(v + r)], m: 'Compte de nouveau les tours de boucle : quelle est la première valeur du compteur ? Et la dernière ?' }, { a: String(tours * r), m: 'Tu as oublié la valeur de $u$ avant la boucle.' }, { a: [String(n), String(n + 1)], m: 'C\'est un nombre de tours. Le programme affiche la variable $u$.' }, { a: String(A + r), m: 'C\'est la valeur de $u$ après un seul tour de boucle.' }, { a: String(A - tours * r), m: 'Relis la ligne qui change $u$ : ajoute-t-elle ou retire-t-elle ?' }]
            });
          }
        ],
        3: [
          () => { // étape d'un motif, avec un nombre de carreaux donné
            const [M, n, reste] = cherche(() => { const m = motif(); return [m, rnd(12, 40), rnd(0, m.r - 1)]; }, ([m, k, s]) => m.c0 + s >= m.r && m.c0 + s < 2 * m.r && k !== 20), { r, u1, c0 } = M, stock = c0 + r * n + reste;
            return exo({
              title: 'Jusqu\'à quelle étape du motif ?', skill: 'Retrouver un rang à partir d\'une valeur',
              statement: `Voici les trois premières étapes d'un motif ${M.forme}. On continue toujours de la même façon.${M.dessin}On a $${stock}$ carreaux de couleur. Quelle est la plus grande étape que l'on peut construire en entier ?\n\n*Écrire le numéro de l'étape.*`, answer: String(n),
              hint1: 'Écris le nombre de carreaux de l\'étape $n$. Attention, le motif commence à l\'étape $1$.', hint2: `L'étape $n$ demande $${u1} + ${r}(n - 1)$ carreaux. Ce nombre ne doit pas dépasser $${stock}$.`,
              solution: `On ajoute $${r}$ carreaux à chaque étape, à partir de $${u1}$. L'étape $n$ demande donc $${u1} + ${r}(n - 1) = ${r}n ${plus(c0)}$ carreaux.\n\nOn résout $${r}n ${plus(c0)} \\leqslant ${stock}$ :\n$$n \\leqslant ${frac(stock - c0, r)}$$\n\n${(stock - c0) % r ? `Or $${r} \\times ${n} = ${r * n}$ et $${r} \\times ${n + 1} = ${r * (n + 1)}$, donc le plus grand entier possible est $${n}$.` : `Ce quotient vaut $${n}$.`}\n\nL'étape $${n}$ demande $${c0 + r * n}$ carreaux, et la suivante $${c0 + r * (n + 1)}$ : on s'arrête à l'étape $${n}$.`,
              fautes: trie(String(n), [{ a: String(n - 1), m: `As-tu compté combien de fois on ajoute $${r}$ carreaux ? Ce n'est pas encore le numéro de l'étape : la première porte le numéro $1$.` }, { a: [String(Math.floor(stock / r)), rep(R(stock / r, 2)), rep(R(stock / r, 1))], m: `Tu as divisé tout le stock par $${r}$. L'étape $1$ a déjà $${u1}$ carreaux.` }, { a: [String(Math.floor(stock / u1))], m: 'Tu as divisé par le nombre de carreaux de l\'étape $1$. Ce n\'est pas ce qu\'on ajoute à chaque étape.' }, { a: String(stock - (c0 + r * n)), m: 'C\'est le nombre de carreaux qui restent. On demande le numéro de l\'étape.' }])
            });
          },
          () => { // compléter la condition d'une boucle
            const monte = Math.random() < 0.5, strict = Math.random() < 0.5, k = rnd(6, 20);
            const [u0, r, phrase, but] = pick(monte ? [
              () => { const a = 5 * rnd(8, 24), h = rnd(4, 9), S = a + h * k; return [a, h, `Un club compte $${a}$ adhérents et en gagne $${h}$ par mois.`, strict ? `l'effectif **dépasse** $${S}$` : `l'effectif **atteint au moins** $${S}$`]; },
              () => { const a = 10 * rnd(5, 20), h = 5 * rnd(3, 9), S = a + h * k; return [a, h, `Un livret contient $${a}$ €. On y verse $${h}$ € par mois.`, strict ? `on a **plus de** $${nb(S)}$ €` : `on a **au moins** $${nb(S)}$ €`]; }
            ] : [
              () => { const h = 5 * rnd(4, 9), S = 50 * rnd(2, 6), a = S + h * k; return [a, h, `Une cuve contient $${nb(a)}$ L d'eau. On en prélève $${h}$ L par jour.`, strict ? `il reste **moins de** $${S}$ L` : `il reste **$${S}$ L ou moins**`]; },
              () => { const h = rnd(3, 9), S = 10 * rnd(2, 9), a = S + h * k; return [a, h, `Un magasin a $${a}$ sacs en stock. Il en vend $${h}$ par jour.`, strict ? `il reste **moins de** $${S}$ sacs` : `il reste **$${S}$ sacs ou moins**`]; }
            ])(), S = monte ? u0 + r * k : u0 - r * k, unite = /mois/.test(phrase) ? 'mois' : 'jours';
            const W = (op) => `while u ${op} ${S}:`, [bon, limite, contre, contre2] = monte ? (strict ? ['<=', '<', '>', '>='] : ['<', '<=', '>=', '>']) : (strict ? ['>=', '>', '<', '<='] : ['>', '>=', '<=', '<']);
            const depart = `Avant la boucle, u vaut $${u0}$. Avec cette condition, la boucle démarre-t-elle ?`;
            return qcm({
              title: 'Compléter la boucle d\'un seuil', skill: 'Écrire une boucle de recherche de seuil',
              statement: `${phrase} Le programme doit afficher le nombre de ${unite} au bout duquel ${but}.${programme([`u = ${u0}`, 'n = 0', 'while ... :', `    u = u ${monte ? '+' : '-'} ${r}`, '    n = n + 1', 'print(n)'], 'python')}Quelle ligne faut-il écrire à la place de la troisième ?`,
              bon: W(bon), faux: melange([[W(limite), `Que se passe-t-il quand u vaut exactement $${nb(S)}$ ? La boucle doit-elle continuer ou s'arrêter ?`], [W(contre), depart], [W(contre2), depart]]),
              hint1: '« while » veut dire « tant que ». La boucle continue-t-elle quand le but est atteint, ou quand il ne l\'est pas encore ?', hint2: `Regarde le cas où u vaut exactement $${nb(S)}$ : le but est-il atteint ?`,
              solution: `La boucle tourne **tant que** le but n'est pas atteint.\n\nQuand u vaut exactement $${nb(S)}$, le but ${strict ? 'n\'est pas encore atteint : la boucle doit continuer, donc l\'égalité est permise dans la condition' : 'est atteint : la boucle doit s\'arrêter, donc l\'égalité n\'est pas permise dans la condition'}.\n\nOn écrit donc « ${W(bon)} ». Le programme affiche alors $${strict ? k + 1 : k}$.`
            });
          },
          () => { // deux offres sur un graphique
            const [lieu, unit, un, [a1, a2, b, py]] = pick([
              ['Une salle d\'escalade', 'séances', 'séance', pick([[10, 5, 20, 10], [10, 5, 30, 10], [10, 5, 40, 10], [15, 5, 40, 10], [15, 5, 60, 10]])],
              ['Un loueur de vélos', 'jours', 'jour', pick([[20, 10, 40, 20], [20, 10, 60, 20], [20, 10, 80, 20], [10, 5, 20, 10], [10, 5, 40, 10]])],
              ['Une école de musique', 'cours', 'cours', pick([[30, 10, 80, 20], [30, 20, 40, 20], [30, 20, 60, 20], [20, 10, 60, 20]])],
              ['Un cinéma', 'séances', 'séance', pick([[10, 0, 50, 10], [10, 0, 60, 10], [10, 0, 70, 10], [10, 5, 30, 10]])]
            ]), [N1, N2] = tire(['Zen', 'Libre', 'Malin', 'Duo', 'Maxi'], 2), f = (x) => a1 * x, g = (x) => a2 * x + b, noeud = (y) => y % py === 0;
            const X = [2, 3, 4, 5, 6, 7, 8, 9, 10], eco = X.filter((x) => noeud(f(x)) && noeud(g(x)) && Math.abs(f(x) - g(x)) > py && ![f(x), g(x), b].includes(Math.abs(f(x) - g(x))));
            const budgets = a2 === 0 ? [] : X.map(f).filter((B) => noeud(B) && Number.isInteger((B - b) / a2) && (B - b) / a2 >= 1 && (B - b) / a2 <= 10 && (B - b) / a2 !== B / a1);
            const dessin = graphe({ ymax: Math.max(f(10), g(10)), py, nx: '', ny: 'coût (€)', D: [{ a: a1, b: 0, c: C.orange, d: '9 4', nom: N1 }, { a: a2, b, c: C.bleu, nom: N2 }],
              dit: `Coût en euros selon le nombre de ${unit}, de 0 à 10. Une graduation vaut 1 sur l'axe horizontal et ${py} sur l'axe vertical. Droite ${N1}, en pointillés : elle passe par (0 ; 0) et (10 ; ${f(10)}). Droite ${N2}, en trait plein : elle passe par (0 ; ${b}) et (10 ; ${g(10)}).` });
            const base = { title: 'Choisir une offre sur un graphique', skill: 'Comparer deux offres par lecture graphique' }, debut = `${lieu} propose deux offres, ${N1} et ${N2}. Le graphique donne le coût selon le nombre de ${unit}.${dessin}`;
            if (budgets.length && Math.random() < 0.5) {
              const B = pick(budgets), x1 = B / a1, x2 = (B - b) / a2, v = Math.max(x1, x2), w = Math.min(x1, x2);
              return exo({ ...base, statement: `${debut}Avec un budget de $${B}$ €, combien de ${unit} peut-on avoir au plus, en choisissant bien l'offre ?`, answer: String(v),
                hint1: 'Le budget se lit sur l\'axe vertical. Le nombre cherché se lit sur l\'axe horizontal.', hint2: `Suis la ligne horizontale $${B}$ : elle coupe les deux droites. Lis les deux nombres.`,
                solution: `On suit la ligne horizontale $${B}$. Elle coupe la droite ${N1} pour $${x1}$ ${pl(x1, un, unit)}, et la droite ${N2} pour $${x2}$ ${pl(x2, un, unit)}.\n\nL'offre ${x1 > x2 ? N1 : N2} est la plus intéressante : on peut avoir $${v}$ ${unit}.`,
                fautes: trie(String(v), [{ a: String(w), m: `La ligne horizontale $${B}$ coupe les deux droites. As-tu lu les deux nombres avant de choisir ?` }, { a: [String(f(v)), String(g(v)), String(B)], m: `C'est un coût en euros. On demande un nombre de ${unit}.` }, { a: rep(R(b / (a1 - a2), 2)), m: 'C\'est le point où les deux droites se coupent. Pars plutôt du budget, sur l\'axe vertical.' }]) });
            }
            const x = pick(eco), v = Math.abs(f(x) - g(x)), mieux = f(x) < g(x) ? N1 : N2;
            return exo({ ...base, statement: `${debut}Pour $${x}$ ${unit}, combien d'euros économise-t-on en choisissant l'offre la moins chère plutôt que l'autre ?`, answer: String(v),
              hint1: `Repère $${x}$ sur l'axe horizontal, puis lis le coût des deux offres.`, hint2: `Une graduation de l'axe vertical vaut $${py}$ €. Lis les deux coûts, puis calcule leur écart.`,
              solution: `Pour $${x}$ ${unit}, on lit $${f(x)}$ € sur la droite ${N1} et $${g(x)}$ € sur la droite ${N2}.\n\nL'offre ${mieux} est la moins chère. L'économie est de $${Math.max(f(x), g(x))} - ${Math.min(f(x), g(x))} = ${v}$ €.`,
              fautes: trie(String(v), [{ a: [String(f(x)), String(g(x))], m: 'C\'est le coût d\'une des deux offres. L\'économie est l\'écart entre les deux coûts.' }, { a: String(v / py), m: 'Tu as compté les graduations. Combien d\'euros vaut une graduation de l\'axe vertical ?' }, { a: String(f(x) + g(x)), m: 'Tu as additionné les deux coûts. On ne choisit qu\'une offre.' }, { a: String(b), m: 'C\'est l\'écart entre les deux offres au départ, pour $0$ sur l\'axe horizontal.' }]) });
          },
          () => { // variation d'une grandeur affine
            const inverse = Math.random() < 0.5, [intro, a, b, h, direct, retour, uy, ux] = cherche(() => pick([
              () => [(e) => `Pour passer d'une température en degrés Celsius à une température en degrés Fahrenheit, on utilise la fonction $f$ définie par $f(x) = ${e}$.`, 1.8, 32, pick([15, 20, 25]), (x) => `Entre janvier et juillet, la température moyenne d'une ville augmente de $${x}$ °C. De combien de degrés Fahrenheit augmente-t-elle ?`, (y) => `Entre janvier et juillet, la température moyenne d'une ville augmente de $${y}$ °F. De combien de degrés Celsius augmente-t-elle ?`, '°F', '°C'],
              () => [(e) => `Le prix d'une course de taxi, en euros, est $f(x) = ${e}$, où $x$ est la distance en km.`, pick([1.5, 1.8, 2, 2.5]), rnd(3, 5), rnd(4, 14), (x) => `Une course est plus longue qu'une autre de $${x}$ km. Combien d'euros coûte-t-elle de plus ?`, (y) => `Une course coûte $${y}$ € de plus qu'une autre. De combien de kilomètres est-elle plus longue ?`, '€', 'km'],
              () => [(e) => `La température de l'air, en °C, à $x$ km d'altitude est $f(x) = ${e}$.`, -6.5, pick([12, 15, 18, 20]), pick([2, 3, 4]), (x) => `Un ballon-sonde monte de $${x}$ km. De combien de degrés la température **baisse**-t-elle autour de lui ?`, (y) => `Un ballon-sonde monte, et la température **baisse** de $${y}$ °C autour de lui. De combien de kilomètres est-il monté ?`, '°C', 'km'],
              () => [(e) => `Sous l'eau, la pression, en bars, à $x$ mètres de profondeur est $f(x) = ${e}$.`, 0.1, 1, pick([5, 8, 12, 15, 18, 20]), (x) => `Un plongeur descend de $${x}$ mètres. De combien de bars la pression augmente-t-elle ?`, (y) => `Un plongeur descend, et la pression augmente de $${y}$ ${lu(y) < 2 ? 'bar' : 'bars'}. De combien de mètres est-il descendu ?`, 'bars', 'mètres']
            ])(), (z) => Math.abs(R(Math.abs(z[1]) * z[3]) - z[2]) !== z[3] && R(Math.abs(z[1]) * z[3]) !== z[2]), d = R(Math.abs(a) * h), c = nb(Math.abs(a)), base = { title: 'Variation d\'une grandeur affine', skill: 'Relier variation et coefficient directeur' }, debut = intro(poly([a, b]));
            const phrase = `Quand $x$ augmente de $1$, $f(x)$ ${a > 0 ? 'augmente' : 'diminue'} de $${c}$. L'ordonnée à l'origine $${b}$ n'intervient pas dans une variation.`;
            if (inverse) return exo({ ...base, statement: `${debut}\n\n${retour(nb(d))}`, answer: rep(h),
              hint1: 'On connaît une variation, pas une valeur de la fonction. Quel nombre donne la variation pour une unité ?', hint2: `Pour $1$ de plus en $x$, $f(x)$ ${a > 0 ? 'augmente' : 'diminue'} de $${c}$. Combien de fois faut-il cette variation ?`,
              solution: `${phrase}\n\nOn cherche combien de fois $${c}$ est contenu dans $${nb(d)}$ :\n$$${nb(d)} \\div ${c} = ${h}$$\n\nLa réponse est $${h}$ ${ux}.`,
              fautes: trie(rep(h), [{ a: [R((d - b) / a, 1), R((d - b) / a, 2), R((d + b) / Math.abs(a), 1), R((d + b) / Math.abs(a), 2)].map((x) => rep(x)), m: `Tu as résolu une équation avec $f(x)$. Or $${nb(d)}$ n'est pas une valeur de $f$ : c'est une variation.` }, { a: rep(R(d * Math.abs(a))), m: `Tu as multiplié par $${c}$. Ce nombre donne la variation de $f(x)$ quand $x$ augmente de $1$ : dans quel sens faut-il calculer ?` }, { a: rep(R(d - b)), m: `Le nombre $${b}$ est la valeur de $f$ pour $x = 0$. Il ne sert pas pour une variation.` }]) });
            return exo({ ...base, statement: `${debut}\n\n${direct(h)}`, answer: rep(d),
              hint1: 'On demande une variation, pas une valeur de la fonction. Quel nombre donne la variation pour une unité ?', hint2: `Pour $1$ de plus en $x$, $f(x)$ ${a > 0 ? 'augmente' : 'diminue'} de $${c}$. Et pour $${h}$ de plus ?`,
              solution: `${phrase}\n\nPour $${h}$ de plus :\n$$${c} \\times ${h} = ${nb(d)}$$\n\nLa réponse est $${nb(d)}$ ${uy === 'bars' && d < 2 ? 'bar' : uy}.`,
              fautes: trie(rep(d), [{ a: [rep(R(a * h + b)), rep(R(d + b))], m: `Tu as calculé avec l'ordonnée à l'origine, comme pour une valeur de $f$. Ici, on demande seulement de combien $f(x)$ change.` }, { a: rep(h), m: 'C\'est la variation de $x$. On demande celle de $f(x)$.' }, { a: rep(h + b), m: `Le nombre $${b}$ est la valeur de $f$ pour $x = 0$. Il ne sert pas pour une variation.` }, { a: rep(Math.abs(a)), m: 'C\'est la variation pour une seule unité.' }, { a: rep(R(h / Math.abs(a), 2)), m: `Tu as divisé par $${c}$. Ce nombre donne la variation de $f(x)$ quand $x$ augmente de $1$.` }]) });
          }
        ],
        4: [
          () => { // impôt par tranches
            const L1 = 1000 * rnd(9, 13), L2 = 1000 * pick([26, 27, 28, 29, 31, 32]), t1 = pick([8, 10, 11, 12]), t2 = pick([25, 28, 30]), pc = (x) => `$${x}\\,\\%$`, n = prenom(), dec = (x) => nb(x / 100);
            const bareme = tableau([['Partie du revenu', 'Taux'], [`jusqu'à $${nb(L1)}$ €`, pc(0)], [`de $${nb(L1)}$ € à $${nb(L2)}$ €`, pc(t1)], [`au-delà de $${nb(L2)}$ €`, pc(t2)]]);
            const base = { title: 'Un impôt par tranches', skill: 'Utiliser une fonction affine par morceaux' }, debut = `Voici le barème, simplifié, d'un impôt sur le revenu annuel. Chaque taux ne s'applique qu'à la partie du revenu située dans sa tranche.\n${bareme}\n\n`;
            const e1 = (L2 - L1) * t1 / 100;
            if (Math.random() < 0.5) {
              const Rv = L2 + 1000 * rnd(2, 14), e2 = (Rv - L2) * t2 / 100, v = e1 + e2;
              return exo({ ...base, statement: `${debut}Le revenu annuel ${n.de} est de $${nb(Rv)}$ €. Quel est le montant de son impôt, en euros ?`, answer: String(v),
                hint1: 'Découpe le revenu en trois parties, une par tranche. Quel taux s\'applique à chaque partie ?', hint2: `La deuxième tranche contient $${nb(L2)} - ${nb(L1)} = ${nb(L2 - L1)}$ €. Combien d'euros restent dans la troisième ?`,
                solution: `Première tranche : on ne paie rien.\n\nDeuxième tranche : elle contient $${nb(L2 - L1)}$ €, donc $${dec(t1)} \\times ${nb(L2 - L1)} = ${nb(e1)}$ €.\n\nTroisième tranche : elle contient $${nb(Rv)} - ${nb(L2)} = ${nb(Rv - L2)}$ €, donc $${dec(t2)} \\times ${nb(Rv - L2)} = ${nb(e2)}$ €.\n\nL'impôt est de $${nb(e1)} + ${nb(e2)} = ${nb(v)}$ €.`,
                fautes: trie(String(v), [{ a: rep(Rv * t2 / 100), m: `Tu as appliqué $${t2}\\,\\%$ à tout le revenu. Ce taux ne concerne que la partie au-delà de $${nb(L2)}$ €.` }, { a: rep((Rv - L1) * t2 / 100), m: 'Tu as appliqué un seul taux à toute la partie imposable. Elle est à cheval sur deux tranches.' }, { a: [rep(e2), rep(e1)], m: 'C\'est l\'impôt d\'une seule tranche. Le revenu en traverse plusieurs.' }, { a: rep(L2 * t1 / 100 + e2), m: `Tu as appliqué $${t1}\\,\\%$ dès le premier euro. À partir de quel montant ce taux s'applique-t-il ?` }, { a: rep(L2 * t1 / 100 + Rv * t2 / 100), m: 'Tu as appliqué chaque taux depuis le premier euro. Chaque taux ne porte que sur sa tranche.' }, { a: rep(e1 + Rv * t2 / 100), m: `Tu as appliqué $${t2}\\,\\%$ à tout le revenu, en plus de la deuxième tranche. Quelle partie dépasse $${nb(L2)}$ € ?` }]) });
            }
            const [d1, d2] = cherche(() => [100 * rnd(2, 12), 100 * rnd(2, 12)], ([x, y]) => x !== y), i1 = d1 * t1 / 100, i2 = d2 * t2 / 100, v = d1 + d2 - i1 - i2;
            return exo({ ...base, statement: `${debut}Grâce à une augmentation, le revenu annuel ${n.de} passe de $${nb(L2 - d1)}$ € à $${nb(L2 + d2)}$ €. De combien d'euros augmente la somme qui lui reste après l'impôt ?`, answer: rep(v),
              hint1: 'L\'impôt sur les euros déjà gagnés ne change pas. Dans quelles tranches tombent les euros en plus ?', hint2: `Jusqu'à $${nb(L2)}$ €, il y a $${nb(d1)}$ € en plus, taxés à $${t1}\\,\\%$. Le reste est taxé à $${t2}\\,\\%$.`,
              solution: `Les $${nb(d1 + d2)}$ € en plus se répartissent sur deux tranches.\n\n• $${nb(L2)} - ${nb(L2 - d1)} = ${nb(d1)}$ € sont taxés à $${t1}\\,\\%$, soit $${nb(i1)}$ € d'impôt.\n• $${nb(L2 + d2)} - ${nb(L2)} = ${nb(d2)}$ € sont taxés à $${t2}\\,\\%$, soit $${nb(i2)}$ € d'impôt.\n\nIl reste $${nb(d1 + d2)} - ${nb(i1)} - ${nb(i2)} = ${nb(v)}$ € de plus. Le taux de $${t2}\\,\\%$ ne touche que les euros au-delà de $${nb(L2)}$ € : changer de tranche ne fait pas perdre d'argent.`,
              fautes: trie(rep(v), [{ a: rep(d1 + d2), m: 'C\'est la hausse du revenu avant impôt. Une partie de ces euros est taxée.' }, { a: rep(i1 + i2), m: 'C\'est la hausse de l\'impôt. On demande la somme qui reste en plus.' }, { a: rep((d1 + d2) * (100 - t2) / 100), m: `Tu as taxé tous les euros en plus à $${t2}\\,\\%$. Une partie d'entre eux est encore dans la tranche du dessous.` }, { a: rep((d1 + d2) * (100 - t1) / 100), m: `Tu as taxé tous les euros en plus à $${t1}\\,\\%$. Une partie d'entre eux dépasse $${nb(L2)}$ €.` },
                { a: [rep(R((L2 + d2) * (100 - t2) / 100 - (L2 - d1) * (100 - t1) / 100)), rep(Math.abs(R((L2 + d2) * (100 - t2) / 100 - (L2 - d1) * (100 - t1) / 100)))], m: 'Tu as appliqué un seul taux à tout le revenu, avant et après. Chaque taux ne porte que sur sa tranche.' }]) });
          },
          () => { // prix d'équilibre
            const [prod, p0, k, O, a, c] = cherche(() => { const [x, y] = pick([['de miel', rnd(7, 10)], ['de fraises', rnd(3, 5)], ['de fromage de chèvre', rnd(11, 15)], ['de noix', rnd(4, 6)]]); return [x, y, rnd(2, 5), rnd(4, 16) * 5, rnd(4, 14), rnd(3, 12)]; }, ([, y, z, q, m, n]) => m !== n && q + m * z !== y + z && z !== y && q + (m + n) * z <= 220 && Math.abs((m + n) * z / m - y - z) > 0.05 && Math.abs((m + n) * z / n - y - z) > 0.05), D = O + (a + c) * k, p = p0 + k, q = O + a * k, ecart = D - O;
            const base = { title: 'Prix d\'équilibre', skill: 'Trouver le point commun de deux fonctions affines' }, quantite = Math.random() < 0.5;
            return exo({ ...base, statement: `Sur un marché, à $${p0}$ € le kilo ${prod}, les producteurs proposent $${O}$ kg par semaine, mais les clients en demandent $${D}$ kg.\n\nChaque fois que le prix du kilo augmente de $1$ €, les producteurs proposent $${a}$ kg de plus et les clients demandent $${c}$ kg de moins.\n\n${quantite ? 'On fixe le prix pour lequel l\'offre est égale à la demande. Combien de kilos sont alors vendus par semaine ?' : 'Pour quel prix du kilo, en euros, l\'offre est-elle égale à la demande ?'}`, answer: String(quantite ? q : p),
              hint1: 'Compare l\'offre et la demande au départ. Que devient cet écart quand le prix augmente de $1$ € ?', hint2: `L'écart est de $${D} - ${O} = ${ecart}$ kg. Il diminue de $${a} + ${c} = ${a + c}$ kg par euro de hausse.`,
              solution: `Au départ, l'écart entre la demande et l'offre est de $${D} - ${O} = ${ecart}$ kg.\n\nPour $1$ € de plus, l'offre augmente de $${a}$ kg et la demande baisse de $${c}$ kg : l'écart diminue de $${a + c}$ kg. Il faut donc une hausse de $${ecart} \\div ${a + c} = ${k}$ €.\n\nLe prix d'équilibre est $${p0} + ${k} = ${p}$ € le kilo. L'offre vaut alors $${O} + ${a} \\times ${k} = ${q}$ kg, et la demande $${D} - ${c} \\times ${k} = ${q}$ kg.${quantite ? `\n\nOn vend $${q}$ kg par semaine.` : ''}`,
              fautes: trie(String(quantite ? q : p), quantite ? [{ a: String(p), m: 'C\'est le prix d\'équilibre, en euros. On demande la quantité vendue.' }, { a: String(k), m: 'C\'est la hausse du prix, en euros. On demande une quantité.' }, { a: rep((O + D) / 2), m: 'Tu as pris le milieu entre l\'offre et la demande. Elles ne varient pas à la même vitesse.' }, { a: String(a * k), m: 'C\'est la hausse de l\'offre. Il manque la quantité proposée au départ.' }, { a: [String(O + a * p), String(D - c * p)], m: `Tu as compté la variation pour $${p}$ € de hausse. Le prix part de $${p0}$ €, pas de $0$ €.` }]
                : [{ a: String(k), m: 'C\'est la hausse du prix. On demande le prix du kilo.' }, { a: String(q), m: 'C\'est la quantité vendue à l\'équilibre. On demande le prix.' }, { a: [rep(R(ecart / a, 1)), rep(R(ecart / c, 1)), rep(R(p0 + ecart / a, 1)), rep(R(p0 + ecart / c, 1)), rep(R(p0 + ecart / a, 2)), rep(R(p0 + ecart / c, 2))], m: 'Tu n\'as fait varier qu\'une seule des deux quantités. L\'offre et la demande changent toutes les deux.' }, { a: [rep(R(p0 + ecart / Math.abs(a - c), 1)), rep(R(p0 + ecart / Math.abs(a - c), 2))], m: 'L\'offre monte et la demande descend. Quand le prix augmente de $1$ €, de combien l\'écart diminue-t-il ?' }]) });
          },
          () => { // intérêts simples
            const [K, t, p, h] = cherche(() => [100 * rnd(5, 40), pick([1.5, 2, 2.5, 3, 4]), rnd(2, 4), rnd(3, 6)], ([x, y, z, w]) => Number.isInteger(x * y / 100) && !(x === 800 && y === 3) && z !== w), I = K * t / 100, n = p + h, V1 = K + p * I, V2 = K + n * I, taux = Math.random() < 0.5, nom = prenom();
            return exo({
              title: 'Un placement à intérêts simples', skill: 'Retrouver les données d\'un modèle linéaire',
              statement: `${nom.nom} place une somme à intérêts simples : chaque année, on ajoute les mêmes intérêts, calculés sur la somme de départ. Le compte contient $${nb(V1)}$ € au bout de $${p}$ ans et $${nb(V2)}$ € au bout de $${n}$ ans.\n\n${taux ? 'Quel est le taux d\'intérêt annuel, en % ?' : 'Quelle somme a été placée au départ, en euros ?'}`, answer: rep(taux ? t : K),
              hint1: 'Les intérêts d\'une année sont la raison d\'une suite arithmétique. Comment la trouver avec ces deux valeurs ?', hint2: `En $${n} - ${p} = ${h}$ ans, le compte a gagné $${nb(V2)} - ${nb(V1)} = ${nb(h * I)}$ €.`,
              solution: `En $${h}$ ans, le compte gagne $${nb(V2)} - ${nb(V1)} = ${nb(h * I)}$ €. Il gagne donc $${nb(h * I)} \\div ${h} = ${nb(I)}$ € par an.\n\nLa somme de départ est $${nb(V1)} - ${p} \\times ${nb(I)} = ${nb(K)}$ €.${taux ? `\n\nLe taux compare les intérêts d'une année à la somme de départ : $\\dfrac{${nb(I)}}{${nb(K)}} = ${nb(t / 100)} = ${nb(t)}\\,\\%$.` : ''}`,
              fautes: trie(rep(taux ? t : K), taux ? [{ a: String(I), m: 'Ce sont les intérêts d\'une année, en euros. Compare-les à la somme de départ pour obtenir un taux.' }, { a: [1, 2].flatMap((d) => [rep(R(100 * I / V1, d)), rep(R(100 * I / V2, d))]), m: 'Tu as comparé les intérêts à une somme qui en contient déjà. Ils sont calculés sur la somme de départ.' }, { a: [1, 2].flatMap((d) => [rep(R(100 * h * I / V1, d)), rep(R(100 * h * I / K, d))]), m: `C'est la hausse sur $${h}$ ans. On demande un taux annuel.` }, { a: rep(t / 100), m: 'C\'est l\'écriture décimale du taux. La réponse est demandée en %.' }, { a: String(K), m: 'C\'est la somme de départ, en euros. On demande un taux.' }]
                : [{ a: String(V1 - I), m: 'Tu n\'as retiré les intérêts que d\'une année. Combien d\'années se sont écoulées depuis le départ ?' }, { a: String(V1 - h * I), m: `Tu as retiré les intérêts de $${h}$ ans. Combien d'années séparent le départ de la première valeur donnée ?` }, { a: String(I), m: 'Ce sont les intérêts d\'une année. On demande la somme de départ.' }, { a: [1, 2, 3].map((d) => rep(R(V1 / p, d - 1))), m: 'Tu as divisé une valeur par le nombre d\'années. La somme sur le compte n\'est pas proportionnelle à la durée.' }])
            });
          },
          () => { // raisonnement à remettre dans l'ordre
            const v = rnd(1, 3), a = rnd(2, 9), b = rnd(-9, 9, [0]), titre = 'Un raisonnement à reconstituer', competence = 'Rédiger un raisonnement sur une suite arithmétique';
            if (v === 1) { const s = pick([1, -1]) * a; return ordre({ titre, competence, sujet: `On veut démontrer que la suite $u$ définie pour tout entier naturel $n$ par $u(n) = ${poly([s, b], 'n')}$ est arithmétique.`, etapes: [
              `Pour tout entier naturel $n$, on remplace $n$ par $n + 1$ : $u(n+1) = ${s}(n + 1) ${plus(b)}$.`, `On développe cette expression : $u(n+1) = ${poly([s, s + b], 'n')}$.`, `On soustrait $u(n)$ de l'expression développée : $u(n+1) - u(n) = ${s}$.`, 'Cet écart ne dépend pas de $n$ : on passe toujours d\'un terme au suivant en ajoutant le même nombre.', `Donc la suite $u$ est arithmétique, de raison $${s}$.`],
            retenir: 'Pour montrer qu\'une suite est arithmétique, on montre que l\'écart $u(n+1) - u(n)$ est le même pour tout $n$.', indice: 'On exprime d\'abord $u(n+1)$. Que cherche-t-on à comparer ensuite ?', redaction: true }); }
            if (v === 2) { const r = pick([1, -1]) * a, p = rnd(2, 5), h = rnd(3, 6), A = b + p * r, B = A + h * r; return ordre({ titre, competence, sujet: `La suite $u$ est arithmétique, avec $u(${p}) = ${A}$ et $u(${p + h}) = ${B}$. On veut exprimer $u(n)$ en fonction de $n$.`, etapes: [
              `De $u(${p})$ à $u(${p + h})$, il y a $${h}$ étapes, donc $${h}r = ${B} - ${par(A)}$.`, `On effectue la soustraction, puis on divise par $${h}$ : $r = ${r}$.`, `Avec cette raison, on obtient $u(0) = ${A} - ${p} \\times ${par(r)}$ car on remonte de $u(${p})$ au premier terme.`, `On calcule : $u(0) = ${b}$.`, `On connaît enfin le premier terme et la raison, donc $u(n) = ${b} ${plus(r)}n$.`],
            retenir: 'On cherche la raison, puis le premier terme, puis l\'expression de $u(n)$.', indice: 'Pour écrire $u(n)$, il faut connaître la raison et le premier terme. Lequel des deux trouve-t-on d\'abord ?', redaction: true }); }
            const [u0, r, S] = cherche(() => [100 * rnd(5, 20), 5 * rnd(5, 14), 100 * rnd(14, 34)], ([x, y, z]) => z - x > 5 * y && z - x < 25 * y && (z - x) % y !== 0), n = Math.floor((S - u0) / r) + 1;
            const [qui, un] = pick([['Une bibliothèque compte', 'abonnés'], ['Une ville compte', 'arbres'], ['Un réseau compte', 'bornes de recharge'], ['Un club compte', 'licenciés']]);
            return ordre({ titre, competence, sujet: `${qui} $${nb(u0)}$ ${un} en 2026, et $${r}$ de plus chaque année. On cherche en quelle année on dépassera $${nb(S)}$ ${un}.`, etapes: [
              `On note $n$ le nombre d'années après 2026. L'effectif est $u(n) = ${nb(u0)} + ${r}n$.`, `On traduit la question par une inéquation : $${nb(u0)} + ${r}n > ${nb(S)}$.`, `On soustrait $${nb(u0)}$, puis on divise par $${r}$ : $n > \\dfrac{${nb(S - u0)}}{${r}}$.`, `Comme $${r} \\times ${n - 1} = ${nb(r * (n - 1))}$ et $${r} \\times ${n} = ${nb(r * n)}$, le plus petit entier qui convient est $${n}$.`, `On traduit ce rang en année : $2026 + ${n} = ${2026 + n}$.`],
            retenir: 'On modélise, on résout l\'inéquation, on prend le plus petit entier qui convient, puis on répond à la question posée.', indice: 'Avant de résoudre une inéquation, il faut l\'avoir écrite. Et avant de l\'écrire, il faut une expression de l\'effectif.', redaction: true });
          },
          () => { // trois formules
            const [a1, a2, b, F, x0, x1] = cherche(() => { const p = rnd(9, 14), q = rnd(4, 7), c = 5 * rnd(6, 14), f = 10 * rnd(12, 28); return [p, q, c, f, c / (p - q), (f - c) / q]; }, ([p, q, c, f, y, z]) => p > q && z - y > 4 && z > 10 && z < 40 && y > 4), v = Number.isInteger(x1) ? x1 - 1 : Math.floor(x1);
            const [lieu, unit] = pick([['Une salle de danse', 'cours'], ['Une piscine', 'entrées'], ['Un ciné-club', 'séances'], ['Un espace de travail partagé', 'journées']]), un = { cours: 'cours', entrées: 'entrée', séances: 'séance', journées: 'journée' }[unit], de = unit === 'entrées' ? 'd\'entrées' : `de ${unit}`, unf = unit === 'cours' ? 'un' : 'une';
            return exo({
              title: 'Trois formules', skill: 'Comparer trois modèles linéaires',
              statement: `${lieu} propose trois formules pour l'année.\n\n• Ticket : $${a1}$ € ${unf === 'un' ? 'le' : unit === 'entrées' ? 'l\'' : 'la'} ${un}.\n• Carte : $${b}$ €, puis $${a2}$ € ${unf === 'un' ? 'le' : unit === 'entrées' ? 'l\'' : 'la'} ${un}.\n• Illimitée : $${F}$ €.\n\nQuel est le **plus grand** nombre ${de} pour lequel la formule Carte est strictement moins chère que chacune des deux autres ?`.replace(/l' /g, 'l\''), answer: String(v),
              hint1: 'La Carte a deux concurrentes. Laquelle devient plus intéressante quand le nombre augmente beaucoup ?', hint2: `Pour $x$ ${unit}, la Carte coûte $${a2}x + ${b}$ €. Compare ce coût à $${F}$ €, puis contrôle avec le Ticket.`,
              solution: `Pour $x$ ${unit}, le Ticket coûte $${a1}x$ €, la Carte $${a2}x + ${b}$ € et l'Illimitée $${F}$ €.\n\nFace à l'Illimitée : $${a2}x + ${b} < ${F}$ donne $${a2}x < ${F - b}$. ${Number.isInteger(x1) ? `Pour $x = ${x1}$, les deux formules coûtent autant : il faut $x < ${x1}$.` : `Or $${a2} \\times ${v} = ${a2 * v}$ et $${a2} \\times ${v + 1} = ${a2 * (v + 1)}$, donc $x$ est au plus $${v}$.`}\n\nContrôle pour $${v}$ ${unit} : Ticket $${a1 * v}$ €, Carte $${a2 * v + b}$ €, Illimitée $${F}$ €. La Carte est bien la moins chère.\n\nLe plus grand nombre est $${v}$.`,
              fautes: trie(String(v), [...(Number.isInteger(x1) ? [{ a: String(x1), m: 'Pour ce nombre, la Carte et l\'Illimitée coûtent autant. On veut un coût strictement plus petit.' }] : [{ a: [rep(R(x1, 1)), rep(R(x1, 2))], m: `On demande un nombre entier ${de}. Que se passe-t-il pour les entiers voisins ?` }]),
                { a: [Math.floor(x0), Math.ceil(x0), Math.floor(x0) + 1].map(String), m: 'Tu as comparé la Carte et le Ticket : c\'est là que la Carte commence à être intéressante. Jusqu\'où le reste-t-elle ?' },
                { a: [Math.floor(F / a2), Math.floor(F / a2) - 1].map(String), m: `Tu as divisé $${F}$ par $${a2}$. Avec la Carte, on paie aussi $${b}$ € au départ.` },
                { a: [Math.floor(F / a1), Math.ceil(F / a1)].map(String), m: 'Tu as comparé le Ticket et l\'Illimitée. La question porte sur la formule Carte.' },
                { a: [v - 1, v + 1].map(String), m: 'Contrôle ta réponse : calcule les trois coûts pour ce nombre, puis pour le nombre suivant.' }])
            });
          },
          () => { // deux bougies
            const [H1, D1, H2, D2, t] = cherche(() => { const x = rnd(6, 14), y = rnd(3, 9), p = pick([1, 1.5, 1.5, 2, 2, 2.5]), q = pick([2, 2.5, 3, 3.5, 4, 4.5, 5]); return [p * x, x, q * y, y, (q * y - p * x) / (q - p)]; }, ([h, d, k, e, z]) => z >= 1 && Number.isInteger(2 * z) && z <= e - 0.5 && h >= 10 && h <= 24 && k <= 32 && d > e && Number.isInteger(h) && Number.isInteger(k) && z !== d - e && k - h !== z && z !== e && k * d !== 2 * h * e && 2 * h * z !== h * d && ![z, k - h, k * z / e].includes(h - h * z / d)), v1 = H1 / D1, v2 = H2 / D2, haut = R(H1 - v1 * t), hauteur = Math.random() < 0.5;
            const fautesT = [{ a: rep(H2 - H1), m: 'C\'est l\'écart de hauteur au départ, en centimètres. En une heure, de combien cet écart diminue-t-il ?' }, { a: [rep(R((H2 - H1) / v2, 1)), rep(R((H2 - H1) / v1, 1)), rep(R((H2 - H1) / v2, 2)), rep(R((H2 - H1) / v1, 2))], m: 'Tu n\'as utilisé que la vitesse d\'une seule bougie. Les deux raccourcissent en même temps.' }, { a: rep(R((H2 - H1) / (v1 + v2), 2)), m: 'Tu as additionné les deux vitesses. Les deux bougies raccourcissent dans le même sens : que devient l\'écart en une heure ?' }, { a: rep((D1 + D2) / 2), m: 'Tu as pris la durée moyenne. Cherche plutôt la hauteur de chaque bougie après $x$ heures.' }];
            return exo({
              title: 'Deux bougies', skill: 'Modéliser deux décroissances linéaires',
              statement: `On allume deux bougies au même moment. L'une, large, mesure $${H1}$ cm et brûle entièrement en $${D1}$ heures. L'autre, fine, mesure $${H2}$ cm et brûle entièrement en $${D2}$ heures. Chacune raccourcit à vitesse constante.\n\n${hauteur ? 'À un moment, elles ont la même hauteur. Quelle est cette hauteur, en cm ?' : 'Au bout de combien d\'heures ont-elles la même hauteur ?'}`, answer: rep(hauteur ? haut : t),
              hint1: 'De combien de centimètres chaque bougie raccourcit-elle en une heure ?', hint2: `La bougie large perd $${H1} \\div ${D1} = ${nb(v1)}$ cm par heure, et la fine $${H2} \\div ${D2} = ${nb(v2)}$ cm par heure.`,
              solution: `La bougie large perd $${H1} \\div ${D1} = ${nb(v1)}$ cm par heure, et la fine $${H2} \\div ${D2} = ${nb(v2)}$ cm par heure.\n\nAprès $x$ heures, leurs hauteurs sont $${H1} - ${v1 === 1 ? '' : nb(v1)}x$ et $${H2} - ${nb(v2)}x$. Elles sont égales quand :\n$$\\begin{aligned} ${H2} - ${nb(v2)}x &= ${H1} - ${v1 === 1 ? '' : nb(v1)}x \\\\ ${H2} - ${H1} &= ${v2 - v1 === 1 ? '' : nb(v2 - v1)}x \\\\ x &= ${nb(t)} \\end{aligned}$$\n\nElles ont la même hauteur au bout de $${nb(t)}$ h : elles mesurent alors $${H1} - ${nb(v1)} \\times ${nb(t)} = ${nb(haut)}$ cm.`,
              fautes: trie(rep(hauteur ? haut : t), hauteur ? [{ a: rep(t), m: 'C\'est la durée, en heures. On demande la hauteur des bougies à ce moment.' }, { a: rep((H1 + H2) / 2), m: 'Tu as pris la moyenne des deux hauteurs. Les bougies ne raccourcissent pas à la même vitesse.' }, { a: [rep(R(v1 * t)), rep(R(v2 * t))], m: 'C\'est la longueur brûlée par une bougie. On demande la hauteur qui reste.' }, { a: rep(H2 - H1), m: 'C\'est l\'écart de hauteur au départ. À partir de lui, cherche d\'abord au bout de combien de temps les hauteurs sont égales.' }] : fautesT)
            });
          }
        ]
      };
    }
  });
})();

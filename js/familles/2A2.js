/**
 * 2A2 (2nde, Variations et extremums d'une fonction) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/2A2.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, nb, txt, par, plus, poly, liste, rep, exo, qcm, multi, ordre, programme } = G.atelier;
  const { C, L, T, fig, polygone, fleche, repere } = G.atelierFigures;
  const { variations } = G.atelierTableaux;
  const va = Math.abs, min = (l) => Math.min(...l), max = (l) => Math.max(...l);
  const distincts = (l) => new Set(l).size === l.length;
  const SENS = (s) => (s > 0 ? 'croissante' : 'décroissante');

  // ---- Courbe à lire : un point de coordonnées entières par abscisse, monotone entre deux points
  const lis = (n) => {
    const a = n[0].x, y = n.map((p) => p.y), p = y.slice(1).map((v, i) => v - y[i]), m = y.map((_, i) => (i === 0 ? p[0] : i === p.length ? p[i - 1] : p[i - 1] * p[i] <= 0 ? 0 : 2 * p[i - 1] * p[i] / (p[i - 1] + p[i])));
    return (x) => { const i = Math.min(p.length - 1, Math.max(0, Math.floor(x - a))), t = x - a - i, u = 1 - t; return y[i] * (1 + 2 * t) * u * u + m[i] * t * u * u + y[i + 1] * t * t * (3 - 2 * t) - m[i + 1] * t * t * u; };
  };
  const courbe = (n) => {
    const y = n.map((p) => p.y), d = n[0], f = n[n.length - 1];
    return repere({
      x: [d.x - 1, f.x + 1], y: [Math.min(-1, min(y) - 1), Math.max(1, max(y) + 1)], pasX: 1, pasY: 1, courbes: [{ f: lis(n), nom: 'f', de: d.x, a: f.x }], points: [[d.x, d.y, '', C.bleu], [f.x, f.y, '', C.bleu]],
      dit: `Courbe de la fonction f, passant par les points ${liste(n.map((p) => `(${txt(p.x)} ; ${txt(p.y)})`))}.`
    });
  };
  /** Courbe sur un intervalle de longueur 7 à 9, avec « tours » changements de sens ; T : rangs des bornes et des changements */
  const nouvelle = (tours) => cherche(() => {
    const a = rnd(-6, -3), l = rnd(7, 9), y = [rnd(-4, 4)], t = melange(Array.from({ length: l - 3 }, (_, i) => i + 2)).slice(0, tours).sort((u, v) => u - v); let s = pick([-1, 1]);
    for (let i = 1; i <= l; i++) { if (t.includes(i - 1)) s = -s; y.push(y[i - 1] + s * pick([1, 1, 2])); }
    return Object.assign(y.map((v, i) => ({ x: a + i, y: v })), { T: [0, ...t, l] });
  }, (n) => n[n.length - 1].x >= 2 && n.every((p) => va(p.y) <= 5) && n.T.every((t, i) => !i || t - n.T[i - 1] > 1));

  // ---- Tableau de variations : points { x, y } aux bornes et aux changements de sens
  const profil = (fl, o = {}) => cherche(() => {
    const n = [{ x: rnd(-6, -2), y: rnd(-6, 8) }]; let s = pick([-1, 1]);
    for (let i = 0; i < fl; i++, s = -s) n.push({ x: n[i].x + rnd(2, 4), y: n[i].y + s * rnd(3, 8) });
    return n;
  }, (n) => n.every((p) => va(p.y) <= 9) && distincts(n.map((p) => p.y)) && (!o.ok || o.ok(n)));
  const tab = (n) => `\n\n${variations({ x: n.map((p) => String(p.x)), v: n.map((p) => String(p.y)), nom: 'f(x)' })}\n\n`;
  /** Explication d'une affirmation : majuscule et point */
  const phrase = (q) => ({ t: q.t, v: q.v, p: `${q.p[0].toUpperCase()}${q.p.slice(1)}.` });
  const dom = (n) => `[${n[0].x} ; ${n[n.length - 1].x}]`;
  const iv = (a, b) => `[${nb(a)} ; ${nb(b)}]`;
  const entre = (k, u, v) => (k - u) * (k - v) < 0;
  /** Nombre de solutions de f(x) = k */
  const compte = (n, k) => n.reduce((s, p, i) => s + (p.y === k ? 1 : 0) + (i && entre(k, p.y, n[i - 1].y) ? 1 : 0), 0);
  /** Nombre de x où l'on se trompe de crochets : les autres écritures du même intervalle */
  const crochets = (bon) => { const t = bon.slice(1, -1); return [`[${t}]`, `[${t}[`, `]${t}]`, `]${t}[`].filter((s) => s !== bon); };

  // ---- Lecture des exercices existants
  const N = (s) => Number(String(s).replace('{,}', '.').replace('−', '-'));
  const aria = (s) => [...(s.match(/aria-label="(Courbe[^"]*)"/) || ['', ''])[1].replace(/−/g, '-').matchAll(/\((-?\d+) ; (-?\d+)\)/g)].map((m) => ({ x: +m[1], y: +m[2] }));
  const bornes = (s, re) => { const m = s.match(re); return m ? [N(m[1]), N(m[2])] : []; };
  /** Polynôme du premier degré écrit en LaTeX : [m, p] */
  const affine = (t) => { const m = t.match(/([+-]?)\s*(\d*)x/), p = t.replace(/[+-]?\s*\d*x/, '').match(/([+-]?)\s*(\d+)/); return [m ? Number(`${m[1]}${m[2] || 1}`) : 0, p ? Number(`${p[1]}${p[2]}`) : 0]; };
  /** Une réponse, un seul message : le premier de la liste. Dans une liste d'autres valeurs possibles, la bonne réponse est ôtée */
  const trie = (bon, E) => {
    const vus = new Set();
    return E.map((e) => { const l = [].concat(e.a).filter((x) => !vus.has(x) && !(Array.isArray(e.a) && x === bon)); l.forEach((x) => vus.add(x)); return { a: l, m: e.m }; }).filter((e) => e.a.length);
  };
  const ENDROIT = 'C\'est une valeur de $x$, lue sur la première ligne ou sur l\'axe des abscisses. Un extremum est une image, une valeur de $f(x)$.';

  Object.assign(G, {
    fautes_2A2(q, o) {
      const s = q.statement, veutMax = /maximum/.test(s.replace(/<svg[\s\S]*?<\/svg>/g, '').split('.').slice(-3).join('.'));
      const autre = veutMax ? 'minimum' : 'maximum', mot = veutMax ? 'maximum' : 'minimum';
      switch (q.title) {
        case 'Extremum d\'une fonction affine': {
          const [m, p] = affine((s.match(/f\(x\) = ([^$]*)\$/) || [])[1] || ''), [a, b] = bornes(s, /\[(-?\d+) ; (-?\d+)\]/), u = m * a + p, v = m * b + p, faux = veutMax ? Math.min(u, v) : Math.max(u, v);
          return trie(q.answer, [
            { a: String(faux), m: `C'est la valeur de $f$ à l'autre borne : tu as trouvé le ${autre}. La fonction est-elle croissante ou décroissante ?` },
            { a: [String(a), String(b)], m: 'C\'est une borne de l\'intervalle, donc une valeur de $x$. On demande une valeur de $f(x)$ : calcule l\'image des deux bornes.' },
            { a: String(p), m: 'C\'est l\'image de $0$, le terme constant. Un extremum d\'une fonction affine est atteint à une borne de l\'intervalle.' }
          ]);
        }
        case 'Extremum à partir des variations': case 'Extremum sur une partie de l\'intervalle': {
          const P = [...s.matchAll(/f\((-?\d+)\) = (-?\d+)/g)].map((m) => ({ x: +m[1], y: +m[2] })), [a, b] = bornes(s.split(' de $f$ sur ')[1] || '', /\[(-?\d+) ; (-?\d+)\]/), D = P.filter((p) => p.x >= a && p.x <= b), H = P.filter((p) => !D.includes(p));
          const y = D.map((p) => p.y);
          return trie(q.answer, [
            { a: String((veutMax ? min : max)(y)), m: `C'est la ${veutMax ? 'plus petite' : 'plus grande'} valeur de $f$ sur l'intervalle, donc son ${autre}. Relis ce qui est demandé.` },
            { a: H.map((p) => String(p.y)), m: 'Cette valeur est atteinte en dehors de l\'intervalle demandé. Garde seulement les images des nombres de cet intervalle.' },
            { a: y.map(String), m: `Cette valeur est bien une image, mais une autre image de l'intervalle est plus ${veutMax ? 'grande' : 'petite'}. Compare-les toutes, bornes comprises.` },
            { a: P.map((p) => String(p.x)), m: ENDROIT }
          ]);
        }
        case 'Lire un extremum sur une courbe': {
          const P = aria(s), y = P.map((p) => p.y), M = (veutMax ? max : min)(y), A = (veutMax ? min : max)(y), B = P.filter((p) => p.y === M), Z = P.filter((p) => p.y === A), d = P[0], f = P[P.length - 1];
          if (/;/.test(q.answer)) return trie(q.answer, [
            { a: Z.map((p) => `(${p.x};${p.y})`), m: `C'est le point le plus ${veutMax ? 'bas' : 'haut'} de la courbe : il donne le ${autre}. Relis ce qui est demandé.` },
            { a: P.map((p) => `(${p.x};${p.y})`), m: `Ce point est bien sur la courbe, mais ce n'est pas le plus ${veutMax ? 'haut' : 'bas'}. Regarde toute la courbe, extrémités comprises.` },
            { a: B.map((p) => `(${p.y};${p.x})`), m: 'Le bon point, mais dans l\'autre ordre : la valeur de $x$ se lit sur l\'axe horizontal, celle de $f(x)$ sur l\'axe vertical.' }
          ]);
          return trie(q.answer, [
            { a: String(A), m: `C'est l'ordonnée du point le plus ${veutMax ? 'bas' : 'haut'} de la courbe, donc le ${autre} de $f$. Relis ce qui est demandé.` },
            { a: B.map((p) => String(p.x)), m: `C'est l'abscisse du point le plus ${veutMax ? 'haut' : 'bas'}. Le ${mot} est son ordonnée, lue sur l'axe vertical.` },
            { a: [String(d.x), String(f.x)], m: 'C\'est une borne de l\'intervalle, lue sur l\'axe des abscisses. Un extremum se lit sur l\'axe vertical.' }
          ]);
        }
        case 'Sens de variation d\'une fonction affine': {
          const [m] = affine((s.match(/f\(x\) = ([^$]*)\$/) || [])[1] || '');
          return [
            { a: new RegExp(`directeur est ${m}$`), m: 'Le coefficient directeur est bien lu, mais il ne donne pas ce sens de variation. Quand $x$ augmente de $1$, que fait $f(x)$ ?' },
            { a: new RegExp(`directeur est ${-m}$`), m: 'Regarde le signe écrit devant le nombre qui multiplie $x$ : ce n\'est pas ce coefficient.' },
            { a: /directeur est/, m: 'Ce nombre est le terme constant : il ne dépend pas de $x$. Le sens de variation vient du nombre qui multiplie $x$.' },
            { a: /^Constante/, m: 'Une fonction affine est constante seulement si le nombre qui multiplie $x$ est nul. Ici, il ne l\'est pas.' },
            { a: /^D'abord/, m: 'La courbe d\'une fonction affine est une droite : elle ne change jamais de sens.' },
            { a: /^Strictement/, m: 'Le sens de variation est donné par le signe du nombre qui multiplie $x$, pas par celui du terme constant.' }
          ];
        }
        case 'Extremum d\'une fonction écrite avec un carré': {
          if (q.options) {
            const bon = q.options[q.correctIndex].replace(/\$/g, ''), [, k, M, X] = bon.match(/^(M\w+) (-?\d+) atteint en x = (-?\d+)/) || [];
            return q.options.filter((t) => t !== q.options[q.correctIndex]).map((t) => {
              const [, j, u, v] = t.replace(/\$/g, '').match(/^(M\w+) (-?\d+) atteint en x = (-?\d+)/) || [];
              return { a: t, m: j !== k ? 'Un carré est positif ou nul. Regarde le signe du nombre qui le multiplie : ajoute-t-on ou retire-t-on quelque chose à la constante ?'
                : u === X && v === M ? 'Les deux nombres sont échangés : l\'extremum est une valeur de $f(x)$, et il est atteint pour une valeur de $x$.'
                  : u === M ? 'La valeur est bonne, mais pour quel $x$ le carré est-il nul ? Attention au signe dans la parenthèse.' : 'C\'est l\'image d\'un nombre pour lequel le carré n\'est pas nul. L\'extremum est atteint quand le carré vaut $0$.' };
            });
          }
          const [x, y] = o.nombres(q.answer);
          return trie(q.answer, [
            { a: `(${y};${x})`, m: 'Les deux nombres sont échangés : écris d\'abord la valeur de $x$, puis celle de $f(x)$.' },
            { a: x ? `(${-x};${y})` : [], m: 'Pour quelle valeur de $x$ la parenthèse est-elle nulle ? Résous cette petite équation : le signe change.' },
            { a: x && y ? [`(${x};${-y})`, `(${-x};${-y})`] : [], m: 'Quand le carré est nul, il reste seulement le nombre écrit après lui, avec son signe.' }
          ]);
        }
        case 'Lire le sens de variation sur une courbe': {
          const P = aria(s), haut = !/décroissante \?/.test(s) ? 1 : -1;
          return q.options.filter((_, i) => i !== q.correctIndex).map((t) => {
            const [a, b] = bornes(t, /(-?\d+) ; (-?\d+)/), D = P.filter((p) => p.x >= a && p.x <= b), contraire = D.every((p, i) => !i || (p.y - D[i - 1].y) * haut < 0);
            return { a: t, m: contraire ? `Sur cet intervalle, la courbe ${haut > 0 ? 'descend' : 'monte'} de gauche à droite. Relis le sens demandé.` : 'Sur cet intervalle, la courbe monte par endroits et descend à d\'autres : elle change de sens entre les deux bornes.' };
          });
        }
        case 'Passer de la courbe au tableau de variations': {
          const P = aria(s), X = P.map((p) => String(p.x)), Y = P.map((p) => String(p.y));
          if (q.options) return q.options.filter((_, i) => i !== q.correctIndex).map((t) => {
            const lu = [...t.matchAll(/(dé)?croissante sur \$\[(-?\d+) ; (-?\d+)\]/g)], en = (x) => P.find((p) => p.x === +x).y;
            return { a: t, m: lu.every((m) => (en(m[3]) - en(m[2])) * (m[1] ? 1 : -1) > 0) ? 'Tous les sens sont contraires : lis la courbe de gauche à droite. Quand elle monte, la fonction est croissante.' : 'Les sens se suivent bien, mais une borne n\'est pas l\'abscisse d\'un changement de sens. Relis les abscisses des sommets et des creux.' };
          });
          if (/nombre de solutions/.test(s)) return [{ a: ['0', '1', '2', '3', '4'], m: 'Reprends le tableau flèche par flèche : le nombre cherché est-il compris entre les deux valeurs écrites aux bouts de la flèche ?' }];
          if (/deux points d'interrogation/.test(s)) return trie(q.answer, [
            { a: P.map((p) => `(${p.x};${p.y})`), m: 'Ce point est sur la courbe, mais ce n\'est pas le changement de sens qui manque. Place d\'abord ceux qui sont déjà dans le tableau.' },
            { a: `(${o.nombres(q.answer).reverse().join(';')})`, m: 'Les deux nombres sont échangés : la première ligne contient des abscisses, la deuxième des ordonnées.' }
          ]);
          if (/Quelle abscisse/.test(s)) return trie(q.answer, [
            { a: X, m: 'En ce point, la courbe ne change pas de sens, ou ce changement est déjà écrit dans le tableau. Suis les flèches de gauche à droite.' },
            { a: Y, m: 'La case vide est sur la ligne des $x$ : on y écrit une abscisse, lue sur l\'axe horizontal.' }
          ]);
          if (/déterminer son/.test(s)) {
            const [a, b] = bornes(s.split('déterminer son')[1], /\[(-?\d+) ; (-?\d+)\]/), D = P.filter((p) => p.x >= a && p.x <= b), y = D.map((p) => p.y), g = P.map((p) => p.y);
            return trie(q.answer, [
              { a: String((veutMax ? min : max)(y)), m: `C'est le ${autre} de $f$ sur cet intervalle. Relis ce qui est demandé.` },
              { a: String((veutMax ? max : min)(g)), m: `C'est le ${mot} sur tout l'ensemble de définition. Ici, on se limite à $[${a} ; ${b}]$.` },
              { a: y.map(String), m: `Sur cet intervalle, la courbe passe par un point plus ${veutMax ? 'haut' : 'bas'}. Compare aussi les images des deux bornes.` },
              { a: D.map((p) => String(p.x)), m: 'C\'est une abscisse. Un extremum est une image : il se lit sur l\'axe vertical.' }
            ]);
          }
          return trie(q.answer, [
            { a: Y, m: 'Cette ordonnée est celle d\'un autre point de la courbe. Repère l\'abscisse écrite au-dessus de la case vide.' },
            { a: X, m: 'La case vide est sur la ligne de $f(x)$ : on y écrit une image, lue sur l\'axe vertical.' }
          ]);
        }
        case 'Problème d\'optimisation': case 'Problème d\'optimisation (enclos)': {
          const enclos = /enclos/.test(q.title), P = N((s.match(enclos ? /dispose de \$(\d+)\$/ : /périmètre de \$(\d+)\$/) || [])[1]), c = P / 4, aire = /aire maximale/.test(s.split('.').pop()) || /Quelle est l'aire/.test(s), v = enclos ? 'y' : 'x', M = enclos ? 2 * c * c : c * c;
          return aire
            ? [{ a: String(c), m: `C'est la valeur de $${v}$ pour laquelle l'aire est maximale. On demande l'aire elle-même : calcule son image.` },
              { a: String(P / 2), m: 'C\'est une longueur, et non une aire. Pour l\'aire, regarde la valeur que la fonction ne dépasse jamais.' },
              { a: String(P), m: 'C\'est la longueur donnée au départ. Cherche la valeur que l\'aire ne dépasse jamais.' }]
            : [{ a: String(M), m: `C'est l'aire maximale. On demande la valeur de $${v}$ pour laquelle elle est atteinte.` },
              { a: String(P / 2), m: enclos ? 'Avec cette longueur pour chacun des deux côtés, il ne reste plus de grillage pour le troisième.' : 'Avec ce côté, l\'autre côté serait nul : l\'aire vaudrait $0$.' },
              { a: String(-c), m: 'Résous l\'équation « parenthèse égale à zéro » : le signe change. Une longueur est positive.' }];
        }
        case 'Comparer des images par la monotonie': case 'Comparer des images grâce au sens de variation':
          return [
            { a: /=/, m: 'Les deux nombres de départ sont différents, et la fonction est **strictement** monotone : leurs images sont différentes.' },
            { a: /^On ne peut pas/, m: 'Les deux nombres sont dans un même intervalle où le sens de variation est connu : cela suffit pour comparer leurs images.' },
            { a: /[<>]/, m: 'Range d\'abord les deux nombres de départ. Une fonction croissante conserve cet ordre, une fonction décroissante l\'inverse.' }
          ];
        case 'Encadrement d\'images': {
          const e = (s.match(/f\(x\) = ([^$]*)\$/) || [])[1] || '', [a, b] = bornes(s, /\\in \[(-?\d+) ; (-?\d+)\]/), carre = e === 'x^2', inv = /frac/.test(e), [m, p] = affine(e);
          const f = (x) => (carre ? x * x : m * x + p), F = (x) => (inv ? o.fraction(1, x) : String(f(x))), zero = carre && a < 0 && b > 0;
          const E = [
            { a: `(${a};${b})`, m: 'C\'est l\'intervalle donné pour $x$. On demande un encadrement de $f(x)$ : il faut des images.' },
            ...(zero ? [{ a: `(${Math.min(f(a), f(b))};${Math.max(f(a), f(b))})`, m: 'Tu as pris les images des deux bornes. Mais la fonction change de sens entre elles : quelle est sa plus petite valeur ?' },
              { a: `(0;${Math.min(f(a), f(b))})`, m: 'Le minimum est bon. Pour le maximum, compare les images des **deux** bornes.' }] : [{ a: inv || (!carre && m < 0) ? `(${F(a)};${F(b)})` : `(${F(b)};${F(a)})`, m: 'Ce sont les images des deux bornes. Laquelle est la plus petite ? Elle s\'écrit en premier.' }]),
            ...(carre && !zero ? [{ a: `(${2 * a};${2 * b})`, m: 'Tu as multiplié par $2$. Le carré d\'un nombre, c\'est ce nombre multiplié par lui-même.' }] : [])
          ];
          if (!q.options) return E;
          return q.options.filter((_, i) => i !== q.correctIndex).map((t) => {
            const r = t.replace(/\$/g, '').split(/\\le f\(x\) \\le/).map((u) => u.trim()), c = `(${r.join(';')})`, vu = inv ? null : E.find((x) => x.a === c);
            return { a: t, m: vu ? vu.m : inv && r[0] === String(a) ? E[0].m : inv && a !== 1 && r[1] === `\\frac{1}{${b}}` ? 'Les deux nombres sont échangés : le plus petit doit être écrit à gauche.' : 'Calcule les images des deux bornes, puis demande-toi si la fonction change de sens entre elles.' };
          });
        }
        case 'Lire un extremum dans un tableau de variations':
          return q.options.filter((_, i) => i !== q.correctIndex).map((t) => {
            const [M, X] = [...t.matchAll(/\$(?:x = )?(-?\d+)\$/g)].map((m) => +m[1]), [m, x] = [...q.options[q.correctIndex].matchAll(/\$(?:x = )?(-?\d+)\$/g)].map((k) => +k[1]);
            return { a: t, m: M === x && X === m ? 'Les deux nombres sont échangés : le maximum est une image, et il est atteint pour une valeur de $x$.' : 'Le maximum est la plus grande des images données, bornes comprises. Compare-les toutes.' };
          });
        case 'Maximum d\'une fonction écrite avec un carré':
          return [
            { a: /minimum égal/, m: 'Le carré est multiplié par un nombre négatif : on **retire** une quantité positive ou nulle à la constante.' },
            { a: /ni maximum/, m: 'Quand le carré est nul, que vaut $f(x)$ ? Et peut-on dépasser cette valeur ?' },
            { a: /maximum égal/, m: 'Les deux nombres sont échangés. L\'extremum est une valeur de $f(x)$, atteinte quand le carré est nul.' }
          ];
        case 'Corriger l\'erreur : lire un maximum': case 'Corriger l\'erreur : lire un minimum': {
          const [, x] = s.match(/f\((-?\d+)\) = -?\d+/) || [], [a, b] = bornes(s, /sur \$\[(-?\d+) ; (?:-?\d+)\]\$, puis .*?\[(?:-?\d+) ; (-?\d+)\]/);
          return [{ a: String(x), m: 'C\'est la valeur de $x$ pour laquelle l\'extremum est atteint. L\'extremum est l\'**image** de ce nombre.' }, { a: [String(a), String(b)], m: 'C\'est une borne de l\'intervalle, donc une valeur de $x$. On demande une image.' }];
        }
        default: return [];
      }
    },

    familles_2A2() {
      return {
        1: [
          () => { // intervalle de croissance lu sur une courbe
            const { n, i, s } = cherche(() => { const c = nouvelle(rnd(1, 2)), j = c.T.length === 4 ? 1 : rnd(0, 1); return { n: c, i: j, s: c[c.T[j] + 1].y > c[c.T[j]].y ? 1 : -1 }; }, ({ n: c, i: j }) => { const [u, v] = [c[c.T[j]], c[c.T[j + 1]]]; return !(Math.min(u.y, v.y) === u.x && Math.max(u.y, v.y) === v.x); });
            const u = n[n.T[i]], v = n[n.T[i + 1]], bon = `[${u.x};${v.x}]`, voisins = n.T.slice(1).map((t, j) => [n[n.T[j]].x, n[t].x]).filter((_, j) => j !== i);
            return exo({
              title: 'Plus grand intervalle où la fonction est croissante ou décroissante', skill: 'Lire un sens de variation sur l\'axe des abscisses',
              statement: `Voici la courbe d'une fonction $f$ définie sur $${dom(n)}$.${courbe(n)}Quel est le plus grand intervalle sur lequel $f$ est **${SENS(s)}** ?\n\n*Écrire un intervalle, par exemple [-8 ; 9].*`, answer: bon, answerType: 'intervalle',
              hint1: `Suis la courbe de gauche à droite. Où commence-t-elle à ${s > 0 ? 'monter' : 'descendre'}, où s'arrête-t-elle ?`, hint2: 'Cherche les deux points qui limitent cette partie de la courbe, puis lis leurs **abscisses**.',
              solution: `De gauche à droite, la courbe ${s > 0 ? 'monte' : 'descend'} du point $(${u.x} ; ${u.y})$ au point $(${v.x} ; ${v.y})$.\n\nOn lit les abscisses de ces points : le plus grand intervalle sur lequel $f$ est ${SENS(s)} est $${iv(u.x, v.x)}$.`,
              fautes: trie(bon, [
                { a: [[u.y, v.y], [v.y, u.y]].map(([a, b]) => `[${a};${b}]`), m: 'Tu as lu les ordonnées des deux points. Un intervalle de variation est un intervalle de valeurs de $x$ : il se lit sur l\'axe horizontal.' },
                { a: voisins.map(([a, b]) => `[${a};${b}]`), m: `Sur cet intervalle, la courbe ${s > 0 ? 'descend' : 'monte'} de gauche à droite. Relis le sens demandé.` },
                { a: crochets(bon), m: 'Les bonnes valeurs, mais regarde les crochets : la fonction est définie aux deux bornes, on peut donc les garder pour avoir l\'intervalle le plus grand.' },
                { a: `[${n[0].x};${n[n.length - 1].x}]`, m: 'C\'est tout l\'intervalle de définition. La courbe y change de sens.' }
              ])
            });
          },
          () => { // comparer deux images
            const { n, u, v, cas } = cherche(() => {
              const c = profil(3), k = rnd(0, 3) ? 1 : 0, i = rnd(0, 2), j = k ? i : cherche(() => rnd(0, 2), (t) => t !== i), dans = (t) => rnd(2 * c[t].x + 1, 2 * c[t + 1].x - 1) / 2, a = dans(i), b = dans(j);
              const large = k || Math.min(max([c[i].y, c[i + 1].y]), max([c[j].y, c[j + 1].y])) - Math.max(min([c[i].y, c[i + 1].y]), min([c[j].y, c[j + 1].y])) >= 2;
              return { n: c, u: a, v: b, cas: k ? Math.sign((c[i + 1].y - c[i].y) * (b - a)) : 0, large };
            }, (t) => t.u !== t.v && t.large);
            const F = (x) => `f(${nb(x)})`, inf = `$${F(u)} < ${F(v)}$`, sup = `$${F(u)} > ${F(v)}$`, NON = 'Le tableau ne permet pas de le savoir';
            const i = n.findIndex((p, j) => j && Math.min(u, v) < p.x), a = n[i - 1], b = n[i], [w, z] = u < v ? [u, v] : [v, u], s = b.y > a.y ? 1 : -1;
            const sens = cas ? 'Ces deux nombres sont dans un même intervalle du tableau. Range-les du plus petit au plus grand, puis regarde la flèche : conserve-t-elle cet ordre ?' : 'Ces deux nombres ne sont pas sous la même flèche. Entre quelles valeurs se trouve chaque image ? L\'autre ordre est-il possible ?';
            const c2 = n[n.findIndex((p, j) => j && z < p.x) - 1], d2 = n[n.findIndex((p, j) => j && z < p.x)];
            return qcm({
              title: 'Comparer deux images d\'après un tableau de variations', skill: 'Comparer deux images sans les calculer',
              statement: `Voici le tableau de variations d'une fonction $f$.${tab(n)}Que peut-on dire de $${F(u)}$ et de $${F(v)}$ ?`,
              bon: cas > 0 ? inf : cas < 0 ? sup : NON,
              faux: [[inf, sens], [sup, sens], [NON, 'Les deux nombres sont sous une même flèche : le sens de variation suffit pour comparer leurs images.']].filter(([t]) => t !== (cas > 0 ? inf : cas < 0 ? sup : NON)),
              hint1: 'Place les deux nombres dans la première ligne du tableau. Sont-ils sous la même flèche ?', hint2: 'Une fonction croissante conserve l\'ordre, une fonction décroissante l\'inverse. Sous deux flèches différentes, regarde entre quelles valeurs se trouve chaque image.',
              solution: cas ? `Les nombres $${nb(w)}$ et $${nb(z)}$ sont dans $${iv(a.x, b.x)}$, où $f$ est strictement ${SENS(s)}.\n\nOn a $${nb(w)} < ${nb(z)}$, et $f$ ${s > 0 ? 'conserve' : 'inverse'} l'ordre : $${F(w)} ${s > 0 ? '<' : '>'} ${F(z)}$${u < v ? '' : `, c'est-à-dire $${F(u)} ${s > 0 ? '>' : '<'} ${F(v)}$`}.`
                : `Les deux nombres ne sont pas sous la même flèche.\n\nD'après le tableau, $${F(w)}$ est compris entre $${min([a.y, b.y])}$ et $${max([a.y, b.y])}$, et $${F(z)}$ est compris entre $${min([c2.y, d2.y])}$ et $${max([c2.y, d2.y])}$.\n\nCes deux intervalles ont une partie commune : les deux ordres sont possibles, le tableau ne permet pas de conclure.`
            });
          },
          () => { // température d'une journée
            const { P, t } = cherche(() => { const m = 2 * rnd(-2, 6), h = 2 * rnd(2, 3), M = m + 2 * rnd(3, 6), k = 2 * rnd(7, 8); return { P: [[0, m + 2 * rnd(1, 2)], [h, m], [k, M], [24, M - 2 * rnd(2, 4)]], t: rnd(0, 4) }; }, ({ P: [a, b, c, d], t: j }) => d[1] >= b[1] && a[1] < c[1] && (j < 2 ? distincts([b[1], c[1], b[0], c[0]]) && ![a[1], d[1]].some((y) => [b[1], c[1], b[0], c[0]].includes(y)) : j < 4 ? distincts([b[1], c[1], b[0], c[0], 0, 24]) : distincts([c[1] - b[1], c[0] - b[0], b[0], c[0]])));
            const [, [h, m], [k, M]] = P, f = (x) => { const i = P.findIndex((p, j) => j && x <= p[0]), [a, b] = [P[i - 1], P[i]], u = (x - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * u * u * (3 - 2 * u); };
            const dessin = repere({ x: [0, 25], y: [Math.min(0, m), M + 2], pasX: 2, pasY: 2, courbes: [{ f, de: 0, a: 24 }], plus: ({ X, Y }) => T(X(0) + 8, Y(M + 2) - 10, 'température (°C)', { a: 'start', t: 13 }) + T(X(25), Y(0) + 36, 'heure', { a: 'end', t: 13 }), dit: `Courbe de la température en fonction de l'heure. Elle descend de ${P[0][1]} °C à 0 h jusqu'à ${m} °C à ${h} h, monte jusqu'à ${M} °C à ${k} h, puis descend jusqu'à ${P[3][1]} °C à 24 h.` });
            const [Q, bon, unite, expl] = [
              ['Quelle a été la température **maximale**, en °C ?', M, '°C', `Le point le plus haut de la courbe a pour coordonnées $(${k} ; ${M})$ : le maximum est l'**ordonnée**, $${M}$ °C, atteint à $${k}$ h.`],
              ['Quelle a été la température **minimale**, en °C ?', m, '°C', `Le point le plus bas de la courbe a pour coordonnées $(${h} ; ${m})$ : le minimum est l'**ordonnée**, $${m}$ °C, atteint à $${h}$ h.`],
              ['À quelle heure la température a-t-elle été **maximale** ? *Écrire un nombre entier d\'heures.*', k, 'h', `Le point le plus haut de la courbe a pour coordonnées $(${k} ; ${M})$ : le maximum, $${M}$ °C, est atteint à $${k}$ h.`],
              ['À quelle heure la température a-t-elle été **minimale** ? *Écrire un nombre entier d\'heures.*', h, 'h', `Le point le plus bas de la courbe a pour coordonnées $(${h} ; ${m})$ : le minimum, $${m}$ °C, est atteint à $${h}$ h.`],
              ['Pendant combien d\'heures la température a-t-elle été **croissante** ?', k - h, 'heures', `La courbe monte de $${h}$ h à $${k}$ h. La température a été croissante pendant $${k} - ${h} = ${k - h}$ heures.`]
            ][t];
            const tempe = t < 2, faux = [
              ...(t === 4 ? [{ a: String(M - m), m: 'C\'est la hausse de température, en degrés. On demande une durée : elle se lit sur l\'axe horizontal.' }, { a: [String(h), String(k)], m: 'C\'est une heure : le début ou la fin de la montée. On demande la durée entre les deux.' }]
                : [{ a: String([k, h, M, m][t]), m: tempe ? 'C\'est l\'heure à laquelle cette température est atteinte. La température se lit sur l\'axe vertical.' : 'C\'est la température atteinte à ce moment-là. L\'heure se lit sur l\'axe horizontal.' },
                  { a: String([m, M, h, k][t]), m: t % 2 ? 'C\'est le point le plus haut de la courbe que tu as lu. Relis le mot en gras.' : 'C\'est le point le plus bas de la courbe que tu as lu. Relis le mot en gras.' },
                  { a: tempe ? [String(P[0][1]), String(P[3][1])] : ['0', '24'], m: 'C\'est une extrémité de la courbe, au début ou à la fin de la journée. Regarde toute la courbe.' }])];
            return exo({
              title: 'La température au fil d\'une journée', skill: 'Distinguer un extremum et l\'endroit où il est atteint',
              statement: `Cette courbe donne la température relevée dans un jardin pendant une journée.${dessin}${Q}`, answer: String(bon), acceptedAnswers: [`${bon} ${unite}`],
              hint1: t === 4 ? 'Sur quelle partie de la courbe la température augmente-t-elle ?' : 'Quel point de la courbe faut-il regarder ?', hint2: t === 4 ? 'Lis l\'heure du début et l\'heure de la fin de cette partie.' : 'Ce point a deux coordonnées. L\'une est une heure, l\'autre une température : laquelle demande-t-on ?',
              solution: expl, fautes: faux
            });
          },
          () => { // taux d'accroissement
            const { m, p, h, a, z } = cherche(() => ({ m: pick([rnd(-9, 9, [0, 1, -1]), rnd(-9, 9, [0]) / 2]), p: rnd(-9, 9, [0]), h: rnd(2, 6), a: rnd(-4, 6), z: rnd(0, 1) }), (t) => t.m * t.h !== t.p && t.m !== 1 && t.m !== -1 && t.m * t.h + t.p !== 0 && (!t.z || (t.a !== 0 && ![t.m * (t.a + t.h) + t.p, t.m * t.a + t.p].some((x) => [t.m, t.m * t.h, -t.m * t.h, t.m * t.h + t.p].includes(x)))));
            const v = m * h, f = poly([m, p].map(nb)), W = [m * (a + h) + p, m * a + p];
            return exo({
              title: 'De combien varie une fonction affine', skill: 'Interpréter le coefficient directeur comme un taux d\'accroissement',
              statement: `Soit $f(x) = ${f}$. Quand $x$ ${z ? `passe de $${a}$ à $${a + h}$` : `augmente de $${h}$`}, de combien varie $f(x)$ ?\n\n*Écrire un nombre positif si $f(x)$ augmente, négatif si $f(x)$ diminue.*`, answer: rep(v),
              hint1: 'Quand $x$ augmente de $1$, de combien varie $f(x)$ ?', hint2: `${z ? `De $${a}$ à $${a + h}$, $x$ augmente de $${h}$. ` : ''}Pour chaque unité, $f(x)$ varie de $${nb(m)}$.`,
              solution: `Le coefficient $m = ${nb(m)}$ dit que $f(x)$ varie de $${nb(m)}$ quand $x$ augmente de $1$.\n\nIci, $x$ augmente ${z ? `de $${a + h} - ${par(a)} = ${h}$` : `de $${h}$`}. Donc $f(x)$ varie de $${nb(m)} \\times ${h} = ${nb(v)}$ : ${v > 0 ? 'il augmente' : `il diminue de $${nb(-v)}$`}.`,
              fautes: [
                { a: rep(m), m: `C'est la variation de $f(x)$ quand $x$ augmente de $1$. Ici, $x$ augmente davantage.` },
                { a: rep(-v), m: 'La taille de la variation est bonne. Mais $f(x)$ augmente-t-il ou diminue-t-il ? Regarde le signe de $m$.' },
                { a: rep(v + p), m: z ? 'Tu as ajouté le terme constant. Il est présent dans les deux images : il disparaît quand on calcule leur différence.' : `C'est l'image de $${h}$. On demande une variation : le terme constant n'y joue aucun rôle.` },
                { a: z ? W.map((x) => rep(x)) : [], m: 'C\'est une image. On demande la différence entre l\'image d\'arrivée et l\'image de départ.' }
              ].filter((e) => e.a.length)
            });
          },
          () => { // où l'extremum est-il atteint ?
            const g = pick([1, -1]), n = profil(3, { ok: (c) => { const y = c.map((p) => p.y); const M = (g > 0 ? max : min)(y), e = c.find((p) => p.y === M); return e.x !== M; } }), y = n.map((p) => p.y), M = (g > 0 ? max : min)(y), A = (g > 0 ? min : max)(y), en = (v) => n.find((p) => p.y === v).x, mot = g > 0 ? 'maximum' : 'minimum';
            return exo({
              title: 'Où l\'extremum est-il atteint ?', skill: 'Distinguer un extremum et l\'endroit où il est atteint',
              statement: `Voici le tableau de variations d'une fonction $f$.${tab(n)}Pour quelle valeur de $x$ le **${mot}** de $f$ est-il atteint ?`, answer: String(en(M)),
              hint1: `Dans quelle ligne du tableau cherche-t-on d'abord le ${mot} de $f$ ?`, hint2: `Compare les quatre nombres de la deuxième ligne, bornes comprises. Puis regarde quel nombre est écrit au-dessus du plus ${g > 0 ? 'grand' : 'petit'}.`,
              solution: `La plus ${g > 0 ? 'grande' : 'petite'} valeur de la deuxième ligne est $${M}$ : c'est le ${mot} de $f$ sur $${dom(n)}$.\n\nAu-dessus de $${M}$, on lit $x = ${en(M)}$ : le ${mot} est atteint en $${en(M)}$.`,
              fautes: trie(String(en(M)), [
                { a: String(M), m: `C'est le ${mot} lui-même, une valeur de $f(x)$. On demande la valeur de $x$ pour laquelle il est atteint.` },
                { a: String(en(A)), m: `C'est là que $f$ atteint son ${g > 0 ? 'minimum' : 'maximum'}. Relis le mot en gras.` },
                { a: n.map((p) => String(p.x)), m: `L'image de ce nombre n'est pas la plus ${g > 0 ? 'grande' : 'petite'} de la deuxième ligne. Compare les quatre images, bornes comprises.` },
                { a: y.map(String), m: 'Ce nombre est une valeur de $f(x)$. On demande un nombre de la première ligne.' }
              ])
            });
          }
        ],
        2: [
          () => { // affirmations sur un tableau
            const A = cherche(() => {
              const n = profil(3), [a, b, c, d] = n, y = n.map((p) => p.y), M = max(y), m = min(y), xM = n.find((p) => p.y === M).x, xm = n.find((p) => p.y === m).x, s = b.y > a.y ? 1 : -1, V = () => rnd(0, 1) === 1;
              const P = [];
              { const v = V(); P.push(v ? { t: `$f$ est ${SENS(-s)} sur $${iv(b.x, c.x)}$`, v, p: `entre $${b.x}$ et $${c.x}$, la flèche ${s > 0 ? 'descend' : 'monte'}` } : { t: `$f$ est ${SENS(-s)} sur $${iv(min([b.y, c.y]), max([b.y, c.y]))}$`, v, y: 1, p: `$${b.y}$ et $${c.y}$ sont des images. L'intervalle se lit sur la première ligne : c'est $${iv(b.x, c.x)}$` }); }
              { const v = V(); P.push({ t: `Le maximum de $f$ est $${v ? M : xM}$`, v, p: `la plus grande image est $${M}$ ; elle est atteinte en $${xM}$` }); }
              { const v = V(); P.push({ t: `Le minimum de $f$ est atteint en $${v ? xm : m}$`, v, p: `la plus petite image est $${m}$ ; elle est atteinte en $${xm}$` }); }
              { const v = V(), k = v ? M + rnd(1, 2) : M - rnd(1, 2); P.push({ t: `Pour tout $x$ de $${dom(n)}$, $f(x) \\leqslant ${k}$`, v, p: v ? `la plus grande image est $${M}$, et $${M} \\leqslant ${k}$` : `$f(${xM}) = ${M}$ est plus grand que $${k}$` }); }
              { const v = V(), u = rnd(2 * c.x + 1, 2 * d.x - 2) / 2, w = u + 0.5, r = v ? s : -s; P.push({ t: `$f(${nb(u)}) ${r > 0 ? '<' : '>'} f(${nb(w)})$`, v, p: `sur $${iv(c.x, d.x)}$, $f$ est strictement ${SENS(s)} et $${nb(u)} < ${nb(w)}$` }); }
              return { n, P: melange(P).slice(0, 4), ok: xM !== M && xm !== m, faux: iv(min([b.y, c.y]), max([b.y, c.y])) !== iv(b.x, c.x) && !(min([b.y, c.y]) >= b.x && max([b.y, c.y]) <= c.x) };
            }, (t) => t.ok && t.faux && t.P.some((p) => p.v) && t.P.some((p) => !p.v));
            return multi({
              titre: 'Que dit ce tableau de variations ?', competence: 'Interpréter un tableau de variations', sujet: `Voici le tableau de variations d'une fonction $f$.${tab(A.n)}`, question: 'Quelles affirmations sont vraies ?', propositions: A.P.map(phrase),
              indice: 'La première ligne contient des valeurs de $x$, la deuxième des valeurs de $f(x)$. Pour chaque affirmation, quelle ligne faut-il regarder ?', indice2: 'Un intervalle de variation et l\'endroit où un extremum est atteint se lisent sur la première ligne. Un maximum et un minimum se lisent sur la deuxième.'
            });
          },
          () => { // sens de variation et signe d'une fonction affine
            const { a, b, z, s, op } = cherche(() => ({ a: rnd(-9, 0), b: rnd(3, 12), z: rnd(-6, 9), s: pick([-1, 1]), op: rnd(0, 3) }), (t) => t.z - t.a >= 2 && t.b - t.z >= 2 && t.z !== 0 && t.a !== -t.b);
            const pos = op < 2, large = op % 2 === 1, droite = (s > 0) === pos, OP = ['>', '\\geqslant', '<', '\\leqslant'][op], bon = droite ? `${large ? '[' : ']'}${z};${b}]` : `[${a};${z}${large ? ']' : '['}`, autre = droite ? `[${a};${z}${large ? ']' : '['}` : `${large ? '[' : ']'}${z};${b}]`;
            const tex = bon.replace(';', ' ; ');
            return exo({
              title: 'Du sens de variation au signe d\'une fonction affine', skill: 'Relier sens de variation, signe et droite représentative',
              statement: `Une fonction affine $f$, définie sur $${iv(a, b)}$, est strictement ${SENS(s)}, et $f(${z}) = 0$.\n\nSur quel intervalle a-t-on $f(x) ${OP} 0$ ?\n\n*Écrire un intervalle, par exemple ]-15 ; 20].*`, answer: bon, answerType: 'intervalle',
              hint1: `Dessine à main levée une droite qui ${s > 0 ? 'monte' : 'descend'} et qui coupe l'axe des abscisses en $${z}$.`, hint2: `Avant $${z}$, cette droite est-elle au-dessus ou au-dessous de l'axe ? Et après ? Vérifie ensuite si $${z}$ convient.`,
              solution: `$f$ est strictement ${SENS(s)} et s'annule en $${z}$. Elle est donc ${s > 0 ? 'négative avant' : 'positive avant'} $${z}$ et ${s > 0 ? 'positive après' : 'négative après'}.\n\n| $x$ | $${a}$ | | $${z}$ | | $${b}$ |\n|---|---|---|---|---|---|\n| $f(x)$ | | $${s > 0 ? '-' : '+'}$ | $0$ | $${s > 0 ? '+' : '-'}$ | |\n\nOn a $f(x) ${OP} 0$ sur $${tex}$. ${large ? `Le nombre $${z}$ convient, car $f(${z}) = 0$.` : `Le nombre $${z}$ ne convient pas, car $f(${z}) = 0$ et l'inégalité est stricte.`}`,
              fautes: [
                { a: [autre, ...crochets(autre)], m: 'De ce côté, $f(x)$ a le signe contraire. Dessine la droite : où est-elle au-dessus de l\'axe des abscisses, où est-elle au-dessous ?' },
                { a: crochets(bon), m: 'Les bonnes valeurs, mais relis les crochets : les bornes de l\'intervalle de définition sont-elles comprises ? Et le nombre où $f$ s\'annule ?' },
                { a: `[${a};${b}]`, m: 'C\'est tout l\'intervalle de définition. Or $f$ s\'annule à l\'intérieur, et une droite qui n\'est pas horizontale change alors de côté.' }
              ]
            });
          },
          () => { // ranger trois images
            const { u, v, w, m, p, s } = cherche(() => { const e = rnd(1, 4), d = rnd(2, 6), x = rnd(d * 10 + 1, d * 10 + 8, [d * 10]); return { u: -(e + rnd(5, 9) + rnd(1, 9) / 10), v: e + d / 10, w: e + x / 100 - 0.1, m: pick([-1, 1]) * rnd(11, 89) / 100, p: rnd(11, 99, [20, 30, 40, 50, 60, 70, 80, 90]) / 10, s: 0 }; }, (t) => t.w < t.v && t.w > 0 && Math.round(t.w * 100) % 10 !== 0 && Math.round(t.w * 100) % 100 > 10 * Math.round((t.v % 1) * 10) / 10 && Math.round(t.m * 100) % 10 !== 0);
            const sg = m > 0 ? 1 : -1, aff = rnd(0, 1), F = (x) => `f(${nb(x)})`, ch = (l) => `$${(sg > 0 ? l : l.slice().reverse()).map(F).join(' < ')}$`, X = [u, w, v].map((x) => Math.round(x * 100) / 100), [a, b, c] = X, l = melange(X);
            return qcm({
              title: 'Ranger des images sans les calculer', skill: 'Comparer des images avec le sens de variation',
              statement: `${aff ? `Soit $f(x) = ${poly([m, p].map(nb))}$.` : `La fonction $f$ est strictement ${SENS(sg)} sur $${iv(Math.floor(a) - 1, Math.ceil(c) + 1)}$.`} Sans calculer d'image, ranger $${F(l[0])}$, $${F(l[1])}$ et $${F(l[2])}$ dans l'ordre croissant.`,
              bon: ch([a, b, c]),
              faux: melange([[ch([c, b, a]), aff ? 'Quel est le signe du coefficient directeur ? Il dit si la fonction conserve l\'ordre des nombres ou l\'inverse.' : 'Relis le sens de variation donné. Une fonction croissante conserve l\'ordre, une fonction décroissante l\'inverse.'],
                [ch([a, c, b]), `Range d'abord les nombres entre parenthèses. Pour comparer $${nb(b)}$ et $${nb(c)}$, écris-les avec autant de chiffres après la virgule.`],
                [ch([b, c, a]), `Range d'abord les nombres entre parenthèses : $${nb(a)}$ est négatif, où se place-t-il ?`]]),
              hint1: 'Range d\'abord les trois nombres entre parenthèses, du plus petit au plus grand.', hint2: aff ? 'Le signe du coefficient directeur donne le sens de variation : la fonction conserve-t-elle l\'ordre, ou l\'inverse-t-elle ?' : 'Cette fonction conserve-t-elle l\'ordre, ou l\'inverse-t-elle ?',
              solution: `On range les trois nombres : $${nb(a)} < ${nb(b)} < ${nb(c)}$.\n\n${aff ? `Le coefficient directeur $${nb(m)}$ est ${sg > 0 ? 'positif' : 'négatif'}, donc $f$ est strictement ${SENS(sg)}` : `La fonction $f$ est strictement ${SENS(sg)}`} : elle ${sg > 0 ? 'conserve' : 'inverse'} l'ordre.\n\nOn obtient ${ch([a, b, c])}.`
            });
          },
          () => { // consommation d'une voiture
            const { v0, c0, t, h, k, D } = cherche(() => { const v = pick([60, 80]), z = rnd(0, 2), n = rnd(2, 5); return { v0: v, c0: rnd(4, 6), t: z, h: n, k: pick([0.0009, 0.0011]), D: z === 1 ? v * n : 50 * rnd(3, 13) }; }, (e) => e.c0 !== (e.t === 1 ? e.h : e.D / 100) && e.D !== 100), f = (v) => c0 + k * (v - v0) * (v - v0), lit = c0 * D / 100;
            const dessin = repere({ x: [0, 140], y: [0, 10], pasX: 20, pasY: 1, courbes: [{ f, de: 30, a: 130 }], plus: ({ X, Y }) => T(X(0) + 8, Y(10) - 10, 'litres pour 100 km', { a: 'start', t: 13 }) + T(X(140), Y(0) + 36, 'vitesse (km/h)', { a: 'end', t: 13 }), dit: `Courbe de la consommation d'une voiture, en litres pour 100 km, en fonction de sa vitesse, de 30 à 130 km/h. La courbe descend jusqu'au point (${v0} ; ${c0}), puis remonte.` });
            return exo({
              title: 'La vitesse la plus économe', skill: 'Utiliser un minimum lu sur une courbe',
              statement: `Cette courbe donne la consommation d'une voiture, en litres pour $100$ km, selon sa vitesse.${dessin}On roule à la vitesse qui consomme le moins. ${t === 1 ? `Combien d'heures dure un trajet de $${D}$ km ?` : `Combien de litres faut-il pour un trajet de $${D}$ km ?`}`,
              answer: rep(t === 1 ? h : lit), acceptedAnswers: [`${rep(t === 1 ? h : lit)} ${t === 1 ? 'h' : 'L'}`],
              hint1: 'Quel point de la courbe correspond à la consommation la plus petite ?', hint2: t === 1 ? 'L\'abscisse de ce point est la vitesse, en km/h. Combien de fois cette distance contient-elle les kilomètres parcourus en une heure ?' : 'L\'ordonnée de ce point est la consommation pour $100$ km. Combien de fois $100$ km y a-t-il dans le trajet ?',
              solution: `Le point le plus bas de la courbe a pour coordonnées $(${v0} ; ${c0})$ : la consommation est minimale à $${v0}$ km/h, et vaut $${c0}$ L pour $100$ km.\n\n${t === 1 ? `À $${v0}$ km/h, un trajet de $${D}$ km dure $${D} \\div ${v0} = ${h}$ heures.` : `Pour $${D}$ km, il faut $${c0} \\times ${nb(D / 100)} = ${nb(lit)}$ litres.`}`,
              fautes: t === 1
                ? [{ a: String(v0), m: 'C\'est la vitesse la plus économe. On demande la durée du trajet à cette vitesse.' }, { a: rep(c0 * D / 100), m: 'C\'est le nombre de litres consommés. On demande une durée, en heures.' }, { a: String(c0), m: 'C\'est la consommation pour $100$ km. Pour une durée, c\'est la vitesse qu\'il faut lire.' }]
                : [{ a: String(c0), m: 'C\'est la consommation pour $100$ km seulement. Le trajet n\'a pas cette longueur.' }, { a: String(v0), m: 'C\'est la vitesse la plus économe, lue sur l\'axe horizontal. La consommation se lit sur l\'axe vertical.' }, { a: String(c0 * D), m: 'La consommation lue vaut pour $100$ km, et non pour un seul kilomètre.' }, { a: rep(D / 100), m: 'C\'est le nombre de fois $100$ km dans le trajet. Il reste à utiliser la consommation.' }]
            });
          }
        ],
        3: [
          () => { // compter les solutions
            const r = pick([0, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4]), { n, k } = cherche(() => { const c = profil(r > 3 ? 4 : rnd(3, 4)), y = c.map((p) => p.y); return { n: c, k: rnd(0, 1) ? rnd(min(y) - 2, max(y) + 2) : pick(y) }; }, (t) => compte(t.n, t.k) === r);
            const mor = n.slice(1).map((p, i) => ({ a: n[i], b: p, ok: entre(k, p.y, n[i].y) })), bouts = n.filter((p) => p.y === k), dbl = mor.filter((m) => m.ok || m.a.y === k || m.b.y === k).length;
            return exo({
              title: 'Compter des solutions dans un tableau de variations', skill: 'Exploiter un tableau de variations pour une équation',
              statement: `Voici le tableau de variations d'une fonction $f$, dont la courbe est tracée d'un seul tenant.${tab(n)}Combien l'équation $f(x) = ${k}$ a-t-elle de solutions ?`, answer: String(r),
              hint1: `Suis les flèches une par une. Le nombre $${k}$ se trouve-t-il sur leur chemin ?`, hint2: `Compte une solution pour chaque flèche qui passe par $${k}$. Si $${k}$ est écrit au bout de deux flèches, il ne compte qu'une fois.`,
              solution: `${mor.map((m) => `• De $${m.a.y}$ à $${m.b.y}$, ${m.ok ? `une solution, car $${k}$ est entre ces deux valeurs` : m.a.y === k || m.b.y === k ? `la solution est $${(m.a.y === k ? m.a : m.b).x}$, car $${k}$ est au bout de la flèche` : `aucune solution, car $${k}$ n'est pas entre ces deux valeurs`}.`).join('\n')}\n\n${bouts.length && dbl > r ? `La solution $${bouts[0].x}$ est au bout de deux flèches, on la compte une seule fois. ` : ''}L'équation $f(x) = ${k}$ a ${r === 0 ? 'donc $0$ solution' : r === 1 ? 'donc une seule solution' : `donc $${r}$ solutions`}.`,
              fautes: trie(String(r), [
                { a: dbl > r ? String(dbl) : [], m: 'As-tu compté deux fois un même nombre, écrit au bout de deux flèches ? Il ne donne qu\'une solution.' },
                { a: ['0', '1', '2', '3', '4', '5'], m: 'Reprends les flèches une par une : le nombre cherché est-il compris entre les deux valeurs écrites à leurs bouts ? Regarde aussi ces valeurs elles-mêmes.' }
              ])
            });
          },
          () => { // balayage
            const { S, c, p, b, xM, M, z } = cherche(() => { const S = rnd(5, 15), c = rnd(0, 9), p = rnd(2, 4), b = S + rnd(0, 1); let x0 = 0, m = c; for (let x = 0; x < b; x += p) if (x * (S - x) + c > m) { m = x * (S - x) + c; x0 = x; } return { S, c, p, b, xM: x0, M: m, z: rnd(0, 2) ? 0 : 1 }; }, (t) => t.xM > 0 && t.xM !== t.S / 2 && t.xM !== t.p && !(t.z && [t.S, t.b, t.c].includes(t.xM)) && t.M !== t.c);
            const f = (x) => x * (S - x) + c, X = []; for (let x = 0; x < b; x += p) X.push(x);
            const vrai = S * S / 4 + c, fin = X[X.length - 1];
            return exo({
              title: 'Ce que trouve un balayage', skill: 'Approcher un maximum avec Python',
              statement: `Ce programme cherche le maximum d'une fonction par balayage.${programme(['def f(x):', `    return x * (${S} - x)${c ? ` + ${c}` : ''}`, '', 'M = f(0)', 'xM = 0', `for x in range(0, ${b}, ${p}):`, '    if f(x) > M:', '        M = f(x)', '        xM = x', z ? 'print(xM)' : 'print(M)'], 'python')}*On rappelle que \`range(0, ${b}, ${p})\` donne ${X.slice(0, 3).map((x) => `$${x}$`).join(', ')}… en restant strictement inférieur à $${b}$.*\n\nQuel nombre ce programme affiche-t-il ?`, answer: String(z ? xM : M),
              hint1: 'Quelles sont toutes les valeurs prises par $x$ dans la boucle ?', hint2: `Calcule l'image de chacune de ces valeurs : ${X.map((x) => `$${x}$`).join(', ')}. ${z ? 'Que garde-t-on dans \`xM\` ?' : 'Que garde-t-on dans \`M\` ?'}`,
              solution: `La boucle calcule ces images :\n\n| $x$ | ${X.map((x) => `$${x}$`).join(' | ')} |\n|${'---|'.repeat(X.length + 1)}\n| $f(x)$ | ${X.map((x) => `$${f(x)}$`).join(' | ')} |\n\nLa plus grande est $${M}$, obtenue pour la première fois avec $x = ${xM}$. Le programme affiche donc $${z ? xM : M}$.\n\nLe vrai maximum de cette fonction est $${nb(vrai)}$, atteint en $${nb(S / 2)}$ : le balayage ne l'a pas vu, car il ne calcule pas cette image.`,
              fautes: trie(String(z ? xM : M), [
                { a: String(z ? M : xM), m: z ? 'C\'est la plus grande image trouvée, la valeur de \`M\`. Relis la dernière ligne du programme.' : 'C\'est la valeur de $x$ gardée dans \`xM\`. Relis la dernière ligne du programme.' },
                { a: z ? X.filter((x) => x !== xM && f(x) === M).map(String) : [], m: 'L\'image de ce nombre est bien la plus grande. Mais la condition est **stricte** : la variable \`xM\` change-t-elle quand une image est égale à \`M\` ?' },
                { a: z ? rep(S / 2) : rep(vrai), m: 'Le programme ne calcule pas l\'image de tous les nombres. Écris les valeurs prises par $x$ dans la boucle.' },
                { a: z ? [String(fin)] : [String(f(fin)), String(c)], m: 'Le programme garde la plus grande image rencontrée, pas la première ni la dernière. Que se passe-t-il quand la condition est fausse ?' },
                { a: X.map((x) => String(z ? x : f(x))), m: 'Cette valeur est bien rencontrée dans la boucle, mais une autre image est plus grande. Calcule-les toutes.' }
              ])
            });
          },
          () => { // démonstration à ordonner
            const t = rnd(0, 3), a0 = 'Soient $a$ et $b$ deux réels', fin = (s) => `La fonction $f$ ${s > 0 ? 'conserve' : 'inverse'} l'ordre : elle est strictement ${SENS(s)}`;
            if (t < 2) {
              const m = (t ? 1 : -1) * rnd(2, 9), p = rnd(-9, 9, [0]), s = Math.sign(m);
              return ordre({
                titre: 'Démontrer un sens de variation, étape par étape', competence: 'Démontrer un sens de variation avec la définition', sujet: `On veut démontrer que la fonction $f(x) = ${poly([m, p])}$ est strictement ${SENS(s)} sur $\\mathbb{R}$.`, redaction: true,
                etapes: [`${a0} tels que $a < b$.`, `On calcule la différence de leurs images : $f(b) - f(a) = (${m}b ${plus(p)}) - (${m}a ${plus(p)})$.`, `On réduit cette différence, puis on factorise : elle est égale à $${m}(b - a)$.`, `Dans ce produit, $b - a > 0$ et $${m} ${s > 0 ? '>' : '<'} 0$ : le produit est ${s > 0 ? 'positif' : 'négatif'}.`, `Ainsi $f(b) - f(a) ${s > 0 ? '>' : '<'} 0$, c'est-à-dire $f(a) ${s > 0 ? '<' : '>'} f(b)$.`],
                retenir: `${fin(s)} sur $\\mathbb{R}$.`, indice: 'On part de deux nombres rangés, on étudie la différence de leurs images, et on finit par comparer ces images.'
              });
            }
            const s = t === 2 ? 1 : -1, c = rnd(1, 9), k = rnd(2, 5), I = s > 0 ? '[0 ; +\\infty[' : ']-\\infty ; 0]';
            return ordre({
              titre: 'Démontrer un sens de variation, étape par étape', competence: 'Démontrer un sens de variation avec la définition', sujet: `On veut démontrer que la fonction $f(x) = ${k}x^2 + ${c}$ est strictement ${SENS(s)} sur $${I}$.`, redaction: true,
              etapes: [`${a0} de $${I}$ tels que $a < b$.`, `On calcule la différence de leurs images : $f(b) - f(a) = (${k}b^2 + ${c}) - (${k}a^2 + ${c})$.`, `On réduit cette différence : elle est égale à $${k}(b^2 - a^2)$.`, `On factorise la parenthèse obtenue : $${k}(b - a)(b + a)$.`, `Dans ce dernier produit, $${k} > 0$, $b - a > 0$ et $b + a ${s > 0 ? '>' : '<'} 0$ : il est ${s > 0 ? 'positif' : 'négatif'}.`, `Ainsi $f(b) - f(a) ${s > 0 ? '>' : '<'} 0$, c'est-à-dire $f(a) ${s > 0 ? '<' : '>'} f(b)$.`],
              retenir: `${fin(s)} sur $${I}$.`, indice: 'On part de deux nombres rangés, on étudie la différence de leurs images, et on finit par comparer ces images.'
            });
          },
          () => { // tableau mal lu
            const { n, F, k, u, w, e } = cherche(() => { const c = profil(3), j = rnd(1, 4), y = c.map((p) => p.y), u0 = rnd(2 * c[1].x + 1, 2 * c[2].x - 2) / 2; return { n: c, F: j, k: rnd(min(y) + 1, max(y) - 1), u: u0, w: u0 + 0.5, e: rnd(0, 1) }; }, ({ n: c, k: q, F: j }) => { const y = c.map((p) => p.y), M = c.find((p) => p.y === max(y)); return !y.includes(q) && M.x !== M.y && (j !== 2 || M.y >= 0) && (j !== 1 || ![0, 2].some((i) => min([c[0].y, c[1].y]) >= c[i].x && max([c[0].y, c[1].y]) <= c[i + 1].x)); }); // phrase 1 : l'intervalle des images n'est sous aucune flèche de même sens
            const y = n.map((p) => p.y), M = max(y), xM = n.find((p) => p.y === M).x, m = min(y), s = n[1].y > n[0].y ? 1 : -1, r = compte(n, k), [a, b, c] = n, p = prenom();
            const local = n.slice(1, 3).find((q) => q.y === max([b.y, c.y])).y, fauxM = e && local !== M ? local : xM, ord = [min([a.y, b.y]), max([a.y, b.y])], fr = r === 1 ? 2 : r - 1, sg = (F === 3 ? s : -s) > 0 ? '<' : '>', sgB = -s > 0 ? '<' : '>', pl2 = (z) => (z === 1 ? 'une solution' : `$${z}$ solutions`);
            const L4 = [
              F === 1 ? `$f$ est ${SENS(s)} sur $${iv(...ord)}$.` : `$f$ est ${SENS(s)} sur $${iv(a.x, b.x)}$.`,
              `Le maximum de $f$ est $${F === 2 ? fauxM : M}$.`,
              `Comme $${nb(u)} < ${nb(w)}$, on a $f(${nb(u)}) ${sg} f(${nb(w)})$.`,
              `L'équation $f(x) = ${k}$ a ${pl2(F === 4 ? fr : r)}.`
            ];
            const pq = [`Les nombres $${ord[0]}$ et $${ord[1]}$ sont des images, lues sur la deuxième ligne. $f$ est ${SENS(s)} sur $${iv(a.x, b.x)}$.`, `La plus grande valeur de la deuxième ligne est $${M}$ : c'est le maximum${fauxM === xM ? `, et il est atteint en $${xM}$` : `. Le nombre $${fauxM}$ est au sommet d'une flèche, mais ce n'est pas la plus grande image`}.`, `Sur $${iv(b.x, c.x)}$, $f$ est strictement ${SENS(-s)} : elle ${s > 0 ? 'inverse' : 'conserve'} l'ordre, donc $f(${nb(u)}) ${sgB} f(${nb(w)})$.`, `En suivant les flèches, on passe ${r === 1 ? 'une seule fois' : `$${r}$ fois`} par la valeur $${k}$ : l'équation a ${pl2(r)}.`][F - 1];
            return exo({
              title: 'Trouver l\'erreur : un tableau de variations mal lu', skill: 'Contrôler la lecture d\'un tableau de variations',
              statement: `Voici le tableau de variations d'une fonction $f$, dont la courbe est tracée d'un seul tenant.${tab(n)}${p.nom} en déduit quatre phrases :\n\n${L4.map((l, i) => `**Phrase ${i + 1}** : ${l}`).join('\n\n')}\n\nUne seule est fausse. Laquelle ? *Écrire seulement son numéro.*`, answer: String(F),
              hint1: 'Pour chaque phrase, demande-toi si les nombres cités sont des valeurs de $x$ ou des images.', hint2: 'Un intervalle de variation se lit sur la première ligne, un maximum sur la deuxième. Pour comparer deux images, regarde la flèche. Pour une équation, suis toutes les flèches.',
              solution: `C'est la phrase $${F}$ qui est fausse.\n\n${pq}`,
              fautes: [{ a: ['1', '2', '3', '4'].filter((i) => i !== String(F)), m: 'Cette phrase est juste. Vérifie chacune des autres avec la ligne du tableau qui convient : valeurs de $x$, ou images ?' }]
            });
          },
          () => { // hauteur d'une balle
            const T0 = rnd(7, 20) / 10, h0 = pick([1.2, 1.4, 1.5, 1.6, 1.8]), R2 = (x) => Math.round(x * 100) / 100, g = R2(5 * T0 * T0), H = R2(g + h0), p = prenom();
            return exo({
              title: 'De combien monte la balle ?', skill: 'Utiliser un extremum dans une situation',
              statement: `${p.nom} lance une balle vers le haut. Sa hauteur, en mètres, $t$ secondes après le lancer, est $h(t) = ${nb(H)} - 5(t - ${nb(T0)})^2$.\n\nDe combien de mètres la balle monte-t-elle au-dessus de son point de départ ?`, answer: rep(g), acceptedAnswers: [`${rep(g)} m`],
              hint1: 'Il faut deux hauteurs : la hauteur maximale, et la hauteur au moment du lancer.', hint2: `Un carré est positif ou nul : $h(t)$ ne dépasse jamais $${nb(H)}$. Pour le lancer, remplace $t$ par $0$.`,
              solution: `Un carré est positif ou nul, donc $h(t) \\leqslant ${nb(H)}$, et $h(${nb(T0)}) = ${nb(H)}$ : la hauteur maximale est $${nb(H)}$ m.\n\nAu moment du lancer, $t = 0$ : la hauteur est $${nb(H)} - 5 \\times ${T0 === 1 ? '1' : nb(T0)}^2 = ${nb(H)} - ${nb(g)} = ${nb(h0)}$ m.\n\nLa balle est montée de $${nb(H)} - ${nb(h0)} = ${nb(g)}$ m.`,
              fautes: trie(rep(g), [
                { a: rep(H), m: 'C\'est la hauteur maximale au-dessus du sol. Mais la balle n\'est pas partie du sol : à quelle hauteur était-elle à l\'instant $0$ ?' },
                { a: rep(h0), m: 'C\'est la hauteur de départ. Il reste à la comparer à la hauteur maximale.' },
                { a: rep(T0), m: 'C\'est l\'instant où la balle est au plus haut, en secondes. On demande une longueur, en mètres.' },
                { a: rep(H - 5), m: 'Tu as retiré $5$ à la hauteur maximale. Pour $t = 0$, la parenthèse n\'est pas nulle, et son carré est multiplié par $5$.' }
              ])
            });
          }
        ],
        4: [
          () => { // combien d'entiers k ?
            const L0 = rnd(2, 5), { n, r, K, R, naif, moins } = cherche(() => { const c = profil(3), y = c.map((p) => p.y), K = [], j = rnd(1, 3); for (let k = min(y); k <= max(y); k++) K.push(k); return { n: c, r: j, K, R: K.filter((k) => compte(c, k) === j), naif: K.filter((k) => c.slice(1).filter((p, i) => k >= min([p.y, c[i].y]) && k <= max([p.y, c[i].y])).length === j).length, moins: K.filter((k) => compte(c, k) >= j).length }; }, (t) => t.R.length === L0 && t.R.length !== t.r && t.naif !== L0 && (t.r === 3 || t.moins !== L0));
            const tri = n.map((p) => p.y).sort((u, v) => u - v), mots = ['', 'une solution', 'deux solutions', 'trois solutions'];
            return exo({
              title: 'Combien de valeurs de k conviennent ?', skill: 'Relier un tableau de variations et un nombre de solutions',
              statement: `Voici le tableau de variations d'une fonction $f$, dont la courbe est tracée d'un seul tenant.${tab(n)}Pour combien d'**entiers** $k$ l'équation $f(x) = k$ a-t-elle exactement ${mots[r]} ?`, answer: String(R.length),
              hint1: 'Commence par une des quatre images, puis prends un entier compris entre deux d\'entre elles : combien de flèches passent par cette valeur ?', hint2: `Range les quatre images : $${tri.join('$, $')}$. Le nombre de solutions ne peut changer qu'en ces valeurs. Étudie-les à part.`,
              solution: `On range les quatre images : $${tri.join(' < ')}$. Entre deux images qui se suivent, le nombre de solutions ne change pas. On compte les solutions pour ces images et entre elles.\n\n| $k$ | solutions |\n|---|---|\n${[].concat(...tri.map((v, i) => [[`$k = ${v}$`, compte(n, v)], ...(i < 3 && tri[i + 1] - v > 1 ? [[`$${v} < k < ${tri[i + 1]}$`, compte(n, v + 0.5)]] : [])])).map(([t, c]) => `| ${t} | $${c}$ |`).join('\n')}\n\nLes entiers qui donnent exactement ${mots[r]} sont : $${R.join('$, $')}$. Il y en a $${R.length}$.`,
              fautes: trie(String(R.length), [
                { a: String(naif), m: 'Ton compte est-il juste pour les images écrites dans le tableau ? Au bout de deux flèches, un nombre ne donne qu\'une solution.' },
                { a: r === 3 ? [] : String(moins), m: 'Relis le mot « exactement » : les entiers qui donnent davantage de solutions ne conviennent pas.' },
                { a: K.map((_, i) => String(i)), m: 'Teste chaque entier, un par un : combien de fois les flèches passent-elles par cette valeur ? Vérifie à part les quatre images du tableau.' }
              ])
            });
          },
          () => { // recette d'un spectacle
            const { p, n, k, z } = cherche(() => ({ p: rnd(12, 24), n: rnd(4, 14), k: pick([5, 10, 20]), z: rnd(0, 2) }), (t) => (t.p - t.n) % 2 === 0 && t.p - t.n >= 4 && t.n * t.k >= 40 && t.n * t.k <= 200 && (t.p + t.n) * t.k / 2 <= 300);
            const x = (p - n) / 2, prix = (p + n) / 2, Nb = k * prix, N0 = n * k, M = k * prix * prix, bon = z ? prix : Nb;
            return exo({
              title: 'Le prix du billet qui rapporte le plus', skill: 'Résoudre un problème d\'optimisation',
              statement: `Un théâtre vend ses billets $${p}$ € et accueille $${N0}$ spectateurs. Une étude prévoit que chaque baisse de $1$ € attire $${k}$ spectateurs de plus.\n\nAprès une baisse de $x$ euros, la recette est donc $R(x) = (${p} - x)(${N0} + ${k}x)$. On admet que $R(x) = ${nb(M)} - ${k}(x - ${x})^2$ pour tout $x$ de $[0 ; ${p}]$.\n\n${z ? 'À quel **prix**, en euros, faut-il vendre le billet pour que la recette soit maximale ?' : 'Combien de **spectateurs** le théâtre accueille-t-il quand la recette est maximale ?'}`, answer: String(bon),
              hint1: 'Pour quelle valeur de $x$ la recette est-elle maximale ? Regarde le carré.', hint2: `Le nombre $x$ est une **baisse** de prix. ${z ? 'Quel est alors le prix du billet ?' : 'Combien de spectateurs de plus attire-t-elle ?'}`,
              solution: `Un carré est positif ou nul, donc $-${k}(x - ${x})^2 \\leqslant 0$ et $R(x) \\leqslant ${nb(M)}$. Cette valeur est atteinte pour $x = ${x}$.\n\nMais $x$ est la **baisse** du prix. ${z ? `Le billet doit être vendu $${p} - ${x} = ${prix}$ €.` : `Avec une baisse de $${x}$ €, le théâtre accueille $${N0} + ${k} \\times ${x} = ${Nb}$ spectateurs.`}\n\nOn contrôle : $${prix}$ € et $${Nb}$ spectateurs donnent $${prix} \\times ${Nb} = ${nb(M)}$ €, contre $${p} \\times ${N0} = ${nb(p * N0)}$ € au départ.`,
              fautes: trie(String(bon), [
                { a: String(x), m: 'C\'est la baisse de prix qui convient. Relis la question : ce n\'est pas cette baisse que l\'on demande.' },
                { a: String(M), m: 'C\'est la recette maximale, en euros. Relis la question : pour quelle baisse est-elle atteinte, et qu\'en déduit-on ?' },
                { a: String(z ? p + x : N0 + x), m: z ? 'Tu as augmenté le prix. Dans l\'énoncé, $x$ est une baisse.' : `Chaque baisse de $1$ € attire $${k}$ spectateurs de plus, et non un seul.` },
                { a: String(z ? Nb : prix), m: z ? 'C\'est le nombre de spectateurs. On demande le prix du billet.' : 'C\'est le prix du billet, en euros. On demande le nombre de spectateurs.' },
                { a: String(z ? p : N0), m: 'C\'est la situation de départ, sans baisse de prix. La recette n\'y est pas maximale.' },
                { a: z ? [] : String(k * x), m: 'C\'est le nombre de spectateurs **en plus**. Il y en avait déjà avant la baisse.' }
              ])
            });
          },
          () => { // rectangle sous une droite
            const { m, a, z } = cherche(() => ({ m: pick([0.5, 1.5, 2, 2.5, 3]), a: 2 * rnd(2, 12), z: rnd(0, 1) }), ({ m: d, a: u, z: j }) => { const v = d * u, r = j ? u + v : Math.max(u, v) / 2; return v >= 4 && v <= 30 && v % 2 === 0 && ![u * v / 4, u, v].includes(r) && u * v / 4 !== (u + v) / 2; });
            const b = m * a, x = a / 2, y = b / 2, A = x * y, P = a + b, e = 190 / Math.max(a, b), O = [30, 200], X = (t) => 30 + t * e, Y = (t) => 200 - t * e, xm = a * 0.32, ym = b - m * xm;
            const dessin = fig(`Repère d'origine O. Un segment descend du point (0 ; ${b}) au point (${a} ; 0). M est un point de ce segment. Le rectangle OPMQ a deux côtés sur les axes : P est sous M sur l'axe des abscisses, Q est à gauche de M sur l'axe des ordonnées.`,
              polygone([O, [X(xm), 200], [X(xm), Y(ym)], [30, Y(ym)]], { fond: C.bleu, f: 0.18, c: C.bleu, w: 2 }) + fleche([30, 200], [X(a) + 26, 200], { c: C.encre, w: 1.6 }) + fleche([30, 200], [30, Y(b) - 24], { c: C.encre, w: 1.6 }) + L(30, Y(b), X(a), 200, { c: C.rouge, w: 2.6 })
              + T(X(xm) + 6, Y(ym) - 6, 'M', { a: 'start', t: 15, g: 700 }) + T(X(xm), 218, 'P', { t: 15 }) + T(20, Y(ym) + 5, 'Q', { t: 15, a: 'end' }) + T(20, 216, 'O', { t: 15, a: 'end' }) + T(22, Y(b) + 5, String(b), { t: 14, a: 'end' }) + T(X(a), 218, String(a), { t: 14 }));
            const f = nb(m);
            return exo({
              title: 'Le plus grand rectangle sous un segment', skill: 'Modéliser et résoudre un problème d\'optimisation',
              statement: `Le point $M$ se déplace sur le segment d'équation $y = ${b} - ${f}x$, avec $0 \\leqslant x \\leqslant ${a}$. On note $x$ son abscisse.${dessin}L'aire du rectangle $OPMQ$ est $A(x) = x(${b} - ${f}x)$. On admet que $A(x) = ${nb(A)} - ${f}(x - ${x})^2$.\n\nQuel est le **${z ? 'périmètre' : 'plus grand côté'}** du rectangle quand son aire est maximale ?`, answer: String(z ? P : Math.max(x, y)),
              hint1: 'Pour quelle valeur de $x$ l\'aire est-elle maximale ?', hint2: `Cette valeur est la longueur du côté $[OP]$. L'autre côté est l'ordonnée de $M$ : $${b} - ${f}x$.`,
              solution: `Un carré est positif ou nul, donc $A(x) \\leqslant ${nb(A)}$. Cette valeur est atteinte pour $x = ${x}$.\n\nAlors $OP = ${x}$ et $OQ = ${b} - ${f} \\times ${x} = ${y}$.\n\n${z ? `Le périmètre est $2 \\times (${x} + ${y}) = ${P}$.` : `Le plus grand côté mesure $${Math.max(x, y)}$.`} On contrôle l'aire : $${x} \\times ${y} = ${nb(A)}$.`,
              fautes: trie(String(z ? P : Math.max(x, y)), [
                { a: String(A), m: 'C\'est l\'aire maximale. On demande une longueur : quelles sont les dimensions du rectangle à ce moment-là ?' },
                { a: String(z ? x + y : Math.min(x, y)), m: z ? 'C\'est la somme de deux côtés seulement. Un rectangle en a quatre.' : 'C\'est la longueur d\'un seul des deux côtés. Calcule aussi l\'autre, puis compare.' },
                { a: z ? [String(x), String(y)] : [], m: 'C\'est la longueur d\'un seul côté. Il faut les deux côtés pour le périmètre.' },
                { a: [String(a), String(b)], m: 'C\'est une longueur du grand triangle, celui formé par les axes et le segment. Le rectangle est plus petit.' }
              ])
            });
          },
          () => { // valeurs entières possibles
            const { X, V, s, q } = cherche(() => { const x = [rnd(-6, 0)]; for (let i = 0; i < 3; i++) x.push(x[i] + rnd(2, 4)); const g = pick([-1, 1]), v = [rnd(-9, 9)]; for (let i = 0; i < 3; i++) v.push(v[i] + g * rnd(3, 8)); const j = rnd(0, 2); return { X: x, V: v, s: g, q: { j, x: rnd(x[j] + 1, x[j + 1] - 1) } }; }, ({ X: x, V: v, q: { j } }) => v.every((e) => va(e) <= 15) && x[j + 1] - x[j] !== va(v[j + 1] - v[j]));
            const [u, v] = [V[q.j], V[q.j + 1]], lo = Math.min(u, v), hi = Math.max(u, v), r = hi - lo - 1, t = X.map((x, i) => `$f(${x}) = ${V[i]}$`);
            return exo({
              title: 'Quelles valeurs cette image peut-elle prendre ?', skill: 'Encadrer une image avec le sens de variation',
              statement: `Une fonction $f$ est strictement ${SENS(s)} sur $${iv(X[0], X[3])}$. On sait que ${liste(t)}.\n\nOn sait aussi que $f(${q.x})$ est un nombre **entier**. Combien de valeurs différentes $f(${q.x})$ peut-il prendre ?`, answer: String(r),
              hint1: `Entre quels nombres de l'énoncé, les plus proches possible, se trouve $${q.x}$ ?`, hint2: `$${X[q.j]} < ${q.x} < ${X[q.j + 1]}$. Que peut-on en déduire pour $f(${q.x})$ ? Les inégalités sont-elles strictes ?`,
              solution: `On a $${X[q.j]} < ${q.x} < ${X[q.j + 1]}$, et $f$ est strictement ${SENS(s)} : elle ${s > 0 ? 'conserve' : 'inverse'} l'ordre.\n\nDonc $f(${X[q.j]}) ${s > 0 ? '<' : '>'} f(${q.x}) ${s > 0 ? '<' : '>'} f(${X[q.j + 1]})$, c'est-à-dire $${lo} < f(${q.x}) < ${hi}$.\n\nLes entiers strictement compris entre $${lo}$ et $${hi}$ sont $${Array.from({ length: r }, (_, i) => lo + 1 + i).join('$, $')}$ : il y en a $${r}$.`,
              fautes: trie(String(r), [
                { a: String(r + 2), m: 'La fonction est **strictement** monotone : deux nombres différents ont des images différentes. Les deux valeurs du bord sont-elles possibles ?' },
                { a: String(r + 1), m: 'C\'est l\'écart entre les deux valeurs qui encadrent l\'image. Écris la liste des entiers strictement compris entre elles.' },
                { a: String(va(V[3] - V[0]) - 1), m: 'Tu as utilisé les images des bornes de l\'intervalle. Deux autres nombres de l\'énoncé donnent un encadrement plus serré.' },
                { a: String(X[q.j + 1] - X[q.j] - 1), m: 'Tu as compté des valeurs de $x$. On cherche les valeurs possibles de l\'image.' }
              ])
            });
          },
          () => { // dichotomie
            const { a, k, dec, c } = cherche(() => ({ a: rnd(0, 6), k: rnd(3, 98), dec: rnd(0, 1), c: 10 * rnd(5, 12) }), (t) => { const r = Math.sqrt(t.k); return r > t.a && r < t.a + 4 && r % 1 !== 0 && t.c - t.k > 5; });
            const f = (x) => (dec ? c - x * x : x * x), cible = dec ? c - k : k, e = [[a, a + 4]], M = []; for (let i = 0; i < 3; i++) { const [u, v] = e[i], m = (u + v) / 2; M.push(m); e.push(m * m < k ? [m, v] : [u, m]); }
            const I = ([u, v]) => `[${rep(u)};${rep(v)}]`, J = ([u, v]) => `$${iv(u, v)}$`, [u, v] = e[3], autre = u === M[2] ? [e[2][0], M[2]] : [M[2], e[2][1]], bon = I(e[3]);
            const inverse = (() => { let [g, d] = [a, a + 4]; for (let i = 0; i < 3; i++) { const m = (g + d) / 2; if (m * m < k) d = m; else g = m; } return [g, d]; })();
            return exo({
              title: 'Trois étapes de dichotomie', skill: 'Encadrer une solution par dichotomie',
              statement: `La fonction $f(x) = ${dec ? `${c} - x^2` : 'x^2'}$ est strictement ${SENS(dec ? -1 : 1)} sur $[0 ; +\\infty[$. L'équation $f(x) = ${cible}$ a une seule solution dans $${iv(a, a + 4)}$.\n\nÀ chaque étape, on coupe l'intervalle en son milieu et on garde la moitié qui contient la solution. Quel intervalle obtient-on après **trois** étapes ?\n\n*Écrire un intervalle, par exemple [21,5 ; 22].*`, answer: bon, answerType: 'intervalle',
              hint1: 'Calcule l\'image du milieu, compare-la au nombre cherché, puis utilise le sens de variation pour savoir quelle moitié garder.', hint2: `Première étape : $f(${M[0]}) = ${f(M[0])}$. Compare avec $${cible}$ : la solution est-elle plus petite ou plus grande que $${M[0]}$ ?`,
              solution: `La fonction est strictement ${SENS(dec ? -1 : 1)} : une image trop ${dec ? 'grande' : 'petite'} vient d'un nombre trop petit.\n\n${M.map((m, i) => `• Étape ${i + 1} : $f(${nb(m)}) = ${nb(f(m))} ${f(m) < cible ? '<' : '>'} ${cible}$. La solution est ${m * m < k ? 'plus grande' : 'plus petite'} que $${nb(m)}$ : on garde ${J(e[i + 1])}.`).join('\n')}\n\nAprès trois étapes, la solution est dans ${J(e[3])}.`,
              fautes: trie(bon, [
                { a: I(e[2]), m: 'C\'est l\'intervalle obtenu après deux étapes. Il reste à le couper une fois en son milieu.' },
                { a: [e[1], e[0]].map(I), m: 'La solution est bien dans cet intervalle, mais il est trop grand : continue à le couper en deux.' },
                { a: I(autre), m: 'Les deux premières étapes sont justes. À la dernière, compare l\'image du milieu au nombre cherché : quelle moitié faut-il garder ?' },
                { a: I(inverse), m: dec ? 'Cette fonction est décroissante : si l\'image du milieu est trop grande, la solution est-elle avant ou après le milieu ?' : 'Cette fonction est croissante : si l\'image du milieu est trop petite, la solution est-elle avant ou après le milieu ?' },
                { a: crochets(bon), m: 'Les bonnes valeurs. Dans une dichotomie, on garde les deux bornes : écris l\'intervalle avec des crochets fermés.' }
              ])
            });
          },
          () => { // vrai pour toutes les fonctions ?
            const P = cherche(() => {
              const a = rnd(-6, 0), c = a + rnd(2, 3), d = c + rnd(1, 2), b = d + rnd(2, 3), I = `$${iv(a, b)}$`, s = pick([-1, 1]), V = () => rnd(0, 1) === 1, l = [];
              { const v = V(), w = v === (s > 0); l.push({ t: `Si $f$ est ${SENS(s)} sur ${I}, alors son ${w ? 'minimum' : 'maximum'} sur ${I} est $f(${a})$.`, v, p: s > 0 ? `en partant de $${a}$, la courbe ne descend jamais : $f(${a})$ est la plus petite image` : `en partant de $${a}$, la courbe ne monte jamais : $f(${a})$ est la plus grande image` }); }
              { const v = V(); l.push(v ? { t: `Si $f(${a}) > f(${b})$, alors $f$ n'est pas croissante sur ${I}.`, v, p: 'une fonction croissante conserve l\'ordre : ces deux images ne le respectent pas' } : { t: `Si $f(${a}) < f(${b})$, alors $f$ est croissante sur ${I}.`, v, p: 'entre ces deux nombres, la courbe peut descendre puis remonter' }); }
              { const v = V(), k = rnd(1, 6); l.push(v ? { t: `Si $f$ est croissante sur ${I} et si $f(${a}) = ${k}$, alors $f(x) > 0$ pour tout $x$ de ${I}.`, v, p: `toutes les images sont supérieures ou égales à $${k}$` } : { t: `Si $f$ est croissante sur ${I} et si $f(${b}) = ${k}$, alors $f(x) > 0$ pour tout $x$ de ${I}.`, v, p: `$f(${a})$ peut être négatif : la courbe monte jusqu'à $${k}$, mais elle peut partir de très bas` }); }
              { const v = V(), M = rnd(2, 9); l.push(v ? { t: `Si le maximum de $f$ sur ${I} est $${M}$, alors l'équation $f(x) = ${M + 1}$ n'a pas de solution dans ${I}.`, v, p: `aucune image ne dépasse $${M}$` } : { t: `Si $f(x) \\leqslant ${M}$ pour tout $x$ de ${I}, alors le maximum de $f$ sur ${I} est $${M}$.`, v, p: `la valeur $${M}$ n'est peut-être jamais atteinte` }); }
              { const v = V(); l.push(v ? { t: `Si $f$ est croissante sur $${iv(a, c)}$ et sur $${iv(c, b)}$, alors $f$ est croissante sur ${I}.`, v, p: `les deux intervalles se touchent en $${c}$ : la courbe monte jusqu'à $f(${c})$, puis continue de monter` } : { t: `Si $f$ est croissante sur $${iv(a, c)}$ et sur $${iv(d, b)}$, alors $f(${c}) \\leqslant f(${d})$.`, v, p: `on ne sait rien entre $${c}$ et $${d}$ : la courbe peut y descendre beaucoup` }); }
              return melange(l).slice(0, 4);
            }, (l) => l.some((p) => p.v) && l.some((p) => !p.v));
            return multi({
              titre: 'Vrai pour toutes les fonctions ?', competence: 'Raisonner avec les définitions du chapitre', sujet: 'Dans chaque phrase, $f$ est une fonction définie sur l\'intervalle cité, et on ne sait rien d\'autre sur elle.', question: 'Quelles phrases sont vraies pour toutes les fonctions $f$ ?', propositions: P.map(phrase),
              indice: 'Pour chaque phrase, essaie de dessiner une courbe qui la contredit.', indice2: 'Une seule courbe qui contredit la phrase suffit pour la rejeter. Pense à des courbes qui changent de sens, ou qui restent sous l\'axe des abscisses.'
            });
          }
        ]
      };
    }
  });
})();

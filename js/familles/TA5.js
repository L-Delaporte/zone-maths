/**
 * TA5 (Terminale spécialité, La fonction logarithme népérien) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/TA5.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, nb, fr, plus, poly, rep, exo, qcm, multi, ordre, tableau } = G.atelier;
  const { C, repere, polygone, L } = G.atelierFigures;
  const PI = '+\\infty', MI = '-\\infty', POS = ']0 ; +\\infty[';
  const net = (t) => +(t || '0').replace(/\s/g, ''), un = (t) => (t === '' || t === undefined ? 1 : t === '-' ? -1 : +t);
  /** a ln(x), sans écrire le coefficient 1 */
  const aln = (a, v = 'x') => `${a === 1 ? '' : a === -1 ? '-' : a}\\ln(${v})`;
  const ex = (p, d = 1) => (d === 1 && p === 1 ? 'e' : `e^{${d === 1 ? p : fr(p, d).replace('dfrac', 'frac')}}`);
  const fois = (k, u) => `${k === 1 ? '' : k}${u}`;
  /** Choix d'un QCM qui finit par « = v » */
  const fin = (v) => new RegExp(`= ${String(v).replace(/[\\^$.*+?()[\]{}|]/g, '\\$&')}$`);
  const E10 = ['', '10', '100', '1\\,000', '10\\,000'];

  // ---------------------------------------------------------------- erreurs des anciens types
  const M = {
    neutre: 'Reprends ton calcul étape par étape. À chaque ligne, contrôle deux points : la propriété du logarithme que tu utilises, puis le signe.',
    exposant: 'Compte les facteurs : dans $\\ln(a^n) = n\\ln(a)$, l\'exposant passe devant. Ajoute ou retire ensuite ces nombres selon le signe devant chaque logarithme.',
    seuil: 'Calcule la puissance pour ton nombre, puis pour l\'entier juste avant : seul le premier des deux doit remplir la condition.',
    ligne: 'Refais le calcul ligne par ligne. Quelle propriété du logarithme permet de passer d\'une ligne à la suivante ?',
    borne: 'Contrôle la borne : remplace $x$ par ce nombre dans $f(x)$, avec $\\ln(e^p) = p$. Obtiens-tu le second membre de l\'inéquation ?',
    cote: 'Contrôle avec la courbe : dans cet intervalle, les points sont-ils du bon côté de la valeur demandée ? Pense aussi au signe du nombre par lequel tu divises.'
  };
  const redige = {
    'Propriété algébrique du logarithme': [[/18/, 'Tu as additionné ou soustrait les nombres dans les logarithmes. Une somme de logarithmes est le logarithme d\'un produit.'], [/\(3\)/, 'C\'est $\\ln(24) - \\ln(8)$. Il reste un terme à ajouter.'], [/16/, 'Un signe moins devant un logarithme se traduit par une division, pas par une soustraction des nombres.']],
    'Dérivée de ln(u(x))': [[/\{1\}/, 'Il manque la dérivée de $u$ : $(\\ln u)\' = \\frac{u\'}{u}$, et non $\\frac{1}{u}$.'], [/\{x\}$/, 'Le dénominateur est $u(x)$ tout entier, et non $x$.'], [/\{3x\}/, 'Reprends la dérivée de $3x^2$ : l\'exposant passe devant et multiplie $3$.']],
    'Inéquation avec logarithme et puissances': [[/./, M.seuil]],
    'Croissance comparée en zéro': [[/infty/, '$\\ln(x)$ tend vers $-\\infty$, mais $x^2$ tend vers $0$ : c\'est une forme indéterminée. Lequel des deux l\'emporte ?'], [/-1/, 'Calcule $f(0{,}01)$ à la calculatrice pour contrôler.']]
  };

  Object.assign(G, {
    fautes_TA5(q, o) {
      if (redige[q.title]) return redige[q.title].map(([a, m]) => ({ a, m }));
      const s = q.statement, m = (re) => (s.match(re) || []).slice(1), x = (n, d = 1) => o.fraction(n, d);
      const val = (n, d = 1) => (q.options ? fin(fr(n, d).replace('dfrac', 'frac')) : x(n, d));
      const liste = () => {
        switch (q.title) {
          case 'Propriétés algébriques du logarithme': {
            const p = +m(/k\\ln\((\d+)\)/)[0], [a, b, c] = m(/\\ln\((\d+)\) \+ \\ln\((\d+)\) - \\ln\((\d+)\)/).map((n) => Math.round(Math.log(+n) / Math.log(p)));
            const k = (n) => (q.options ? new RegExp(`= ${n === 1 ? '' : n === -1 ? '-' : n}\\\\ln`) : String(n));
            return [[k(a + b + c), 'Tu as ajouté les trois exposants. Regarde le signe devant le dernier logarithme.'], ...(q.options ? [[/./, M.exposant]] : [[String(p ** (a + b - c)), `C'est le nombre placé dans le logarithme. On demande combien de fois on a $\\ln(${p})$.`], [String(a * b - c), 'Tu as multiplié les exposants. Les logarithmes s\'ajoutent : leurs coefficients aussi.'], [String(a - b - c), 'Regarde le signe devant chaque logarithme : le deuxième est-il ajouté ou retiré ?']])];
          }
          case 'Logarithme et exponentielle': {
            const [k, a, e] = m(/e\^\{(\d)\\ln\((\d+)\)\} - \\ln\((e(?:\^\{?-?\d+\}?)?)\)/), n = e === 'e' ? 1 : +e.replace(/[^\d-]/g, '');
            return [[val(k * a - n), `Tu as remplacé $e^{${k}\\ln(${a})}$ par $${k} \\times ${a}$. Écris d'abord $${k}\\ln(${a})$ sous la forme $\\ln(\\ldots)$.`], [val(k * a + n), `Deux points à revoir : $${k}\\ln(${a})$ s'écrit comme le logarithme d'une puissance, et $\\ln(e^y) = y$ garde son signe.`],
              [val(a ** k + n), 'Relis le signe entre les deux termes, et celui de l\'exposant dans le second logarithme.'], [val(a ** k), 'C\'est la valeur du premier terme. Il reste à soustraire le second.'], [val(a - n), `Que devient le facteur $${k}$ devant le logarithme ? Utilise $n\\ln(a) = \\ln(a^n)$.`], ...(q.options ? [[/./, M.neutre]] : [])];
          }
          case 'Ensemble de définition avec le logarithme': {
            const [a0, b0] = m(/\\ln\((-?\d*)x ([+-] \d+)\)/), a = un(a0), b = net(b0);
            return [[x(1 - b, a), 'Pour cette valeur, l\'expression entre parenthèses vaut $1$. À la borne du domaine, elle doit valoir $0$.'], [x(b, a), 'Remplace $x$ par ce nombre dans la parenthèse : obtiens-tu $0$ ? Revois le signe en changeant un terme de membre.'], ...(Math.abs(a) > 1 ? [[[x(a, b), x(-a, b)], 'Le quotient est à l\'envers : on divise par le coefficient de $x$.'], [[String(b), String(-b)], 'Il reste à diviser par le coefficient de $x$.']] : [])];
          }
          case 'Coefficient de $a\\ln(x)$ lu sur la courbe': {
            const [X, Y] = m(/B\((1\/e|e²|e) ; (.*?)\)/), y = net((Y || '').replace('−', '-')), [e] = m(/Calculer \$f\(e\^\{(-?\d+)\}\)/), P = { '1/e': -1, e: 1, 'e²': 2 }[X];
            if (e) return [[x(y, P), 'C\'est le coefficient $a$. Il reste à calculer l\'image demandée avec $f(x) = a\\ln(x)$.'], [String(y), 'C\'est l\'ordonnée de $B$. Elle sert à trouver $a$, puis on calcule une autre image.'], [x(y + e * P, P), 'Relis l\'expression de $f$ : le logarithme est multiplié par $a$, il ne lui est pas ajouté.'], [String(e * y), 'Le logarithme de l\'abscisse de $B$ ne vaut pas toujours $1$. Calcule d\'abord $a$, puis l\'image demandée.'], ['0', M.neutre]];
            if (X && X !== 'e') return [['0', 'C\'est l\'ordonnée de $A$, et $\\ln(1) = 0$ : ce point ne dit rien sur $a$. Utilise l\'autre point.'], [String(y), 'C\'est l\'ordonnée de $B$. Que vaut le logarithme de son abscisse ? Ce nombre multiplie $a$.'], [[String(2 * y), String(-2 * y)], 'Écris l\'image de l\'abscisse de $B$ en fonction de $a$, puis résous l\'équation obtenue.']];
          }
          return [['0', 'C\'est l\'ordonnée de $A$, et $\\ln(1) = 0$ : ce point ne dit rien sur $a$. Utilise l\'autre point.'], [['2,7', '2,72', '2,718'], 'C\'est l\'abscisse de $B$. Lis son ordonnée : c\'est $f(e)$.']];
          case 'Constante de $\\ln(x) + b$ lue sur la courbe': {
            const [X, Y] = m(/M\((1\/e|1|e²|e) ; (.*?)\)/), y = net((Y || '').replace('−', '-')), p = { '1/e': -1, 1: 0, e: 1, 'e²': 2 }[X], [e] = m(/Calculer \$f\(e\^\{(-?\d+)\}\)/);
            if (e) return [[String(y - p), 'C\'est la constante $b$. Il reste à calculer l\'image demandée avec $f(x) = \\ln(x) + b$.'], [String(y), 'C\'est l\'ordonnée de $M$. Elle sert à trouver $b$, puis on calcule une autre image.'], [String(e * (y - p)), 'Relis l\'expression de $f$ : la constante $b$ est ajoutée au logarithme, elle ne le multiplie pas.'], [String(+e + y), 'Tu as ajouté l\'ordonnée de $M$. Est-elle toujours égale à $b$ ? Tiens compte du logarithme de l\'abscisse de $M$.'], [String(+e + y + p), 'Reprends l\'équation en $b$ : un signe a changé en passant d\'un membre à l\'autre.']];
            return [[String(y), 'C\'est l\'ordonnée de $M$, donc l\'image de son abscisse. Que vaut le logarithme de cette abscisse ? N\'oublie pas ce terme.'], [String(y + p), 'Reprends l\'équation en $b$ : un signe a changé en passant d\'un membre à l\'autre.']];
          }
          case 'Retrouver $a$ et $b$ sur la courbe de $a\\ln(x) + b$': {
            const [a1, X, b1] = m(/A\(1 ; (.*?)\) et B\((1\/e|e²|e) ; (.*?)\)/), [A, B] = [a1, b1].map((t) => net((t || '').replace('−', '-'))), P = { '1/e': -1, e: 1, 'e²': 2 }[X], t = 'Traduis les deux points : chaque ordonnée est égale à $a\\ln(x) + b$, où $x$ est l\'abscisse du point. Remplace ensuite les deux logarithmes par leurs valeurs.';
            if (P !== 1) return [[`(${A};${(B - A) / P})`, 'Relis l\'ordre demandé : d\'abord $a$, le coefficient de $\\ln(x)$, puis $b$, la constante.'], [`(${B - A};${A})`, 'As-tu remplacé le logarithme de l\'abscisse de $B$ par sa valeur ? Il ne vaut pas $1$ ici.'], [[`(${A};${B})`, `(${B};${A})`], t]];
            return [[`(${A};${B - A})`, 'Relis l\'ordre demandé : d\'abord $a$, le coefficient de $\\ln(x)$, puis $b$, la constante.'], [[`(${A};${B})`, `(${B};${A})`, `(${B};${B - A})`], t]];
          }
          case 'Équation $\\ln(x) = \\ln(c)$': {
            const [k, a, sg, b] = m(/= (\d)\\ln\((\d+)\) ([+-]) \\ln\((\d+)\)/), K = +k, A = +a, B = +b, P = sg === '+', regle = P ? 'Une somme de logarithmes est le logarithme d\'un **produit**.' : 'Une différence de logarithmes est le logarithme d\'un **quotient**.';
            return [[val(A ** K + (P ? B : -B)), `Tu as ${P ? 'additionné' : 'soustrait'} les nombres placés dans les logarithmes. ${regle}`], [val(K * A + (P ? B : -B)), `Deux points à revoir : $${k}\\ln(${a}) = \\ln(${a}^${k})$, et le passage à un seul logarithme. ${regle}`],
              [P ? val(K * A * B) : val(K * A, B), `$${k}\\ln(${a})$ n'est pas $\\ln(${k} \\times ${a})$ : le coefficient devient un exposant.`], [P ? val(A * B) : val(A, B), `Tu as oublié le coefficient $${k}$ devant $\\ln(${a})$.`], [P ? val(A ** K, B) : val(A ** K * B), regle]];
          }
          case 'Équation avec logarithmes': {
            const S = (l) => (q.options ? `$S = \\{${l.join(' ; ')}\\}$` : l.length > 1 ? l.join(';') : String(l[0])), vide = q.options ? '$S = \\emptyset$' : 'aucune';
            const oubli = 'Remplace $x$ par la valeur trouvée dans chaque parenthèse de l\'énoncé. Le logarithme existe-t-il ?', [a, b] = m(/\\ln\(x \+ (\d+)\) = \\ln\((\d+)\)/).map(Number);
            if (a) { const r = Math.round((Math.sqrt(a * a + 4 * b) - a) / 2); return [[[S([-r - a]), S([-r - a, r]), S([r, -r - a])], oubli], [vide, 'Résous l\'équation du second degré, puis regarde si l\'une de ses racines est dans le domaine.'], [S([b]), 'Regroupe d\'abord les deux logarithmes de gauche : leur somme est le logarithme d\'un produit.'], ...(q.options ? [] : [[x(b - a, 2), 'Tu as additionné $x$ et l\'autre expression. Une somme de logarithmes est le logarithme d\'un produit.'], [String(r + a), 'Développe ta factorisation pour contrôler le signe des racines.']])]; }
            const [A, B, D, F] = m(/\\ln\((-?\d*)x(?: ([+-] \d+))?\) = \\ln\((-?\d*)x(?: ([+-] \d+))?\)/), n = net(F) - net(B), d = un(A) - un(D), v = n / d;
            return [[S([v]), oubli], [vide, 'Résous l\'équation sans les logarithmes, puis calcule les deux expressions pour la valeur trouvée. Sont-elles strictement positives ?'], [S([-v]), 'Reprends l\'équation du premier degré : un signe a changé en regroupant les termes.'], [S([un(A) * v + net(B)]), 'C\'est la valeur commune des deux expressions. On demande la valeur de $x$.'], ...(q.options ? [[/S/, 'Remplace $x$ par ce nombre dans les deux expressions : sont-elles égales ?']] : [])];
          }
          case 'Inéquation avec logarithmes': {
            const [a, b0, op, c0] = m(/\\ln\((\d*)x ([+-] \d+)\) ([<>]) \\ln\((\d+)\)/), A = un(a), b = net(b0), lo = [-b, A], hi = [+c0 - b, A], f = ([n, d]) => (q.options ? fr(n, d).replace('dfrac', 'frac') : x(n, d));
            const I = (u, v) => (q.options ? `$\\left]${u} ; ${v}\\right[$` : `]${u};${v}[`), inf = q.options ? '\\infty' : '∞';
            return [[I(`-${inf}`, f(hi)), op === '<' ? 'Dans cet intervalle, prends un nombre très petit : le logarithme de l\'énoncé existe-t-il ? Pense au domaine.' : 'Le logarithme est strictement croissant : garde-t-on le sens de l\'inégalité, ou le change-t-on ?'],
              [I(f(hi), `+${inf}`), 'Le logarithme est strictement croissant : garde-t-on le sens de l\'inégalité, ou le change-t-on ?'], [I(f(lo), f(hi)), 'Prends un nombre de cet intervalle et calcule les deux membres. L\'inégalité de l\'énoncé est-elle vraie ?'], [I(f(lo), `+${inf}`), 'C\'est l\'ensemble où le logarithme existe. Il reste à résoudre l\'inéquation.']];
          }
          case 'Dérivée de $\\ln(u)$': {
            const a = un(m(/\\ln\((\d*)x\^2/)[0]);
            return q.options ? [[/\{1\}\{/, 'Il manque la dérivée de $u$ : $(\\ln u)\' = \\frac{u\'}{u}$, et non $\\frac{1}{u}$.'], [/ln/, 'La dérivée de $\\ln$ n\'est pas $\\ln$ : c\'est la fonction inverse. Applique $(\\ln u)\' = \\frac{u\'}{u}$.'], [/x\^2.*\}\{\d*x\}$/, 'Le quotient est à l\'envers : la dérivée de $u$ est au numérateur.'], [/frac/, 'Reprends la dérivée de $x^2$ : l\'exposant passe devant.']]
              : [[String(a), 'Reprends la dérivée de $u$ : celle de $x^2$ n\'est pas $x$.'], ['1', 'Il manque la dérivée de $u$ au numérateur : $(\\ln u)\' = \\frac{u\'}{u}$.']];
          }
          case 'Dérivée d\'un produit avec $\\ln$': {
            const [a0, b0] = m(/f\(x\) = \((-?\d*)x ([+-] \d+)\)/), a = un(a0), b = net(b0), t = 'Un produit se dérive avec **deux** termes : $u\'v + uv\'$. En as-tu gardé un seul ?';
            return q.options ? [[/^f'\(x\) = \\frac\{-?\d+\}\{x\}$/, 'Tu as multiplié les deux dérivées. La dérivée d\'un produit est $u\'v + uv\'$.'], [/\{1\}\{x\}$/, 'Dans $uv\'$, la fonction $u$ reste entière : elle ne se réduit pas à $1$.'], [/./, t]]
              : [[[`(${a};0;0)`, `(0;${a};${b})`], t], [`(0;0;${a})`, 'Tu as multiplié les deux dérivées. La dérivée d\'un produit est $u\'v + uv\'$.'], [`(${a};0;1)`, 'Dans $uv\'$, la fonction $u$ reste entière : elle ne se réduit pas à $1$.'], [`(${a};${b};${a})`, 'Reprends le terme $uv\'$ : divise chaque terme de $u$ par $x$, puis range chaque nombre à sa place.']];
          }
          case 'Dérivée d\'un quotient avec $\\ln$': {
            const [a0, c0] = m(/\\frac\{(-?\d*)\\ln\(x\)(?: ([+-] \d+))?\}/), a = un(a0), ordreT = 'Au numérateur, l\'ordre compte : c\'est $u\'v - uv\'$, et non l\'inverse.';
            if (c0) {
              const c = net(c0), par = 'Écris $u\'v - uv\'$ avec des parenthèses autour de $u$ : la soustraction porte sur ses deux termes. Réduis ensuite.';
              const plusT = 'Le numérateur d\'un quotient contient une **soustraction** : $u\'v - uv\'$.', sg = (e) => (/-\s?\d*\\ln/.test(e) ? -1 : 1);
              return q.options ? q.options.filter((e, i) => i !== q.correctIndex).map((e) => [e, sg(e) !== Math.sign(a) ? par : /\{-?\d*\\ln\(x\) [+-]/.test(e) ? ordreT : plusT]) : [[`(${c - a};${a})`, ordreT], [`(${a + c};${-a})`, par], [`(${a + c};${a})`, plusT], [`(${a};0)`, 'Il manque le terme $uv\'$. Le numérateur est $u\'v - uv\'$.'], [`(${a};${-a})`, 'Dans $uv\'$, la fonction $u$ reste entière : as-tu gardé son terme constant ?']];
            }
            return q.options ? [[/\{\d*\\ln\(x\) - \d+\}/, ordreT], [/\+/, 'Le numérateur d\'un quotient contient une **soustraction** : $u\'v - uv\'$.'], [/./, 'La dérivée d\'un quotient n\'est pas le quotient des dérivées. Écris $u\'v - uv\'$, puis divise par $v^2$.']]
              : [[`(${-a};${a})`, ordreT], [`(${a};${a})`, 'Le numérateur d\'un quotient contient une **soustraction** : $u\'v - uv\'$.'], [`(${a};0)`, 'Il manque le terme $uv\'$. Le numérateur est $u\'v - uv\'$.']];
          }
          case 'Lecture graphique puis inéquation $f(x) \\ge 0$ ou $f(x) \\le 0$': case 'Lecture graphique puis inéquation avec un logarithme': {
            const bon = q.options[q.correctIndex], borne = (t) => t.replace(/\]0 ;|; \+\\infty\[|[$[\]\s]/g, '');
            return q.options.filter((t) => t !== bon).map((t) => [t, borne(t) === borne(bon) ? M.cote : M.borne]);
          }
          case 'Seuil et logarithme': case 'Placement à intérêts composés': {
            const nombre = (e) => +String(e).replace(/\\,|\s/g, '').replace('{,}', '.'), som = [...s.matchAll(/\$([\d\\,]+)\$ €/g)].map((e) => nombre(e[1])), t = nombre(m(/annuel de \$([\d{},]+)\\,\\%/)[0] || 0), k = som.length ? som[1] / som[0] : +m(/multiplié par \$(\d)\$/)[0];
            const n = q.options ? 0 : +q.answer, l = t ? Math.ceil(100 * (k - 1) / t - 1e-9) : 0;
            return [...(t && (q.options || Math.abs(l - n) > 2) ? [[q.options ? new RegExp(`^${l}\\D* ans$`) : String(l), 'Tu as ajouté les mêmes intérêts chaque année. Ici, les intérêts rapportent à leur tour : on multiplie chaque année par le même nombre.']] : []), [q.options ? /./ : [n - 2, n - 1, n + 1, n + 2].map(String), M.seuil]];
          }
          case 'Croissances comparées': {
            const a = m(/1 \+ \\frac\{(\d+)\}/)[0], zero = !a && q.options && !/infty/.test(q.options[q.correctIndex]) ? 'Cherche la limite de chaque terme, un par un. Tous les termes tendent-ils vers $0$ ?' : a ? 'Le logarithme tend vers $0$, mais $x$ tend vers $+\\infty$ : c\'est une forme indéterminée. Calcule la valeur pour $x = 1\\,000$.' : 'Deux termes qui tendent vers $+\\infty$ ne se compensent pas forcément. Factorise par $x$.';
            return q.options ? [[/^\S+ = 0$/, zero], [/infty/, a ? zero : 'Calcule l\'expression à la calculatrice, pour un $x$ très grand ou très proche de $0$ selon la question. Entre $x$ et $\\ln(x)$, lequel l\'emporte ?'], [/./, 'Calcule l\'expression à la calculatrice, pour un $x$ très grand ou très proche de $0$ selon la question.']] : a ? [['0', zero], ['1', 'La limite de référence demande la même quantité $h$ dans le logarithme et au dénominateur. As-tu compensé ?']] : [['0', 'Cherche la limite de chaque terme, un par un. Tous les termes tendent-ils vers $0$ ?'], ['1', 'Le numérateur et le dénominateur, ou les deux facteurs, ne varient pas à la même vitesse. Lequel l\'emporte ?']];
          }
          case 'Trouver l\'erreur : propriétés du logarithme': return [[['1', '2', '3', '4'], M.ligne]];
          case 'Corriger l\'erreur : propriétés du logarithme': { const t = s.split('**Ligne').pop().split('$')[1] || '', [n, d] = (t.match(/\\frac\{(\d+)\}\{(\d+)\}/) || t.match(/\\ln(?:\\left)?\((\d+)()/) || ['', 0, 1]).slice(1); return [[x(+n, +d || 1), 'C\'est le résultat du travail proposé, et il contient une erreur. Repars de la première ligne.']]; }
          default: return [];
        }
      };
      // une réponse que deux erreurs différentes peuvent donner reçoit un message neutre
      const l = liste().map(([a, t]) => [[a].flat().filter((e) => e !== q.answer), t]), n = {};
      l.forEach(([a]) => new Set(a).forEach((e) => { if (typeof e === 'string') n[e] = (n[e] || 0) + 1; }));
      const deux = Object.keys(n).filter((e) => n[e] > 1);
      return [...(deux.length ? [[deux, M.neutre]] : []), ...l.map(([a, t]) => [a.filter((e) => !deux.includes(e)), t])].filter(([a]) => a.length !== 0).map(([a, t]) => ({ a, m: t }));
    },

    familles_TA5() {
      return {
        1: [encadrer, signe, uneFonction, symetrie],
        2: [decomposer, domaine, decibels],
        3: [limite, extremum, changement, trouver],
        4: [demiVie, solutions, machines, rectangle, preuve]
      };
    }
  });

  // ---------------------------------------------------------------- palier 1
  const encadrer = () => {
    const T = { '-3': [0.07, 0.1, 0.12], '-2': [0.2, 0.25, 0.3], '-1': [0.4, 0.5, 0.7, 0.9], 0: [1.5, 2, 2.4], 1: [3, 4, 5, 6], 2: [8, 10, 12, 15, 18], 3: [25, 30, 40, 50], 4: [60, 75, 90, 120] };
    const X = { '-3': '0{,}05', '-2': '0{,}14', '-1': '0{,}37', 0: '1', 1: '2{,}7', 2: '7{,}4', 3: '20{,}1', 4: '54{,}6', 5: '148{,}4' };
    const n = rnd(-3, 4), c = pick(T[n]), K = [0, 1, 2, 3, 4].map((i) => i + (n < 1 ? -3 : 1));
    return exo({
      title: 'Encadrer un logarithme entre deux entiers', skill: 'Utiliser le lien entre logarithme et exponentielle',
      statement: `Voici des valeurs de $e^k$, arrondies au centième ou au dixième.\n\n${tableau([['$k$', ...K.map((k) => `$${k}$`)], ['$e^k$', ...K.map((k) => `$${X[k]}$`)]])}\n\nSans calculatrice, trouver l'entier $n$ tel que $n < \\ln(${nb(c)}) < n + 1$.`, answer: String(n),
      hint1: `$\\ln(${nb(c)})$ est l'exposant à donner à $e$ pour obtenir $${nb(c)}$.`, hint2: `Dans la seconde ligne du tableau, entre quelles valeurs se place $${nb(c)}$ ?`,
      solution: `Dans le tableau, $${nb(c)}$ est compris entre $e^{${n}}$ et $e^{${n + 1}}$.\n\nLa fonction $\\ln$ est strictement croissante et $\\ln(e^k) = k$, donc $${n} < \\ln(${nb(c)}) < ${n + 1}$ : l'entier cherché est $${n}$.`,
      fautes: [{ a: [n + 1, n + 2].map(String), m: `Compare $e$ à la puissance $n$ et $${nb(c)}$, avec ton nombre pour $n$ : lequel est le plus petit ?` }, { a: [n - 1, n - 2].map(String), m: `Compare $e$ à la puissance $n + 1$ et $${nb(c)}$, avec ton nombre pour $n$ : lequel est le plus grand ?` }]
    });
  };

  const signe = () => {
    const d = () => pick([0.2, 0.3, 0.4, 0.6, 0.7, 0.9]), [a, b] = cherche(() => [rnd(2, 9), rnd(3, 11)], ([p, q]) => p < q && G.gcd(p, q) === 1), k = rnd(2, 6), n = rnd(2, 12), [u, v, w] = [d(), d(), d()], [p, z] = cherche(() => [rnd(4, 12), rnd(2, 9)], ([s, t]) => s > t && G.gcd(s, t) === 1);
    const P = [
      [`$\\ln(${nb(u)})$`, true, `$${nb(u)}$ est compris entre $0$ et $1$, donc son logarithme est négatif`], [`$-\\ln(${nb(v)})$`, false, `$\\ln(${nb(v)})$ est négatif, donc son opposé est positif`],
      [`$\\ln\\left(${fr(a, b)}\\right)$`, true, `$${fr(a, b)} < 1$, donc son logarithme est négatif`], [`$\\ln\\left(${fr(p, z)}\\right)$`, false, `$${fr(p, z)} > 1$, donc son logarithme est positif`],
      [`$-\\ln(${n})$`, true, `$\\ln(${n})$ est positif, donc son opposé est négatif`], [`$e^{-${k}}$`, false, 'une exponentielle est toujours strictement positive'],
      [`$\\ln(e^{-${k}})$`, true, `ce nombre vaut $-${k}$`], [`$e^{\\ln(${nb(w)})}$`, false, `ce nombre vaut $${nb(w)}$`]
    ];
    const l = cherche(() => melange(P).slice(0, 4), (t) => { const c = t.filter((e) => e[1]).length; return c > 0 && c < 4; });
    return multi({
      titre: 'Signe d\'un nombre écrit avec un logarithme', competence: 'Trouver le signe d\'un logarithme sans calculatrice',
      sujet: 'Répondre sans calculatrice.', question: 'Quels nombres sont strictement négatifs ?', propositions: l.map(([t, v, p]) => ({ t, v, p: `${p[0] === '$' ? p : p[0].toUpperCase() + p.slice(1)}.` })),
      indice: 'Le signe de $\\ln(a)$ dépend de la place de $a$ par rapport à $1$.', indice2: 'Un signe moins devant un logarithme change son signe. Et une exponentielle, quel signe a-t-elle ?'
    });
  };

  const uneFonction = () => {
    const f = pick([1, 1, 2, 2, 3, 4]), AUC = 'Il n\'y a aucune solution';
    if (f <= 2) {
      const k = f === 1 ? rnd(2, 6) : -pick([2, 4, 5, 6]);
      return qcm({
        title: 'Équation avec un logarithme ou une exponentielle', skill: 'Passer du logarithme à l\'exponentielle, et inversement',
        statement: `Résoudre dans $${POS}$ l'équation $\\ln(x) = ${k}$.`, bon: `$x = e^{${k}}$`,
        faux: melange([[`$x = e^{${-k}}$`, 'Un signe a changé. Remplace $x$ par cette valeur : $\\ln(e^p) = p$.'], [`$x = ${k}e$`, `Tu as multiplié $${k}$ par $e$. Quelle fonction défait le logarithme ?`],
          k < 0 ? [AUC, 'Un logarithme peut être négatif. C\'est le nombre **dans** le logarithme qui doit être strictement positif.'] : [`$x = \\ln(${k})$`, 'Tu as appliqué une nouvelle fois le logarithme. Quelle fonction le défait ?'], [`$x = -e^{${-k}}$`, 'Ce nombre est négatif : son logarithme n\'existe pas.']]),
        hint1: '$\\ln(x)$ est l\'exposant à donner à $e$ pour obtenir $x$.', hint2: 'Applique la fonction exponentielle aux deux membres.',
        solution: `Pour $x > 0$, $\\ln(x) = ${k}$ équivaut à $x = e^{${k}}$.\n\nCe nombre est bien strictement positif${k < 0 ? ' : un logarithme peut être négatif' : ''}.`
      });
    }
    const k = rnd(2, 4), c = cherche(() => rnd(2, 12), (t) => t % k !== 0 && !(k === 3 && t === 5)), neg = f === 4, F = `\\frac{\\ln(${c})}{${k}}`;
    return qcm({
      title: 'Équation avec un logarithme ou une exponentielle', skill: 'Passer du logarithme à l\'exponentielle, et inversement',
      statement: `Résoudre dans $\\mathbb{R}$ l'équation $e^{${k}x} = ${neg ? -c : c}$.`, bon: neg ? AUC : `$x = ${F}$`,
      faux: neg ? melange([[`$x = -${F}$`, `Une exponentielle peut-elle valoir $-${c}$ ? Pense à sa courbe.`], [`$x = \\frac{\\ln(-${c})}{${k}}$`, `$\\ln(-${c})$ existe-t-il ? Regarde le domaine du logarithme.`], [`$x = ${F}$`, `Remplace : pour cette valeur, l'exponentielle vaut $${c}$, et non $-${c}$.`]])
        : melange([[`$x = \\ln\\left(${fr(c, k)}\\right)$`, `Applique $\\ln$ d'abord : $${k}x = \\ln(${c})$. C'est le logarithme entier que l'on divise.`], [`$x = ${k}\\ln(${c})$`, 'L\'exposant est un produit. Pour isoler $x$, quelle opération fais-tu ?'], [`$x = \\ln(${c}) - ${k}$`, `L'exposant est $${k}x$, un produit et non une somme. Pour isoler $x$, quelle opération fais-tu ?`], [AUC, `L'exponentielle prend toutes les valeurs strictement positives : elle passe par $${c}$.`]]),
      hint1: 'Quelles valeurs une exponentielle peut-elle prendre ?', hint2: 'Quand le second membre est strictement positif, on applique $\\ln$ aux deux membres. Sinon, regarde la courbe de l\'exponentielle.',
      solution: neg ? `Pour tout réel $x$, $e^{${k}x} > 0$. Cette exponentielle ne peut pas valoir $-${c}$ : il n'y a aucune solution.` : `Le second membre est strictement positif. On applique $\\ln$ : $${k}x = \\ln(${c})$.\n\nOn divise par $${k}$ : $x = \\dfrac{\\ln(${c})}{${k}}$.`
    });
  };

  const symetrie = () => {
    const [a, b] = pick([[0.7, 2], [1.1, 3], [1.4, 4.1], [1.6, 5], [-0.7, 0.5], [1.5, 4.5], [0.8, 2.2], [0.9, 2.5], [-1.2, 0.3], [0.5, 1.6], [1.2, 3.3], [-0.9, 0.4], [0.3, 1.3]]), surExp = Math.random() < 0.6, texte = Math.random() < 0.5;
    const F = repere({
      x: [-2, 6], y: [-2, 6], pasX: 1, pasY: 1, norme: true, courbes: [{ f: Math.exp, nom: 'exp', c: C.bleu }, { f: Math.log, nom: 'ln', c: C.vert, de: 0.001 }], points: [[...(surExp ? [a, b] : [b, a]), 'A']],
      plus: ({ X, Y }) => L(X(-2), Y(-2), X(6), Y(6), { c: C.orange, w: 2, d: '6 4' }),
      dit: `Courbes des fonctions exp et ln, symétriques par rapport à la droite y = x, tracée en pointillés. Le point A est sur la courbe de ${surExp ? 'exp' : 'ln'}.`
    });
    const pt = (u, v) => `$(${nb(u)} ; ${nb(v)})$`, ln = (u, v) => `$\\ln(${nb(u)}) \\approx ${nb(v)}$`, e = (u, v) => `$e^{${nb(u)}} \\approx ${nb(v)}$`, inv = Math.round(10 / (surExp ? b : a)) / 10;
    const autre = surExp ? '\\ln' : '\\exp', MS = 'Pour passer d\'une courbe à l\'autre, on prend le symétrique par rapport à la droite $y = x$, pas par rapport à un axe ou à l\'origine.', MI2 = 'La fonction qui défait l\'exponentielle n\'est pas la fonction inverse : on échange les rôles de $x$ et de $y$.';
    const st = `Les courbes de $\\exp$ et de $\\ln$ sont symétriques par rapport à la droite d'équation $y = x$. ${F}Le point $A$ est sur la courbe de $\\${surExp ? 'exp' : 'ln'}$. Ses coordonnées, arrondies au dixième, sont ${surExp ? pt(a, b) : pt(b, a)}.\n\n`;
    const Q = texte ? {
      s: 'Quelle égalité approchée obtient-on avec le symétrique de $A$ ?', bon: surExp ? ln(b, a) : e(a, b),
      faux: surExp ? [[ln(Math.abs(a), b), 'Sur la courbe de $\\ln$, le nombre dans le logarithme se lit en abscisse. Quelle est l\'abscisse du symétrique ?'], [ln(b, -a), MS], [ln(b, inv), MI2]] : [[e(b, a), 'Sur la courbe de $\\exp$, l\'exposant se lit en abscisse. Quelle est l\'abscisse du symétrique ?'], [e(-a, b), MS], [e(a, Math.round(10 / b) / 10), MI2]]
    } : {
      s: `Quel point est sur la courbe de $${autre}$ ?`, bon: surExp ? pt(b, a) : pt(a, b),
      faux: (surExp ? [[pt(b, -a), MS], [pt(-a, b), MS], [pt(a, inv), MI2], [pt(-a, -b), MS]] : [[pt(-a, b), MS], [pt(b, -a), MS], [pt(b, Math.round(10 / a) / 10), MI2], [pt(-b, -a), MS]])
    };
    return qcm({
      title: 'Symétrie des courbes de ln et de exp', skill: 'Utiliser la symétrie des deux courbes', statement: st + Q.s, bon: Q.bon, faux: melange(Q.faux),
      hint1: 'Que deviennent les coordonnées d\'un point dans la symétrie par rapport à la droite $y = x$ ?', hint2: 'Dans cette symétrie, l\'abscisse et l\'ordonnée sont échangées.',
      solution: `La symétrie par rapport à la droite $y = x$ échange l'abscisse et l'ordonnée. Le symétrique de $A$ est donc le point de coordonnées ${surExp ? pt(b, a) : pt(a, b)}, sur la courbe de $${autre}$.\n\nAutrement dit, ${e(a, b)} et ${ln(b, a)}.`
    });
  };

  // ---------------------------------------------------------------- palier 2
  const decomposer = () => {
    const [p, q] = pick([[2, 3], [2, 5], [3, 5], [2, 7]]), quotient = Math.random() < 0.5;
    const [i, j] = cherche(() => [rnd(1, 6), rnd(1, 3)], ([u, v]) => u !== v && p ** u * q ** v < 700 && p ** u * q ** v !== 75), envers = quotient && Math.random() < 0.4, [u, v] = [envers ? -i : i, quotient && !envers ? -j : j];
    const P = p ** i, Q = q ** j, N = quotient ? (envers ? fr(Q, P) : fr(P, Q)) : String(P * Q), pw = (b, n) => (n === 1 ? `${b}` : `${b}^{${n}}`), t = (k, b, premier) => (premier ? aln(k, b) : `${k < 0 ? '-' : '+'} ${aln(Math.abs(k), b)}`);
    return exo({
      title: 'Décomposer un logarithme', skill: 'Transformer un logarithme de produit ou de quotient',
      statement: `Écrire $\\ln${quotient ? `\\left(${N}\\right)` : `(${N})`}$ sous la forme $a\\ln(${p}) + b\\ln(${q})$, avec $a$ et $b$ entiers relatifs.\n\n*Saisir le couple (a ; b), par exemple (4 ; -7).*`, answer: `(${u};${v})`,
      hint1: `Écris ${quotient ? 'le numérateur et le dénominateur' : 'ce nombre'} avec des puissances de $${p}$ et de $${q}$.`, hint2: `$${quotient ? `${P} = ${pw(p, i)}$ et $${Q} = ${pw(q, j)}` : `${P * Q} = ${P} \\times ${Q}`}$. Utilise ensuite $\\ln(a^n) = n\\ln(a)$.`,
      solution: `${quotient ? `$${P} = ${pw(p, i)}$ et $${Q} = ${pw(q, j)}$. Le logarithme d'un quotient est une différence` : `$${P * Q} = ${pw(p, i)} \\times ${pw(q, j)}$. Le logarithme d'un produit est une somme`} :\n$$\\ln${quotient ? `\\left(${N.replace('dfrac', 'frac')}\\right)` : `(${N})`} = ${envers ? `${t(v, q, true)} ${t(u, p)}` : `${t(u, p, true)} ${t(v, q)}`}$$\n\nDonc $a = ${u}$ et $b = ${v}$.`,
      fautes: [...(quotient ? [{ a: `(${i};${j})`, m: 'Le nombre est un quotient : son logarithme est une différence, pas une somme.' }, { a: `(${-u};${-v})`, m: 'Quel nombre est au numérateur ? C\'est lui qui donne le terme précédé du signe plus.' }] : []), { a: `(${v};${u})`, m: `Relis l'ordre demandé : $a$ multiplie $\\ln(${p})$ et $b$ multiplie $\\ln(${q})$.` }, { a: [`(${P};${Q})`, `(${P};${-Q})`, `(${-P};${Q})`], m: 'Ce sont les puissances elles-mêmes. Dans $\\ln(a^n) = n\\ln(a)$, c\'est l\'exposant qui passe devant.' }]
    });
  };

  const domaine = () => {
    const f = pick([1, 1, 2, 3]), [a, b] = cherche(() => [rnd(-6, 6), rnd(-6, 8)], ([p, q]) => q - p > 1 && q - p < 9 && p * q !== 0 && p + q !== 0), k = pick([1, 1, 2, 3]), l = pick([1, 1, 2]);
    // facteurs k(x - a) ou k(a - x)
    const g = (r, c) => poly([c, -c * r]), d = (r, c) => `${c * r < 0 ? '-' : ''}${Math.abs(c * r)} - ${fois(c, 'x')}`;
    const [u, v, A, B, rep_] = f === 1 ? [g(a, k), d(b, l), `x > ${a}`, `x < ${b}`, `]${a};${b}[`] : f === 2 ? [g(a, k), g(b, l), `x > ${a}`, `x > ${b}`, `]${b};+∞[`] : [d(a, k), d(b, l), `x < ${a}`, `x < ${b}`, `]-∞;${a}[`];
    const ech = Math.random() < 0.5, [u1, v1, A1, B1] = ech ? [v, u, B, A] : [u, v, A, B], tex = rep_.replace(';', ' ; ').replace('∞', '\\infty'), ferme = f === 1 ? `[${a};${b}]` : f === 2 ? `[${b};+∞[` : `]-∞;${a}]`;
    const teste = (I, z) => ({ a: I, m: `Prends $x = ${z}$, qui est dans ton intervalle : les deux expressions sont-elles strictement positives ?` });
    return exo({
      title: 'Ensemble de définition d\'une somme de logarithmes', skill: 'Réunir plusieurs conditions d\'existence',
      statement: `Soit $f(x) = \\ln(${u1}) + \\ln(${v1})$. Donner l'ensemble de définition de $f$, sous la forme d'un intervalle.\n\n*Écrire par exemple ]-1 ; 4] ou [3 ; +∞[.*`, answer: rep_, answerType: 'intervalle',
      hint1: 'Une somme existe quand **chacun** de ses termes existe. Écris une condition par logarithme.', hint2: `Résous $${u1} > 0$ et $${v1} > 0$. Place les deux conditions sur une droite graduée.`,
      solution: `Il faut $${u1} > 0$ **et** $${v1} > 0$.\n\nCes conditions s'écrivent $${A1}$ et $${B1}$. Les réels qui remplissent les deux à la fois forment l'intervalle $${tex}$.`,
      fautes: [{ a: ferme, m: 'À la borne, l\'une des expressions vaut $0$. $\\ln(0)$ existe-t-il ?' }, ...(f === 1 ? [teste(`]${a};+∞[`, b + 1), teste(`]-∞;${b}[`, a - 1), { a: [`]${-a};${b}[`, `]${a};${-b}[`, `]${-b};${-a}[`], m: 'Remplace $x$ par chaque borne dans les expressions : l\'une d\'elles doit s\'annuler. Un signe a pu changer.' }] : f === 2 ? [teste(`]${a};+∞[`, a + 1), teste(`]${a};${b}[`, a + 1)] : [teste(`]-∞;${b}[`, b - 1), teste(`]${a};${b}[`, a + 1)])]
    });
  };

  const decibels = () => {
    const son = Math.random() < 0.6, sens = pick(['niveau', 'niveau', 'facteur']), k = sens === 'facteur' ? rnd(2, 4) : rnd(1, 3), dix = k === 1 ? '$\\log(10) = 1$' : `$${E10[k]} = 10^${k}$, donc $\\log(${E10[k]}) = ${k}$`;
    if (son) {
      const plusF = Math.random() < 0.5, l0 = plusF ? rnd(30, 60) : rnd(75, 105), l1 = plusF ? l0 + 10 * k : l0 - 10 * k, D = 'Le niveau sonore, en décibels (dB), d\'un son d\'intensité $I$ est\n$$L = 10\\log\\left(\\frac{I}{I_0}\\right)$$\noù $I_0$ est une constante. On rappelle la définition $\\log(x) = \\frac{\\ln(x)}{\\ln(10)}$ : ainsi, $\\log(10^n) = n$.\n\n';
      return exo({
        title: 'Décibels et pH', skill: 'Utiliser les propriétés du logarithme en sciences',
        statement: D + (sens === 'facteur' ? `Le niveau sonore d'une salle passe de $${Math.min(l0, l1)}$ dB à $${Math.max(l0, l1)}$ dB. Par quel nombre l'intensité $I$ a-t-elle été multipliée ?` : plusF ? `On monte le volume d'une enceinte : l'intensité est multipliée par $${E10[k]}$. Le niveau était de $${l0}$ dB. Quel est le nouveau niveau, en dB ?` : `Un casque antibruit divise l'intensité reçue par $${E10[k]}$. Sans casque, le niveau est de $${l0}$ dB. Quel est le niveau avec le casque, en dB ?`),
        answer: sens === 'facteur' ? String(10 ** k) : String(l1),
        hint1: 'Le logarithme transforme un produit en somme : $\\log(ab) = \\log(a) + \\log(b)$.', hint2: sens === 'facteur' ? `Une hausse de $${10 * k}$ dB correspond à $10\\log(m) = ${10 * k}$, où $m$ est le nombre cherché.` : `${dix}. Que devient le facteur $10$ devant $\\log$ ?`,
        solution: sens === 'facteur' ? `Si l'intensité est multipliée par $m$, le niveau augmente de $10\\log(m)$.\n\nIci, $10\\log(m) = ${10 * k}$, donc $\\log(m) = ${k}$ et $m = 10^${k}$ : l'intensité a été multipliée par $${E10[k]}$.` : `${dix}. ${plusF ? 'Multiplier' : 'Diviser'} l'intensité par $${E10[k]}$ ${plusF ? 'ajoute' : 'retire'} donc $10 \\times ${k} = ${10 * k}$ dB.\n\nLe nouveau niveau est $${l0} ${plusF ? '+' : '-'} ${10 * k} = ${l1}$ dB.`,
        fautes: sens === 'facteur' ? [{ a: String(10 * k), m: 'C\'est la hausse du niveau, en dB. Quelle multiplication de l\'intensité produit cette hausse ?' }, { a: String(k), m: 'C\'est un exposant, pas encore le nombre par lequel on multiplie.' }, { a: rep(Math.max(l0, l1), Math.min(l0, l1)), m: 'Tu as divisé les deux niveaux. Une **différence** de niveaux correspond à un quotient d\'intensités.' }]
          : [{ a: [plusF ? l0 * 10 ** k : rep(l0, 10 ** k)].flat().map(String), m: 'C\'est l\'intensité qui est multipliée ou divisée, pas le niveau. Que fait le logarithme d\'un produit ?' }, { a: String(plusF ? l0 + k : l0 - k), m: 'As-tu tenu compte du facteur $10$ placé devant $\\log$ ?' }, { a: String(plusF ? l0 - 10 * k : l0 + 10 * k), m: 'Le son devient-il plus fort ou plus faible ? Contrôle le sens de ta réponse.' }]
      });
    }
    const p = rnd(1, 3), q = p + k, dilue = Math.random() < 0.6, [av, ap] = dilue ? [p, q] : [q, p];
    return exo({
      title: 'Décibels et pH', skill: 'Utiliser les propriétés du logarithme en sciences',
      statement: `Le pH d'une solution est $\\text{pH} = -\\log(c)$, où $c$ est la concentration en ions oxonium, en mol/L. On rappelle la définition $\\log(x) = \\frac{\\ln(x)}{\\ln(10)}$ : ainsi, $\\log(10^n) = n$.\n\n` + (sens === 'facteur' ? `Le pH d'une solution passe de $${q}$ à $${p}$. Par quel nombre la concentration $c$ a-t-elle été multipliée ?` : `Une solution a un pH égal à $${av}$. On ${dilue ? `la dilue : la concentration $c$ est divisée` : `ajoute de l'acide : la concentration $c$ est multipliée`} par $${E10[k]}$. Quel est le nouveau pH ?`),
      answer: sens === 'facteur' ? String(10 ** k) : String(ap),
      hint1: 'Écris les deux concentrations avec des puissances de $10$.', hint2: `Un pH égal à $${sens === 'facteur' ? q : av}$ signifie $\\log(c) = -${sens === 'facteur' ? q : av}$, donc $c = 10^{-${sens === 'facteur' ? q : av}}$.`,
      solution: sens === 'facteur' ? `Au départ, $c = 10^{-${q}}$ ; à la fin, $c = 10^{-${p}}$.\n\nLe quotient est $10^{${q} - ${p}} = 10^${k}$ : la concentration a été multipliée par $${E10[k]}$.` : `Au départ, $c = 10^{-${av}}$. ${dilue ? 'Diviser' : 'Multiplier'} par $${E10[k]}$ donne $c = 10^{-${ap}}$.\n\nLe nouveau pH est $${ap}$. ${dilue ? 'La solution est moins acide : le pH a augmenté.' : 'La solution est plus acide : le pH a diminué.'}`,
      fautes: sens === 'facteur' ? [{ a: String(k), m: 'C\'est la différence des deux pH. Quelle multiplication de la concentration produit cette différence ?' }, { a: rep(1, 10 ** k), m: 'Le pH a diminué. La concentration a-t-elle augmenté ou diminué ? Regarde le signe moins dans la formule.' }, { a: String(10 * k), m: 'Une différence de pH s\'ajoute dans l\'exposant de $10$ : elle ne se multiplie pas par $10$.' }]
        : [{ a: String(dilue ? av - k : av + k), m: 'Regarde le signe moins de la formule : quand la concentration augmente, le pH diminue.' }, { a: [String(dilue ? av * 10 ** k : 'aucun'), dilue ? rep(av, 10 ** k) : String(av * 10 ** k)].filter((t) => t !== 'aucun'), m: 'C\'est la concentration qui est multipliée ou divisée, pas le pH. Passe par les puissances de $10$.' }, ...(k > 1 ? [{ a: String(dilue ? av + 10 * k : av - 10 * k), m: 'Dans la formule du pH, il n\'y a pas de facteur $10$ devant $\\log$, contrairement aux décibels.' }] : [])]
    });
  };

  // ---------------------------------------------------------------- palier 3
  const limite = () => {
    const f = rnd(1, 7), [a, b, c, d] = cherche(() => [rnd(2, 9), rnd(2, 7), rnd(2, 6), rnd(1, 9)], ([p, q, r, s]) => p % r !== 0 && p !== q && q !== r && s !== q), n = pick([2, 3]);
    const K = (v) => `$${v}$`, IND = 'C\'est une forme indéterminée : on ne peut pas conclure tout de suite. Transforme d\'abord l\'écriture.', NUM = 'Calcule l\'expression pour un $x$ très grand, ou très proche de $0$ selon la question, afin de contrôler.', r1 = fr(a, c);
    const V = {
      1: [PI, `${aln(b)} - ${a}x`, MI, [[PI, 'Le terme avec $\\ln(x)$ tend vers $+\\infty$, mais l\'autre va dans le sens contraire. Lequel l\'emporte ?'], [0, 'Deux infinis ne se compensent pas forcément. Factorise par $x$.'], [String(b - a), 'Les coefficients ne se soustraient pas : $x$ et $\\ln(x)$ ne grandissent pas à la même vitesse.']], `On factorise par $x$ : $${aln(b)} - ${a}x = x\\left(${b}\\,\\dfrac{\\ln(x)}{x} - ${a}\\right)$. Comme $\\dfrac{\\ln(x)}{x} \\to 0$, la parenthèse tend vers $-${a}$, donc la limite est $${MI}$.`],
      2: [PI, `\\frac{${a}x + ${aln(b)}}{${c}x + ${d}}`, r1, [[fr(b, d), 'Ce sont les coefficients des termes les plus faibles. Quand $x$ est très grand, quels termes comptent le plus ?'], [fr(a + b, c), '$x$ et $\\ln(x)$ ne grandissent pas à la même vitesse : leurs coefficients ne s\'ajoutent pas.'], [PI, IND], [0, IND]], `On divise en haut et en bas par $x$ :\n$$\\frac{${a} + ${b}\\,\\frac{\\ln(x)}{x}}{${c} + \\frac{${d}}{x}}$$\n\nComme $\\dfrac{\\ln(x)}{x} \\to 0$, la limite est $${r1}$.`],
      3: [PI, `\\left(\\ln(${a}x + ${d}) - \\ln(${c}x + ${b})\\right)`, `\\ln\\left(${r1}\\right)`, [[r1, 'C\'est la limite du quotient. Il reste une fonction à appliquer.'], [0, 'Deux infinis ne se compensent pas forcément. Regroupe les deux logarithmes en un seul.'], [`\\ln\\left(${fr(d, b)}\\right)`, 'Tu as remplacé $x$ par $0$. Ici, $x$ tend vers $+\\infty$.'], [PI, IND]], `On regroupe : $\\ln\\left(\\dfrac{${a}x + ${d}}{${c}x + ${b}}\\right)$. Le quotient tend vers $${r1}$ : on factorise en haut et en bas par $x$.\n\nLa fonction $\\ln$ est continue en ce nombre, donc la limite est $\\ln\\left(${r1}\\right)$.`],
      4: ['0', `\\frac{\\ln(1 + ${a}x)}{${c}x}`, r1, [[1, 'La limite de référence demande la même quantité $h$ dans le logarithme et au dénominateur. Est-ce le cas ici ?'], [0, 'Le numérateur tend vers $0$, mais le dénominateur aussi. Fais apparaître la limite de référence.'], [fr(1, c), 'As-tu tenu compte du coefficient de $x$ dans le logarithme ?'], [fr(c, a), 'Le quotient est à l\'envers. Pose $h$ égal à la quantité ajoutée à $1$, puis exprime le dénominateur avec $h$.']], `On pose $h = ${a}x$, qui tend vers $0$ :\n$$\\frac{\\ln(1 + ${a}x)}{${c}x} = ${r1.replace('dfrac', 'frac')} \\times \\frac{\\ln(1 + h)}{h}$$\n\nOr $\\dfrac{\\ln(1 + h)}{h} \\to 1$, donc la limite est $${r1}$.`],
      5: ['0^{+}', `\\frac{${aln(b)}}{x^${n}}`, MI, [[0, `C'est la limite en $+\\infty$, ou celle de $x^${n}\\ln(x)$ en $0$. Ici, on divise par un nombre très proche de $0$.`], [PI, 'Quel est le signe de $\\ln(x)$ quand $x$ est proche de $0$ ?'], [b, NUM]], `En $0^+$, $\\ln(x) \\to ${MI}$ et $\\dfrac{1}{x^${n}} \\to ${PI}$. Ce n'est pas une forme indéterminée : par produit, la limite est $${MI}$.`],
      6: ['0^{+}', `(${a}x\\ln(x) - ${c}x + ${b})`, b, [[MI, 'Le facteur $\\ln(x)$ tend vers $-\\infty$, mais il est multiplié par $x$, qui tend vers $0$. Lequel l\'emporte ?'], [0, 'Cherche la limite de chaque terme : l\'un d\'eux ne dépend pas de $x$.'], [String(b - c), 'Tu as remplacé $x$ par $1$. Ici, $x$ tend vers $0$.'], [String(a + b), 'Que devient le produit de $x$ par $\\ln(x)$ quand $x$ tend vers $0$ ?']], `Par croissances comparées, $x\\ln(x) \\to 0$ en $0^+$. De plus, $${c}x \\to 0$. Il reste $${b}$.`],
      7: ['0^{+}', `\\left(\\frac{${a}}{x} + ${aln(b)}\\right)`, PI, [[MI, 'Le terme avec $\\ln(x)$ tend vers $-\\infty$, mais l\'autre va dans le sens contraire. Lequel l\'emporte ?'], [0, 'Deux infinis ne se compensent pas forcément. Mets tout au même dénominateur.'], [a, NUM]], `On met au même dénominateur : $\\dfrac{${a} + ${b}x\\ln(x)}{x}$. Comme $x\\ln(x) \\to 0$, le numérateur tend vers $${a}$. Le dénominateur tend vers $0$ en restant positif : la limite est $${PI}$.`]
    }[f];
    return qcm({
      title: 'Limite avec un logarithme', skill: 'Lever une forme indéterminée avec un logarithme',
      statement: `Déterminer $\\lim\\limits_{x \\to ${V[0]}} ${V[1]}$.`, bon: K(V[2]), faux: melange(V[3].filter(([v]) => String(v) !== String(V[2]))).map(([v, t]) => [K(v), t]),
      hint1: 'Cherche d\'abord la limite de chaque terme. Est-ce une forme indéterminée ?', hint2: ['', 'Factorise par $x$, puis utilise la limite de $\\frac{\\ln(x)}{x}$.', 'Divise le numérateur et le dénominateur par $x$.', 'Une différence de logarithmes est le logarithme d\'un quotient.', 'Utilise $\\frac{\\ln(1 + h)}{h} \\to 1$ quand $h \\to 0$.', `Écris l'expression comme un produit : $\\ln(x) \\times \\frac{${b}}{x^${n}}$.`, 'Utilise la limite de $x\\ln(x)$ en $0$.', 'Mets les deux termes au même dénominateur $x$.'][f],
      solution: V[4]
    });
  };

  const extremum = () => {
    const f = rnd(1, 4), carre = f > 2, mini = f % 2 === 1, c = rnd(-6, 6, [0]);
    const [a, b, r] = carre ? cherche(() => { const m = rnd(2, 5), t = rnd(1, 3); return [t, 2 * t * m * m, m]; }, ([, q]) => q < 80) : cherche(() => { const p = rnd(2, 9), q = rnd(2, 12); return [p, q, q / p]; }, ([p, q]) => p !== q && (p === 1 || q % p !== 0 || q / p < 5));
    const X = carre ? `${fois(a, 'x^2')}` : `${a}x`, F = mini ? `${X} - ${aln(b)} ${plus(c)}` : `${aln(b)} - ${X} ${plus(c)}`, R = carre ? String(r) : fr(b, a), mot = mini ? 'minimum' : 'maximum';
    const D = carre ? `\\frac{${mini ? `${2 * a}x^2 - ${b}` : `${b} - ${2 * a}x^2`}}{x}` : `\\frac{${mini ? `${a}x - ${b}` : `${b} - ${a}x`}}{x}`, d0 = carre ? (mini ? `${2 * a}x - \\frac{${b}}{x}` : `\\frac{${b}}{x} - ${2 * a}x`) : (mini ? `${a} - \\frac{${b}}{x}` : `\\frac{${b}}{x} - ${a}`);
    return exo({
      title: 'Extremum d\'une fonction avec un logarithme', skill: 'Étudier les variations d\'une fonction qui contient ln',
      statement: `Soit $f$ la fonction définie sur $${POS}$ par $f(x) = ${F}$. Elle admet un ${mot}, atteint en un seul réel. Pour quelle valeur de $x$ ?\n\n*Écrire un entier ou une fraction irréductible.*`, answer: carre ? String(r) : rep(b, a),
      hint1: 'Calcule $f\'(x)$, puis écris-la sous la forme d\'un seul quotient.', hint2: 'Sur $]0 ; +\\infty[$, le dénominateur $x$ est positif : le signe de $f\'(x)$ est celui du numérateur.',
      solution: `Pour $x > 0$ :\n$$f'(x) = ${d0} = ${D}$$\n\nComme $x > 0$, $f'(x)$ a le signe du numérateur : ${mini ? 'négatif' : 'positif'} pour $x < ${R}$, nul pour $x = ${R}$, ${mini ? 'positif' : 'négatif'} pour $x > ${R}$.\n\nLe ${mot} de $f$ est atteint en $${R}$.`,
      fautes: carre ? [{ a: String(r * r), m: 'C\'est la valeur de $x^2$. On demande $x$, avec $x > 0$.' }, { a: rep(b, a), m: 'Reprends la dérivée du terme en $x^2$ : le facteur $x$ y reste.' }, { a: rep(b, 2 * a + 1), m: 'Reprends la dérivée du terme en $x^2$, puis réduis au même dénominateur.' }] : [{ a: rep(a, b), m: 'Le quotient est à l\'envers. Résous de nouveau l\'équation $f\'(x) = 0$, en multipliant par $x$.' }, { a: [String(b - a), String(a - b)], m: 'Pour résoudre l\'équation $f\'(x) = 0$, les deux nombres ne se soustraient pas : $x$ est au dénominateur.' }]
    });
  };

  const changement = () => {
    if (Math.random() < 0.6) {
      const [p, q] = cherche(() => [rnd(-5, 5), rnd(-5, 6)], ([u, v]) => u < v && u * v !== 0 && u + v !== 0 && `${u}${v}` !== '-12' && `${u}${v}` !== '25'), S = p + q, P = p * q;
      const t = `(\\ln x)^2 ${S > 0 ? '-' : '+'} ${fois(Math.abs(S), '\\ln x')} ${plus(P)}`;
      return exo({
        title: 'Changer d\'inconnue avec ln ou exp', skill: 'Se ramener à une équation du second degré',
        statement: `Résoudre dans $${POS}$ l'équation $${t} = 0$. Elle a deux solutions, $e^p$ et $e^q$, avec $p < q$.\n\n*Saisir le couple (p ; q), par exemple (-9 ; 7).*`, answer: `(${p};${q})`,
        hint1: 'L\'expression $\\ln x$ apparaît deux fois. Donne-lui un nom.', hint2: `Avec $X = \\ln x$, résous $${poly([1, -S, P], 'X')} = 0$.`,
        solution: `On pose $X = \\ln x$. L'équation devient $${poly([1, -S, P], 'X')} = 0$, soit $(X ${plus(-p)})(X ${plus(-q)}) = 0$.\n\nDonc $X = ${p}$ ou $X = ${q}$, c'est-à-dire $\\ln x = ${p}$ ou $\\ln x = ${q}$.\n\nLes solutions sont $${ex(p)}$ et $${ex(q)}$ : $(p ; q) = (${p} ; ${q})$.`,
        fautes: [{ a: `(${-q};${-p})`, m: 'Remplace $X$ par tes deux nombres dans l\'équation du second degré : obtiens-tu $0$ ? Un signe a pu changer.' }, { a: `(${q};${p})`, m: 'Relis l\'énoncé : dans quel ordre faut-il donner $p$ et $q$ ?' }]
      });
    }
    const [k, l] = cherche(() => [rnd(2, 9), rnd(1, 7)], ([u, v]) => u !== v), S = k - l, P = -k * l;
    return exo({
      title: 'Changer d\'inconnue avec ln ou exp', skill: 'Se ramener à une équation du second degré',
      statement: `L'équation $e^{2x} ${S > 0 ? '-' : '+'} ${fois(Math.abs(S), 'e^x')} ${plus(P)} = 0$ a une seule solution dans $\\mathbb{R}$. Elle s'écrit $\\ln(k)$, où $k$ est un entier. Combien vaut $k$ ?`, answer: String(k),
      hint1: '$e^{2x}$ est le carré de $e^x$. Donne un nom à $e^x$.', hint2: `Avec $X = e^x$, résous $${poly([1, -S, P], 'X')} = 0$. Quel signe $X$ doit-il avoir ?`,
      solution: `On pose $X = e^x$, donc $X > 0$. L'équation devient $${poly([1, -S, P], 'X')} = 0$, soit $(X - ${k})(X + ${l}) = 0$.\n\nLa racine $-${l}$ est négative : une exponentielle ne peut pas l'atteindre. Il reste $e^x = ${k}$, donc $x = \\ln(${k})$ et $k = ${k}$.`,
      fautes: [{ a: String(-l), m: 'Un logarithme n\'existe que pour un nombre strictement positif. $e^x$ peut-il être égal à ce nombre ?' }, { a: String(l), m: 'Remplace $X$ par ce nombre dans l\'équation du second degré : obtiens-tu $0$ ? Un signe a pu changer.' }]
    });
  };

  const trouver = () => {
    const F = rnd(1, 4), p = prenom(); let L4, enonce, pourquoi, correction;
    if (Math.random() < 0.5) {
      const [a, r] = cherche(() => [rnd(2, 7), rnd(2, 7)], ([u, v]) => (v * (v + u) - u) % 2 === 0 && v * (v + u) - u > 0), b = r * (r + a), m = (b - a) / 2, z = F === 3 ? [-r, r + a] : [r, -r - a];
      enonce = `${p.nom} résout l'équation $\\ln(x) + \\ln(x + ${a}) = \\ln(${b})$.`;
      L4 = [`Il faut $x > 0$ et $x + ${a} > 0$, donc $x > ${F === 1 ? -a : 0}$.`, F === 2 ? `Le premier membre est égal à $\\ln(2x + ${a})$.` : `Le premier membre est égal à $\\ln(x^2 + ${a}x)$.`, F === 2 ? `L'équation $2x + ${a} = ${b}$ a pour solution $x = ${m}$.` : `L'équation $x^2 + ${a}x = ${b}$ a pour solutions $x = ${z[0]}$ et $x = ${z[1]}$.`, `L'ensemble des solutions est donc $\\{${F === 2 ? m : F === 3 ? r + a : F === 4 ? `${-r - a} ; ${r}` : r}\\}$.`];
      pourquoi = [`Les **deux** conditions doivent être vraies. Pour $x = -1$, $\\ln(x)$ n'existe pas : le domaine est $x > 0$.`, 'Une somme de logarithmes est le logarithme d\'un **produit**, pas d\'une somme.', `Les racines ont un signe faux : pour $x = ${-r}$, $x^2 + ${a}x = ${r * r - a * r}$, et non $${b}$.`, `La valeur $${-r - a}$ n'est pas dans le domaine $x > 0$ : il faut la retirer.`][F - 1];
      correction = `Pour $x > 0$, l'équation devient $x^2 + ${a}x = ${b}$, soit $(x - ${r})(x + ${r + a}) = 0$. Seul $${r}$ est dans le domaine : l'ensemble des solutions est $\\{${r}\\}$.`;
    } else {
      const [q, A] = cherche(() => [pick([0.6, 0.7, 0.75, 0.8, 0.9, 0.92, 0.95]), pick([0.02, 0.1, 0.2, 0.3, 0.4])], ([u, v]) => { const t = Math.log(v) / Math.log(u); return Math.abs(t - Math.round(t)) > 0.1 && t > 4 && t < 45 && !(u === 0.8 && v === 0.05); });
      const t = Math.log(A) / Math.log(q), n = Math.ceil(t), ar = (v) => nb(Math.round(v * 100) / 100), sensF = F === 1 || F === 2, Q = `\\dfrac{\\ln(${nb(A)})}{\\ln(${nb(q)})}`, inv = F === 3;
      enonce = `${p.nom} cherche les entiers naturels $n$ tels que $${nb(q)}^n \\le ${nb(A)}$.`;
      L4 = [`On applique $\\ln$, strictement croissante : $n\\ln(${nb(q)}) ${F === 1 ? '\\ge' : '\\le'} \\ln(${nb(A)})$.`, `$\\ln(${nb(q)})$ est ${F === 2 ? 'positif' : 'négatif'}, donc en divisant : $n ${sensF ? '\\le' : '\\ge'} ${Q}$.`, `À la calculatrice : $${Q} \\approx ${ar(inv ? 1 / t : t)}$.`, sensF ? `Les solutions sont les entiers de $0$ à $${n - 1}$.` : `Les solutions sont les entiers $n \\ge ${inv ? Math.ceil(1 / t) : F === 4 ? n - 1 : n}$.`];
      pourquoi = ['$\\ln$ est strictement croissante : elle **garde** le sens de l\'inégalité.', `$${nb(q)} < 1$, donc $\\ln(${nb(q)})$ est **négatif**. En divisant, le sens change.`, 'Le quotient a été calculé à l\'envers.', `$${n - 1}$ est plus petit que $${ar(t)}$ : il ne convient pas. Il faut prendre l'entier suivant.`][F - 1];
      correction = `$n\\ln(${nb(q)}) \\le \\ln(${nb(A)})$, puis $n \\ge ${Q} \\approx ${ar(t)}$, car $\\ln(${nb(q)}) < 0$. Les solutions sont les entiers $n \\ge ${n}$.`;
    }
    const m = 'Refais chaque ligne à partir de la précédente, et essaie une valeur simple. On cherche la **première** ligne fausse : les suivantes peuvent être fausses à cause d\'elle.';
    return exo({
      title: 'Trouver l\'erreur : équation ou inéquation avec ln', skill: 'Contrôler une résolution',
      statement: `${enonce}\n\n${L4.map((t, i) => `**Ligne ${i + 1}** : ${t}`).join('\n\n')}\n\nCe travail contient une erreur. Quelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*`, answer: String(F),
      hint1: 'Résous l\'exercice de ton côté, puis compare ligne par ligne.', hint2: 'Trois points à contrôler : la règle utilisée, le sens ou le signe, puis le lien entre la conclusion et ce qui précède.',
      solution: `La première ligne fausse est la **ligne ${F}**. ${pourquoi}\n\n**Travail corrigé.** ${correction}`, fautes: [{ a: ['1', '2', '3', '4'].filter((t) => t !== String(F)), m }]
    });
  };

  // ---------------------------------------------------------------- palier 4
  const demiVie = () => {
    const [nom, T, u, ct] = pick([['de l\'iode 131', 8, 'jours', 'Il sert à soigner la thyroïde.'], ['du technétium 99m', 6, 'heures', 'Il sert à faire des images médicales.'], ['du fluor 18', 110, 'minutes', 'Il sert à faire des images médicales.'], ['de l\'iode 123', 13, 'heures', 'Il sert à examiner la thyroïde.'], ['du césium 137', 30, 'ans', 'Il est produit dans les centrales nucléaires.'], ['du radon 222', 3.8, 'jours', 'Ce gaz s\'échappe de certaines roches.']]);
    const pc = cherche(() => pick([1, 2, 3, 5, 8, 10, 15, 20, 30, 40]), (p) => { const t = T * Math.log(100 / p) / Math.LN2, z = t - Math.floor(t); return z > 0.08 && z < 0.92 && Math.ceil(t) !== p; }), t = T * Math.log(100 / pc) / Math.LN2, n = Math.ceil(t), duree = { ans: 'd\'années entières', heures: 'd\'heures entières', minutes: 'de minutes entières', jours: 'de jours entiers' }[u];
    const ln = Math.ceil(T * (100 - pc) / 50), dis = Math.ceil(T * Math.log(100 / (100 - pc)) / Math.LN2), blocs = Math.ceil(T * Math.ceil(Math.log2(100 / pc)));
    const cand = [[ln, 'Tu as retiré la même quantité à chaque période. Or la moitié d\'une moitié n\'est qu\'un quart : la baisse n\'est pas proportionnelle à la durée.'], [dis, `Au bout de cette durée, c'est ce qui a **disparu** qui atteint $${pc}\\,\\%$. On s'intéresse à ce qui reste.`], [blocs, 'Tu as compté un nombre entier de demi-vies. La durée cherchée peut tomber entre deux demi-vies : résous l\'inéquation avec $\\ln$.'], [n - 1, 'Pour cette durée, calcule le pourcentage restant : est-il déjà passé sous le seuil ?']];
    return exo({
      title: 'Demi-vie et temps d\'attente', skill: 'Résoudre un problème de décroissance avec le logarithme',
      statement: `La demi-vie ${nom} est de $${nb(T)}$ ${u} : au bout de cette durée, la moitié des noyaux a disparu. ${ct}\n\nLa proportion de noyaux restants au bout de $t$ ${u} est $e^{-\\lambda t}$, avec $\\lambda > 0$.\n\nAu bout de combien ${duree} reste-t-il, pour la première fois, moins de $${pc}\\,\\%$ des noyaux ?`, answer: String(n),
      hint1: 'Trouve d\'abord $\\lambda$ : que vaut la proportion au bout d\'une demi-vie ?', hint2: `$\\lambda = \\frac{\\ln(2)}{${nb(T)}}$. Résous ensuite $e^{-\\lambda t} < ${nb(pc / 100)}$.`,
      solution: `**Trouver $\\lambda$.** $e^{-${nb(T)}\\lambda} = \\dfrac{1}{2}$ donne $-${nb(T)}\\lambda = -\\ln(2)$, donc $\\lambda = \\dfrac{\\ln(2)}{${nb(T)}}$.\n\n**Résoudre.** $e^{-\\lambda t} < ${nb(pc / 100)}$ équivaut à $-\\lambda t < \\ln(${nb(pc / 100)})$. On divise par $-\\lambda$, qui est négatif : le sens change.\n$$t > \\frac{-${nb(T)}\\ln(${nb(pc / 100)})}{\\ln(2)} \\approx ${nb(Math.round(t * 100) / 100)}$$\n\nIl faut attendre $${n}$ ${u}.`,
      fautes: cand.filter(([v], i) => v !== n && cand.findIndex(([w]) => w === v) === i).map(([v, m]) => ({ a: String(v), m }))
    });
  };

  const solutions = () => {
    const but = pick([0, 0, 1, 1, 2, 2]), f = but === 1 ? pick([1, 2, 3, 4, 4]) : rnd(1, 3);
    // 1 : ax - b ln x ; 2 : ax² - b ln x ; 3 : b ln x - ax ; 4 : ax + b ln x
    const [a, b, x0, e, k] = cherche(() => {
      const p = rnd(1, 5), q = but === 1 && f < 4 ? (f === 2 ? 2 * p : p) : rnd(1, 9), z = f === 2 ? Math.sqrt(q / (2 * p)) : q / p, w = f === 1 ? q - q * Math.log(z) : f === 2 ? p * z * z - q * Math.log(z) : f === 3 ? q * Math.log(z) - q : 0;
      return [p, q, z, w, but === 1 && f < 4 ? Math.round(w) : rnd(-9, 12)];
    }, ([p, q, z, w, t]) => (f === 4 ? t !== p : [0.5, 1, 2, 3, 4].includes(z) && Math.abs(w) > 0.4 && !(p === 1 && q === 2) && (but === 1 ? true : Math.abs(t - w) > 0.3 && Math.abs(t - w) < 5 && (but === 2) === (f === 3 ? t < w : t > w))));
    const X = f === 2 ? fois(a, 'x^2') : fois(a, 'x'), expr = f < 3 ? `${X} - ${aln(b)}` : f === 3 ? `${aln(b)} - ${X}` : `${X} + ${aln(b)}`;
    const Z = fr(Math.round(x0 * 2), 2), val = `${f === 3 ? '-' : ''}${b === 1 && f !== 2 ? '1' : f === 2 ? nb(a * x0 * x0) : b}`, lz = x0 === 1 ? '' : ` ${f === 3 ? '+' : '-'} ${x0 % 1 ? `${b === 1 ? '' : b}\\ln\\left(${Z}\\right)` : aln(b, Z)}`, mini = f < 3, mot = mini ? 'minimum' : 'maximum', lim = mini ? PI : MI;
    const der = f === 1 ? `${a} - \\dfrac{${b}}{x}` : f === 2 ? `${2 * a}x - \\dfrac{${b}}{x}` : `\\dfrac{${b}}{x} - ${a}`;
    return exo({
      title: 'Nombre de solutions d\'une équation avec ln', skill: 'Étudier une fonction pour compter des solutions',
      statement: `Quel est le nombre de solutions de l'équation $${expr} = ${k}$ dans $${POS}$ ?`, answer: String(but),
      hint1: 'Étudie la fonction du membre de gauche : dérivée, variations, limites aux deux bornes.', hint2: `Compare ensuite $${k}$ aux valeurs prises par la fonction sur chaque flèche de son tableau.`,
      solution: f === 4 ? `Soit $f(x) = ${expr}$. Pour $x > 0$, $f'(x) = ${a} + \\dfrac{${b}}{x} > 0$ : $f$ est strictement croissante.\n\nElle est continue, de limites $${MI}$ en $0^+$ et $${PI}$ en $+\\infty$. D'après le corollaire du théorème des valeurs intermédiaires, l'équation a **une seule** solution.`
        : `Soit $f(x) = ${expr}$. Pour $x > 0$, $f'(x) = ${der}$ s'annule en $${Z}$. La fonction ${mini ? 'décroît puis croît' : 'croît puis décroît'} strictement : son ${mot} est $f${x0 % 1 ? `\\left(${Z}\\right)` : `(${Z})`} = ${val}${lz}${x0 === 1 ? '' : ` \\approx ${nb(Math.round(e * 100) / 100)}`}$.\n\nAux deux bornes, $f(x)$ tend vers $${lim}$ (en $+\\infty$, par croissances comparées).\n\n${but === 1 ? `Le nombre $${k}$ est exactement ce ${mot}, atteint une seule fois : **une** solution.` : but === 0 ? `Le nombre $${k}$ est ${mini ? 'inférieur au minimum' : 'supérieur au maximum'} : **aucune** solution.` : `Le nombre $${k}$ est ${mini ? 'supérieur au minimum' : 'inférieur au maximum'}. La fonction est continue et strictement monotone de chaque côté de $${Z}$ : elle prend cette valeur une fois de chaque côté, donc **deux** solutions.`}`,
      fautes: [{ a: ['0', '1', '2', '3'].filter((t) => t !== String(but)), m: 'Dresse le tableau de variations, avec les limites en $0$ et en $+\\infty$. Pour chaque flèche, demande-toi si le second membre est entre les deux valeurs.' }]
    });
  };

  const machines = () => {
    const [quoi, l, lieu] = pick([['machine', [68, 74], 'dans un atelier'], ['perceuse', [76, 82], 'sur un chantier'], ['aspirateur', [66, 72], 'dans un hall'], ['ventilateur', [42, 50], 'dans une salle'], ['photocopieuse', [50, 56], 'dans un centre de copie']]), d = pick([4, 5, 6, 7, 8, 9, 11, 12, 13, 14]), a = rnd(...l), b = a + d, n = Math.floor(10 ** (d / 10)), fem = !/teur$/.test(quoi), des = `${quoi}s`, v = 10 ** (d / 10);
    return exo({
      title: 'Combien de machines sans dépasser le seuil ?', skill: 'Résoudre une inéquation avec un logarithme décimal',
      statement: `${fem ? 'Une' : 'Un'} ${quoi} produit, ${lieu}, un bruit de $${a}$ dB. Avec $n$ ${des} identiques en marche au même endroit, l'intensité du son est multipliée par $n$. Le niveau sonore, en dB, devient\n$$L = ${a} + 10\\log(n), \\quad \\log(n) = \\frac{\\ln(n)}{\\ln(10)}$$\n\nLe niveau ne doit pas dépasser $${b}$ dB. Combien ${/^a/.test(des) ? "d'" : 'de '}${des} peut-on faire fonctionner en même temps, au maximum ?`, answer: String(n),
      hint1: 'Traduis la phrase « ne doit pas dépasser » par une inéquation, puis isole le logarithme.', hint2: `On obtient $\\ln(n) \\le ${nb(d / 10)}\\ln(10)$. Quelle fonction faut-il appliquer aux deux membres ?`,
      solution: `$${a} + 10\\log(n) \\le ${b}$ équivaut à $\\log(n) \\le ${nb(d / 10)}$, c'est-à-dire $\\ln(n) \\le ${nb(d / 10)}\\ln(10)$.\n\nL'exponentielle est strictement croissante :\n$$n \\le e^{${nb(d / 10)}\\ln(10)} \\approx ${nb(Math.round(v * 100) / 100)}$$\n\nOn peut faire fonctionner au maximum $${n}$ ${des}.`,
      fautes: [{ a: String(n + 1), m: `Remplace $n$ par ton nombre dans la formule : le niveau dépasse-t-il $${b}$ dB ?` }, { a: [d, d + 1].filter((t) => t !== n && t !== n + 1).map(String), m: 'Les niveaux en décibels ne s\'ajoutent pas un par un. Le nombre de machines est à l\'intérieur du logarithme.' }, { a: [1].filter((t) => t !== n).map(String), m: `Essaie avec $n = 2$ : le niveau vaut $${a} + 10\\log(2) \\approx ${nb(Math.round((a + 10 * Math.log10(2)) * 10) / 10)}$ dB. Est-ce trop ?` }, { a: [Math.floor(Math.exp(d / 10))].filter((t) => ![n, n + 1, d, d + 1, 1].includes(t)).map(String), m: 'Tu as utilisé $\\ln$ à la place de $\\log$. Relis la définition de $\\log$ dans l\'énoncé.' }]
    });
  };

  const rectangle = () => {
    const [b, k] = cherche(() => [rnd(1, 5), rnd(1, 12)], ([p, q]) => p !== q && q / p > 1 / 2 && q / p <= 2.5 && q / p !== 2), m = k / b - 1, f = (x) => k - b * Math.log(x), opt = Math.exp(m), bout = Math.exp(m + 1), xm = bout * 1.08;
    const pas = [0.5, 1, 2].find((p) => xm / p <= 7) || 2, X1 = Math.ceil(xm / pas) * pas, pY = b < 2 ? 1 : 2, Y1 = Math.ceil(2.6 * b / pY) * pY, xf = opt * pick([0.6, 1.5]);
    const F = repere({
      x: [0, X1], y: [0, Y1], pasX: pas, pasY: pY, courbes: [{ f, c: C.bleu, de: Math.exp((k - Y1) / b), a: bout }], points: [[xf, f(xf), 'M']],
      plus: ({ X, Y }) => polygone([[X(0), Y(0)], [X(xf), Y(0)], [X(xf), Y(f(xf))], [X(0), Y(f(xf))]], { fond: C.vert, f: 0.2, c: C.vert, w: 2 }),
      dit: 'Courbe décroissante au-dessus de l\'axe des abscisses, qu\'elle rejoint à droite. Un point M est placé sur la courbe. Un rectangle colorié a un sommet à l\'origine, deux côtés sur les axes, et M pour sommet opposé à l\'origine.'
    });
    const expr = `${k} - ${aln(b)}`;
    return exo({
      title: 'Rectangle d\'aire maximale sous une courbe', skill: 'Optimiser une aire avec un logarithme',
      statement: `Un point $M$ d'abscisse $x$ se déplace sur la partie de la courbe d'équation $y = ${expr}$ située au-dessus de l'axe des abscisses. On trace le rectangle dont l'origine et $M$ sont deux sommets opposés, avec deux côtés sur les axes. ${F}L'aire de ce rectangle est maximale pour une seule valeur de $x$, qui s'écrit $e^m$. Combien vaut $m$ ?\n\n*Écrire un entier ou une fraction irréductible.*`, answer: rep(k - b, b),
      hint1: 'Exprime la largeur et la hauteur du rectangle en fonction de $x$, puis son aire $A(x)$.', hint2: `$A(x) = x(${expr})$ : c'est un produit. Dérive-le, puis étudie le signe de $A'(x)$.`,
      solution: `L'aire est $A(x) = x(${expr})$. On dérive ce produit :\n$$A'(x) = (${expr}) + x \\times \\frac{-${b}}{x} = ${k - b} - ${aln(b)}$$\n\n$A'(x) > 0$ équivaut à $\\ln(x) < ${fr(k - b, b)}$, soit $x < ${ex(k - b, b)}$. L'aire augmente jusqu'à cette valeur, puis diminue : le maximum est atteint pour $x = ${ex(k - b, b)}$.\n\nDonc $m = ${fr(k - b, b)}$.`,
      fautes: [{ a: rep(k, b), m: 'Pour cette valeur de $m$, le point $M$ est sur l\'axe des abscisses : le rectangle est aplati. As-tu bien dérivé l\'aire, et non la hauteur ?' }, { a: rep(b - k, b), m: 'Reprends la résolution de $A\'(x) = 0$ : un signe a changé en isolant $\\ln(x)$.' }, { a: rep(k + b, b), m: 'Reprends la dérivée du produit : dans $uv\'$, la dérivée de la hauteur est négative.' }]
    });
  };

  const preuve = () => ordre(Object.assign({ titre: 'Démonstration du cours à reconstituer', competence: 'Rédiger une démonstration sur le logarithme', redaction: true }, pick([
    { sujet: 'On admet que la fonction $\\ln$ est dérivable sur $]0 ; +\\infty[$. On veut démontrer que sa dérivée est $\\ln\'(x) = \\dfrac{1}{x}$. Les étapes sont mélangées.', etapes: ['Soit $x > 0$. Par définition du logarithme, on a l\'égalité $e^{\\ln(x)} = x$.', 'On dérive les deux membres de cette égalité : $\\ln\'(x) \\times e^{\\ln(x)} = 1$.', 'Dans ce résultat, on remplace $e^{\\ln(x)}$ par $x$ : on obtient $\\ln\'(x) \\times x = 1$.', 'Comme $x \\neq 0$, on divise par $x$, ce qui donne la formule.'], indice: 'Quelle égalité relie $\\ln$ et l\'exponentielle, dont on connaît la dérivée ?', retenir: 'On dérive une égalité connue pour trouver une dérivée inconnue.' },
    { sujet: 'On connaît la limite $\\lim\\limits_{X \\to -\\infty} Xe^X = 0$. On veut démontrer que $\\lim\\limits_{x \\to 0^+} x\\ln(x) = 0$. Les étapes sont mélangées.', etapes: ['Pour $x > 0$, on pose $X = \\ln(x)$, c\'est-à-dire $x = e^X$.', 'On remplace dans l\'expression étudiée : $x\\ln(x) = Xe^X$.', 'Dans cette nouvelle écriture, $X$ tend vers $-\\infty$ quand $x$ tend vers $0^+$.', 'On applique alors la limite connue en $-\\infty$ : le produit tend vers $0$.'], indice: 'On commence par définir la nouvelle variable.', retenir: 'Un changement de variable ramène une limite avec $\\ln$ à une limite avec l\'exponentielle.' },
    { sujet: 'On veut démontrer que, pour tout $x > 0$, $\\ln(x) \\leqslant x - 1$. Les étapes sont mélangées.', etapes: ['On définit sur $]0 ; +\\infty[$ la fonction $f(x) = x - 1 - \\ln(x)$.', 'On dérive cette fonction : $f\'(x) = \\dfrac{x - 1}{x}$.', 'Cette dérivée a le signe de $x - 1$ : $f$ décroît sur $]0 ; 1]$, puis croît sur $[1 ; +\\infty[$.', 'D\'après ces variations, le minimum de $f$ est $f(1) = 0$.', 'Ce minimum est nul, donc $f(x) \\geqslant 0$ pour tout $x > 0$ : c\'est l\'inégalité cherchée.'], indice: 'Pour comparer deux expressions, on étudie leur différence.', retenir: 'Pour démontrer une inégalité, on étudie le signe de la différence des deux membres.' },
    { sujet: 'On veut démontrer que $\\ln(x)$ tend vers $+\\infty$ quand $x$ tend vers $+\\infty$. Les étapes sont mélangées.', etapes: ['Soit $A$ un réel quelconque.', 'L\'exponentielle est strictement croissante, donc l\'inégalité $\\ln(x) > A$ équivaut à $x > e^A$.', 'D\'après cette équivalence, $\\ln(x) > A$ pour tous les $x$ de l\'intervalle $]e^A ; +\\infty[$.', 'Tout intervalle $]A ; +\\infty[$ contient donc toutes les valeurs $\\ln(x)$ pour $x$ assez grand : c\'est la définition de la limite.'], indice: 'Pour une limite infinie, on commence par fixer un réel quelconque.', retenir: 'La définition d\'une limite infinie se vérifie en trouvant, pour chaque $A$, à partir de quel $x$ l\'inégalité est vraie.' }
  ])));
})();

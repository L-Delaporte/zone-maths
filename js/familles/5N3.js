/**
 * 5N3 (5e, Fractions : quotients, comparaison et calculs) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/5N3.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, fr, frac, pl, rep, IRR, exo, qcm, multi, ordre } = G.atelier;
  const { C, bande, fig, rect, T } = G.atelierFigures;
  const pgcd = (a, b) => G.gcd(a, b), ppcm = (a, b) => a * b / pgcd(a, b), irr = (n, d) => pgcd(n, d) === 1;
  /** « les 2/5 », mais « 1/5 » */
  const part = (n, d) => `${n > 1 ? 'les ' : ''}$${frac(n, d)}$`;
  /** Fraction, suivie de sa forme simplifiée quand elle existe */
  const simp = (n, d) => frac(n, d) + (irr(n, d) && d > 1 ? '' : ` = ${fr(n, d)}`);

  const DENOM = 'Tu as additionné les dénominateurs. Le dénominateur donne la taille des parts : on le garde, et on ne calcule que sur les numérateurs.';
  const SANS_CHANGER = 'Tu as pris le même dénominateur sans transformer les numérateurs. Quand on multiplie le bas, on multiplie aussi le haut par le même nombre.';
  const TAILLE = 'On n\'ajoute et on ne soustrait que des parts de même taille : cherche d\'abord un dénominateur commun.';

  /** Valeur d'une réponse écrite : « 3/4 », « 2,5 » */
  const valeur = (t) => { const [n, d = '1'] = String(t).replace(/,/g, '.').split('/'); return Number(n) / Number(d); };

  Object.assign(G, {
    fautes_5N3(q, o) {
      const juste = valeur(q.answer), vus = [], neuf = (t) => { const v = valeur(t); if (!Number.isFinite(v) || v === juste || vus.includes(v)) return false; vus.push(v); return true; };
      // une erreur impossible, déjà citée ou qui tombe juste ne donne pas de message
      return this._fautes_5N3(q, o).map((f) => (f.a instanceof RegExp ? f : { a: [].concat(f.a).filter(neuf), m: f.m })).filter((f) => f.a instanceof RegExp || f.a.length);
    },

    _fautes_5N3(q, o) {
      const texte = q.statement.replace(/<[^>]*>/g, ' '), F = o.fractions(texte), N = o.nombres(texte);
      const [a, b] = F[0] || [], [c, d] = F[1] || [], x = (n, m) => (m > 0 && n >= 0 ? (n ? o.fraction(n, m) : '0') : 'aucune');
      const D = b && d ? b * d / o.pgcd(b, d) : 0;
      /** Erreurs communes à une somme (s = 1) ou à une différence (s = -1) de deux fractions */
      const deux = (s) => {
        const A = a * D / b, B = c * D / d, signe = { a: x(A - s * B, D), m: s > 0 ? 'C\'est aussi le résultat de la soustraction. Relis le signe de l\'opération.' : 'C\'est aussi le résultat de l\'addition. Relis le signe de l\'opération.' }, l = [];
        if (b === d) return [{ a: x(a + s * c, 2 * b), m: DENOM }, signe];
        if (s < 0 && a === c) return [{ a: '0', m: `Les numérateurs sont égaux, mais les parts n'ont pas la même taille : il reste quelque chose. ${TAILLE}` }, signe];
        l.push({ a: x(A + s * B, 2 * D), m: DENOM }, { a: x(a + s * c, b + d), m: s < 0 ? `Tu as soustrait les numérateurs et additionné les dénominateurs. ${TAILLE}` : `Tu as additionné les numérateurs entre eux et les dénominateurs entre eux. ${TAILLE}` },
          { a: x(a + s * c, D), m: SANS_CHANGER });
        if (s < 0) l.push({ a: x(Math.abs(a - c), Math.abs(b - d)), m: `Tu as soustrait les numérateurs entre eux et les dénominateurs entre eux. ${TAILLE}` });
        if (D !== b && D !== d) l.push({ a: [x(A + s * c, D), x(a + s * B, D)], m: 'Tu as transformé un seul des deux numérateurs. Chaque numérateur est multiplié par le même nombre que son dénominateur.' });
        l.push(signe);
        return l;
      };
      switch (q.title) {
        case 'Repérer une fraction sur une droite graduée': {
          const l = q.statement.match(/Droite graduée, (\d+) .*? 1 à la graduation (\d+).*?graduation (\d+)\. Les/);
          if (!l) return [];
          const [n, u, k] = l.slice(1).map(Number);
          return [
            { a: `${k}/${n}`, m: 'Tu as compté toutes les parts de la droite. Le dénominateur est le nombre de parts dans une seule unité, de $0$ à $1$.' },
            { a: `${k}/${u + 1}`, m: 'Tu as compté les traits entre $0$ et $1$. Compte plutôt les intervalles.' },
            { a: `${k + 1}/${u}`, m: 'Le trait du $0$ ne compte pas : on compte les intervalles à partir de $0$.' },
            { a: `${u}/${k}`, m: 'Tu as échangé les deux nombres : le nombre de parts dans une unité s\'écrit en bas.' },
            ...(k > u ? [{ a: `${k % u}/${u}`, m: 'Tu as compté à partir du dernier nombre entier. L\'abscisse se compte à partir de $0$.' }] : [])
          ];
        }
        case 'Partie entière et partie fractionnaire': {
          const e = Math.floor(a / b);
          return [{ a: String(a), m: `C'est le numérateur de départ. Une partie de ces $${a}$ parts sert déjà à faire ${e > 1 ? `les $${e}$ unités` : 'une unité'}.` },
            { a: String(a - e), m: `Tu as enlevé $${e}$ au numérateur. Mais $${e}$, c'est $\\frac{${e * b}}{${b}}$ : ce sont $${e * b}$ parts qu'il faut enlever.` }];
        }
        case 'Partie entière d\'une fraction': case 'Écrire une fraction avec sa partie entière': {
          const e = Math.floor(a / b);
          return [{ a: String(e + 1), m: `Avec cet entier, on dépasse déjà la fraction : $${b} \\times ${e + 1} = ${b * (e + 1)}$, plus grand que $${a}$.` },
            { a: String(e * b), m: `C'est le nombre de parts qui forment des unités entières. Il faut $${b}$ parts pour faire une unité.` },
            { a: String(a % b), m: 'C\'est le numérateur de la fraction qui reste. On cherche combien d\'unités entières on peut former.' }];
        }
        case 'Écrire un entier et une fraction en une seule fraction': {
          const [e] = N;
          return [{ a: String(e + a), m: `Tu as additionné l'entier et le numérateur. Mais l'entier compte des unités, et le numérateur des parts plus petites : écris d'abord $${e}$ avec le dénominateur $${b}$.` },
            { a: String(e * b), m: `C'est l'entier $${e}$ écrit avec le dénominateur $${b}$. Il reste à ajouter l'autre fraction.` }, ...(e > 1 && a > 1 ? [{ a: String(e * a), m: `Tu as multiplié l'entier et le numérateur. Le signe est $+$ : écris d'abord $${e}$ avec le dénominateur $${b}$.` }] : [])];
        }
        case 'Écriture décimale et partie entière': {
          const v = N[0], m = b || Number((texte.match(/\\frac\{x\}\{(\d+)\}/) || [])[1]);
          return [{ a: String(v).split('.')[1], m: `Tu as recopié les chiffres après la virgule. Ici, on compte en parts dont le dénominateur est $${m}$, pas en dixièmes ni en centièmes.` },
            { a: String(v * m), m: 'C\'est le numérateur du nombre entier et de la fraction réunis. L\'unité est déjà écrite à part : enlève-la.' }];
        }
        case 'Fraction et pourcentage':
          return [{ a: o.decimal(a / b), m: 'Un pourcentage est un nombre de centièmes : écris la fraction avec le dénominateur $100$, puis lis le numérateur.' },
            { a: String(a), m: 'Tu as recopié le numérateur. Il change quand on écrit la fraction avec le dénominateur $100$.' },
            a > 1 ? { a: String(100 / b), m: `C'est la valeur d'une seule part, $\\frac{1}{${b}}$. Combien y a-t-il de parts ?` } : { a: String(b), m: 'Tu as recopié le dénominateur. Cherche combien de centièmes vaut la fraction.' }];
        case 'Pourcentage et écriture décimale': {
          const [p] = N;
          return [{ a: o.decimal(p / 10), m: 'Tu as divisé par $10$. Un pourcentage est une fraction de dénominateur $100$. Repère : $100\\,\\% = 1$.' },
            { a: o.decimal(p / 1000), m: 'Tu as divisé par $1\\,000$. Un pourcentage est une fraction de dénominateur $100$. Repère : $100\\,\\% = 1$.' },
            { a: String(p), m: 'Tu as seulement enlevé le signe $\\%$. Il veut dire « divisé par $100$ ».' }];
        }
        case 'Fractions égales : trouver le dénominateur manquant': {
          const n = Number((texte.match(/= *\\d?frac\{(\d+)\}/) || [])[1]);
          return [{ a: String(b + n - a), m: `Tu as ajouté le même nombre en haut et en bas. Pour garder une fraction égale, on **multiplie** en haut et en bas par le même nombre.` },
            { a: String(b), m: 'Le dénominateur ne peut pas rester le même : le numérateur a changé.' }, { a: String(n / a), m: 'C\'est le nombre par lequel on multiplie en haut. Fais la même chose en bas.' }];
        }
        case 'Fractions égales : trouver le numérateur manquant': case 'Fractions égales : numérateur manquant': {
          const n = Number((texte.match(/\\d?frac\{x\}\{(\d+)\}/) || [])[1]);
          return [{ a: String(a + n - b), m: `Tu as ajouté le même nombre en haut et en bas. Pour garder une fraction égale, on **multiplie** en haut et en bas par le même nombre.` },
            { a: String(a), m: 'Le numérateur ne peut pas rester le même : le dénominateur a changé.' }, { a: String(n / b), m: 'C\'est le nombre par lequel on multiplie en bas. Fais la même chose en haut.' }];
        }
        case 'Coefficient multiplicateur entre fractions égales':
          return [{ a: [String(c - a), String(d - b)], m: 'Tu as calculé une différence. On cherche par combien on **multiplie**, pas ce qu\'on ajoute.' }];
        case 'Comparaison de fractions de même dénominateur (la plus grande)': case 'Comparaison de fractions de même dénominateur (la plus petite)':
          return [{ a: /./, m: 'Les parts ont la même taille : compare leur nombre, puis relis si l\'on demande la plus grande ou la plus petite.' }];
        case 'Comparer une fraction à 1':
          return [{ a: /gale à 1/, m: `Une fraction vaut $1$ quand on prend toutes les parts d'une unité. Il en faut $${b}$ : combien en a-t-on ici ?` },
            { a: /sup|inf/, m: `Il faut $${b}$ parts pour faire une unité. Compare ce nombre au numérateur.` }];
        case 'Écriture décimale d\'une fraction':
          return [...(a * 10 + b === 25 ? [{ a: '2,5', m: 'C\'est $5 \\div 2$, ou les deux nombres séparés par une virgule. On divise le nombre du haut par celui du bas.' }] : []), { a: `${a},${b}`, m: 'Le trait de fraction n\'est pas une virgule : il indique une division.' },
            { a: o.decimal(b / a, 2), m: `Tu as divisé $${b}$ par $${a}$. On divise le nombre du haut par celui du bas.` },
            { a: [o.decimal(a / b * 10), o.decimal(a / b / 10)], m: 'La virgule est mal placée. Compare d\'abord la fraction à $1$.' }];
        case 'Simplification de fraction': {
          const g = o.pgcd(a, b);
          return [{ a: [`${a / g}/${b}`, `${a}/${b / g}`], m: 'Tu n\'as divisé qu\'un seul des deux nombres. On divise en haut **et** en bas par le même nombre.' },
            { a: `${a - g}/${b - g}`, m: 'Soustraire le même nombre en haut et en bas change la fraction. Il faut diviser.' }, { a: `${b / g}/${a / g}`, m: 'Tu as échangé le numérateur et le dénominateur.' }];
        }
        case 'Additionner deux bandes coloriées': case 'Comparer deux bandes coloriées': {
          const l = q.statement.match(/Bande 1 : (\d+) parts? coloriées? sur (\d+)\. Bande 2 : (\d+) parts? coloriées? sur (\d+)/);
          if (!l) return [];
          const [u, v, w, n] = l.slice(1).map(Number), s = /^Add/.test(q.title) ? 1 : -1, k = n / v;
          return [{ a: s > 0 ? x(u + w, v + n) : x(Math.abs(u - w), n - v), m: 'Tu as calculé avec les parts des deux bandes comme si elles étaient toutes pareilles. Les parts des deux bandes n\'ont pas la même taille.' },
            { a: x(Math.abs(u + s * w), n), m: `Les parts de la première bande sont plus grandes : chacune vaut $${k}$ parts de la seconde.` },
            { a: x(u * k - s * w, n), m: s > 0 ? 'C\'est la différence entre les deux parties coloriées. On demande de les ajouter.' : 'C\'est la somme des deux parties coloriées. On demande de combien la première dépasse l\'autre.' },
            { a: [x(u, v), x(w, n)], m: 'C\'est la partie coloriée d\'une seule bande. La question porte sur les deux.' }];
        }
        case 'Comparer deux fractions (dénominateurs multiples)': case 'Comparer deux fractions (dénominateurs quelconques)': case 'Comparer une fraction à un demi': {
          const juste = a * d - b * c, leurre = (a - c) * juste < 0;
          return [{ a: /=/, m: `Écris les deux fractions avec le dénominateur $${D}$ : leurs numérateurs sont-ils égaux ?` },
            { a: /[<>]/, m: juste === 0 ? 'Les nombres sont différents, mais les fractions ? Écris-les avec le même dénominateur.' : leurre ? 'On ne compare pas les numérateurs quand les parts n\'ont pas la même taille. Cherche d\'abord un dénominateur commun.' : 'Écris les deux fractions avec le même dénominateur, puis compare les numérateurs. La pointe du signe est du côté du plus petit.' }];
        }
        case 'La plus grande de deux fractions': case 'La plus grande de trois fractions': {
          const v = F.map(([n, m]) => n / m), M = Math.max(...v), haut = Math.max(...F.map((f) => f[0]));
          return F.filter((f, i) => v[i] < M).map(([n, m]) => ({ a: `${n}/${m}`, m: n === haut ? 'C\'est la fraction qui a le plus grand numérateur. Mais les parts n\'ont pas toutes la même taille : écris tout avec le même dénominateur.' : 'Une autre fraction est plus grande. Écris-les toutes avec le même dénominateur, puis compare les numérateurs.' }));
        }
        case 'Encadrer une fraction entre deux entiers': {
          const e = Math.floor(a / b);
          return [{ a: String(e + 1), m: 'C\'est l\'entier juste au-dessus de la fraction. On cherche $n$, l\'entier juste en dessous.' },
            { a: String(a % b), m: 'C\'est le reste de la division. L\'entier $n$ est le quotient.' }, { a: String(e * b), m: `C'est un multiple de $${b}$ proche de $${a}$. Combien de fois $${b}$ y est-il contenu ?` }];
        }
        case 'Somme d\'un entier et d\'une fraction': {
          const e = Number((texte.match(/= *(\d+) *\+/) || [])[1]);
          return [{ a: x(e + a, b), m: `Tu as ajouté $${e}$ au numérateur. L'entier $${e}$ compte des unités : écris-le d'abord avec le dénominateur $${b}$.` },
            { a: x(e + a, b + 1), m: `Tu as additionné en haut et en bas. L'entier $${e}$ s'écrit d'abord avec le dénominateur $${b}$, puis on garde ce dénominateur.` },
            { a: x(e * a, b), m: e > 1 ? 'Tu as multiplié l\'entier et la fraction. Ici, le signe est $+$.' : 'C\'est la fraction de l\'énoncé, toute seule. Il faut encore lui ajouter l\'entier.' }];
        }
        case 'Soustraction d\'un entier et d\'une fraction': {
          const e = Number((texte.match(/= *(\d+) *-/) || [])[1]);
          return [{ a: x(Math.abs(e - a), b), m: `Tu as calculé avec $${e}$ comme si c'étaient des parts. L'entier $${e}$ compte des unités : écris-le d'abord avec le dénominateur $${b}$.` },
            { a: x(e * b + a, b), m: 'C\'est le résultat de l\'addition. Relis le signe de l\'opération.' }];
        }
        case 'Addition à trou de fractions': {
          const n = Number((texte.match(/= *\\d?frac\{(\d+)\}/) || [])[1]);
          return [{ a: String(n + a), m: 'Tu as additionné les deux numérateurs connus. Le nombre cherché, ajouté au premier, doit donner le dernier.' }, { a: String(n), m: 'C\'est le numérateur du résultat. Une partie est déjà donnée par la première fraction.' }];
        }
        case 'Numérateur manquant dans une somme': {
          const [, m] = (texte.match(/\{x\}\{(\d+)\}/) || []).map(Number), n = Number((texte.match(/= *\\d?frac\{(\d+)\}/) || [])[1]);
          return [{ a: String(n - a), m: `Tu as soustrait $${a}$ sans changer de dénominateur. Écris d'abord $\\frac{${a}}{${b}}$ avec le dénominateur $${m}$.` },
            { a: String(n + a * m / b), m: 'Tu as additionné. Le nombre cherché, ajouté au numérateur de la première fraction, doit donner celui du résultat.' }, { a: String(a * m / b), m: 'C\'est le numérateur de la première fraction, une fois transformée. Combien manque-t-il pour arriver au résultat ?' }];
        }
        case 'Addition de fractions de même dénominateur': case 'Addition de fractions (dénominateurs multiples)': case 'Addition de fractions (dénominateurs quelconques)': case 'Addition avec dénominateurs multiples': case 'Addition avec dénominateurs quelconques':
          return deux(1);
        case 'Soustraction de fractions de même dénominateur': case 'Différence de fractions avec dénominateur multiple': case 'Soustraction de fractions (dénominateurs multiples)': case 'Soustraction de fractions (dénominateurs quelconques)':
          return b === d ? [{ a: '0', m: 'Tu as aussi soustrait les dénominateurs. On garde le dénominateur : il donne la taille des parts.' }, ...deux(-1).slice(1)] : deux(-1);
        case 'Somme de trois fractions de même dénominateur':
          return [{ a: x(a + c + F[2][0], 3 * b), m: DENOM }, { a: x(a + c, b), m: 'Tu n\'as additionné que les deux premières fractions. Il en reste une.' }];
        case 'Somme et différence de trois fractions': {
          const [e, f] = F[2], M = Math.max(b, d, f), A = a * M / b, B = c * M / d, E = e * M / f, s = /\} \+ \\d?frac.*\} - /.test(texte) ? [1, -1] : /\} - \\d?frac.*\} \+ /.test(texte) ? [-1, 1] : [1, 1];
          return [{ a: x(a + s[0] * c + s[1] * e, M), m: SANS_CHANGER }, { a: x(A + s[0] * B, M), m: 'C\'est le résultat des deux premières fractions. Il reste la troisième.' }, { a: x(A + B + E, M), m: 'Tu as tout additionné. Relis bien les signes.' }];
        }
        case 'Problème : fraction restante': case 'Problème : fraction restante (dénominateurs quelconques)':
          return [{ a: x(a * D / b + c * D / d, D), m: 'C\'est la somme des deux parts connues. On demande ce qui reste : le tout vaut $1$.' },
            { a: [x(b - a, b), x(d - c, d)], m: 'C\'est ce qu\'on obtient en n\'enlevant qu\'une des deux parts. Il faut enlever les deux.' },
            { a: x(b + d - a - c, b + d), m: `Tu as additionné les dénominateurs. ${TAILLE}` }, { a: x(D - a - c, D), m: SANS_CHANGER }];
        case 'Problème : fractions d\'une quantité': {
          const [Q] = N;
          return [{ a: String(Math.round(Q * a / b + Q * c / d)), m: 'C\'est la somme dépensée. On demande ce qui reste.' },
            { a: [String(Math.round(Q - Q * a / b)), String(Math.round(Q - Q * c / d))], m: 'Tu n\'as enlevé qu\'une des deux dépenses.' },
            { a: String(Q - Q * a / b - (Q - Q * a / b) * c / d), m: 'La deuxième fraction porte sur le budget entier, et non sur ce qui reste après la première dépense.' }];
        }
        case 'Trouver l\'erreur : additionner des fractions': case 'Trouver l\'erreur : réduire au même dénominateur':
          return [{ a: '1', m: 'La ligne 1 est l\'énoncé : elle ne peut pas être fausse. Compare chaque ligne à celle du dessus.' },
            { a: ['2', '3', '4'], m: 'Compare chaque ligne à celle du dessus : l\'égalité est-elle encore vraie ? On cherche la première qui ne l\'est pas.' }];
        case 'Corriger l\'erreur : additionner des fractions': case 'Corriger l\'erreur : réduire au même dénominateur': {
          const f = F[F.length - 1];
          return [{ a: x(...f), m: 'C\'est le résultat écrit par l\'élève, et son calcul contient une erreur. Refais-le à partir de la ligne 1.' }, { a: x(a + c, b + d), m: `Tu as additionné les numérateurs entre eux et les dénominateurs entre eux. ${TAILLE}` }];
        }
        case 'Défi : Enchaînement de 3 fractions avec parenthèses': {
          const p = o.fractions((texte.match(/\\left\((.*?)\\right\)/) || [])[1] || ''), s = /\\left\([^)]*\} - /.test(texte) ? -1 : 1;
          if (p.length < 2) return [];
          const m = p[0][1] * p[1][1];
          return [{ a: x(p[0][0] * p[1][1] + s * p[1][0] * p[0][1], m), m: 'C\'est la valeur de la parenthèse. Il reste une opération à faire.' }];
        }
        default: return [];
      }
    },

    familles_5N3() {
      return {
        1: [
          () => { // la fraction comme quotient
            const [a, b] = cherche(() => [rnd(1, 12), rnd(3, 11)], ([u, v]) => irr(u, v)), k = rnd(0, 2);
            return exo({
              title: 'Compléter une multiplication à trou', skill: 'Voir une fraction comme un quotient',
              statement: [`Quelle fraction complète cette égalité ?\n\n$$${b} \\times \\ldots = ${a}$$`, `Par quelle fraction faut-il multiplier $${b}$ pour obtenir $${a}$ ?`,
                `On coupe un ruban de $${a}$ m en $${b}$ morceaux de même longueur. Quelle est la longueur exacte d'un morceau, en mètre ? Donner une fraction.`][k], answer: rep(a, b),
              hint1: k === 2 ? 'Tous les morceaux mis bout à bout redonnent le ruban entier. Écris cette phrase avec une multiplication.' : `Le nombre cherché est-il plus petit ou plus grand que $1$ ? Compare $${a}$ et $${b}$.`,
              hint2: `Le nombre qui, multiplié par $${b}$, donne $${a}$ s'appelle le quotient de $${a}$ par $${b}$.`,
              solution: `${k === 2 ? `Les $${b}$ morceaux mis bout à bout mesurent $${a}$ m.\n\n` : ''}Le nombre qui, multiplié par $${b}$, donne $${a}$ est le quotient de $${a}$ par $${b}$ : c'est $${frac(a, b)}$.\n\nOn vérifie : $${b} \\times ${frac(a, b)} = ${a}$.`,
              fautes: [{ a: rep(b, a), m: `Tu as échangé les deux nombres. Le nombre à obtenir, $${a}$, s'écrit en haut.` },
                { a: rep(Math.abs(a - b)), m: 'Tu as calculé une différence. Ici, on **multiplie** : cherche un quotient.' }, ...(a > 1 ? [{ a: rep(a * b), m: `Tu as multiplié $${b}$ par $${a}$. C'est le **résultat** de la multiplication qui vaut $${a}$.` }] : [])]
            });
          },
          () => { // ordre de grandeur d'une fraction
            const k = rnd(0, 3), d = k === 1 ? pick([11, 13, 15, 17, 19, 21, 23]) : rnd(11, 25);
            const n = [rnd(1, d > 17 ? 2 : 1), (d + pick([-1, 1])) / 2, d + pick([-1, 1]), 2 * d + pick([-2, -1, 1, 2])][k];
            const X = ['$0$', '$\\dfrac{1}{2}$', '$1$', '$2$'], M = ['Une fraction est proche de $0$ quand son numérateur est très petit par rapport à son dénominateur.', 'Une fraction est proche de $\\dfrac{1}{2}$ quand le double du numérateur est voisin du dénominateur.', 'Une fraction est proche de $1$ quand le numérateur et le dénominateur sont voisins.', 'Une fraction est proche de $2$ quand le numérateur est voisin du double du dénominateur.'];
            return qcm({
              title: 'Situer une fraction d\'un coup d\'œil', skill: 'Estimer une fraction',
              statement: `Sans poser de calcul : de quel nombre la fraction $${frac(n, d)}$ est-elle la plus proche ?`,
              bon: X[k], faux: [0, 1, 2, 3].filter((i) => i !== k).map((i) => [X[i], `${M[i]} Est-ce le cas ici ?`]),
              hint1: 'Compare le numérateur au dénominateur : est-il bien plus petit, voisin de la moitié, voisin, ou voisin du double ?', hint2: `Il faut $${d}$ parts pour faire une unité. Ici, on en prend $${n}$.`,
              solution: [`Il faut $${d}$ parts pour faire $1$, et on n'en prend que $${n}$ : la fraction est proche de $0$.`, `Le double de $${n}$ est $${2 * n}$, tout près de $${d}$ : la fraction est proche de $\\dfrac{1}{2}$.`, `$${n}$ est tout près de $${d}$ : la fraction est proche de $1$.`, `Le double de $${d}$ est $${2 * d}$, tout près de $${n}$ : la fraction est proche de $2$.`][k]
            });
          },
          () => { // fraction d'une durée
            const h = rnd(0, 2) > 0, U = h ? 60 : 24, p = prenom();
            const [t, l] = pick(h ? [['Un gâteau cuit pendant', [[1, 3], [2, 3], [3, 4], [5, 6], [3, 5], [4, 5], [5, 12], [7, 12]]], [`${p.nom} lit pendant`, [[1, 3], [2, 3], [3, 4], [1, 5], [2, 5], [3, 10], [5, 12]]], ['Un dessin animé dure', [[5, 4], [4, 3], [3, 2], [7, 5], [7, 6]]], ['Une récréation dure', [[1, 4], [1, 5], [1, 6], [3, 10]]]]
              : [['Un chat a dormi pendant', [[1, 2], [2, 3], [5, 8], [7, 12]]], ['Un train de nuit roule pendant', [[1, 3], [3, 8], [5, 12]]], ['Cet hiver, le soleil brille chaque jour pendant', [[1, 3], [3, 8]]], ['Un magasin est ouvert chaque jour pendant', [[1, 3], [3, 8], [5, 12], [1, 2]]]]), [a, b] = pick(l), r = U * a / b;
            return exo({
              title: 'Des fractions d\'heure et de jour', skill: 'Prendre une fraction d\'une durée',
              statement: `${t} $${frac(a, b)}$ ${h ? 'd\'heure' : 'de journée'}. Combien ${h ? 'de minutes' : 'd\'heures'} cela fait-il ?`, answer: String(r),
              hint1: h ? 'Combien de minutes y a-t-il dans une heure ?' : 'Combien d\'heures y a-t-il dans une journée entière ?', hint2: `Partage $${U}$ en $${b}$ parts égales.`,
              solution: `Une ${h ? 'heure dure $60$ minutes' : 'journée dure $24$ heures'}. Une part vaut $${U} \\div ${b} = ${U / b}$${a > 1 ? `, et $${a}$ parts valent $${U / b} \\times ${a} = ${r}$` : ''}.\n\nCela fait $${r}$ ${h ? 'minutes' : 'heures'}.`,
              fautes: [...(a > 1 ? [{ a: String(U / b), m: `C'est la durée d'une seule part sur $${b}$. Il en faut $${a}$.` }] : []), ...(U - r > 0 && U - r !== r && U - r !== U / b ? [{ a: rep(U - r), m: `C'est ce qui manque pour faire une ${h ? 'heure' : 'journée'} entière. On demande la durée elle-même.` }] : []),
                { a: rep(Math.round(100 * a / b)), m: h ? 'Tu as compté comme si une heure durait $100$ minutes.' : 'Tu as compté comme si une journée durait $100$ heures.' }, ...(U * b % a ? [] : [{ a: rep(U * b / a), m: `Tu as échangé les rôles : on divise par le dénominateur $${b}$, puis on multiplie par le numérateur $${a}$.` }])]
            });
          }
        ],
        2: [
          () => { // plusieurs écritures d'un même nombre, une intruse
            const [n, d] = pick([[7, 5], [8, 5], [9, 5], [11, 5], [12, 5], [13, 5], [7, 4], [9, 4], [11, 4], [13, 4], [13, 10], [17, 10], [21, 10], [23, 10], [27, 10]]), e = Math.floor(n / d), r = n - d * e, v = n / d;
            const J = { dec: `$${nb(v)}$`, pct: `$${100 * n / d}\\,\\%$`, mix: `$${e} + ${frac(r, d)}$`, fra: `$${frac(n, d)}$`, cent: `$${frac(100 * n / d, 100)}$` };
            const q = String(v).split('.')[1], k = pick(['dec', 'pct', 'mix', 'fra'].filter((t) => (t === 'dec' ? d < 10 : t === 'mix' ? q.length === 1 && q !== '1' && q !== '2' : t !== 'fra' || e + r !== d)));
            const I = { dec: [`$${n}{,}${d}$`, `Le trait de fraction n'est pas une virgule : $${frac(n, d)}$ vaut $${nb(v)}$, et non $${n}{,}${d}$.`], pct: [`$${nb(10 * v)}\\,\\%$`, `$${nb(v)}$, c'est $${100 * n / d}$ centièmes, donc $${100 * n / d}\\,\\%$ et non $${nb(10 * v)}\\,\\%$.`],
              mix: [`$${e} + ${frac(1, q)}$`, `$0{,}${q}$, c'est $${q}$ dixièmes, et non $${frac(1, q)}$.`], fra: [`$${frac(e + r, d)}$`, `$${e}$ unité${e > 1 ? 's' : ''}, c'est $${frac(e * d, d)}$ : le numérateur serait $${e * d} + ${r}$, et non $${e} + ${r}$.`] }[k];
            const M = { dec: 'Cette écriture est juste. Contrôle avec un pourcentage : un décimal se lit aussi en centièmes.', pct: 'Cette écriture est juste : divise-la par $100$, et compare avec le nombre de départ.', mix: 'Cette écriture est juste : garde l\'entier, puis divise le numérateur par le dénominateur.', fra: 'Cette écriture est juste : divise le numérateur par le dénominateur, et compare avec le nombre de départ.', cent: 'Cette écriture est juste : divise le numérateur par $100$, et compare avec le nombre de départ.' };
            const base = pick(['dec', 'pct', 'mix', 'fra'].filter((t) => t !== k)), autres = Object.keys(J).filter((t) => t !== k && t !== base), p = prenom();
            return qcm({
              title: 'Trouver l\'écriture fausse', skill: 'Reconnaître plusieurs écritures d\'un même nombre',
              statement: `${p.nom} écrit le nombre ${J[base]} de quatre autres façons, mais se trompe une fois. Quelle écriture est **fausse** ?`, bon: I[0], faux: autres.map((t) => [J[t], M[t]]),
              hint1: 'Choisis une seule façon d\'écrire tous ces nombres, par exemple en décimal.', hint2: 'Pour un pourcentage, divise par $100$. Pour une fraction, divise le numérateur par le dénominateur.',
              solution: `Le nombre de départ vaut $${nb(v)}$. Ces écritures sont justes : ${autres.map((t) => J[t]).join(' ; ')}.\n\nL'écriture fausse est ${I[0]}. ${I[1]}`
            });
          },
          () => { // estimer une somme par rapport à 1
            const H = [[3, 5], [4, 7], [5, 7], [5, 8], [5, 9], [7, 9], [7, 11], [7, 12], [8, 13], [8, 15]], B = [[2, 5], [3, 7], [2, 7], [3, 8], [4, 9], [2, 9], [5, 11], [5, 12], [6, 13], [7, 15]], grand = rnd(0, 1) > 0;
            const [h1, h2, h3] = tire(H, 3), [b1, b2, b3] = tire(B, 3), S = (u, v, g, p) => ({ t: `$${frac(...u)} + ${frac(...v)}$`, v: g === grand, p }), D2 = '$\\dfrac{1}{2}$';
            const P = cherche(() => melange([S(h1, h2, true, `Les deux fractions sont plus grandes que ${D2}, donc la somme dépasse $1$.`), S(b1, b2, false, `Les deux fractions sont plus petites que ${D2}, donc la somme n'atteint pas $1$.`),
              S(h3, [1, 2], true, `Une fraction vaut ${D2}, l'autre est plus grande : la somme dépasse $1$.`), S([1, 2], b3, false, `Une fraction vaut ${D2}, l'autre est plus petite : la somme n'atteint pas $1$.`), S(h2, h3, true, `Les deux fractions sont plus grandes que ${D2}, donc la somme dépasse $1$.`), S(b2, b3, false, `Les deux fractions sont plus petites que ${D2}, donc la somme n'atteint pas $1$.`)]).slice(0, 4), (l) => l.some((z) => z.v) && l.some((z) => !z.v));
            return multi({
              titre: 'Une somme comparée à 1, sans la calculer', competence: 'Estimer une somme de fractions', sujet: 'On compare chaque somme à $1$, sans la calculer.',
              question: `Quelles sommes sont plus ${grand ? 'grandes' : 'petites'} que $1$ ?`, propositions: P, indice: `Compare chaque fraction à ${D2}.`, indice2: `Pour comparer une fraction à ${D2}, compare le double de son numérateur à son dénominateur.`
            });
          },
          () => { // dénominateur commun en situation
            const [b, d] = pick([[4, 6], [6, 8], [6, 9], [4, 10], [8, 12], [6, 10], [9, 12], [3, 4], [4, 5], [3, 5], [6, 4], [8, 6], [10, 4], [9, 6]]), m = ppcm(b, d), num = (n) => cherche(() => rnd(1, n - 1), (k) => irr(k, n)), a = num(b), c = num(d);
            const [qui, un, des] = pick([['Une tablette de chocolat est faite de carrés identiques', 'carré', 'carrés'], ['Un gâteau rectangulaire est coupé en parts identiques', 'part', 'parts'], ['Une planche de timbres est faite de timbres identiques', 'timbre', 'timbres']]), f = un === 'part';
            return exo({
              title: 'Un partage qui tombe juste', skill: 'Trouver un dénominateur commun',
              statement: `${qui}. On veut pouvoir en donner ${part(a, b)} ou bien ${part(c, d)}, sans couper ${f ? 'aucune part' : `aucun ${un}`}. Combien de ${des} faut-il au minimum ?`, answer: String(m),
              hint1: `Pour donner ${part(a, b)}, on fait $${b}$ paquets égaux. Que doit vérifier le nombre de ${des} ?`, hint2: `Le nombre de ${des} doit être un multiple de $${b}$ et aussi un multiple de $${d}$.`,
              solution: `Le nombre de ${des} est un multiple de $${b}$ et de $${d}$.\n\nOn récite les multiples de $${Math.max(b, d)}$ jusqu'au premier qui est aussi un multiple de $${Math.min(b, d)}$. C'est $${m}$, car $${m} = ${b} \\times ${m / b} = ${d} \\times ${m / d}$.\n\nIl faut au minimum $${m}$ ${des} : ${part(a, b)} font $${m * a / b}$ ${pl(m * a / b, un, des)}, ${part(c, d)} font $${m * c / d}$ ${pl(m * c / d, un, des)}.`.replace(/ : (\$\\dfrac\{1\}\{\d+\}\$) font/, ' : $1 fait').replace(/, (\$\\dfrac\{1\}\{\d+\}\$) font/, ', $1 fait'),
              fautes: [...(m === b * d ? [] : [{ a: String(b * d), m: `Ce nombre convient, car c'est un multiple de $${b}$ et de $${d}$. Mais il existe un nombre plus petit qui convient aussi.` }]),
                { a: String(b + d), m: `Tu as additionné les dénominateurs. Essaie avec ce nombre : peut-on faire $${b}$ paquets égaux, puis $${d}$ ?` }, { a: String(Math.max(b, d)), m: `Avec ce nombre, on peut faire $${Math.max(b, d)}$ paquets égaux. Mais peut-on aussi en faire $${Math.min(b, d)}$ ?` }]
            });
          }
        ],
        3: [
          () => { // durées d'une mesure de musique
            const L = [2, 3, 4, 6, 8], [M, P, i] = cherche(() => { const S = pick([12, 14, 16, 20]), p = Array.from({ length: rnd(2, 3) }, () => pick(L)), y = S - p.reduce((s, z) => s + z, 0); return [S, p, rnd(0, p.length), y]; }, ([, p, , y]) => [2, 3, 4, 6, 7, 8, 12].includes(y) && new Set(p).size > 1 && p.reduce((s, z) => s + z, 0) !== y).slice(0, 3);
            const s = P.reduce((u, z) => u + z, 0), y = M - s, l = [...P.slice(0, i), y, ...P.slice(i)], den = Math.max(...P.map((z) => 16 / pgcd(z, 16)), 16 / pgcd(M, 16));
            const dit = l.map((z, j) => (j === i ? '?' : rep(z, 16)));
            return exo({
              title: 'Compléter une mesure de musique', skill: 'Additionner puis soustraire des fractions',
              statement: `En musique, la durée des notes se compte en fractions de ronde. Dans ce morceau, les notes d'une mesure durent en tout ${M === 16 ? 'exactement $1$ ronde' : `$${fr(M, 16)}$ de ronde`}.\n\n${bande(l.map((z, j) => ({ v: z, t: dit[j], c: j === i ? C.orange : C.bleu })), { dit: `Bande qui représente une mesure, découpée en ${l.length} notes. Durées, de gauche à droite : ${dit.join(' ; ')}.` })}\n\nQuelle est la durée de la note marquée « ? », en fraction de ronde ?`, answer: rep(y, 16),
              hint1: 'Commence par calculer la durée totale des notes connues.', hint2: `Écris toutes les durées avec le dénominateur $${den}$.`,
              solution: `Notes connues : $${P.map((z) => fr(z, 16)).join(' + ')} = ${P.map((z) => frac(z * den / 16, den)).join(' + ')} = ${frac(s * den / 16, den)}$.\n\nCe qui manque : $${frac(M * den / 16, den)} - ${frac(s * den / 16, den)} = ${simp(y * den / 16, den)}$.\n\nLa note marquée « ? » dure $${fr(y, 16)}$ de ronde.`,
              fautes: [{ a: rep(s, 16), m: 'C\'est la durée totale des notes connues. On demande ce qui manque pour compléter la mesure.' }, ...(M === 16 || s >= 16 || s === 8 ? [] : [{ a: rep(16 - s, 16), m: 'Tu as complété jusqu\'à une ronde entière. Relis la durée d\'une mesure dans ce morceau.' }]), { a: rep(M + s, 16), m: 'Tu as tout additionné. La durée de la mesure contient déjà celle des notes connues.' }]
            });
          },
          () => { // travail d'élève : la ligne fausse change
            const e = rnd(2, 5), T0 = cherche(() => { const [b, d] = pick([[4, 6], [6, 4], [6, 9], [9, 6], [6, 10], [10, 6], [3, 4], [4, 3], [6, 15], [10, 4], [12, 9], [5, 3], [2, 5]]), m = ppcm(b, d); return { b, d, m, k: m / b, l: m / d, a: rnd(1, b - 1), c: rnd(1, d - 1) }; }, (t) => {
              const A = t.a * t.k, B = t.c * t.l, S = A + B;
              return irr(t.a, t.b) && irr(t.c, t.d) && t.k > 1 && t.l > 1 && t.k !== t.l && (e < 5 || pgcd(S, t.m) > 1) && (e !== 3 || t.a + t.k !== A) && (e === 3 ? t.a + t.k + B : e === 2 ? A + t.c * t.k : S) % t.m !== 0;
            });
            const { a, b, c, d, m, k, l } = T0, c2 = e === 2 ? k : l, A = e === 3 ? a + k : a * k, B = c * c2, S = A + B, m2 = e === 4 ? 2 * m : m, g = pgcd(S, m2), p = prenom();
            const lignes = [`$${frac(a, b)} + ${frac(c, d)}$`, `$= \\dfrac{${a} \\times ${k}}{${b} \\times ${k}} + \\dfrac{${c} \\times ${c2}}{${d} \\times ${l}}$`, `$= ${frac(A, m)} + ${frac(B, m)}$`, `$= ${frac(S, m2)}$`].concat(g > 1 ? [`$= ${frac(S / g, e === 5 ? m2 : m2 / g)}$`] : []);
            const pourquoi = { 2: `Dans la deuxième fraction, le dénominateur est multiplié par $${l}$ et le numérateur par $${k}$. Il faut multiplier les deux par $${l}$.`, 3: `$${a} \\times ${k} = ${a * k}$, et non $${a + k}$ : le numérateur a été calculé avec une addition.`, 4: `Les parts gardent la même taille : le dénominateur reste $${m}$.`, 5: `Le numérateur a été divisé par $${g}$, mais pas le dénominateur.` }[e], vrai = a * k + c * l;
            return exo({
              title: 'Quelle est la première ligne fausse ?', skill: 'Contrôler un calcul ligne par ligne',
              statement: `Voici le calcul ${p.de}.\n\n${lignes.map((t, i) => `**Ligne ${i + 1}** : ${t}`).join('\n\n')}\n\nUne seule erreur a été faite, puis le calcul continue avec elle. Quel est le numéro de la **première** ligne fausse ?`, answer: String(e), acceptedAnswers: [`ligne ${e}`],
              hint1: 'Compare chaque ligne à celle du dessus : les deux sont-elles égales ?', hint2: 'Vérifie dans l\'ordre : les multiplicateurs, les produits, le dénominateur du résultat, puis la simplification s\'il y en a une.',
              solution: `La première ligne fausse est la ligne $${e}$. ${pourquoi}\n\nLe calcul juste donne $${frac(a * k, m)} + ${frac(c * l, m)} = ${simp(vrai, m)}$.`,
              fautes: [{ a: '1', m: 'La ligne 1 est l\'énoncé : elle ne peut pas être fausse.' }, { a: lignes.map((t, i) => String(i + 1)).slice(1).filter((t) => t !== String(e)), m: 'Ce n\'est pas la première ligne fausse. Reprends du haut, et vérifie que chaque ligne est égale à celle du dessus.' }]
            });
          },
          () => { // intercaler une fraction
            const [D, A] = cherche(() => [pick([12, 15, 18, 20, 24, 28, 30]), rnd(2, 40)], ([m, n]) => n + 2 < 2 * m && pgcd(n, m) > 1 && pgcd(n + 2, m) > 1 && n % m && (n + 2) % m), [a, b, c, d] = [A / pgcd(A, D), D / pgcd(A, D), (A + 2) / pgcd(A + 2, D), D / pgcd(A + 2, D)];
            return exo({
              title: 'Glisser une fraction entre deux autres', skill: 'Encadrer avec un dénominateur commun',
              statement: `Un seul nombre entier $x$ convient. Lequel ?\n\n$$${frac(a, b)} < \\dfrac{x}{${D}} < ${frac(c, d)}$$`, answer: String(A + 1),
              hint1: `Écris les deux autres fractions avec le dénominateur $${D}$.`, hint2: `La première devient $\\dfrac{${a} \\times ${D / b}}{${D}}$. Fais de même pour la dernière.`,
              solution: `On écrit tout avec le dénominateur $${D}$ : $${frac(a, b)} = ${frac(A, D)}$ et $${frac(c, d)} = ${frac(A + 2, D)}$.\n\nLe seul entier entre $${A}$ et $${A + 2}$ est $${A + 1}$, donc $x = ${A + 1}$.`,
              fautes: [{ a: String(A), m: 'Avec ce nombre, la fraction du milieu est égale à la première. Elle doit être strictement plus grande.' }, { a: String(A + 2), m: 'Avec ce nombre, la fraction du milieu est égale à la dernière. Elle doit être strictement plus petite.' },
                ...(c - a > 1 && a + 1 < A ? [{ a: Array.from({ length: Math.min(3, c - a - 1) }, (_, i) => String(a + 1 + i)), m: `Ce nombre est entre les numérateurs $${a}$ et $${c}$. Mais les parts n'ont pas la même taille : écris tout avec le dénominateur $${D}$.` }] : [])]
            });
          }
        ],
        4: [
          () => { // carré magique
            const R = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]], base = pick([[2, 7, 6, 9, 5, 1, 4, 3, 8], [8, 1, 6, 3, 5, 7, 4, 9, 2], [4, 9, 2, 3, 5, 7, 8, 1, 6], [6, 7, 2, 1, 5, 9, 8, 3, 4]]);
            const [D, t, K, Q, z] = cherche(() => [pick([10, 12, 15, 18, 20, 24]), rnd(0, 2), pick(R), pick(R), rnd(0, 8)], ([m, u, r, s, i]) => r.filter((j) => s.includes(j)).length === 1 && 15 + 3 * u !== m && s.includes(i) && !r.includes(i) && 2 * (base[i] + u) !== 15 + 3 * u), v = base.map((n) => n + t), S = 15 + 3 * t, [y1, y2] = Q.filter((i) => i !== z);
            const vu = (i) => (i === z ? '?' : K.includes(i) || Q.includes(i) ? rep(v[i], D) : ''), noms = ['Ligne du haut', 'Ligne du milieu', 'Ligne du bas'];
            const dessin = v.map((_, i) => rect(72 * (i % 3), 50 * Math.floor(i / 3), 72, 50, { fond: i === z ? C.orange : undefined, f: 0.25, w: 1.8 }) + (vu(i) ? T(72 * (i % 3) + 36, 50 * Math.floor(i / 3) + 31, vu(i), { t: 17, c: i === z ? C.orange : C.encre }) : '')).join('');
            return exo({
              title: 'Un carré magique de fractions', skill: 'Organiser un calcul en deux temps',
              statement: `Dans ce carré magique, on trouve la même somme sur chaque ligne, sur chaque colonne et sur chaque diagonale.\n\n${fig(`Carré de 3 lignes et 3 colonnes. ${noms.map((n, i) => `${n} : ${[0, 1, 2].map((j) => vu(3 * i + j) || 'case vide').join(' ; ')}`).join('. ')}.`, dessin)}\n\nQuelle fraction faut-il écrire à la place de « ? » ?`, answer: rep(v[z], D),
              hint1: 'Une ligne, une colonne ou une diagonale est déjà complète. Que donne-t-elle ?', hint2: `La somme magique est $${fr(S, D)}$. Cherche maintenant un alignement où il ne manque que « ? ».`,
              solution: `**Trouver la somme magique.** Un alignement est complet : $${K.map((i) => fr(v[i], D)).join(' + ')} = ${K.map((i) => frac(v[i], D)).join(' + ')} = ${simp(S, D)}$.\n\n**Utiliser l'alignement qui contient « ? ».** Les deux autres nombres donnent $${frac(v[y1], D)} + ${frac(v[y2], D)} = ${frac(v[y1] + v[y2], D)}$.\n\n**Soustraire.** $${frac(S, D)} - ${frac(v[y1] + v[y2], D)} = ${simp(v[z], D)}$. La fraction cherchée est $${fr(v[z], D)}$.`,
              fautes: [{ a: rep(S, D), m: 'C\'est la somme commune à toutes les lignes. Il reste à trouver ce que vaut la case « ? ».' }, { a: rep(v[y1] + v[y2], D), m: 'C\'est la somme des deux autres nombres de l\'alignement. Combien manque-t-il pour atteindre la somme magique ?' },
                ...(D > v[y1] + v[y2] && D !== 2 * (v[y1] + v[y2]) ? [{ a: rep(D - v[y1] - v[y2], D), m: 'Tu as complété jusqu\'à $1$. Mais ici, la somme magique n\'est pas $1$ : calcule-la.' }] : [])]
            });
          },
          () => { // retrouver le tout
            const p = prenom(), [deb, reste, unite, un, min, max, quoi] = pick([
              [(u, v) => `Pendant une randonnée à vélo, un groupe parcourt ${u} du trajet le premier jour et ${v} le deuxième jour.`, (n) => `Il lui reste $${n}$ km à faire le dernier jour.`, 'km', '', 40, 100, 'Quelle est la longueur totale du trajet, en km ?'],
              [(u, v) => `${p.nom} a lu ${u} d'un roman en janvier et ${v} en février.`, (n) => `Il lui reste $${n}$ pages à lire.`, 'pages', '', 90, 360, 'Combien de pages ce roman a-t-il ?'],
              [(u, v) => `Pour une sortie, une classe dépense ${u} de son budget pour le car et ${v} pour l'entrée du musée.`, (n) => `Il lui reste $${n}$ €.`, '€', '', 150, 600, 'Quel était son budget de départ, en euros ?']]);
            const [a, b, c, d, u] = cherche(() => { const [m, n] = pick([[3, 4], [3, 5], [4, 5], [4, 6], [2, 5], [3, 7], [6, 4], [5, 3], [2, 7], [6, 9], [4, 10]]); return [rnd(1, m - 1), m, rnd(1, n - 1), n, rnd(1, 30)]; }, ([w, m, y, n, k]) => { const D = ppcm(m, n), r = D - w * D / m - y * D / n; return irr(w, m) && irr(y, n) && r >= 2 && irr(r, D) && r / D < 0.5 && D * k >= min && D * k <= max && r * k > 4; });
            const D = ppcm(b, d), A = a * D / b, B = c * D / d, r = D - A - B, tot = D * u;
            return exo({
              title: 'Retrouver la quantité de départ', skill: 'Remonter d\'une fraction au tout',
              statement: `${deb(part(a, b), part(c, d))} ${reste(r * u)} ${quoi}`, answer: String(tot),
              hint1: 'Quelle fraction du tout reste-t-il ? Rappelle-toi que le tout vaut $1$.', hint2: `Il reste $${frac(r, D)}$ du tout. Combien vaut alors $${frac(1, D)}$ ?`,
              solution: `**Trouver la fraction qui reste.** $${frac(a, b)} + ${frac(c, d)} = ${frac(A, D)} + ${frac(B, D)} = ${frac(A + B, D)}$, donc il reste $${frac(D, D)} - ${frac(A + B, D)} = ${frac(r, D)}$ du tout.\n\n**Calculer une part.** $${frac(r, D)}$ du tout valent $${r * u}$ ${unite}, donc $${frac(1, D)}$ vaut $${r * u} \\div ${r} = ${u}$ ${unite}.\n\n**Calculer le tout.** $${u} \\times ${D} = ${tot}$ ${unite}.`,
              fautes: [{ a: String(u), m: 'C\'est la valeur d\'une seule part, une fois tout écrit avec le même dénominateur. Combien de parts le tout contient-il ?' }, { a: String(tot - r * u), m: 'C\'est ce qui correspond aux deux premières fractions. Il faut y ajouter ce qui reste.' },
                { a: [rep(Math.round(r * u * b / a * 100) / 100), rep(Math.round(r * u * d / c * 100) / 100)], m: 'Tu as fait comme si le reste était l\'une des deux fractions de l\'énoncé. Calcule d\'abord quelle fraction du tout il reste.' }]
            });
          },
          () => { // l'escargot : avance d'un jour, sauf le dernier
            const jour = (a, b, H) => { let h = 0, j = 0; while (j < 40) { j++; h += a; if (h >= H) return j; h -= b; } return 99; };
            const [a, b, c, d, H] = cherche(() => [rnd(1, 7), pick([2, 3, 4, 5, 6, 8]), rnd(1, 5), pick([3, 4, 5, 6, 8, 9, 10, 12]), rnd(1, 5)], ([w, m, y, n, h]) => { if (w >= m || y >= n || !irr(w, m) || !irr(y, n) || m === n) return false; const D = ppcm(m, n), A = w * D / m, B = y * D / n; if (D > 30 || A <= B) return false; const j = jour(A, B, h * D); return j >= 4 && j <= 9 && Math.ceil(h * D / (A - B)) !== j && Math.ceil(h * D / A) !== j; });
            const D = ppcm(b, d), A = a * D / b, B = c * D / d, net = A - B, j = jour(A, B, H * D), naif = Math.ceil(H * D / net), avant = (j - 1) * net;
            return exo({
              title: 'L\'escargot et le mur', skill: 'Résoudre un problème par étapes',
              statement: `Un escargot est au pied d'un mur de $${H}$ m de haut. Chaque jour, il monte de $${frac(a, b)}$ de mètre. Chaque nuit, il glisse et redescend de $${frac(c, d)}$ de mètre.\n\nQuel jour atteint-il le haut du mur pour la première fois ? Le premier jour porte le numéro $1$. *Écrire seulement le numéro du jour.*`, answer: String(j),
              hint1: 'De combien l\'escargot avance-t-il en un jour et une nuit ? Et le dernier jour, glisse-t-il avant d\'arriver en haut ?', hint2: `Après un jour et une nuit, il a gagné $${frac(A, D)} - ${frac(B, D)} = ${frac(net, D)}$ de mètre.`,
              solution: `**Avance en un jour et une nuit.** $${frac(a, b)} - ${frac(c, d)} = ${frac(A, D)} - ${frac(B, D)} = ${frac(net, D)}$ de mètre.\n\n**Le dernier jour est à part.** Il arrive en haut avant de glisser. Il lui suffit donc d'être, le matin, à $${frac(A, D)}$ ou moins du haut, c'est-à-dire au moins à la hauteur $${frac(H * D, D)} - ${frac(A, D)} = ${frac(H * D - A, D)}$.\n\n**Compter.** Après $${j - 2}$ nuits, il est à $${frac((j - 2) * net, D)}$ : c'est trop bas. Après $${j - 1}$ nuits, il est à $${frac(avant, D)}$ : cela convient.\n\nIl atteint le haut le jour numéro $${j}$.`,
              fautes: [{ a: String(naif), m: 'Tu as peut-être compté la même avance chaque jour. Le dernier jour, l\'escargot arrive en haut avant de glisser.' }, { a: String(Math.ceil(H * D / A)), m: 'C\'est le nombre de jours qu\'il faudrait si l\'escargot ne glissait jamais. Que se passe-t-il chaque nuit ?' },
                ...(Math.ceil(H * D / A) === j - 1 ? [] : [{ a: String(j - 1), m: 'Écris sa hauteur chaque soir, puis chaque matin. Est-il déjà en haut ce soir-là ?' }])]
            });
          },
          () => { // démonstration avec des lettres
            const [u, v, w] = pick([['a', 'b', 'd'], ['x', 'y', 'n'], ['m', 'p', 'c'], ['r', 's', 't']]), f = (n, m) => `\\dfrac{${n}}{${m}}`, k = rnd(0, 1);
            return ordre(k ? {
              titre: 'Reconstruire une démonstration avec des lettres', competence: 'Démontrer une règle sur les fractions', redaction: true,
              sujet: `$${u}$, $${v}$ et $${w}$ sont trois nombres, avec $${w} \\neq 0$. On veut démontrer que $${f(u, w)} - ${f(v, w)} = ${f(`${u} - ${v}`, w)}$.`,
              etapes: [`On multiplie la différence par $${w}$ : on écrit $${w} \\times \\left(${f(u, w)} - ${f(v, w)}\\right)$.`, `On distribue : ce produit est égal à $${w} \\times ${f(u, w)} - ${w} \\times ${f(v, w)}$.`, `Dans cette expression, $${w} \\times ${f(u, w)} = ${u}$ et $${w} \\times ${f(v, w)} = ${v}$ : on obtient $${u} - ${v}$.`, `La différence de départ, multipliée par $${w}$, donne donc $${u} - ${v}$ : c'est le quotient $${f(`${u} - ${v}`, w)}$.`],
              retenir: 'Pour démontrer qu\'un nombre est un quotient, on le multiplie par le dénominateur et on regarde ce qu\'on obtient.', indice: 'La première étape crée un produit, la deuxième le développe.'
            } : {
              titre: 'Reconstruire une démonstration avec des lettres', competence: 'Démontrer une règle sur les fractions', redaction: true,
              sujet: `$${u}$, $${v}$ et $${w}$ sont trois nombres, avec $${v} \\neq 0$ et $${w} \\neq 0$. On veut démontrer que $${f(u, v)} = ${f(`${u} \\times ${w}`, `${v} \\times ${w}`)}$.`,
              etapes: [`On appelle $q$ le nombre $${f(u, v)}$.`, `Par définition du quotient, on a alors $${v} \\times q = ${u}$.`, `On multiplie par $${w}$ ces deux nombres égaux : $${v} \\times q \\times ${w} = ${u} \\times ${w}$.`, `On change l'ordre des facteurs à gauche : $(${v} \\times ${w}) \\times q = ${u} \\times ${w}$.`, `Le nombre $q$, multiplié par $${v} \\times ${w}$, donne $${u} \\times ${w}$ : c'est le quotient $${f(`${u} \\times ${w}`, `${v} \\times ${w}`)}$.`],
              retenir: 'Multiplier en haut et en bas par un même nombre non nul ne change pas le quotient.', indice: 'On commence par donner un nom au nombre étudié, puis on utilise la définition du quotient.'
            });
          }
        ]
      };
    }
  });
})();

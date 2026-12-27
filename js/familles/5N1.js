/**
 * 5N1 (5e, Organisation d'un calcul et priorités opératoires) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Un calcul est un arbre : un nombre, ou [signe, gauche, droite]. Recalcul indépendant : scripts/tests/familles/5N1.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, prenoms, nb, pl, rep, exo, qcm, multi } = G.atelier;
  const { C, fig, rect, cercle, L, T, fleche } = G.atelierFigures;

  const RANG = { '+': 1, '-': 1, '×': 2, '÷': 2 }, SIGNE = { '+': '+', '-': '-', '×': '\\times', '÷': '\\div' };
  const NOM = { '+': 'une somme', '-': 'une différence', '×': 'un produit', '÷': 'un quotient' };
  const rond = (x) => Math.round(x * 1e6) / 1e6;
  const fait = (s, a, b) => rond(s === '+' ? a + b : s === '-' ? a - b : s === '×' ? a * b : a / b);
  const val = (n) => (Array.isArray(n) ? fait(n[0], val(n[1]), val(n[2])) : n);
  /** Écriture d'un arbre avec les seules parenthèses utiles */
  const tex = (n) => {
    if (!Array.isArray(n)) return nb(n);
    const [s, a, b] = n, serre = (m, strict) => (Array.isArray(m) && (RANG[m[0]] < RANG[s] || (strict && RANG[m[0]] === RANG[s])) ? `(${tex(m)})` : tex(m));
    return `${serre(a)} ${SIGNE[s]} ${serre(b, s === '-' || s === '÷')}`;
  };
  const $ = (n) => `$${tex(n)}$`;
  const differents = (l) => new Set(l.map(val)).size === l.length && l.every((n) => val(n) > 0 && Number.isFinite(val(n)));
  const feuilles = (n) => (Array.isArray(n) ? feuilles(n[1]).concat(feuilles(n[2])) : [n]);
  /** Tous les nombres du calcul sont différents : l'élève sait de quel nombre on parle */
  const varie = (n) => { const f = feuilles(n); return new Set(f).size === f.length; };
  const entiers = (n) => !Array.isArray(n) || (Number.isInteger(val(n)) && val(n) >= 0 && entiers(n[1]) && entiers(n[2]));
  /** Première opération effectuée */
  const debut = (n) => (Array.isArray(n[1]) ? debut(n[1]) : Array.isArray(n[2]) ? debut(n[2]) : n);
  /** a, b, c dans cet ordre, avec les signes p et q : les quatre calculs que l'on peut confondre */
  const quatre = (a, b, c, p, q) => [[q, [p, a, b], c], [p, a, [q, b, c]], [p, [q, a, b], c], [q, a, [p, b, c]]];

  /** Arbre d'un calcul : les nombres en haut, la dernière opération en bas. La description numérote les cases. */
  const arbre = (n) => {
    let k = 0, d = 0, traits = '', cases = ''; const dit = [];
    const pose = (m) => {
      if (!Array.isArray(m)) { const x = 74 * k++; cases += T(x, 5, m, { t: 19, g: 700 }); return [x, 0, 12, m]; }
      const a = pose(m[1]), b = pose(m[2]), x = (a[0] + b[0]) / 2, y = Math.max(a[1], b[1]) + 60;
      traits += [a, b].map((p) => L(p[0], p[1] + p[2] + 2, x + (p[0] < x ? -7 : 7), y - 16, { c: C.gris, w: 1.6 })).join('');
      cases += rect(x - 17, y - 16, 34, 32, { fond: C.bleu, c: C.bleu, w: 2 }) + T(x, y + 6, m[0], { t: 19, g: 700 });
      d++; dit.push(`Case ${d} : ${a[3]} ${m[0]} ${b[3]}.`);
      return [x, y, 16, `case ${d}`];
    };
    pose(n);
    return fig(`Arbre d'un calcul, de haut en bas. ${dit.join(' ')}`, traits + cases);
  };

  /* --- Lecture d'un énoncé, pour les erreurs reconnues --- */
  const clair = (s) => s.replace(/\\,/g, '').replace(/\{,\}/g, '.');
  const nums = (s) => (clair(s).match(/\d+(\.\d+)?/g) || []).map(Number);
  const jetons = (s) => clair(s).replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1) \\div ($2)').replace(/\\times/g, '×').replace(/\\div/g, '÷').replace(/\[/g, '(').replace(/\]/g, ')').match(/\d+(\.\d+)?|[-+×÷()]/g) || [];
  /** Valeur d'une suite de jetons, avec un ordre de priorité choisi : { '+': 1, '-': 1, '×': 2, '÷': 2 } est le bon */
  const lit = (J, rang) => {
    let i = 0;
    const atome = () => { if (J[i] === '(') { i++; const v = suite(0); i++; return v; } return Number(J[i++]); };
    const suite = (min) => { let v = atome(); while (i < J.length && rang[J[i]] > min) { const s = J[i++]; v = fait(s, v, suite(rang[s])); } return v; };
    return suite(0);
  };
  const LIGNE = { '+': 1, '-': 1, '×': 1, '÷': 1 }, PLUS = { '+': 2, '-': 1, '×': 3, '÷': 3 }, ENVERS = { '+': 2, '-': 2, '×': 1, '÷': 1 };
  const dernier = (J) => { let p = 0, s = null; for (const j of J) { if (j === '(') p++; else if (j === ')') p--; else if (!p && RANG[j] && (!s || RANG[j] <= RANG[s])) s = j; } return s; };
  const ecrit = (x) => Number.isFinite(x) && x >= 0 && Number.isInteger(Math.round(x * 1e6) / 1e3);
  /** Garde les erreurs dont la valeur s'écrit simplement, diffère de la réponse, et n'a pas déjà un message */
  const utiles = (q, l) => { const vu = new Set([Number(String(q.answer).replace(',', '.'))]); return l.filter(({ a }) => ecrit(a) && !vu.has(a) && vu.add(a)).map(({ a, m }) => ({ a: rep(a), m })); };
  const ORDRE = 'C\'est ce qu\'on obtient en calculant dans l\'ordre d\'écriture. Les multiplications et les divisions passent avant les additions et les soustractions.';
  const formule = (q, plus = []) => {
    const f = q.statement.match(/\$\$([^$]*)\$\$/); if (!f || !/=/.test(f[1])) return [];
    const J = jetons(f[1].replace(/^[^=]*=/, '')), nu = J.filter((j) => !/[()]/.test(j)), par = nu.length < J.length;
    // deux opérations seulement : l'élève s'est peut-être arrêté après la première
    const i = par && nu.length === 5 ? (J[0] === '(' && J[4] === ')' ? 1 : 3) : /[×÷]/.test(nu[1]) ? 1 : 3, seul = nu.length === 5 ? [{ a: fait(nu[i], Number(nu[i - 1]), Number(nu[i + 1])), m: 'C\'est le résultat du calcul prioritaire, et il est juste. Il reste une opération à faire.' }] : [];
    return utiles(q, plus.concat(seul, par ? [{ a: lit(nu, RANG), m: /frac/.test(f[1]) ? 'Le trait de fraction regroupe : on calcule tout le haut, puis tout le bas, et on divise à la fin.' : 'C\'est ce qu\'on obtient sans les parenthèses. Ce qu\'elles contiennent se calcule en premier.' }] : [],
      [{ a: lit(J, LIGNE), m: ORDRE }, { a: lit(J, PLUS), m: 'Tu as additionné avant de soustraire. Entre une addition et une soustraction, on calcule de gauche à droite.' },
        { a: lit(J, ENVERS), m: 'Tu as commencé par une addition ou une soustraction. Cherche d\'abord les multiplications et les divisions.' },
        { a: lit(nu, LIGNE), m: 'Reprends dans l\'ordre : les parenthèses, puis les multiplications et les divisions, puis le reste.' }]));
  };

  Object.assign(G, {
    fautes_5N1(q) {
      const N = nums(q.statement), [a, b, c] = N, t = q.title, faux = (f) => q.options.filter((x) => x !== q.options[q.correctIndex]).map((x) => ({ a: x, m: f(x) })).filter((x) => x.m);
      switch (t) {
        case 'De gauche à droite': return [];
        case 'Repérer l\'erreur de priorité': return utiles(q, [{ a: (a + b) * c, m: 'C\'est le résultat de Léo, et il est faux : il a additionné avant de multiplier.' }, { a: b * c, m: 'Le produit est juste. Il reste une addition à faire.' }]);
        case 'Erreur de parenthèses': return utiles(q, [{ a: a - b + c, m: 'C\'est le résultat d\'Inès, et il est faux : le dernier nombre doit être retiré, lui aussi.' }, { a: b + c, m: 'C\'est la valeur de la parenthèse. Il reste une soustraction à faire.' }]);
        case 'Nature d\'un calcul (règle du cours)': {
          const J = jetons(q.statement.match(/\$\$([^$]*)\$\$/)[1].replace(/^[^=]*=/, ''));
          return faux((x) => { const s = Object.keys(NOM).find((k) => NOM[k] === x.toLowerCase()); return J.includes(s) ? 'Cette opération est bien dans le calcul, mais ce n\'est pas elle que l\'on fait en dernier.' : 'Cette opération n\'apparaît pas dans le calcul. Cherche celle que l\'on effectue en dernier.'; });
        }
        case 'Vocabulaire fondamental des 4 opérations': {
          const M = { somme: 'addition', différence: 'soustraction', produit: 'multiplication', quotient: 'division' }, s = Object.keys(M);
          return faux((x) => {
            const mot = s.find((k) => x.toLowerCase().includes(k)), op = s.find((k) => x.toLowerCase().includes(M[k]));
            if (mot) return `${/^[sd]/.test(mot) ? 'La' : 'Le'} ${mot} est le résultat d'une ${M[mot]}. Relis l'opération de la question.`;
            if (op) return `Le résultat d'une ${M[op]} s'appelle ${/^[sd]/.test(op) ? 'la' : 'le'} ${op}. Relis le mot de la question.`;
            const k = [a + b, a - b, a * b, a / b].indexOf(Number(x));
            return k < 0 ? 'Ce nombre ne correspond pas : refais le calcul.' : `C'est ${['la somme', 'la différence', 'le produit', 'le quotient'][k]} des deux nombres. Relis le premier mot de la question.`;
          });
        }
        case 'Nommer les termes d\'une opération': return faux((x) => (/terme/.test(x) ? 'Les termes sont les nombres que l\'on additionne ou que l\'on soustrait.' : /facteur/.test(x) ? 'Les facteurs sont les nombres que l\'on multiplie.'
          : /dividende/.test(x) ? 'Le dividende est le nombre que l\'on partage, dans une division.' : /diviseur/.test(x) ? 'Le diviseur est le nombre par lequel on divise.' : /quotient/.test(x) ? 'Le quotient est le résultat d\'une division.' : 'Le reste est ce qui n\'a pas pu être partagé.'));
        case 'Critère de divisibilité par 3 ou par 9': { const [d, ...l] = N; return l.filter((n) => String(n) !== q.answer).map((n) => ({ a: String(n), m: `La somme des chiffres de $${n}$ est $${[...String(n)].reduce((s, x) => s + Number(x), 0)}$. Est-elle divisible par $${d}$ ?` })); }
        case 'Comparer deux méthodes': {
          const moins = / - /.test(q.statement.split('.')[0]);
          return utiles(q, [{ a: a * Number(q.answer), m: 'C\'est le résultat de tout le calcul. On cherche seulement la valeur de la parenthèse de Tom.' }, { a: moins ? b + N[3] : b - N[3], m: 'Regarde bien le signe dans la parenthèse de Tom.' }, { a, m: 'C\'est le facteur commun, écrit devant la parenthèse. On cherche ce que vaut la parenthèse.' }]);
        }
        case 'Reste d\'une division euclidienne': return utiles(q, [{ a: Math.floor(a / b), m: 'C\'est le quotient. Le reste est ce qui n\'a pas pu être partagé.' }, { a: b - a % b, m: `Tu as utilisé un multiple de $${b}$ trop grand. Prends le plus grand multiple qui ne dépasse pas $${a}$.` }]);
        case 'Diviser par un nombre décimal': case 'Diviser par un décimal : quotient décimal': case 'Problème : diviser par un décimal': {
          const m = Number.isInteger(rond(b * 10)) ? 10 : 100;
          return utiles(q, [{ a: rond(a / b / m), m: `C'est ce qu'on obtient en multipliant seulement le diviseur par $${m}$. Il faut multiplier les deux nombres.` }, { a: rond(a / b * m), m: `C'est ce qu'on obtient en multipliant seulement le dividende par $${m}$. Il faut multiplier les deux nombres.` }, { a: rond(a * b), m: 'Tu as multiplié les deux nombres. Ici, on cherche combien de fois le deuxième est contenu dans le premier.' }]);
        }
        case 'Rendre le diviseur entier': return faux((x) => { const [u, v] = nums(x); return u === a ? 'Seul le diviseur a été multiplié : le quotient change.' : v === b ? 'Seul le dividende a été multiplié : le quotient change.' : 'Les deux nombres n\'ont pas été multipliés par le même nombre : le quotient change.'; });
        case 'Distributivité et calcul astucieux': return formule(q, [{ a: N[2] + N[4], m: `C'est la valeur de la parenthèse. Il reste à multiplier par $${a}$.` }, { a: a * N[2] + N[4], m: `Le deuxième produit compte aussi : $${N[4]}$ est multiplié par $${a}$, lui aussi.` }]);
        case 'Chiffre manquant et divisibilité': { const d = N[N.length - 1], m = Number(q.answer); return [{ a: Array.from({ length: 9 }, (_, i) => i + 1).filter((x) => x > m && (x - m) % d === 0).map(String), m: 'Avec ce chiffre, le nombre est bien divisible. Mais un chiffre plus petit convient aussi.' }].filter((x) => x.a.length); }
        case 'Traduire une phrase par une expression': { const s = dernier(jetons(q.options[q.correctIndex])); return faux((x) => { const k = dernier(jetons(x)); return k !== s ? `Ce calcul est ${NOM[k]} : c'est l'opération que l'on fait en dernier. Relis le début de la phrase.` : 'La dernière opération est la bonne. Mais relis ce qui la suit dans la phrase : quel nombre, ou quel calcul ?'; }); }
        case 'Traduire puis calculer': {
          const m = 'C\'est ce qu\'on obtient sans les parenthèses. Relis la phrase : quel calcul doit être fait en premier ?', p = 'C\'est ce qu\'on obtient avec des parenthèses en trop. Relis la phrase : quel calcul doit être fait en premier ?', s = q.statement;
          return utiles(q, [/triple/.test(s) ? { a: 3 * a - b, m } : /quotient de la somme/.test(s) ? { a: a + b / c, m } : /par la somme/.test(s) ? { a: a * b + c, m } : /quotient/.test(s) ? { a: (a - b) / c, m: p } : { a: (a + b) * c, m: p }]
            .concat(/triple/.test(s) ? [{ a: a - b, m: 'C\'est la différence. La phrase en demande le triple.' }] : /diff/.test(s) ? [{ a: b / c, m: 'C\'est le quotient. Il reste une soustraction à faire.' }] : /du produit/.test(s) ? [{ a: b * c, m: 'C\'est le produit. Il reste une addition à faire.' }] : [{ a: /quotient/.test(s) ? a + b : b + c, m: 'C\'est la somme. Il reste une opération à faire.' }]));
        }
        case 'Division euclidienne en situation': { const o = (q.statement.match(/dans des (\S+)/) || [])[1]; return utiles(q, [{ a: Math.floor(a / b), m: `C'est le nombre de ${o} que l'on remplit entièrement. Il faut tout répartir : que devient le reste ?` }, { a: a % b, m: 'C\'est le reste de la division. Relis la question.' }]); }
        case 'Corriger l\'erreur : priorités opératoires': case 'Corriger l\'erreur : calculer de gauche à droite': return utiles(q, [{ a: Number((q.statement.match(/= (\d+)\$\s*\n\nCe travail/) || [])[1]), m: 'C\'est le résultat du travail proposé, qui contient une erreur. Refais le calcul depuis la ligne 1.' }]);
        case 'Retrouver un nombre manquant': return utiles(q, [{ a: c / a, m: 'C\'est la valeur de toute la parenthèse. Il reste une opération à défaire.' }, { a: c / a + b, m: 'Pour défaire une addition, on soustrait.' }, { a: (c - b) / a, m: 'La dernière opération effectuée est la multiplication : c\'est elle que l\'on défait en premier.' }, { a: c - a - b, m: 'Pour défaire une multiplication, on divise.' }]);
        case 'Retrouver un nombre manquant (défi)': { const r = N[3]; return utiles(q, [{ a: (r - a) / b, m: 'C\'est la valeur de toute la parenthèse. Il reste une opération à défaire.' }, { a: (r - a) / b - c, m: 'Pour défaire une soustraction, on additionne.' }, { a: r / (a + b) + c, m: `Tu as additionné $${a}$ et $${b}$ : la multiplication est prioritaire. Défais d'abord l'addition de $${a}$.` }]); }
        case 'Problème : une seule expression':
          if (/cinéma/.test(q.statement)) { const [n1, p, n2, e, B] = N, tot = n1 * p + n2 * e; return utiles(q, [{ a: B - n1 * p + n2 * e, m: 'Tu as retiré le prix des places adultes, mais ajouté celui des places enfants. On retire toute la dépense : il faut des parenthèses.' }, { a: tot, m: 'C\'est le prix de toutes les places. On demande la somme rendue.' }]); }
          if (/fleuriste/.test(q.statement)) return utiles(q, [{ a: a * b + c, m: 'Tu n\'as multiplié que les roses. Chaque bouquet contient aussi des tulipes.' }, { a: b + c, m: 'C\'est le nombre de fleurs d\'un seul bouquet.' }]);
          return utiles(q, [{ a: b + c, m: 'C\'est la somme réunie. Il reste à la partager.' }, { a: b + c / a, m: 'Tu n\'as partagé que l\'argent des parents. On partage toute la somme : il faut des parenthèses.' }]);
        case 'Problème à plusieurs étapes': { const [n, T0, e, F] = N; return utiles(q, [{ a: T0 + n * e - F, m: 'C\'est ce que paie la classe entière. On demande la part d\'un seul élève.' }, { a: (T0 + n * e) / n, m: 'As-tu tenu compte de l\'argent versé par le foyer ?' }, { a: (T0 - F) / n, m: 'As-tu compté toutes les dépenses, avec les entrées au musée ?' }, { a: (T0 + e - F) / n, m: 'L\'entrée est payée par chaque élève : combien coûtent toutes les entrées ?' }]); }
        case 'Quotient avec trait de fraction': return formule(q, [{ a: a * b - c, m: 'C\'est la valeur du haut de la fraction. Il reste à diviser par celle du bas.' }]);
        case 'Retrouver le dividende': return utiles(q, [{ a: a * b, m: 'Avec ce nombre, la division tomberait juste. Relis les données : y a-t-il un reste ?' }, { a: a * b - c, m: 'Le reste s\'ajoute au produit : c\'est ce qui dépasse.' }, { a: a * (b + c), m: 'Seul le quotient est multiplié par le diviseur. Le reste s\'ajoute à la fin.' }, { a: a * c + b, m: 'C\'est ce qu\'on obtient en échangeant le quotient et le reste. Relis l\'énoncé.' }]);
        case 'Compter les diviseurs': { const k = Number(q.answer); return utiles(q, [{ a: k - 2, m: `As-tu compté $1$ et $${a}$ ? Ce sont aussi des diviseurs.` }, { a: k / 2, m: `Tu as peut-être compté les produits égaux à $${a}$. Chaque produit de deux nombres différents donne deux diviseurs.` }]); }
        case 'Placer des parenthèses': { const m = q.statement.match(/\*\*(\d+)\*\*/)[1]; return faux((x) => `Avec les priorités, ce calcul vaut $${lit(jetons(x), RANG)}$, et non $${m}$.`).map((x) => ({ a: new RegExp(`^${x.a.replace(/\$/g, '').replace(/[\\()+]/g, '\\$&')}$`), m: x.m })); }
        case 'Défi : compter des multiples': { const u = Math.ceil(b / a), v = Math.floor(c / a); return utiles(q, [{ a: v - u, m: 'Tu as soustrait les deux rangs. Essaie sur un petit exemple : de $3$ à $5$, combien y a-t-il de nombres ?' }, { a: v, m: `C'est le nombre de multiples de $${a}$ entre $1$ et $${c}$. Certains sont trop petits.` }]); }
        case 'Défi : même reste dans deux divisions': {
          const [u, v, p, d, e] = N, l = []; for (let n = u; n <= v; n++) if ((n % d === p) !== (n % e === p)) l.push({ a: n, m: `Fais les deux divisions : le reste est bon par $${n % d === p ? d : e}$, mais pas par $${n % d === p ? e : d}$.` });
          return utiles(q, [{ a: u, m: 'Ce nombre est divisible par les deux nombres : ses deux restes sont nuls.' }].concat(l));
        }
        default: return /mcq/.test(q.type) ? [] : formule(q);
      }
    },

    familles_5N1() {
      return {
        1: [
          () => { // de l'arbre à l'écriture
            const [bon, l] = cherche(() => { const x = quatre(rnd(2, 24), rnd(2, 9), rnd(2, 9), pick(['+', '-']), pick(['×', '×', '÷'])), b = pick(x); return [b, melange(x.filter((n) => n !== b))]; }, ([n, x]) => varie(n) && entiers(n) && differents([n, ...x])), [s, u, v] = debut(bon);
            return qcm({
              title: 'Lire l\'arbre d\'un calcul', skill: 'Passer d\'un arbre à une expression',
              statement: `Cet arbre montre l'ordre des calculs, de haut en bas.${arbre(bon)}Quelle expression correspond à cet arbre ?`,
              bon: $(bon), faux: l.map((n) => [$(n), `Ce calcul commence par ${$(debut(n))}. Regarde les nombres reliés à la case du haut.`]),
              hint1: 'Quelle case remplit-on en premier ? Quels nombres relie-t-elle ?', hint2: `On commence par ${$([s, u, v])}. Faut-il des parenthèses pour que ce calcul passe en premier ?`,
              solution: `On commence par la case du haut : ${$([s, u, v])}. On finit par la case du bas, avec le signe $${SIGNE[bon[0]]}$.\n\n${RANG[s] > RANG[bon[0]] ? `Ce premier calcul est déjà prioritaire : il ne faut pas de parenthèses.` : 'Ce premier calcul n\'est pas prioritaire : il faut des parenthèses.'}\n\nL'expression est ${$(bon)}.`
            });
          },
          () => { // la première opération
            const [n, m] = cherche(() => {
              const [a, b, c, d] = [rnd(12, 60), rnd(2, 9), rnd(2, 9), rnd(2, 9)], E = 'Il n\'y a pas de parenthèses. Cherche une multiplication ou une division.', P = 'Il y a des parenthèses : on calcule d\'abord ce qu\'elles contiennent.';
              return pick([[['+', ['-', a, ['×', b, c]], d], E], [['-', ['×', ['÷', a, b], c], d], 'À priorité égale, on calcule de gauche à droite. Repère d\'abord les multiplications et les divisions.'], [['+', ['-', ['-', a, b], c], d], 'Il n\'y a que des additions et des soustractions : on calcule de gauche à droite.'],
                [['+', a, ['×', b, ['-', c, d]]], P], [['-', ['×', ['+', a, b], c], d], P], [['×', b, ['-', a, ['×', c, d]]], 'Commence par l\'intérieur des parenthèses. Il y a deux opérations : laquelle est prioritaire ?'], [['-', a, ['÷', ['+', b, c], d]], P]]);
            }, ([x]) => varie(x) && entiers(x) && val(x) > 0);
            const J = []; const plat = (x) => { if (!Array.isArray(x)) J.push(x); else { plat(x[1]); J.push(x[0]); plat(x[2]); } }; plat(n);
            const [s, u, v] = debut(n), ops = [1, 3, 5].map((i) => [J[i], J[i - 1], J[i + 1]]), bon = ops.find((x) => x.join() === [s, u, v].join());
            return qcm({
              title: 'Quelle opération faire en premier ?', skill: 'Organiser un calcul',
              statement: `On veut calculer :\n\n$$A = ${tex(n)}$$\n\nD'après les règles de priorité, quelle opération fait-on **en premier** ?`,
              bon: $(bon), faux: ops.filter((x) => x !== bon).map((x) => [$(x), m]), hint1: 'Y a-t-il des parenthèses ? Des multiplications ou des divisions ?', hint2: m,
              solution: `L'ordre est : les parenthèses, puis les multiplications et les divisions, puis les additions et les soustractions. À priorité égale, on va de gauche à droite.\n\nOn commence donc par ${$(bon)}, qui vaut $${val(bon)}$.`
            });
          },
          () => { // d'une situation au calcul
            const [st, bon, F, w] = cherche(() => {
              const [n, p, m, g, x] = [rnd(3, 8), rnd(6, 11), rnd(2, 5), rnd(3, 6), prenom()], tot = g * rnd(5, 12), u = rnd(6, tot - 6), a = rnd(50, 95), j = rnd(3, 6), k0 = rnd(9, 18), k = rnd(4, 8);
              return pick([
                [`$${n}$ amis vont au cinéma. **Chacun** prend une place à $${p}$ € et une boisson à $${m}$ €. Quel calcul donne le prix total, en euros ?`, ['×', n, ['+', p, m]],
                  [[['+', ['×', n, p], m], 'Ce calcul ne compte qu\'une seule boisson pour tout le groupe.'], [['+', p, ['×', n, m]], 'Ce calcul ne compte qu\'une seule place pour tout le groupe.'], [['+', ['+', n, p], m], 'Ce calcul ajoute un nombre d\'amis à des euros.']], `Un ami paie $${p} + ${m}$. On multiplie par le nombre d'amis : il faut des parenthèses.`],
                [`$${n}$ amis vont au cinéma. Chacun prend une place à $${p}$ €. Ils achètent **un seul** paquet de pop-corn à $${m}$ € pour tous. Quel calcul donne le prix total, en euros ?`, ['+', ['×', n, p], m],
                  [[['×', n, ['+', p, m]], 'Ce calcul compte un paquet de pop-corn par ami.'], [['+', p, ['×', n, m]], 'Ce calcul multiplie le prix du pop-corn, et ne compte qu\'une place.'], [['+', ['+', n, p], m], 'Ce calcul ajoute un nombre d\'amis à des euros.']], `Les places coûtent $${n} \\times ${p}$. On ajoute une seule fois le pop-corn.`],
                [`${x.nom} a $${a}$ €. ${x.il === 'il' ? 'Il' : 'Elle'} achète $${n}$ livres à $${p}$ € l'un. Quel calcul donne la somme qui lui reste, en euros ?`, ['-', a, ['×', n, p]],
                  [[['×', ['-', a, n], p], 'Ce calcul retire un nombre de livres à des euros.'], [['-', a, ['+', n, p]], 'Plusieurs livres au même prix : leur prix total s\'obtient avec une autre opération.'], [['-', a, p], 'Ce calcul ne compte qu\'un seul livre.']], `Les livres coûtent $${n} \\times ${p}$. On retire cette dépense.`],
                [`${x.nom} a $${u + tot}$ images. ${x.il === 'il' ? 'Il' : 'Elle'} en garde $${u}$, puis partage **les autres** entre $${g}$ amis. Quel calcul donne le nombre d'images reçues par chaque ami ?`, ['÷', ['-', u + tot, u], g],
                  [[['-', u + tot, ['÷', u, g]], 'Ce calcul partage les images gardées. On partage les autres.'], [['-', ['÷', u + tot, g], u], 'Ce calcul partage toutes les images, avant d\'en retirer.'], [['÷', ['+', u + tot, u], g], 'Les images gardées ne sont pas partagées : on ne les ajoute pas.']], `On partage $${u + tot} - ${u}$ images. Cette soustraction se fait avant la division : il faut des parenthèses.`],
                [`On mélange $${u}$ oranges et $${tot - u}$ citrons, puis on les range par $${g}$ dans des filets. Quel calcul donne le nombre de filets ?`, ['÷', ['+', u, tot - u], g],
                  [[['+', u, ['÷', tot - u, g]], 'Ce calcul ne range que les citrons.'], [['+', ['÷', u, g], tot - u], 'Ce calcul ne range que les oranges.'], [['×', ['+', u, tot - u], g], 'Ranger par paquets de même taille, ce n\'est pas répéter une quantité.']], `On range $${u} + ${tot - u}$ fruits. Cette addition se fait avant la division : il faut des parenthèses.`],
                [`${x.nom} fait du vélo : $${k0}$ km le lundi, puis $${k}$ km par jour pendant $${j}$ jours. Quel calcul donne la distance totale, en km ?`, ['+', k0, ['×', j, k]],
                  [[['×', ['+', k0, j], k], 'Ce calcul ajoute des kilomètres et des jours.'], [['×', j, ['+', k0, k]], 'Ce calcul répète aussi la sortie du lundi. Combien de fois a-t-elle lieu ?'], [['+', ['+', k0, j], k], 'Ce calcul ajoute des kilomètres et des jours.']], `Pendant $${j}$ jours, cela fait $${j} \\times ${k}$ km. On ajoute la sortie du lundi.`]
              ]);
            }, ([, b, f]) => varie(b) && entiers(b) && differents([b, ...f.map((x) => x[0])]));
            return qcm({
              title: 'Quel calcul pour cette situation ?', skill: 'Traduire un problème par une expression', statement: st,
              bon: $(bon), faux: F.map(([n, m]) => [$(n), m]), hint1: 'Quelle quantité est répétée ou partagée ? Un seul nombre, ou une somme, ou une différence ?', hint2: `Commence par écrire ${$(debut(bon))}. Que représente ce nombre ?`,
              solution: `${w}\n\nLe calcul est ${$(bon)}, qui vaut $${val(bon)}$.`
            });
          },
          () => { // à priorité égale
            const [n, e] = cherche(() => { const d = rnd(2, 6), c = rnd(2, 6), k = rnd(2, 9), a = rnd(15, 60), b = rnd(3, 12), x = rnd(2, 12); return pick([[['+', ['-', a, b], x], ['-', a, ['+', b, x]]], [['-', ['-', a, b], x], ['-', a, ['-', b, x]]], [['×', ['÷', c * d * k, d], c], ['÷', c * d * k, ['×', d, c]]]]); }, ([x, y]) => varie(x) && entiers(x) && entiers(y) && val(x) !== val(y)), [s, u, z] = n, v = val(u), mul = s === '×';
            return exo({
              title: 'De gauche à droite', skill: 'Calculer à priorité égale', statement: `Calculer :\n\n$$A = ${tex(n)}$$`, answer: String(val(n)),
              hint1: 'Les deux opérations ont la même priorité. Dans quel ordre lit-on ?', hint2: `Commence par ${$(u)}.`,
              solution: `Les deux opérations ont la même priorité : on calcule de gauche à droite.\n\n$$\\begin{aligned} A &= ${tex(n)} \\\\ &= ${v} ${SIGNE[s]} ${z} \\\\ &= ${val(n)} \\end{aligned}$$`,
              fautes: [{ a: String(val(e)), m: mul ? 'Tu as commencé par la multiplication. Elle n\'est pas prioritaire sur la division : on calcule de gauche à droite.' : `Tu as commencé par le deuxième calcul. Pars de $${n[1][1]}$ et avance de gauche à droite.` }, { a: String(v), m: 'Le premier calcul est juste. Il en reste un à faire.' }]
            });
          }
        ],
        2: [
          () => { // du calcul à l'histoire
            const [o1, o2, lieu, p0, m0] = pick([['une pizza', 'un dessert', 'à la pizzeria', 9, 4], ['une bande dessinée', 'un carnet', 'à la librairie', 10, 3], ['un jeu', 'un badge', 'à la brocante', 7, 2], ['une tarte', 'un jus', 'à la boulangerie', 12, 2]]), [n, p, m] = cherche(() => [rnd(3, 8), p0 + rnd(0, 5), m0 + rnd(0, 2)], ([x, y, z]) => y > z + 1 && differents([['×', x, ['+', y, z]], ['+', ['×', x, y], z], ['+', ['×', x, z], y], ['-', ['×', x, y], z], ['×', x, ['-', y, z]]]) && new Set([x, y, z]).size === 3);
            const E = /^une/.test(o1) ? 'une seule' : 'un seul', E2 = /^une/.test(o2) ? 'une seule' : 'un seul', nu = (s) => s.replace(/^une? /, '');
            const H = melange([
              [['×', n, ['+', p, m]], `$${n}$ amis achètent chacun ${o1} à $${p}$ € et ${o2} à $${m}$ €.`, `Dans cette histoire, les deux objets sont achetés $${n}$ fois.`],
              [['+', ['×', n, p], m], `$${n}$ amis achètent chacun ${o1} à $${p}$ €, et ${E2} ${nu(o2)} à $${m}$ € pour tout le groupe.`, `Dans cette histoire, le prix de $${m}$ € n'est payé qu'une fois, en plus du reste.`],
              [['+', ['×', n, m], p], `$${n}$ amis achètent chacun ${o2} à $${m}$ €, et ${E} ${nu(o1)} à $${p}$ € pour tout le groupe.`, `Dans cette histoire, le prix de $${p}$ € n'est payé qu'une fois, en plus du reste.`],
              [['-', ['×', n, p], m], `$${n}$ amis achètent chacun ${o1} à $${p}$ €. Le groupe a une réduction de $${m}$ € sur le total.`, `Dans cette histoire, on retire $${m}$ € une seule fois, à la fin.`],
              [['×', n, ['-', p, m]], `$${n}$ amis achètent chacun ${o1} à $${p}$ €. Chacun a une réduction de $${m}$ €.`, `Dans cette histoire, on retire $${m}$ € à chaque personne.`]
            ]), [bon, ...autres] = H, pro = autres.sort((x, y) => (y[0][0] === bon[0][0] ? 1 : 0) - (x[0][0] === bon[0][0] ? 1 : 0));
            return qcm({
              title: 'Quelle histoire pour ce calcul ?', skill: 'Donner du sens à une expression',
              statement: `Des amis font des achats ${lieu}. Le prix total, en euros, est donné par :\n\n$$${tex(bon[0])}$$\n\nQuelle histoire correspond à ce calcul ?`,
              bon: bon[1], faux: melange(pro.slice(0, 3)).map((h) => [h[1], h[2]]), hint1: 'Quel calcul fait-on en premier ? Que représente ce premier résultat ?', hint2: `On commence par ${$(debut(bon[0]))}, puis on ${{ '×': 'multiplie', '+': 'ajoute', '-': 'retire' }[bon[0][0]]}. Que raconte ce premier résultat ?`,
              solution: `On commence par ${$(debut(bon[0]))} : c'est le prix ${bon[0][0] === '×' ? 'payé par une seule personne' : `des $${n}$ objets identiques`}. Ensuite, ${bon[0][0] === '×' ? `on multiplie par $${n}$, le nombre d'amis` : bon[0][0] === '+' ? `on ajoute $${bon[0][2]}$ €, payés une seule fois` : `on retire $${m}$ € une seule fois`}.\n\nL'histoire est : ${bon[1]}`
            });
          },
          () => { // de l'expression à la phrase
            const [bon, l] = cherche(() => { const x = quatre(rnd(6, 40), rnd(2, 9), rnd(2, 9), pick(['+', '-']), pick(['×', '÷'])), b = pick(x); return [b, melange(x.filter((n) => n !== b))]; }, ([n, x]) => varie(n) && entiers(n) && differents([n, ...x]));
            const nom = (n, d) => { // d : « de » devant le groupe
              if (!Array.isArray(n)) return `${d ? 'de ' : ''}$${n}$`;
              const [s, a, b] = n, f = s === '+' || s === '-', mot = { '+': 'somme', '-': 'différence', '×': 'produit', '÷': 'quotient' }[s];
              return `${d ? (f ? 'de la' : 'du') : f ? 'la' : 'le'} ${mot} ${s === '+' ? `${nom(a, 1)} et ${nom(b, 1)}` : s === '-' ? `entre ${nom(a)} et ${nom(b)}` : `${nom(a, 1)} par ${nom(b)}`}`;
            }, dit = (n) => { const s = nom(n); return s[0].toUpperCase() + s.slice(1); };
            return qcm({
              title: 'Quelle phrase décrit ce calcul ?', skill: 'Nommer une expression', statement: `Quelle phrase décrit le calcul $${tex(bon)}$ ?`,
              bon: dit(bon), faux: l.map((n) => [dit(n), n[0] !== bon[0] ? `Cette phrase décrit ${NOM[n[0]]}. Quelle opération fait-on en dernier dans le calcul ?` : `Le premier mot convient. Mais dans cette phrase, on commence par ${$(debut(n))}. Est-ce le cas dans le calcul ?`]),
              hint1: 'Quelle opération fait-on en dernier ? Elle donne le premier mot de la phrase.', hint2: `On commence par ${$(debut(bon))}. Quelle opération reste-t-il à faire ?`,
              solution: `On calcule d'abord ${$(debut(bon))}. L'opération effectuée en dernier fait du calcul **${NOM[bon[0]]}**.\n\nLa phrase est : « ${dit(bon)} ».`
            });
          },
          () => { // du programme à l'expression
            const [et, l] = cherche(() => {
              const x = rnd(3, 12), a = rnd(2, 9), b = rnd(2, 6), c = rnd(2, 9), s = pick(['+', '-']), z = pick(['+', '-']);
              return pick([[[x, [s, a], ['×', b], [z, c]], [[z, ['×', [s, x, a], b], c], [z, [s, x, ['×', a, b]], c], ['×', [s, x, a], [z, b, c]], [s, x, ['×', a, [z, b, c]]]]],
                [[x, ['×', b], [s, a], ['×', c]], [['×', [s, ['×', x, b], a], c], [s, ['×', x, b], ['×', a, c]], ['×', x, [s, b, ['×', a, c]]], ['×', ['×', x, [s, b, a]], c]]]]);
            }, ([, n]) => n.every(entiers) && differents(n));
            const M = { '+': (v) => `Ajouter $${v}$.`, '-': (v) => `Soustraire $${v}$.`, '×': (v) => `Multiplier le résultat par $${v}$.` }, bon = l[0];
            return qcm({
              title: 'Traduire un programme de calcul', skill: 'Écrire un programme en une seule expression',
              statement: `Voici un programme de calcul.\n\n- Choisir le nombre $${et[0]}$.\n${et.slice(1).map(([s, v], i) => `- ${i === 0 && s === '×' ? `Multiplier ce nombre par $${v}$.` : M[s](v)}`).join('\n')}\n\nQuelle expression traduit ce programme ?`,
              bon: $(bon), faux: melange(l.slice(1)).map((n) => [$(n), `Dans cette expression, on commence par ${$(debut(n))}, et on finit par une ${{ '+': 'addition', '-': 'soustraction', '×': 'multiplication' }[n[0]]}. Compare avec chaque étape du programme.`]),
              hint1: 'Quelle étape fait-on en premier ? Est-elle prioritaire dans une expression sans parenthèses ?', hint2: '« Multiplier le résultat » : on multiplie tout ce qui a été calculé avant.',
              solution: `On suit les étapes. Ce qui est calculé avant « Multiplier **le résultat** » doit être regroupé : il faut des parenthèses.\n\nL'expression est ${$(bon)}, qui vaut $${val(bon)}$.`
            });
          },
          () => { // distributivité : corriger un calcul fait avec un nombre rond
            const R0 = pick([20, 50, 100, 100, 100, 200]), d = rnd(1, 3) + 1, plus = Math.random() < 0.5, k = cherche(() => rnd(6, 45), (x) => x % 10 && x !== d && x * d !== R0 && x * d !== R0 - d && x * d !== R0 + d), m = plus ? R0 + d : R0 - d, x = prenom(), mot = plus ? 'ajouter' : 'retirer';
            return exo({
              title: 'Corriger un calcul fait avec un nombre rond', skill: 'Utiliser la distributivité pour calculer de tête',
              statement: `Pour calculer $${k} \\times ${m}$ de tête, ${x.nom} remplace $${m}$ par $${R0}$ et trouve $${k} \\times ${R0} = ${nb(k * R0)}$.\n\nQuel nombre faut-il ensuite ${mot} pour obtenir le résultat exact ?`, answer: String(k * d),
              hint1: `Quel est l'écart entre $${m}$ et $${R0}$ ? Combien de fois cet écart est-il compté ?`, hint2: `$${k} \\times ${m} = ${k} \\times (${R0} ${plus ? '+' : '-'} ${d})$. Distribue $${k}$.`,
              solution: `$${m} = ${R0} ${plus ? '+' : '-'} ${d}$. On distribue :\n\n$$\\begin{aligned} & ${k} \\times (${R0} ${plus ? '+' : '-'} ${d}) \\\\ &= ${k} \\times ${R0} ${plus ? '+' : '-'} ${k} \\times ${d} \\\\ &= ${nb(k * R0)} ${plus ? '+' : '-'} ${k * d} = ${nb(k * m)} \\end{aligned}$$\n\nIl faut ${mot} $${k * d}$.`,
              fautes: [{ a: String(d), m: `C'est l'écart entre $${m}$ et $${R0}$. Mais cet écart est multiplié, lui aussi.` }, { a: String(k), m: `Avec ce nombre, on corrige un écart de $1$. L'écart entre $${m}$ et $${R0}$ est-il $1$ ?` }, { a: String(k * m), m: 'C\'est le résultat exact de la multiplication. On demande seulement la correction à faire.' }]
            });
          }
        ],
        3: [
          () => { // parenthèses utiles ou non
            const p = (n) => (Array.isArray(n) ? `(${n[1]} ${SIGNE[n[0]]} ${n[2]})` : n), ligne = ([s, a, b]) => `$${p(a)} ${SIGNE[s]} ${p(b)}$`;
            const l = cherche(() => {
              const [a, b, c, d] = [rnd(20, 60), rnd(5, 9), rnd(2, 4), rnd(2, 6)];
              const OUI = [[['+', a, ['×', b, c]], 'la multiplication est déjà prioritaire'], [['-', ['×', a, c], b], 'la multiplication est déjà prioritaire'], [['-', a, ['÷', b * d, d]], 'la division est déjà prioritaire'], [['+', ['-', a, b], c], 'on calcule déjà de gauche à droite'], [['×', ['÷', d * c * 2, d], c], 'on calcule déjà de gauche à droite'], [['+', a, ['+', b, c]], 'dans une somme, on peut regrouper les termes comme on veut']];
              const NON = [[['-', a, ['+', b, c]], `sans elles, on ajouterait $${c}$ au lieu de le retirer`], [['-', a, ['-', b, c]], `sans elles, on retirerait aussi $${c}$`], [['×', ['+', a, b], c], 'sans elles, on commencerait par la multiplication'], [['×', c, ['-', b, d]], 'sans elles, on commencerait par la multiplication'], [['÷', a * d, ['×', d, c]], 'sans elles, on commencerait par la division'], [['÷', [ '+', b * d, c * d], d], 'sans elles, on commencerait par la division']];
              const k = rnd(1, 3);
              return melange(tire(OUI, k).map(([n, m]) => ({ n, v: true, m })).concat(tire(NON, 4 - k).map(([n, m]) => ({ n, v: false, m }))));
            }, (x) => x.every((y) => entiers(y.n)));
            return multi({
              titre: 'Des parenthèses utiles ou inutiles ?', competence: 'Savoir quand les parenthèses sont nécessaires', sujet: 'Dans certains de ces calculs, on peut effacer les parenthèses **sans changer le résultat**.', question: 'Quels sont ces calculs ?',
              propositions: l.map(({ n, v, m }) => ({ t: ligne(n), v, p: v ? `On peut les effacer : ${m}.` : `Il faut les garder : ${m}.` })),
              indice: 'Pour chaque calcul, imagine-le sans parenthèses : par quoi commencerait-on ?', indice2: 'Attention à une parenthèse placée après un signe $-$ ou après un signe $\\div$ : calcule avec, puis sans.'
            });
          },
          () => { // sens d'une partie de l'expression
            const [st, n, parts, autre] = pick([
              () => { const [n1, p1, n2, p2] = [rnd(3, 8), rnd(12, 19), rnd(2, 6), rnd(7, 11)], x = ['×', n1, p1], y = ['×', n2, p2], s = ['+', x, y], B = 10 * Math.ceil((val(s) + 5) / 10) + pick([0, 20, 50]);
                return [`Un club dispose de $${B}$ €. Il achète $${n1}$ maillots à $${p1}$ € l'un et $${n2}$ ballons à $${p2}$ € l'un.`, ['-', B, s], [[x, 'Le prix de tous les maillots'], [y, 'Le prix de tous les ballons'], [s, 'La dépense totale du club'], [['-', B, s], 'La somme qui reste au club']]]; },
              () => { const e = rnd(20, 29), c = rnd(6, 15), p = rnd(4, 9), x = ['×', e, p], s = ['+', e * c, x]; return [`Une classe de $${e}$ élèves visite un château. Le car coûte $${e * c}$ € pour toute la classe. L'entrée coûte $${p}$ € par élève.`, ['÷', s, e], [[x, 'Le prix de toutes les entrées'], [s, 'Le prix total de la sortie'], [['÷', s, e], 'Le prix de la sortie pour un élève']], 'Le prix du car pour un élève']; },
              () => { const [r, t, s0, m] = [rnd(5, 9), rnd(6, 12), rnd(3, 5), rnd(7, 19)], u = ['+', t, s0], v = ['×', r, u]; return [`Un jardinier plante $${r}$ rangées. Dans chaque rangée, il met $${t}$ salades et $${s0}$ choux. Les limaces mangent $${m}$ plants.`, ['-', v, m], [[u, 'Le nombre de plants dans une rangée'], [v, 'Le nombre de plants mis en terre'], [['-', v, m], 'Le nombre de plants qui restent']], 'Le nombre de salades mises en terre']; }
            ])(), k = rnd(0, parts.length - 1), [bn, bt] = parts[k];
            const F = parts.filter((x, i) => i !== k).map(([m, s]) => [s, `Cette quantité se calcule avec ${$(m)}. Ce n'est pas le morceau demandé.`]).concat(autre ? [[autre, 'Aucun morceau de cette expression ne donne cette quantité. Relis ce que représente chaque nombre.']] : []);
            return qcm({
              title: 'Que représente ce morceau de calcul ?', skill: 'Donner du sens à une expression',
              statement: `${st} On écrit l'expression :\n\n$$${tex(n)}$$\n\nQue représente ${k === parts.length - 1 ? 'la valeur de **toute** cette expression' : `le morceau $${tex(bn)}$`} ?`,
              bon: bt, faux: F, hint1: 'Retrouve chaque nombre dans l\'histoire. Que compte-t-il ?', hint2: `Quelle est la dernière opération de ce calcul ? Elle fait de lui ${NOM[bn[0]]}.`,
              solution: `On suit l'ordre des calculs :\n${parts.map(([m, s]) => `- ${$(m)} : ${s[0].toLowerCase()}${s.slice(1)} ;`).join('\n').replace(/ ;$/, '.')}\n\nLa réponse est : **${bt[0].toLowerCase()}${bt.slice(1)}**.`
            });
          },
          () => { // programme remonté, avec un schéma
            const [x, e] = cherche(() => { const s = pick(['+', '-']), z = pick(['+', '-']); return [rnd(3, 20), pick([[[s, rnd(2, 9)], ['×', rnd(2, 6)], [z, rnd(2, 15)]], [['×', rnd(2, 6)], [s, rnd(2, 15)], ['÷', rnd(2, 5)]]])]; }, ([v, l]) => { const V = [v]; for (const [s, a] of l) V.push(fait(s, V[V.length - 1], a)); return V.every((y) => Number.isInteger(y) && y > 0) && V[3] !== v; });
            const V = [x]; for (const [s, a] of e) V.push(fait(s, V[V.length - 1], a));
            const INV = { '+': '-', '-': '+', '×': '÷', '÷': '×' }, y = fait(INV[e[2][0]], V[3], e[2][1]), mauvais = V.length && e.slice().reverse().reduce((v, [s, a]) => fait(s, v, a), V[3]), ordre = e.reduce((v, [s, a]) => fait(INV[s], v, a), V[3]);
            let s = ''; const bx = (i, t, c) => rect(92 * i, 0, 42, 34, { fond: c, c, w: 2 }) + T(92 * i + 21, 23, t, { g: 700 });
            for (let i = 0; i < 4; i++) { s += bx(i, i === 0 ? '?' : i === 3 ? V[3] : '…', i === 0 ? C.orange : C.bleu); if (i < 3) s += fleche([92 * i + 45, 17], [92 * i + 89, 17]) + T(92 * i + 67, 5, `${e[i][0] === '-' ? '−' : e[i][0]} ${e[i][1]}`, { t: 14 }); }
            const bon = utilesA(x, [[mauvais, 'Tu as refait les mêmes opérations. Pour remonter, on fait l\'opération contraire à chaque étape.'], [ordre, 'Tu as bien pris les opérations contraires. Mais on remonte en commençant par la dernière étape du programme.'], [V[1], 'Il reste une étape à remonter, la première du programme.'], [V[2], 'Tu n\'as remonté que la dernière étape du programme. Continue.']]);
            return exo({
              title: 'Remonter un programme de calcul', skill: 'Retrouver un nombre de départ',
              statement: `On choisit un nombre, puis on suit ce programme de calcul.${fig(`Programme de calcul. Départ : nombre inconnu. Étapes : ${e.map(([z, a]) => `${z === '-' ? '−' : z} ${a}`).join(', puis ')}. Résultat : ${V[3]}.`, s)}On obtient $${V[3]}$. Quel nombre a-t-on choisi au départ ?`, answer: String(x),
              hint1: 'Pars du résultat, à droite. Quelle est la dernière opération du programme ? Comment la défaire ?', hint2: `Avant la dernière étape, on avait $${V[3]} ${SIGNE[INV[e[2][0]]]} ${e[2][1]} = ${y}$.`,
              solution: `On remonte de droite à gauche, avec l'opération contraire à chaque étape :\n- $${V[3]} ${SIGNE[INV[e[2][0]]]} ${e[2][1]} = ${V[2]}$ ;\n- $${V[2]} ${SIGNE[INV[e[1][0]]]} ${e[1][1]} = ${V[1]}$ ;\n- $${V[1]} ${SIGNE[INV[e[0][0]]]} ${e[0][1]} = ${x}$.\n\nLe nombre de départ est $${x}$. On peut le vérifier en suivant le programme.`, fautes: bon
            });
          },
          () => { // ordre de grandeur
            const t = cherche(() => { const A = pick([20, 30, 40, 50]), B = rnd(3, 9), D = pick([50, 60, 80, 100]), d = () => pick([-2, -1, 1, 2]) / 10, a = rond(A + d()), b = rond(B + d()), plus = Math.random() < 0.6; return { A, B, D: plus ? D : D + A * B, a, b, c: rond((plus ? D : D + A * B) + d() * 3), s: plus ? '+' : '-' }; }, ({ a, b, c, s }) => { const p = a * b, e = s === '+' ? p + c : c - p; const l = [e, s === '+' ? a * (b + c) : (c - a) * b, s === '+' ? p / 10 + c : c - p / 10, s === '+' ? p * 10 + c : c]; return l.every((x, i) => l.every((y, j) => i === j || x / y > 1.35 || y / x > 1.35)); });
            const { A, B, D, a, b, c, s } = t, n = s === '+' ? ['+', ['×', a, b], c] : ['-', c, ['×', a, b]], p = a * b, r = s === '+' ? A * B + D : D - A * B;
            const v2 = (x) => `$${nb(Math.round(x * 100) / 100)}$`;
            return qcm({
              title: 'Quel résultat est possible ?', skill: 'Contrôler un résultat par un ordre de grandeur',
              statement: `Une calculatrice affiche le résultat exact de ce calcul :\n\n$$${tex(n)}$$\n\nSans le poser, quel est ce résultat ?`, bon: v2(val(n)),
              faux: [[v2(s === '+' ? a * (b + c) : (c - a) * b), 'C\'est l\'ordre de grandeur obtenu en commençant par l\'addition ou la soustraction. La multiplication est prioritaire.'], [v2(s === '+' ? p / 10 + c : c - p / 10), `Calcule $${A} \\times ${B}$ : le produit a-t-il la bonne taille ?`], [v2(s === '+' ? p * 10 + c : c + p), s === '+' ? `Calcule $${A} \\times ${B}$ : le produit a-t-il la bonne taille ?` : 'Regarde le signe : on retire le produit. Le résultat peut-il dépasser le premier nombre ?']],
              hint1: 'Remplace chaque nombre par un nombre entier proche, facile à calculer.', hint2: `$${nb(a)}$ est proche de $${A}$, et $${nb(b)}$ est proche de $${B}$. Commence par le produit.`,
              solution: `On remplace par des nombres proches, sans oublier que la multiplication est prioritaire :\n\n$${A} \\times ${B} = ${A * B}$, puis $${s === '+' ? `${A * B} + ${D}` : `${D} - ${A * B}`} = ${r}$.\n\nLe résultat est proche de $${r}$ : c'est ${v2(val(n))}.`
            });
          }
        ],
        4: [
          () => { // optimiser avec des parenthèses
            const mode = pick(['max', 'min', 'moins']), [a, b, c] = cherche(() => tire([2, 3, 4, 5, 6, 7, 8, 9, 10], 3).sort((x, y) => x - y), ([x, y, z]) => mode !== 'min' || x * y + z !== x * z + y), s = mode === 'moins' ? '-' : '+', M = melange([a, b, c]), tous = [];
            for (const [x, y, z] of [[a, b, c], [a, c, b], [b, a, c], [b, c, a], [c, a, b], [c, b, a]]) tous.push([s, ['×', x, y], z], ['×', [s, x, y], z], [s, z, ['×', x, y]]);
            const V = tous.filter((n) => entiers(n)), best = V.reduce((x, y) => ((mode === 'min' ? val(y) < val(x) : val(y) > val(x)) ? y : x)), r = val(best), mot = mode === 'min' ? 'petit' : 'grand';
            const autres = [...new Set(V.map(val))].filter((x) => x !== r).map(String);
            return exo({
              title: 'Le plus grand ou le plus petit résultat', skill: 'Chercher et organiser des essais',
              statement: `On dispose des nombres $${M[0]}$, $${M[1]}$ et $${M[2]}$. On utilise chaque nombre **une fois**, le signe $${s}$ une fois et le signe $\\times$ une fois. On choisit l'ordre, et on peut mettre des parenthèses.\n\nQuel est le plus **${mot}** résultat que l'on peut obtenir ?`, answer: String(r),
              hint1: 'Fais plusieurs essais, avec et sans parenthèses. Quels nombres vaut-il mieux multiplier ?', hint2: mode === 'max' ? 'Avec des parenthèses, un nombre multiplie les deux autres. Lequel choisir ?' : mode === 'min' ? 'Quels nombres vaut-il mieux multiplier entre eux pour que le produit reste petit ?' : 'On veut un grand produit, et retirer le moins possible.',
              solution: `${mode === 'max' ? `Avec des parenthèses, les deux autres nombres sont multipliés tous les deux : on choisit le plus grand multiplicateur, $${c}$. On compare avec $${b} \\times ${c} + ${a} = ${b * c + a}$, qui est plus petit.` : mode === 'min' ? `On multiplie les deux plus petits nombres, $${a}$ et $${b}$, puis on ajoute $${c}$ une seule fois. Avec des parenthèses, on obtient au mieux $${a} \\times (${b} + ${c}) = ${a * (b + c)}$, qui est plus grand.` : `On multiplie les deux plus grands nombres, $${b}$ et $${c}$, puis on retire $${a}$ une seule fois. Avec des parenthèses, on obtient au mieux $${c} \\times (${b} - ${a}) = ${c * (b - a)}$ ou $${b} \\times (${c} - ${a}) = ${b * (c - a)}$, plus petits.`}\n\nLe plus ${mot} résultat est ${$(best)}, égal à $${r}$.`,
              fautes: [{ a: autres, m: `On peut obtenir ce résultat, mais il en existe un plus ${mot}. Change de place les nombres ou les parenthèses.` }, { a: [a + b + c, a * b * c].map(String).filter((x) => !autres.includes(x) && x !== String(r)), m: `Il faut utiliser les deux signes, $${s}$ et $\\times$, une fois chacun.` }]
            });
          },
          () => { // deux programmes, même départ
            const [a, b, c] = cherche(() => { const x = rnd(2, 9); return [x, rnd(2, 6), Math.random() < 0.5 ? x : rnd(2, 12)]; }, ([x, y, z]) => x * y - z > 0 && x * y - z !== z && x * y - z !== z - x), P = prenoms(2), D = a * b - c;
            return exo({
              title: 'Deux programmes, un nombre inconnu', skill: 'Raisonner avec la distributivité',
              statement: `${P[0].nom} et ${P[1].nom} choisissent **le même nombre**, sans nous le dire.\n\n- ${P[0].nom} ajoute $${a}$, puis multiplie le résultat par $${b}$.\n- ${P[1].nom} multiplie le nombre par $${b}$, puis ajoute $${c}$ au résultat.\n\nQuel est l'écart entre leurs deux résultats ?`, answer: String(D),
              hint1: 'Essaie avec un nombre de départ, puis avec un autre. Que remarques-tu ?', hint2: `Distribue : $(\\square + ${a}) \\times ${b} = \\square \\times ${b} + ${a} \\times ${b}$.`,
              solution: `On note $\\square$ le nombre choisi. ${P[0].nom} obtient :\n\n$$(\\square + ${a}) \\times ${b} = \\square \\times ${b} + ${a * b}$$\n\n${P[1].nom} obtient $\\square \\times ${b} + ${c}$.\n\nLe produit $\\square \\times ${b}$ est le même. L'écart est donc $${a * b} - ${c} = ${D}$, quel que soit le nombre choisi.`,
              fautes: [{ a: '0', m: 'Les deux programmes ne donnent pas le même résultat. Essaie avec un nombre simple, par exemple $1$.' }, { a: String(a * b), m: `C'est ce que ${P[0].nom} obtient en plus de $\\square \\times ${b}$. Et l'autre programme, qu'ajoute-t-il ?` }].concat(a !== c ? [{ a: String(Math.abs(a - c)), m: `$${a}$ est ajouté avant la multiplication : il est multiplié, lui aussi.` }] : [], [{ a: String(a * b + c), m: 'Un écart se calcule avec une soustraction, pas avec une addition.' }]).filter((f) => f.a !== String(D))
            });
          },
          () => { // motif qui se répète
            const [m, n] = cherche(() => { const l = rnd(4, 7), r = rnd(2, l - 2); return [melange(Array.from({ length: l }, (_, i) => (i < r ? 'R' : 'B'))), rnd(38, 120)]; }, ([l, k]) => { const f = l.slice(0, k % l.length).filter((x) => x === 'R').length, r = l.filter((x) => x === 'R').length, i = l.length; return k % i > 1 && f > 0 && f < r && k % i - f > 0 && k % i - f < i - r && [2, 3].every((d) => i % d || l.some((x, j) => x !== l[(j + d) % i])); });
            const k = m.length, q = Math.floor(n / k), z = n % k, coul = pick(['R', 'B']), mot = coul === 'R' ? 'rouges' : 'bleues', r = m.filter((x) => x === coul).length, f = m.slice(0, z).filter((x) => x === coul).length, D = q * r + f;
            const e = 300 / (2 * k - 1 + 1), R1 = Math.min(13, e / 2 - 1);
            const dessin = m.concat(m).map((x, i) => cercle(i * e, 0, R1, { fond: x === 'R' ? C.rouge : C.bleu, c: x === 'R' ? C.rouge : C.bleu, w: 2 }) + T(i * e, 5, x, { t: 13, g: 700 })).join('') + L((k - 0.5) * e, -22, (k - 0.5) * e, 22, { c: C.gris, d: '4 4' });
            return exo({
              title: 'Un motif de perles', skill: 'Utiliser la division euclidienne dans un problème',
              statement: `Sur un fil, on enfile des perles rouges (R) et bleues (B). Le même motif de $${k}$ perles se répète toujours. En voici le début, avec deux motifs :${fig(`Début du fil, perles dans l'ordre : ${m.concat(m).join(', ')}. Un trait en pointillés sépare les deux motifs.`, dessin)}On enfile $${n}$ perles en tout. Combien y a-t-il de perles **${mot}** ?`, answer: String(D),
              hint1: `Combien de motifs entiers y a-t-il dans $${n}$ perles ? Que faire des dernières perles ?`, hint2: `$${n} = ${k} \\times ${q} + ${z}$. Dans un motif entier, il y a $${r}$ perles ${mot}.`,
              solution: `La division euclidienne de $${n}$ par $${k}$ s'écrit $${n} = ${k} \\times ${q} + ${z}$.\n\nIl y a $${q}$ motifs entiers, avec $${r}$ perles ${mot} chacun : $${q} \\times ${r} = ${q * r}$.\n\nLes $${z}$ dernières perles sont le début du motif : on y compte $${f}$ ${pl(f, 'perle', 'perles')} ${pl(f, mot.slice(0, -1), mot)}.\n\nEn tout : $${q * r} + ${f} = ${D}$ perles ${mot}.`,
              fautes: [{ a: String(q * r), m: 'C\'est le nombre de perles de cette couleur dans les motifs entiers. Regarde aussi les dernières perles.' }, { a: String((q + 1) * r), m: 'Tu as compté le dernier motif en entier. Est-il complet ?' }, { a: String(n - D), m: 'C\'est le nombre de perles de l\'autre couleur. Relis la question.' }, { a: String(q), m: 'C\'est le nombre de motifs entiers. Combien de perles de cette couleur dans chacun ?' }, { a: String(q * r + z), m: 'Les dernières perles ne sont pas toutes de la couleur demandée. Regarde le début du motif.' }].filter((x, i, l) => x.a !== String(D) && l.findIndex((y) => y.a === x.a) === i)
            });
          }
        ]
      };
    }
  });

  /** Erreurs prévues d'une réponse entière : garde les nombres entiers positifs, différents de la réponse, un seul message par nombre */
  function utilesA(bon, l) {
    const vu = new Set([bon]);
    return l.filter(([x]) => Number.isInteger(x) && x > 0 && !vu.has(x) && vu.add(x)).map(([x, m]) => ({ a: String(x), m }));
  }
})();

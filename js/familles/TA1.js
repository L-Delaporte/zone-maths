/**
 * TA1 (Terminale spécialité, Raisonnement par récurrence) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/TA1.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, txt, fr, frac, par, plus, poly, rep, repPoly, exo, qcm, multi, ordre } = G.atelier;
  const { C, T, L, fig, rect, polygone, cercle, ligne, fleche, repere } = G.atelierFigures;
  const distincts = (l) => new Set(l.map(String)).size === l.length;
  /** « 3 \times 2^{n} » : le facteur 1 ne s'écrit pas */
  const geo = (c, q, e) => `${c === 1 ? '' : c === -1 ? '-' : `${c} \\times `}${q}^{${e}}`;
  const un = (t) => (t === '' || t === '+' ? 1 : t === '-' ? -1 : +String(t).replace(/\s/g, ''));
  /** Coefficients [n², n, constante] d'un polynôme affiché */
  const lu = (t, v = 'n') => {
    const c = [0, 0, 0];
    for (const [, s, n, x, k] of t.replace(/\s/g, '').matchAll(new RegExp(`([+-]?)(\\d*)(${v})?(?:\\^(\\d))?`, 'g'))) if (n || x) c[2 - (x ? +(k || 1) : 0)] += (s === '-' ? -1 : 1) * (n || 1);
    return c;
  };

  Object.assign(G, {
    fautes_TA1(q, o) {
      const m = (re) => (q.statement.match(re) || []).slice(1), x = (n, d) => o.fraction(n, d);
      if (q.options) {
        const test = 'Teste la formule choisie aux rangs $0$, $1$ **et** $2$ : donne-t-elle bien $u_0$, $u_1$ et $u_2$ ?', r = {
          'Premiers termes d\'une suite définie par récurrence': 'Refais le calcul rang par rang, à partir de $u_0$ : à chaque étape, on multiplie, puis on ajoute la constante.',
          'Contrôle numérique d\'une formule de somme': 'Contrôle ton calcul : chaque terme de la somme contient un multiple de $k$ et une constante. Combien y a-t-il de termes ?',
          'Conjecturer puis démontrer une formule explicite': test, 'Formule explicite d\'une suite à accroissements affines': test, 'Formule explicite d\'une suite homographique': test,
          'Hérédité de l\'inégalité de Bernoulli': /Que vaut la différence/.test(q.statement) ? 'Développe les deux expressions séparément. Le signe de la soustraction porte ensuite sur tous les termes de la seconde.' : 'Développe le second membre : le nombre par lequel on multiplie porte sur les deux termes de la parenthèse.'
        }[q.title];
        if (r) return [{ a: /./, m: r }];
      }
      switch (q.title) {
        case 'Premiers termes d\'une suite définie par récurrence': {
          const [u0, k] = [...m(/u_0 = (-?\d+)/), ...m(/Que vaut \$u_(\d)/)].map(Number), [, b, c] = lu(m(/u_\{n\+1\} = ([^$]*)\$/)[0], 'u_n');
          const u = [u0]; for (let i = 0; i < 5; i++) u.push(b * u[i] + c);
          return [
            { a: String(u[k - 1]), m: 'As-tu arrêté le calcul un rang trop tôt ? Compte les étapes, de $u_0$ jusqu\'au terme demandé.' },
            { a: String(u[k + 1]), m: 'As-tu appliqué la relation une fois de trop ? On part de $u_0$, et non de $u_1$.' },
            { a: [String(b ** k * u0), String(b ** k * u0 + c)], m: `À chaque étape, on multiplie par $${b}$ **puis** on ajoute la constante de la relation. Refais les deux opérations à chaque rang.` },
            { a: String([...Array(k)].reduce((s) => b * (s + c), u0)), m: `Tu as ajouté la constante avant de multiplier. Dans la relation, $${b}$ ne multiplie que $u_n$.` }];
        }
        case 'Contrôle numérique d\'une formule de somme': {
          const [, p, c] = lu(m(/\((.*?)\)\$/)[0], 'k'), [n] = m(/S_\{(\d+)\}/).map(Number), S = p * n * (n + 1) / 2;
          return [
            { a: String(p * n + c), m: 'C\'est seulement le dernier terme de la somme. Il faut ajouter tous les termes, à partir de $k = 1$.' },
            ...(c ? [{ a: String(S + c), m: 'La constante n\'est comptée qu\'une fois. Elle figure dans chaque terme de la somme : combien y a-t-il de termes ?' },
              { a: String(S), m: 'Tu as additionné les multiples de $k$, mais pas la constante qui figure dans chaque terme.' }] : []),
            { a: String(2 * S + c * n), m: 'La somme $1 + 2 + \\dots + n$ vaut $\\frac{n(n+1)}{2}$ : la division par $2$ a été oubliée.' },
            { a: String(S + c * n - p * n - c), m: 'As-tu bien ajouté tous les termes ? La somme va jusqu\'au rang demandé, compris.' }];
        }
        case 'Initialisation d\'une formule conjecturée': {
          const [v] = m(/u_1 = (-?\d+)/).map(Number), [, p] = lu(m(/\$u_n = (.*?) \+ c\$/)[0]);
          return [
            { a: String(v), m: 'C\'est ce qu\'on trouve en remplaçant $n$ par $0$. Le premier terme de cette suite est $u_1$ : à quel rang faut-il initialiser ?' },
            { a: String(v + 1 + p), m: 'Écris l\'égalité au rang $1$, puis isole $c$ : pour faire passer un nombre dans l\'autre membre, on le soustrait.' },
            { a: [String(v - 1), String(v - p)], m: 'Au rang $1$, la formule contient deux nombres en plus de $c$ : celui qui vient de $n^2$ et celui qui vient de $n$.' }];
        }
        case 'Conjecturer puis démontrer une formule explicite': {
          const [u0] = m(/u_0 = (-?\d+)/).map(Number), [, b, c] = lu(m(/u_\{n\+1\} = ([^$]*)\$/)[0], 'u_n'), g = c / (1 - b);
          const justes = [`(${u0 - g};${b};${g})`];
          return [
            { a: `(${u0};${b};${c})`, m: 'Tu as recopié les nombres de l\'énoncé. Teste ta formule au rang $0$, puis au rang $1$ : donne-t-elle $u_0$ et $u_1$ ?' },
            { a: `(${u0 - g};${b};${c})`, m: 'La constante de la formule n\'est pas celle de la relation. Calcule $u_1$ de deux façons pour la trouver.' },
            { a: [`(${u0};${b};${g})`, `(${u0};${b};0)`], m: 'Au rang $0$, la puissance vaut $1$ : la formule donne $\\alpha + \\gamma$, et ce nombre doit être $u_0$.' }]
            .map((f) => ({ ...f, a: [].concat(f.a).filter((x) => !justes.includes(x)) })).filter((f) => f.a.length);
        }
        case 'Hérédité d\'une formule de somme': {
          const [A, B] = lu(m(/que \$S_n = (.*?)\$/)[0]);
          return [
            { a: `(${2 * A + B};${B - A})`, m: 'Tu as ajouté le terme de rang $n$, déjà compté dans $S_n$. Le terme à ajouter est celui de rang $n + 1$.' },
            { a: `(${2 * A};${A + B})`, m: 'As-tu gardé tous les termes de $S_n$ ? Regroupe les termes en $n$ de $S_n$ et ceux du terme ajouté.' },
            { a: `(${B};${A + B})`, m: 'As-tu développé tout le terme ajouté ? Il contient un nombre, mais aussi un multiple de $n$.' }];
        }
        case 'Hérédité de l\'inégalité de Bernoulli': {
          const a = +m(/1 \+ ([\d{},]+)n/)[0].replace('{,}', '.'), e = (v) => String(+v.toFixed(6)).replace('.', ','), b = e(a + 1), bt = b.replace(',', '{,}');
          if (/Que vaut la différence/.test(q.statement)) return [{ a: String(a * (a + 1)), m: 'C\'est le coefficient de $k$ dans le premier produit développé. Développe aussi la seconde expression, puis soustrais.' }, { a: [String(a), b, String(2 * a)], m: 'Développe les deux expressions séparément, puis compare leurs termes en $k$.' }];
          return [
            { a: `(${e(a)};${b})`, m: `C'est l'inégalité que l'on veut au rang $k + 1$, et non celle que donne la multiplication : $${bt}$ multiplie les deux termes de la parenthèse.` },
            { a: `(${e(a * (a + 1))};1)`, m: `$${bt}$ multiplie toute la parenthèse, donc aussi le nombre $1$.` },
            { a: `(${e(a)};1)`, m: `C'est le second membre de départ. Il faut multiplier les **deux** membres par $${bt}$.` }];
        }
        case 'Récurrence et divisibilité': {
          if (q.options) return [{ a: /4\(4\^n \+ 2\)$/, m: 'Développe ce produit : le nombre ajouté à la puissance n\'est pas le bon. Il faut corriger la différence.' }, { a: /./, m: /k\+1/.test(q.options[0]) ? 'Teste cette égalité avec $k = 1$. L\'hypothèse donne alors $m$ : les deux membres ont-ils la même valeur ?' : 'Teste cette égalité avec $n = 1$ : ses deux membres ont-ils la même valeur ?' }];
          const [a, s, c, d] = m(/, \$(\d+)\^\{n\} ([+-]) (\d+)\$ est divisible par \$(\d+)/).map((t) => (isNaN(t) ? t : Number(t)));
          return s === '-'
            ? [{ a: '(1;1)', m: `Passer du rang $k$ au rang $k + 1$, c'est multiplier la puissance par $${a}$, et non ajouter $${d}$.` },
              { a: [`(${a};-1)`, `(${a};${a})`, `(${a};0)`], m: `Remplace $${a}^{k}$ par $${d}m + 1$, développe avec soin, puis soustrais $1$. Que reste-t-il à diviser par $${d}$ ?` }]
            : [{ a: `(${a};${-c * (a - 1)})`, m: `Tu as mis $${d}$ en facteur dans le premier terme seulement. Le second terme se divise aussi par $${d}$.` },
              { a: [`(${a};${c * (a - 1) / d})`, `(${a};${c})`, `(${a};${-c})`, `(${a};0)`], m: `De l'hypothèse, on tire $${a}^{k} = ${d}m - ${c}$. Multiplie toute cette différence par $${a}$, puis ajoute $${c}$.` }];
        }
        case 'Majoration par récurrence : choix du majorant': {
          const [[n, d]] = o.fractions(q.statement), [u0] = m(/u_0 = (-?\d+)/).map(Number), [b] = m(/u_n \+ (\d+)\$/).map(Number);
          return [
            { a: String(u0), m: `Avec $M = u_0$, l'initialisation est vraie. Mais l'inégalité de l'hérédité l'est-elle ? Remplace $M$ par $${u0}$ dans les deux membres.` },
            { a: x(n * u0 + b * d, d), m: 'C\'est la valeur de $u_1$. On cherche un nombre que **tous** les termes ne dépassent pas : résous l\'inéquation donnée.' },
            { a: String(b), m: `Remplace $M$ par $${b}$ dans l'inéquation de l'énoncé : elle est fausse. Regroupe d'abord les termes en $M$ d'un seul côté.` },
            { a: x(b * d, d + n), m: `En regroupant les termes en $M$, on **soustrait** $${frac(n, d)}M$ à $M$.` }];
        }
        case 'Initialisation : rang de départ d\'une récurrence': {
          const n0 = Number(String(q.answer).replace(/\$|n_0 = /g, '')), rg = (z) => (q.options ? `$n_0 = ${z}$` : String(z));
          return [
            { a: [n0 - 1, n0 - 2, n0 - 3].filter((z) => z > 1).map(rg), m: 'Calcule les deux membres à ce rang : l\'inégalité y est fausse. Une récurrence ne peut pas commencer là.' },
            { a: ['0', '1'].map(rg), m: 'L\'hérédité ne suffit pas : l\'inégalité est-elle vraie à ce rang ? Calcule les deux membres.' },
            { a: [n0 + 1, n0 + 2, n0 + 3].map(rg), m: 'L\'inégalité est bien vraie à partir de ce rang, mais est-ce le plus petit qui convient ?' }];
        }
        case 'Formule explicite d\'une suite à accroissements affines': {
          const [u0] = m(/u_0 = (-?\d+)/).map(Number), [, p, c] = lu(m(/u_\{n\+1\} = u_n ([^$]*)\$/)[0]);
          return [
            { a: repPoly([p / 2, c, u0]).replace(/x/g, 'n'), m: 'Teste ta formule au rang $1$ : elle ne redonne pas $u_1$. Le coefficient de $n$ n\'est pas celui de la relation.' },
            { a: [repPoly([p, c, u0]), repPoly([p, c - p, u0])].map((s) => s.replace(/x/g, 'n')), m: 'Développe $a(n+1)^2 - an^2$ : le coefficient de $n$ vaut $2a$. Lequel faut-il prendre pour $n^2$ ?' },
            { a: repPoly([p + 1, u0 + c]).replace(/x/g, 'n'), m: 'Les écarts ne sont pas constants : cette suite n\'est pas arithmétique, et la formule contient un terme en $n^2$.' }];
        }
        case 'Formule explicite d\'une suite homographique': {
          const [b] = m(/1 \+ (\d*)u_n/).map(un), a = o.fractions(q.statement).find(([n]) => n === 1), d = a ? a[1] : 1;
          return [
            { a: `(${d};${b})`, m: 'Contrôle au rang $0$ : la formule donne $\\frac{1}{\\beta}$, qui doit être égal à $u_0$.' },
            { a: `(${b};1)`, m: 'Contrôle au rang $0$ : avec ta formule, on trouverait $u_0 = 1$.' },
            { a: `(${b + d};${d})`, m: 'Calcule $u_1$ : son dénominateur est $\\alpha + \\beta$. De combien a-t-il augmenté depuis $u_0$ ?' }];
        }
        case 'Formule explicite d\'une suite définie par un quotient': {
          const [c] = m(/u_[01] = (\d+)/).map(Number), d = /n\^3/.test(q.statement) ? [6, 2, 3] : [2, 2];
          if (/u_0 = /.test(q.statement)) return [{ a: `(${x(1, 2)};${x(3, 2)};1)`, m: 'Contrôle ta formule au rang $0$ : donne-t-elle bien $u_0$ ?' }, { a: `(${c};${c};${c})`, m: 'Contrôle ta formule au rang $2$, après avoir calculé $u_1$ puis $u_2$ avec la relation de l\'énoncé.' }];
          return [{ a: `(${d.map((k) => x(1, k)).join(';')})`, m: 'Contrôle au rang $1$ : la somme des coefficients doit être égale à $u_1$.' },
            { a: `(${d.map(() => c).join(';')})`, m: 'Contrôle ta formule au rang $1$ : la somme des coefficients doit être égale à $u_1$.' }];
        }
        case 'Trouver l\'erreur : hérédité d\'une récurrence':
          return [{ a: ['1', '2', '3', '4'], m: 'Teste chaque ligne avec $n = 0$ : le nombre obtenu est-il égal à $u_1$ ? La première ligne qui donne autre chose est fausse.' }];
        case 'Corriger l\'erreur : hérédité d\'une récurrence':
          return [{ a: /./, m: 'Corrige d\'abord la ligne fausse. Contrôle ensuite ta formule au rang $n = 0$ : elle doit redonner $u_1$.' }];
        case 'Étape d\'initialisation':
          return [{ a: /n = [01] /, m: 'La propriété n\'est annoncée que pour $n \\ge 2$ : ce rang n\'est pas concerné. De plus, l\'inégalité stricte y est fausse.' }, { a: /n = 3 /, m: 'Ce calcul est juste, mais il laisse de côté le premier rang annoncé par l\'énoncé.' }];
        case 'Étape d\'hérédité : ce qu\'il faut démontrer':
          return [{ a: /pour tout/, m: 'C\'est la conclusion de toute la récurrence. Dans l\'hérédité, on ne passe que d\'un rang au suivant.' }, { a: /2u_n/, m: 'C\'est la définition de la suite : elle est donnée, il n\'y a rien à démontrer.' }, { a: /u_0/, m: 'C\'est l\'initialisation, faite avant l\'hérédité.' }];
        case 'Récurrence sur une somme : 1 + 3 + … + (2n − 1) = n²':
          return [{ a: /2n - 1$/, m: 'Tu as ajouté $2n - 1$, le dernier terme de $S_n$ : il est déjà compté. Remplace $n$ par $n + 1$ dans $2n - 1$.' }, { a: /2n \+ 3$/, m: 'C\'est un rang trop loin : remplace $n$ par $n + 1$ une seule fois, avec des parenthèses.' }, { a: /n\^2 \+ 1$/, m: 'On n\'ajoute pas $1$, mais le terme suivant de la somme.' }];
        case 'Négation d\'une proposition quantifiée':
          return [{ a: /^Pour tout/, m: 'La négation de « pour tout » est « il existe ». Une seule exception rend déjà la phrase fausse.' }, { a: /\\le 4/, m: 'Cette phrase peut être vraie en même temps que celle de départ : ce n\'est donc pas sa négation.' }];
        case 'Raisonnement par contraposée':
          return [{ a: /^Si \$?n\$? est pair/, m: 'C\'est la réciproque de l\'implication : on a échangé les deux parties sans les nier.' }, { a: /multiple de/, m: 'La phrase est la bonne, mais relis sa justification : elle prouve une divisibilité par quel nombre ?' }, { a: /^Si \$?n\^2/, m: 'On a nié les deux parties sans les échanger : c\'est la contraposée de la réciproque.' }];
        case 'Négation avec deux quantificateurs':
          return [{ a: /^Il existe un réel \$?m/, m: 'Le premier quantificateur n\'a pas été changé : « il existe » devient « pour tout ».' }, { a: /^Pour tout réel \$?m\$? et/, m: 'Seul le premier quantificateur a été changé. Le second « pour tout » doit l\'être aussi.' }, { a: /^Il existe un réel \$?x/, m: 'L\'ordre des lettres a été inversé. On change les quantificateurs, mais on garde $m$ en premier.' }];
        case 'Raisonnement par équivalence':
          return [{ a: /x\^2 = 4x \\iff x = 4/, m: 'Essaie $x = 0$ : la première égalité est vraie, la seconde est fausse.' }, { a: /sqrt/, m: 'Essaie $x = -1$ : les deux égalités sont-elles vraies en même temps ?' }, { a: /frac/, m: 'Essaie un nombre négatif : les deux inégalités sont-elles vraies en même temps ?' }];
        default: return [];
      }
    },

    familles_TA1() {
      return {
        1: [
          () => { // P(k + 1) : remplacer chaque n
            const [d, dit, bon, faux] = pick([
              () => { // terme général
                const a = rnd(1, 4), b = rnd(-5, 6, [0, 1]), f = (u, v) => `${a === 1 ? '' : a}${u}^2 ${b === -1 ? '-' : b < 0 ? `- ${-b}` : `+ ${b}`}${v}`;
                return [`u_n = ${poly([a, b, 0], 'n')}`, 'une égalité', `u_{k+1} = ${f('(k+1)', '(k+1)')}`, [
                  [`u_{k+1} = ${f('k', 'k')} + 1`, 'Tu as ajouté $1$ au résultat. C\'est le rang qui augmente de $1$ : on remplace $n$ par $(k+1)$ dans la formule.'],
                  [`u_{k+1} = ${f('(k+1)', 'k')}`, 'Il reste un $n$ qui n\'a pas été remplacé par $(k+1)$ : il y en a deux dans la formule.'],
                  [`u_{k+1} = ${f('k', '(k+1)')}`, 'Il reste un $n$ qui n\'a pas été remplacé par $(k+1)$ : il y en a deux dans la formule.'],
                  [`u_k + 1 = ${f('(k+1)', '(k+1)')}`, '$u_k + 1$ est le terme de rang $k$, augmenté de $1$. Le terme de rang $k + 1$ s\'écrit avec un indice.']]];
              },
              () => { // inégalité
                const p = rnd(2, 5), a = rnd(2, 6), b = rnd(2, 9);
                return [`${p}^n \\ge ${a}n - ${b}`, '', `${p}^{k+1} \\ge ${a}(k+1) - ${b}`, [
                  [`${p}^{k+1} \\ge ${a}k - ${b}`, 'Le membre de droite est resté au rang $k$. Il faut y remplacer $n$ aussi.'],
                  [`${p}^{k+1} \\ge ${a}k + 1 - ${b}`, 'Il manque des parenthèses : le coefficient multiplie tout $(k+1)$.'],
                  [`${p}^k + 1 \\ge ${a}(k+1) - ${b}`, 'C\'est l\'exposant qui augmente de $1$, et non la puissance elle-même.'],
                  [`${p}^k + 1 \\ge ${a}k - ${b} + 1`, 'Tu as ajouté $1$ aux deux membres de $P(k)$. C\'est le rang qui augmente de $1$.']]];
              },
              () => { // divisibilité, exposant 2n ou 3n
                const [a, e, dv] = pick([[3, 2, 8], [5, 2, 24], [5, 2, 12], [7, 2, 48], [7, 2, 16], [2, 3, 7], [4, 2, 15], [2, 4, 15], [2, 4, 5], [6, 2, 35], [3, 3, 13], [3, 3, 26]]);
                const s = (t) => `${a}^{${t}} - 1$ est divisible par $${dv}`;
                return [s(`${e}n`), '', s(`${e}(k+1)`), [
                  [s(`${e}k+1`), 'Il manque des parenthèses : le coefficient de l\'exposant multiplie tout $(k+1)$.'],
                  [`${a}^{${e}k}$ est divisible par $${dv}`, 'Tu as ajouté $1$ au nombre. C\'est $n$ qui devient $k + 1$, dans l\'exposant.'],
                  [`${a}^{${e}k} - 1$ est divisible par $${dv + 1}`, 'Le diviseur ne dépend pas de $n$ : il ne change pas. C\'est dans l\'exposant que l\'on remplace $n$.'],
                  [s(`k+${e}`), `L'exposant est le produit de $${e}$ par $n$. Remplace $n$ par $(k+1)$ dans ce produit.`]]];
              },
              () => { // somme
                const a = rnd(2, 7);
                return [`S_n = n(n+${a})`, '', `S_{k+1} = (k+1)(k+${a + 1})`, [
                  [`S_{k+1} = (k+1)(k+${a})`, 'Le second $n$ n\'a pas été remplacé par $(k+1)$ : regarde l\'intérieur de la parenthèse.'],
                  [`S_{k+1} = k(k+${a + 1})`, 'Le premier $n$, en facteur, n\'a pas été remplacé par $(k+1)$.'],
                  [`S_{k+1} = k(k+${a}) + 1`, 'Tu as ajouté $1$ au résultat. C\'est le rang qui augmente de $1$ : on remplace $n$ par $(k+1)$ dans la formule.'],
                  [`S_k + 1 = (k+1)(k+${a + 1})`, '$S_k + 1$ est la somme de rang $k$, augmentée de $1$. Le rang s\'écrit dans l\'indice.']]];
              }])();
            return qcm({
              title: 'Écrire la propriété au rang suivant', skill: 'Énoncer ce que l\'on doit démontrer dans l\'hérédité',
              statement: `Pour tout entier $n \\ge 1$, on note $P(n)$ la propriété « $${d}$ ».\n\nQuelle est la propriété $P(k+1)$ ?`,
              bon: `$${bon}$`, faux: melange(faux).map(([t, e]) => [`$${t}$`, e]),
              hint1: 'Repère tous les $n$ de la propriété, y compris dans les indices et les exposants.', hint2: 'Remplace chacun d\'eux par $(k+1)$, avec les parenthèses.',
              solution: `On remplace **chaque** $n$ par $(k+1)$${/S_n/.test(d) ? `. La dernière parenthèse devient $(k + 1) + ${d.match(/\+(\d+)/)[1]}$, que l'on réduit` : ''}.\n\n$P(k+1)$ est donc la propriété « $${bon}$ ».`
            });
          },
          () => { // dominos numérotés
            const { m, ok } = cherche(() => ({ m: rnd(2, 6), ok: tire([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], rnd(2, 4)).sort((a, b) => a - b) }),
              ({ m: s, ok: l }) => { const a = l.filter((x) => x < s), b = l.filter((x) => x > s); return a.length && b.length && !l.includes(s) && !l.includes(s - 1) && a.length + b.length === l.length; });
            const N = ok.find((x) => x > m), avant = ok.filter((x) => x < m), W = 32, X = (i) => 14 + i * W;
            let s = L(0, 71, 326, 71, { c: C.encre, w: 1.5 });
            for (let i = 0; i < 10; i++) s += rect(X(i) - 5, 24, 10, 46, { fond: ok.includes(i) ? C.rouge : undefined, f: 0.6, c: ok.includes(i) ? C.rouge : C.encre, w: 1.5 }) + T(X(i), 88, i, { t: 14, c: ok.includes(i) ? C.rouge : C.encre });
            for (let i = m; i < 10; i++) s += ligne([[X(i), 18], [X(i) + 8, 9], [X(i) + W - 9, 9]], { c: C.vert, w: 1.8 }) + fleche([X(i) + W - 9, 9], [X(i) + W - 2, 20], { c: C.vert, w: 1.8 });
            const L0 = ok.map((x) => `$${x}$`), et = `${L0.slice(0, -1).join(', ')} et ${L0[L0.length - 1]}`;
            return exo({
              title: 'Dominos : les rangs assurés', skill: 'Comprendre le rôle de l\'initialisation et de l\'hérédité',
              statement: `On étudie une propriété $P(n)$, où $n$ est un entier naturel.\n• On a vérifié qu'elle est vraie aux rangs ${et} (dominos remplis).\n• On a démontré que, pour tout entier $k \\ge ${m}$, si $P(k)$ est vraie, alors $P(k+1)$ est vraie (flèches).${fig(`File de dominos numérotés de 0 à 9. Les dominos remplis sont ceux des rangs ${ok.join(', ')}. Une flèche relie chaque domino au suivant à partir du rang ${m} ; la dernière part du rang 9 vers la droite.`, s)}Quel est le plus petit entier $N$ tel que l'on soit sûr que $P(n)$ est vraie pour **tout** entier $n \\ge N$ ?`,
              answer: String(N),
              hint1: 'Une flèche ne sert que si elle part d\'un domino qui tombe.', hint2: `Les flèches commencent au rang $${m}$. Quel est le premier domino vérifié d'où part une flèche ?`,
              solution: `Les flèches commencent au rang $${m}$ : on ne peut rien déduire ${avant.length > 1 ? 'des rangs' : 'du rang'} ${avant.map((x) => `$${x}$`).join(' et ')}.\n\nLe premier rang vérifié d'où part une flèche est $${N}$. C'est l'initialisation. De proche en proche, $P(n)$ est vraie pour tout $n \\ge ${N}$.\n\nPour le rang $${N - 1}$, on ne sait rien. Donc $N = ${N}$.`,
              fautes: [
                { a: String(m), m: 'Les flèches partent bien de ce rang, mais a-t-on vérifié que $P(n)$ y est vraie ? Une flèche seule ne fait rien tomber.' },
                { a: avant.map(String), m: 'La propriété est vraie à ce rang, mais aucune flèche n\'en part : on ne peut rien en déduire pour le suivant.' },
                { a: ok.filter((x) => x > N).map(String).concat(String(N + 1)), m: 'À partir de ce rang, on est bien sûr. Mais peut-on commencer plus tôt ?' }].filter((f) => f.a.length)
            });
          },
          () => { // contre-exemple
            const t = cherche(() => {
              const type = rnd(0, 2), a = rnd(2, 9), b = rnd(2, 30), f = [(n) => n * n, (n) => 2 ** n, (n) => n * n * n][type], g = type === 2 ? (n) => a * n * n + b : (n) => a * n + b;
              let N = 0; while (N < 12 && f(N) < g(N)) N++;
              return { a, b, f, g, N, F: ['n^2', '2^n', 'n^3'][type], D: type === 2 ? `${a}n^2 + ${b}` : `${a}n + ${b}` };
            }, ({ a, b, f, g, N }) => N >= 3 && N <= 9 && f(N) !== g(N) && N !== a && N !== b);
            const { f, g, N } = t, p = prenom();
            return exo({
              title: 'Trouver un contre-exemple', skill: 'Réfuter une propriété « pour tout entier »',
              statement: `${p.nom} a calculé quelques valeurs et affirme : « pour tout entier naturel $n$, $${t.F} < ${t.D}$ ».\n\nC'est faux. Quel est le **plus petit** contre-exemple ?`, answer: String(N),
              hint1: 'Un contre-exemple est un entier $n$ pour lequel l\'inégalité est fausse. Calcule les deux membres pour $n = 0$, $1$, $2$…', hint2: 'Range tes calculs dans un tableau, et arrête-toi dès que le premier membre n\'est plus inférieur au second.',
              solution: `On compare les deux membres.\n\n| $n$ | $${t.F}$ | $${t.D}$ |\n|---|---|---|\n${[N - 2, N - 1, N].map((n) => `| $${n}$ | $${nb(f(n))}$ | $${nb(g(n))}$ |`).join('\n')}\n\nL'inégalité est vraie de $0$ à $${N - 1}$. Elle est fausse pour $n = ${N}$, car $${nb(f(N))} > ${nb(g(N))}$ : c'est le plus petit contre-exemple.`,
              fautes: [{ a: String(N - 1), m: 'Calcule les deux membres pour ce rang : l\'inégalité y est encore vraie.' },
                { a: [N + 1, N + 2, N + 3].map(String), m: 'L\'inégalité est bien fausse à ce rang, mais ce n\'est pas le plus petit contre-exemple.' },
                { a: String(f(N)), m: 'C\'est la valeur du premier membre. On demande l\'entier $n$.' }]
            });
          },
          () => { // rôle d'une ligne
            const [pt, ini, hr, but, ccl, def] = pick([
              () => { const q = rnd(2, 5), c = rnd(1, 4), d = rnd(1, 6), f = (e) => `${geo(c, q, e)} + ${d}`; return [`la suite définie par $u_0 = ${c + d}$ et $u_{n+1} = ${q}u_n - ${d * (q - 1)}$. On démontre par récurrence que $u_n = ${f('n')}$ pour tout $n \\in \\mathbb{N}$`, `$${f(0)} = ${c + d} = u_0$`, `$u_k = ${f('k')}$, pour un entier $k \\ge 0$ fixé`, `$u_{k+1} = ${f('k+1')}$`, `$u_n = ${f('n')}$, pour tout $n \\in \\mathbb{N}$`, `$u_{k+1} = ${q}u_k - ${d * (q - 1)}$`]; },
              () => { const [a, d] = pick([[1, 2], [1, 3], [2, 3], [1, 4]]), M = rnd(2, 5) * d, b = M - a * M / d, u = M - rnd(1, 4); return [`la suite définie par $u_0 = ${u}$ et $u_{n+1} = ${frac(a, d)}u_n + ${b}$. On démontre par récurrence que $u_n \\le ${M}$ pour tout $n \\in \\mathbb{N}$`, `$u_0 = ${u}$ et $${u} \\le ${M}$`, `$u_k \\le ${M}$, pour un entier $k \\ge 0$ fixé`, `$u_{k+1} \\le ${M}$`, `$u_n \\le ${M}$, pour tout $n \\in \\mathbb{N}$`, `$u_{k+1} = ${frac(a, d)}u_k + ${b}$`]; },
              () => { const a = rnd(1, 4), t = (e) => (a === 1 ? `${e}(${e}+1)` : `${a}${e}(${e}+1)`); return [`la somme $S_n = ${2 * a} + ${4 * a} + \\dots + ${2 * a}n$. On démontre par récurrence que $S_n = ${t('n')}$ pour tout $n \\ge 1$`, `$S_1 = ${2 * a}$ et $${a === 1 ? '' : `${a} \\times `}1 \\times 2 = ${2 * a}$`, `$S_k = ${t('k')}$, pour un entier $k \\ge 1$ fixé`, `$S_{k+1} = ${a === 1 ? '' : a}(k+1)(k+2)$`, `$S_n = ${t('n')}$, pour tout $n \\ge 1$`, `$S_{k+1} = S_k + ${2 * a}(k+1)$`]; }])();
            const R = [
              ['l\'initialisation', ini, 'L\'initialisation est un calcul au premier rang. Regarde le rang de cette ligne.', 'Cette ligne vérifie la propriété au **premier rang**.'],
              ['l\'hypothèse de récurrence', hr, 'L\'hypothèse de récurrence est la propriété elle-même, supposée vraie à un rang $k$ fixé.', 'C\'est la propriété supposée vraie à **un** rang $k$ fixé.'],
              ['le but de l\'hérédité', but, 'Le but de l\'hérédité, c\'est la propriété écrite au rang $k + 1$. Remplace $n$ par $k + 1$ dans la propriété, puis compare.', 'C\'est la propriété écrite au rang $k + 1$ : ce que l\'on doit démontrer dans l\'hérédité.'],
              ['la conclusion', ccl, 'La conclusion porte sur **tous** les rangs à la fois. Est-ce le cas ici ?', 'Cette ligne parle de **tous** les rangs : c\'est la conclusion de la récurrence.'],
              ['une donnée de l\'énoncé', def, 'Compare avec la définition de la suite ou de la somme : cette ligne s\'y trouve-t-elle ?', 'C\'est la définition de la suite ou de la somme, écrite au rang $k$ : on s\'en sert, on ne la démontre pas.']];
            const i = rnd(0, 4), maj = (s) => s[0].toUpperCase() + s.slice(1);
            return qcm({
              title: 'Reconnaître une étape de la récurrence', skill: 'Identifier les étapes d\'une récurrence',
              statement: `On étudie ${pt}.\n\nVoici une ligne de la démonstration :\n\n${R[i][1]}.\n\nQuel est son rôle ?`,
              bon: maj(R[i][0]), faux: melange(R.filter((_, j) => j !== i)).map((r) => [maj(r[0]), r[2]]),
              hint1: 'À quel rang cette ligne est-elle écrite : le premier, $k$, $k + 1$, ou tous ?', hint2: 'Compare ensuite avec la propriété à démontrer et avec la définition donnée dans l\'énoncé.',
              solution: `${R[i][3]}\n\nSon rôle : ${R[i][0]}.`
            });
          },
          () => { // terme suivant d'une somme
            const [deb, t, bon, faux] = pick([
              () => { const a = rnd(2, 6), b = rnd(-1, 5, [0]); return [[1, 2, 3].map((n) => a * n + b), poly([a, b], 'n'), [a, a + b], [[a, b + 1], [a, b]]]; },
              () => [[1, 4, 9], 'n^2', [1, 2, 1], [[1, 0, 1], [1, 0, 0]]],
              () => { const a = rnd(2, 6); return [[1, 2, 3].map((n) => `${n} \\times ${n + a}`), `n(n+${a})`, [1, a + 2, a + 1], [[1, a, 1], [1, a, 0]]]; },
              () => { const b = pick([1, -1]); return [[1, 2, 3].map((n) => `${2 * n + b}^2`), `(2n ${plus(b)})^2`, [4, 4 * (2 + b), (2 + b) ** 2], [[4, 4 * b, 2], [4, 4 * b, 1]]]; }])();
            const K = (c) => repPoly(c).replace(/x/g, 'k');
            return exo({
              title: 'Terme à ajouter à une somme', skill: 'Passer du rang k au rang k + 1 dans une somme',
              statement: `Pour tout entier $n \\ge 1$, on pose $S_n = ${deb.join(' + ')} + \\dots + ${/^\d*n [+-]/.test(t) ? `(${t})` : t}$.\n\nQuelle expression faut-il ajouter à $S_k$ pour obtenir $S_{k+1}$ ?\n\n*Donner une expression développée et réduite, en fonction de $k$.*`,
              answer: K(bon), answerType: 'developpement',
              hint1: 'Le dernier terme de $S_k$ est celui de rang $k$. Quel est le rang du terme suivant ?', hint2: `Remplace $n$ par $(k+1)$ dans $${t}$, puis développe.`,
              solution: `On ajoute le terme de rang $k + 1$. On remplace $n$ par $(k+1)$ dans $${t}$ : on obtient $${t.replace(/n/g, '(k+1)')}$.\n\nEn développant : $S_{k+1} = S_k + ${poly(bon, 'k')}$.`,
              fautes: [{ a: K(faux[1]), m: 'C\'est le terme de rang $k$ : il est déjà compté dans $S_k$. Il faut ajouter le suivant.' },
                { a: K(faux[0]), m: 'Tu as ajouté $1$ au terme de rang $k$. C\'est le **rang** qui augmente de $1$ : remplace $n$ par $(k+1)$.' },
                { a: ['1', 'k+1'], m: 'Ce n\'est pas le rang que l\'on ajoute, mais le terme de rang $k + 1$ de la somme.' }]
            });
          }
        ],
        2: [
          () => { // poser l'hypothèse de récurrence
            const n0 = rnd(0, 3), M = rnd(3, 9), a = rnd(2, 6);
            const e2 = (n) => (/\+/.test(n) ? `(${n})` : n), p = pick([(n) => `$u_{${n}} \\le ${M}$`, (n) => `$${a}$ divise $${a + 1}^{${n}} - 1$`, (n) => `$u_{${n}} \\ge ${n}$`, (n) => `$S_{${n}} = ${e2(n)}^2$`]);
            const V = [
              [`Soit $k \\ge ${n0}$ un entier tel que ${p('k')}.`, true, 'On fixe un entier $k$ et on suppose la propriété vraie à ce rang.'],
              [`On suppose que ${p('k')} pour un certain entier $k \\ge ${n0}$.`, true, 'La propriété est supposée vraie à un seul rang, noté $k$.'],
              [`Soit $n \\ge ${n0}$ un entier fixé. On suppose que ${p('n')}.`, true, 'La lettre choisie ne compte pas : le rang $n$ est fixé, c\'est ce qui importe.']];
            const F = [
              [`On suppose que, pour tout entier $k \\ge ${n0}$, ${p('k')}.`, false, '« Pour tout » : on suppose alors toute la propriété à démontrer.'],
              [`On suppose que ${p('n')} quel que soit l'entier $n \\ge ${n0}$.`, false, '« Quel que soit » veut dire « pour tout » : on suppose ce qu\'il faut démontrer.'],
              [`Soit $k \\ge ${n0}$ un entier. On suppose que ${p('k+1')}.`, false, 'C\'est la propriété au rang $k + 1$ : on doit la démontrer, pas la supposer.'],
              [`On suppose que ${p(String(n0))}.`, false, 'C\'est la propriété au premier rang : on la vérifie, on ne la suppose pas.'],
              [`Soit $k \\ge ${n0}$ un entier. On a donc ${p('k')}.`, false, '« Donc » affirme la propriété sans raison. Il faut écrire qu\'on la suppose vraie.']];
            const v = rnd(1, 3);
            return multi({
              titre: 'Poser l\'hypothèse de récurrence', competence: 'Rédiger le début de l\'hérédité',
              sujet: `On veut démontrer par récurrence que, pour tout entier $n \\ge ${n0}$, ${p('n')}. L'initialisation est faite.`, question: 'Quelles phrases posent correctement l\'hypothèse de récurrence ?',
              propositions: melange([...tire(V, v), ...tire(F, rnd(v === 3 ? 1 : 2, 5 - v))]).map(([t, u, e]) => ({ t, v: u, p: e })),
              indice: 'L\'hypothèse porte sur combien de rangs ?', indice2: 'On fixe un seul rang, quelconque, et on suppose la propriété vraie à ce rang.'
            });
          },
          () => { // motif de carreaux
            // forme, carreaux ajoutés à chaque étape, plus petite et plus grande constante (la figure tient dans la page)
            const [nom, p, d0, d1] = pick([['col', 1, 0, 3], ['col', 2, -1, 3], ['col', 3, -2, 3], ['col', 4, -3, 0], ['lig', 1, 0, 3], ['lig', 2, -1, 2], ['lig', 3, -2, 0], ['lig', 4, -3, -2], ['pyr', 1, 0, 3], ['pyr', 2, -1, 1], ['pyr', 3, -2, -1], ['rec', 2, -1, 2]]), d = rnd(d0, d1);
            const l = (n) => p * n + d, U = nom === 'lig' ? 15 : 17; let s = '', x0 = 0;
            const c = (x, y, neuf) => rect(x, y, U, U, { fond: neuf ? C.orange : C.bleu, f: neuf ? 0.75 : 0.25, c: C.encre, w: 1.2 });
            const bas = nom === 'col' ? l(3) * U : 3 * U;
            for (let n = 1; n <= 3; n++) {
              let W = 0;
              for (let i = 1; i <= n; i++) for (let j = 0; j < l(i); j++) {
                let x, y;
                if (nom === 'col') { x = (i - 1) * U; y = bas - (j + 1) * U; W = n * U; }
                else if (nom === 'lig') { x = j * U; y = bas - (n - i + 1) * U; W = l(n) * U; }
                else if (nom === 'pyr') { x = (l(n) - l(i)) / 2 * U + j * U; y = bas - (n - i + 1) * U; W = l(n) * U; }
                else { const h = i, larg = n + l(1) - 1; x = (j < h ? i + l(1) - 2 : l(i) - 1 - j) * U; y = bas - (j < h ? j + 1 : h) * U; W = larg * U; } // équerre autour du rectangle précédent
                s += c(x0 + x, y, i === n);
              }
              s += T(x0 + W / 2, bas + 19, `n = ${n}`, { t: 14 }); x0 += W + 34;
            }
            const N = (n) => [...Array(n).keys()].reduce((u, i) => u + l(i + 1), 0), K = (z) => repPoly(z).replace(/x/g, 'k');
            const verifie = `Pour $k = 2$, cette relation donne $${2 * p + p + d}$ : c'est le nombre de carreaux ajoutés pour passer de $${N(2)}$ à $${N(3)}$.`;
            return exo({
              title: 'Un motif qui grandit', skill: 'Trouver une relation de récurrence sur une figure',
              statement: `Voici les étapes $1$, $2$ et $3$ d'un motif qui se poursuit de la même façon. À chaque étape, les nouveaux carreaux sont remplis d'une couleur plus vive.${fig(`Trois étapes d'un motif de carreaux. À l'étape 1 : ${N(1)} carreaux. À l'étape 2 : ${N(2)} carreaux, dont ${l(2)} nouveaux. À l'étape 3 : ${N(3)} carreaux, dont ${l(3)} nouveaux.`, s)}On note $c_n$ le nombre total de carreaux à l'étape $n$. Pour tout entier $k \\ge 1$, quelle expression, en fonction de $k$, faut-il ajouter à $c_k$ pour obtenir $c_{k+1}$ ?`,
              answer: K([p, p + d]), answerType: 'developpement',
              hint1: 'Compte les nouveaux carreaux à l\'étape $2$, puis à l\'étape $3$. De combien ce nombre augmente-t-il ?', hint2: 'Pour passer de l\'étape $1$ à l\'étape $2$, on a $k = 1$ : ton expression doit alors donner les nouveaux carreaux de l\'étape $2$.',
              solution: `Les nouveaux carreaux sont $${l(2)}$ à l'étape $2$, puis $${l(3)}$ à l'étape $3$ : ce nombre augmente de $${p}$ à chaque étape. À l'étape $n$, il y en a $${poly([p, d], 'n')}$.\n\nPour passer de l'étape $k$ à l'étape $k + 1$, on ajoute les carreaux de l'étape $k + 1$ :\n$$c_{k+1} = c_k + ${poly([p, p + d], 'k')}$$\n\n${verifie}`,
              fautes: [{ a: K([p, d]), m: 'C\'est le nombre de nouveaux carreaux de l\'étape $k$, déjà comptés dans $c_k$. On ajoute ceux de l\'étape suivante.' },
                { a: K([p, p + d + p]), m: 'Contrôle avec $k = 1$ : ton expression doit donner les carreaux ajoutés pour passer de l\'étape $1$ à l\'étape $2$.' },
                { a: [l(2), l(3), p].map(String), m: 'Le nombre de carreaux ajoutés change d\'une étape à l\'autre : la réponse doit dépendre de $k$.' }]
            });
          },
          () => { // encadrement de u_{k+1}
            const { F, f, m, M, sens, dit } = cherche(() => pick([
              () => { const a = rnd(2, 5), b = rnd(-6, 8, [0]), x = rnd(-3, 4), y = x + rnd(1, 5); return { F: poly([a, b], 'u_n'), f: (t) => a * t + b, m: x, M: y, sens: 1, dit: `$f(x) = ${poly([a, b])}$ est croissante, car $${a} > 0$` }; },
              () => { const a = rnd(1, 4), b = rnd(1, 9), x = rnd(-3, 4), y = x + rnd(1, 5); return { F: poly([-a, b], 'u_n'), f: (t) => b - a * t, m: x, M: y, sens: -1, dit: `$f(x) = ${poly([-a, b])}$ est décroissante, car $-${a} < 0$` }; },
              () => { const b = rnd(0, 9), [x, y] = tire([1, 2, 3, 4, 5, 6, 7], 2).sort((i, j) => i - j).map((t) => t * t - b); return { F: `\\sqrt{${poly([1, b], 'u_n')}}`, f: (t) => Math.sqrt(t + b), m: x, M: y, sens: 1, dit: `$f(x) = \\sqrt{${poly([1, b])}}$ est croissante` }; },
              () => { const c = pick([12, 24, 36, 60]), b = rnd(0, 2), dv = [1, 2, 3, 4, 6, 12].map((t) => t - b).filter((t) => t > 0), [x, y] = tire(dv, 2).sort((i, j) => i - j); return { F: `\\frac{${c}}{${poly([1, b], 'u_n')}}`, f: (t) => c / (t + b), m: x, M: y, sens: -1, dit: `$f(x) = \\dfrac{${c}}{${poly([1, b])}}$ est décroissante sur $]0 ; +\\infty[$` }; }])(),
            (t) => t.M - t.m <= 24 && t.m !== t.f(t.m) && t.M !== t.f(t.M) && !(t.f(t.m) === t.M && t.f(t.M) === t.m));
            const [c, d] = sens > 0 ? [f(m), f(M)] : [f(M), f(m)], I = (x, y) => `[${x};${y}]`;
            return exo({
              title: 'Transporter un encadrement au rang suivant', skill: 'Appliquer une fonction monotone à un encadrement',
              statement: `Une suite vérifie $u_{n+1} = ${F}$. Dans l'hérédité, on suppose que $${m} \\le u_k \\le ${M}$.\n\nQuel est l'encadrement le plus précis de $u_{k+1}$ que l'on peut en déduire ?\n\n*Écrire un intervalle : par exemple, $[2 ; 5]$ pour $2 \\le u_{k+1} \\le 5$.*`,
              answer: I(c, d), answerType: 'intervalle',
              hint1: 'La fonction qui donne $u_{k+1}$ à partir de $u_k$ est-elle croissante ou décroissante ?', hint2: 'Calcule les images des deux bornes, puis range-les : une fonction décroissante inverse l\'ordre.',
              solution: `La fonction ${dit}. Elle ${sens > 0 ? 'conserve' : 'inverse'} l'ordre.\n\nLes images des bornes sont $f(${m}) = ${nb(f(m))}$ et $f(${M}) = ${nb(f(M))}$.\n\nDonc $${nb(c)} \\le u_{k+1} \\le ${nb(d)}$ : $u_{k+1}$ est dans $[${nb(c)} ; ${nb(d)}]$.`,
              fautes: [{ a: I(m, M), m: 'C\'est l\'encadrement de $u_k$. Applique la relation de l\'énoncé à chaque borne pour obtenir celui de $u_{k+1}$.' },
                ...(sens < 0 ? [{ a: I(d, c), m: 'Les images des bornes sont justes, mais un intervalle s\'écrit avec la plus petite borne en premier.' }] : [])]
            });
          },
          () => { // négation d'une phrase
            const X = [['élève de la classe', 'a rendu son devoir', 'n\'a pas rendu son devoir', 'ont rendu leur devoir', 'élèves de la classe', 'un'], ['train de la journée', 'est arrivé en retard', 'n\'est pas arrivé en retard', 'sont arrivés en retard', 'trains de la journée', 'un'], ['lampe du couloir', 'fonctionne', 'ne fonctionne pas', 'fonctionnent', 'lampes du couloir', 'une'], ['page du dossier', 'est signée', 'n\'est pas signée', 'sont signées', 'pages du dossier', 'une']];
            const TOUT = 'La négation de « tous » commence par « au moins un » : une seule exception rend la phrase fausse.', EX = 'La négation de « au moins un » commence par « aucun » : il ne doit pas en rester un seul.', aucun = (x, np, u) => `Aucun${u.slice(2)} ${x} ${np.replace(' pas', '')}.`, MEME = 'Cette phrase et celle de départ peuvent être vraies en même temps : ce n\'est donc pas la négation.', DEUX = 'Cette phrase et celle de départ peuvent être fausses en même temps : ce n\'est donc pas la négation.';
            const a = rnd(-5, 9, [4]), v = pick(['u_n', 'v_n', 'w_n']);
            const [s, bon, faux, r] = pick([
              () => { const [x, p, np, ps, xs, u] = pick(X), to = u === 'une' ? 'Toutes' : 'Tous'; return [`${to} les ${xs} ${ps}.`, `Au moins ${u} ${x} ${np}.`, [[aucun(x, np, u), DEUX], [`Au moins ${u} ${x} ${p}.`, MEME], [`Exactement ${u} ${x} ${np}.`, DEUX]], TOUT]; },
              () => { const [x, p, np, ps, xs, u] = pick(X), to = u === 'une' ? 'Toutes' : 'Tous'; return [`Au moins ${u} ${x} ${p}.`, aucun(x, np, u), [[`Au moins ${u} ${x} ${np}.`, MEME], [`${to} les ${xs} ${ps}.`, MEME], [`Exactement ${u} ${x} ${p}.`, MEME]], EX]; },
              () => { const [op, no, au] = pick([['<', '\\ge', '>'], ['>', '\\le', '<'], ['\\ge', '<', '\\le']]); return [`Pour tout entier naturel $n$, $${v} ${op} ${a}$.`, `Il existe un entier naturel $n$ tel que $${v} ${no} ${a}$.`, [[`Pour tout entier naturel $n$, $${v} ${no} ${a}$.`, DEUX], [`Il existe un entier naturel $n$ tel que $${v} ${op} ${a}$.`, MEME], [`Pour tout entier naturel $n$, $${v} ${au} ${a}$.`, op === '\\ge' ? 'Le quantificateur n\'a pas changé, et les deux phrases sont vraies si tous les termes sont égaux au nombre cité.' : DEUX]], 'La négation de « pour tout » est « il existe », puis on nie l\'inégalité, sans oublier le cas d\'égalité.']; },
              () => [`Il existe un entier naturel $n$ tel que $${v} = ${a}$.`, `Pour tout entier naturel $n$, $${v} \\ne ${a}$.`, [[`Il existe un entier naturel $n$ tel que $${v} \\ne ${a}$.`, MEME], [`Pour tout entier naturel $n$, $${v} = ${a}$.`, MEME], [`Pour tout entier naturel $n$, $${v} < ${a}$.`, DEUX]], 'La négation de « il existe » est « pour tout », puis on nie l\'égalité.'],
              () => { const [A, nA, B, nB] = pick([['il pleut', 'il ne pleut pas', 'il fait froid', 'il ne fait pas froid'], ['$n$ est pair', '$n$ est impair', '$n > 10$', '$n \\le 10$'], ['$u_0 > 0$', '$u_0 \\le 0$', '$u_1 < 5$', '$u_1 \\ge 5$'], ['la porte est fermée', 'la porte est ouverte', 'la lumière est éteinte', 'la lumière est allumée']]), et = rnd(0, 1), c = (x, m, y) => { const t = `${x} ${m} ${y}.`; return t[0].toUpperCase() + t.slice(1); }, [o, n] = et ? ['et', 'ou'] : ['ou', 'et']; return [c(A, o, B), c(nA, n, nB), [[c(nA, o, nB), et ? DEUX : MEME], [c(A, n, B), MEME], [c(A, n, nB), MEME]], `La négation de « A ${o} B » est « non A ${n} non B » : on nie chaque partie, et « ${o} » devient « ${n} ».`]; }])();
            return qcm({
              title: 'Négation d\'une phrase', skill: 'Nier une phrase avec « pour tout », « il existe », « et », « ou »',
              statement: `On considère la phrase :\n\n« ${s} »\n\nQuelle est sa négation ?`, bon, faux,
              hint1: 'La négation est vraie exactement quand la phrase est fausse. Dans quels cas la phrase est-elle fausse ?', hint2: 'Pour chaque choix, cherche une situation où il serait vrai (ou faux) en même temps que la phrase : il est alors à écarter.',
              solution: `${r}\n\nLa négation est donc : « ${bon} »`
            });
          }
        ],
        3: [
          () => { // un seul défaut, ou aucun
            const D = {
              ok: ['Cette démonstration est correcte.', 'Reprends chaque étape : le premier rang, l\'hypothèse, puis le passage au rang $k + 1$. L\'une d\'elles ne va pas.', 'Le premier rang est vérifié. L\'hypothèse porte sur un seul rang $k$, et le calcul en déduit la propriété au rang $k + 1$. La démonstration est correcte.'],
              init: ['L\'initialisation est absente ou fausse.', 'Calcule toi-même ce que dit la propriété au rang $0$, puis compare avec le texte.'],
              tout: ['L\'hypothèse porte sur tous les rangs à la fois.', 'Relis la phrase qui ouvre l\'hérédité : parle-t-elle d\'un rang $k$ fixé, ou de tous les rangs ?', 'L\'hérédité commence par « pour tout entier naturel $k$ » : on suppose déjà ce que l\'on veut démontrer. Il fallait écrire « soit $k$ un entier naturel tel que… ».'],
              dit: ['La propriété au rang $k + 1$ est affirmée sans preuve.', 'Cherche le passage au rang $k + 1$ : quel calcul le précède ?', 'Le texte a seulement remplacé $k$ par $k + 1$ dans la formule, sans raison. Il fallait partir de la relation entre $u_{k+1}$ et $u_k$, puis utiliser l\'hypothèse.'],
              signe: ['Une inégalité garde son sens à tort.', 'Cherche les inégalités du texte : l\'une d\'elles est-elle multipliée par un nombre négatif ?'],
              ex: ['Seuls quelques rangs sont vérifiés.', 'Le texte étudie-t-il un rang $k$ quelconque ? Si oui, il va plus loin que quelques exemples.', 'Le texte calcule quelques termes, mais rien ne prouve que la propriété passe d\'un rang quelconque au suivant : l\'hérédité manque.']
            };
            const c = pick(['ok', 'init', 'tout', 'dit', 'signe', 'ex', 'init']), I = '**Initialisation.** ', H = '**Hérédité.** ', Z = '\n\n**Conclusion.** Par récurrence, ', NAT = 'pour tout $n \\in \\mathbb{N}$';
            let but, txte, sol = D[c][2];
            if (c === 'init' || (c === 'ok' && rnd(0, 1))) {
              const faux0 = c === 'init' && rnd(0, 1), { d, t, e } = cherche(() => ({ d: rnd(3, 7), t: rnd(1, 2), e: rnd(1, 20) }), (z) => (c === 'ok' ? (z.e + 1) % z.d === 0 : (z.e + 1) % z.d !== 0 && (z.e % z.d === 0) === !!faux0)), a = d * t + 1;
              but = `${NAT}, $${a}^n + ${e}$ est divisible par $${d}$`;
              txte = `${c === 'ok' ? `${I}$${a}^0 + ${e} = ${1 + e} = ${d} \\times ${(1 + e) / d}$ : c'est vrai au rang $0$.\n\n` : faux0 ? `${I}Au rang $0$, on obtient $${e}$, et $${e} = ${d} \\times ${e / d}$ : c'est vrai au rang $0$.\n\n` : ''}${H}Soit $k$ un entier naturel tel que $${a}^k + ${e} = ${d}m$, avec $m$ entier. Alors $${a}^{k+1} + ${e} = ${a}(${d}m - ${e}) + ${e} = ${d}(${a}m - ${e * t})$ : c'est un multiple de $${d}$.${Z}${but}.`;
              sol = sol || `Au rang $0$, $${a}^0 = 1$, donc le nombre est $1 + ${e} = ${1 + e}$ : il n'est pas divisible par $${d}$. ${faux0 ? 'Le texte a compté $0$ pour la puissance.' : 'Le texte n\'a pas vérifié ce rang.'}\n\nL'hérédité est juste, mais elle ne suffit pas : aucun « premier domino » ne tombe.`;
            } else if (c === 'dit') {
              const q = rnd(2, 5), s = rnd(2, 5), l = rnd(1, 6), f = (e) => `${geo(s, q, e)} + ${l}`;
              but = `la suite définie par $u_0 = ${s + l}$ et $u_{n+1} = ${q}u_n - ${l * (q - 1)}$ vérifie $u_n = ${f('n')}$ ${NAT}`;
              txte = `${I}$${f('0')} = ${s + l} = u_0$ : c'est vrai au rang $0$.\n\n${H}Soit $k$ un entier naturel tel que $u_k = ${f('k')}$. Au rang $k + 1$, on a donc $u_{k+1} = ${f('k+1')}$ : c'est la formule attendue.${Z}la formule est vraie ${NAT}.`;
            } else if (c === 'signe') {
              const { a, b, M, u } = cherche(() => ({ a: rnd(1, 3), b: rnd(2, 12), M: rnd(3, 9), u: rnd(0, 4) }), (z) => z.u < z.M && z.b - z.a * z.M <= z.M && z.b - z.a * z.u > z.M), A = a === 1 ? '' : a;
              but = `la suite définie par $u_0 = ${u}$ et $u_{n+1} = -${A}u_n + ${b}$ vérifie $u_n \\le ${M}$ ${NAT}`;
              txte = `${I}$u_0 = ${u}$ et $${u} \\le ${M}$ : c'est vrai au rang $0$.\n\n${H}Soit $k$ un entier naturel tel que $u_k \\le ${M}$. On multiplie par $-${a}$ : $-${A}u_k \\le -${a * M}$. On ajoute $${b}$ : $u_{k+1} \\le ${b - a * M}$, et $${b - a * M} \\le ${M}$.${Z}$u_n \\le ${M}$ ${NAT}.`;
              sol = `On multiplie par $-${a}$, qui est négatif : le sens de l'inégalité doit changer. De $u_k \\le ${M}$, on tire $-${A}u_k \\ge -${a * M}$, et non $\\le$.\n\nLa propriété est d'ailleurs fausse : $u_1 = ${b - a * u}$ dépasse $${M}$.`;
            } else {
              const M = rnd(5, 12), j = rnd(1, 3), u = M - 8 * j, b = fr(M, 2);
              but = `la suite définie par $u_0 = ${u}$ et $u_{n+1} = ${frac(1, 2)}u_n + ${b}$ vérifie $u_n \\le ${M}$ ${NAT}`;
              txte = `${I}$u_0 = ${u}$ et $${u} \\le ${M}$ : c'est vrai au rang $0$.\n\n${H}${c === 'ex' ? `On calcule $u_1 = ${M - 4 * j}$, $u_2 = ${M - 2 * j}$ et $u_3 = ${M - j}$ : ces termes ne dépassent pas $${M}$. La propriété se transmet donc d'un rang au suivant.` : `${c === 'tout' ? `On suppose que, pour tout entier naturel $k$, $u_k \\le ${M}$` : `Soit $k$ un entier naturel tel que $u_k \\le ${M}$`}. Alors $${frac(1, 2)}u_k \\le ${fr(M, 2)}$, donc $u_{k+1} \\le ${fr(M, 2)} + ${b}$, c'est-à-dire $u_{k+1} \\le ${M}$.`}${Z}$u_n \\le ${M}$ ${NAT}.`;
            }
            const autres = melange(Object.keys(D).filter((z) => z !== c && z !== 'ok' && !(c === 'ex' && z === 'dit')));
            return qcm({
              title: 'Juger une démonstration par récurrence', skill: 'Repérer une erreur de rédaction ou de logique',
              statement: `On veut démontrer que ${but}. Voici le texte d'un élève.\n\n${txte}\n\nQue penser de ce texte ?`,
              bon: D[c][0], faux: (c === 'ok' ? autres : ['ok', ...autres]).slice(0, 3).map((z) => [D[z][0], D[z][1]]),
              hint1: 'Contrôle dans l\'ordre : le premier rang, la phrase qui pose l\'hypothèse, puis chaque passage du calcul.', hint2: 'Refais le calcul au rang $0$. Puis cherche si l\'hypothèse porte sur un seul rang $k$, et comment on arrive au rang $k + 1$.',
              solution: sol
            });
          },
          () => { // f(M) <= M ou non
            const { p, d, l, P } = cherche(() => { const [n, e] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 1], [3, 1]]); return { p: n, d: e, l: rnd(1, 4) * e, P: melange(tire([-4, -3, -2, -1, 0, 1, 2, 3, 4], 4).map((z, i) => [i < 2 ? '\\le' : '\\ge', z])) }; },
              (z) => { const v = z.P.filter(([s, x]) => (s === '\\le') === ((z.p < z.d ? x : -x) >= 0) || x === 0).length; return v > 0 && v < 4; });
            const b = l * (d - p) / d, f = (x) => fr(p * x + b * d, d), F = `${d === 1 ? p : frac(p, d)}u_n ${plus(b)}`;
            return multi({
              titre: 'Quelles propriétés sont héréditaires ?', competence: 'Démontrer ou réfuter une hérédité',
              sujet: `Une suite vérifie $u_{n+1} = ${F}$ pour tout $n \\in \\mathbb{N}$, mais on ne connaît pas $u_0$.\n\nUne propriété est **héréditaire** quand, pour tout $k$, si elle est vraie au rang $k$, alors elle est vraie au rang $k + 1$.`, question: 'Quelles propriétés sont héréditaires, quel que soit $u_0$ ?',
              propositions: P.map(([s, x]) => {
                const M = l + x, y = (p * M + b * d) / d, v = s === '\\le' ? y <= M : y >= M, i = s === '\\le' ? '>' : '<';
                return { t: `« $u_n ${s} ${M}$ »`, v, p: v ? `Si $u_k ${s} ${M}$, alors $u_{k+1} ${s} ${f(M)}$${y === M ? '' : `, et $${f(M)} ${s} ${M}$`}. Elle passe donc au rang suivant.` : `Si $u_k = ${M}$, elle est vraie au rang $k$. Mais $u_{k+1} = ${f(M)} ${i} ${M}$ : elle est fausse au rang suivant.` };
              }),
              indice: 'La fonction qui donne $u_{n+1}$ est croissante. Que devient chaque borne au rang suivant ?', indice2: 'Calcule l\'image de la borne $M$. Pour « $u_n \\le M$ », cette image doit être inférieure ou égale à $M$.'
            });
          },
          () => { // courbe de f et droite y = x
            const { l, u, k } = cherche(() => ({ l: rnd(2, 6), u: rnd(0, 8), k: rnd(0, 3) }), (z) => Math.abs(z.l - z.u) >= 2), al = [0.25, 0.5, 0.75][k], f = k < 3 ? (x) => al * x + l * (1 - al) : (x) => Math.sqrt(l * l + (l - 1) * (x - l)), inc = u < l;
            const [a, z] = inc ? [u, l] : [l, u], c = (sens, x, y) => `$${x} \\le ${sens ? 'u_n \\le u_{n+1}' : 'u_{n+1} \\le u_n'} \\le ${y}$`, S = 'Compare $u_0$ et $u_1 = f(u_0)$ : au-dessus de l\'abscisse $u_0$, la courbe est-elle au-dessus ou au-dessous de la droite ?', B = 'Applique $f$ une fois de plus : $u_2$ reste-t-il du bon côté de $u_1$ ? Cherche une borne que $f$ laisse fixe.';
            return qcm({
              title: 'Encadrement lu sur un graphique', skill: 'Conjecturer le sens de variation et une borne à démontrer',
              statement: `La courbe représente une fonction $f$, croissante sur $[0 ; 8]$. Elle coupe la droite d'équation $y = x$, en pointillés, au point d'abscisse $${l}$.${repere({ x: [0, 8], y: [0, 8], pasX: 1, pasY: 1, courbes: [{ f, nom: 'f', c: C.bleu, de: 0, a: 8 }], plus: ({ X, Y }) => L(X(0), Y(0), X(8), Y(8), { c: C.orange, w: 1.8, d: '6 5' }), dit: `Repère gradué de 0 à 8 sur les deux axes. Courbe croissante d'une fonction f et, en pointillés, droite d'équation y = x. Elles se coupent au point (${l} ; ${l}). Avant l'abscisse ${l}, la courbe est au-dessus de la droite ; après, elle est au-dessous.` })}La suite est définie par $u_0 = ${u}$ et $u_{n+1} = f(u_n)$. Quel encadrement peut-on démontrer par récurrence, pour tout $n \\in \\mathbb{N}$ ?`,
              bon: c(inc, a, z), faux: [[c(!inc, a, z), S], inc ? [c(true, u, 'u_1'), B] : [c(false, 'u_1', u), B], inc ? [c(false, u, 'u_1'), S] : [c(true, 'u_1', u), S]],
              hint1: 'Lis $u_1 = f(u_0)$ sur le graphique, puis compare avec $u_0$.', hint2: 'Une borne se transmet si $f$ la laisse fixe. Pour quel nombre $x$ a-t-on $f(x) = x$ ?',
              solution: `**Sens de variation.** À l'abscisse $${u}$, la courbe est ${inc ? 'au-dessus' : 'au-dessous'} de la droite : $u_1 ${inc ? '>' : '<'} u_0$.\n\n**Borne.** $f(${l}) = ${l}$. Si on a $${a} \\le ${inc ? 'u_k \\le u_{k+1}' : 'u_{k+1} \\le u_k'} \\le ${z}$ au rang $k$, on applique $f$, qui est croissante :\n$$f(${a}) \\le ${inc ? 'u_{k+1} \\le u_{k+2}' : 'u_{k+2} \\le u_{k+1}'} \\le f(${z})$$\n\n${inc ? `Or $f(${u}) = u_1 \\ge ${u}$` : `Or $f(${u}) = u_1 \\le ${u}$`} et $f(${l}) = ${l}$ : l'encadrement est vrai au rang $k + 1$. La suite est ${inc ? 'croissante et majorée' : 'décroissante et minorée'} par $${l}$.`
            });
          },
          () => { // trois récurrences à remettre en ordre
            const [sujet, etapes, retenir, indice] = pick([
              () => { // divisibilité
                const d = rnd(3, 9), t = rnd(1, 2), a = d * t + 1, s = rnd(1, 2), c = d * s - 1;
                return [`$${d}$ divise $${a}^n + ${c}$`, [`Au rang $0$ : $${a}^0 + ${c} = ${c + 1} = ${d} \\times ${s}$.`, `Soit $k$ un entier naturel tel que $${a}^k + ${c} = ${d}m$, avec $m$ entier.`, `On isole la puissance : $${a}^k = ${d}m - ${c}$.`, `On multiplie par $${a}$ : $${a}^{k+1} = ${a * d}m - ${a * c}$.`, `On ajoute $${c}$ : $${a}^{k+1} + ${c} = ${a * d}m - ${(a - 1) * c} = ${d}(${a}m - ${t * c})$.`, `Donc $${d}$ divise aussi $${a}^{k+1} + ${c}$. Par récurrence, c'est vrai pour tout $n$.`],
                  'On isole la puissance dans l\'hypothèse, on la remplace au rang suivant, puis on met le diviseur en facteur.', 'Dans l\'hérédité, cherche d\'où sort la puissance de rang $k + 1$ : on la fabrique à partir de celle de rang $k$.'];
              },
              () => { // sens de variation
                const { p, d, b, u } = cherche(() => { const [n, e] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [2, 1], [3, 1]]); return { p: n, d: e, b: rnd(1, 9), u: e * rnd(1, 5) }; }, (z) => z.p * z.u / z.d + z.b !== z.u), A = d === 1 ? p : frac(p, d), v = p * u / d + b, i = v > u ? '\\le' : '\\ge';
                return [`la suite définie par $u_0 = ${u}$ et $u_{n+1} = ${A}u_n + ${b}$ vérifie $u_n ${i} u_{n+1}$`, [`$u_1 = ${A} \\times ${u} + ${b} = ${v}$, donc $u_0 ${i} u_1$.`, `Soit $k$ un entier naturel tel que $u_k ${i} u_{k+1}$.`, `On multiplie par $${A}$, qui est positif : $${A}u_k ${i} ${A}u_{k+1}$.`, `On ajoute $${b}$ aux deux membres.`, `On reconnaît $u_{k+1} ${i} u_{k+2}$ : c'est la propriété au rang $k + 1$.`, `Par récurrence, la suite est ${v > u ? 'croissante' : 'décroissante'}.`],
                  'On refait sur l\'inégalité, dans le même ordre, les opérations qui font passer de $u_n$ à $u_{n+1}$.', 'Dans l\'hérédité, on refait les opérations de la relation dans le même ordre.'];
              },
              () => { // somme de puissances
                const q = rnd(2, 6), Q = q === 2 ? (e) => `2^{${e}} - 1` : (e) => `\\dfrac{${q}^{${e}} - 1}{${q - 1}}`;
                return [`$S_n = 1 + ${q} + ${q}^2 + \\dots + ${q}^n$ est égale à $${Q('n+1')}$`, [`$S_0 = 1$ et $${q === 2 ? '2 - 1 = 1' : `\\dfrac{${q} - 1}{${q - 1}} = 1`}$ : la formule est vraie au rang $0$.`, `Soit $k$ un entier naturel tel que $S_k = ${Q('k+1')}$.`, `La somme suivante a un terme de plus : $S_{k+1} = S_k + ${q}^{k+1}$.`, `On remplace $S_k$ : $S_{k+1} = ${Q('k+1')} + ${q}^{k+1}$.`, `On regroupe les puissances : $S_{k+1} = ${Q('k+2')}$.`, 'Par récurrence, la formule est vraie pour tout $n$.'],
                  'Pour une somme, on ajoute le terme suivant, **puis** on utilise l\'hypothèse.', 'Dans l\'hérédité, on écrit d\'abord le terme ajouté, puis on remplace la somme de rang $k$.'];
              }])();
            return ordre({ titre: 'Reconstituer une récurrence', competence: 'Enchaîner les étapes d\'une récurrence', sujet: `On veut démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$, ${sujet}. On commence par l'initialisation.`, etapes, retenir, indice, redaction: true });
          }
        ],
        4: [
          () => { // trois situations à étapes
            const [s, N, R, h1, h2, sol, fautes] = pick([
              () => { // tour de Hanoï
                const n = rnd(5, 10), V = 2 ** n - 1; let g = L(0, 70, 320, 70, { c: C.encre, w: 2 });
                [55, 160, 265].forEach((x) => { g += L(x, 14, x, 70, { c: C.encre, w: 2 }); });
                [80, 60, 40, 20].forEach((w, i) => { g += rect(55 - w / 2, 57 - 13 * i, w, 12, { fond: C.bleu, f: 0.6, c: C.encre, w: 1.2 }); });
                return [`Une tour est formée de disques de tailles différentes, du plus grand en bas au plus petit en haut. On veut la déplacer sur une autre tige. On bouge un disque à la fois, et on ne pose jamais un disque sur un plus petit.${fig('Trois tiges verticales. Sur la première, quatre disques empilés, du plus large en bas au plus étroit en haut. Les deux autres tiges sont vides.', g)}Pour déplacer $n + 1$ disques, on déplace d'abord les $n$ plus petits sur la tige intermédiaire, puis le plus grand, puis de nouveau les $n$ plus petits par-dessus. On note $d_n$ le nombre de déplacements ainsi effectués pour $n$ disques, avec $d_1 = 1$.\n\nCombien de déplacements faut-il pour $${n}$ disques ?`, n, V,
                  'Écris $d_{n+1}$ en fonction de $d_n$ : combien de fois déplace-t-on la tour de $n$ disques ?', '$d_{n+1} = 2d_n + 1$. Calcule $d_2$, $d_3$, $d_4$ et compare-les aux puissances de $2$.',
                  `**Relation.** On déplace deux fois $n$ disques, et une fois le plus grand : $d_{n+1} = 2d_n + 1$.\n\n**Conjecture.** $1$ ; $3$ ; $7$ ; $15$ : on conjecture $d_n = 2^n - 1$.\n\n**Récurrence.** $2 - 1 = 1 = d_1$. Si $d_k = 2^k - 1$, alors $d_{k+1} = 2(2^k - 1) + 1 = 2^{k+1} - 1$. La formule est vraie pour tout $n \\ge 1$.\n\nPour $${n}$ disques, il faut $2^{${n}} - 1 = ${nb(V)}$ déplacements.`,
                  [[2 ** n, 'Contrôle ta formule avec un seul disque : combien de déplacements faut-il ?'], [2 ** (n - 1) - 1, 'C\'est le nombre de déplacements avec un disque de moins. Combien de fois applique-t-on la relation ?'], [2 ** (n - 1), 'As-tu oublié le déplacement du plus grand disque ? Il s\'ajoute à chaque étape.'], [2 * n - 1, 'Le nombre de déplacements n\'augmente pas de $2$ à chaque disque : on refait deux fois tout le travail précédent.']]];
              },
              () => { // cercles sécants deux à deux
                const n = rnd(6, 15), V = n * n - n + 2;
                return [`On trace des cercles dans le plan. Deux cercles se coupent toujours en deux points, et trois cercles ne passent jamais par un même point. On note $r_n$ le nombre de régions délimitées par $n$ cercles, en comptant l'extérieur. Un cercle en délimite $2$, et trois cercles en délimitent $8$.${fig('Trois cercles de même rayon, dont chacun coupe les deux autres en deux points. Ils délimitent 8 régions en comptant l\'extérieur.', cercle(70, 60, 48, { fond: C.bleu, f: 0.15, c: C.bleu, w: 2 }) + cercle(120, 60, 48, { fond: C.orange, f: 0.15, c: C.orange, w: 2 }) + cercle(95, 100, 48, { fond: C.vert, f: 0.15, c: C.vert, w: 2 }))}Quand on ajoute un cercle, il coupe les précédents. Ces points le partagent en arcs, et chaque arc coupe une région en deux.\n\nCombien de régions délimitent $${n}$ cercles ?`, n, V,
                  'On ajoute un cercle à $n$ cercles déjà tracés. En combien de points les coupe-t-il ?', 'Il y a $2n$ points, donc $2n$ arcs : $r_{n+1} = r_n + 2n$. Calcule les premiers termes.',
                  `**Relation.** Le nouveau cercle coupe chacun des $n$ autres en $2$ points. Ces $2n$ points le partagent en $2n$ arcs, et chaque arc ajoute une région : $r_{n+1} = r_n + 2n$.\n\n**Conjecture.** $2$ ; $4$ ; $8$ ; $14$ ; $22$ : on conjecture $r_n = n^2 - n + 2$.\n\n**Récurrence.** $1 - 1 + 2 = 2 = r_1$. Si $r_k = k^2 - k + 2$, alors $r_{k+1} = k^2 + k + 2 = (k+1)^2 - (k+1) + 2$. La formule est vraie pour tout $n \\ge 1$.\n\nPour $${n}$ cercles, on obtient $${n}^2 - ${n} + 2 = ${V}$ régions.`,
                  [[2 ** n, 'Les premiers cas, $2$, $4$, $8$, suggèrent des puissances de $2$. Avec $4$ cercles, ce n\'est déjà plus vrai : reviens au nombre d\'arcs ajoutés.'], [n * n + n + 2, 'Contrôle ta formule avec un seul cercle, puis avec trois : retrouves-tu les nombres de l\'énoncé ?'], [n * n - n, 'Contrôle ta formule avec un seul cercle : il délimite deux régions, l\'intérieur et l\'extérieur.']]];
              },
              () => { // tapis percé
                const n = rnd(3, 5), V = (8 ** n - 1) / 7, U = 18; let g = rect(0, 0, 9 * U, 9 * U, { fond: C.bleu, f: 0.45, c: C.encre, w: 1.5 });
                for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (i !== 1 || j !== 1) g += rect((3 * i + 1) * U, (3 * j + 1) * U, U, U, { fond: 'var(--bg-surface, #ffffff)', f: 1, c: C.encre, w: 1.2 });
                g += rect(3 * U, 3 * U, 3 * U, 3 * U, { fond: 'var(--bg-surface, #ffffff)', f: 1, c: C.encre, w: 1.2 });
                return [`On partage un carré en $9$ carrés égaux et on retire celui du centre : c'est l'étape $1$. Il reste $8$ carrés pleins. À chaque étape suivante, on fait de même dans **chaque** carré plein. On note $t_n$ le nombre total de trous à l'étape $n$. Voici l'étape $2$ : $t_1 = 1$ et $t_2 = 9$.${fig('Grand carré partagé en 9 carrés égaux. Celui du centre est retiré. Dans chacun des 8 autres, le petit carré du centre est retiré aussi. On compte 9 trous.', g)}Combien y a-t-il de trous à l'étape $${n}$ ?`, n, V,
                  'À l\'étape $n + 1$, chacun des $8$ carrés qui entourent le grand trou contient une copie de quoi ?', 'Chacun contient une copie de l\'étape $n$. Il faut y ajouter le grand trou central : $t_{n+1} = 8t_n + 1$.',
                  `**Relation.** L'étape $n + 1$ est formée de $8$ copies réduites de l'étape $n$, autour du grand trou central : $t_{n+1} = 8t_n + 1$.\n\n**Formule.** On peut démontrer par récurrence que $t_n = \\dfrac{8^n - 1}{7}$. En effet, $t_1 = 1$, et $8 \\times \\dfrac{8^k - 1}{7} + 1 = \\dfrac{8^{k+1} - 1}{7}$.\n\nÀ l'étape $${n}$, il y a $${nb(V)}$ trous.`,
                  [[8 ** (n - 1), 'Ce sont seulement les trous percés à la dernière étape. Les trous plus grands des étapes précédentes comptent aussi.'], [9 ** (n - 1), 'Le nombre de trous n\'est pas multiplié par $9$ à chaque étape : le grand trou central ne contient pas de copie.'], [(8 ** (n - 1) - 1) / 7, 'C\'est le nombre de trous à l\'étape précédente. Applique la relation une fois de plus.'], [(8 ** n - 8) / 7, 'N\'oublie pas le grand trou central, celui de la première étape.']]];
              }])();
            return exo({ title: 'Compter après plusieurs étapes', skill: 'Modéliser une situation par une relation de récurrence', statement: s, answer: String(R), hint1: h1, hint2: h2, solution: sol, fautes: fautes.map(([a, m]) => ({ a: String(a), m })) });
          },
          () => { // somme des termes, u(n+2) = u(n+1) + u(n)
            const [a, b] = tire([1, 2, 3, 4, 5, 6], 2), n = rnd(10, 18), u = [0, a, b]; for (let i = 3; i <= n + 2; i++) u.push(u[i - 1] + u[i - 2]);
            const S = [1, 2, 3, 4].map((k) => u.slice(1, k + 1).reduce((x, y) => x + y, 0));
            return exo({
              title: 'Somme des premiers termes, sans tout additionner', skill: 'Conjecturer une formule, puis la démontrer par récurrence',
              statement: `Une suite commence par $u_1 = ${a}$ et $u_2 = ${b}$. Ensuite, chaque terme est la somme des deux précédents. Pour $n \\ge 1$, on pose $S_n = u_1 + u_2 + \\dots + u_n$.\n\nUn programme affiche $u_{${n}} = ${nb(u[n])}$ et $u_{${n + 1}} = ${nb(u[n + 1])}$.\n\nCombien vaut $S_{${n}}$ ?`, answer: String(u[n + 2] - b),
              hint1: 'Calcule $u_3$, $u_4$, $u_5$, $u_6$, puis $S_1$, $S_2$, $S_3$ et $S_4$. Compare les deux listes.', hint2: `Compare $S_n$ et $u_{n+2}$ : leur différence est toujours la même.`,
              solution: `**Conjecture.** Les termes sont ${u.slice(1, 7).map((x) => `$${x}$`).join(' ; ')}. Les sommes sont ${S.map((x) => `$${x}$`).join(' ; ')}. On conjecture $S_n = u_{n+2} - ${b}$.\n\n**Initialisation.** $u_3 - ${b} = ${a + b} - ${b} = ${a} = S_1$.\n\n**Hérédité.** Si $S_k = u_{k+2} - ${b}$, alors $S_{k+1} = u_{k+2} - ${b} + u_{k+1}$. Or $u_{k+2} + u_{k+1} = u_{k+3}$, donc $S_{k+1} = u_{k+3} - ${b}$.\n\n**Calcul.** $u_{${n + 2}} = ${nb(u[n])} + ${nb(u[n + 1])} = ${nb(u[n + 2])}$, donc $S_{${n}} = ${nb(u[n + 2])} - ${b} = ${nb(u[n + 2] - b)}$.`,
              fautes: [{ a: String(u[n + 2]), m: 'C\'est la somme des deux termes affichés, donc le terme suivant de la suite. Teste ta formule sur $S_1$ et $S_2$ : est-elle juste ?' },
                { a: String(u[n + 2] - a), m: 'Contrôle ta formule sur $S_1$, puis sur $S_2$ : le nombre à soustraire est-il le bon ?' },
                { a: String(u[n + 1] - b), m: 'C\'est la somme de rang précédent. Contrôle les rangs de ta formule avec $S_1$ et $S_2$.' }]
            });
          },
          () => { // terme affine
            const { q, A, B, D } = cherche(() => ({ q: rnd(2, 4), A: rnd(1, 5), B: rnd(-4, 4, [0]), D: rnd(-5, 6, [0]) }), (z) => z.B - z.D * (z.q - 1) !== 0 &&  z.B !== z.D && z.A !== z.B), p = -B * (q - 1), r = B - D * (q - 1), u0 = A + D, u1 = q * u0 + r, u2 = q * u1 + p + r;
            const f = (e, v) => `${geo(A, q, e)} ${B < 0 ? '-' : '+'} ${Math.abs(B) === 1 ? '' : Math.abs(B)}${v} ${plus(D)}`, pn = `${p < 0 ? '-' : '+'} ${Math.abs(p) === 1 ? '' : Math.abs(p)}`;
            return exo({
              title: 'Formule explicite avec un terme en n', skill: 'Déterminer une formule explicite, puis la démontrer par récurrence',
              statement: `Une suite est définie par $u_0 = ${u0}$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = ${q}u_n ${pn}n ${plus(r)}$.\n\nOn peut démontrer par récurrence que $u_n = \\alpha \\times ${q}^n + \\beta n + \\gamma$, où $\\alpha$, $\\beta$ et $\\gamma$ sont des entiers. Les déterminer.\n\n*Saisir la réponse sous la forme $(\\alpha ; \\beta ; \\gamma)$, par exemple $(7 ; -9 ; 8)$.*`, answer: `(${A};${B};${D})`,
              hint1: 'Une formule vraie pour tout $n$ l\'est aux rangs $0$, $1$ et $2$. Calcule $u_1$ et $u_2$.', hint2: `$u_1 = ${u1}$ et $u_2 = ${u2}$. Écris les trois égalités, puis soustrais-les deux à deux pour éliminer $\\gamma$.`,
              solution: `**Trouver les nombres.** $u_1 = ${u1}$ et $u_2 = ${u2}$. La formule donne :\n$$\\begin{aligned} \\alpha + \\gamma &= ${u0} \\\\ ${q}\\alpha + \\beta + \\gamma &= ${u1} \\\\ ${q * q}\\alpha + 2\\beta + \\gamma &= ${u2} \\end{aligned}$$\n\nPar soustraction, $${q - 1 === 1 ? '' : q - 1}\\alpha + \\beta = ${u1 - u0}$ et $${q * q - q}\\alpha + \\beta = ${u2 - u1}$. On en tire $\\alpha = ${A}$, puis $\\beta = ${B}$ et $\\gamma = ${D}$.\n\n**Démontrer.** L'initialisation est faite au rang $0$. Si $u_k = ${f('k', 'k')}$, alors :\n$$\\begin{aligned} u_{k+1} &= ${q}u_k ${pn}k ${plus(r)} \\\\ &= ${f('k+1', 'k')} ${plus(B)} \\\\ &= ${f('k+1', '(k+1)')} \\end{aligned}$$\n\nLa formule est vraie pour tout $n$.`,
              fautes: [{ a: [`(${u0};${p};${r})`, `(${q};${p};${r})`], m: 'Tu as recopié les nombres de l\'énoncé. Teste ta formule aux rangs $0$, $1$ et $2$ : donne-t-elle $u_0$, $u_1$ et $u_2$ ?' },
                { a: [`(${A};${-B};${D})`, `(${A};${p};${D})`, `(${A};${p};${r})`], m: 'Contrôle ta formule au rang $1$, puis au rang $2$ : le terme en $n$ ne convient pas.' },
                { a: [`(${u0};${B};${D})`, `(${A};${B};${u0})`], m: 'Au rang $0$, $\\beta$ disparaît : c\'est la somme $\\alpha + \\gamma$ qui vaut $u_0$.' }]
            });
          },
          () => { // récurrence à deux termes
            const { s, t, A, B } = cherche(() => { const [x, y] = pick([[3, 2], [5, 2], [4, 3], [2, -1], [3, -1], [4, -1], [3, -2], [5, 3], [2, -3]]); return { s: x, t: y, A: rnd(-4, 5, [0]), B: rnd(-4, 5, [0]) }; }, (z) => z.A !== z.B && z.A + z.B !== z.A * z.s + z.B * z.t && Math.abs(z.A) + Math.abs(z.B) > 2);
            const u = [A + B, A * s + B * t], k1 = s + t, k2 = -s * t, T2 = par(t), rel = `${k1 === 1 ? '' : k1 === -1 ? '-' : k1}u_{n+1} ${k2 < 0 ? '-' : '+'} ${Math.abs(k2)}u_n`, rk = rel.replace('u_{n+1}', 'u_{k+1}').replace('u_n', 'u_k');
            return exo({
              title: 'Suite définie par ses deux termes précédents', skill: 'Trouver une formule, puis mener une récurrence sur deux rangs',
              statement: `Une suite vérifie $u_0 = ${u[0]}$, $u_1 = ${u[1]}$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+2} = ${rel}$.\n\nOn cherche une formule de la forme $u_n = \\alpha \\times ${s}^n + \\beta \\times ${T2}^n$. Déterminer $\\alpha$ et $\\beta$ pour qu'elle soit vraie aux rangs $0$ et $1$ : on peut alors la démontrer par récurrence.\n\n*Saisir la réponse sous la forme $(\\alpha ; \\beta)$, par exemple $(7 ; -9)$.*`, answer: `(${A};${B})`,
              hint1: 'Écris la formule au rang $0$, puis au rang $1$ : tu obtiens deux équations.', hint2: `$\\alpha + \\beta = ${u[0]}$ et $${s}\\alpha ${t < 0 ? '-' : '+'} ${Math.abs(t) === 1 ? '' : Math.abs(t)}\\beta = ${u[1]}$.`,
              solution: `**Rangs $0$ et $1$.** $\\alpha + \\beta = ${u[0]}$ et $${s}\\alpha ${t < 0 ? '-' : '+'} ${Math.abs(t) === 1 ? '' : Math.abs(t)}\\beta = ${u[1]}$. En remplaçant $\\beta$ par $${u[0]} - \\alpha$, on trouve $\\alpha = ${A}$, puis $\\beta = ${B}$.\n\n**Hérédité.** On suppose la formule vraie aux **deux** rangs $k$ et $k + 1$. Comme $${s}^2 = ${rk.replace(/u_\{k\+1\}/, k1 === 1 ? `${s}` : k1 === -1 ? `${s}` : ` \\times ${s}`).replace('u_k', '')}$ et $${T2}^2 = ${rk.replace(/u_\{k\+1\}/, Math.abs(k1) === 1 ? T2 : ` \\times ${T2}`).replace('u_k', '')}$, on obtient :\n$$u_{k+2} = ${rk} = ${A === 1 ? '' : A === -1 ? '-' : `${A} \\times `}${s}^{k+2} ${B < 0 ? '-' : '+'} ${Math.abs(B) === 1 ? '' : `${Math.abs(B)} \\times `}${T2}^{k+2}$$\n\nLa formule est vraie au rang $k + 2$, donc aux rangs $k + 1$ et $k + 2$. Par récurrence, elle est vraie pour tout $n$.`,
              fautes: [{ a: `(${u[0]};${u[1]})`, m: 'Tu as recopié $u_0$ et $u_1$. Au rang $0$, les deux puissances valent $1$ : que donne alors la formule ?' },
                { a: `(${B};${A})`, m: 'Contrôle ta formule au rang $1$ : chaque nombre est-il devant la bonne puissance ?' },
                { a: `(${k1};${k2})`, m: 'Ce sont les coefficients de la relation. Écris plutôt que la formule redonne $u_0$ et $u_1$.' }]
            });
          },
          () => { // reste de a^N par d, avec a^p = 1 + multiple de d
            const { a, p, d, q, r, R } = cherche(() => { const [x, y, z] = pick([[2, 3, 7], [2, 4, 15], [2, 4, 5], [3, 3, 13], [3, 3, 26], [3, 4, 10], [5, 3, 31], [2, 5, 31], [2, 6, 9], [4, 3, 21], [4, 3, 9], [10, 3, 37], [7, 4, 10], [7, 3, 19], [5, 4, 13], [3, 5, 11], [2, 6, 21]]), e = rnd(2, y - 1); return { a: x, p: y, d: z, q: rnd(8, 60), r: e, R: x ** e % z }; }, (z) => ![1, z.r, z.a, z.q].includes(z.R)), N = p * q + r, x = a ** r;
            return exo({
              title: 'Reste d\'une grande puissance', skill: 'Exploiter une divisibilité démontrée par récurrence',
              statement: `On a démontré par récurrence que, pour tout $n \\in \\mathbb{N}$, $${a}^{${p}n} - 1$ est divisible par $${d}$.\n\nEn déduire le reste de la division euclidienne de $${a}^{${N}}$ par $${d}$.`, answer: String(R),
              hint1: `Effectue la division euclidienne de l'exposant $${N}$ par $${p}$.`, hint2: `$${N} = ${p} \\times ${q} + ${r}$, donc $${a}^{${N}} = ${a}^{${p} \\times ${q}} \\times ${a}^${r}$. Quel est le reste du premier facteur ?`,
              solution: `**Exposant.** $${N} = ${p} \\times ${q} + ${r}$, donc $${a}^{${N}} = ${a}^{${p} \\times ${q}} \\times ${a}^${r}$.\n\n**Divisibilité.** Avec $n = ${q}$, il existe un entier $m$ tel que $${a}^{${p} \\times ${q}} = ${d}m + 1$.\n\n**Reste.** On multiplie par $${a}^${r} = ${nb(x)}$ : $${a}^{${N}} = ${d} \\times ${nb(x)}m + ${nb(x)}$. Le premier terme est un multiple de $${d}$.\n\n${x < d ? `Comme $0 \\le ${x} < ${d}$, le reste est $${R}$.` : `$${nb(x)} = ${d} \\times ${(x - R) / d} + ${R}$, avec $0 \\le ${R} < ${d}$ : le reste est $${R}$.`}`,
              fautes: [{ a: '1', m: `Ce serait juste pour un exposant multiple de $${p}$. Est-ce le cas de $${N}$ ?` },
                { a: String(r), m: `C'est le reste de la division de l'exposant par $${p}$. On cherche celui de la puissance.` },
                ...(x >= d ? [{ a: String(x), m: `Un reste doit être inférieur à $${d}$ : il faut encore diviser ce nombre.` }] : []),
                { a: String(a), m: `L'exposant n'est pas un multiple de $${p}$ plus $1$ : combien reste-t-il de facteurs $${a}$ ?` }]
            });
          }
        ]
      };
    }
  });
})();

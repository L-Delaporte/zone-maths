/** 6N6 (6e, fractions) : erreurs reconnues, ['fautes_' + id], et exercices propres au chapitre, ['familles_' + id]. Recalcul : scripts/tests/familles/6N6.js. */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenoms, nb, frac, pl, rep, exo, qcm, multi, tableau } = G.atelier;
  const { C, fig, rect, T, L, ligne, fleche, point } = G.atelierFigures;
  const range = (n) => [...Array(n).keys()];
  const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
  const somme = (l) => l.reduce((s, x) => s + x, 0);
  const teinte = (on) => ({ fond: on ? C.bleu : undefined, f: 0.45, w: 1.5 });
  const DEMI = '$\\dfrac{1}{2}$';
  const JUSTE = 'La valeur est juste. Écris-la maintenant avec **une seule** fraction.';
  /** « 1 3/4 » ou « 1 et 3/4 » pour 7/4 : sans les espaces, le correcteur lit 13/4 */
  const colle = (n, d) => new RegExp(`^\\s*${Math.floor(n / d)}\\s+(?:et\\s+)?${n % d}\\s*/\\s*${d}\\s*$`, 'i');
  /** Bonne valeur n/d, écrite comme un nombre mixte */
  const enMixte = (n, d, m = JUSTE) => n > d && n % d > 0 && { a: [`${Math.floor(n / d)} + ${n % d}/${d}`, colle(n, d)], m };

  /** Rectangle de 140 sur 56 partagé selon les poids p, sur une ligne ou deux ; on : rangs des parts coloriées */
  const decoupe = (x, y, { p, on, deux }) => {
    const m = deux ? p.length / 2 : p.length, S = deux ? m : somme(p); let u = 0;
    return p.map((v, i) => { if (i === m) u = 0; const l = 140 * v / S, s = rect(x + u, y + (i >= m ? 28 : 0), l, deux ? 28 : 56, teinte(on.includes(i))); u += l; return s; }).join('');
  };
  /** Lignes d'un cahier numérotées de 1 à 10 */
  const cahier = range(10).map((i) => L(0, 17 * i, 270, 17 * i, { c: C.gris, w: 1 }) + T(-14, 17 * i + 5, i + 1, { t: 14, c: C.gris })).join('');
  /** Saut de x à y (pixels) */
  const saut = (x, y, s) => ligne(range(13).map((i) => [x + (y - x) * i / 12, -6 - 20 * Math.sin(Math.PI * i / 12)]), { c: C.bleu, w: 1.8 }) + T((x + y) / 2, -32, s, { t: 13, c: C.bleu });

  const PARTAGES = [['Au goûter', 'enfants', 'une galette'], ['Au refuge', 'randonneurs', 'une crêpe'], ['Après le match', 'joueurs', 'une pizza'], ['Au pique-nique', 'cousins', 'un sandwich'],
    ['À la récréation', 'amis', 'une barre de céréales'], ['En arts plastiques', 'élèves', 'une plaque d\'argile']];

  /** [reste (0 partagé, 1 laissé, 2 un de plus), diviseurs de … à, énoncé (# divisé par @), réponse, mots du corrigé] */
  const RESTES = [
    [0, 3, 9, 'On verse # L de jus de pomme dans @ bidons, à parts égales. **Combien de litres y a-t-il dans chaque bidon ?**', 'Il y a # L de jus dans chaque bidon.', 'Le jus', 'L'],
    [0, 3, 9, 'On coupe un ruban de # m en @ morceaux de même longueur. **Combien de mètres mesure chaque morceau ?**', 'Chaque morceau mesure # m.', 'Le ruban', 'm'],
    [1, 5, 9, 'Une fleuriste a # roses. Elle prépare des bouquets de @ roses. **Combien de bouquets complets peut-elle faire ?**', 'Elle peut faire # bouquets complets.', 'bouquet', 'rose', 'un'],
    [1, 4, 9, 'Un jardinier a # salades à planter. Il fait des rangées de @ salades. **Combien de rangées complètes obtient-il ?**', 'Il obtient # rangées complètes.', 'rangée', 'salade', 'une'],
    [2, 4, 8, '# élèves traversent un lac en barque, tous en même temps. Une barque a @ places. **Combien de barques faut-il au minimum ?**', 'Il faut au minimum # barques.', 'barque', 'élève', 'une', 'sur la rive'],
    [2, 5, 9, 'On range # livres dans des cartons. Un carton contient au plus @ livres. **Combien de cartons faut-il au minimum ?**', 'Il faut au minimum # cartons.', 'carton', 'livre', 'un', 'sans carton']
  ];

  /** Mots de cinq lettres, groupés par anagrammes : deviner ne suffit pas */
  const MOTS = [['CARTE', 'TRACE', 'ECART'], ['SIGNE', 'SINGE'], ['CHIEN', 'NICHE', 'CHINE'], ['LOUPE', 'POULE'], ['MAIRE', 'AIMER'], ['MONDE', 'DEMON'], ['ECRAN', 'CRANE', 'NACRE', 'ANCRE'], ['CANOE', 'OCEAN']];
  /** a/b < c/d : même dénominateur, dénominateurs multiples ou même numérateur */
  const PAIRES = [[1, 5, 3, 5], [2, 7, 5, 7], [3, 8, 7, 8], [1, 4, 1, 2], [1, 3, 5, 6], [3, 8, 1, 2], [2, 3, 5, 6], [2, 5, 7, 10], [1, 3, 4, 9], [1, 5, 1, 3], [2, 7, 2, 5], [3, 8, 3, 5]];
  const pourquoi = ([a, b, c, d]) => (b === d ? `même dénominateur, et $${a} < ${c}$` : a === c ? 'même numérateur : le plus grand dénominateur donne les plus petites parts'
    : d % b ? `$${frac(c, d)} = ${frac(c * b / d, b)}$` : `$${frac(a, b)} = ${frac(a * d / b, d)}$`);

  Object.assign(G, {
    fautes_6N6(q, o) {
      const s = q.statement, F = o.fractions(s), [a, b] = F[0] || [], N = o.nombres(s), x = (n, d) => o.fraction(n, d), v = (y) => o.decimal(y);
      const symbole = '$<$ $>$ $=$'.split(' ');
      switch (q.title) {
        case 'La fraction comme quotient': case 'La fraction, un quotient': {
          const [k, r] = N; // k × ? = r
          return [{ a: x(k, r), m: `Vérifie en multipliant par $${k}$ : on ne retrouve pas $${r}$. Le nombre que l'on veut obtenir s'écrit en haut.` },
            { a: String(k * r), m: `Tu as multiplié $${k}$ par $${r}$. Ici, on connaît déjà le résultat de la multiplication : on cherche le nombre qui manque.` },
            r > k && { a: String(r - k), m: `C'est le nombre à **ajouter** à $${k}$ pour obtenir $${r}$. Ici, il faut **multiplier** $${k}$.` }, enMixte(r, k)].filter(Boolean);
        }
        case 'Vocabulaire : numérateur et dénominateur': return /son numérateur/.test(s)
          ? [{ a: String(b), m: 'Tu as donné le nombre du bas : il dit en combien de parts on coupe. Le numérateur compte les parts que l\'on prend.' }]
          : [{ a: String(a), m: 'Tu as donné le nombre du haut : il compte les parts que l\'on prend. Le dénominateur dit en combien de parts on coupe.' }];
        case 'Écriture décimale d\'une fraction': { const rang = ['dixième', 'centième', 'millième'][String(a).length - 1]; return [{ a: `${a},${b}`, m: `La virgule ne remplace pas la barre de fraction. La barre indique une division : celle de $${a}$ par $${b}$.` },
          { a: v(b / a), m: `Tu as divisé $${b}$ par $${a}$. On divise le nombre du haut par celui du bas.` }, Number(`0.${a}`) !== a / b && { a: `0,${a}`, m: `$0{,}${a}$, c'est $${a}$ ${pl(a, rang)}. Ici, l'unité est coupée en $${b}$ : ce ne sont pas des ${rang}s.` }].filter(Boolean); }
        case 'Comparer une fraction à 1': return [{ a: a === b ? symbole.slice(0, 2) : symbole[a < b ? 1 : 0], m: `Pour faire $1$, il faut $${b}$ parts. Combien le numérateur en donne-t-il ?` },
          { a: symbole[2], m: 'Une fraction est égale à $1$ quand son numérateur et son dénominateur sont le même nombre.' }];
        case 'Fraction d\'une figure coloriée': {
          const c = (s.match(/59, 130, 246/g) || []).length, n = (s.match(/<rect/g) || []).length;
          return [n - c > 1 && { a: x(c, n - c), m: 'Tu as comparé les parts coloriées aux autres. Le dénominateur compte **toutes** les parts de la figure.' }, { a: x(n - c, n), m: 'C\'est la fraction qui n\'est **pas** coloriée. Relis la question.' },
            { a: String(c), m: 'C\'est le nombre de parts coloriées. Il manque le nombre total de parts, en bas de la fraction.' }].filter(Boolean);
        }
        case 'Fraction d\'un partage': { const [n, c] = N; return [{ a: `${n}/${c}`, m: 'Tu as échangé le haut et le bas. En bas, on écrit en combien de parts on a tout partagé.' },
          { a: `${c}/${n - c}`, m: 'En bas, tu as mis les parts qui restent. Le dénominateur compte **toutes** les parts, prises ou non.' }, { a: `${n - c}/${n}`, m: 'C\'est la fraction qui **reste**. On demande celle qui a été prise.' }]; }
        case 'Fractions égales': case 'Compléter une égalité de fractions': {
          const haut = /\\frac\{(?:\\square|\\ldots)\}/.test(s), t = N[2], u = haut ? b : a, w = haut ? a : b, k = t / u; // u est devenu t, w devient ?
          return [{ a: String(w + t - u), m: `Tu as **ajouté** $${t - u}$ en haut et en bas. Pour garder une fraction égale, on **multiplie** les deux nombres par le même nombre.` },
            { a: String(k), m: `C'est le nombre par lequel on multiplie. Il reste à l'appliquer ${haut ? 'au numérateur' : 'au dénominateur'}, $${w}$.` },
            { a: String(w), m: `Tu as recopié $${w}$. Les parts ne sont plus de la même taille : il faut donc changer aussi ce nombre.` }];
        }
        case 'Repérer une fraction sur une demi-droite graduée': {
          const [n, d] = q.answer.split('/').map(Number), e = Math.floor(n / d), tout = x(n, 3 * d);
          return [{ a: tout, m: e && tout === x(n - e * d, d) ? 'Regarde en combien de parts est coupée **une** unité, de $0$ à $1$. Puis compte toutes les parts depuis l\'origine, $0$.'
            : 'Tu as compté les parts de $0$ à $3$. Le dénominateur est le nombre de parts dans **une** unité, de $0$ à $1$.' }, { a: String(n), m: 'Tu as compté les graduations depuis $0$. Combien vaut une seule graduation ?' },
            { a: x(n + 1, d), m: 'Tu as sans doute compté le trait du $0$. Compte plutôt les pas, d\'un trait au suivant.' }, e && { a: x(n - e * d, d), m: `Tu as compté à partir de $${e}$. L'abscisse se compte à partir de l'origine, $0$.` }, enMixte(n, d)].filter(Boolean);
        }
        case 'Lire une abscisse fractionnaire': return [{ a: '5/7', m: 'Tu as échangé le haut et le bas. En bas, on écrit en combien de parts l\'unité est partagée.' }, { a: '7,5', m: 'La virgule ne remplace pas la barre de fraction. $A$ est à $7$ pas de $0$ : que vaut un pas ?' },
          { a: '1/7', m: 'L\'unité est partagée en $5$, pas en $7$. Le nombre $7$ compte les pas depuis l\'origine.' }];
        case 'Nature du nombre représenté par une fraction': return [
          { a: 'Un nombre entier', m: `Le quotient n'est entier que si $${a}$ est dans la table de $${b}$. Cherche le reste de la division.` },
          { a: 'Un nombre décimal non entier', m: a % b ? `Pose la division de $${a}$ par $${b}$ et continue après la virgule. S'arrête-t-elle, ou les mêmes restes reviennent-ils ?` : `Pose la division de $${a}$ par $${b}$ : y a-t-il un reste ?` },
          { a: 'Un nombre non décimal', m: `Pose la division de $${a}$ par $${b}$ en entier. Elle finit par tomber juste, avec ou sans virgule.` }];
        case 'Simplifier une fraction': { const g = o.pgcd(a, b); return [{ a: `${a / g}/${b}`, m: 'Tu as divisé seulement le numérateur. On divise le haut **et** le bas par le même nombre.' }, { a: `${a}/${b / g}`, m: 'Tu as divisé seulement le dénominateur. On divise le haut **et** le bas par le même nombre.' }, enMixte(a / g, b / g)].filter(Boolean); }
        case 'Du nombre décimal à la fraction': { const [y, d] = N, c = Math.round(y * 100); return [{ a: String(c), m: `Avec $${c}$ en haut, il faudrait $100$ en bas. Ici, le dénominateur est $${d}$ : cherche une fraction égale.` },
          c % 10 === 0 && { a: String(c / 10), m: `Avec $${c / 10}$ en haut, il faudrait $10$ en bas. Ici, le dénominateur est $${d}$ : cherche une fraction égale.` }].filter(Boolean); }
        case 'Arrondir un quotient non décimal': case 'Défi : Arrondir le quotient d\'une fraction': case 'Arrondir le nombre π': {
          const y = b ? a / b : Math.PI, p = /au millième/.test(s) ? 3 : /au centième/.test(s) ? 2 : 1, coupe = Math.floor(y * 10 ** p) / 10 ** p;
          return [coupe !== +y.toFixed(p) && { a: v(coupe), m: 'Tu as coupé le nombre à cet endroit. Regarde le chiffre suivant : à partir de $5$, on prend la valeur supérieure.' },
            ...[p - 1, p + 1].map((k) => ({ a: v(+y.toFixed(k)), m: `Tu as arrondi ${['à l\'unité', 'au dixième', 'au centième', 'au millième', 'au dix-millième'][k]}. Relis l'énoncé : quel rang demande-t-on ?` }))].filter(Boolean);
        }
        case 'Trouver l\'erreur : de la fraction au décimal': return [{ a: ['1', '2'], m: 'Cette ligne est juste : la fraction a été coupée en une partie entière et une fraction plus petite que $1$. Continue la lecture.' }];
        case 'Corriger l\'erreur : de la fraction au décimal': { const e = Math.floor(a / b), r = a - e * b; return [{ a: [`${e},${b}`, `${e},${r}`], m: `Ce qui suit la virgule ne se recopie pas : on le trouve en divisant $${r}$ par $${b}$.` }, { a: `${a},${b}`, m: 'La virgule ne remplace pas la barre de fraction, qui indique une division.' }]; }
        case 'Écrire une fraction sous forme de nombre mixte': {
          const e = Math.floor(a / b), r = a % b, m = (y, n, d) => `$${y} + \\frac{${n}}{${d}}$`;
          return [{ a: m(e + 1, r, b), m: `La partie entière est trop grande : $${e + 1}$ unités, c'est déjà $${(e + 1) * b}$ parts, et on n'en a que $${a}$.` },
            { a: m(e, b - r, b), m: 'La partie entière est juste. Mais tu as pris les parts qui **manquent** pour finir l\'unité suivante, et non celles qui restent.' },
            { a: m(r, e, b), m: 'Tu as échangé le quotient et le reste. Le quotient compte les unités entières ; le reste compte les parts en plus.' },
            { a: m(e - 1, r, b), m: 'La partie entière est trop petite : avec les parts qui restent, on peut encore former une unité.' }];
        }
        case 'Comparer deux fractions': {
          const [c, d] = F[1], rang = (z) => (z < 0 ? 0 : z > 0 ? 1 : 2);
          return symbole.map((t, i) => i !== rang(a * d - c * b) && { a: t, m: a === c ? 'Les numérateurs sont égaux : compare la taille des parts. Une unité coupée en plus de parts donne des parts plus petites.'
            : i === rang(a - c) ? 'C\'est l\'ordre des numérateurs, mais les parts n\'ont pas la même taille. Écris les deux fractions avec le même dénominateur.'
              : `Écris les deux fractions avec le dénominateur $${Math.max(b, d)}$, puis compare les numérateurs.` }).filter(Boolean);
        }
        case 'Encadrer une fraction entre deux entiers': return [{ a: String(Math.floor(a / b) + 1), m: 'C\'est l\'entier placé juste **après** la fraction. On demande le plus petit des deux.' },
          { a: String(a % b), m: `C'est le reste de la division de $${a}$ par $${b}$. Combien d'unités entières peut-on former avec $${a}$ parts ?` }, { a: v(a / b), m: 'C\'est la valeur de la fraction elle-même. On demande un nombre entier.' }];
        case 'Retrouver la longueur de l\'unité': { const y = N[N.length - 2]; return [{ a: v(y / a), m: 'Tu as trouvé la longueur d\'**une** part. L\'unité en contient plusieurs : regarde le dénominateur de l\'abscisse.' },
          { a: v(y * a / b), m: `Tu as pris $${frac(a, b)}$ de $${y}$ cm. Mais $${y}$ cm, c'est déjà $${frac(a, b)}$ de l'unité.` }, { a: v(y), m: `$${y}$ cm est la longueur OA. L'unité va de O au point d'abscisse $1$.` }]; }
        case 'Comparer une fraction à un entier': { const k = N[N.length - 1], d = N[N.length - 2], bas = /plus grand\*\*/.test(s); return [{ a: String(k * d), m: `Avec $${k * d}$ en haut, la fraction est **égale** à $${k}$. On la veut strictement plus ${bas ? 'petite' : 'grande'}.` },
          { a: String(k * d + (bas ? 1 : -1)), m: `Avec ce nombre, la fraction est plus ${bas ? 'grande' : 'petite'} que $${k}$. Regarde le sens du symbole.` }, { a: String(k + (bas ? -1 : 1)), m: `Tu as comparé le numérateur à $${k}$. C'est la **fraction** qu'il faut comparer à $${k}$ : écris $${k}$ avec le dénominateur $${d}$.` }]; }
        case 'Défi : intercaler une fraction': return [{ a: [String(a), String(a + 1)], m: `Le dénominateur a doublé : il est passé de $${b}$ à $${2 * b}$. Les numérateurs doivent donc changer aussi.` },
          { a: [String(2 * a), String(2 * a + 2)], m: 'Avec ce numérateur, la fraction est **égale** à l\'une des deux autres. On la veut strictement entre les deux.' }];
        case 'Défi : fraction et pourcentage': return [{ a: String(a), m: 'Tu as recopié le numérateur. Un pourcentage compte des parts sur $100$ : cherche une fraction égale.' },
          { a: String(a + 100 - b), m: 'Tu as **ajouté** le même nombre en haut et en bas. Pour garder une fraction égale, il faut multiplier.' }, { a: v(100 / b), m: 'C\'est le nombre qui fait passer le dénominateur à $100$. Il faut aussi multiplier le numérateur.' }];
        case 'Défi : du nombre mixte à la fraction': { const e = N[0]; return [{ a: x(e + a, b), m: `Tu as ajouté $${e}$ au numérateur. Mais une seule unité contient déjà $${b}$ parts de $${frac(1, b)}$.` },
          e > 1 && { a: x(e * a, b), m: `Tu as multiplié $${e}$ par la fraction. Le signe est un $+$ : écris d'abord $${e}$ sous la forme d'une fraction.` }, { a: String(e), m: `C'est la partie entière seule. Il reste à lui ajouter $${frac(a, b)}$.` },
          { a: x(a, b), m: `C'est la fraction seule. Il faut aussi compter la partie entière, $${e}$.` }, enMixte(e * b + a, b, `C'est le nombre de l'énoncé. On le veut avec **une seule** fraction : écris d'abord $${e}$ sous la forme d'une fraction.`)].filter(Boolean); }
        case 'Défi : la plus petite fraction': case 'Défi : la plus grande fraction': {
          const D = Math.max(...F.map((f) => f[1])), grand = /grande/.test(q.title), bout = (l) => (grand ? Math.max : Math.min)(...l), h = bout(F.map((f) => f[0]));
          return F.map(([n, d]) => n / d !== bout(F.map((f) => f[0] / f[1])) && { a: `${n}/${d}`, m: n === h
            ? `C'est le plus ${grand ? 'grand' : 'petit'} numérateur, mais les parts n'ont pas la même taille. Écris toutes les fractions avec le dénominateur $${D}$.`
            : `Écris toutes les fractions avec le même dénominateur, $${D}$ : on peut alors comparer les numérateurs.` }).filter(Boolean);
        }
        case 'Défi : Le plus grand nombre': return [{ a: ['7/3', '11/6'], m: 'Un grand numérateur ne suffit pas : les parts n\'ont pas la même taille. Écris tous les nombres en sixièmes.' },
          { a: '$2 + \\frac{1}{6}$', m: 'Ce nombre dépasse $2$ de très peu. Écris les autres sous la même forme, un entier plus une fraction.' }];
        default: return [];
      }
    },

    familles_6N6() {
      return {
        1: [
          () => {
            const [k, n] = pick([[1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [1, 6]]), un = (m) => Array(m).fill(1), f = `$${frac(k, n)}$`;
            const pris = tire(range(n), k), p = cherche(() => range(n).map(() => rnd(1, 4)), (l) => Math.abs(somme(pris.map((i) => l[i])) / somme(l) - k / n) > 0.1);
            const R = melange([
              { p: un(n), on: tire(range(n), k), deux: n % 2 === 0 && rnd(0, 1) === 1, dit: `${n} parts égales` },
              { p, on: pris, dit: `${n} parts de tailles différentes`, m: `Il y a bien $${n}$ parts, mais elles n'ont pas la même taille. On ne peut pas les compter.`, c: 'les parts ne sont pas égales' },
              { p: un(n + k), on: tire(range(n + k), k), dit: `${n + k} parts égales`, m: `Il y a $${k}$ ${pl(k, 'part coloriée', 'parts coloriées')} et $${n}$ non coloriées. Le dénominateur doit compter **toutes** les parts.`, c: `$${k}$ sur $${n + k}$, soit $${frac(k, n + k)}$` },
              { p: un(n), on: tire(range(n), n - k), dit: `${n} parts égales`, m: `Ici, ${f}, c'est la partie **non** coloriée. On cherche le rectangle où c'est la partie coloriée.`, c: `$${n - k}$ sur $${n}$, soit $${frac(n - k, n)}$` }
            ]).map((r, i) => Object.assign(r, { nom: `rectangle ${i + 1}` })), bon = `Le ${R.find((r) => !r.m).nom}`, autres = R.filter((r) => r.m);
            const F = fig(`Quatre rectangles de même taille. ${R.map((r) => `Le ${r.nom} a ${r.dit}, dont ${r.on.length} ${pl(r.on.length, 'coloriée', 'coloriées')}`).join('. ')}.`,
              R.map((r, i) => { const X = 164 * (i % 2), Y = 92 * (i >> 1); return T(X + 70, Y - 8, i + 1, { g: 700 }) + decoupe(X, Y, r); }).join(''));
            return qcm({
              title: 'Une figure bien partagée', skill: 'Représenter', statement: `Ces quatre rectangles ont la même taille.${F}**Dans lequel a-t-on colorié exactement ${f} ?**`,
              bon, faux: autres.map((r) => [`Le ${r.nom}`, r.m]),
              hint1: 'Une fraction compte des parts **égales**. Regarde d\'abord la taille des parts.', hint2: `Il faut $${n}$ parts égales **en tout**, coloriées ou non.`,
              solution: `${bon} est partagé en $${n}$ parts égales, et $${k}$ ${pl(k, 'est coloriée', 'sont coloriées')} : c'est bien ${f}.\n\nDans les autres :\n${autres.map((r) => `• le ${r.nom} : ${r.c}.`).join('\n')}`
            });
          },
          () => {
            const [b, m] = cherche(() => [rnd(3, 8, [7]), rnd(2, 3)], (t) => t[0] * t[1] <= 18), a = cherche(() => rnd((m - 1) * b + 1, m * b - 1), (y) => pgcd(y, b) === 1), r = a - (m - 1) * b;
            const F = fig(`${m} bandes de même longueur, chacune partagée en ${b} parts égales. Toutes sont entièrement coloriées, sauf la dernière : ${r} ${pl(r, 'part coloriée', 'parts coloriées')}.`,
              range(m).map((i) => range(b).map((j) => rect(240 * j / b, 40 * i, 240 / b, 30, teinte(i * b + j < a))).join('') + T(252, 40 * i + 20, '1 unité', { a: 'start', t: 13, c: C.gris })).join(''));
            return exo({
              title: 'Plus d\'une unité coloriée', skill: 'Représenter', statement: `Une bande entière représente **une unité**.${F}**Quelle fraction représente toute la partie coloriée ?** *Écrire une seule fraction.*`,
              answer: rep(a, b), hint1: 'En combien de parts égales **une seule** bande est-elle coupée ?', hint2: `Une part vaut $${frac(1, b)}$. Compte les parts coloriées de toutes les bandes.`,
              solution: `Une bande est coupée en $${b}$ parts égales : une part vaut $${frac(1, b)}$.\n\nOn compte les parts coloriées : $${[...Array(m - 1).fill(b), r].join(' + ')} = ${a}$.\n\nLa partie coloriée représente $${frac(a, b)}$. C'est plus grand que $1$, car on a colorié plus d'une bande.`,
              fautes: [{ a: rep(a, m * b), m: `Tu as compté les $${m * b}$ parts dessinées. Mais l'unité est **une seule** bande : en combien de parts est-elle coupée ?` },
                { a: rep(r, b), m: 'Tu as compté seulement la dernière bande. Les bandes entièrement coloriées comptent aussi.' }, { a: String(a), m: 'C\'est le nombre de parts coloriées. Une part ne vaut pas une unité : quelle fraction vaut-elle ?' }, enMixte(a, b)]
            });
          },
          () => {
            const [ou, gens, seul] = pick(PARTAGES), un = seul.replace(/^\S+ /, ''), des = un.replace(/^\S+/, '$&s'), [a, b] = cherche(() => [rnd(2, 9), rnd(3, 8)], ([i, j]) => pgcd(i, j) === 1 && i < 2 * j);
            return exo({
              title: 'La part de chacun', skill: 'Représenter', statement: `${ou}, $${b}$ ${gens} se partagent équitablement $${a}$ ${des} identiques.\n\n**Quelle fraction de ${un} chacun reçoit-il ?** *Écrire une seule fraction.*`,
              answer: rep(a, b), hint1: 'Un partage équitable, c\'est une division. Qu\'est-ce qu\'on partage ? En combien de parts ?', hint2: `Imagine que l'on coupe chaque ${un} en $${b}$ parts égales. Chacun en prend une dans chaque ${un}.`,
              solution: `On partage $${a}$ ${des} en $${b}$ parts égales : la part de chacun est le quotient de $${a}$ par $${b}$, soit $${frac(a, b)}$.\n\nOn peut le voir en coupant chaque ${un} en $${b}$ parts égales : chacun reçoit $${a}$ de ces parts.\n\nChacun reçoit $${frac(a, b)}$ de ${un}.\n\nContrôle : $${b} \\times ${frac(a, b)} = ${a}$.`,
              fautes: [{ a: rep(b, a), m: `Tu as échangé les deux nombres. On écrit en haut ce qu'on partage, les ${des}, et en bas le nombre de parts.` }, { a: rep(1, b), m: `C'est la part de chacun quand on partage ${seul}. Ici, il y en a $${a}$ à partager.` }, enMixte(a, b)].filter(Boolean)
            });
          }
        ],
        2: [
          () => { // guide-âne : n parts, n intervalles
            const n = rnd(3, 8), i = rnd(1, Math.min(3, 10 - n)), j = i + n, y = 17 * (i - 1), P = (k) => [40 + 24 * k, y + 17 * k], o = { c: C.bleu, g: 700, h: 1 };
            const dessin = (dit, s) => fig(`Dix lignes parallèles régulièrement espacées, numérotées de 1 à 10. L'extrémité A d'un segment est sur la ligne ${i}. ${dit}`, cahier + s + point(P(0), C.bleu) + T(28, y + 5, 'A', o));
            const F = dessin('La place de l\'extrémité B est à trouver.', L(40, y, 74, y + 24, { c: C.bleu, w: 3 }) + L(80, y + 28, 114, y + 52, { c: C.bleu, w: 3, d: '5 6' }));
            const fini = dessin(`L'extrémité B est sur la ligne ${j}. Les lignes coupent ce segment en ${n} parts égales.`, L(...P(0), ...P(n), { c: C.bleu, w: 3 }) + range(n - 1).map((k) => point(P(k + 1), C.rouge)).join('') + point(P(n), C.bleu) + T(P(n)[0] + 12, P(n)[1] + 5, 'B', o));
            return exo({
              title: 'Partager avec un guide-âne', skill: 'Représenter', statement: `Les lignes de ce cahier sont régulièrement espacées. On veut s'en servir pour partager un segment $[AB]$ en $${n}$ parts égales. On a posé $A$ sur la ligne $${i}$.${F}**Sur quelle ligne faut-il poser $B$ ?** *Écrire son numéro.*`,
              answer: String(j), hint1: 'Une part est le morceau du segment compris entre deux lignes voisines. Combien en faut-il ?', hint2: `De la ligne $${i}$ à la ligne $${i + 1}$, il y a une part. Continue jusqu'à $${n}$ parts.`,
              solution: `Pour avoir $${n}$ parts égales, il faut $${n}$ intervalles entre les lignes.\n\nOn part de la ligne $${i}$ et on avance de $${n}$ lignes : $${i} + ${n} = ${j}$. On pose donc $B$ sur la ligne $${j}$.${fini}Les lignes coupent alors $[AB]$ en $${n}$ parts égales.`,
              fautes: [{ a: String(j - 1), m: `Tu as sans doute compté $${n}$ **lignes**, celle de $A$ comprise. Ce sont les intervalles entre les lignes qui donnent les parts.` }, i > 1 && { a: String(n), m: 'Ce numéro conviendrait si $A$ était sur une ligne numérotée $0$. Regarde d\'où part le segment.' }].filter(Boolean)
            });
          },
          () => {
            const [a, b] = pick([[1, 2], [3, 2], [5, 2], [1, 4], [3, 4], [5, 4], [7, 4], [1, 5], [2, 5], [3, 5], [4, 5], [6, 5], [8, 5]]), f = frac(a, b), k = rnd(2, 6), j = rnd(2, 5), h = rnd(2, 4), e = Math.floor(a / b), n = rnd(2, 3);
            const cas = (v, l) => tire(l.filter(Boolean), v ? n : 5 - n).map(([t, p]) => ({ t: `$${f} = ${t}$`, v, p })), quotient = `$${a} \\div ${b} = ${nb(a / b)}$`;
            return cherche(() => multi({ titre: 'Des écritures du même nombre', competence: 'Raisonner', sujet: `Voici cinq égalités avec $${f}$ : certaines sont fausses.`, question: 'Quelles égalités sont vraies ?',
              propositions: [...cas(true, [[`${a} \\div ${b}`, 'La barre de fraction indique une division.'], [nb(a / b), `On divise : ${quotient}.`], [frac(k * a, k * b), `On a multiplié le numérateur et le dénominateur par $${k}$.`],
                e && [`${e} + ${frac(a - e * b, b)}`, `$${e}$, c'est $${frac(e * b, b)}$, et il reste $${frac(a - e * b, b)}$.`]]),
              ...cas(false, [[`${b} \\div ${a}`, 'On divise le nombre du haut par celui du bas, et non le contraire.'], [nb(a + b / 10), `La virgule ne remplace pas la barre : ${quotient}.`],
                [frac(a + j, b + j), `On a **ajouté** $${j}$ en haut et en bas : cela change le nombre.`], [frac(h * a, b), `Seul le numérateur a été multiplié : ce nombre est $${h}$ fois plus grand.`]])],
              indice: `$${f}$ est le résultat d'une division. Laquelle ?`, indice2: 'Une fraction ne change pas quand on **multiplie** le haut et le bas par le même nombre. Et quand on ajoute ?' }), (q) => q.answer !== 'ACD'); // ACD : l'exemple de la consigne
          },
          () => { // même numérateur, ou de part et d'autre d'un demi
            const [P, Q] = prenoms(2), objet = pick(['pizza', 'tarte', 'galette', 'pastèque']), plus = rnd(0, 1) === 1, meme = rnd(0, 2) > 0, mot = plus ? 'le plus' : 'le moins', [bon, autre] = plus ? [Q, P] : [P, Q];
            const [p, r, m, n] = meme ? cherche(() => { const y = rnd(2, 5); return [y, pick([5, 6, 8, 10, 12]), y, pick([3, 4, 5, 6, 8])]; }, (t) => t[0] < t[3] && t[3] < t[1]) // P : la plus petite fraction
              : pick([[1, 4, 4, 7], [2, 5, 4, 7], [2, 6, 5, 9], [3, 7, 5, 9], [3, 8, 7, 12], [4, 9, 7, 12]]); // mêmes restes, et les parts de P sont plus grandes
            const deux = melange([[P, p, r], [Q, m, n]]).map(([qui, x, y], i) => `${qui.nom} mange $${frac(x, y)}$ de la ${['première', 'deuxième'][i]}`), taille = `ses parts sont plus ${plus ? 'grandes' : 'petites'}.`, demi = 'Compare chaque fraction à la moitié';
            return qcm({
              title: 'Deux gourmands à départager', skill: 'Raisonner', statement: `Deux ${objet}s ont la même taille. ${deux.join(', ')}.\n\n**Qui en mange ${mot} ?**`,
              bon: `${bon.nom} : ${meme ? taille : `c'est ${plus ? 'plus' : 'moins'} de la moitié.`}`,
              faux: [meme ? [`${autre.nom} : $${plus ? r : n}$ est plus ${plus ? 'grand' : 'petit'} que $${plus ? n : r}$.`, 'Le dénominateur dit en combien de parts on coupe. Que devient la taille d\'une part quand on en coupe davantage ?']
                : [`${autre.nom} : ${taille}`, `La taille des parts ne suffit pas : les nombres de parts sont différents aussi. ${demi}.`],
              [`Personne : ${meme ? `$${p}$ parts d'un côté, $${p}$ parts de l'autre` : `il reste $${r - p}$ parts des deux côtés`}.`, 'Les parts n\'ont pas la même taille des deux côtés : les compter ne suffit pas.'],
              ['On ne peut pas savoir : les dénominateurs sont différents.', `On peut comparer sans dénominateur commun : regarde ${meme ? 'le nombre de parts, puis leur taille' : 'où se trouve la moitié'}.`]],
              hint1: meme ? 'Combien de parts chacun mange-t-il ? Compare ensuite la taille des parts.' : `${demi} : est-ce plus, ou moins ?`,
              hint2: meme ? `Imagine une ${objet} coupée en $${r}$, puis en $${n}$ : dans quel cas les parts sont-elles les plus grandes ?` : `Double chaque numérateur, puis compare avec le dénominateur : $2 \\times ${p}$ et $${r}$, puis $2 \\times ${m}$ et $${n}$.`,
              solution: `${meme ? `Les deux mangent $${p}$ parts. Mais plus on coupe de parts, plus elles sont petites : $${frac(1, r)} < ${frac(1, n)}$.\n\nDonc $${frac(p, r)} < ${frac(m, n)}$`
                : `$2 \\times ${p} = ${2 * p}$, plus petit que $${r}$ : $${frac(p, r)}$, c'est moins de la moitié.\n\n$2 \\times ${m} = ${2 * m}$, plus grand que $${n}$ : $${frac(m, n)}$, c'est plus de la moitié.\n\nDonc $${frac(p, r)} < \\dfrac{1}{2} < ${frac(m, n)}$`} : c'est ${bon.nom} qui en mange ${mot}.`
            });
          }
        ],
        3: [
          () => {
            const [b, N] = cherche(() => [rnd(3, 6), rnd(2, 3)], (t) => t[0] * t[1] <= 15), n = b * N, a = cherche(() => rnd(2, n - 1), (y) => pgcd(y, b) === 1), u = 290 / (n + 2);
            const F = fig(`Demi-droite graduée d'origine 0, aux graduations régulières. Le nombre ${N} est écrit sous la ${n}e graduation après 0. Le point A est sur la ${a}e graduation après 0. Aucun autre nombre n'est écrit.`,
              fleche([0, 0], [312, 0]) + range(n + 3).map((i) => L(u * i, -5, u * i, 5, { w: 1.4 })).join('') + T(0, 24, '0') + T(u * n, 24, N) + point([u * a, 0], C.rouge) + T(u * a, -13, 'A', { c: C.rouge, g: 700 }));
            return exo({
              title: 'Une demi-droite où le 1 est caché', skill: 'Représenter', statement: `Les graduations sont régulières, mais le nombre $1$ n'est pas écrit.${F}**Quelle est l'abscisse du point $A$ ?** *Donner la réponse sous la forme d'une seule fraction.*`,
              answer: rep(a, b), hint1: 'Cherche d\'abord où se trouve le nombre $1$.', hint2: `De $0$ à $${N}$, on avance de $${n}$ graduations. Combien y en a-t-il de $0$ à $1$ ?`,
              solution: `De $0$ à $${N}$, il y a $${n}$ intervalles. De $0$ à $1$, il y en a donc $${n} \\div ${N} = ${b}$ : un intervalle vaut $${frac(1, b)}$.\n\nLe point $A$ est à $${a}$ intervalles de $0$.\n\nL'abscisse de $A$ est $${frac(a, b)}$.`,
              fautes: [{ a: rep(a, n), m: `Tu as pris pour unité la longueur de $0$ à $${N}$. L'unité va de $0$ à $1$ : combien d'intervalles contient-elle ?` }, { a: String(a), m: 'Tu as compté les intervalles depuis $0$. Combien vaut un seul intervalle ?' }, enMixte(a, b)].filter(Boolean)
            });
          },
          () => { // fraction, quotient entier, ou quotient plus un
            const [cas, d1, d2, dit, conclut, lot, un, art, ou] = pick(RESTES), [n, d] = cherche(() => [rnd(13, 48), rnd(d1, d2)], ([i, j]) => i > 2 * j && pgcd(i, j) === 1), e = Math.floor(n / d), r = n % d;
            const met = (t, x) => t.replace('#', () => `$${x}$`).replace('@', () => `$${d}$`), reste = `$${r}$ ${pl(r, un)}`, entier = { a: rep(n, d), m: `C'est le quotient exact. Mais on compte des ${lot}s : la réponse est un nombre entier.` };
            const [reponse, corrige, fautes] = [
              () => [frac(n, d), `${lot} se partage jusqu'au bout, reste compris. La part exacte est le quotient $${n} \\div ${d} = ${frac(n, d)}$, c'est-à-dire $${e} + ${frac(r, d)}$.`,
                [{ a: String(e), m: `${lot} se partage jusqu'au bout. Avec ta réponse, il en resterait : la part exacte n'est pas un nombre entier.` }, { a: String(e + 1), m: `Avec ta réponse, il faudrait plus de $${n}$ ${un} en tout. Le quotient exact n'est pas entier.` },
                  { a: `${e},${r}`, m: 'Le reste ne s\'écrit pas derrière la virgule. Il faut encore le partager.' }, { a: colle(n, d), m: JUSTE }]],
              () => [e, `Il reste ${reste} : ce n'est pas assez pour ${art} ${lot} de plus.`, [{ a: String(e + 1), m: `Avec $${e + 1}$ ${lot}s, il faudrait $${(e + 1) * d}$ ${un}s. Il n'y en a que $${n}$.` }, entier]],
              () => [e + 1, `Avec $${e}$ ${lot}s, il resterait ${reste} ${ou}. Il faut donc ${art} ${lot} de plus : $${e} + 1 = ${e + 1}$.`, [{ a: String(e), m: `Vérifie : avec $${e}$ ${lot}s, il resterait encore ${reste} ${ou}.` }, entier]]
            ][cas]();
            return exo({
              title: 'Que faire du reste ?', skill: 'Raisonner', statement: `${met(dit, n)}\n\n*Donner la réponse exacte : un nombre entier ou une fraction.*`, answer: cas ? String(reponse) : rep(n, d), acceptedAnswers: cas ? [] : [`${e} + ${r}/${d}`], fautes,
              hint1: 'Pose la division avec reste. Puis imagine la situation : peut-on partager ce reste, doit-on le laisser, ou faut-il lui trouver une place ?', hint2: `$${n} = ${d} \\times ${e} + ${r}$. Que devient ici le reste, $${r}$ ?`,
              solution: `On divise : $${n} = ${d} \\times ${e} + ${r}$.\n\n${corrige}\n\n${met(conclut, reponse)}`
            });
          },
          () => {
            const groupe = pick(MOTS), mot = pick(groupe), envers = [...mot].reverse().join(''), P = pick(PAIRES), [a, b, c, d] = P, n = rnd(2, 4), x = pick([[1, 3], [1, 4], [2, 5], [3, 8], [2, 7], [4, 9]]), y = pick([[2, 3], [3, 4], [3, 5], [5, 8], [4, 7], [5, 9]]), z = pick([[5, 4], [6, 5], [4, 3], [3, 2], [9, 8], [7, 4]]);
            const mixte = (i, j) => `${n} + ${frac(i, j)}`, seule = (i, j) => frac(n * j + i, j), W = [[a, b], [c, d]], S = pick(W), V = [frac(...x), frac(...y), frac(...z), ...W.map((p) => (p === S ? seule : mixte)(...p))];
            const ordre = cherche(() => melange(range(5)), (l) => ![...groupe, envers].includes(l.map((i) => mot[i]).join(''))), echange = (i) => mot.slice(0, i) + mot[i + 1] + mot[i] + mot.slice(i + 2);
            return exo({
              title: 'Le mot caché', skill: 'Comparer', statement: `On range ces cinq nombres **du plus petit au plus grand**. Leurs lettres forment alors un mot.${tableau([ordre.map((i) => mot[i]), ordre.map((i) => `$${V[i]}$`)])}**Quel est ce mot ?**`,
              answer: mot, placeholder: 'Un mot de cinq lettres', hint1: 'Fais trois groupes : les nombres plus petits que $1$, ceux qui sont entre $1$ et $2$, et les plus grands.',
              hint2: `Dans le premier groupe, compare chaque fraction à ${DEMI}. Dans le dernier, écris $${seule(...S)}$ sous la forme d'un nombre mixte.`,
              solution: `**Plus petits que $1$ :** $${V[0]} < \\dfrac{1}{2} < ${V[1]}$.\n\n**Entre $1$ et $2$ :** $${V[2]}$.\n\n**Les plus grands :** $${seule(...S)} = ${mixte(...S)}$. Les deux nombres ont la même partie entière, $${n}$. On compare donc $${frac(a, b)}$ et $${frac(c, d)}$ (${pourquoi(P)}) : $${frac(a, b)} < ${frac(c, d)}$.\n\nDans l'ordre croissant : $${V.join('$ ; $')}$.\n\nLe mot est **${mot}**.`,
              fautes: [{ a: envers, m: 'Tu as rangé du plus grand au plus petit. Relis l\'énoncé.' }, { a: echange(3), m: 'Les trois premiers nombres sont bien rangés. Pour les deux derniers, écris-les tous les deux sous la forme d\'un nombre mixte.' },
                { a: echange(0), m: `Les trois plus grands sont bien rangés. Pour les deux plus petits, compare chacun à ${DEMI}.` },
                { a: groupe.filter((w) => ![mot, envers, echange(0), echange(3)].includes(w)), m: 'Ce mot existe, mais les nombres ne sont pas dans l\'ordre. Range-les un par un, du plus petit au plus grand.' }]
            });
          }
        ],
        4: [
          () => { // chaque coupe partage une pièce en deux moitiés ; la plus petite pièce : 1/D du carré, comptée 1 dans tailles
            const D = pick([8, 16, 16]), { P, on, tailles, prises } = cherche(() => {
              let P = [[0, 0, 4, 4]];
              for (let i = 0; i < 4; i++) {
                const [x, y, w, h] = pick(P), debout = w === h ? rnd(0, 1) : w > h;
                P = P.filter((p) => p[0] !== x || p[1] !== y).concat(debout ? [[x, y, w / 2, h], [x + w / 2, y, w / 2, h]] : [[x, y, w, h / 2], [x, y + h / 2, w, h / 2]]);
              }
              const tailles = P.map((p) => p[2] * p[3] * D / 16), on = tire(range(5), rnd(2, 3));
              return { P, on, tailles, prises: on.map((i) => tailles[i]) };
            }, (z) => Math.min(...z.tailles) === 1 && new Set(z.prises).size > 1 && somme(z.prises) % 2), n = somme(prises), plus = (l) => l.slice().sort((i, j) => j - i).join(' + ');
            const F = fig(`Carré de côté 4 découpé en 5 rectangles. ${P.map(([, , w, h], i) => `${w} sur ${h}${on.includes(i) ? ', colorié' : ''}`).join(' ; ')}.`, P.map((p, i) => rect(...p.map((v) => 40 * v), teinte(on.includes(i)))).join(''));
            return exo({
              title: 'Défi : un carré aux pièces inégales', skill: 'Raisonner', statement: `On a découpé un carré en cinq pièces. Chaque coupe a partagé une pièce en **deux moitiés**.${F}**Quelle fraction du carré est coloriée ?**`,
              answer: rep(n, D), hint1: 'Les pièces n\'ont pas la même taille : on ne peut pas les compter telles quelles. Quelle est la plus petite ?', hint2: `La plus petite pièce tient $${D}$ fois dans le carré. Combien de fois tient-elle dans chaque pièce coloriée ?`,
              solution: `On prend la plus petite pièce comme mesure, et on compte combien de fois elle tient dans chaque pièce.\n\nDans tout le carré : $${plus(tailles)} = ${D}$. La plus petite pièce vaut donc $${frac(1, D)}$ du carré.\n\nDans les pièces coloriées : $${plus(prises)} = ${n}$.\n\nLa partie coloriée représente $${frac(n, D)}$ du carré.`,
              fautes: [{ a: rep(on.length, 5), m: `Tu as compté les pièces : $${on.length}$ sur $5$. Mais elles n'ont pas la même taille, et une fraction compte des parts **égales**.` }, { a: rep(D - n, D), m: 'C\'est la fraction qui n\'est **pas** coloriée. Relis la question.' }]
            });
          },
          () => { // premier multiple entier d'une fraction à simplifier
            const [a, b, k] = cherche(() => [rnd(2, 7), rnd(3, 8), rnd(2, 4)], ([i, j, t]) => pgcd(i, j) === 1 && i !== t * j && t * j <= 20), n = k * a, d = k * b, M = Math.ceil(2 * a / b), X = (v) => 280 * v / M;
            const F = fig(`Demi-droite graduée de 0 à ${M}. Deux sauts de ${n}/${d} sont dessinés, l'un après l'autre, à partir de 0.`, fleche([0, 0], [300, 0]) + range(M + 1).map((i) => L(X(i), -6, X(i), 6) + T(X(i), 24, i)).join('') + [0, 1].map((i) => saut(X(i * a / b), X((i + 1) * a / b), `${n}/${d}`)).join(''));
            return exo({
              title: 'Défi : la puce et les nombres entiers', skill: 'Chercher', statement: `Une puce part de $0$ sur une demi-droite graduée. Chacun de ses sauts mesure $${frac(n, d)}$ d'unité.${F}**Au bout de combien de sauts tombe-t-elle pour la première fois sur un nombre entier ?**`,
              answer: String(b), hint1: 'Après chaque saut, écris où elle se trouve avec une fraction. Quand une fraction est-elle un nombre entier ?', hint2: `Simplifie d'abord la longueur d'un saut : $${frac(n, d)} = ${frac(a, b)}$.`,
              solution: `On simplifie : $${frac(n, d)} = ${frac(a, b)}$.\n\nLa puce passe par $${range(b - 1).map((i) => frac((i + 1) * a, b)).join('$, $')}$ : aucun de ces nombres n'est entier.\n\nAu saut suivant, elle est à $${b} \\times ${frac(a, b)} = ${a}$.\n\nElle tombe sur un nombre entier au bout de $${b}$ sauts, sur le nombre $${a}$.`,
              fautes: [{ a: String(d), m: 'À ce moment-là, elle est bien sur un nombre entier, mais ce n\'est pas la première fois. La longueur d\'un saut se simplifie.' }, { a: String(a), m: 'C\'est le nombre entier sur lequel elle tombe. On demande combien de sauts elle a faits.' }]
            });
          },
          () => { // la fraction la plus proche de 1 : celle à qui il manque le moins
            const manque = ([i, j]) => (j - i) / j, facile = rnd(0, 4) === 0, { l, E, tri } = cherche(() => { // E : la meilleure fraction pour chaque dénominateur
              const l = tire(range(8), 4).map((i) => i + 2).sort((i, j) => i - j), E = [0, 1, 2].map((i) => [l[i], l[i + 1]]);
              return { l, E, tri: E.slice().sort((i, j) => manque(i) - manque(j)) };
            }, (z) => { const [x, y] = z.tri; return x[1] - x[0] === 1 && manque(y) - manque(x) > 0.001 && (x === z.E[2]) === facile; }), [[a, b], ...autres] = tri, cartes = melange(l), [bas, , , haut] = l;
            const paires = range(4).flatMap((j) => range(j).map((i) => [l[i], l[j]])), mal = paires.filter(([i, j]) => i * b !== j * a), gros = mal.filter(([i, j]) => i * haut === j * l[2]), sur = gros.length === 1; // sur : cette valeur ne vient que des deux plus grandes cartes
            const F = fig(`Quatre cartes, avec les nombres ${cartes.join(', ')}.`, cartes.map((c, i) => rect(58 * i, 0, 44, 60, { fond: C.bleu, f: 0.12, c: C.bleu }) + T(58 * i + 22, 38, c, { t: 24, g: 700 })).join(''));
            return exo({
              title: 'Défi : des cartes pour approcher 1', skill: 'Chercher', statement: `On choisit deux de ces quatre cartes : une pour le numérateur, l'autre pour le dénominateur.${F}On veut une fraction **plus petite que $1$**.\n\n**Quelle est la plus grande que l'on peut former ?**`,
              answer: rep(a, b), hint1: 'Pour chaque fraction plus petite que $1$, cherche ce qu\'il lui manque pour faire $1$.', hint2: `À $${frac(bas, haut)}$, il manque $${frac(haut - bas, haut)}$. Il manque le moins quand il ne manque qu'une seule part, et que cette part est petite.`,
              solution: `Pour chaque dénominateur, on prend le plus grand numérateur possible. On regarde ce qu'il manque pour faire $1$ :\n${E.map(([i, j]) => `• à $${frac(i, j)}$, il manque $${frac(j - i, j)}$`).join(' ;\n')}.\n\nC'est à $${frac(a, b)}$ qu'il manque le moins : ${autres.map(([i, j]) => (j - i === 1 ? `$${frac(1, b)} < ${frac(1, j)}$` : `$${frac(1, b)} = ${frac(j - i, b * (j - i))} < ${frac(j - i, j)}$`)).join(' et ')}.\n\nLa plus grande fraction plus petite que $1$ est $${frac(a, b)}$.`,
              fautes: [sur && { a: rep(...gros[0]), m: 'Tu as pris les deux plus grandes cartes. Regarde ce qu\'il manque à cette fraction pour faire $1$, et compare avec les autres.' },
                { a: mal.filter((p) => !sur || p !== gros[0]).map((p) => rep(...p)), m: 'Une autre fraction est encore plus proche de $1$. Compare ce qu\'il manque à chacune pour faire $1$.' }, { a: paires.map(([i, j]) => rep(j, i)), m: 'Cette fraction est plus grande que $1$ : son numérateur dépasse son dénominateur.' }].filter(Boolean)
            });
          }
        ]
      };
    }
  });
})();

/**
 * 6N1 (6e, Nombres entiers et décimaux) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/6N1.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, nb, frac, pl, rep, exo, qcm, multi, programme } = G.atelier;
  const { C, droite, fig, rect, L } = G.atelierFigures;
  const net = (x) => Math.round(x * 1e6) / 1e6;
  /** Réponse à virgule, telle que l'élève la tape */
  const D = (x) => rep(net(x));
  const V = ' *Écrire la réponse avec une virgule.*';
  const RANG = { milliers: 3, centaines: 2, dizaines: 1, unités: 0, dixièmes: -1, centièmes: -2, millièmes: -3 };
  const NOM = { 10: 'dixième', 100: 'centième', 1000: 'millième' };
  /** Chiffre de x au rang p (0 : unités, -1 : dixièmes) */
  const chiffre = (x, p) => Math.floor(net(x * Math.pow(10, -p))) % 10;
  /** Garde le premier message quand deux erreurs donnent le même nombre */
  const cle = (x) => (/^\d+([,.]\d+)?$/.test(x) ? String(Number(String(x).replace(',', '.'))) : String(x));
  const uniques = (l, juste) => { const vu = new Set(juste === undefined ? [] : [cle(juste)]); return l.map((f) => ({ ...f, a: [].concat(f.a).filter((x) => { const k = cle(x); if (vu.has(k)) return false; vu.add(k); return true; }) })).filter((f) => f.a.length); };
  /** Fractions d'un texte, milliers compris : \\frac{4\\,107}{1\\,000} donne [4107, 1000] */
  const fracs = (t) => [...t.matchAll(/\\d?frac\{([\d\\,]+)\}\{([\d\\,]+)\}/g)].map((m) => [m[1], m[2]].map((x) => Number(x.replace(/\D/g, ''))));
  const sansZero = (s) => s.replace(/0/g, '');
  /** Nombres de 2 à 99 en toutes lettres */
  const MOTS = ['', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'];
  const mots = (n) => {
    if (n < 20) return MOTS[n];
    const d = n < 60 ? Math.floor(n / 10) : n < 80 ? 6 : 8, u = n - 10 * d, b = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante', 8: 'quatre-vingt' }[d];
    return u === 0 ? (d === 8 ? 'quatre-vingts' : b) : b + ((u === 1 || u === 11) && d < 8 ? '-et-' : '-') + MOTS[u];
  };
  /** Carré de cent cases : d colonnes entières, puis c cases dans la colonne suivante */
  const carre = (d, c) => {
    const u = 20; let s = '';
    for (let j = 0; j < 10; j++) for (let i = 0; i < 10; i++) if (j < d || (j === d && i < c)) s += rect(j * u, i * u, u, u, { fond: C.bleu, f: 0.55, w: 0 });
    for (let k = 1; k < 10; k++) s += L(k * u, 0, k * u, 200, { c: C.gris, w: 1 }) + L(0, k * u, 200, k * u, { c: C.gris, w: 1 });
    return fig(`Grand carré partagé en 100 petites cases égales : 10 colonnes de 10 cases. ${d ? `Cases coloriées : ${d} ${pl(d, 'colonne entière', 'colonnes entières')}, et ${c} ${pl(c, 'case')} de la colonne suivante.` : `Cases coloriées : ${c} ${pl(c, 'case')} de la première colonne.`}`, s + rect(0, 0, 200, 200, { w: 2 }));
  };

  Object.assign(G, {
    fautes_6N1(q, o) {
      const N = o.nombres(q.statement), F = fracs(q.statement), titre = q.title.replace(/^Défi : /, ''), juste = q.answer === undefined ? '' : String(q.answer), J = Number(juste.replace(',', '.'));
      const U = (l) => uniques(l, juste), autres = (f) => q.options.filter((t, i) => i !== q.correctIndex).map((t) => ({ a: t, m: f(t) })).filter((x) => x.m);
      switch (titre) {
        case 'Valeur d\'un chiffre dans un nombre': {
          const d = Number(juste.replace(/[0,]/g, ''));
          return U([
            { a: String(d), m: 'Tu as recopié le chiffre. Sa valeur dépend de son rang : est-il au rang des centaines, des unités, des dixièmes… ?' },
            { a: J > 1 ? [d / 10, d / 100, d / 1000].map(D) : [d * 10, d * 100, d * 1000].map(D), m: 'De quel côté de la virgule est ce chiffre ? Une dizaine vaut $10$ unités, un dixième est plus petit que l\'unité.' },
            { a: [1000, 100, 10, 0.1, 0.01, 0.001].map((k) => D(d * k)).filter((x) => x !== juste), m: 'Ce n\'est pas le bon rang. Pars de la virgule : le chiffre des unités est juste à sa gauche, celui des dixièmes juste à sa droite.' }
          ]);
        }
        case 'Valeur d\'un chiffre selon son rang': case 'Chiffre des centièmes': {
          const x = N[0], nom = /chiffre des (\S+)/.exec(q.statement)[1], p = RANG[nom];
          if (p === undefined) return [];
          return U([
            ...(p === 0 ? [] : [{ a: String(chiffre(x, -p)), m: `As-tu regardé du bon côté de la virgule ? ${p < 0 ? 'Les noms en « -ième » sont à droite de la virgule.' : 'Les unités, dizaines, centaines et milliers sont à gauche de la virgule.'}` }]),
            { a: [p - 1, p + 1].filter((k) => k > -4 && k < 4).map((k) => String(chiffre(x, k))), m: 'Compte les rangs à partir de la virgule : à gauche, unités puis dizaines ; à droite, dixièmes puis centièmes.' },
            { a: String(Math.floor(net(x * Math.pow(10, -p)))), m: `Tu as compté ${/^(cent|diz|uni)/.test(nom) && !/ième/.test(nom) ? 'toutes' : 'tous'} les ${nom} du nombre. On demande un seul chiffre, celui qui est à ce rang.` },
            { a: D(chiffre(x, p) * Math.pow(10, p)), m: 'Tu as donné la valeur du chiffre. On demande seulement le chiffre écrit à ce rang.' }
          ]);
        }
        case 'Fraction décimale et écriture à virgule': case 'Fraction décimale vers écriture à virgule': {
          const [n, d] = F[0];
          return U([
            { a: D(n), m: 'Tu as recopié le numérateur. Lis la fraction à voix haute : ce sont des dixièmes, des centièmes ou des millièmes, pas des unités.' },
            { a: [n / d / 10, n / d * 10, n / d / 100, n / d * 100].map(D), m: `La virgule n'est pas à la bonne place. Le dernier chiffre de $${nb(n)}$ doit être au rang des ${NOM[d]}s.` }
          ]);
        }
        case 'Écrire en chiffres un nombre donné en lettres': case 'Écrire un grand nombre en chiffres': {
          const g = [1e9, 1e6, 1e3, 1].map((k) => Math.floor(J / k) % 1000), t = g.findIndex((x) => x > 0), l = g.slice(t), s = (x) => String(x).padStart(3, '0');
          return U([
            { a: [l.join(''), l.filter(Boolean).join(''), l.filter((x, i) => x || !i).map((x, i) => (i ? s(x) : x)).join('')].filter((x) => x !== juste), m: 'Il manque des zéros. Seule la classe la plus à gauche peut avoir moins de trois chiffres : complète toutes les autres, même vides.' },
            { a: l.map((x, i) => (x ? x + '000'.repeat(l.length - 1 - i) : '')).join(''), m: 'Tu as écrit les nombres les uns derrière les autres. Remplis plutôt un tableau : une classe, trois chiffres.' },
            { a: [String(J * 1000), String(J * 10), String(J * 100)], m: 'Ton nombre est trop grand. Regarde quelle classe vient en premier, puis compte trois chiffres par classe.' }
          ]);
        }
        case 'Décomposition d\'un nombre décimal': {
          const [e, d = ''] = juste.split(','), a = [`${e},${sansZero(d)}`, `${sansZero(e) || 0},${d}`, `${sansZero(e) || 0},${sansZero(d)}`].filter((x) => d && x !== juste);
          return a.length ? U([{ a, m: 'Un rang est vide : il faut y écrire un zéro. Place les chiffres dans un tableau, puis regarde les rangs sans chiffre.' }]) : [];
        }
        case 'Nombre total d\'unités d\'un rang': case 'Nombre de dizaines': {
          const x = N.find((n) => n > 1000 || !Number.isInteger(n)) || N[0], nom = /y a-t-il (?:de |d')(\S+)/.exec(q.statement)[1], p = RANG[nom], k = Math.pow(10, -p);
          return U([
            { a: String(chiffre(x, p)), m: `C'est le **chiffre** des ${nom}. On demande combien il y en a en tout : les rangs plus grands en contiennent aussi.` },
            { a: D(x * k), m: 'Tu y es presque : on compte seulement ceux qui sont entiers. Arrête-toi avant la virgule.' },
            { a: [String(Math.floor(net(x * k * 10))), String(Math.floor(net(x * k / 10))), D(x)], m: `Tu ne t'es pas arrêté au bon rang. Le dernier chiffre que tu lis doit être celui des ${nom}.` }
          ]);
        }
        case 'Écrire un décimal sous forme de fraction décimale': {
          return autres((t) => { const [[n, d]] = fracs(t); return [10, 100, 1000, 10000].includes(d) && n > 100 ? `Cette fraction vaut $${nb(net(n / d))}$. Regarde le rang du dernier chiffre après la virgule.` : 'La virgule n\'est pas un trait de fraction. Compte combien il y a de centièmes, ou de millièmes, en tout.'; });
        }
        case 'Écrire un nombre en lettres':
          return [{ a: /milles/, m: '« Mille » ne prend jamais de s, même quand il y en a plusieurs.' }, { a: /million/, m: 'Un million, c\'est mille fois mille. Compte les chiffres à partir de la droite, par groupes de trois.' },
            { a: /./, m: 'Regarde la fin de « cent » et de « vingt » : ils prennent un s seulement s\'ils sont multipliés et s\'ils terminent le nombre.' }];
        case 'Pourcentage et écriture décimale':
          if (q.options) return autres((t) => `Cette écriture est bien égale à $0{,}4$${/5/.test(t) ? ' : en multipliant en haut et en bas par $20$, on trouve $40$ centièmes' : ', car $4$ dixièmes font $40$ centièmes'}. On cherche l'intrus.`);
          return U([
            { a: D(N[0]), m: 'Tu as seulement enlevé le symbole %. « Pour cent » veut dire « sur $100$ » : ce sont des centièmes.' },
            { a: [N[0] / 10, N[0] / 1000].map(D), m: 'La virgule n\'est pas à la bonne place. Un pourcentage compte des centièmes : le chiffre des unités va au deuxième rang après la virgule.' }
          ]);
        case 'Écriture décimale et pourcentage':
          return U([
            { a: D(J / 100), m: 'Tu as recopié le nombre. Un pourcentage compte des centièmes : combien y a-t-il de centièmes dans ce nombre ?' },
            { a: [J / 10, J * 10].map(D), m: 'Un pourcentage compte des centièmes. Écris le nombre avec deux chiffres après la virgule, puis lis combien il y a de centièmes en tout.' }
          ]);
        case 'Changer d\'unité de numération': {
          const u = Object.keys(RANG).find((k) => new RegExp(`\\$ ${k.replace(/s$/, '')}`).test(q.statement)), k = Math.pow(10, RANG[u] || 1), x = J / k;
          return U([
            { a: D(x), m: 'Tu as recopié le nombre de l\'énoncé. On demande combien cela fait d\'**unités**.' },
            { a: [J / 10, J * 10, J * 100, J / 100, x / k].map(D), m: `Combien d'unités y a-t-il dans ${k === 1000 ? 'un millier' : k === 100 ? 'une centaine' : 'une dizaine'} ? Multiplie par ce nombre.` }
          ]);
        }
        case 'Nombre mixte et fraction': {
          const [a, b] = F[0], e = (J - a) / b;
          return U([
            { a: String(e * b), m: `Tu as compté les parts des unités entières. Il reste à ajouter la fraction $${frac(a, b)}$.` },
            { a: String(e + a), m: `Tu as ajouté $${e}$ et $${a}$. Mais une seule unité contient déjà $${b}$ parts.` },
            { a: [`${e}${a}`, String(e * a)], m: `Transforme d'abord les unités entières : une unité, c'est $${frac(b, b)}$.` }
          ]);
        }
        case 'Écrire une fraction sous forme de nombre mixte': {
          const [n, b] = F[0], e = Math.floor(n / b), s = n % b, partie = /partie entière/.test(q.statement);
          return U([
            partie ? { a: String(s), m: `C'est le nombre de parts qui restent. On demande combien d'unités entières il y a dans $${frac(n, b)}$.` } : { a: String(e), m: `C'est le nombre d'unités entières. On demande combien de parts il reste ensuite.` },
            { a: String(n), m: 'Tu as recopié le numérateur. Fais d\'abord des paquets : combien de parts faut-il pour une unité ?' }
          ]);
        }
        case 'Différentes écritures d\'un nombre décimal':
          return autres((t) => { const f = fracs(t); return f.length > 1 ? 'Les dixièmes et les centièmes sont échangés. Le premier chiffre après la virgule est celui des dixièmes.' : /\+/.test(t) ? `$${f[0][0]}$ dixièmes, c'est plus d'une unité : relis le rang du dernier chiffre.` : `Cette fraction vaut $${nb(net(f[0][0] / f[0][1]))}$. Relis le rang du dernier chiffre.`; });
        case 'Fraction et pourcentage': {
          const [a, b] = F[0];
          return U([
            { a: String(a), m: 'Tu as recopié le numérateur. Un pourcentage compte des parts sur $100$ : regarde sur combien elles sont comptées ici.' },
            { a: String(100 / b), m: `C'est le pourcentage pour une seule part, $${frac(1, b)}$. Combien de parts y a-t-il ici ?` },
            { a: String(100 - J), m: 'C\'est ce qui manque pour arriver à $100\\,\\%$. Relis la fraction de l\'énoncé.' },
            { a: [D(a / b), D(J / 10)], m: 'Un pourcentage compte des centièmes. Écris une fraction égale de dénominateur $100$ et lis son numérateur.' }
          ]);
        }
        case 'Trouver l\'erreur : écriture décimale':
          return [{ a: ['1', '2', '3', '4'].filter((x) => x !== juste), m: 'Relis chaque ligne : a-t-elle la même valeur que la ligne juste au-dessus ? Vérifie le rang de chaque chiffre après la virgule.' }];
        case 'Corriger l\'erreur : écriture décimale': {
          const faux = o.nombres(q.statement.split(/Ligne \d/).pop())[0];
          return [{ a: D(faux), m: 'C\'est le résultat écrit dans le travail à corriger. Vérifie le rang de chaque chiffre après la virgule.' }];
        }
        case 'Unités de numération': {
          const [a, b] = N, m = /centièmes pour/.test(q.statement) ? 100 : 1000;
          return U([
            { a: String(a * m + b), m: `Tu as ajouté $${b}$ sans l'échanger. Un dixième contient $${m / 10}$ ${NOM[m]}s.` },
            { a: String(a * m), m: `Tu as compté les ${NOM[m]}s des unités entières. Il reste à échanger les dixièmes.` },
            { a: [String((a + b) * m), String(a * 10 + b), String(a * m + b * m)], m: 'Unités et dixièmes ne s\'échangent pas de la même façon. Échange-les séparément, puis ajoute.' },
            ...(m === 1000 ? [{ a: String(a * m + 10 * b), m: 'Tu as échangé chaque dixième contre $10$. C\'est juste pour des centièmes, mais pas pour des millièmes.' }] : [])
          ]);
        }
        case 'Comparer des écritures différentes':
          return autres((t) => {
            const f = fracs(t)[0], x = f ? f[0] / f[1] : /%/.test(t) ? o.nombres(t)[0] / 100 : 0;
            return x ? `Cette écriture vaut $${nb(net(x))}$. Écris aussi les autres avec une virgule, puis compare d'abord les dixièmes.` : 'Écris aussi les autres nombres avec une virgule, puis compare d\'abord les dixièmes : l\'un d\'eux est plus grand.';
          });
        case 'Former le plus grand ou le plus petit décimal': {
          const s = juste.replace(',', ''), k = juste.indexOf(','), r = [...s].reverse().join(''), grand = /plus grand/.test(q.statement);
          return U([
            { a: `${r.slice(0, k)},${r.slice(k)}`, m: grand ? 'Tu as formé le plus petit nombre. Relis la question.' : 'Tu as formé le plus grand nombre. Relis la question.' },
            { a: [1, 2, 3].filter((i) => i !== k).map((i) => `${s.slice(0, i)},${s.slice(i)}`).concat(s), m: 'Les chiffres sont bien rangés, mais pas la virgule. Relis combien de chiffres il faut avant et après.' }
          ]);
        }
        case 'Somme de fractions décimales': {
          const [[a], [b], [c]] = F, s = a + b + c;
          return U([
            { a: [D(s / 1000), D(s / 100), D(s / 10), D(s), `${s}/1110`], m: 'Tu as additionné les numérateurs directement. Des dixièmes, des centièmes et des millièmes ne sont pas des parts de même taille.' },
            { a: [D(a / 10 + b / 100), D(a / 10 + c / 1000), D(b / 100 + c / 1000)], m: 'Il manque une des trois fractions dans ta somme.' }
          ]);
        }
        case 'Nombre mystère': {
          const [e, d] = juste.split(','), r = (s) => [...s].reverse().join('');
          return U([
            { a: [`${e},${sansZero(d)}`, `${e},${d.replace('0', '')}`].filter((x) => x !== juste), m: 'Un rang est vide après la virgule : il faut y écrire un zéro pour garder les autres chiffres à leur place.' },
            { a: [`${r(e)},${d}`, `${e},${r(d)}`, `${r(e)},${r(d)}`].filter((x) => x !== juste), m: 'Tes chiffres sont bons, mais pas leur ordre. À gauche de la virgule : centaines, dizaines, unités. À droite : dixièmes, centièmes, millièmes.' }
          ]);
        }
        default: return [];
      }
    },

    familles_6N1() {
      return {
        1: [
          () => { // carré de cent cases
            const [d, c] = cherche(() => [Math.random() < 0.25 ? 0 : rnd(1, 9), rnd(1, 9)], ([x, y]) => x !== y && 10 * x + y !== 50), n = 10 * d + c;
            return exo({
              title: 'Lire un nombre sur un carré de cent cases', skill: 'Relier dixièmes, centièmes et écriture à virgule',
              statement: `Le grand carré représente $1$ unité.${carre(d, c)}Quel nombre la partie coloriée représente-t-elle ?${V}`, answer: D(n / 100),
              hint1: 'Une colonne entière, c\'est quelle fraction du carré ? Et une petite case ?', hint2: `Il y a $${d}$ ${pl(d, 'colonne entière', 'colonnes entières')} et $${c}$ ${pl(c, 'petite case', 'petites cases')}. Une colonne vaut $1$ dixième, une case vaut $1$ centième.`,
              solution: `Une colonne vaut $1$ dixième et une petite case vaut $1$ centième.\n\nLa partie coloriée contient $${d}$ ${pl(d, 'dixième')} et $${c}$ ${pl(c, 'centième')}, soit $${n}$ ${pl(n, 'centième')} :\n$$${frac(n, 100).replace('dfrac', 'frac')} = ${nb(n / 100)}$$`,
              fautes: uniques([
                { a: String(n), m: 'C\'est le nombre de cases coloriées. Mais tout le grand carré vaut seulement $1$ : une case est un centième.' },
                { a: D(1 - n / 100), m: 'C\'est la partie qui n\'est pas coloriée. Relis la question.' },
                { a: d ? D(n / 10) : [], m: 'Ce nombre est trop grand : la partie coloriée est plus petite que le carré entier, qui vaut $1$.' },
                { a: [D(c / 10 + d / 100)].concat(d ? [] : D(c / 10)), m: 'Regarde les rangs : le premier chiffre après la virgule compte les colonnes entières, le deuxième compte les cases en plus.' },
                { a: D((d + c) / 10), m: 'Une colonne et une petite case n\'ont pas la même valeur : ne les compte pas ensemble.' }].filter((f) => d || n < 10 && !/^C'est la partie/.test(f.m)))
            });
          },
          () => { // dictée
            const r = pick([10, 100, 100, 1000, 1000]), k = r === 10 ? rnd(2, 9) : cherche(() => rnd(2, 98), (x) => x % 10 !== 0 && (r === 1000 || Math.random() < 0.5 || x < 10)), u = Math.random() < 0.2 ? 0 : cherche(() => rnd(2, 98), (x) => x % 10 !== 1 && x !== k);
            const z = String(r).length - 1, s = String(k).padStart(z, '0'), a = `${u},${s}`, T = u ? `${mots(u)} unités et ` : '';
            return exo({
              title: 'Dictée de nombres à virgule', skill: 'Écrire un nombre décimal donné en mots',
              statement: `Écrire ce nombre avec une virgule :\n\n**${T}${mots(k)} ${NOM[r]}s**`, answer: a,
              hint1: `Quel est le rang des ${NOM[r]}s après la virgule : premier, deuxième ou troisième ?`, hint2: `Le dernier chiffre de $${k}$ va au rang des ${NOM[r]}s. S'il reste un rang vide après la virgule, écris un zéro.`,
              solution: `Le dernier chiffre de $${k}$ est au rang des ${NOM[r]}s, le ${['premier', 'deuxième', 'troisième'][z - 1]} après la virgule${s.length > String(k).length ? '. On écrit un zéro dans chaque rang vide' : ''} :\n$$${u ? `${u} + ` : ''}\\frac{${k}}{${nb(r)}} = ${nb(u + k / r)}$$`,
              fautes: uniques([
                ...(s === String(k) ? [] : [{ a: `${u},${k}`, m: `As-tu lu « ${NOM[r]}s » ? Le dernier chiffre doit arriver à ce rang : il manque quelque chose entre la virgule et $${k}$.` }]),
                { a: D(u + k), m: `Tu as compté des unités. Ici, il y a $${k}$ ${NOM[r]}s : c'est à droite de la virgule.` },
                { a: [D(u + k * 10), D(u + k * 100)], m: 'Dixième ou dizaine, centième ou centaine ? Les mots en « -ième » désignent des parts plus petites que l\'unité.' },
                { a: [D(u + k / r / 10), D(u + k / r * 10)], m: `Compte les rangs après la virgule : dixièmes, centièmes, millièmes. Le dernier chiffre doit être au rang des ${NOM[r]}s.` }
              ])
            });
          },
          () => { // zéros
            const [a, b, x, y] = cherche(() => [rnd(1, 9), rnd(1, 9), rnd(1, 9), rnd(1, 9)], (l) => new Set(l).size === 4);
            const A = pick([`${a}0`, `${a}0${b}`, `${a}${b}0`]), B = pick([`0${x}`, `${x}0${y}`, `0${x}${y}`]), [g, d] = cherche(() => [rnd(0, 2), rnd(0, 2)], ([p, r]) => p + r > 0);
            const e = (p, r) => `$${p.length > 3 ? `${p.slice(0, -3)}\\,${p.slice(-3)}` : p}{,}${r}$`;
            return qcm({
              title: 'Zéros utiles et zéros inutiles', skill: 'Reconnaître deux écritures d\'un même nombre décimal',
              statement: `Quel nombre est égal à $${'0'.repeat(g)}${A}{,}${B}${'0'.repeat(d)}$ ?`, bon: e(A, B),
              faux: melange([[e(sansZero(A), B), 'Un zéro de la partie entière a disparu : les chiffres placés avant lui ont changé de rang.'], [e(A, sansZero(B)), 'Un zéro placé juste après la virgule, ou entre deux chiffres, garde les suivants à leur rang. Ici, il a disparu.'],
                [e(A, '0' + B), 'Un zéro ajouté juste après la virgule décale tous les chiffres suivants d\'un rang.'], [e(A + '0', B), 'Un zéro ajouté juste avant la virgule décale tous les chiffres de la partie entière.']]),
              hint1: 'Quel est le rang de chaque chiffre autre que zéro ? Il ne doit pas changer.', hint2: 'On peut enlever un zéro au tout début de la partie entière, ou à la toute fin de la partie décimale. Les autres zéros gardent les chiffres à leur rang.',
              solution: `On enlève seulement les zéros du début de la partie entière et de la fin de la partie décimale. Tous les autres chiffres gardent leur rang : c'est ${e(A, B)}.`
            });
          }
        ],
        2: [
          () => { // zoom
            const r = pick([100, 100, 1000]), p = 10 / r, m = cherche(() => rnd(11, r === 100 ? 98 : 980), (x) => x % 10 !== 0) , k = cherche(() => rnd(1, 9), (x) => x !== 5 || Math.random() < 0.5), min = net(m * p), x = net(min + k / r), t = r === 100 ? 'dixième' : 'centième';
            const mot = `${NOM[r]}s`;
            return exo({
              title: 'Zoom sur une demi-droite graduée', skill: 'Lire une abscisse au centième ou au millième',
              statement: `Voici un agrandissement d'une demi-droite graduée.${droite({ min, max: net(min + p), pas: p, sous: 10, points: [[x, 'A']] })}Quelle est l'abscisse du point $A$ ?${V}`, answer: D(x),
              hint1: `Entre $${nb(min)}$ et $${nb(net(min + p))}$, il y a un ${t}. En combien de parts est-il partagé ?`, hint2: `Une petite graduation vaut un ${NOM[r]}. Pars de $${nb(min)}$ et avance jusqu'à $A$.`,
              solution: `De $${nb(min)}$ à $${nb(net(min + p))}$, il y a un ${t}, partagé en $10$ : une petite graduation vaut un ${NOM[r]}.\n\nÀ partir de $${nb(min)}$, on avance de $${k}$ ${pl(k, NOM[r])} : l'abscisse de $A$ est $${nb(x)}$.`,
              fautes: uniques([
                { a: [net(min + k * p), net(min + k)].map(D), m: `Combien vaut une petite graduation ? Entre $${nb(min)}$ et $${nb(net(min + p))}$, il y a un seul ${t}, partagé en $10$.` },
                { a: [net(min + p - k / r)].filter((v) => v !== x).map(D), m: `Pars bien de $${nb(min)}$, à gauche, et avance vers la droite.` },
                { a: [net(min + k / r / 10)].map(D), m: `Une petite graduation vaut un ${NOM[r]} : ce chiffre n'est pas au bon rang.` },
                { a: [net(x - 1 / r), net(x + 1 / r)].filter((v) => v > min && v < min + p).map(D), m: `Recompte : on part de $${nb(min)}$, et on compte les intervalles jusqu'à $A$, pas les traits.` }
              ])
            });
          },
          () => { // toutes les écritures
            const [u, a, b] = cherche(() => [rnd(2, 9), rnd(1, 9), rnd(1, 9)], ([x, y, z]) => y !== z && x !== y), N = `${u}{,}${a}${b}`, n = `${u}${a}${b}`, ab = `${a}${b}`;
            const V2 = (l) => pick(l), dx = (k) => `$${k}$ ${pl(k, 'dixième')}`, ct = (k) => `$${k}$ ${pl(k, 'centième')}`;
            const vrais = [
              V2([[`$${u} + ${frac(ab, 100)}$`, `$${ab}$ centièmes, c'est $0{,}${ab}$.`], [`$${u}$ unités et ${ct(ab)}`, `$${ab}$ centièmes, c'est $0{,}${ab}$.`]]),
              V2([[`$${frac(n, 100)}$`, `$${n}$ centièmes : le dernier chiffre est au rang des centièmes.`], [`$${n}$ centièmes`, `$${u}$ unités font $${u}00$ centièmes.`]]),
              V2([[`$${u} + ${frac(a, 10)} + ${frac(b, 100)}$`, 'Chaque chiffre est à son rang.'], [`$${u}${a}$ dixièmes et ${ct(b)}`, `$${u}$ unités font $${u}0$ dixièmes.`]]),
              [`$${N}0$`, 'Un zéro à la fin de la partie décimale ne change pas le nombre.']];
            const faux = [
              V2([[`$${u} + ${frac(ab, 10)}$`, `$${ab}$ dixièmes, c'est plus d'une unité.`], [`$${u}$ unités et $${ab}$ dixièmes`, `$${ab}$ dixièmes, c'est plus d'une unité.`]]),
              V2([[`$${frac(n, 10)}$`, `Cette fraction vaut $${u}${a}{,}${b}$.`], [`$${n}$ dixièmes`, `Cela fait $${u}${a}{,}${b}$.`]]),
              V2([[`$${u} + ${frac(b, 10)} + ${frac(a, 100)}$`, 'Les dixièmes et les centièmes sont échangés.'], [`$${u} + ${frac(a, 10)} + ${frac(b, 10)}$`, `Le chiffre $${b}$ est au rang des centièmes, pas des dixièmes.`], [`$${u}$ unités, ${dx(b)} et ${ct(a)}`, 'Les dixièmes et les centièmes sont échangés.']]),
              [`$${u}{,}0${ab}$`, 'Un zéro juste après la virgule décale les chiffres suivants d\'un rang.']];
            const nv = pick([1, 2, 2, 3]), P = melange(vrais).slice(0, nv).map(([t, p]) => ({ t, v: true, p })).concat(melange(faux).slice(0, 4 - nv).map(([t, p]) => ({ t, v: false, p })));
            return multi({
              titre: 'Toutes les écritures d\'un même nombre', competence: 'Associer plusieurs écritures d\'un nombre décimal', sujet: `On cherche d'autres écritures du nombre $${N}$.`, question: `Quelles écritures sont égales à $${N}$ ?`, propositions: P,
              indice: 'Pour chaque écriture, demande-toi combien il y a de centièmes en tout.', indice2: `Dans $${N}$, il y a $${n}$ centièmes en tout. Rappel : $1$ dixième $= 10$ centièmes.`
            });
          }
        ],
        3: [
          () => { // échanges
            const [a, b, c] = cherche(() => [rnd(2, 9), rnd(11, 38), Math.random() < 0.5 ? rnd(2, 9) : rnd(11, 38)], ([, y, z]) => y % 10 !== 0 && z % 10 !== 0 && y !== z && (10 * y + z) % 100 !== 0 && (10 * y + z) % 10 !== 0), x = net(a + b / 10 + c / 100);
            const S = pick([
              [`Dans une tirelire, il y a $${a}$ pièces de $1$ €, $${b}$ pièces de $10$ centimes et $${c}$ pièces de $1$ centime. Quelle somme contient-elle, en euros ?`, '€', '$10$ centimes, c\'est un dixième d\'euro ; $1$ centime, c\'est un centième d\'euro.'],
              [`On met bout à bout $${a}$ barres de $1$ m, $${b}$ réglettes de $1$ dm et $${c}$ cubes de $1$ cm d'arête. Quelle est la longueur totale, en mètres ?`, 'm', '$1$ dm, c\'est un dixième de mètre ; $1$ cm, c\'est un centième de mètre.'],
              [`Sur un abaque, il y a $${a}$ jetons « unité », $${b}$ jetons « dixième » et $${c}$ jetons « centième ». Quel nombre est représenté ?`, '', 'Dix jetons « centième » s\'échangent contre un jeton « dixième », et dix jetons « dixième » contre un jeton « unité ».']
            ]), q1 = Math.floor(b / 10), q2 = Math.floor(c / 10);
            return exo({
              title: 'Des échanges entre les rangs', skill: 'Échanger dix unités d\'un rang contre une du rang supérieur',
              statement: S[0] + V, answer: D(x),
              hint1: S[2], hint2: `$${b}$ dixièmes, c'est $${q1}$ ${pl(q1, 'unité')} et $${b % 10}$ ${pl(b % 10, 'dixième')}.${q2 ? ' Fais aussi l\'échange pour les centièmes.' : ''}`,
              solution: `${S[2]}\n\n• $${b}$ dixièmes $= ${nb(b / 10)}$\n• $${c}$ centièmes $= ${nb(c / 100)}$\n\n$$${a} + ${nb(b / 10)} + ${nb(c / 100)} = ${nb(x)}$$\n\n${S[1] === '€' ? `La tirelire contient $${nb(x)}$ €.` : S[1] ? `La longueur totale est $${nb(x)}$ m.` : `Le nombre représenté est $${nb(x)}$.`}`,
              fautes: uniques([
                { a: [`${a},${b}${c}`, `${a},${b}`, `${a},${b + c}`], m: `Il ne peut y avoir qu'un seul chiffre par rang. Avec $${b}$ dixièmes, on peut faire des échanges contre des unités.` },
                { a: String(net(100 * x)), m: 'C\'est le total compté en centièmes. On demande un nombre d\'unités, avec une virgule.' },
                { a: D(a + b + c), m: 'Tu as tout ajouté comme si chaque objet valait une unité. Ils n\'ont pas la même valeur.' },
                { a: [D(a + b / 100 + c / 100), D(a + b / 10 + c / 10), D(a + b / 100 + c / 1000)], m: 'Vérifie le rang de chaque quantité : les dixièmes au premier rang après la virgule, les centièmes au deuxième.' },
                { a: [D(a + b / 10), D(a + c / 100)], m: 'Il manque une partie du total. Compte bien les trois sortes d\'objets.' }
              ])
            });
          },
          () => { // compteur
            const cent = Math.random() < 0.5, [e, d, k] = cherche(() => [rnd(2, 48), rnd(11, 98), rnd(3, 9)], ([, y, z]) => y % 10 !== 0 && (cent ? y % 10 + z > 10 : y / 10 + z > 10 && y < 98) && (cent ? y > 80 || y % 10 > 5 : true)), x = net(e + d / 100), y = net(x + k / (cent ? 100 : 10)), R = cent ? 'centième' : 'dixième';
            const S = pick([['À la station-service, le compteur de la pompe affiche', 'litres', `On ajoute encore $${k}$ ${R}s de litre`], ['Le compteur d\'une trottinette affiche', 'km', `Elle parcourt encore $${k}$ ${R}s de kilomètre`], ['Le chronomètre d\'une course affiche', 'secondes', `On le regarde $${k}$ ${R}s de seconde plus tard`]]);
            const autre = cent ? 10 : 100;
            return exo({
              title: 'Le compteur qui avance', skill: 'Ajouter des dixièmes ou des centièmes, avec un échange',
              statement: `${S[0]} $${nb(x)}$ ${S[1]}. ${S[2]}. Quel nombre lit-on alors ?`, answer: D(y),
              hint1: `Quel chiffre de $${nb(x)}$ compte les ${R}s ? C'est lui qui avance.`, hint2: `Après $9$ ${R}s, on échange $10$ ${R}s contre $1$ ${cent ? 'dixième' : 'unité'}.`,
              solution: `$${nb(x)}$, c'est $${cent ? nb(100 * e + d) : nb(10 * e + Math.floor(d / 10))}$ ${R}s${cent ? '' : ` et $${d % 10}$ ${pl(d % 10, 'centième')}`}. On en ajoute $${k}$ : cela fait $${cent ? nb(100 * e + d + k) : nb(10 * e + Math.floor(d / 10) + k)}$ ${R}s${cent ? '' : `, et toujours $${d % 10}$ ${pl(d % 10, 'centième')}`}.\n\nOn lit $${nb(y)}$.`,
              fautes: uniques([
                ...(cent ? [] : [{ a: `${e},${Math.floor(d / 10) + k}${d % 10}`, m: 'Tu as écrit deux chiffres au rang des dixièmes. Dix dixièmes s\'échangent contre une unité.' }]),
                ...(cent && d + k > 99 ? [{ a: `${e},${d + k}`, m: 'Tu as ajouté comme si la partie décimale était un nombre entier à part. Dix centièmes font un dixième, dix dixièmes font une unité.' }] : []),
                { a: D(x + k / autre), m: `Tu as ajouté des ${NOM[autre]}s. Relis l'énoncé, puis repère le bon rang après la virgule.` },
                { a: D(x + k), m: `Tu as ajouté $${k}$ unités. Il s'agit de ${R}s : c'est à droite de la virgule.` },
                { a: D(y - (cent ? 0.1 : 1)), m: `Le chiffre des ${R}s est bon. As-tu fait l'échange quand on dépasse $9$ ?` }
              ])
            });
          },
          () => { // grands nombres
            const CIEL = [['Mercure', 57.9, 6], ['Vénus', 108.2, 6], ['la Terre', 149.6, 6], ['Mars', 227.9, 6], ['Jupiter', 778.5, 6], ['Saturne', 1.43, 9], ['Uranus', 2.87, 9], ['Neptune', 4.5, 9]];
            const [t, x, z, u] = pick([
              () => { const [p, v, k] = pick(CIEL); return [`La distance moyenne entre le Soleil et ${p} est d'environ`, v, k, 'de kilomètres']; },
              () => [pick(['Une vidéo de tours de magie totalise', 'Une chanson à la mode totalise']), cherche(() => rnd(111, 985) / pick([10, 100]), (v) => !Number.isInteger(v)), 6, 'd\'écoutes'],
              () => [pick(['La construction d\'un pont a coûté', 'La rénovation d\'un grand musée a coûté']), cherche(() => rnd(105, 985) / 10, (v) => !Number.isInteger(v)), 6, 'd\'euros'],
              () => ['Un jeu gratuit a été téléchargé', rnd(105, 395, [200, 300]) / 100, 9, 'de fois']
            ])();
            const T1 = /vidéo/.test(t) ? 'de vues' : u, mot = z === 6 ? pl(x, 'million') : pl(x, 'milliard'), M = Math.pow(10, z), n = Math.round(x * M), un = z === 6 ? 'million' : 'milliard', dec = String(x).split('.')[1] || '', simple = T1.replace(/^(de |d')/, '');
            const phrase = (nombre, avant) => `${t} $${nombre}$ ${avant}`;
            if (Math.random() < 0.6) return exo({
              title: 'De très grands nombres écrits avec une virgule', skill: 'Écrire et lire un grand nombre donné en millions ou en milliards',
              statement: `${phrase(nb(x), `${mot} ${T1}`)}. Écrire ce nombre ${simple === 'fois' ? '' : `${T1} `}en chiffres, sans le mot « ${un} ».`, answer: String(n),
              hint1: `Combien de zéros y a-t-il dans un ${un} ? Le chiffre des unités de $${nb(x)}$ compte des ${un}s.`, hint2: `Un dixième de ${un}, c'est $${nb(M / 10)}$.`,
              solution: `Un ${un}, c'est $${nb(M)}$. Dans $${nb(x)}$, le chiffre des unités compte donc des ${un}s, et celui des dixièmes des ${z === 6 ? 'centaines de milliers' : 'centaines de millions'}.\n\n$$${nb(x)} \\times ${nb(M)} = ${nb(n)}$$`,
              fautes: uniques([
                { a: String(Math.round(n * Math.pow(10, dec.length))), m: `Tu as écrit tous les zéros du ${un} après les chiffres. Mais les chiffres après la virgule occupent déjà des rangs.` },
                { a: [String(n * 1000), D(n / 1000)], m: 'Compte les classes de trois chiffres : milliers, millions, milliards.' },
                { a: [String(n * 10), D(n / 10), D(n / 100), D(n / 1e4)], m: `Compte les chiffres : après celui qui compte les ${un}s, il doit y en avoir ${z}.` }
              ])
            });
            return exo({
              title: 'De très grands nombres écrits avec une virgule', skill: 'Écrire et lire un grand nombre donné en millions ou en milliards',
              statement: `${phrase(nb(n), simple)}. Combien cela fait-il de ${un}s ?${V}`, answer: D(x),
              hint1: `Repère le chiffre qui compte les ${un}s, en groupant les chiffres par trois.`, hint2: `La virgule se place juste après le chiffre qui compte les ${un}s.`,
              solution: `Dans $${nb(n)}$, la classe des ${un}s contient $${nb(Math.floor(x))}$. La virgule se place juste après, et les zéros de la fin sont inutiles :\n$$${nb(n)} = ${nb(x)} \\times ${nb(M)}$$\n\nCela fait $${nb(x)}$ ${mot}.`,
              fautes: uniques([
                { a: String(Math.floor(x)), m: `Tu as compté les ${un}s entiers. Il y a encore des chiffres ensuite : écris-les après la virgule.` },
                { a: [D(x * 1000), D(x / 1000)], m: 'Compte les classes de trois chiffres : milliers, millions, milliards.' },
                { a: [D(x * 10), D(x / 10), D(x * 100), D(x / 100)], m: `La virgule n'est pas au bon endroit : elle vient juste après le chiffre qui compte les ${un}s.` },
                { a: String(n), m: `Tu as recopié le nombre. On demande combien de ${un}s il contient.` }
              ])
            });
          }
        ],
        4: [
          () => { // le moins d'appuis possible
            const S = (n) => [...String(n)].reduce((s, c) => s + +c, 0), ec = (p, r) => [0, 1, 2, 3].reduce((s, i) => s + Math.abs(Math.floor(p / 10 ** i) % 10 - Math.floor(r / 10 ** i) % 10), 0);
            const [x, d] = cherche(() => [rnd(112, 589), rnd(112, 398)], ([p, e]) => p % 10 !== 0 && p !== e && !/0/.test(String(e)) && !/0$/.test(String(p + e)) && p + e < 1000 && S(e) !== ec(p, p + e) && S(e) >= 6), y = x + d, [i, j, k] = [...String(d)].map(Number);
            return exo({
              title: 'Défi : le moins d\'appuis possible', skill: 'Décomposer un écart en unités, dixièmes et centièmes',
              statement: `Un compteur affiche $${nb(x / 100)}$. Il a trois boutons :\n\n- le premier ajoute $1$ ;\n- le deuxième ajoute $0{,}1$ ;\n- le troisième ajoute $0{,}01$.\n\nOn veut afficher exactement $${nb(y / 100)}$. Combien d'appuis faut-il **au minimum** ?`, answer: String(i + j + k),
              hint1: 'De combien le nombre affiché doit-il augmenter en tout ?', hint2: `Il doit augmenter de $${nb(d / 100)}$. Quel bouton choisir d'abord pour aller vite ?`,
              solution: `Il faut augmenter de $${nb(y / 100)} - ${nb(x / 100)} = ${nb(d / 100)}$.\n\nC'est $${i}$ ${pl(i, 'unité')}, $${j}$ ${pl(j, 'dixième')} et $${k}$ ${pl(k, 'centième')}. Dix appuis sur un bouton peuvent toujours être remplacés par un seul appui sur le bouton du rang supérieur : on utilise donc chaque bouton moins de dix fois.\n\nIl faut au minimum $${i} + ${j} + ${k} = ${i + j + k}$ appuis.`,
              fautes: uniques([
                { a: D(d / 100), m: 'C\'est la quantité à ajouter en tout. On demande le nombre d\'appuis pour l\'ajouter.' },
                { a: String(d), m: 'C\'est le nombre d\'appuis avec le seul bouton $0{,}01$. Les autres boutons font avancer plus vite.' },
                { a: String(ec(x, y)), m: 'As-tu comparé les chiffres rang par rang ? Le compteur ne peut qu\'augmenter : calcule plutôt ce qu\'il faut ajouter en tout.' },
                { a: [String(10 * i + j + k), String(i + 10 * j + k)], m: 'On peut faire mieux : dix appuis sur un bouton s\'échangent contre un seul appui sur le bouton du rang supérieur.' }
              ])
            });
          },
          () => { // numérateur effacé
            const cache = pick(['d', 'c']), [e, a, b] = cherche(() => [rnd(2, 9), rnd(11, 29), rnd(11, 39)], ([, p, r]) => p % 10 !== 0 && r % 10 !== 0 && p !== r && (10 * p + r) % 10 !== 0), n = 100 * e + 10 * a + b, X = nb(n / 100), f = (v, d) => `\\dfrac{${v}}{${d}}`, rep1 = cache === 'd' ? a : b, unite = cache === 'd' ? 'dixième' : 'centième', connu = cache === 'd' ? b : 10 * a;
            const reste = n - 100 * e, chif = cache === 'd' ? Math.floor(n / 10) % 10 : n % 10;
            return exo({
              title: 'Défi : le numérateur effacé', skill: 'Compléter une somme de fractions décimales',
              statement: `Une goutte d'eau a effacé un numérateur :\n\n$${X} = ${e} + ${f(cache === 'd' ? '\\ldots' : a, 10)} + ${f(cache === 'd' ? b : '\\ldots', 100)}$\n\nQuel est le numérateur effacé ? *Il peut être plus grand que $10$.*`, answer: String(rep1),
              hint1: `Écris tout en centièmes : combien de centièmes y a-t-il dans $${X}$ ?`, hint2: `Dans $${X}$, il y a $${nb(n)}$ centièmes. Enlève les $${100 * e}$ centièmes de la partie $${e}$, puis ceux de la fraction connue.`,
              solution: `On compte en centièmes : $${nb(n)}$ centièmes en tout, dont $${100 * e}$ pour $${e}$ unités et $${connu}$ pour $${cache === 'd' ? f(b, 100) : f(a, 10)}$.\n\nIl reste $${nb(n)} - ${100 * e} - ${connu} = ${reste - connu}$ centièmes${cache === 'd' ? `, c'est-à-dire $${a}$ dixièmes` : ''}. Le numérateur effacé est $${rep1}$.`,
              fautes: uniques([
                { a: String(chif), m: cache === 'd' ? 'C\'est le chiffre des dixièmes du nombre. Mais l\'autre fraction contient aussi des dixièmes : compte tout en centièmes.' : 'C\'est le chiffre des centièmes du nombre. Essaie-le : en ajoutant tout, retrouves-tu le nombre de départ ?' },
                { a: cache === 'd' ? [String(10 * a), D(a / 10)] : [D(b / 10), D(b / 100)], m: `Relis le dénominateur : on cherche un nombre de ${unite}s.` },
                { a: cache === 'd' ? [D(reste / 10), String(Math.floor(reste / 10))] : [String(reste)], m: 'Tu as enlevé les unités. Il faut aussi enlever la fraction qui est encore lisible.' },
                { a: String(n), m: 'C\'est le nombre total de centièmes. Il faut enlever ce que l\'on connaît déjà.' },
                { a: cache === 'c' ? [String(reste - a)] : [String(reste - b)], m: 'Fais attention aux unités : un dixième vaut $10$ centièmes. Compte tout en centièmes, puis réponds avec le bon dénominateur.' }
              ])
            });
          },
          () => { // programme
            const k = 3, D1 = cherche(() => Array.from({ length: k }, () => rnd(1, 9)), (l) => new Set(l).size === k && l[0] !== l[k - 1]), der = Math.random() < 0.6, tr = cherche(() => D1.map(() => (Math.random() < 0.3 ? 100 : 10)), (l) => l.filter((x) => x === 100).length <= (der ? 1 : 0));
            const lignes = ['mettre N à 0']; let v = 0, z = 0; const etapes = [];
            D1.forEach((c, i) => { lignes.push(`ajouter ${c} à N`); v = net(v + c); if (i < k - 1 || !der) { lignes.push(`mettre N à N / ${tr[i]}`); v = net(v / tr[i]); z += Math.log10(tr[i]); } etapes.push(`$${nb(v)}$`); });
            const l = [...D1].reverse(), inv = D1.join(''), s = D1.reduce((p, c) => p + c, 0), dir = l.join(''), env = (t) => (der ? `${t[0]},${t.slice(1)}` : `0,${t}`);
            return exo({
              title: 'Défi : un programme qui fabrique un nombre', skill: 'Suivre un programme et la valeur des chiffres',
              statement: `Voici un programme. Le signe / veut dire « divisé par ».${programme(lignes)}Quelle est la valeur de N à la fin ?${V}`, answer: D(v),
              hint1: 'Note la valeur de N après chaque ligne. Diviser par $10$, c\'est décaler chaque chiffre d\'un rang vers la droite.', hint2: `Après les trois premières lignes, N vaut $${nb(net(D1[0] / tr[0]))}$.`,
              solution: `On suit la valeur de N, un chiffre après l'autre : ${etapes.join(', puis ')}.\n\nÀ la fin, N vaut $${nb(v)}$. Le premier chiffre ajouté est celui qui a reculé le plus loin après la virgule.`,
              fautes: uniques([
                { a: env(inv), m: 'Tu as écrit les chiffres dans l\'ordre du programme. Le premier chiffre ajouté est divisé plusieurs fois : où se retrouve-t-il ?' },
                ...(tr.slice(0, der ? k - 1 : k).includes(100) ? [{ a: env(dir), m: 'Regarde les divisions : l\'une d\'elles est par $100$. Le chiffre recule alors de deux rangs.' }] : []),
                { a: String(s), m: 'Tu as seulement ajouté les chiffres. À chaque division, N change de valeur.' },
                ...(der ? [] : [{ a: [D(v * tr[k - 1])], m: 'As-tu suivi la dernière ligne du programme ? Elle change encore N.' }]),
                ...(der ? [{ a: [D(v - D1[k - 1])], m: 'As-tu suivi la dernière ligne du programme ? Elle change encore N.' }] : [])
              ])
            });
          }
        ]
      };
    }
  });
})();

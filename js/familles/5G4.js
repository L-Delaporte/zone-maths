/**
 * 5G4 (5e, Triangles : constructions, droites remarquables et aires) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/5G4.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, nb, txt, rep, pl, exo, qcm, multi, ordre } = G.atelier;
  const { C, fig, L, T, polygone, point, nom, droit, repere } = G.atelierFigures;
  const NOMS = [['R', 'S', 'T'], ['E', 'F', 'G'], ['M', 'N', 'P'], ['I', 'J', 'K'], ['U', 'V', 'W']];
  const demi = (b, h) => `\\dfrac{${b} \\times ${h}}{2}`;
  /** Quadrillage de c carreaux sur l, u pixels par carreau ; p([x, y]) place un point compté depuis le coin en bas à gauche */
  const quadrillage = (c, l, u, dit, dessin) => {
    const p = ([x, y]) => [x * u, (l - y) * u];
    let s = '';
    for (let i = 0; i <= c; i++) s += L(i * u, 0, i * u, l * u, { c: C.gris, w: 0.6 });
    for (let j = 0; j <= l; j++) s += L(0, j * u, c * u, j * u, { c: C.gris, w: 0.6 });
    return fig(dit, s + dessin(p));
  };
  const coord = (P) => P.map(([x, y]) => `(${x} ; ${y})`).join(', ');
  const CASES = 'Positions comptées en carreaux depuis le coin en bas à gauche.';

  // Messages communs aux questions sur les droites remarquables
  const D = {
    hauteur: 'Une hauteur part d\'un sommet et forme un angle droit avec le côté opposé. Est-ce bien ce qui est décrit ici ?',
    mediane: 'Une médiane relie un sommet au milieu du côté opposé. Est-ce bien ce qui est décrit ici ?',
    mediatrice: 'Une médiatrice coupe un côté à angle droit en son milieu. Ces deux informations sont-elles là ?',
    sommet: 'C\'est le bon type de droite, mais pas le bon endroit. Relis de quel sommet ou de quel côté il s\'agit.'
  };
  const sorte = (t) => (/médiatrice/.test(t) ? 'mediatrice' : /médiane/.test(t) ? 'mediane' : /hauteur/.test(t) ? 'hauteur' : '');
  /** Vrai si les réponses fausses prévues sont toutes différentes entre elles et de la bonne */
  const nets = (juste, F) => { const l = F.map((x) => x.a).flat().concat(rep(juste)); return new Set(l).size === l.length; };
  /** Place un texte le long d'un trait : la première position qui ne touche ni les traits, ni les textes déjà posés */
  const etiquettes = (traits) => {
    const pris = [];
    const croise = ([[x1, y1], [x2, y2]], [x, y, w]) => { for (let i = 0; i <= 40; i++) { const u = x1 + (x2 - x1) * i / 40, v = y1 + (y2 - y1) * i / 40; if (Math.abs(u - x) < w && Math.abs(v - y) < 10) return true; } return false; };
    const ecrit = (A, B, t, o) => {
      const w = 4 * t.length + 3, l = Math.hypot(B[0] - A[0], B[1] - A[1]), n = [(B[1] - A[1]) / l, (A[0] - B[0]) / l], d = w * Math.abs(n[0]) + 10 * Math.abs(n[1]) + 2, essais = [];
      for (const k of [0.5, 0.4, 0.6, 0.3, 0.7, 0.2, 0.8]) for (const c of [1, -1]) essais.push([A[0] + (B[0] - A[0]) * k + c * d * n[0], A[1] + (B[1] - A[1]) * k + c * d * n[1], w]);
      const p = essais.find((e) => !traits.some((z) => croise(z, e)) && !pris.some((z) => Math.abs(z[0] - e[0]) < z[2] + w && Math.abs(z[1] - e[1]) < 20)) || (pris.rate = essais[0]);
      pris.push(p); return T(p[0], p[1] + 5, t, o);
    };
    ecrit.net = () => !pris.rate;
    return ecrit;
  };
  const NEUTRE = 'Vérifie cette ligne et celles qui la précèdent avec les données de l\'énoncé. On demande la première ligne fausse, pas une ligne qui recopie une erreur.';

  Object.assign(G, {
    fautes_5G4(q, o) {
      const texte = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/\^2/g, '');
      const n = o.nombres(texte), [a, b, c] = n, juste = Number(String(q.answer).replace(',', '.')), d = (x) => o.decimal(x, 3);
      const bon = q.options ? q.options[q.correctIndex] || '' : '';
      const aire = (x, y) => [
        { a: d(x * y), m: 'Tu as calculé $\\text{base} \\times \\text{hauteur}$ : c\'est l\'aire du rectangle. Le triangle n\'en occupe que la moitié.' },
        { a: d(x + y), m: 'Tu as additionné la base et la hauteur. Pour une aire, on multiplie ces deux longueurs, puis on divise par $2$.' },
        { a: d((x + y) / 2), m: 'Tu as additionné avant de diviser par $2$. Pour une aire, on multiplie la base par la hauteur.' }
      ];
      switch (q.title) {
        case 'Aire d\'un triangle (application)': case 'Aire d\'un triangle (Base et Hauteur)': case 'Aire d\'un triangle rectangle': case 'Aire d\'un triangle (base et hauteur)':
          return aire(a, b);
        case 'Aire d\'un triangle sur une figure': case 'Aire d\'un triangle (hauteur extérieure)':
          return [
            ...aire(a, b), { a: [d(a * c / 2), d(b * c / 2)], m: 'As-tu utilisé la longueur $AC$ ? Cherche le petit carré : quelles sont les deux longueurs perpendiculaires ?' },
            { a: d(a + b + c), m: 'Tu as additionné les trois longueurs. On cherche une aire : il faut une base et la hauteur qui lui correspond.' }
          ];
        case 'Hauteur d\'un triangle isocèle':
          return [{ a: d(a), m: 'C\'est la longueur du côté $[BC]$ en entier. Où se trouve le point $H$ sur ce côté ?' }, { a: d(2 * a), m: 'Tu as doublé. Le segment $[BH]$ est une partie de $[BC]$ : il est plus court.' }];
        case 'Périmètre d\'un triangle':
          return [{ a: [a + b, b + c, a + c].map(String), m: 'Tu as additionné deux côtés seulement. Le périmètre est la longueur du tour complet.' }, { a: d((a + b + c) / 2), m: 'On ne divise pas par $2$ : c\'est pour l\'aire. Le périmètre est la longueur du tour.' }];
        case 'Lire une figure : milieu':
          return [{ a: d(a), m: 'C\'est la longueur donnée dans l\'énoncé. Le segment demandé n\'est pas le même : regarde les codages.' },
            juste > a ? { a: d(a / 2), m: 'Tu as divisé par $2$. Compare les deux segments sur la figure : lequel est le plus long ?' } : { a: d(2 * a), m: 'Tu as multiplié par $2$. Compare les deux segments sur la figure : lequel est le plus long ?' }];
        case 'Point de la médiatrice': case 'Point équidistant et médiatrice': case 'Lire une figure : médiatrice':
          return [{ a: d(a / 2), m: 'Tu as divisé par $2$. Ici, on ne coupe pas un segment en deux : on compare les distances d\'un point à deux autres points.' }, { a: d(2 * a), m: 'Tu as multiplié par $2$. On compare les distances d\'un même point à deux autres points : que dit la propriété de la médiatrice ?' }];
        case 'Cercle circonscrit':
          return juste > a ? [{ a: d(a), m: 'C\'est la distance du centre à un sommet, donc le rayon du cercle. On demande le diamètre.' }, { a: d(a / 2), m: 'Tu as divisé par $2$. La distance donnée va du centre au cercle : est-ce un rayon ou un diamètre ?' }]
            : [{ a: d(a), m: 'C\'est le diamètre du cercle. Le segment demandé part du centre : quel est son nom ?' }, { a: d(2 * a), m: 'Tu as multiplié par $2$. Le diamètre est donné ; le segment demandé part du centre.' }];
        case 'Bissectrice d\'un triangle isocèle':
          return [{ a: d(a / 2), m: 'C\'est la moitié de l\'angle en $A$, donc l\'angle $\\widehat{BAH}$. On demande l\'angle en $B$.' }, { a: d(180 - a), m: 'C\'est la somme des deux angles à la base. Il reste à la partager entre ces deux angles.' }, { a: d(90 - a), m: 'Dans le triangle $ABH$, l\'angle en $A$ n\'est que la moitié de $\\widehat{BAC}$.' }, { a: d(a), m: 'C\'est l\'angle en $A$. Les angles égaux d\'un triangle isocèle en $A$ sont ceux en $B$ et en $C$.' }];
        case 'Corriger l\'erreur : angles d\'un triangle isocèle':
          return [{ a: d(a), m: 'C\'est l\'angle en $A$. Quels sont les deux angles égaux dans un triangle isocèle en $A$ ?' }, { a: d(180 - 2 * a), m: 'Tu as retiré deux fois l\'angle en $A$. Ce sont les angles en $B$ et en $C$ qui sont égaux.' }, { a: d(180 - a), m: 'C\'est la somme des angles en $B$ et en $C$. On demande un seul des deux.' }, { a: d(90 - a / 2 - 45), m: 'La somme des trois angles d\'un triangle est $180^\\circ$, et non $90^\\circ$.' }, { a: d(a / 2), m: 'C\'est la moitié de l\'angle en $A$. Calcule d\'abord ce qui reste pour les deux autres angles.' }];
        case 'Trouver l\'erreur : angles d\'un triangle isocèle':
          return [1, 2, 3].filter((k) => k !== juste).map((k) => ({ a: String(k), m: NEUTRE }));
        case 'Hauteur extérieure : une longueur':
          return [{ a: [d(a), d(b)], m: 'C\'est une longueur donnée dans l\'énoncé. Place les trois points alignés, puis repère le segment demandé.' }, { a: d(Math.abs(a - b)), m: 'Tu as soustrait. Regarde l\'ordre des trois points sur la droite : lequel est entre les deux autres ?' }];
        case 'Aire d\'une figure composée': {
          const [x, y, h] = [a, b, n[n.length - 1]];
          return [{ a: d(x * y + x * h), m: 'Tu as oublié de diviser par $2$ l\'aire du triangle.' }, { a: d(x * y), m: 'C\'est l\'aire du rectangle seul. Il reste à ajouter celle du triangle.' }, { a: d(x * h / 2), m: 'C\'est l\'aire du triangle seul. Il reste à ajouter celle du rectangle.' }, { a: d((x * y + x * h) / 2), m: 'Tu as tout divisé par $2$. Seule l\'aire du triangle se calcule avec une division par $2$.' }];
        }
        case 'Hauteur d\'un triangle connaissant son aire':
          return [{ a: d(a / b), m: 'Tu as divisé l\'aire du triangle par la base. Commence par doubler l\'aire, pour retrouver $\\text{base} \\times \\text{hauteur}$.' }, { a: d(2 * a), m: 'C\'est le produit $\\text{base} \\times \\text{hauteur}$. Il reste à diviser par la base.' }, { a: d(a * b / 2), m: 'Tu as multiplié l\'aire par la base. Ici, l\'aire est connue : on cherche une longueur.' }];
        case 'Construction : arcs qui se touchent':
          return [{ a: d(a + b), m: 'Tu as additionné. Les deux rayons, bout à bout, doivent remplir exactement le segment.' }, { a: d(b), m: 'C\'est le rayon du premier arc. L\'autre rayon doit compléter la longueur du segment.' }, { a: d(a), m: 'C\'est la longueur du segment entier. Le premier arc en couvre déjà une partie.' }, { a: d(a / 2), m: 'C\'est la moitié du segment. Le point de contact n\'est pas forcément au milieu : il dépend du premier rayon.' }];
        case 'Droites remarquables d\'un triangle équilatéral':
          return [{ a: d(3 * a), m: 'C\'est le tour complet du triangle. La fourmi s\'arrête avant la fin.' }, { a: d(2 * a), m: 'Tu as compté seulement deux côtés. Que fait la fourmi ensuite ?' }, { a: d(1.5 * a), m: 'Il manque un côté entier. Suis le trajet avec le doigt : $[BA]$, puis $[AC]$, puis une partie de $[CB]$.' }];
        case 'Médiane ou hauteur : reconnaître un triangle isocèle':
          return [{ a: d(90 - a), m: 'C\'est l\'angle entre la hauteur et le côté $[AB]$, donc une moitié de $\\widehat{BAC}$.' }, { a: d(180 - a), m: 'Tu as retiré un seul angle de $180^\\circ$. Combien l\'angle en $C$ mesure-t-il ?' }, { a: d(a), m: 'C\'est l\'angle en $B$. Un autre angle du triangle a cette mesure, mais ce n\'est pas forcément celui en $A$.' }, { a: d((180 - a) / 2), m: 'Tu as fait comme si l\'angle connu était au sommet principal. Quels côtés du triangle sont égaux ?' }];
        case 'Démontrer : médiane et aire totale':
          return [{ a: d(a), m: 'C\'est l\'aire d\'un des deux triangles. La médiane en forme deux : on demande l\'aire du grand triangle.' }, { a: d(a / 2), m: 'Tu as divisé par $2$. Le triangle donné est-il plus grand ou plus petit que celui demandé ?' }];
        case 'Défi : deux médianes successives':
          return [{ a: d(a / 2), m: 'C\'est l\'aire après la première médiane. Une deuxième médiane partage encore ce triangle.' }, { a: d(a / 3), m: 'Tu as divisé par $3$. Chaque médiane partage un triangle en deux parts égales : combien de fois l\'utilise-t-on ?' }, { a: d(a / 8), m: 'Tu as partagé une fois de trop. Compte les médianes utiles sur un schéma.' }, { a: d(a), m: 'C\'est l\'aire du grand triangle. Fais un schéma et repère le petit triangle demandé.' }];
        case 'Défi : médiane et aires':
          return [{ a: d(a * b / 2), m: 'C\'est l\'aire du triangle $ABC$ en entier. Quelle est la base du triangle $ABI$ ?' }, { a: d(a * b), m: 'C\'est l\'aire du rectangle de base $BC$. Il manque la division par $2$, et la base du triangle $ABI$ n\'est pas $BC$.' }, { a: d(a * b / 8), m: 'Tu as divisé une fois de trop. Calcule d\'abord $BI$, puis applique la formule.' }];
        case 'Défi : aire par soustraction': {
          const [x, y, p, r, s, t] = n;
          return [{ a: d(x * y - p * r - s * t), m: 'Tu as retiré deux rectangles. Chaque coin est un triangle rectangle : la moitié d\'un rectangle.' }, { a: d(x * y), m: 'C\'est l\'aire du rectangle entier. Il faut retirer les deux coins.' }, { a: d((p * r + s * t) / 2), m: 'C\'est l\'aire des deux coins découpés. On demande ce qui reste.' }, { a: [d(x * y - p * r / 2), d(x * y - s * t / 2)], m: 'Tu as retiré un seul des deux coins. Compte les triangles découpés dans le rectangle.' }];
        }
        case 'Défi : Hauteur inconnue par égalité d\'aires':
          return [{ a: d(a * b / 2), m: 'C\'est l\'aire du triangle. Il reste à trouver la hauteur qui va avec l\'autre côté.' }, { a: d(a * b / 2 / c), m: 'Tu as divisé l\'aire par la base. Double d\'abord l\'aire, pour retrouver $\\text{base} \\times \\text{hauteur}$.' }, { a: d(b), m: 'C\'est la hauteur issue de $A$. Quand la base change, la hauteur change aussi.' }];
        case 'Défi : Calculer une hauteur grâce à l\'aire':
          return [{ a: d(a * b / 2), m: 'C\'est l\'aire du triangle. Il reste à trouver la hauteur qui va avec le côté $[AC]$.' }, { a: d(a * b / 2 / c), m: 'Tu as divisé l\'aire par la base. Double d\'abord l\'aire, pour retrouver $\\text{base} \\times \\text{hauteur}$.' }, { a: d(b), m: 'C\'est la hauteur issue de $A$. Quand la base change, la hauteur change aussi.' }];
        case 'Pour aller plus loin : plus grande longueur possible':
          return juste === a + b - 1 ? [{ a: d(a + b), m: 'Avec cette longueur, les trois points seraient alignés. Chaque côté doit être strictement plus court que la somme des deux autres.' }, { a: d(10 * (a + b) - 1), m: 'La réponse est demandée en centimètres, et c\'est un nombre entier. Relis l\'unité de la question.' }, { a: d(a + b - 2), m: 'Cette longueur convient, mais peut-on encore l\'allonger un peu sans que les points soient alignés ?' }]
            : [{ a: d(10 * (a + b)), m: 'Avec cette longueur, les trois points seraient alignés. Chaque côté doit être strictement plus court que la somme des deux autres.' }, { a: d(10 * (a + b) - 10), m: 'Tu as retiré un centimètre entier. La longueur cherchée est en millimètres : on peut s\'approcher davantage.' }, { a: [d(a + b), d(a + b - 1)], m: 'Cette longueur est en centimètres. La réponse est demandée en millimètres.' }];
        case 'Pour aller plus loin : longueurs possibles':
          return [...(Math.abs(a - b) < 3 ? [] : [{ a: d(a + b - 1), m: 'Tu as compté toutes les longueurs à partir de $1$. Si $[AC]$ est trop court, les deux autres côtés ne peuvent pas se rejoindre.' }]), { a: d(2 * Math.min(a, b) + 1), m: 'As-tu compté les deux cas où les points sont alignés ? Ils ne donnent pas un vrai triangle.' }, { a: d(2 * Math.min(a, b)), m: 'Vérifie les deux longueurs extrêmes, puis écris la liste complète et compte-la.' }];
        case 'Droites remarquables : définition': {
          const P = (texte.match(/issue de \$(\w)\$/) || [])[1], k = sorte(texte);
          return (q.options || []).filter((t) => t !== bon).map((t) => {
            const s = t.replace(/\$/g, ''), S = (s.match(/passe par (\w) /) || [])[1], x = /parallèle/.test(s) ? 'p' : /qui coupe/.test(s) ? 'c' : !S ? 'mediatrice' : /milieu/.test(s) ? 'mediane' : 'hauteur';
            if (x === 'p') return { a: t, m: 'Une parallèle au côté opposé ne le rencontre jamais. Quel angle la hauteur forme-t-elle avec ce côté ?' };
            if (x === 'c') return { a: t, m: 'Beaucoup de droites coupent ce segment en son milieu. Il manque une condition sur l\'angle.' };
            if (x === k && S !== P) return { a: t, m: `Cette droite passe par le sommet $${S}$. Relis de quel sommet doit partir la droite demandée.` };
            return { a: t, m: { mediatrice: 'C\'est la définition d\'une médiatrice : un angle droit, au milieu d\'un côté.', mediane: 'C\'est la définition d\'une médiane : elle relie un sommet au milieu du côté opposé.', hauteur: 'C\'est la définition d\'une hauteur : elle part d\'un sommet et forme un angle droit avec le côté opposé.' }[x] };
          });
        }
        case 'Droites remarquables : nommer une droite': case 'Reconnaître une droite remarquable':
          return (q.options || []).filter((t) => t !== bon).map((t) => ({ a: t, m: sorte(t) === sorte(bon) ? D.sommet : D[sorte(t)] }));
        case 'Droites remarquables : point équidistant':
          return [{ a: /milieu/, m: 'Le milieu convient, mais ce n\'est pas le seul point à égale distance de ces deux sommets : il peut être en dehors du segment.' }, { a: /médiane/, m: 'Une médiane passe par un milieu, mais ses autres points ne sont en général pas à égale distance des deux sommets.' }, { a: /hauteur/, m: 'Une hauteur donne un angle droit. L\'énoncé donne une égalité de distances : à quelle droite cela fait-il penser ?' }];
        case 'Triangle possible : trois longueurs':
          return [{ a: /sans tracer/, m: 'Un calcul suffit : on compare la plus grande longueur à la somme des deux autres.' }, { a: /un angle/, m: 'Trois longueurs suffisent pour tracer le segment et les deux arcs. Aucun angle n\'est nécessaire.' }, { a: /plus long que les deux autres/, m: 'Le grand côté est toujours le plus long. Il faut le comparer à la somme des deux autres.' }, { a: /toujours/, m: 'Essaie avec $1$ cm, $1$ cm et $10$ cm : les deux petits côtés ne peuvent pas se rejoindre.' }, { a: /périmètre/, m: 'Le grand côté est toujours plus court que le périmètre. Compare-le à la somme des deux autres côtés seulement.' }];
        case 'Trois longueurs et points alignés':
          return [{ a: /triangle/, m: 'Additionne les deux petites longueurs et compare le résultat à la plus grande. Que se passe-t-il si c\'est égal ?' }, { a: /entre/, m: 'Compare la plus grande longueur à la somme des deux autres. Si les points sont alignés, le plus grand segment joint les deux points les plus éloignés.' }, { a: /./, m: 'Compare la plus grande longueur à la somme des deux autres, puis fais un schéma.' }];
        case 'Trois longueurs : les arcs se coupent-ils ?':
          return [{ a: /un angle/, m: 'Les deux rayons et la longueur du segment suffisent : aucun angle n\'est nécessaire.' }, { a: /ne se coupent pas/, m: 'Mets les deux rayons bout à bout. Sont-ils vraiment plus courts que le segment ?' }, { a: /se touchent/, m: 'Cela arrive quand la somme des deux rayons est exactement la longueur du segment. Refais l\'addition.' }, { a: /se coupent/, m: 'Pour cela, les deux rayons mis bout à bout doivent dépasser la longueur du segment. Refais l\'addition.' }];
        case 'Choisir une justification':
          return [
            { a: /^Elle passe par un sommet$/, m: 'C\'est vrai, mais cela ne suffit pas : beaucoup de droites passent par un sommet. Utilise aussi l\'autre donnée.' },
            { a: /^Elle coupe le segment en son milieu$|^Elle est perpendiculaire au segment$/, m: 'C\'est une seule des deux conditions. Une médiatrice doit remplir les deux.' },
            { a: /à un côté en son milieu/, m: 'C\'est la définition d\'une médiatrice. L\'énoncé donne-t-il à la fois un angle droit et un milieu ?' },
            { a: /perpendiculaire au côté opposé/, m: 'L\'énoncé ne donne aucun angle droit. Utilise seulement ce qui est écrit.' },
            { a: /milieu du côté opposé/, m: 'L\'énoncé dit-il à la fois que la droite passe par un sommet et par un milieu ? Utilise seulement ce qui est écrit.' },
            { a: /Tout point d'un segment/, m: 'C\'est faux : une extrémité du segment, par exemple, n\'est pas à égale distance des deux bouts.' },
            { a: /seul point/, m: 'C\'est faux : une médiatrice est une droite entière, elle a une infinité de points.' },
            { a: /toujours un angle droit/, m: 'C\'est faux : un triangle isocèle a deux longueurs égales, et souvent aucun angle droit.' }
          ];
        case 'Lire les codages d\'une figure': {
          const k = sorte(texte), m = { hauteur: 'Suis cette droite sur la figure : passe-t-elle par le bon sommet, avec un petit carré d\'angle droit sur le côté opposé ?', mediane: 'Suis cette droite sur la figure : relie-t-elle le bon sommet au point codé comme milieu ?', mediatrice: 'Suis cette droite sur la figure : coupe-t-elle le segment à angle droit, et au point codé comme milieu ?' }[k];
          return [{ a: /./, m }];
        }
        case 'Hauteur extérieure : l\'identifier': {
          const P = (texte.match(/issue de \$(\w)\$/) || [])[1];
          return (q.options || []).filter((t) => t !== bon).map((t) => ({ a: t, m: t.includes(P) ? 'C\'est un côté du triangle. Forme-t-il un angle droit avec le côté opposé ? Cherche le petit carré.' : `Ce segment ne part pas de $${P}$ : c'est le côté opposé, celui auquel la hauteur est perpendiculaire.` }));
        }
        case 'Hauteur extérieure : où est le pied ?':
          return [{ a: /Au milieu/, m: 'C\'est la médiane qui passe par le milieu. La hauteur est définie par un angle droit.' }, { a: /^Sur le segment/, m: 'Fais un schéma avec un angle nettement obtus : la perpendiculaire tombe-t-elle encore entre les deux sommets ?' }, { a: /extérieur/, m: 'Le pied est bien sur le prolongement, mais pas de ce côté. Place l\'angle obtus sur un schéma.' }];
        case 'Démontrer : ce que dit la médiane': case 'Démontrer : compléter une preuve': case 'Démontrer : médiane et aires':
          return [
            { a: /superposables/, m: 'En général, ils n\'ont pas la même forme : la médiane n\'est un axe de symétrie que dans un triangle isocèle.' },
            { a: /périmètre/, m: 'Les deux autres côtés issus du sommet n\'ont en général pas la même longueur : les périmètres sont différents.' },
            { a: /rectangles|perpendiculaire/, m: 'Une médiane passe par un milieu, mais elle n\'est en général pas perpendiculaire au côté.' },
            { a: /même longueur$/, m: 'Rien ne le dit : ce serait vrai dans un triangle isocèle. Le triangle est ici quelconque.' },
            { a: /cela suffit/, m: 'La hauteur ne suffit pas. Regarde la formule de l\'aire : que faut-il comparer d\'autre ?' }
          ];
        case 'Droites remarquables : les médiatrices':
          return [{ a: /gravité/, m: 'Le centre de gravité est le point commun des médianes. Ici, on parle de points à égale distance.' }, { a: /orthocentre/i, m: 'L\'orthocentre est le point commun des hauteurs. Ici, on parle de points à égale distance.' }, { a: /milieu/, m: 'Cela arrive seulement dans un triangle rectangle. Que sait-on de ce point dans tous les triangles ?' }];
        case 'Construction d\'un triangle : un cas limite':
          return [{ a: /4 \+ 6 \+ 10/, m: 'On compare le plus grand côté à la somme des deux autres, sans le compter lui-même.' }, { a: /plus grand côté/, m: 'Il y a toujours un plus grand côté. Il faut le comparer à la somme des deux autres.' }, { a: /Aucune figure/, m: 'Refais l\'addition $4 + 6$ : est-elle vraiment plus petite que la plus grande longueur ?' }];
        default: return [];
      }
    },

    familles_5G4() {
      return {
        1: [
          () => { // construire : l'étape décisive
            const [P, Q, S] = pick(NOMS), l = rnd(6, 10), [x, y] = cherche(() => [rnd(3, l - 1), rnd(3, l - 1)], ([u, v]) => u !== v && u + v > l + 1), [al, be] = cherche(() => [5 * rnd(6, 16), 5 * rnd(6, 16)], ([u, v]) => u !== v && u + v < 150 && u + 2 * v !== 180);
            const arcs = (u, v) => `Tracer un arc de centre $${P}$ et de rayon $${u}$ cm, puis un arc de centre $${Q}$ et de rayon $${v}$ cm`;
            const angles = (u, v) => `Tracer un angle de $${u}^\\circ$ en $${P}$, puis un angle de $${v}^\\circ$ en $${Q}$`;
            const mixte = (X, u, Y, v) => `Tracer un angle de $${u}^\\circ$ en $${X}$, puis placer $${S}$ sur son côté, à $${v}$ cm de $${Y}$`;
            const V = pick([
              { d: `$${P}${S} = ${x}$ cm et $${Q}${S} = ${y}$ cm`, bon: arcs(x, y), i: 'Tu connais trois longueurs : quel instrument sert à reporter une longueur dans toutes les directions ?', j: `Le point $${S}$ est à $${x}$ cm de $${P}$ : il est sur un cercle. Lequel ?`,
                s: `$${S}$ est à $${x}$ cm de $${P}$ : il est sur le cercle de centre $${P}$ et de rayon $${x}$ cm. Il est aussi à $${y}$ cm de $${Q}$. On trace donc deux arcs, et $${S}$ est à leur intersection.`,
                f: [[arcs(y, x), `Tu as échangé les rayons. Relis les données : à quelle distance de $${P}$ se trouve $${S}$ ?`], [angles(al, be), 'Aucun angle n\'est donné : on ne peut pas les tracer. Utilise seulement les longueurs connues.'], [mixte(P, 90, P, x), 'Rien ne dit que ce triangle a un angle droit. Utilise seulement les longueurs connues.']] },
              { d: `$\\widehat{${P}} = ${al}^\\circ$ et $${P}${S} = ${x}$ cm`, bon: mixte(P, al, P, x), i: 'Tu connais un angle et une longueur. Où se trouve le sommet de cet angle ?', j: `L'angle est en $${P}$, et la longueur donnée part aussi de $${P}$.`,
                s: `L'angle donné a pour sommet $${P}$ : on le trace en $${P}$. Sur son côté, on reporte $${P}${S} = ${x}$ cm. Il reste à tracer $[${Q}${S}]$.`,
                f: [[mixte(Q, al, Q, x), `L'angle et la longueur sont placés en $${Q}$. Relis le nom de l'angle donné.`], [mixte(P, al, Q, x), `L'angle est bien placé. Mais la longueur donnée va de $${S}$ à quel point ?`], [arcs(x, l), `La longueur $${Q}${S}$ n'est pas donnée : on ne peut pas tracer l'arc de centre $${Q}$.`]] },
              { d: `$\\widehat{${P}} = ${al}^\\circ$ et $\\widehat{${Q}} = ${be}^\\circ$`, bon: angles(al, be), i: 'Une seule longueur est connue, et elle est déjà tracée. Que connais-tu d\'autre ?', j: `Chaque angle donné a son sommet à une extrémité de $[${P}${Q}]$.`,
                s: `Les deux angles ont leurs sommets aux extrémités de $[${P}${Q}]$. On les trace au rapporteur : leurs côtés se coupent en $${S}$.`,
                f: [[angles(be, al), `Tu as échangé les deux angles. Relis les données : quel angle est en $${P}$ ?`], [mixte(P, al, P, l), `La longueur $${P}${S}$ n'est pas donnée : seul $[${P}${Q}]$ mesure $${l}$ cm.`], [arcs(l, l), 'Les deux autres côtés ne sont pas donnés : on ne connaît pas les rayons des arcs.']] }
            ]);
            return qcm({
              title: 'Placer le troisième sommet', skill: 'Choisir une construction d\'après les données',
              statement: `On veut construire un triangle $${P}${Q}${S}$ avec $${P}${Q} = ${l}$ cm, ${V.d}. Le segment $[${P}${Q}]$ est déjà tracé.\n\nQue faire ensuite pour trouver le point $${S}$ ?`,
              bon: V.bon, faux: V.f, hint1: V.i, hint2: V.j, solution: V.s
            });
          },
          () => { // la base et sa hauteur, triangle posé de travers
            const t = cherche(() => { const b = rnd(5, 10), dehors = Math.random() < 0.35, d = dehors ? -rnd(2, 3) : rnd(2, b - 2), h = rnd(4, 7); return { b, d, h, u: Math.round(10 * Math.hypot(d, h)) / 10, v: Math.round(10 * Math.hypot(b - d, h)) / 10 }; },
              ({ b, h, u, v }) => { const l = [b, h, u, v].sort((x, y) => x - y); return l.every((x, i) => !i || x - l[i - 1] >= 0.4) && Math.abs(u * v - b * h) > 6; });
            const { b, d, h, u, v } = t, cm = (x) => `${txt(x)} cm`, dessine = (deg) => {
            const r = deg * Math.PI / 180, brut = [[0, 0], [b, 0], [d, h], [d, 0]].map(([x, y]) => [x * Math.cos(r) - y * Math.sin(r), -x * Math.sin(r) - y * Math.cos(r)]);
            const X = brut.map((p) => p[0]), Y = brut.map((p) => p[1]), e = Math.min(250 / (Math.max(...X) - Math.min(...X)), 215 / (Math.max(...Y) - Math.min(...Y)), 30), [A, B, S, H] = brut.map((p) => [p[0] * e, p[1] * e]);
            const E = etiquettes([[A, B], [B, S], [A, S], [S, H], [A, H]]);
            const f = fig(`Triangle de côtés ${cm(b)}, ${cm(u)} et ${cm(v)}. En rouge, une hauteur de ${cm(h)} : elle arrive à angle droit sur le côté de ${cm(b)}${d < 0 ? ', prolongé en pointillés' : ''}.`,
              polygone([A, B, S], { fond: C.bleu, f: 0.1, c: C.encre, w: 2 }) + (d < 0 ? L(A[0], A[1], H[0], H[1], { c: C.gris, w: 1.5, d: '5 4' }) : '') + L(S[0], S[1], H[0], H[1], { c: C.rouge, w: 2.2 }) + droit(H, d < 0 ? A : (d < b / 2 ? B : A), S) + E(S, H, cm(h), { c: C.rouge }) + E(A, S, cm(u)) + E(A, B, cm(b)) + E(B, S, cm(v)));
            return { f, net: E.net() };
            }, essais = melange([20, 40, 65, 115, 140, 160, 200, 220, 245, 295, 320, 340]).map(dessine), { f } = essais.find((z) => z.net) || essais[0];
            return qcm({
              title: 'Choisir la base et la hauteur', skill: 'Associer une base et la hauteur correspondante',
              statement: `La hauteur est tracée en rouge.${f}Quel calcul donne l'aire de ce triangle, en cm² ?`, bon: `$${demi(nb(b), nb(h))}$`,
              faux: melange([[`$${demi(nb(u), nb(h))}$`, `La hauteur rouge n'est pas perpendiculaire au côté de $${nb(u)}$ cm. Cherche le petit carré.`], [`$${demi(nb(v), nb(h))}$`, `La hauteur rouge n'est pas perpendiculaire au côté de $${nb(v)}$ cm. Cherche le petit carré.`], [`$${demi(nb(b), nb(u))}$`, `Le côté de $${nb(u)}$ cm n'est pas perpendiculaire à l'autre : ce n'est pas une hauteur.`]]).slice(0, 2).concat([[`$${nb(b)} \\times ${nb(h)}$`, 'Ce calcul donne l\'aire d\'un rectangle. Quelle part de ce rectangle le triangle occupe-t-il ?']]),
              hint1: 'Cherche le petit carré : il montre à quel côté la hauteur est perpendiculaire.', hint2: 'La base est ce côté-là, même s\'il n\'est pas en bas.',
              solution: `Le codage montre que la hauteur de $${nb(h)}$ cm est perpendiculaire au côté de $${nb(b)}$ cm : c'est la base à choisir.\n\nOn multiplie ces deux longueurs, puis on divise par $2$ : $${demi(nb(b), nb(h))}$. Les autres côtés ne servent pas.`
            });
          },
          () => { // aire sur quadrillage : base horizontale ou verticale
            const t = cherche(() => { const b = rnd(3, 7), h = rnd(2, 5), s = rnd(1, 3), k = rnd(1, 9); return { b, h, s, k }; }, ({ b, s, h, k }) => new Set([b * h / 2, b * h, b + h, b * (h + 1) / 2, (b + 1) * h / 2, (b + 1) * (h + 1) / 2]).size === 6 && s + b <= 9 && b !== h && k !== s && Math.abs(k - s) <= b + 2), { b, h, s, k } = t, debout = Math.random() < 0.5, bas = rnd(1, 6 - h);
            let P = [[s, bas], [s + b, bas], [k, bas + h]];
            if (Math.random() < 0.5) P = P.map(([x, y]) => [x, 7 - y]);
            const c = debout ? 7 : 10, l = debout ? 10 : 7;
            if (debout) P = P.map(([x, y]) => [y, x]);
            const f = quadrillage(c, l, 26, `Triangle sur un quadrillage de ${c} carreaux sur ${l}. ${CASES} Sommets : ${coord(P)}.`, (p) => polygone(P.map(p), { fond: C.bleu, f: 0.22, c: C.bleu, w: 2.4 }) + P.map((X) => point(p(X), C.bleu)).join(''));
            return exo({
              title: 'Aire d\'un triangle sur un quadrillage', skill: 'Lire une base et une hauteur sur un quadrillage',
              statement: `Chaque carreau est un carré de $1$ cm de côté.${f}Quelle est l'aire de ce triangle, en cm² ?`, answer: rep(b * h / 2),
              hint1: 'Choisis comme base le côté qui suit une ligne du quadrillage. La hauteur se compte dans l\'autre direction.', hint2: `La base mesure $${b}$ cm. Compte maintenant la hauteur, jusqu'au troisième sommet.`,
              solution: `Le côté ${debout ? 'vertical' : 'horizontal'} sert de base : il mesure $${b}$ cm. La hauteur, ${debout ? 'horizontale' : 'verticale'}, mesure $${h}$ cm.\n\nL'aire est $${demi(b, h)} = ${nb(b * h / 2)}$ cm².`,
              fautes: [{ a: rep(b * h), m: 'C\'est l\'aire du rectangle de même base et de même hauteur. Le triangle en occupe la moitié.' }, { a: rep(b + h), m: 'Tu as additionné la base et la hauteur. Pour une aire, on les multiplie, puis on divise par $2$.' }, { a: [rep(b * (h + 1) / 2), rep((b + 1) * h / 2), rep((b + 1) * (h + 1) / 2)], m: 'As-tu compté les lignes au lieu des carreaux ? Une longueur se compte en carreaux, d\'un sommet à l\'autre.' }]
            });
          }
        ],
        2: [
          () => { // triangles possibles, avec des longueurs et des angles
            const cotes = (ok) => { const [x, y] = [rnd(3, 9), rnd(3, 9)], z = ok ? rnd(Math.max(x, y) + 1, x + y - 1) : x + y + rnd(0, 3), s = x + y; return { k: `c${ok}${z === s}`, v: ok, t: `Trois côtés de ${G.atelier.liste(melange([x, y, z]).map((e) => `$${e}$ cm`))}`, p: ok ? `$${x} + ${y} = ${s}$ et $${s} > ${z}$ : les arcs se coupent.` : z === s ? `$${x} + ${y} = ${z}$ : les trois points sont alignés, le triangle est aplati.` : `$${x} + ${y} = ${s}$ et $${s} < ${z}$ : les arcs ne se coupent pas.` }; };
            const deux = (ok) => { const s = ok ? rnd(120, 172) : rnd(182, 210), x = rnd(s - 100, 100); return { k: `d${ok}`, v: ok, t: `Un côté de $${rnd(4, 9)}$ cm, avec des angles de $${x}^\\circ$ et $${s - x}^\\circ$ à ses extrémités`, p: ok ? `$${x} + ${s - x} = ${s}$, plus petit que $180$ : le troisième angle mesure $${180 - s}^\\circ$.` : `$${x} + ${s - x} = ${s}$, plus grand que $180$ : c'est impossible, les côtés des angles ne se coupent pas.` }; };
            const trois = (ok) => { const x = rnd(35, 70), y = rnd(35, 70), z = 180 - x - y + (ok ? 0 : pick([-20, -10, 10, 20])); return { k: `t${ok}`, v: ok, t: `Trois angles de $${x}^\\circ$, $${y}^\\circ$ et $${z}^\\circ$`, p: `$${x} + ${y} + ${z} = ${x + y + z}$${ok ? ' : la somme des angles est bien $180^\\circ$.' : ', et non $180$ : c\'est impossible.'}` }; };
            const iso = (ok) => { const x = rnd(3, 6), z = ok ? 2 * x - rnd(1, 2) : 2 * x + rnd(1, 3); return { k: `i${ok}`, v: ok, t: `Un triangle isocèle, avec deux côtés de $${x}$ cm et un côté de $${z}$ cm`, p: `$${x} + ${x} = ${2 * x}$ et $${2 * x} ${ok ? '>' : '<'} ${z}$ : ${ok ? 'les arcs se coupent' : 'les deux côtés égaux sont trop courts'}.` }; };
            const l = cherche(() => [cotes(true), cotes(false), pick([cotes, iso])(Math.random() < 0.5), deux(Math.random() < 0.5), trois(Math.random() < 0.5)], (z) => new Set(z.map((x) => x.t)).size === 5);
            return multi({
              titre: 'Quels triangles peut-on construire ?', competence: 'Savoir si des données permettent de construire un triangle',
              sujet: 'Certaines de ces données sont impossibles : aucun vrai triangle (non aplati) ne leur correspond.', question: 'Quelles données correspondent à un vrai triangle ?', propositions: melange(l).slice(0, 5).map(({ t, v, p }) => ({ t, v, p })),
              indice: 'Deux contrôles servent ici : la somme des angles, et la somme des deux petites longueurs.', indice2: 'Deux angles d\'un triangle ont une somme plus petite que $180^\\circ$. Les deux petits côtés, bout à bout, dépassent le plus grand.'
            });
          },
          () => { // choisir la droite utile
            const [R, S, U] = pick(NOMS), cote_ = `[${S}${U}]`;
            const X = { hauteur: `la hauteur issue de $${R}$`, mediane: `la médiane issue de $${R}$`, mediatrice: `la médiatrice de $${cote_}$` };
            const V = pick([
              ['hauteur', `Un jardin a la forme d'un triangle $${R}${S}${U}$. On part de $${R}$ et on veut rejoindre le mur $${cote_}$ par le chemin le plus court. Les angles en $${S}$ et en $${U}$ sont aigus.`, 'Le chemin le plus court d\'un point à une droite est perpendiculaire à cette droite', 'Le plus court chemin d\'un point à une droite forme un angle particulier avec elle.'],
              ['hauteur', `Un terrain a la forme d'un triangle $${R}${S}${U}$. On connaît la longueur $${S}${U}$. On veut calculer l'aire avec cette base : il faut encore une longueur, mesurée sur une droite.`, `Avec la base $${cote_}$, il faut la longueur du segment perpendiculaire à cette base, qui part de $${R}$`, 'Rappelle-toi la formule de l\'aire : que doit-on connaître en plus de la base ?'],
              ['mediane', `Un champ a la forme d'un triangle $${R}${S}${U}$. On veut le partager en deux parcelles de même aire, avec une clôture droite qui part de $${R}$.`, 'Une médiane partage un triangle en deux triangles de même aire', 'Les deux parcelles auront la même hauteur. Que faut-il pour leurs bases ?'],
              ['mediane', `On cherche le centre de gravité d'une plaque triangulaire $${R}${S}${U}$. On a déjà tracé la médiane issue de $${S}$. On veut une deuxième droite, qui passe par $${R}$.`, 'Le centre de gravité est le point commun des médianes', 'Le centre de gravité est le point commun de trois droites. Lesquelles ?'],
              ['mediatrice', `Trois arbres forment un triangle $${R}${S}${U}$. On veut placer un banc à la même distance des arbres $${S}$ et $${U}$, sans autre condition.`, `Les points à égale distance de $${S}$ et de $${U}$ sont ceux de la médiatrice de $${cote_}$`, 'La donnée est une égalité de distances. Quelle droite est formée de tous ces points ?'],
              ['mediatrice', `On veut tracer le cercle qui passe par les trois sommets d'un triangle $${R}${S}${U}$. On a déjà tracé la médiatrice de $[${R}${S}]$. On cherche une deuxième droite qui passe aussi par le centre.`, 'Le centre du cercle circonscrit est le point commun des médiatrices', 'Le centre est à la même distance des trois sommets.']
            ]), k = V[0];
            const M = { hauteur: 'Une hauteur sert quand on a besoin d\'un angle droit avec un côté : pour une aire ou un plus court chemin.', mediane: 'Une médiane sert à partager une aire en deux, ou à trouver le point d\'équilibre.', mediatrice: 'Une médiatrice sert quand un point doit être à la même distance de deux autres.' };
            const autre = { hauteur: [`la hauteur issue de $${S}$`, `Cette hauteur part de $${S}$ et arrive sur le côté $[${R}${U}]$. Relis de quel point part la droite cherchée.`], mediane: [`la médiane issue de $${U}$`, `Cette médiane part de $${U}$. Relis de quel point part la droite cherchée.`], mediatrice: [`la droite $(${S}${U})$`, `Sur cette droite, un seul point est à la même distance de $${S}$ et de $${U}$. On cherche une droite dont tous les points conviennent.`] }[k];
            return qcm({
              title: 'Quelle droite pour ce problème ?', skill: 'Choisir la droite remarquable utile', statement: `${V[1]}\n\nQuelle droite faut-il tracer ?`,
              bon: X[k], faux: Object.keys(X).filter((x) => x !== k).map((x) => [X[x], M[x]]).concat([autre]), hint1: 'Que veut-on obtenir : un angle droit, deux aires égales ou deux distances égales ?', hint2: V[3], solution: `${V[2]}. Il faut donc tracer **${X[k]}**.`
            });
          },
          () => { // programme de construction à remettre dans l'ordre
            const [R, S, U] = pick(NOMS), l = rnd(6, 10), x = rnd(4, l - 1), y = cherche(() => rnd(4, l - 1), (z) => z !== x && z + x > l + 1), al = 5 * rnd(6, 16);
            const V = pick([
              [`un triangle $${R}${S}${U}$ avec $${R}${S} = ${l}$ cm, $\\widehat{${R}} = ${al}^\\circ$ et $${R}${U} = ${x}$ cm`, [`Tracer le segment $[${R}${S}]$, de $${l}$ cm.`, `Au rapporteur, tracer une demi-droite d'origine $${R}$ qui fait un angle de $${al}^\\circ$ avec ce segment.`, `Sur cette demi-droite, placer le point $${U}$ à $${x}$ cm de $${R}$.`, `Relier le point $${U}$ au point $${S}$.`], 'On trace ce que l\'on connaît, dans l\'ordre où chaque étape utilise la précédente.'],
              [`un triangle $${R}${S}${U}$ avec $${R}${S} = ${l}$ cm, $${R}${U} = ${x}$ cm et $${S}${U} = ${y}$ cm`, [`Tracer le segment $[${R}${S}]$, de $${l}$ cm.`, `Tracer un premier arc, de centre $${R}$ et de rayon $${x}$ cm.`, `Tracer un deuxième arc, de centre $${S}$ et de rayon $${y}$ cm, qui coupe le premier.`, `Nommer $${U}$ le point où les deux arcs se coupent.`, `Relier $${U}$ aux deux extrémités du premier segment.`], 'Le troisième sommet est le point commun des deux arcs.'],
              [`le cercle circonscrit à un triangle $${R}${S}${U}$`, [`Tracer un triangle $${R}${S}${U}$.`, 'Tracer la médiatrice d\'un premier côté.', 'Tracer une deuxième médiatrice, celle d\'un autre côté.', 'Nommer $O$ le point où ces deux médiatrices se coupent.', `Pointer le compas en $O$ et tracer le cercle qui passe par $${R}$.`], 'Deux médiatrices suffisent pour trouver le centre du cercle circonscrit.'],
              [`le centre de gravité d'un triangle $${R}${S}${U}$`, [`Tracer un triangle $${R}${S}${U}$.`, `Placer le milieu $L$ d'un premier côté, $[${S}${U}]$.`, `Tracer la première médiane, $(${R}L)$.`, 'Placer ensuite le milieu d\'un autre côté, puis tracer la deuxième médiane.', 'Nommer $Q$ le point où les deux médianes se coupent.'], 'Deux médianes suffisent pour trouver le centre de gravité.'],
              [`la hauteur issue de $${R}$ dans un triangle $${R}${S}${U}$ dont l'angle en $${S}$ est obtus`, [`Tracer un triangle $${R}${S}${U}$ avec un angle obtus en $${S}$.`, `Prolonger le côté $[${U}${S}]$ au-delà de $${S}$.`, `Poser un côté de l'angle droit de l'équerre sur ce prolongement, puis la faire glisser jusqu'à $${R}$.`, `Tracer le long de l'équerre la droite qui passe par $${R}$.`, 'Coder l\'angle droit au pied de la hauteur obtenue.'], 'Quand un angle est obtus, on prolonge un côté avant de tracer la hauteur.']
            ]);
            return ordre({
              titre: 'Programme de construction dans l\'ordre', competence: 'Écrire un programme de construction', sujet: `On veut construire ${V[0]}. Les étapes du programme sont mélangées.`, etapes: V[1], retenir: V[2],
              indice: 'Une étape ne peut utiliser que des points déjà placés et des traits déjà tracés.'
            });
          }
        ],
        3: [
          () => { // travail d'élève : cinq lignes, une erreur qui change de place
            const [R, S, U] = pick(NOMS), b = 2 * rnd(3, 8), h = cherche(() => rnd(3, 9), (x) => x !== b), c = cherche(() => h + rnd(1, 3), (x) => x !== b && x * x - h * h < b * b), k = rnd(1, 5), H = 'H';
            const base = k === 1 ? c : b, haut = k === 3 ? c : h, nomBase = k === 1 ? `${R}${S}` : `${S}${U}`, p = base * haut, div = k === 2 ? '' : ' \\div 2', faux4 = (b / 2) * (h / 2), res = k === 2 ? p : k === 4 ? faux4 : p / 2, vrai = b * h / 2, A = '\\mathcal{A}';
            const L_ = [`La base $[${nomBase}]$ va avec la hauteur $[${R}${H}]$.`, `$${A} = ${nomBase} \\times ${R}${H}${div}$`, `$${A} = ${base} \\times ${haut}${div}$`, k === 2 ? `$${A} = ${p}$` : k === 4 ? `$${A} = ${b / 2} \\times ${nb(h / 2)} = ${nb(faux4)}$` : `$${A} = ${p} \\div 2 = ${nb(res)}$`, `L'aire du triangle est $${nb(res)}$ ${k === 5 ? 'cm' : 'cm²'}.`];
            const M = ['', `La hauteur $[${R}${H}]$ est perpendiculaire au côté opposé à $${R}$, donc à $[${S}${U}]$. La base $[${R}${S}]$ a une autre hauteur.`, 'Il manque la division par $2$ : cette formule donne l\'aire du rectangle.', `La longueur $${c}$ cm est celle du côté $[${R}${S}]$. La hauteur $[${R}${H}]$ mesure $${h}$ cm.`, `On a divisé les deux nombres par $2$, donc divisé deux fois. On divise le produit $${b * h}$ une seule fois.`, 'Une aire s\'exprime en cm², et non en cm.'];
            return exo({
              title: 'Trouver l\'erreur : aire d\'un triangle', skill: 'Contrôler un calcul d\'aire',
              statement: `Dans le triangle $${R}${S}${U}$, la hauteur issue de $${R}$ coupe $[${S}${U}]$ en $${H}$. On donne $${S}${U} = ${b}$ cm, $${R}${H} = ${h}$ cm et $${R}${S} = ${c}$ cm. Voici le calcul de l'aire fait par un élève.\n\n${L_.map((t, i) => `**Ligne ${i + 1}** : ${t}`).join('\n\n')}\n\nQuelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*`, answer: String(k),
              hint1: 'Fais un schéma avec les trois longueurs. Vérifie ensuite chaque ligne : la base, la formule, les longueurs, le calcul, l\'unité.', hint2: `Fais ton propre calcul : l'aire juste est $${nb(vrai)}$ cm². Compare ensuite ligne par ligne.`,
              solution: `La première ligne fausse est la **ligne ${k}**. ${M[k]}\n\n**Travail corrigé.** L'aire est $${demi(b, h)} = ${nb(vrai)}$ cm².`,
              fautes: [1, 2, 3, 4, 5].filter((i) => i !== k).map((i) => ({ a: String(i), m: NEUTRE }))
            });
          },
          () => { // effet d'un changement de dimensions
            const [p, q] = pick([[2, 3], [3, 2], [2, 4], [4, 2], [3, 3], [2, 0.5], [0.5, 2], [4, 0.5], [0.5, 4], [1, 2], [3, 1], [1, 3], [1, 0.5], [0.5, 0.5], [0.5, 1]]), S = 4 * rnd(3, 15), r = S * p * q;
            const verbe = (x) => ({ 1: 'on ne change pas', 2: 'on double', 3: 'on triple', 4: 'on multiplie par $4$', 0.5: 'on divise par $2$' }[x]), effet = (x, s) => (x === 1 ? `${s} ne change pas` : x < 1 ? `${s} est divisée par $2$` : `${s} est multipliée par $${x}$`);
            const suite = (s, x) => (x === 1 ? `$${nb(s)}$` : x < 1 ? `$${nb(s)} \\div 2 = ${nb(s / 2)}$` : `$${nb(s)} \\times ${x} = ${nb(s * x)}$`), F = [];
            if (p !== 1 && q !== 1) F.push({ a: [rep(S * p), rep(S * q)], m: 'Tu as tenu compte d\'un seul changement. La base et la hauteur changent toutes les deux.' }, ...(p + q === 1 ? [] : [{ a: rep(S * (p + q)), m: 'Tu as additionné les deux effets. L\'aire dépend d\'un produit : les effets se multiplient.' }]));
            if (r !== S) F.push({ a: rep(S), m: 'C\'est l\'aire de départ. Essaie avec un triangle précis, dont tu choisis la base et la hauteur.' });
            if (![S, S * p, S * q, S * (p + q)].includes(r / 2)) F.push({ a: rep(r / 2), m: 'As-tu divisé une fois de trop par $2$ ? L\'aire de départ est déjà celle du triangle.' });
            return exo({
              title: 'Changer la base et la hauteur', skill: 'Prévoir l\'effet d\'un changement de dimensions sur une aire',
              statement: `Un triangle a une aire de $${S}$ cm². Sur un logiciel de géométrie, ${verbe(p)} la longueur de sa base et ${verbe(q)} celle de la hauteur correspondante.\n\nQuelle est l'aire du nouveau triangle, en cm² ?`, answer: rep(r),
              hint1: 'L\'aire est la moitié du produit de la base par la hauteur. Que devient ce produit ?', hint2: `Commence par la base seule : ${effet(p, 'elle')}, donc l'aire ${p === 1 ? 'reste la même' : p < 1 ? 'est divisée par $2$' : `est multipliée par $${p}$`}.`,
              solution: `Quand la base est multipliée ou divisée par un nombre, l'aire l'est aussi. C'est pareil pour la hauteur.\n\n• Base : ${effet(p, 'elle')}. L'aire devient ${suite(S, p)} cm².\n• Hauteur : ${effet(q, 'elle')}. L'aire devient ${suite(S * p, q)} cm².\n\nL'aire du nouveau triangle est $${nb(r)}$ cm².`, fautes: F
            });
          },
          () => { // même aire, formes différentes
            const P = pick([12, 8, 6]), paires = (x) => [[2, 3], [3, 2], [2, 4], [4, 2], [3, 3], [3, 4], [4, 3], [4, 4]].filter(([b, h]) => (b * h === P) === x);
            const un = ([b, h]) => { const s = rnd(0, 4 - b), a = rnd(0, 4), v = Math.random() < 0.5, r = Math.random() < 0.5; return { b, h, P: [[s, 0], [s + b, 0], [a, h]].map(([x, y]) => [x, r ? 4 - y : y]).map(([x, y]) => (v ? [y, x] : [x, y])) }; };
            const l = cherche(() => [un(pick(paires(true))), ...melange([true, pick([true, false]), pick([true, false]), false, pick([true, false])]).map((x) => un(pick(paires(x))))], (z) => new Set(z.map((t) => JSON.stringify(t.P))).size === 6 && z.slice(1).filter((t) => t.b * t.h === P).length <= 4);
            const T_ = l.map((t, i) => t.P.map(([x, y]) => [x + 1 + 5 * (i % 3), y + 1 + (i < 3 ? 5 : 0)]));
            const f = (rang) => quadrillage(16, 11, 20, `Six triangles sur un quadrillage de 16 carreaux sur 11. ${CASES} ${T_.map((t, i) => `${i ? `Triangle ${rang(i)}` : 'Triangle bleu'} : ${coord(t)}.`).join(' ')}`, (p) => T_.map((t, i) => { const X = t.map(p), g = [(X[0][0] + X[1][0] + X[2][0]) / 3, (X[0][1] + X[1][1] + X[2][1]) / 3]; return polygone(X, { fond: i ? C.orange : C.bleu, f: i ? 0.18 : 0.45, c: i ? C.orange : C.bleu, w: 2 }) + (i ? T(g[0], g[1] + 5, rang(i), { t: 15, g: 700, h: 1 }) : ''); }).join(''));
            const q = multi({
              titre: 'Triangles de même aire sur un quadrillage', competence: 'Comparer des aires avec la base et la hauteur', sujet: 'Chaque carreau a la même taille.§F', question: 'Quels triangles ont la même aire que le triangle bleu ?',
              propositions: l.slice(1).map((t, i) => ({ t: `Le triangle §${i + 1}`, v: t.b * t.h === P, p: `Base $${t.b}$ carreaux, hauteur $${t.h}$ carreaux : l'aire est $${demi(t.b, t.h)} = ${nb(t.b * t.h / 2)}$ carreaux${t.b * t.h === P ? ', comme le triangle bleu' : ''}.` })),
              indice: 'Chaque triangle a un côté qui suit une ligne du quadrillage. Choisis-le comme base.', indice2: `Le triangle bleu a une base de $${l[0].b}$ carreaux et une hauteur de $${l[0].h}$ carreaux.`
            });
            // les choix sont mélangés : on numérote les triangles dans l'ordre où ils sont proposés
            const suite = [...q.statement.matchAll(/§(\d)/g)].map((m) => +m[1]), rang = (i) => suite.indexOf(i) + 1;
            q.statement = q.statement.replace(/§(\d)/g, (m, i) => `$${rang(+i)}$`).replace('§F', () => f(rang));
            return q;
          }
        ],
        4: [
          () => { // aucun côté sur les lignes : on encadre par un rectangle
            const t = cherche(() => { const w = rnd(5, 9), h = rnd(4, 6); return { w, h, p: rnd(1, h - 1), q: rnd(1, w - 1) }; }, ({ w, h, p, q }) => { const e = [w * p, (w - q) * (h - p), q * h], o = (e[0] + e[1] + e[2]) / 2, l = [w * h / 2, w * h, o, w * h - o], k = e.map((x) => w * h - o + x / 2); return w * h - p * q >= 12 && w !== h && new Set(l).size === 4 && !k.some((x) => l.includes(x)); }), { w, h, p, q } = t, mx = Math.random() < 0.5, my = Math.random() < 0.5;
            const place = ([x, y]) => [1 + (mx ? w - x : x), 1 + (my ? h - y : y)], P = [[0, 0], [w, p], [q, h]].map(place), K = [[0, 0], [w, 0], [w, h], [0, h]].map(place), dbl = [w * p, (w - q) * (h - p), q * h], ote = dbl.reduce((x, y) => x + y, 0) / 2, r = w * h - ote;
            const des = (u, plus) => quadrillage(w + 2, h + 2, u, `Triangle sur un quadrillage de ${w + 2} carreaux sur ${h + 2}. ${CASES} Sommets : ${coord(P)}.${plus ? ' Un rectangle en pointillés passe par les trois sommets.' : ''}`, (pp) => (plus ? polygone(K.map(pp), { fond: C.orange, f: 0.16, c: C.orange, w: 2, d: '6 4' }) : '') + polygone(P.map(pp), { fond: C.bleu, f: 0.3, c: C.bleu, w: 2.4 }) + P.map((X) => point(pp(X), C.bleu)).join(''));
            return exo({
              title: 'Triangle de travers sur un quadrillage', skill: 'Calculer une aire par soustraction',
              statement: `Aucun côté de ce triangle ne suit les lignes du quadrillage. Chaque carreau est un carré de $1$ cm de côté.${des(26)}Quelle est l'aire de ce triangle, en cm² ?`, answer: rep(r),
              hint1: 'Encadre le triangle par un rectangle qui suit les lignes du quadrillage. Que faut-il enlever ?', hint2: `Ce rectangle mesure $${w}$ cm sur $${h}$ cm. Il faut enlever trois triangles rectangles.`,
              solution: `On encadre le triangle par un rectangle de $${w}$ cm sur $${h}$ cm. Son aire est $${w} \\times ${h} = ${w * h}$ cm².${des(Math.min(24, Math.floor(268 / (w + 2))), true)}On enlève trois triangles rectangles, d'aires $${demi(w, p)} = ${nb(w * p / 2)}$ cm², $${demi(w - q, h - p)} = ${nb((w - q) * (h - p) / 2)}$ cm² et $${demi(q, h)} = ${nb(q * h / 2)}$ cm².\n\nEn tout, on enlève $${nb(ote)}$ cm². Il reste $${w * h} - ${nb(ote)} = ${nb(r)}$ cm².`,
              fautes: [{ a: rep(w * h / 2), m: 'Tu as pris la moitié du rectangle. Ce n\'est vrai que si un côté du triangle est aussi un côté du rectangle.' }, { a: rep(w * h), m: 'C\'est l\'aire du rectangle qui entoure le triangle. Il reste des morceaux à enlever.' }, { a: rep(ote), m: 'C\'est l\'aire des morceaux à enlever. On demande celle du triangle.' }].concat([{ a: dbl.map((x) => rep(w * h - ote + x / 2)), m: 'Tu as peut-être oublié un des trois triangles rectangles à enlever.' }])
            });
          },
          () => { // deux triangles de même hauteur
            const [R, S, U] = pick(NOMS), tout = Math.random() < 0.5;
            const faux = (a, b, h) => { const s1 = a * h / 2, s2 = b * h / 2; return [{ a: rep(h), m: `C'est la hauteur issue de $${R}$. Il reste à calculer l'aire demandée.` }, tout ? { a: rep(s2), m: `C'est l'aire du triangle $${R}L${U}$. On demande celle du grand triangle.` } : { a: rep(s1 + s2), m: `C'est l'aire du grand triangle $${R}${S}${U}$. Relis le nom du triangle demandé.` }, { a: rep(tout ? 2 * s1 : s1), m: `Ce serait juste si $L$ était le milieu de $[${S}${U}]$. Compare les deux longueurs données.` }, { a: rep(2 * (tout ? s1 + s2 : s2)), m: 'Tu as peut-être oublié de diviser par $2$ à la fin : la hauteur trouvée sert dans la formule de l\'aire du triangle.' }, { a: rep(tout ? s1 + b : s1 + b - a), m: 'Tu as peut-être ajouté des centimètres à des cm². Cherche d\'abord la hauteur commune aux deux triangles.' }]; };
            const t = cherche(() => ({ a: rnd(2, 9), b: rnd(2, 9), h: rnd(3, 10) }), ({ a, b, h }) => a !== b && a + b <= 14 && a * h / 2 + b - a > 0 && nets((tout ? a + b : b) * h / 2, faux(a, b, h))), { a, b, h } = t, s1 = a * h / 2, s2 = b * h / 2, r = tout ? s1 + s2 : s2, k = 240 * a / (a + b), sx = rnd(50, 190);
            const f = fig(`Triangle ${R}${S}${U}. Le point L est sur le côté [${S}${U}]. ${S}L = ${a} cm et L${U} = ${b} cm. Le triangle ${R}${S}L est colorié en bleu.`, polygone([[sx, 0], [0, 130], [k, 130]], { fond: C.bleu, f: 0.28, w: 2 }) + polygone([[sx, 0], [k, 130], [240, 130]], { w: 2 }) + nom([sx, 0], R, [sx, 100]) + nom([0, 130], S, [120, 100]) + nom([240, 130], U, [120, 100]) + T(k, 149, 'L', { g: 700 }) + T(k / 2, 149, `${a} cm`, { t: 13 }) + T((k + 240) / 2, 149, `${b} cm`, { t: 13 }));
            return exo({
              title: 'Deux triangles côte à côte', skill: 'Comparer les aires de deux triangles de même hauteur',
              statement: `Le point $L$ est sur le côté $[${S}${U}]$, avec $${S}L = ${a}$ cm et $L${U} = ${b}$ cm.${f}La figure n'est pas en vraie grandeur. L'aire du triangle $${R}${S}L$ est $${nb(s1)}$ cm². Quelle est l'aire du triangle $${R}${tout ? S : 'L'}${U}$, en cm² ?`, answer: rep(r),
              hint1: `Les triangles $${R}${S}L$ et $${R}L${U}$ ont une longueur en commun, utile pour les aires. Laquelle ?`, hint2: `Avec la base $[${S}L]$, calcule la hauteur issue de $${R}$ : $${a} \\times h = 2 \\times ${nb(s1)}$.`,
              solution: `La hauteur issue de $${R}$ est perpendiculaire à la droite $(${S}${U})$ : c'est la même pour les deux triangles.\n\n• Dans le triangle $${R}${S}L$ : $${a} \\times h = 2 \\times ${nb(s1)} = ${nb(2 * s1)}$, donc $h = ${nb(2 * s1)} \\div ${a} = ${h}$ cm.\n• Dans le triangle $${R}${tout ? S : 'L'}${U}$, la base mesure ${tout ? `$${a} + ${b} = ${a + b}$` : `$${b}$`} cm.\n\nSon aire est $${demi(tout ? a + b : b, h)} = ${nb(r)}$ cm².`,
              fautes: faux(a, b, h)
            });
          },
          () => { // trouver un point avec deux droites
            const v = rnd(0, 2), t = cherche(() => ({ x: rnd(1, 3), y: rnd(1, 3), m: rnd(1, 3), n: rnd(1, 3), u: rnd(1, 9), w: rnd(1, 9) }), ({ x, y, m, n, u, w }) => {
              const R = [x, y], S = [x + 2 * m, y], K = [x, y + 2 * n], M = v === 0 ? [x + m, y + n] : v === 1 ? [x + m, w] : [u, y + n];
              return m !== n && M[0] !== M[1] && M[0] <= 8 && M[1] <= 8 && (v === 0 || (u !== x && w !== y && u !== x + m && w !== y + n && u !== x + 2 * m && w !== y + 2 * n && u > x && u < x + 2 * m + 2 && w > y && w < y + 2 * n + 2 && u < 9 && w < 9)) && S[0] < 9 && K[1] < 9 && R;
            }), { x, y, m, n, u, w } = t, R = [x, y], S = [x + 2 * m, y], K = [x, y + 2 * n], X = v === 0 ? [x + m, y + n] : v === 1 ? [x + m, w] : [u, y + n], cp = (Z) => `(${Z[0]};${Z[1]})`, cl = (Z) => `(${Z[0]} ; ${Z[1]})`;
            const indices = v === 0 ? ['Le trésor est à la même distance des points $R$, $S$ et $K$.'] : v === 1 ? ['Le trésor est à la même distance de $R$ et de $S$.', 'Il est sur la hauteur issue de $T$ du triangle $RKT$.'] : ['Le trésor est à la même distance de $R$ et de $K$.', 'Il est sur la hauteur issue de $T$ du triangle $RST$.'];
            const pts = [[...R, 'R'], [...S, 'S'], [...K, 'K']].concat(v ? [[u, w, 'T']] : []), mH = `la médiatrice de $[RS]$ est verticale et passe par $(${x + m} ; ${y})$`, mV = `la médiatrice de $[RK]$ est horizontale et passe par $(${x} ; ${y + n})$`;
            return exo({
              title: 'Carte au trésor', skill: 'Utiliser les médiatrices et les hauteurs pour trouver un point',
              statement: `Voici une carte au trésor.${repere({ x: [0, 9], y: [0, 9], l: 290, norme: true, pasX: 1, pasY: 1, points: pts })}${indices.join(' ')}\n\nQuelles sont les coordonnées du trésor ? *Écrire (abscisse ; ordonnée).*`, answer: cp(X),
              hint1: v ? 'Chaque phrase donne une droite. Le trésor est à l\'intersection des deux droites.' : 'Où sont tous les points à la même distance de $R$ et de $S$ ? Et de $R$ et de $K$ ?', hint2: `Un point à la même distance de deux points est sur une médiatrice : ${v === 2 ? mV : mH}.`,
              solution: v === 0 ? `Le trésor est le centre du cercle circonscrit au triangle $RSK$ : il est sur les médiatrices.\n\n• Première droite : ${mH}.\n• Deuxième droite : ${mV}.\n\nElles se coupent au point $${cl(X)}$ : c'est le trésor.`
                : `Le trésor est à l'intersection de deux droites.\n\n• À égale distance de deux points : ${v === 1 ? mH : mV}.\n• La hauteur issue de $T$ est perpendiculaire au côté opposé, $[${v === 1 ? 'RK' : 'RS'}]$. Ce côté est ${v === 1 ? 'vertical : la hauteur est donc horizontale' : 'horizontal : la hauteur est donc verticale'}, et elle passe par $T$.\n\nElles se coupent au point $${cl(X)}$ : c'est le trésor.`,
              fautes: [{ a: [cp([x + m, y]), cp([x, y + n])].filter((z, i) => !v || i === v - 1), m: 'C\'est le milieu d\'un segment : il remplit une condition, mais pas toutes. Trace la médiatrice en entier.' }, { a: [cp(R), cp(S), cp(K)].concat(v ? [cp([u, w])] : []), m: 'C\'est un des points déjà marqués sur la carte. Le trésor doit remplir toutes les conditions.' }].concat(v ? [{ a: cp([x + m, y + n]), m: 'Ce point est à la même distance de $R$, $S$ et $K$. Relis la deuxième phrase : elle parle d\'une hauteur.' }] : [])
            });
          },
          () => { // dénombrer des triangles
            const n = rnd(7, 15, [8]), objet = pick(['allumettes', 'cure-dents', 'pailles', 'bâtonnets']), tous = []; let plats = 0;
            for (let x = 1; x <= n; x++) for (let y = x; y <= n; y++) { const z = n - x - y; if (z < y) continue; if (x + y > z) tous.push([x, y, z]); else plats++; }
            const L_ = tous.map((t) => `$${t.join(' + ')}$`), max = Math.max(...tous.map((t) => t[2])), compte = Math.random() < 0.6, tout = /pailles|allum/.test(objet) ? 'toutes' : 'tous';
            const base = `On dispose de $${n}$ ${objet} de même longueur. On les met bout à bout pour former un triangle, en les utilisant ${tout}, sans en casser.`;
            const suite = `Le plus grand côté doit être strictement plus court que la somme des deux autres. Il compte donc moins de la moitié des $${n}$ ${objet} : au plus $${max}$.`;
            return exo(compte ? {
              title: 'Triangles en bâtonnets', skill: 'Chercher tous les triangles possibles', statement: `${base}\n\nCombien de triangles différents peut-on former ? Deux triangles qui ont les mêmes longueurs de côtés comptent pour un seul.`, answer: String(tous.length),
              hint1: 'Cherche trois nombres entiers dont la somme est imposée. Attention : trois longueurs ne donnent pas toujours un triangle.', hint2: `Le plus grand côté compte au plus $${max}$ ${objet}. Range les cas selon ce plus grand côté.`,
              solution: `${suite}\n\nOn range les sommes possibles selon le plus grand côté, sans dépasser $${max}$. On trouve ${G.atelier.liste(L_)}.\n\nOn peut former $${tous.length}$ triangles différents.`,
              fautes: [{ a: String(tous.length + plats), m: 'As-tu gardé toutes les sommes possibles ? Certaines donnent des côtés trop courts pour se rejoindre.' }]
            } : {
              title: 'Triangles en bâtonnets', skill: 'Chercher tous les triangles possibles', statement: `${base}\n\nCombien ${objet === 'allumettes' ? 'd\'' : 'de '}${objet} y a-t-il **au plus** sur le plus grand côté ?`, answer: String(max),
              hint1: 'Essaie avec un très grand côté : les deux autres peuvent-ils encore se rejoindre ?', hint2: `Les deux autres côtés, bout à bout, doivent dépasser le plus grand. Partage les $${n}$ ${objet} en deux groupes.`,
              solution: `Le plus grand côté doit être strictement plus court que la somme des deux autres.\n\n• Avec $${max}$ sur le plus grand côté, il en reste $${n - max}$ pour les deux autres, et $${n - max} > ${max}$ : c'est possible, par exemple avec ${L_[tous.findIndex((t) => t[2] === max)]}.\n• Avec $${max + 1}$, il en resterait $${n - max - 1}$ : ce n'est pas assez.\n\nLe plus grand côté compte au plus $${max}$ ${objet}.`,
              fautes: [{ a: String(n - 2), m: 'Il resterait un seul élément pour chacun des deux autres côtés. Pourraient-ils se rejoindre ?' }, { a: String(max + 1), m: 'Compte ce qui reste pour les deux autres côtés : est-ce assez pour dépasser le plus grand ?' }, { a: String(Math.floor(n / 3)), m: 'C\'est le partage en trois côtés presque égaux. Le plus grand côté peut être plus long.' }]
            });
          }
        ]
      };
    }
  });
})();

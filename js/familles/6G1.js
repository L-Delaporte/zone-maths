/**
 * 6G1 (6e, Droites, segments, distances, milieu et cercle) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/6G1.js, qui lit les énoncés et les descriptions des figures.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, txt, pl, rep, exo, qcm, multi, ordre, tableau } = G.atelier;
  const { C, fig, T, L, rect, polygone, cercle, point, fleche } = G.atelierFigures;
  /** Noms de points : jamais A à E, lettres des boutons */
  const pts = (n) => tire([...'GHKMNPRSTUV'], n);
  const N = (x, y, s, c = C.encre) => T(x, y, s, { g: 700, c, h: 1 });
  const range = (n) => [...Array(n).keys()];

  // Droite portant quatre points alignés : place de chacun, et appartenance
  const FORMES = {
    '[]': { t: (P, Q) => `[${P}${Q}]`, dans: (x, p, q) => (x - p) * (x - q) <= 0 },
    '()': { t: (P, Q) => `(${P}${Q})`, dans: () => true },
    '[)': { t: (P, Q) => `[${P}${Q})`, dans: (x, p, q) => (x - p) * (q - p) >= 0 }
  };

  // Zones formées par deux cercles : arcs de cercle en petites lignes
  const arc = (x, R, a, b) => range(31).map((i) => { const t = a + (b - a) * i / 30; return [x + R * Math.cos(t), R * Math.sin(t)]; });
  const zone = (k, d, R, S) => {
    const a = Math.acos((R * R + d * d - S * S) / (2 * R * d)), b = Math.acos((S * S + d * d - R * R) / (2 * S * d)), p = Math.PI;
    if (k === 0) return arc(0, R, -a, a).concat(arc(d, S, p - b, p + b));
    if (k === 1) return arc(0, R, a, 2 * p - a).concat(arc(d, S, p + b, p - b));
    return arc(d, S, p + b, 3 * p - b).concat(arc(0, R, a, -a));
  };

  // Trois cercles : un point bien visible dans chacune des huit régions
  const CENTRES = [[0, 0], [88, 0], [44, -76]], NOMS = [[-13, 11], [101, 11], [44, -92]];
  const huit = (R) => range(8).map((k) => {
    let best = null;
    for (let x = -100; x <= 190; x += 4) for (let y = -170; y <= 90; y += 4) {
      const e = CENTRES.map(([a, b], i) => Math.hypot(x - a, y - b) - R[i]);
      if (e.some((v, i) => (v < 0) !== Boolean(k >> i & 1))) continue;
      const m = Math.min(...e.map(Math.abs), ...CENTRES.concat(NOMS).map(([a, b]) => Math.hypot(x - a, y - b) - 7), 20) - Math.hypot(x - 44, y + 25) / 1000;
      if (!best || m > best[2]) best = [x, y, m];
    }
    return best;
  });

  Object.assign(G, {
    fautes_6G1(q, o) {
      const titre = q.title.replace(/^Défi : /, '').replace(/’/g, "'"), texte = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
      const n = o.nombres(texte), rep1 = Number(String(q.answer).replace(',', '.'));
      const D = (x) => o.decimal(x, 3);
      switch (titre) {
        case 'Milieu d\'un segment': {
          const [x] = n;
          return rep1 < x
            ? [{ a: D(2 * x), m: 'Tu as doublé la longueur du segment. Le milieu partage le segment en deux : un morceau est plus court que le segment entier.' }, { a: D(x), m: 'C\'est la longueur du segment entier. On demande la distance d\'une extrémité au milieu.' }]
            : [{ a: D(x / 2), m: 'Tu as pris la moitié. Relis l\'énoncé : est-ce le segment entier ou un seul morceau qui est donné ?' }, { a: D(x), m: 'C\'est la longueur donnée, celle d\'un seul morceau. On demande le segment entier.' }];
        }
        case 'Retrouver la longueur d\'un segment à partir de son milieu':
          return [{ a: D(n[0] / 2), m: 'Tu as divisé par $2$. La longueur donnée est déjà celle d\'une moitié : le segment entier est plus long.' }, { a: D(n[0]), m: 'C\'est la longueur d\'un seul des deux morceaux. On demande le segment entier.' }];
        case 'Notations : droite, segment, demi-droite':
          return [{ a: /^\[..\]$/, m: 'Deux crochets : la figure s\'arrête aux deux points. C\'est un segment.' },
            { a: /^\(..\)$/, m: 'Deux parenthèses : le trait continue des deux côtés. C\'est une droite.' },
            { a: /^\[..\)$/, m: 'Un crochet, puis une parenthèse : c\'est une demi-droite, qui a pour origine le premier point.' },
            { a: /^..$/, m: 'Sans crochet ni parenthèse : c\'est une longueur, donc un nombre.' }]
            // Points « E » et « N » : « en » dans le message passerait pour la réponse
            .filter((x) => !/^\$\(?..\)?\$$/.test(q.options[q.correctIndex]) || !x.m.replace(/[ ()]/g, '').toLowerCase().includes(q.options[q.correctIndex].replace(/[$()]/g, '').toLowerCase()));
        case 'Notations':
          return [{ a: /droite passant/, m: 'Pour une droite, on écrit des parenthèses : elle continue des deux côtés.' }, { a: /demi-droite/, m: 'Une demi-droite s\'écrit avec un crochet et une parenthèse. Ici, regarde les deux signes.' }, { a: /longueur/, m: 'Une longueur est un nombre. On l\'écrit sans crochet ni parenthèse.' }];
        case 'Reconnaître un quadrilatère particulier':
          return [{ a: /^un carré/, m: 'Un carré a quatre angles droits et aussi quatre côtés de même longueur. Vérifie les deux conditions dans l\'énoncé.' },
            { a: /losange/, m: 'Le losange de ce choix a quatre côtés de même longueur, mais pas d\'angle droit. Compare avec l\'énoncé.' },
            { a: /rectangle/, m: 'Le rectangle de ce choix a quatre angles droits, mais ses côtés ne sont pas tous égaux. Compare avec l\'énoncé.' },
            { a: /quelconque/, m: 'L\'énoncé donne des informations sur les angles et sur les côtés : elles suffisent pour un nom plus précis.' }];
        case 'Diamètre d\'un cercle':
          return [{ a: D(n[0] / 2), m: 'Tu as divisé par $2$. C\'est le rayon qui est donné : le diamètre est formé de deux rayons.' }, { a: D(n[0]), m: 'C\'est le rayon, donné dans l\'énoncé. Le diamètre traverse tout le cercle.' }];
        case 'Rayon et diamètre d\'un cercle': case 'Rayon et diamètre':
          return [{ a: D(2 * n[0]), m: 'Tu as multiplié par $2$. C\'est le diamètre qui est donné : le rayon est plus court.' }, { a: D(n[0]), m: 'C\'est le diamètre, donné dans l\'énoncé. Le rayon va seulement du centre au cercle.' }];
        case 'Lire un rayon sur une figure': case 'Lire un diamètre sur une figure': {
          const x = o.nombres((q.statement.match(/aria-label="([^"]*)"/) || ['', ''])[1])[0];
          return rep1 < x
            ? [{ a: D(x), m: 'Tu as recopié la longueur de $[AB]$, qui traverse tout le cercle. $[OM]$ part du centre.' }, { a: D(2 * x), m: 'Tu as doublé la longueur de $[AB]$. $[OM]$ est-il plus long ou plus court que $[AB]$ ?' }]
            : [{ a: D(x), m: 'Tu as recopié la longueur de $[OM]$, qui part du centre. $[AB]$ traverse tout le cercle.' }, { a: D(x / 2), m: 'Tu as pris la moitié de $OM$. $[AB]$ est-il plus long ou plus court que $[OM]$ ?' }];
        }
        case 'Points alignés : somme de longueurs':
          return [{ a: D(Math.abs(n[0] - n[1])), m: 'Tu as soustrait. Fais un schéma : on demande le segment entier, formé des deux morceaux.' }, { a: [D(n[0]), D(n[1])], m: 'C\'est la longueur d\'un seul morceau. On demande la distance entre les deux points les plus éloignés.' }];
        case 'Points alignés : différence de longueurs':
          return [{ a: D(n[1]), m: 'C\'est le morceau donné dans l\'énoncé. On demande la longueur de l\'autre morceau.' }, { a: D(n[0] + n[1]), m: 'Tu as additionné. La plus grande longueur est déjà celle du segment entier : un morceau est plus court.' }];
        case 'Distance d\'un point extérieur au cercle': {
          const [r, t] = o.nombres((q.statement.match(/aria-label="([^"]*)"/) || ['', ''])[1]);
          return [{ a: D(r), m: 'C\'est le rayon, donc la longueur $OM$. On demande $MN$, la partie qui est en dehors du cercle.' }, { a: D(t), m: 'C\'est la longueur $ON$, qui part du centre. On demande $MN$, qui part du cercle.' }, { a: D(r + t), m: 'Tu as additionné le rayon et $ON$. Sur la figure, $[MN]$ n\'est qu\'une partie de $[ON]$.' }];
        }
        case 'Position d\'un point par rapport à un cercle':
          return [{ a: /^sur le cercle/, m: 'Sur le cercle, la distance au centre est exactement égale au rayon. Compare les deux nombres de l\'énoncé.' }, { a: /intérieur/, m: 'À l\'intérieur, la distance au centre est plus petite que le rayon. Compare les deux nombres de l\'énoncé.' }, { a: /extérieur/, m: 'À l\'extérieur, la distance au centre est plus grande que le rayon. Compare les deux nombres de l\'énoncé.' }];
        case 'Droites parallèles et perpendiculaires':
          return [{ a: /^parallèles/, m: 'Trace les trois droites dans l\'ordre de l\'énoncé, avec les angles droits codés. Les deux droites de la question se coupent-elles ?' },
            { a: /^perpendiculaires/, m: 'Trace les trois droites en respectant l\'énoncé. Les deux droites de la question forment-elles un angle droit ?' },
            { a: /sécantes/, m: 'Fais un schéma précis à la règle et à l\'équerre. Ces deux droites se coupent-elles ? Si oui, quel angle forment-elles ?' }, { a: /savoir/, m: 'Les deux informations suffisent. Relis les trois propriétés sur les droites perpendiculaires et parallèles.' }];
        case 'Points à une distance donnée et périmètre': {
          const [d, r, s] = n;
          return [{ a: [D(r + s), D(d + r), D(d + s)], m: 'Tu as additionné deux longueurs seulement. Le périmètre est la somme des trois côtés du triangle.' }, { a: D(d + 2 * r + 2 * s), m: 'Tu as utilisé les diamètres. Les côtés du triangle partent des centres : ce sont des rayons.' }];
        }
        case 'Vocabulaire du cercle':
          return [{ a: /^un diamètre/, m: 'Un diamètre relie deux points du cercle en passant par le centre. Vérifie les deux conditions.' }, { a: /^un rayon/, m: 'Un rayon a une extrémité au centre et l\'autre sur le cercle. Où sont les extrémités de ce segment ?' }, { a: /corde/, m: 'La corde de ce choix relie deux points du cercle sans passer par le centre. Vérifie les deux conditions.' }, { a: /arc/, m: 'Un arc est un morceau du cercle : il est courbe. Ici, on parle d\'un segment.' }];
        case 'Diagonales d\'un rectangle': {
          const [x] = n;
          if (rep1 < x) return [{ a: D(x), m: 'C\'est la longueur d\'une diagonale entière. Le point d\'intersection la partage en deux.' }, { a: D(2 * x), m: 'Tu as doublé. La longueur demandée est une partie d\'une diagonale, elle est donc plus courte.' }];
          return rep1 > x
            ? [{ a: D(x), m: 'C\'est la longueur donnée, qui va d\'un sommet au point d\'intersection. On demande une diagonale entière.' }, { a: D(x / 2), m: 'Tu as pris la moitié. La longueur donnée est-elle déjà celle d\'une demi-diagonale ?' }]
            : [{ a: [D(x / 2), D(2 * x)], m: 'On demande une diagonale entière, et l\'énoncé donne l\'autre diagonale entière. Que sait-on des diagonales d\'un rectangle ?' }];
        }
        case 'Milieux successifs': {
          const [c] = n;
          return [{ a: D(c / 2), m: 'C\'est la moitié du segment de départ. Place le deuxième milieu sur ton schéma, puis repasse le segment demandé.' }, { a: D(rep1 === c / 4 ? 3 * c / 4 : c / 4), m: 'C\'est la distance de l\'autre côté du deuxième milieu. Repasse sur ton schéma le segment demandé.' }, { a: D(c), m: 'C\'est la longueur du segment de départ. Le segment demandé n\'en est qu\'une partie.' }];
        }
        case 'Point sur un cercle ?':
          return [{ a: /Seulement \$?[BS]/, m: 'Tu as comparé avec $10$ cm. L\'énoncé donne le diamètre : calcule d\'abord le rayon.' }, { a: / et \$?[BS]/, m: 'Tous les points d\'un cercle sont à la même distance du centre. Ces deux points sont à des distances différentes de $O$.' }, { a: / et \$?[CT]/, m: 'Tu as pris aussi un point du disque. Sur le cercle, la distance au centre est exactement le rayon.' }];
        case 'Trouver l\'erreur : rayon et diamètre':
          return [{ a: ['1', '2', '3'].filter((x) => x !== q.answer), m: 'Vérifie chaque ligne dans l\'ordre, avec un dessin. On cherche la première ligne qui dit quelque chose de faux.' }];
        case 'Corriger l\'erreur : rayon et diamètre':
          return [{ a: String((texte.match(/Ligne 3[\s\S]*?(\d+)\D*Ce travail/) || ['', '0'])[1]), m: 'C\'est le résultat du travail faux. Reprends les lignes une par une, à partir d\'un dessin.' }];
        case 'Chaîne de milieux':
          return [...(rep1 === n[0] / 2 ? [] : [{ a: D(n[0] / 2), m: 'C\'est la moitié du segment de départ. Écris la distance de chaque point à la première extrémité, puis soustrais.' }]), { a: D(n[0]), m: 'C\'est la longueur du segment de départ. Le segment demandé n\'en est qu\'une partie.' }, { a: [1, 2, 3, 5, 6, 7].map((k) => k * n[0] / 8).filter((x) => x !== rep1).map(D), m: 'Reprends les milieux un par un. Chaque milieu est au centre d\'un segment dont les extrémités changent à chaque étape.' }];
        case 'Deux cercles qui se touchent':
          return [{ a: D(Math.abs(n[0] - n[1])), m: 'Tu as soustrait les rayons. Le point de contact est entre les deux centres : fais un schéma.' }, { a: D(2 * n[0] + 2 * n[1]), m: 'Tu as utilisé les diamètres. D\'un centre au point de contact, la distance est un rayon.' }];
        case 'Deux cercles':
          return [{ a: '1', m: 'Tu as soustrait les rayons. Le point de contact est entre les deux centres : fais un schéma.' }, { a: '12', m: 'Tu as utilisé les diamètres. D\'un centre au point de contact, la distance est un rayon.' }];
        case 'Deux cercles qui se touchent : rayon inconnu':
          return [{ a: D(n[0] + n[1]), m: 'Tu as additionné. La distance entre les centres est déjà la somme des deux rayons.' }, { a: D(n[1]), m: 'C\'est le rayon donné dans l\'énoncé. On demande celui de l\'autre cercle.' }, { a: D(Math.abs(n[0] - 2 * n[1])), m: 'Tu as retiré le diamètre du premier cercle. Entre les centres, il n\'y a qu\'un rayon de chaque cercle.' }];
        case 'Cercle et droite : combien de points communs ?':
          return [{ a: ['0', '1', '2', '3'].filter((x) => x !== q.answer), m: 'Compare la distance du centre à la droite avec le rayon, puis trace le cercle : la droite passe-t-elle à l\'intérieur, au bord ou à l\'extérieur ?' }];
        case 'Points à distances données de deux points':
          return [{ a: /infinité/, m: 'Il y a une infinité de points sur un seul cercle. Ici, les points doivent être sur les deux cercles à la fois.' }, { a: /./, m: 'Trace les deux cercles à la règle et au compas. Compare la distance entre les centres avec la somme et l\'écart des rayons.' }];
        case 'Milieux de deux segments consécutifs': {
          const un = n.length === 1, x = n[n.length - 1];
          return un
            ? [{ a: D(x), m: 'C\'est la distance entre les deux milieux. Le segment demandé est plus long : il dépasse chaque milieu.' }, { a: D(x / 2), m: 'Tu as pris la moitié. La distance entre les milieux est déjà formée de deux moitiés.' }]
            : [{ a: D(x - n[0] / 2), m: 'C\'est la distance du point commun au deuxième milieu. On demande le segment entier.' }, { a: D(Math.abs(x - n[0])), m: 'Tu as retiré tout le premier segment. Entre les deux milieux, il n\'y a que la moitié de ce segment.' }, { a: D(2 * x), m: 'C\'est la distance entre les deux points extrêmes. Relis le nom du segment demandé.' }];
        }
        default: return [];
      }
    },

    familles_6G1() {
      return {
        1: [
          () => { // droite, demi-droite ou segment : lire la figure
            const [P, Q] = pts(2), k = rnd(0, 3), a = rnd(-22, 22) * Math.PI / 180, s = pick([1, -1]);
            const at = (t) => [t * Math.cos(a), t * Math.sin(a)], de = [-55, -55, 0, 0][k], fin = [165, 110, 165, 110][k]; // droite, vers P, vers Q, segment
            const M = (t) => at(s > 0 ? t : 110 - t), f = [M(de), M(fin)], n = (t, x) => { const [u, v] = M(t); return point([u, v]) + N(u + 15 * Math.sin(a), v - 13 * Math.cos(a), x); };
            const F = [`(${P}${Q})`, `[${Q}${P})`, `[${P}${Q})`, `[${P}${Q}]`];
            const dit = ['Le trait passe par les deux points et continue des deux côtés.', `Le trait commence en ${Q}, passe par ${P} et continue.`, `Le trait commence en ${P}, passe par ${Q} et continue.`, 'Le trait s\'arrête aux deux points.'][k];
            const m = [`Avec deux parenthèses, le trait continue des deux côtés. Le trait dépasse-t-il les deux points ?`, `Cette demi-droite commence en $${Q}$ et continue après $${P}$. Où le trait s'arrête-t-il ?`, `Cette demi-droite commence en $${P}$ et continue après $${Q}$. Où le trait s'arrête-t-il ?`, 'Avec deux crochets, le trait s\'arrête aux deux points. Regarde s\'il en dépasse un.'];
            return qcm({
              title: 'Nommer ce qui est tracé', skill: 'Lire et utiliser les notations de la géométrie',
              statement: `${fig(`Deux points ${P} et ${Q}. ${dit}`, L(...f[0], ...f[1], { c: C.bleu, w: 3 }) + n(0, P) + n(110, Q))}Quelle notation désigne la figure bleue ?`,
              bon: `$${F[k]}$`, faux: [0, 1, 2, 3].filter((i) => i !== k).map((i) => [`$${F[i]}$`, m[i]]),
              hint1: 'Le trait s\'arrête-t-il à un point, à deux points ou à aucun ?', hint2: 'Un crochet se place du côté où l\'on s\'arrête. Une parenthèse se place du côté où l\'on continue.',
              solution: `${dit.replace(/\b([A-Z])\b/g, (x, l) => (l === P || l === Q ? `$${l}$` : x))}\n\nC'est ${['une droite', 'une demi-droite', 'une demi-droite', 'un segment'][k]} : on la note $${F[k]}$.`.replace('un segment : on la note', 'un segment : on le note')
            });
          },
          () => { // rayon, diamètre, corde : les reconnaître sur un cercle
            const [R, D1, D2, K1, K2, E1, E2] = pts(7), t0 = rnd(-30, 30), s = pick([1, -1]), k = rnd(0, 2), r = 74;
            const P = (deg, d = r) => { const t = (t0 + s * deg) * Math.PI / 180; return [d * Math.cos(t), -d * Math.sin(t)]; };
            const Z = { [R]: P(62), [D1]: P(0), [D2]: P(180), [K1]: P(218), [K2]: P(318), [E1]: P(128), [E2]: P(100, 116) }, tr = (A, B) => L(...A, ...B, { w: 2.4 });
            const nm = (x, [u, v]) => { const d = Math.hypot(u, v), e = d > r + 5 ? 1 : (d + 15) / d; return point([u, v]) + N(u * e + (d > r + 5 ? 14 * s : 0), v * e + 5, x); };
            const S = [`$[O${R}]$`, `$[${D1}${D2}]$`, `$[${K1}${K2}]$`, `$[${E1}${E2}]$`], mot = ['un rayon', 'un diamètre', 'une corde, mais pas un diamètre'];
            const m = [`$[O${R}]$ part du centre et s'arrête sur le cercle. Est-ce ce que l'on cherche ?`, `$[${D1}${D2}]$ relie deux points du cercle et passe par le centre $O$. Est-ce ce que l'on cherche ?`, `$[${K1}${K2}]$ relie deux points du cercle, sans passer par le centre $O$. Est-ce ce que l'on cherche ?`, `$${E2}$ n'est pas sur le cercle : $[${E1}${E2}]$ n'est ni un rayon, ni une corde.`];
            return qcm({
              title: 'Lire le vocabulaire sur un cercle', skill: 'Utiliser les mots rayon, corde et diamètre',
              statement: `${fig(`Cercle de centre O. Sur le cercle : ${R}, ${D1}, ${D2}, ${K1}, ${K2} et ${E1}. En dehors : ${E2}. Segments tracés : [O${R}] ; [${D1}${D2}], qui passe par O ; [${K1}${K2}] ; [${E1}${E2}].`, cercle(0, 0, r, { c: C.bleu, w: 2.4 }) + tr([0, 0], Z[R]) + tr(Z[D1], Z[D2]) + tr(Z[K1], Z[K2]) + tr(Z[E1], Z[E2]) + point([0, 0]) + N(...P(270, 18).map((v, i) => v + 5 * i), 'O') + Object.entries(Z).map(([x, p]) => nm(x, p)).join(''))}Le cercle a pour centre $O$. Quel segment est **${mot[k]}** ?`,
              bon: S[k], faux: melange([0, 1, 2, 3].filter((i) => i !== k)).map((i) => [S[i], m[i]]),
              hint1: 'Pour chaque segment, regarde où sont ses deux extrémités.', hint2: ['Un rayon relie le centre à un point du cercle.', 'Un diamètre relie deux points du cercle et passe par le centre.', 'Une corde relie deux points du cercle. Si elle passe par le centre, c\'est un diamètre.'][k],
              solution: [`Le segment ${S[0]} relie le centre $O$ au point $${R}$ du cercle : c'est **un rayon**.`, `Les points $${D1}$ et $${D2}$ sont sur le cercle, et le segment passe par $O$ : ${S[1]} est **un diamètre**.`, `Les points $${K1}$ et $${K2}$ sont sur le cercle, et le segment ne passe pas par $O$ : ${S[2]} est **une corde**, mais pas un diamètre.`][k]
            });
          },
          () => { // ∈ ou ∉ : une seule phrase vraie
            const p = pts(5), ext = p[4], X = [0, 78, 156, 234].map((x) => x + rnd(-12, 12)), haut = pick([-1, 1]), au = rnd(60, 180);
            const dans = (x, f, a, b) => x !== 4 && FORMES[f].dans(x, a, b), T1 = [];
            for (const x of range(5)) for (const f of ['[]', '()', '[)']) for (const a of range(4)) for (const b of range(4)) if (a !== b && a !== x && b !== x && (f === '[)' || a < b)) T1.push([x, f, a, b]);
            const phrase = ([x, f, a, b], oui) => `$${p[x]} ${oui ? '\\in' : '\\notin'} ${FORMES[f].t(p[a], p[b])}$`;
            const v = pick(['[]', '[)', '()', '[)']), oui = pick([true, false]), bon = pick(T1.filter((t) => t[1] === v && dans(...t) === oui && (v === '()' || t[0] < 4)));
            const faux = cherche(() => tire(T1, 3).map((t) => [t, !dans(...t)]), (l) => new Set(l.map(([t]) => t[1])).size >= 2 && l.filter(([t]) => t[0] === 4).length < 2 && l.some(([, s]) => s !== oui) && !l.some(([t]) => t.join() === bon.join()));
            const mes = ([x, f, a, b], dit) => (x === 4 ? `$${ext}$ n'est pas sur la droite tracée. Le symbole $\\in$ veut dire « appartient à ».`
              : f === '()' ? `Une droite ne s'arrête pas : $${p[x]}$ est aussi sur la droite qui passe par $${p[a]}$ et $${p[b]}$.`
                : f === '[]' ? `Le segment s'arrête en $${p[a]}$ et en $${p[b]}$. ${dit ? `Le point $${p[x]}$ est en dehors.` : `Le point $${p[x]}$ est entre les deux.`}`
                  : `Cette demi-droite commence en $${p[a]}$ et va du côté de $${p[b]}$. ${dit ? `Le point $${p[x]}$ est de l'autre côté.` : `Suis-la avec le doigt : passe-t-elle par $${p[x]}$ ?`}`);
            const [x, f, a, b] = bon;
            const pourquoi = x === 4 ? `Le point $${ext}$ n'est pas sur la droite tracée` : f === '()' ? `La droite passe par $${p[a]}$ et $${p[b]}$, et ne s'arrête pas : $${p[x]}$ est dessus` : f === '[]' ? `Le segment s'arrête en $${p[a]}$ et en $${p[b]}$, et $${p[x]}$ ${oui ? 'est entre les deux' : 'n\'est pas entre les deux'}` : `La demi-droite commence en $${p[a]}$ et va du côté de $${p[b]}$ : ${oui ? `elle passe par $${p[x]}$` : `elle ne passe pas par $${p[x]}$`}`;
            return qcm({
              title: 'Avec le bon symbole', skill: 'Utiliser les symboles d\'appartenance',
              statement: `${fig(`Points placés sur une droite, de gauche à droite : ${p.slice(0, 4).join(', ')}. Le point ${ext} n'est pas sur la droite.`, L(-34, 0, 268, 0, { c: C.bleu }) + X.map((u, i) => point([u, 0]) + N(u, haut > 0 ? 23 : -12, p[i])).join('') + point([au, -38 * haut]) + N(au + 16, -38 * haut + 5, ext))}Quelle phrase est **vraie** ?`,
              bon: phrase(bon, oui), faux: faux.map(([t, s]) => [phrase(t, s), mes(t, s)]),
              hint1: 'Le symbole $\\in$ se lit « appartient à ». Le symbole $\\notin$ se lit « n\'appartient pas à ».', hint2: 'Pour chaque phrase, repasse avec le doigt la figure nommée : segment, demi-droite ou droite. Passe-t-elle par le point ?',
              solution: `${pourquoi}. Donc ${phrase(bon, oui)}.`
            });
          }
        ],
        2: [
          () => { // milieu : les deux conditions
            const [P, Q, M] = pts(3), a = rnd(3, 12), b = cherche(() => rnd(2, 2 * a - 1), (x) => x !== a), c = rnd(3, 9);
            const V = [
              [`$${M} \\in [${P}${Q}]$ et $${M}${P} = ${M}${Q}$.`, 'Le point est sur le segment, et à la même distance des extrémités : c\'est la définition du milieu.'],
              [`$${M} \\in [${P}${Q}]$, $${P}${Q} = ${2 * a}$ cm et $${P}${M} = ${a}$ cm.`, `Le deuxième morceau mesure $${2 * a} - ${a} = ${a}$ cm : les deux morceaux sont égaux.`],
              [`$[${P}${Q}]$ est un diamètre d'un cercle de centre $${M}$.`, 'Le centre est sur le diamètre, et à la même distance de ses deux extrémités.']];
            const F = [
              [`$${M}${P} = ${M}${Q} = ${c}$ cm.`, `Le point est à la même distance de $${P}$ et de $${Q}$, mais il n'est peut-être pas sur le segment.`],
              [`$${P}$ et $${Q}$ sont sur un cercle de centre $${M}$.`, 'Le centre est à la même distance des deux points, mais il n\'est peut-être pas sur le segment.'],
              [`$${M} \\in [${P}${Q}]$, $${P}${Q} = ${2 * a}$ cm et $${P}${M} = ${b}$ cm.`, `Le deuxième morceau mesure $${2 * a} - ${b} = ${2 * a - b}$ cm : les morceaux ne sont pas égaux.`],
              [`$${M} \\in (${P}${Q})$, $${P}${Q} = ${2 * a}$ cm et $${P}${M} = ${a}$ cm.`, `Le point est sur la droite, mais il peut être de l'autre côté de $${P}$, en dehors du segment.`],
              [`Les points $${P}$, $${M}$ et $${Q}$ sont alignés dans cet ordre.`, 'Le point est bien sur le segment, mais on ne sait rien des distances.']];
            const v = rnd(1, 2), k = pick([0, 1]);
            return multi({
              titre: 'Est-ce vraiment le milieu ?', competence: 'Utiliser la définition du milieu',
              sujet: `Dans chaque cas, on donne une ou plusieurs informations sur les points $${P}$, $${Q}$ et $${M}$.`, question: `Quels cas permettent d'affirmer que $${M}$ est le milieu de $[${P}${Q}]$ ?`,
              propositions: melange(tire(V, v).map(([t, p]) => ({ t, v: true, p })).concat(tire(F.filter((_, i) => i !== k), 4 - v).map(([t, p]) => ({ t, v: false, p })))),
              indice: 'Le milieu doit respecter deux conditions. Lesquelles ?', indice2: 'Il faut être sur le segment, et à la même distance des deux extrémités. Fais un petit schéma pour chaque cas.'
            });
          },
          () => { // milieu sur une règle qui ne commence pas à zéro
            const [P, Q, M] = pts(3), inv = rnd(0, 2) === 0, a = rnd(1, 6), l = cherche(() => rnd(3, 10), (x) => a + x <= 13 && x !== a && x !== 2 * a && (!inv || (x % 2 === 0 && x > 3))), b = a + l, m = a + l / 2, u = 24;
            const reg = (g, x, c) => point([g * u, -16], c) + N(g * u, -27, x, c), F = fig(`Règle graduée de 0 à 13 cm. ${P} est en face de la graduation ${a}. ${inv ? `${M}` : `${Q}`} est en face de la graduation ${inv ? m : b}.`,
              rect(-8, 0, 13 * u + 16, 38, { w: 1.6 }) + range(27).map((i) => L(i * u / 2, 0, i * u / 2, i % 2 ? 7 : 12, { w: 1.2 })).join('') + range(14).map((i) => T(i * u, 28, i, { t: 12 })).join('') + L(a * u, -16, (inv ? m : b) * u, -16, { c: C.bleu, w: 2.6 }) + reg(a, P) + reg(inv ? m : b, inv ? M : Q));
            return exo({
              title: 'Le milieu lu sur une règle', skill: 'Placer un milieu sur une règle graduée',
              statement: inv ? `${F}Le point $${M}$ est le milieu du segment $[${P}${Q}]$, mais $${Q}$ a été effacé. En face de quelle graduation était $${Q}$ ?` : `${F}En face de quelle graduation doit-on placer le milieu $${M}$ du segment $[${P}${Q}]$ ?`,
              answer: rep(inv ? b : m),
              hint1: 'Le segment ne commence pas en face de zéro : calcule d\'abord une longueur.', hint2: inv ? `$${P}${M} = ${m} - ${a} = ${m - a}$ cm. Quelle est la longueur $${M}${Q}$ ?` : `$${P}${Q} = ${b} - ${a} = ${l}$ cm. Prends la moitié, puis pars de $${P}$.`,
              solution: inv ? `$${P}${M} = ${m} - ${a} = ${m - a}$ cm.\n\n$${M}$ est le milieu, donc $${M}${Q} = ${m - a}$ cm aussi. On part de $${M}$ : $${m} + ${m - a} = ${b}$.\n\n$${Q}$ était en face de la graduation $${b}$.` : `$${P}${Q} = ${b} - ${a} = ${l}$ cm, et la moitié est $${nb(l / 2)}$ cm.\n\nOn part de $${P}$ : $${a} + ${nb(l / 2)} = ${nb(m)}$.\n\nLe milieu est en face de la graduation $${nb(m)}$.`,
              fautes: inv ? [{ a: String(m - a), m: `C'est la longueur $${P}${M}$. Il faut maintenant avancer sur la règle, à partir du milieu.` }, { a: String(l), m: `C'est la longueur $${P}${Q}$. On demande une graduation, et $${P}$ n'est pas en face de zéro.` }, { a: String(2 * m), m: `Tu as doublé la graduation de $${M}$. C'est la distance entre $${P}$ et $${M}$ qu'il faut reporter.` }]
                : [{ a: rep(l / 2), m: `C'est la moitié de la longueur. Pour trouver la graduation, pars de $${P}$, qui n'est pas en face de zéro.` }, { a: rep(b / 2), m: `Tu as pris la moitié de la graduation de $${Q}$. Le segment ne commence pas à zéro : calcule d'abord sa longueur.` }, { a: String(l), m: 'C\'est la longueur du segment. On demande la graduation du milieu.' }]
            });
          },
          () => { // combien de points dans le disque, sur le cercle, à l'extérieur
            const r = rnd(3, 8), k = rnd(0, 2), diam = rnd(0, 2) > 0, noms = pts(6).sort(), D = cherche(() => {
              const e = rnd(1, 2), i = rnd(1, 3); // e points sur le cercle, i à l'intérieur
              return melange([...range(e).map(() => r), ...range(i).map(() => r - rnd(1, 9) / 10 - rnd(0, 1)), ...range(6 - e - i).map(() => r + rnd(1, 9) / 10 + rnd(0, 2))]).map((x) => Math.round(x * 10) / 10);
            }, (l) => new Set(l).size >= 5);
            if (diam && r < 6 && (k !== 1 || D.filter((x) => x === r).length > 1)) D[D.findIndex((x) => x > r)] = 2 * r; // un point à la distance « diamètre », sauf si l'oubli de la division tombait juste
            const di = D.filter((x) => x < r).length, su = D.filter((x) => x === r).length, ex = 6 - di - su, R = [di + su, su, ex][k];
            const ou = ['dans le **disque**', 'sur le **cercle**', '**à l\'extérieur** du disque'][k], base = diam ? `Un cercle de centre $O$ a pour diamètre $${2 * r}$ cm.` : `Un cercle de centre $O$ a pour rayon $${r}$ cm.`;
            return exo({
              title: 'Compter les points d\'un disque', skill: 'Voir un cercle et un disque comme des ensembles de points',
              statement: `${base} On a mesuré la distance de six points au centre $O$.${tableau([['Point', 'Distance à $O$, en cm'], ...noms.map((x, i) => [`$${x}$`, `$${nb(D[i])}$`])])}Combien de ces points sont ${ou} ?`, answer: String(R),
              hint1: diam ? 'Avant de comparer, quelle longueur faut-il calculer ?' : 'Compare chaque distance au rayon.', hint2: ['Le disque est formé des points dont la distance au centre est inférieure ou égale au rayon.', 'Le cercle est formé des points dont la distance au centre est exactement égale au rayon.', 'À l\'extérieur, la distance au centre est plus grande que le rayon.'][k],
              solution: `${diam ? `Le rayon est $${2 * r} \\div 2 = ${r}$ cm. ` : ''}On compare chaque distance à $${r}$ cm.\n\n• Plus petite que $${r}$ cm : $${di}$ ${pl(di, 'point')}, à l'intérieur du cercle.\n• Égale à $${r}$ cm : $${su}$ ${pl(su, 'point')}, sur le cercle.\n• Plus grande que $${r}$ cm : $${ex}$ ${pl(ex, 'point')}, à l'extérieur du disque.\n\n${k ? '' : `Le disque contient aussi les points du cercle : $${di} + ${su} = ${R}$. `}La réponse est donc $${R}$.`,
              fautes: [...(k === 0 ? [{ a: String(di), m: 'As-tu compté les points situés exactement sur le cercle ? Ils sont aussi dans le disque.' }] : k === 2 ? [{ a: String(ex + su), m: 'As-tu compté les points situés exactement sur le cercle ? Ils sont encore dans le disque.' }] : []),
                { a: range(7).filter((x) => x !== R && !(k === 0 && x === di) && !(k === 2 && x === ex + su)).map(String), m: `${diam ? 'Commence par calculer le rayon. ' : ''}Compare le rayon à chaque distance, ligne par ligne : plus petite, égale ou plus grande.` }]
            });
          }
        ],
        3: [
          () => { // cercles identiques rangés dans un rectangle
            const r = rnd(5, 10) / 2, k = rnd(0, 1), [m, n] = cherche(() => [rnd(3, 6), rnd(2, 4)], ([x, y]) => x > y && (k ? y > 2 : x !== 4)), W = 2 * r * m, H = 2 * r * n, u = Math.min(46, 250 / m), quoi = pick(['biscuits ronds', 'petits pots ronds', 'boîtes rondes', 'savons ronds']);
            return exo({
              title: 'Des cercles rangés dans un rectangle', skill: 'Utiliser le rayon et le diamètre dans une figure composée',
              statement: `Des ${quoi} identiques remplissent un carton rectangulaire. On les voit de dessus.${fig(`Rectangle de longueur ${txt(W)} cm qui contient ${n} rangées de ${m} cercles identiques. Les cercles touchent leurs voisins et les bords.`, rect(0, 0, m * u, n * u, { w: 2.4 }) + range(m * n).map((i) => cercle((i % m + 0.5) * u, (Math.floor(i / m) + 0.5) * u, u / 2, { fond: C.orange, f: 0.2, w: 1.5 })).join('') + fleche([m * u / 2, n * u + 14], [m * u, n * u + 14], { w: 1.4 }) + fleche([m * u / 2, n * u + 14], [0, n * u + 14], { w: 1.4 }) + T(m * u / 2, n * u + 34, `${txt(W)} cm`))}Les cercles se touchent et touchent les bords. La longueur du carton est $${nb(W)}$ cm. ${k ? 'Quelle est sa **largeur**, en cm ?' : 'Quel est le **rayon** d\'un cercle, en cm ?'}`,
              answer: rep(k ? H : r),
              hint1: 'Combien de cercles sont alignés sur la longueur du carton ?', hint2: `La longueur contient $${m}$ diamètres. Calcule un diamètre.`,
              solution: `Sur la longueur, il y a $${m}$ cercles côte à côte, donc $${m}$ diamètres. Un diamètre mesure $${nb(W)} \\div ${m} = ${nb(2 * r)}$ cm.\n\n${k ? `Sur la largeur, il y a $${n}$ diamètres : $${n} \\times ${nb(2 * r)} = ${nb(H)}$ cm. La largeur du carton est $${nb(H)}$ cm.` : `Le rayon est la moitié du diamètre : $${nb(2 * r)} \\div 2 = ${nb(r)}$ cm.`}`,
              fautes: k ? [{ a: rep(2 * r), m: 'C\'est le diamètre d\'un seul cercle. Combien de cercles y a-t-il sur la largeur ?' }, { a: rep(n * r), m: 'Tu as compté un seul rayon par cercle. Chaque cercle occupe un diamètre.' }, { a: rep(Math.round(W / n * 100) / 100), m: `Tu as divisé la longueur par $${n}$. Sur la longueur, il y a $${m}$ cercles : calcule d'abord un diamètre.` }]
                : [{ a: rep(2 * r), m: 'C\'est le diamètre d\'un cercle, d\'un bord à l\'autre. On demande le rayon.' }, { a: rep(4 * r), m: 'Tu as multiplié le diamètre par $2$. Le rayon est plus court que le diamètre.' }, { a: rep(Math.round(W / 2 * 100) / 100), m: 'C\'est la moitié de la longueur du carton. Cherche d\'abord la place que prend un seul cercle.' }]
            });
          },
          () => { // programme de construction à remettre dans l'ordre
            const [P, Q, M, R] = pts(4), l = 2 * rnd(3, 6), r = rnd(3, 6), s = r + pick([-1, 1]), X = pick([
              ['On veut construire un cercle à partir d\'un de ses diamètres, puis une corde.', [`Tracer un segment $[${P}${Q}]$ de $${l}$ cm.`, `Placer le milieu $${M}$ de $[${P}${Q}]$.`, `Tracer le cercle de centre $${M}$ qui passe par $${P}$.`, `Placer un point $${R}$ sur ce cercle, ailleurs qu'en $${P}$ et en $${Q}$.`, `Tracer la corde $[${P}${R}]$.`], `Le rayon du cercle est la moitié de $${P}${Q}$, soit $${l / 2}$ cm.`],
              ['On veut construire un triangle dont on connaît les trois côtés, puis marquer un milieu.', [`Tracer un segment $[${P}${Q}]$ de $${r + s - 2}$ cm.`, `Tracer le cercle de centre $${P}$ et de rayon $${r}$ cm, puis le cercle de centre $${Q}$ et de rayon $${s}$ cm.`, `Nommer $${R}$ un des deux points communs à ces cercles.`, `Tracer les segments $[${P}${R}]$ et $[${Q}${R}]$.`, `Placer le milieu $${M}$ du côté $[${P}${R}]$ de ce triangle.`], `Le point $${R}$ est sur les deux cercles : $${P}${R} = ${r}$ cm et $${Q}${R} = ${s}$ cm.`],
              ['On veut construire deux droites parallèles à l\'aide d\'un cercle.', [`Tracer une droite $(d)$ et placer un point $${P}$ en dehors de cette droite.`, `Tracer la perpendiculaire à $(d)$ qui passe par $${P}$. Elle coupe $(d)$ en $${Q}$.`, `Tracer le cercle de centre $${P}$ qui passe par $${Q}$.`, `Nommer $${R}$ l'autre point commun à ce cercle et à la droite $(${P}${Q})$.`, `Tracer la perpendiculaire à $(${P}${Q})$ qui passe par $${R}$.`], `Les deux droites sont perpendiculaires à $(${P}${Q})$ : elles sont donc parallèles entre elles.`],
              ['On veut construire deux cercles dont l\'un passe par le centre de l\'autre.', [`Tracer un cercle de centre $${P}$ et de rayon $${r}$ cm.`, `Tracer un diamètre de ce cercle. Le nommer $[${Q}${R}]$.`, `Tracer le cercle de centre $${Q}$ qui passe par $${P}$.`, `Nommer $${M}$ un des deux points communs aux deux cercles.`, `Tracer le triangle $${P}${Q}${M}$.`], `Les trois côtés du triangle $${P}${Q}${M}$ sont des rayons : ils mesurent tous $${r}$ cm.`]]);
            return ordre({
              titre: 'Remettre une construction dans l\'ordre', competence: 'Comprendre un programme de construction', sujet: X[0], etapes: X[1], retenir: X[2],
              indice: 'Un point ou un cercle ne peut servir qu\'après avoir été tracé. Quelle étape n\'a besoin de rien ?', redaction: true
            });
          },
          () => { // zone coloriée : la décrire avec des distances
            const [P, Q] = pts(2), [r, s] = cherche(() => [rnd(3, 6), rnd(3, 6)], ([x, y]) => x !== y), d = r + s - pick([2, 2.5]), k = rnd(0, 2), u = 290 / (r + s + d), h = pick([1, -1]);
            const F = (a, b, c, e) => `à ${a} de $${b}$ cm de $${P}$ et à ${c} de $${e}$ cm de $${Q}$`, Z = [F('moins', r, 'moins', s), F('moins', r, 'plus', s), F('plus', r, 'moins', s)], ech = [F('moins', s, 'moins', r), F('moins', s, 'plus', r), F('plus', s, 'moins', r)][k];
            const m = ['Avec deux fois « moins de », la zone serait la partie commune aux deux disques.', `« Plus de » signifie : à l'extérieur du cercle. Cette zone serait dans le disque de centre $${P}$, en dehors de l'autre.`, `« Plus de » signifie : à l'extérieur du cercle. Cette zone serait dans le disque de centre $${Q}$, en dehors de l'autre.`];
            const rayon = (x, R, c, sg) => { const a = [-sg * 0.8 * R * u, h * 0.6 * R * u]; return L(x, 0, x + a[0], a[1], { c, d: '5 4', w: 1.6 }) + T(x + a[0] * 0.55 + sg * -2, a[1] * 0.55 + (h > 0 ? 20 : -11), `${R} cm`, { t: 13, h: 1 }); };
            return qcm({
              title: 'Décrire une zone coloriée', skill: 'Traduire une zone du plan avec des distances',
              statement: `${fig(`Cercle de centre ${P} et de rayon ${r} cm, cercle de centre ${Q} et de rayon ${s} cm. Ils se coupent. La zone coloriée est ${['à l\'intérieur des deux cercles', `à l'intérieur du cercle de centre ${P} et à l'extérieur de l'autre`, `à l'intérieur du cercle de centre ${Q} et à l'extérieur de l'autre`][k]}.`, polygone(zone(k, d * u, r * u, s * u), { fond: C.violet, f: 0.35, w: 0 }) + cercle(0, 0, r * u, { c: C.bleu }) + cercle(d * u, 0, s * u, { c: C.rouge }) + rayon(0, r, C.bleu, 1) + rayon(d * u, s, C.rouge, -1) + point([0, 0]) + point([d * u, 0]) + N(0, h > 0 ? -10 : 21, P) + N(d * u, h > 0 ? -10 : 21, Q))}Où sont les points de la zone coloriée, sans compter ceux des cercles ?`,
              bon: Z[k], faux: melange([0, 1, 2].filter((i) => i !== k).map((i) => [Z[i], m[i]]).concat([(k === 0 || (k === 1) === (s < r)) && rnd(0, 2) ? [ech, `Regarde bien les rayons : lequel des deux cercles a pour centre $${P}$ ?`] : [F('plus', r, 'plus', s), 'Avec deux fois « plus de », la zone serait en dehors des deux cercles.']])),
              hint1: 'La zone est-elle à l\'intérieur ou à l\'extérieur du premier cercle ? Et du deuxième ?', hint2: '« À moins de » : à l\'intérieur du cercle. « À plus de » : à l\'extérieur.',
              solution: `La zone est à ${k === 2 ? 'l\'extérieur' : 'l\'intérieur'} du cercle de centre $${P}$ et de rayon $${r}$ cm : ses points sont à ${k === 2 ? 'plus' : 'moins'} de $${r}$ cm de $${P}$.\n\nElle est à ${k === 1 ? 'l\'extérieur' : 'l\'intérieur'} du cercle de centre $${Q}$ et de rayon $${s}$ cm : ses points sont à ${k === 1 ? 'plus' : 'moins'} de $${s}$ cm de $${Q}$.`
            });
          },
          () => { // deux lampadaires : portion commune ou portion sombre
            const deux = pick([true, false]), [r, s, d] = cherche(() => [rnd(8, 16), rnd(8, 16), rnd(18, 36)], ([x, y, z]) => x !== y && x < z && y < z && (deux ? x + y - z : z - x - y) >= 2 && (deux ? x + y - z : z - x - y) <= 9 && new Set([Math.abs(x + y - z), Math.abs(x - y), z - x, z - y, x, y]).size === 6), R = Math.abs(r + s - d), [P, Q] = pts(2), u = 250 / d;
            const sch = fig(`Schéma de l'allée, de ${P} à ${Q} : ${d} m. Une première bande part de ${P} et mesure ${r} m. Une deuxième bande part de ${Q} et mesure ${s} m.`, L(0, 0, 250, 0) + rect(0, -24, r * u, 13, { fond: C.bleu, f: 0.4, w: 1 }) + rect(250 - s * u, 11, s * u, 13, { fond: C.orange, f: 0.4, w: 1 }) + point([0, 0]) + point([250, 0]) + N(-13, 5, P) + N(264, 5, Q) + T(r * u / 2, -30, `${r} m`, { t: 13, c: C.bleu }) + T(250 - s * u / 2, 40, `${s} m`, { t: 13, c: C.orange }));
            return exo({
              title: 'Deux lampadaires', skill: 'Résoudre un problème avec des distances à un point',
              statement: `Deux lampadaires, $${P}$ et $${Q}$, sont au bord d'une allée droite, à $${d}$ m l'un de l'autre. Le premier éclaire le sol jusqu'à $${r}$ m de $${P}$. Le deuxième éclaire jusqu'à $${s}$ m de $${Q}$.\n\nEntre $${P}$ et $${Q}$, quelle longueur d'allée est éclairée ${deux ? 'par **les deux** lampadaires à la fois' : 'par **aucun** des deux lampadaires'}, en mètres ?`, answer: String(R),
              hint1: `Trace un segment pour l'allée. Colorie la partie éclairée depuis $${P}$, puis celle éclairée depuis $${Q}$.`, hint2: `Le deuxième lampadaire éclaire à partir de $${d} - ${s} = ${d - s}$ m de $${P}$.`,
              solution: `${sch}Le premier lampadaire éclaire de $0$ à $${r}$ m de $${P}$. Le deuxième éclaire à partir de $${d} - ${s} = ${d - s}$ m de $${P}$.\n\n${deux ? `La partie commune va de $${d - s}$ m à $${r}$ m : elle mesure $${r} - ${d - s} = ${R}$ m.` : `La partie sombre va de $${r}$ m à $${d - s}$ m : elle mesure $${d - s} - ${r} = ${R}$ m.`}`,
              fautes: [{ a: String(r + s), m: 'Tu as additionné les deux longueurs éclairées. Compare ce total avec la distance entre les lampadaires.' }, { a: [String(d - r), String(d - s)], m: 'Tu as utilisé un seul lampadaire. Place aussi sur ton schéma la partie éclairée par l\'autre.' }, { a: String(Math.abs(r - s)), m: 'Tu as soustrait les deux longueurs éclairées. Elles ne partent pas du même point : fais un schéma.' }]
            });
          }
        ],
        4: [
          () => { // trois cercles, trois indices
            const [P, Q, S] = pts(3), M = [P, Q, S], ray = tire([60, 65, 70, 75, 80], 3), z = huit(ray), ordreN = melange(range(8)), k = rnd(1, 7), num = (z0) => ordreN.indexOf(z0) + 1, c = [C.bleu, C.rouge, C.vert];
            const mot = (b) => (b ? 'à moins de' : 'à plus de'), bit = (x, i) => Boolean(x >> i & 1), l = melange([0, 1, 2]);
            const dit = ordreN.map((x, i) => { const d = [0, 1, 2].filter((j) => bit(x, j)).map((j) => M[j]); return `Point ${i + 1} : ${d.length ? `dans ${d.length > 1 ? 'les cercles' : 'le cercle'} ${d.join(', ')}` : 'en dehors des trois cercles'}.`; }).join(' ');
            return exo({
              title: 'Une balise et trois indices', skill: 'Croiser plusieurs informations sur des distances',
              statement: `Sur ce plan de course d'orientation, les cercles ont pour centres trois bornes : rayon $${ray[0]}$ m pour $${P}$, $${ray[1]}$ m pour $${Q}$ et $${ray[2]}$ m pour $${S}$.${fig(`Trois cercles de centres ${P}, ${Q} et ${S}, qui se coupent, et huit points numérotés. ${dit}`, CENTRES.map(([x, y], i) => cercle(x, y, ray[i], { c: c[i] }) + point([x, y], c[i]) + N(NOMS[i][0], NOMS[i][1] + 5, M[i], c[i])).join('') + ordreN.map((x, i) => cercle(z[x][0], z[x][1], 9.5, { fond: C.gris, f: 0.2, w: 1.3 }) + T(z[x][0], z[x][1] + 5, i + 1, { t: 13 })).join(''))}La balise est :\n\n${l.map((i) => `- ${mot(bit(k, i))} $${ray[i]}$ m de $${M[i]}$`).join(' ;\n')}.\n\nQuel est le numéro du point où se trouve la balise ?`, answer: String(num(k)),
              hint1: '« À moins de » : à l\'intérieur du cercle. « À plus de » : à l\'extérieur.', hint2: `Commence par un seul indice, celui de la borne $${M[l[0]]}$, et barre tous les points qui ne conviennent pas.`,
              solution: `On traduit chaque indice :\n\n${l.map((i) => `- ${mot(bit(k, i))} $${ray[i]}$ m de $${M[i]}$ : ${bit(k, i) ? 'à l\'intérieur' : 'à l\'extérieur'} du cercle de centre $${M[i]}$`).join(' ;\n')}.\n\nUn seul point respecte les trois indices : le point $${num(k)}$.`,
              fautes: range(8).filter((x) => x !== k).map((x) => { const i = l.find((j) => bit(x, j) !== bit(k, j)); return { a: String(num(x)), m: `Ce point ne respecte pas l'indice de la borne $${M[i]}$ : il est ${bit(x, i) ? 'à l\'intérieur' : 'à l\'extérieur'} de son cercle.` }; })
            });
          },
          () => { // points alignés dans un ordre inconnu
            const p = pts(4), val = (a, b, c) => [a + b + c, Math.abs(a + b - c), Math.abs(Math.abs(a - b) + c), Math.abs(Math.abs(a - b) - c)], [a, b, c] = cherche(() => [rnd(2, 16), rnd(2, 16), rnd(2, 16)], (t) => { const v = val(...t); return new Set(t).size === 3 && new Set([...v, Math.abs(t[0] - t[1])]).size === 5 && Math.min(...v) > 1 && !t.includes(Math.min(...v)); }), v = val(a, b, c), R = Math.min(...v), e = Math.abs(a - b);
            const seg = (i, j) => `${p[i]}${p[j]}`;
            return exo({
              title: 'Points alignés, ordre inconnu', skill: 'Étudier tous les cas d\'une figure',
              statement: `Quatre points $${p[0]}$, $${p[1]}$, $${p[2]}$ et $${p[3]}$ sont alignés, mais on ne sait pas dans quel ordre. On sait que $${seg(0, 1)} = ${a}$ cm, $${seg(1, 2)} = ${b}$ cm et $${seg(2, 3)} = ${c}$ cm.\n\nQuelle est la **plus petite** valeur possible de la distance $${seg(0, 3)}$, en cm ?`, answer: String(R),
              hint1: `Place $${p[0]}$ et $${p[1]}$. De quels côtés de $${p[1]}$ peut-on placer $${p[2]}$ ?`, hint2: `La distance $${seg(0, 2)}$ vaut $${a + b}$ cm ou $${e}$ cm. Pour chaque cas, place $${p[3]}$ d'un côté de $${p[2]}$, puis de l'autre.`,
              solution: `Le point $${p[2]}$ peut être d'un côté ou de l'autre de $${p[1]}$ : $${seg(0, 2)} = ${a} + ${b} = ${a + b}$ cm, ou $${seg(0, 2)} = ${Math.max(a, b)} - ${Math.min(a, b)} = ${e}$ cm.\n\nEnsuite, $${p[3]}$ est à $${c}$ cm de $${p[2]}$, d'un côté ou de l'autre :\n\n• si $${seg(0, 2)} = ${a + b}$ cm, alors $${seg(0, 3)}$ vaut $${v[0]}$ cm ou $${v[1]}$ cm ;\n• si $${seg(0, 2)} = ${e}$ cm, alors $${seg(0, 3)}$ vaut $${v[2]}$ cm ou $${v[3]}$ cm.\n\nLa plus petite valeur possible est $${R}$ cm.`,
              fautes: [{ a: String(v[0]), m: 'C\'est la distance quand les points se suivent dans l\'ordre de l\'énoncé. C\'est la plus grande valeur possible.' }, { a: v.slice(1).filter((x) => x !== R).map(String), m: 'Cette distance est possible, mais ce n\'est pas la plus petite. As-tu essayé tous les ordres ?' }, { a: '0', m: 'Pour obtenir zéro, le dernier point devrait revenir exactement sur le premier. Vérifie avec les trois longueurs.' }, { a: String(e), m: `C'est une valeur possible de $${seg(0, 2)}$. Il reste à placer $${p[3]}$.` }]
            });
          },
          () => { // toutes les cordes
            const sans = pick([true, false]), n = sans ? pick([6, 8, 10]) : rnd(5, 12), tot = n * (n - 1) / 2, R = sans ? tot - n / 2 : tot, t0 = rnd(0, 40) / 100, P = range(n).map((i) => [66 * Math.cos(2 * Math.PI * i / n + t0), 66 * Math.sin(2 * Math.PI * i / n + t0)]), un = prenom();
            return exo({
              title: 'Compter les guirlandes', skill: 'Dénombrer des cordes avec méthode',
              statement: `Autour d'une piste ronde, $${n}$ poteaux sont régulièrement espacés sur un cercle.${fig(`Cercle avec ${n} points régulièrement espacés. Son centre est marqué.`, cercle(0, 0, 66, { c: C.gris, w: 1.6 }) + P.map((x) => point(x, C.bleu)).join('') + point([0, 0], C.gris))}${un.nom} veut tendre une guirlande bien droite entre deux poteaux, pour **toutes** les paires de poteaux${sans ? ', sauf quand la guirlande passerait par le centre de la piste' : ''}. Combien faut-il de guirlandes ?`, answer: String(R),
              hint1: `Combien de guirlandes partent d'un seul poteau ? Attention à ne pas compter deux fois la même.`, hint2: `Un poteau peut être relié aux $${n - 1}$ autres${sans ? ', mais l\'un d\'eux est juste en face : la guirlande passerait par le centre' : ''}.`,
              solution: sans ? `De chaque poteau partent $${n - 2}$ guirlandes : on enlève le poteau lui-même et celui d'en face.\n\n$${n} \\times ${n - 2} = ${n * (n - 2)}$, mais chaque guirlande est comptée deux fois, une fois par extrémité.\n\n$${n * (n - 2)} \\div 2 = ${R}$ : il faut $${R}$ guirlandes.` : `De chaque poteau partent $${n - 1}$ guirlandes, une vers chacun des autres.\n\n$${n} \\times ${n - 1} = ${n * (n - 1)}$, mais chaque guirlande est comptée deux fois, une fois par extrémité.\n\n$${n * (n - 1)} \\div 2 = ${R}$ : il faut $${R}$ guirlandes.`,
              fautes: [{ a: String(sans ? n * (n - 2) : n * (n - 1)), m: 'Chaque guirlande a deux extrémités : dans ce compte, elle apparaît deux fois.' }, ...(sans ? [{ a: String(tot), m: 'Tu as aussi compté les guirlandes qui passent par le centre. Relis l\'énoncé.' }, { a: String(n * (n - 1)), m: 'Chaque guirlande apparaît deux fois dans ce compte, et certaines passent par le centre.' }] : []), { a: String(n), m: 'C\'est le nombre de poteaux, ou de guirlandes qui font le tour. Il y a aussi celles qui traversent la piste.' }, { a: [String(n - 1), String(n - 2)], m: 'C\'est ce qu\'on compte à partir d\'un seul poteau. Pense à tous les autres.' }]
            });
          },
          () => { // trois cercles qui se touchent : retrouver un rayon
            const [P, Q, S] = pts(3), [a, b, c] = cherche(() => [rnd(2, 9), rnd(2, 9), rnd(2, 9)], (t) => new Set(t).size === 3 && Math.max(...t) <= 3 * Math.min(...t) && ![t[0] + t[1], t[0] + t[2]].some((x) => t.includes(x / 2))), pq = a + b, qs = b + c, ps = a + c, per = pq + qs + ps;
            const x = (pq * pq + ps * ps - qs * qs) / (2 * pq), y = Math.sqrt(ps * ps - x * x), u = Math.min(230 / (Math.max(pq + b, x + c) + Math.max(a, c - x)), 200 / (Math.max(a, b) + y + c)), Z = [[0, 0], [pq * u, 0], [x * u, -y * u]], g = [(Z[0][0] + Z[1][0] + Z[2][0]) / 3, -y * u / 3];
            const nm = (A, s) => { const d = Math.hypot(A[0] - g[0], A[1] - g[1]); return point(A) + N(A[0] + (A[0] - g[0]) * 14 / d, A[1] + (A[1] - g[1]) * 14 / d + 5, s); };
            return exo({
              title: 'Trois cercles qui se touchent', skill: 'Utiliser l\'égalité des rayons dans un problème',
              statement: `Trois cercles de centres $${P}$, $${Q}$ et $${S}$ se touchent deux à deux. Chaque point de contact est sur un côté du triangle $${P}${Q}${S}$.${fig(`Trois cercles de centres ${P}, ${Q} et ${S} qui se touchent deux à deux, et le triangle ${P}${Q}${S}. ${P}${Q} = ${pq} cm, ${Q}${S} = ${qs} cm et ${P}${S} = ${ps} cm.`, [a, b, c].map((r, i) => cercle(...Z[i], r * u, { c: i ? C.gris : C.bleu, fond: i ? undefined : C.bleu, f: 0.15 })).join('') + polygone(Z, { w: 1.8 }) + nm(Z[0], P) + nm(Z[1], Q) + nm(Z[2], S))}On sait que $${P}${Q} = ${pq}$ cm, $${Q}${S} = ${qs}$ cm et $${P}${S} = ${ps}$ cm. Quel est le rayon du cercle de centre $${P}$, en cm ?`, answer: String(a),
              hint1: 'Chaque côté du triangle est formé de deux rayons. Lesquels ?', hint2: `Dans le périmètre du triangle, chaque rayon est compté deux fois. Ce périmètre mesure $${per}$ cm.`,
              solution: `Le périmètre du triangle est $${pq} + ${qs} + ${ps} = ${per}$ cm. Chaque rayon y est compté deux fois.\n\nLa somme des trois rayons est donc $${per} \\div 2 = ${per / 2}$ cm.\n\nLe côté $[${Q}${S}]$ est formé des rayons des deux autres cercles : $${qs}$ cm. Il reste $${per / 2} - ${qs} = ${a}$ cm pour le cercle de centre $${P}$.\n\nOn vérifie : les rayons $${a}$, $${b}$ et $${c}$ cm donnent bien $${a} + ${b} = ${pq}$, $${b} + ${c} = ${qs}$ et $${a} + ${c} = ${ps}$.`,
              fautes: [{ a: [String(b), String(c)], m: `C'est le rayon d'un autre cercle. Relis le nom du centre dans la question.` }, { a: String(per / 2), m: 'C\'est la somme des trois rayons. Il reste à retirer les deux autres.' }, { a: [rep(pq / 2), rep(ps / 2)], m: 'Tu as partagé un côté en deux parts égales. Les cercles n\'ont pas le même rayon : le point de contact n\'est pas le milieu.' }]
            });
          }
        ]
      };
    }
  });
})();

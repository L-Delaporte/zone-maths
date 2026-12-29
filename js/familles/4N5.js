/**
 * 4N5 (4e, Calcul littéral et équations du premier degré) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/4N5.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, nb, par, plus, poly, liste, rep, repPoly, exo, qcm, multi, ordre } = G.atelier;
  const { C, fig, rect, polygone, L, T, cote, code } = G.atelierFigures;

  // ---------------------------------------------------------------- lecture d'une expression du premier degré
  /**
   * « 4(x + 3) - (2x - 1) » donne [2, 13]. faute 'facteur' : seul le premier terme de la parenthèse est multiplié ;
   * faute 'signe' : après un signe moins, seul le premier terme change de signe.
   */
  const lis = (texte, faute) => {
    const s = texte.replace(/\s|\$/g, ''); let i = 0, a = 0, b = 0;
    while (i < s.length) {
      let e = 1, n = '';
      if (s[i] === '+' || s[i] === '-') { e = s[i] === '-' ? -1 : 1; i++; }
      while (/\d/.test(s[i] || '')) n += s[i++];
      const k = n === '' ? 1 : Number(n);
      if (s[i] === 'x') { a += e * k; i++; } else if (s[i] === '(') {
        const j = s.indexOf(')', i), [u, v] = lis(s.slice(i + 1, j), faute); i = j + 1;
        a += e * k * u; b += (faute === 'signe' && e < 0 ? k : e * (faute === 'facteur' ? 1 : k)) * v;
      } else if (n === '') return [NaN, NaN]; else b += e * k;
    }
    return [a, b];
  };
  /** Solution de ax + b = cx + d, écrite comme l'élève ; null si elle n'existe pas */
  const sol = (a, b, c, d) => ([a, b, c, d].every(Number.isInteger) && a !== c ? rep(d - b, a - c) : null);
  const equation = (s) => { const m = s.match(/\$\$([^$=]+)=([^$=]+)\$\$/); return m && [m[1], m[2]]; };
  const SIGNE = 'Regarde la parenthèse précédée du signe $-$ : seul son premier terme a changé de signe. Le signe $-$ change le signe de chaque terme.';
  const FACTEUR = 'Le facteur placé devant la parenthèse n\'a multiplié que le premier terme. Il multiplie tous les termes de la parenthèse.';
  const NOMBRE = 'Un nombre est passé dans l\'autre membre avec la même opération. On fait disparaître un nombre ajouté en le soustrayant aux deux membres, et inversement.';
  const TERME = 'Tu as ajouté les deux termes en $x$. Pour faire disparaître celui d\'un membre, on le soustrait aux deux membres.';
  const DIVISER = 'C\'est la valeur du terme en $x$ tout entier. Il reste à diviser les deux membres par le nombre placé devant $x$.';
  const RETIRER = 'Le nombre placé devant $x$ multiplie $x$ : pour isoler $x$, on divise par ce nombre, on ne le soustrait pas.';
  const PLUSIEURS = 'Reprends étape par étape : le signe de chaque terme, puis la même opération sur les deux membres, jusqu\'à diviser par le nombre placé devant $x$.';
  /** Deux erreurs qui donnent la même réponse : une seule remarque, qui n'accuse d'aucune */
  const fusion = (l) => l.reduce((t, z) => { const vu = t.find((y) => y.a === z.a); if (vu) vu.m = PLUSIEURS; else t.push({ ...z }); return t; }, []);
  /** Erreurs d'une équation ; une réponse que deux erreurs expliquent reçoit une remarque qui n'accuse d'aucune */
  const erreursEquation = ([g, d]) => {
    const [a, b] = lis(g), [c, e] = lis(d), l = [], juste = sol(a, b, c, e), e0 = `${g}|${d}`.replace(/\s/g, '');
    const pose = (r, m) => { const vu = l.find((z) => z.a === r); if (vu) vu.m = PLUSIEURS; else if (r !== null && r !== juste) l.push({ a: r, m }); };
    if (/-\d*\(/.test(e0)) pose(sol(...lis(g, 'signe'), ...lis(d, 'signe')), SIGNE);
    if (/\d\(/.test(e0)) pose(sol(...lis(g, 'facteur'), ...lis(d, 'facteur')), FACTEUR);
    if (c) pose(sol(a, b, -c, e), TERME);
    if (b) pose(sol(a, -b, c, e), NOMBRE);
    if (Math.abs(a - c) > 1 && e !== b) { pose(String(e - b), DIVISER); pose(String(e - b - (a - c)), RETIRER); }
    return l;
  };

  // ---------------------------------------------------------------- figures
  /** Balance en équilibre : chaque plateau est [nombre de boîtes, masse du poids en kg] */
  const balance = (g, d) => {
    const plateau = (m, [n, k]) => {
      let s = L(m - 68, 0, m + 68, 0, { w: 3 });
      for (let i = 0; i < n; i++) s += rect(m - 11 * n + 22 * i + 0.5, -23, 21, 21, { fond: C.bleu, w: 1.4 }) + T(m - 11 * n + 22 * i + 11, -8, 'x', { t: 13 });
      const b = n ? -25 : -2;
      return k ? s + polygone([[m - 27, b], [m + 27, b], [m + 20, b - 23], [m - 20, b - 23]], { fond: C.orange, w: 1.4 }) + T(m, b - 7, `${k} kg`, { t: 12 }) : s;
    };
    const dit = ([n, k]) => [n && `${n} ${n > 1 ? 'boîtes' : 'boîte'} de masse x`, k && `un poids de ${k} kg`].filter(Boolean).join(' et ');
    return fig(`Balance en équilibre. Plateau de gauche : ${dit(g)}. Plateau de droite : ${dit(d)}.`,
      plateau(72, g) + plateau(228, d) + L(72, 9, 228, 9, { w: 3 }) + L(72, 0, 72, 9) + L(228, 0, 228, 9) + polygone([[150, 9], [137, 28], [163, 28]], { fond: C.gris, w: 1.4 }));
  };
  const n1 = (n) => [...Array(n).keys()];
  /** Motifs qui grandissent : a carreaux de plus à chaque étape, a n + b carreaux à l'étape n */
  const MOTIFS = [
    { a: 2, b: 1, c: (n) => [[0, 0], ...n1(n).flatMap((i) => [[i + 1, 0], [0, -i - 1]])] },
    { a: 3, b: 1, c: (n) => [[0, 0], ...n1(n).flatMap((i) => [[i + 1, 0], [-i - 1, 0], [0, i + 1]])] },
    { a: 4, b: 1, c: (n) => [[0, 0], ...n1(n).flatMap((i) => [[i + 1, 0], [-i - 1, 0], [0, i + 1], [0, -i - 1]])] },
    ...[3, 4, 5].map((l) => ({ a: 2, b: l, c: (n) => [...n1(l).map((i) => [i, 0]), ...n1(n).flatMap((i) => [[0, -i - 1], [l - 1, -i - 1]])] })),
    ...[3, 4].map((p) => ({ a: p, b: 2 * p - 1, c: (n) => [...n1(2 * p - 1).map((j) => [0, j]), ...n1(p).flatMap((j) => n1(n).map((i) => [i + 1, 2 * j]))] })),
    ...[1, 2, 3].map((h) => ({ a: 2, b: 2 * h + 4, c: (n) => n1(n + 2).flatMap((i) => n1(h + 2).filter((j) => i === 0 || i === n + 1 || j === 0 || j === h + 1).map((j) => [i, j])) })),
    { a: 3, b: 2, c: (n) => [[0, 0], [0, 1], ...n1(n).flatMap((i) => [[i + 1, 0], [-i - 1, 0], [i + 1, 1]])] },
    { a: 5, b: 1, c: (n) => [[0, 0], ...n1(n).flatMap((i) => [[i + 1, 0], [-i - 1, 0], [0, -i - 1], [i + 1, i + 1], [-i - 1, i + 1]])] }
  ];
  const motif = (m) => {
    const E = [1, 2, 3].map((n) => { const P = m.c(n), X = P.map((p) => p[0]), Y = P.map((p) => p[1]); return { P, x: Math.min(...X), y: Math.max(...Y), l: Math.max(...X) - Math.min(...X) + 1 }; });
    const u = Math.min(17, 260 / E.reduce((s, e) => s + e.l, 0)); let x0 = 0, s = '';
    E.forEach((e, k) => {
      const w = Math.max(e.l * u, 46), dx = x0 + (w - e.l * u) / 2;
      s += e.P.map(([x, y]) => rect(dx + (x - e.x) * u, (y - e.y - 1) * u, u, u, { fond: C.bleu, f: 0.45, w: 1.2 })).join('') + T(x0 + w / 2, 18, `étape ${k + 1}`, { t: 13 });
      x0 += w + 24;
    });
    return fig(`Motif de carreaux qui grandit. ${E.map((e, k) => `Étape ${k + 1} : ${e.P.length} carreaux`).join(', ')}.`, s);
  };
  /** Polygone régulier à p côtés posé sur un côté, tous les côtés codés égaux, à gauche d'un rectangle */
  const deuxFigures = (p, cp, a, b) => {
    const R = p === 3 ? 58 : 50, P = n1(p).map((i) => { const t = Math.PI / 2 + Math.PI / p + 2 * Math.PI * i / p; return [60 + R * Math.cos(t), R * Math.sin(t)]; });
    const bas = Math.max(...P.map((q) => q[1])), y = bas - 62;
    return P.map((q, i) => code(q, P[(i + 1) % p])).join('') + polygone(P, { fond: C.bleu }) + T(60, bas + 19, cp)
      + rect(170, y, 120, 62, { fond: C.orange }) + T(230, y - 8, b) + T(156, y + 36, a);
  };
  const POLY = { 3: 'un triangle équilatéral', 4: 'un carré', 5: 'un pentagone régulier', 6: 'un hexagone régulier' };

  Object.assign(G, {
    fautes_4N5(q, o) {
      if (q.fautes && /^Tester si un nombre est solution$/.test(q.title)) return []; // messages écrits par le générateur
      const t = q.title, s = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, ''), N = o.nombres(s), P = (l) => o.polynome(l), A = Number(q.answer);
      const E = equation(s);
      if (/^Trouver l'erreur/.test(t)) {
        return [{ a: '1', m: 'La ligne 1 recopie l\'énoncé : elle ne peut pas être fausse. Compare chaque ligne avec la précédente.' },
          { a: ['2', '3', '4'].filter((z) => z !== String(q.answer)), m: 'Ce n\'est pas la première ligne fausse. Passe d\'une ligne à la suivante : quelle opération a été faite, et est-elle juste ?' }];
      }
      if (/^Corriger l'erreur : dév/.test(t)) {
        const f = lis(s.split('Ce travail')[0].match(/\$[^$]*\$/g).pop().replace(/=/g, ''));
        return [{ a: P(f), m: 'C\'est le résultat écrit dans ce travail, qui est faux. Reprends le calcul à partir de la ligne 1.' }];
      }
      if (/^Corriger l'erreur/.test(t)) {
        const f = s.split('Ce travail')[0].match(/\$[^$]*\$/g).pop().replace(/\\d?frac\{(-?\d+)\}\{(\d+)\}/, '$1/$2').match(/-?\d+(?:\/\d+)?/);
        return f ? [{ a: f[0], m: 'C\'est la solution écrite dans ce travail, qui est fausse. Remplace $x$ par ce nombre dans l\'équation de départ pour le voir.' }] : [];
      }
      switch (t) {
        // ---- calculer, développer, réduire, factoriser
        case 'Calculer la valeur d\'une expression littérale': {
          const [a, b] = lis(s.match(/A = ([^$]+)\$/)[1]), x = Number(s.match(/x = (-?\d+)/)[1]);
          return [
            ...(x > 0 ? [{ a: String(Number(`${a}${x}`) + b), m: `Tu as écrit $${x}$ à la place de $x$, à côté de $${a}$. Or $${a}x$ veut dire $${a} \\times x$.` }] : []),
            { a: String(a + x + b), m: `Tu as ajouté $${a}$ et $${par(x)}$. Le signe caché entre $${a}$ et $x$ est $\\times$.` },
            ...(x < 0 ? [{ a: String(-a * x + b), m: 'Vérifie le signe du produit : on multiplie un nombre positif par un nombre négatif.' }] : []),
            { a: String(a * (x + b)), m: 'Tu as fait l\'addition ou la soustraction en premier. La multiplication est prioritaire.' },
            { a: String(a * x), m: 'C\'est la valeur du premier terme. Il reste à tenir compte du second.' }
          ];
        }
        case 'Développement par simple distributivité': case 'Développer un produit par un nombre': case 'Distributivité avec un facteur négatif': case 'Développer puis réduire avec constante': {
          const e = s.match(/= ([^$]+)\$\$/)[1], [a, b] = lis(e), [, k, d, c] = e.replace(/\s/g, '').match(/^(-?\d*)\(([^)]*)\)(.*)$/), [u, v] = lis(d), K = Number(k), w = c ? lis(c)[1] : 0;
          return [
            { a: P([a, v + w]), m: w && v + w === K * v ? 'Le terme en $x$ est juste. Reprends les nombres : le facteur multiplie le second terme de la parenthèse, puis il reste un nombre à ajouter.' : `Le facteur $${k}$ n'a multiplié que le premier terme de la parenthèse. Il multiplie aussi le second.` },
            ...(w && v + w !== K * v ? [{ a: P([a, K * v]), m: 'La parenthèse est bien développée. Il reste un nombre à ajouter, celui qui est écrit après elle.' }] : []),
            { a: P([a, -K * v + w]), m: 'Vérifie le signe du second produit : applique la règle des signes au facteur et au second terme.' },
            ...(K + u === a ? [] : [{ a: P([K + u, b]), m: `Tu as ajouté $${k}$ et $${u}$ devant $x$. Développer, c'est multiplier : on calcule $${k} \\times ${u}x$.` }]),
            { a: `${a + b}x`, m: 'Un terme en $x$ et un nombre ne se regroupent pas : $2x + 3$ n\'est pas égal à $5x$. L\'expression garde deux termes.' }
          ];
        }
        case 'Développer avec un rectangle partagé': {
          const [k, a] = [N[0], N[1]];
          return [
            { a: `${k}x+${a}`, m: `Tu n'as multiplié que $x$ par $${k}$. Le second rectangle a aussi une largeur de $${k}$ : quelle est son aire ?` },
            { a: `x+${k * a}`, m: `L'aire du premier rectangle n'est pas $x$ : ses côtés mesurent $${k}$ et $x$.` },
            { a: [`${k * a}x`, `${k + k * a}x`], m: 'Additionne les aires des deux rectangles. L\'une dépend de $x$, l\'autre non : la somme garde deux termes.' }
          ];
        }
        case 'Réduire une expression littérale': {
          const e = s.match(/R = ([^$]+)\$\$/)[1], [a, b] = lis(e), M = e.replace(/\s/g, '').match(/[+-]?[^+-]+/g), X = M.filter((m) => /x/.test(m)).map((m) => lis(m)[0]), K = M.filter((m) => !/x/.test(m)).map(Number);
          return [
            { a: `${a + b}x`, m: 'Un terme en $x$ et un nombre ne se regroupent pas : $2x + 3$ n\'est pas égal à $5x$. L\'expression garde deux termes.' },
            { a: P([a, K[0] - K[1]]), m: 'Les termes en $x$ sont justes. Reprends les nombres, chacun avec le signe écrit devant lui.' },
            { a: P([X[0] - X[1], b]), m: 'Les nombres sont justes. Reprends les termes en $x$, chacun avec le signe écrit devant lui.' },
            { a: P([a, 0, b]), m: 'Ajouter des $x$ donne encore des $x$, pas des $x^2$ : $2x + 3x$, c\'est $5$ fois $x$.' }
          ];
        }
        case 'Réduire une expression avec des termes en $x^2$': {
          const M = [...s.match(/B = ([^$]+)\$\$/)[1].replace(/\s/g, '').matchAll(/([+-]?)(\d*)x(\^2)?/g)].map((m) => [Number(`${m[1]}${m[2] || 1}`), !!m[3]]), c = M.filter((m) => m[1]).map((m) => m[0]), x = M.filter((m) => !m[1]).map((m) => m[0]);
          const [u, v] = [c[0] + c[1], x[0] + x[1]];
          return [
            { a: [`${u + v}x^2`, `${u + v}x`, `${u + v}x^3`], m: 'Les $x^2$ et les $x$ ne sont pas de même sorte : on ne peut pas les regrouper. L\'expression garde deux termes.' },
            { a: P([c[0] - c[1], v, 0]), m: 'Les termes en $x$ sont justes. Reprends les termes en $x^2$, chacun avec le signe écrit devant lui.' },
            { a: P([u, x[0] - x[1], 0]), m: 'Les termes en $x^2$ sont justes. Reprends les termes en $x$, chacun avec le signe écrit devant lui.' }
          ];
        }
        case 'Factorisation par un facteur commun simple': {
          const [k] = N, b = lis(s.match(/\$\$([^$]+)\$\$/)[1])[1];
          return [
            { a: `${k}(x+${b})`, m: `Développe pour contrôler : $${k} \\times ${b}$ est trop grand. Le second terme aussi doit être divisé par $${k}$.` },
            { a: `x(${k}+${b})`, m: `$x$ n'est pas un facteur commun : il n'apparaît pas dans $${b}$. L'énoncé demande de factoriser par $${k}$.` }
          ];
        }
        case 'Écrire le résultat d\'un programme de calcul': {
          const [a, k] = N, r = /soustraire \$\d+\$/.test(s) ? -a : a, mot = (s.match(/soustraire le (double|triple|quadruple) du/) || [])[1], m = { double: 2, triple: 3, quadruple: 4 }[mot] || 1, fin = `le ${mot ? `${mot} du ` : ''}nombre de départ`;
          return [
            { a: P([k - m, r]), m: `Le facteur $${k}$ multiplie tout le résultat précédent : il faut des parenthèses, puis développer les deux termes.` },
            { a: P([k, k * r]), m: `Les trois premières étapes sont bien traduites. Il reste à soustraire ${fin}.` },
            { a: P([k - m, -k * r]), m: 'Vérifie le signe du nombre : ajoute-t-on ou soustrait-on à la deuxième étape ?' },
            { a: P([k + m, k * r]), m: `La dernière étape est une soustraction : on retire ${fin}.` },
            ...(m > 1 ? [{ a: P([k - 1, k * r]), m: 'Tu as retiré le nombre de départ une seule fois. Relis la dernière étape du programme.' }] : [])
          ];
        }
        // ---- structure, égalités
        case 'Reconnaître un produit':
          return [{ a: /./, m: 'Calcule cette expression pour $x = 1$ en respectant les priorités : la dernière opération n\'est pas une multiplication.' }];
        case 'Reconnaître une somme':
          return [{ a: /./, m: 'Ici, l\'addition ou la soustraction est entre parenthèses : on la fait en premier. Quelle opération reste-t-il à la fin ?' }];
        case 'Somme ou produit : choisir la bonne justification':
          return [
            { a: /ni une somme/, m: 'La dernière opération à effectuer donne toujours un nom à l\'expression. Cherche laquelle c\'est.' },
            { a: /elle contient/, m: 'Contenir une opération ne suffit pas : c\'est la dernière opération effectuée qui donne le nom de l\'expression.' },
            { a: /dernière/, m: 'Calcule $E$ pour $x = 1$, étape par étape, en respectant les priorités : quelle opération fais-tu en dernier ?' }
          ];
        case 'Tester une égalité pour plusieurs valeurs': {
          const [a, b] = lis(E[0]), [c, d] = lis(E[1]);
          return q.options.map((x) => { const v = Number(x.replace(/\$/g, '')); return { a: x, m: `Pour $x = ${v}$, on trouve $${a * v + b}$ à gauche et $${c * v + d}$ à droite : l'égalité est fausse.` }; });
        }
        case 'Tester si un nombre est solution': {
          const [a, b] = lis(E[0]), v = Number(s.match(/x = (-?\d+)/)[1]);
          return [{ a: ['Oui', 'Non'], m: `Remplace $x$ par $${v}$ dans le membre de gauche : $${a} \\times ${v} ${plus(b)} = ${a * v + b}$. Compare avec le membre de droite.` }];
        }
        case 'Identité ou non ?': case 'Défi : identité ou erreur de signe ?':
          return [
            { a: /car elle est vraie|^Oui : elle est vraie pour/, m: 'Une identité est vraie pour toutes les valeurs de $x$. Une seule valeur qui convient ne prouve rien.' },
            { a: /n'est vraie que|seulement/, m: 'As-tu essayé d\'autres valeurs, par exemple $x = 1$ ? Puis développe et réduis le membre de gauche.' },
            { a: /les deux membres sont différents/, m: 'Calcule les deux membres pour cette valeur : sont-ils vraiment différents ?' },
            { a: /^Non|^Ce n'est pas/, m: 'Refais le calcul des deux membres pour cette valeur, avec des parenthèses. Trouves-tu les nombres annoncés ?' },
            { a: /toutes les valeurs|développant/, m: 'Développe et réduis le membre de gauche, en surveillant les signes. Obtiens-tu exactement le membre de droite ?' }
          ];
        case 'Défi : programmes de calcul équivalents': {
          const [a, k] = N;
          return [
            { a: String(a), m: `Dans le programme A, le nombre $${a}$ est ajouté avant la multiplication : il est donc multiplié lui aussi.` },
            { a: String(a + k), m: `Tu as ajouté $${a}$ et $${k}$. Dans le programme A, on multiplie le résultat par $${k}$.` }
          ];
        }
        // ---- deux méthodes, figures
        case 'Comparer deux méthodes': {
          if (/divise/.test(s)) {
            const [k, a, S] = N, x = S / k - a;
            return [{ a: String(S), m: `C'est le second membre de départ. Tom divise les deux membres par $${k}$, donc celui-là aussi.` },
              { a: String(x), m: 'C\'est la solution de l\'équation. On demande le second membre juste après la division.' },
              { a: String(S - k), m: `Tu as soustrait $${k}$. Tom divise les deux membres par $${k}$.` }];
          }
          const [a] = lis(s.match(/équation \$([^=]+)=/)[1]), [c] = lis(s.match(/équation \$[^=]+=([^$]+)\$/)[1]);
          return [{ a: String(a - c), m: `À droite, Tom part de $${c}x$ et retire $${a}x$. ${a === 2 * c ? 'Que reste-t-il' : 'Dans quel ordre écrit-on cette soustraction'} ?` },
            { a: String(a + c), m: `Tom retire $${a}x$ : c'est une soustraction, pas une addition.` },
            ...(a === 2 * c ? [] : [{ a: String(c), m: `C'est le nombre de $x$ avant que Tom retire $${a}x$ aux deux membres.` }])];
        }
        case 'Trouver x à partir d\'une aire': {
          const lab = q.statement.match(/largeur (\d+) .* x et (\d+)\. Aire totale (\d+)/); if (!lab) return [];
          const [k, a, S] = lab.slice(1).map(Number);
          return [{ a: rep(S, k), m: `C'est la longueur totale du rectangle. Elle est formée de $x$ et de $${a}$.` },
            { a: rep(S - a, k), m: `Tu as retiré $${a}$ de l'aire. Mais $${a}$ est une longueur : l'aire du second rectangle est $${k} \\times ${a}$.` },
            { a: String(S - k * a), m: `C'est l'aire du premier rectangle. Ses côtés mesurent $${k}$ et $x$.` }];
        }
        // ---- équations
        case 'Équation avec quotient $\\frac{x}{a} + b = c$': {
          const m = s.match(/\{x\}\{(\d+)\} ([+-]) (\d+) = (-?\d+)/), a = Number(m[1]), b = Number(m[2] + m[3]), c = Number(m[4]);
          return [{ a: String((c + b) * a), m: NOMBRE }, { a: String(c - b), m: `C'est la valeur du quotient $\\frac{x}{${a}}$. Il reste à trouver $x$.` },
            { a: rep(c - b, a), m: `Tu as divisé par $${a}$. Pour défaire une division par $${a}$, on multiplie par $${a}$.` },
            { a: String(c * a - b), m: `Tu as multiplié le second membre par $${a}$, mais pas le nombre ajouté au quotient. Isole d'abord le quotient.` }];
        }
        case 'Équation sous forme fractionnaire $\\frac{ax + b}{c} = d$': {
          const m = s.match(/\{([^}]*x[^}]*)\}\{(\d+)\} = (-?\d+)/), [a, b] = lis(m[1]), c = Number(m[2]), d = Number(m[3]);
          return fusion([{ a: rep(d - b, a), m: `Le dénominateur $${c}$ a disparu sans calcul. Pour l'enlever, on multiplie les deux membres par $${c}$.` },
            { a: rep(d * c + b, a), m: NOMBRE }, { a: String(d * c - b), m: DIVISER }, { a: String(d * c), m: 'C\'est la valeur du numérateur. Il reste une équation à résoudre pour trouver $x$.' }]);
        }
        case 'Équation avec quotients : égalité des produits en croix': {
          const m = [...s.matchAll(/\\frac\{([^{}]*)\}\{(\d+)\}/g)].map((x) => [lis(x[1]), Number(x[2])]); if (m.length < 2) return [];
          const [[[a, b], u], [[c, d], v]] = m, l = [[sol(v * a, b, u * c, d), FACTEUR], [sol(u * a, u * b, v * c, v * d), 'Chaque numérateur a été multiplié par son propre dénominateur. En croix, on le multiplie par le dénominateur de l\'autre quotient.'], [sol(v * a, -v * b, u * c, u * d), NOMBRE]];
          return fusion(l.filter((x) => x[0] !== null).map((x) => ({ a: x[0], m: x[1] })));
        }
        case 'Mettre en équation : « je pense à un nombre »': {
          const [m, b0, r] = N, b = /soustrais/.test(s) ? -b0 : b0;
          return [{ a: String(r), m: 'C\'est le résultat annoncé. On demande le nombre pensé au départ.' }, { a: rep(r + b, m), m: 'Pour remonter à la première étape, il faut faire l\'opération contraire de la dernière : ajouter devient soustraire, et inversement.' },
            { a: String(r - b), m: `C'est le nombre obtenu après la multiplication par $${m}$. Il reste une étape à remonter.` }, { a: String(m * r + b), m: 'Tu as appliqué le programme au résultat. Il faut faire le chemin dans l\'autre sens.' }];
        }
        case 'Problème : âges': {
          const [e, S] = N;
          return [{ a: String(A + e), m: 'C\'est l\'âge de l\'autre personne. Relis la question.' }, { a: String(S - e), m: `Tu as retiré $${e}$ du total. Il reste alors deux fois l'âge cherché.` },
            { a: rep(S, 2), m: `Tu as partagé le total en deux parts égales. Mais les deux âges diffèrent de $${e}$ ans.` }];
        }
        case 'Problème : périmètre d\'un rectangle': {
          const [e, p] = N;
          return [{ a: String(A + e), m: 'C\'est la longueur. On demande la largeur.' }, { a: rep(p - e, 4), m: `La longueur dépasse la largeur de $${e}$ cm, et il y a deux longueurs : ces $${e}$ cm sont comptés deux fois.` },
            { a: rep(p - e, 2), m: 'Tu as compté une seule longueur et une seule largeur. Le périmètre fait tout le tour du rectangle.' }, { a: rep(p, 4), m: 'Tu as divisé le périmètre par $4$, comme pour un carré. Ici, les côtés n\'ont pas tous la même longueur.' }];
        }
        case 'Défi : entiers consécutifs': {
          const S = N[0], p = { trois: 3, quatre: 4, cinq: 5 }[(s.match(/trois|quatre|cinq/) || [])[0]]; if (!p) return [];
          return [{ a: rep(S, p), m: 'Tu as divisé la somme par le nombre d\'entiers. Tu trouves le nombre du milieu, ou un nombre entre deux entiers, et non le plus petit.' },
            { a: String(A + p - 1), m: 'C\'est le plus grand des nombres. On demande le plus petit.' }];
        }
        case 'Défi : comparer deux tarifs': {
          const [f, a, b] = N;
          return [{ a: rep(f, b), m: `Tu as oublié le prix payé à chaque fois avec le tarif A. Écris les deux prix en fonction de $x$.` }, { a: rep(f, a), m: 'Tu as utilisé seulement le tarif A. On compare les deux tarifs : écris le prix de chacun en fonction de $x$.' },
            { a: rep(f, a + b), m: TERME }, { a: String(b * A), m: 'C\'est le prix payé à ce moment-là, en euros. On demande une quantité.' }];
        }
        // ---- double distributivité
        case 'Pour aller plus loin : développer un produit de deux parenthèses': case 'Pour aller plus loin : développer le carré d\'une parenthèse': {
          const m = s.replace(/\s/g, '').match(/\(([^)]*)\)(?:\(([^)]*)\)|\^2)/), [a, b] = lis(m[1]), [c, d] = lis(m[2] || m[1]);
          return [{ a: P([a * c, 0, b * d]), m: 'Il manque des produits : chaque terme de la première parenthèse multiplie chaque terme de la seconde. Il y a quatre produits.' },
            ...(a * d === b * c ? [] : [{ a: P([a * c, a * d - b * c, b * d]), m: 'Les quatre produits y sont. Reprends la réduction des deux termes en $x$, chacun avec son signe.' }]),
            { a: P([a * c, a * d + b * c, -b * d]), m: 'Vérifie le signe du dernier produit, celui des deux nombres sans $x$.' }];
        }
        case 'Pour aller plus loin : double distributivité $(ax + b)(cx + d)$':
          return [{ a: '23', m: 'Vérifie les signes : l\'un des deux produits en $x$ est négatif.' }, { a: ['15', '-8'], m: 'C\'est le coefficient d\'un seul des deux termes en $x$. Il faut réduire leur somme.' }, { a: '6', m: 'C\'est le coefficient de $x^2$. On demande celui de $x$.' }];
        case 'Pour aller plus loin : équation dont les termes en $x^2$ se simplifient': {
          const m = s.match(/\(([^)]*)\)\(([^)]*)\) = x\^2 ([+-] \d+)/); if (!m) return [];
          const b = lis(m[1])[1], d = lis(m[2])[1], e = lis(m[3])[1];
          return fusion([[b + d, -b * d, 0, e, NOMBRE], [b - d, b * d, 0, e, 'Reprends les deux termes en $x$ du développement, chacun avec son signe.']].map((l) => ({ a: sol(...l.slice(0, 4)), m: l[4] })).filter((x) => x.a !== null).concat({ a: String(e - b * d), m: DIVISER }));
        }
        default: return E ? erreursEquation(E) : [];
      }
    },

    familles_4N5() {
      return {
        1: [
          () => { // lire une balance
            const c = pick([0, 0, 1, 2]), a = c + rnd(2, 4), x = rnd(2, 9), [b, d] = cherche(() => { const k = rnd(2, 12); return [k, (a - c) * x + k]; }, ([u, v]) => u !== a && u !== c && v !== c);
            const M = (n, k) => `${n ? `${poly([n, 0])} + ` : ''}${k}`;
            return qcm({
              title: 'L\'équation d\'une balance', skill: 'Traduire une situation par une équation',
              statement: `Cette balance est en équilibre. Chaque boîte a pour masse $x$ kg.${balance([a, b], [c, d])}Quelle équation traduit cet équilibre ?`,
              bon: `$${M(a, b)} = ${M(c, d)}$`,
              faux: melange([
                [`$${a + b}x = ${c ? `${c + d}x` : d}$`, `Tu as regroupé des boîtes et des kilogrammes. $${a}$ boîtes et $${b}$ kg, cela ne fait pas $${a + b}$ boîtes.`],
                [c ? `$${a + c}x = ${b + d}$` : `$${a}x = ${b + d}$`, 'Chaque membre de l\'équation décrit un seul plateau. Ici, tu as mélangé ce qui est à gauche et ce qui est à droite.'],
                [`$${b}x + ${a} = ${c ? `${d}x + ${c}` : d}$`, `Tu as échangé les rôles : à gauche, il y a $${a}$ boîtes, et le poids est de $${b}$ kg.`],
                [`$x + ${b} = ${c ? 'x + ' : ''}${d}$`, 'Compte les boîtes de chaque plateau : chacune pèse $x$ kg.']
              ].filter(([t]) => !(c === 1 && t === `$x + ${b} = x + ${d}$` && a === 1))),
              hint1: 'Écris la masse totale posée sur le plateau de gauche, puis celle du plateau de droite.', hint2: `Les $${a}$ boîtes de gauche pèsent $${a}x$ kg.`,
              solution: `À gauche : $${a}$ boîtes et un poids de $${b}$ kg, soit $${M(a, b)}$.\n\nÀ droite : ${c ? `$${c}$ ${c > 1 ? 'boîtes' : 'boîte'} et ` : ''}un poids de $${d}$ kg, soit $${M(c, d)}$.\n\nLa balance est en équilibre : les deux masses sont égales, donc $${M(a, b)} = ${M(c, d)}$.`
            });
          },
          () => { // d'une phrase à une expression
            const v = pick(['x', 'n', 'y', 'a']), k = rnd(2, 4), b = cherche(() => rnd(3, 12), (z) => z % 2 === 1 && z !== k), M = { 2: 'double', 3: 'triple', 4: 'quadruple' }[k], F = (n, d) => `\\dfrac{${n}}{${d}}`;
            const SEUL = `Ici, seul $${v}$ est transformé. Relis la phrase : sur quoi porte « ${'le mot'} » ?`;
            const seul = (mot) => SEUL.replace('le mot', mot), TOUT = `Ici, le nombre $${b}$ est transformé lui aussi. Relis la phrase : sur quoi porte l'opération ?`, PLUS = `« ${M[0].toUpperCase()}${M.slice(1)} » veut dire multiplier par $${k}$, pas ajouter $${k}$.`, B = `Ici, c'est $${b}$ qui est transformé, et non $${v}$. Relis la phrase dans l'ordre.`;
            const [p, bon, faux, fin] = pick([
              [`le ${M} de la somme de $${v}$ et de $${b}$`, `${k}(${v} + ${b})`, [[`${k}${v} + ${b}`, seul(M)], [`${v} + ${k * b}`, B], [`${k} + ${v} + ${b}`, PLUS]], 'On fait la somme, puis on multiplie : la somme se met entre parenthèses.'],
              [`la somme du ${M} de $${v}$ et de $${b}$`, `${k}${v} + ${b}`, [[`${k}(${v} + ${b})`, TOUT], [`${v} + ${k * b}`, B], [`${k} + ${v} + ${b}`, PLUS]], `On multiplie $${v}$ par $${k}$, puis on ajoute $${b}$.`],
              [`le ${M} de la différence entre $${v}$ et $${b}$`, `${k}(${v} - ${b})`, [[`${k}${v} - ${b}`, seul(M)], [`${v} - ${k * b}`, B], [`${k}(${b} - ${v})`, `« La différence entre $${v}$ et $${b}$ » commence par $${v}$ : l'ordre compte dans une soustraction.`]], 'On fait la différence, puis on multiplie : la différence se met entre parenthèses.'],
              [`la différence entre $${b}$ et le ${M} de $${v}$`, `${b} - ${k}${v}`, [[`${k}${v} - ${b}`, 'L\'ordre compte dans une soustraction : par quel nombre la phrase commence-t-elle ?'], [`${k}(${b} - ${v})`, TOUT], [`${b} - ${k} - ${v}`, `« ${M[0].toUpperCase()}${M.slice(1)} » veut dire multiplier par $${k}$, pas soustraire $${k}$.`]], `On part de $${b}$ et on soustrait le ${M} de $${v}$.`],
              [`la moitié de la somme de $${v}$ et de $${b}$`, F(`${v} + ${b}`, 2), [[`${F(v, 2)} + ${b}`, seul('moitié')], [`${v} + ${F(b, 2)}`, B], [`2(${v} + ${b})`, 'Prendre la moitié, c\'est diviser par $2$, et non multiplier par $2$.']], 'On fait la somme, puis on divise le tout par $2$.'],
              [`la somme de la moitié de $${v}$ et de $${b}$`, `${F(v, 2)} + ${b}`, [[F(`${v} + ${b}`, 2), TOUT], [`${v} + ${F(b, 2)}`, B], [`2${v} + ${b}`, 'Prendre la moitié, c\'est diviser par $2$, et non multiplier par $2$.']], `On divise $${v}$ par $2$, puis on ajoute $${b}$.`],
              [`la somme du carré de $${v}$ et de $${b}$`, `${v}^2 + ${b}`, [[`2${v} + ${b}`, `Le carré de $${v}$ est $${v} \\times ${v}$, et non $2 \\times ${v}$.`], [`(${v} + ${b})^2`, TOUT], [`${v} + ${b}^2`, B]], `On met $${v}$ au carré, puis on ajoute $${b}$.`],
              [`le carré de la somme de $${v}$ et de $${b}$`, `(${v} + ${b})^2`, [[`${v}^2 + ${b}`, seul('carré')], [`2(${v} + ${b})`, 'Mettre au carré, c\'est multiplier un nombre par lui-même, et non par $2$.'], [`${v} + ${b}^2`, B]], 'On fait la somme, puis on multiplie cette somme par elle-même.']
            ]);
            return qcm({
              title: 'Traduire une phrase par une expression', skill: 'Écrire une expression littérale',
              statement: `Quelle expression traduit cette phrase ?\n\n« ${p[0].toUpperCase()}${p.slice(1)} »`, bon: `$${bon}$`, faux: faux.map(([a, m]) => [`$${a}$`, m]),
              hint1: 'Quelle est la dernière opération à effectuer ? C\'est souvent le premier mot de la phrase qui la donne.', hint2: 'Une somme ou une différence que l\'on transforme ensuite tout entière demande des parenthèses, ou un trait de fraction.',
              solution: `${fin}\n\nL'expression est $${bon}$.`
            });
          },
          () => { // l'opération qui isole x
            const a = rnd(2, 9), f = rnd(0, 4), x = rnd(2, 9) * pick([1, 1, -1]), m = -a;
            const O = [`Soustraire $${a}$`, `Ajouter $${a}$`, `Diviser par $${a}$`, `Multiplier par $${a}$`], seul = (e) => `À gauche, on obtiendrait $${e}$ : $x$ ne serait pas seul.`;
            const [g, d, k, M] = [
              [`x + ${a}`, x + a, 0, [, `x + ${2 * a}`, `\\dfrac{x + ${a}}{${a}}`, `${a}x + ${a * a}`]],
              [`x - ${a}`, x - a, 1, [`x - ${2 * a}`, , `\\dfrac{x - ${a}}{${a}}`, `${a}x - ${a * a}`]],
              [`${a}x`, a * x, 2, [`${a}x - ${a}`, `${a}x + ${a}`, , `${a * a}x`]],
              [`\\dfrac{x}{${a}}`, x, 3, [`\\dfrac{x}{${a}} - ${a}`, `\\dfrac{x}{${a}} + ${a}`, `\\dfrac{x}{${a * a}}`]],
              [`-${a}x`, m * x, 2, [`-${a}x - ${a}`, `-${a}x + ${a}`, , '']]
            ][f];
            if (f === 4) { O[2] = `Diviser par $${m}$`; O[3] = `Diviser par $${a}$`; M[3] = '-x'; }
            return qcm({
              title: 'Quelle opération sur les deux membres ?', skill: 'Résoudre une équation simple',
              statement: `On veut résoudre l'équation $${g} = ${d}$ en une seule étape.\n\nQuelle opération faut-il faire sur les deux membres ?`, bon: O[k], faux: O.map((t, i) => [t, seul(M[i])]).filter((_, i) => i !== k),
              hint1: 'Quelle opération est faite sur $x$ dans le membre de gauche ?', hint2: 'On fait l\'opération contraire : elle doit laisser $x$ tout seul à gauche.',
              solution: `${['On ajoute un nombre à $x$ : on le soustrait aux deux membres.', 'On soustrait un nombre à $x$ : on l\'ajoute aux deux membres.', '$x$ est multiplié par un nombre : on divise les deux membres par ce nombre.', '$x$ est divisé par un nombre : on multiplie les deux membres par ce nombre.', '$x$ est multiplié par un nombre négatif : on divise les deux membres par ce nombre, avec son signe.'][f]}\n\nOn obtient $x = ${[x, x, x, x * a, x][f]}$.`
            });
          }
        ],
        2: [
          () => { // boîtes des deux côtés
            const [a, c, b, d, x] = cherche(() => { const u = rnd(3, 6), w = rnd(1, u - 2), k = rnd(1, 12), z = rnd(2, 12); return [u, w, k, (u - w) * z + k, z]; }, ([u, w, k, , z]) => z !== u && z !== w && z !== k && z !== u - w);
            return exo({
              title: 'La masse d\'une boîte sur une balance', skill: 'Résoudre une équation avec une balance',
              statement: `Cette balance est en équilibre. Toutes les boîtes ont la même masse, $x$ kg.${balance([a, b], [c, d])}Quelle est la masse d'une boîte, en kg ?`, answer: String(x),
              hint1: 'Que peut-on retirer des deux plateaux en gardant l\'équilibre ?', hint2: `Retire $${c}$ ${c > 1 ? 'boîtes' : 'boîte'} de chaque côté : il reste $${a - c}$ boîtes et $${b}$ kg à gauche.`,
              solution: `L'équilibre se traduit par $${a}x + ${b} = ${poly([c, d])}$.\n\nOn retire $${c}$ ${c > 1 ? 'boîtes' : 'boîte'} de chaque côté : $${a - c}x + ${b} = ${d}$.\n\nOn retire $${b}$ kg de chaque côté : $${a - c}x = ${d - b}$.\n\nOn partage en $${a - c}$ parts égales : $x = ${x}$. Une boîte pèse $${x}$ kg.`,
              fautes: [{ a: String(d - b), m: `C'est la masse de $${a - c}$ boîtes ensemble. On demande la masse d'une seule boîte.` }, { a: rep(d - b, a + c), m: 'Tu as réuni les boîtes des deux plateaux. Pour garder l\'équilibre, on retire autant de boîtes de chaque côté.' },
                { a: rep(d - b, a), m: `Tu as oublié ${c > 1 ? 'les boîtes' : 'la boîte'} du plateau de droite. On retire autant de boîtes de chaque côté.` }, { a: rep(d + b, a - c), m: `Tu as ajouté $${b}$ kg à droite. Pour l'enlever à gauche, il faut le retirer des deux plateaux.` }, { a: rep(d, a - c), m: 'As-tu oublié le poids du plateau de gauche ? Il faut le retirer des deux côtés avant de partager.' }]
            });
          },
          () => { // -(x - 2) = -x + 2
            const tour = pick([0, 1, 2, 3, 4]), [av, u, v, ap] = cherche(() => {
              const p = rnd(2, 9), r = rnd(1, 6), k = rnd(1, 9), l = rnd(1, 9);
              return [[[p, 0], r, -k, 0], [[0, p], r, -k, 0], [[p, 0], r, k, 0], [[0, 0], r, -k, l], [[p, 0], -r, l, 0]][tour];
            }, ([[p, n], r, k, l]) => p - r !== 0 && n - k + l !== 0 && n + k + l !== 0 && (p || n || l !== k) && Math.abs(p - r) < 9);
            const dedans = tour === 4 ? `${v} - ${poly([-u, 0])}` : poly([u, v]), avant = av[0] || av[1] ? `${poly(av[0] ? [av[0], 0] : [av[1]])} - ` : '-', E = `${avant}(${dedans})${ap ? ` + ${ap}` : ''}`, R = [av[0] - u, av[1] - v + ap], sans = [av[0] - u, av[1] + v + ap], rien = [av[0] + u, av[1] + v + ap];
            const seul = tour === 4 ? [av[0] + u, -v] : sans, ouvert = (s1) => `${avant === '-' ? '' : avant.slice(0, -3)}${s1}${ap ? ` + ${ap}` : ''}`;
            const suite = tour === 4 ? `${avant.slice(0, -3)} - ${v} + ${poly([-u, 0])}` : ouvert(avant === '-' ? `-${poly([u, 0])} ${plus(-v)}` : ` - ${poly([u, 0])} ${plus(-v)}`);
            return exo({
              title: 'Supprimer des parenthèses après un signe moins', skill: 'Supprimer des parenthèses et réduire',
              statement: `Supprimer les parenthèses, puis réduire :\n$$A = ${E}$$`, answer: repPoly(R), answerType: 'developpement', placeholder: 'Par exemple 5x - 8',
              hint1: 'Que fait le signe $-$ placé devant la parenthèse à chacun des termes qu\'elle contient ?', hint2: `Sans parenthèses, $${dedans}$ devient $${tour === 4 ? `-${v} + ${poly([-u, 0])}` : `${poly([-u, -v])}`}$.`,
              solution: `Le signe $-$ devant la parenthèse change le signe de ses **deux** termes :\n$$A = ${suite.trim()}$$\nOn regroupe les termes de même sorte : $A = ${poly(R)}$.`,
              fautes: [{ a: repPoly(seul), m: SIGNE }, { a: repPoly(rien), m: 'Tu as supprimé les parenthèses sans rien changer : c\'est la règle après un signe $+$. Ici, le signe devant la parenthèse est $-$.' }, { a: repPoly([R[0] + R[1], 0]), m: 'Un terme en $x$ et un nombre ne se regroupent pas : $2x + 3$ n\'est pas égal à $5x$. L\'expression garde deux termes.' }]
            });
          },
          () => { // formule d'un motif
            const m = pick(MOTIFS), { a, b } = m, v = pick(['n', 'n', 'x']);
            return exo({
              title: 'Un motif et sa formule', skill: 'Produire une expression littérale',
              statement: `Ce motif de carreaux grandit régulièrement.${motif(m)}Combien y a-t-il de carreaux à l'étape $${v}$ ? Donner une expression réduite, en fonction de $${v}$.`, answer: repPoly([a, b], v), answerType: 'developpement', placeholder: `Par exemple 6${v} + 9`,
              hint1: 'Compte les carreaux des trois étapes. Combien en ajoute-t-on à chaque fois ?', hint2: `Il y a $${a + b}$, puis $${2 * a + b}$, puis $${3 * a + b}$ carreaux : on en ajoute $${a}$ à chaque étape.`,
              solution: `On compte $${a + b}$, puis $${2 * a + b}$, puis $${3 * a + b}$ carreaux : à chaque étape, on en ajoute $${a}$.\n\nÀ l'étape $${v}$, il y a donc $${a} \\times ${v}$ carreaux, plus un nombre fixe. À l'étape $1$, ce nombre fixe est $${a + b} - ${a} = ${b}$.\n\nLe nombre de carreaux est $${a}${v} + ${b}$. On vérifie à l'étape $3$ : $${a} \\times 3 + ${b} = ${3 * a + b}$.`,
              fautes: [{ a: [`${v}+${a}`], m: `On ajoute bien $${a}$ carreaux d'une étape à la suivante. Mais à l'étape $${v}$, on les a ajoutés plusieurs fois.` }, { a: [`${a + b}${v}`], m: `Cette formule marche pour l'étape $1$. Teste-la avec l'étape $2$ : il y a $${2 * a + b}$ carreaux.` }, { a: [`${a}${v}`], m: `Teste ta formule avec l'étape $1$ : il y a $${a + b}$ carreaux. Il manque une partie fixe.` },
                { a: repPoly([a, a + b], v), m: `Teste ta formule avec l'étape $1$ : elle donne $${2 * a + b}$, le nombre de carreaux de l'étape $2$.` }]
            });
          }
        ],
        3: [
          () => { // choisir l'équation
            const p = prenom(), p2 = cherche(() => prenom(), (z) => z.nom !== p.nom), f = rnd(0, 4), a = rnd(2, 5), b = rnd(3, 12), x = rnd(3, 9);
            let en, bon, faux, fin;
            if (f === 0) {
              const [r, u, s, w] = cherche(() => { const k = rnd(2, 6), l = k + rnd(1, 4), z = rnd(4, 12), e = rnd(5, 30); return [e + (l - k) * z, k, e, l]; }, ([z1, k, z2, l]) => new Set([z1, k, z2, l]).size === 4);
              en = `${p.nom} a $${r}$ € et économise $${u}$ € par semaine. ${p2.nom} a $${s}$ € et économise $${w}$ € par semaine. Dans $x$ semaines, ils auront la même somme.`.replace('ils', p.il === 'elle' && p2.il === 'elle' ? 'elles' : 'ils');
              bon = `${r} + ${u}x = ${s} + ${w}x`; fin = `Dans $x$ semaines, ${p.nom} aura $${r} + ${u}x$ euros et ${p2.nom} aura $${s} + ${w}x$ euros.`;
              faux = [[`${r}x + ${u} = ${s}x + ${w}`, 'Le nombre de semaines multiplie la somme mise de côté chaque semaine, pas la somme de départ.'], [`${r + u}x = ${s + w}x`, 'La somme de départ n\'est comptée qu\'une fois : elle ne dépend pas du nombre de semaines.'], [`${r} + ${w}x = ${s} + ${u}x`, 'Tu as échangé les économies des deux personnes. Relis qui met de côté chaque somme.'], [`${r} + ${u}x + ${s} + ${w}x = 0`, 'La phrase « la même somme » se traduit par une égalité entre les deux sommes, une dans chaque membre.']];
            } else if (f === 1) {
              const n = a === 2 ? 4 : 2, t = a * (x + b) + n * x;
              en = `Au musée, un billet adulte coûte $${b}$ € de plus qu'un billet enfant. Pour $${a}$ billets adultes et $${n}$ billets enfants, on paie $${t}$ €. On note $x$ le prix d'un billet enfant, en euros.`;
              bon = `${a}(x + ${b}) + ${n}x = ${t}`; fin = `Un billet adulte coûte $x + ${b}$ euros. Les $${a}$ billets adultes coûtent $${a}(x + ${b})$ et les $${n}$ billets enfants $${n}x$.`;
              faux = [[`${a}x + ${b} + ${n}x = ${t}`, `Les $${b}$ € de plus ne sont comptés qu'une fois. Or on achète $${a}$ billets adultes.`], [`${a}x + ${n}(x + ${b}) = ${t}`, 'Tu as échangé les deux sortes de billets : lequel coûte le plus cher ?'], [`${a + n}(x + ${b}) = ${t}`, 'Ici, tous les billets sont comptés au prix adulte.'], [`${a}x + ${n}x = ${t}`, 'Ici, tous les billets ont le même prix. Relis la première phrase.']];
            } else if (f === 2) {
              const P = 2 * (2 * x + b);
              en = `Un jardin rectangulaire mesure $${b}$ m de plus en longueur qu'en largeur. Il faut $${P}$ m de clôture pour en faire le tour. On note $x$ sa largeur, en mètres.`;
              bon = `2x + 2(x + ${b}) = ${P}`; fin = `La longueur est $x + ${b}$. Le tour du jardin contient deux largeurs et deux longueurs.`;
              faux = [[`x + x + ${b} = ${P}`, 'Le tour d\'un rectangle a quatre côtés : ici, tu n\'en comptes que deux.'], [`x(x + ${b}) = ${P}`, 'Le produit de la longueur par la largeur donne l\'aire. La clôture mesure le périmètre.'], [`4x + ${b} = ${P}`, `Les $${b}$ m de plus sont sur chacune des deux longueurs : ici, ils ne sont comptés qu'une fois.`], [`2x + 2 \\times ${b} = ${P}`, `$${b}$ m n'est pas la longueur du jardin : c'est ce qu'elle a de plus que la largeur.`]];
            } else if (f === 3) {
              const c = (a - 1) * x - b, [M, sg] = [{ 2: 'double', 3: 'triple', 4: 'quadruple', 5: 'quintuple' }[a], c < 0 ? 'retire' : 'ajoute'];
              if (c === 0 || c === -b || Math.abs(c) === b) return this.familles_4N5()[3][0]();
              en = `Je pense à un nombre $x$. Si je retire $${b}$ au ${M} de ce nombre, j'obtiens le même résultat que si je lui ${sg} directement $${Math.abs(c)}$.`;
              bon = `${a}x - ${b} = x ${plus(c)}`; fin = `Le ${M} du nombre est $${a}x$ : le premier résultat est $${a}x - ${b}$. Le second est $x ${plus(c)}$.`;
              faux = [[`${a}(x - ${b}) = x ${plus(c)}`, `Ici, on retire $${b}$ au nombre, puis on multiplie. Relis l'ordre des deux opérations.`], [`${b} - ${a}x = x ${plus(c)}`, `« Retirer $${b}$ au ${M} » : de quel nombre part-on ? L'ordre compte dans une soustraction.`], [`${a}x - ${b} = ${a}x ${plus(c)}`, `Pour le second résultat, on part du nombre lui-même, et non de son ${M}.`], [`x + ${a} - ${b} = x ${plus(c)}`, `Le ${M} d'un nombre, c'est le nombre multiplié par $${a}$, et non augmenté de $${a}$.`]];
            } else {
              const u = rnd(3, 9), w = cherche(() => rnd(2, 8), (z) => z !== u), z = 10 * rnd(2, 6), s = 10 * rnd(3, 9), r = s + (u + w) * z;
              en = `Un réservoir contient $${r}$ L et se vide de $${u}$ L par minute. Un autre contient $${s}$ L et se remplit de $${w}$ L par minute. Au bout de $x$ minutes, ils contiennent autant d'eau.`;
              bon = `${r} - ${u}x = ${s} + ${w}x`; fin = `Au bout de $x$ minutes, le premier a perdu $${u}x$ litres et le second en a gagné $${w}x$.`;
              faux = [[`${r} + ${u}x = ${s} + ${w}x`, 'L\'un des deux réservoirs se vide : la quantité d\'eau qu\'il contient diminue.'], [`${r}x - ${u} = ${s}x + ${w}`, 'Le nombre de minutes multiplie ce qui coule chaque minute, pas la quantité de départ.'], [`${r} - ${u} = ${s} + ${w}x`, 'Le premier réservoir perd de l\'eau à chaque minute, et pas une seule fois.'], [`${r} - ${u}x + ${s} + ${w}x = 0`, 'L\'expression « autant d\'eau » se traduit par une égalité entre les deux quantités, une dans chaque membre.']];
            }
            return qcm({
              title: 'Choisir l\'équation qui traduit un problème', skill: 'Mettre un problème en équation', statement: `${en}\n\nQuelle équation traduit cette situation ?`, bon: `$${bon}$`, faux: melange(faux.map(([t, m]) => [`$${t}$`, m])),
              hint1: 'Trouve les deux quantités qui sont égales dans l\'énoncé. Écris chacune en fonction de $x$.', hint2: ['Écris la somme de chaque personne : ce qu\'elle a au départ, puis ce qu\'elle ajoute en $x$ semaines.', 'Écris d\'abord le prix d\'un billet adulte en fonction de $x$.', 'Écris d\'abord la longueur du jardin en fonction de $x$.', 'Écris séparément les deux résultats, dans l\'ordre des opérations de la phrase.', 'Écris la quantité d\'eau de chaque réservoir : départ, puis ce qui coule en $x$ minutes.'][f],
              solution: `${fin}\n\nL'équation est $${bon}$.`
            });
          },
          () => { // même périmètre
            const [n, a, l, x] = cherche(() => { const p = rnd(3, 6), u = rnd(1, 5), v = rnd(5, 20); return [p, u, v, (2 * v - p * u) / (p - 2)]; }, ([p, u, v, z]) => Number.isInteger(z) && z > 1 && z < 16 && z !== v && z !== u && z + u !== v && ![z + u, (2 * v - u) / (p - 2), (2 * v + p * u) / (p - 2)].includes((p - 2) * z)), c = x + a, P = n * c, nom = POLY[n];
            return exo({
              title: 'Deux figures de même périmètre', skill: 'Mettre un problème de géométrie en équation',
              statement: `Voici ${nom} de côté $x + ${a}$ et un rectangle de côtés $x$ et $${l}$, en centimètres. La figure n'est pas à l'échelle.${fig(`${nom[0].toUpperCase()}${nom.slice(1)} de côté x + ${a}, et un rectangle de côtés x et ${l}.`, deuxFigures(n, `x + ${a}`, 'x', String(l)))}Les deux figures ont le même périmètre. Combien vaut $x$ ?`, answer: String(x),
              hint1: 'Écris le périmètre de chaque figure en fonction de $x$.', hint2: `Le périmètre de la première figure est $${n}(x + ${a})$. Écris celui du rectangle, puis une équation.`,
              solution: `La première figure a $${n}$ côtés égaux : son périmètre est $${n}(x + ${a}) = ${n}x + ${n * a}$.\n\nCelui du rectangle est $2x + 2 \\times ${l} = 2x + ${2 * l}$.\n\nOn résout $${n}x + ${n * a} = 2x + ${2 * l}$ : ${n > 3 ? `$${n - 2}x = ${2 * l - n * a}$, donc ` : 'on trouve '}$x = ${x}$.\n\nVérification : $${n} \\times ${c} = ${P}$ et $2 \\times ${x} + ${2 * l} = ${P}$.`,
              fautes: [{ a: String(P), m: 'C\'est le périmètre commun aux deux figures. On demande la valeur de $x$.' }, { a: String(c), m: `C'est la longueur du côté $x + ${a}$. On demande $x$.` }, { a: rep(2 * l - a, n - 2), m: `Dans le premier périmètre, le facteur $${n}$ multiplie tous les termes de $x + ${a}$.` },
                { a: rep(l - n * a, n - 1), m: 'As-tu compté les quatre côtés du rectangle ? Il a deux largeurs et deux longueurs.' }, ...(n === 3 ? [] : [{ a: String(2 * l - n * a), m: DIVISER }]), { a: rep(2 * l + n * a, n - 2), m: NOMBRE }]
            });
          },
          () => { // coefficient ou nombre caché
            const f = rnd(0, 3), B = '\\square', r = cherche(() => {
              const s = rnd(-5, 7, [0, 1]), a = rnd(2, 7), c = cherche(() => rnd(2, 8), (z) => z !== a), k = rnd(-9, 9, [0]), h = rnd(2, 9) * (f === 1 ? 1 : pick([1, 1, -1]));
              return { s, a, c, k, h, d: [a * s + h, h * s + k, a * s + h - c * s, a * (s + h)][f] };
            }, (z) => z.d !== 0 && z.h !== z.s && z.h !== z.a && z.a * z.s !== z.a + z.s && Math.abs(z.d) < 60), { s, a, c, k, h, d } = r;
            const eq = [`${a}x + ${B} = ${d}`, `${B}\\,x ${plus(k)} = ${d}`, `${a}x + ${B} = ${c}x ${plus(d)}`, `${a}(x + ${B}) = ${d}`][f];
            const S = par(s), pas = [`$${a} \\times ${S} + ${B} = ${d}$, soit $${a * s} + ${B} = ${d}$. Le nombre caché est $${d} - ${par(a * s)} = ${h}$.`, `$${B} \\times ${S} ${plus(k)} = ${d}$, donc $${B} \\times ${S} = ${d - k}$. Le nombre caché est $${d - k} \\div ${S} = ${h}$.`,
              `À droite : $${c} \\times ${S} ${plus(d)} = ${c * s + d}$. À gauche : $${a} \\times ${S} + ${B} = ${a * s} + ${B}$. Le nombre caché est $${c * s + d} - ${par(a * s)} = ${h}$.`, `$${a} \\times (${s} + ${B}) = ${d}$, donc $${s} + ${B} = ${d / a}$. Le nombre caché est $${d / a} - ${S} = ${h}$.`][f];
            const FA = [
              [{ a: String(d + a * s), m: `Tu as ajouté $${a} \\times ${S}$ au second membre. Pour trouver un terme d'une somme, on soustrait l'autre terme.` }, { a: String(d - a - s), m: `$${a}x$ veut dire $${a} \\times x$, et non $${a} + x$.` }, { a: String(d - a), m: `Remplace $x$ par $${s}$ : le premier terme vaut $${a} \\times ${S}$, et non $${a}$.` }],
              [{ a: String(d - k), m: `C'est la valeur du premier terme, c'est-à-dire du nombre caché multiplié par $${S}$. Il reste une étape.` }, { a: rep(d + k, s), m: NOMBRE }, { a: String(d - k - s), m: `Le nombre caché multiplie $x$ : pour le trouver, on divise par $${S}$, on ne soustrait pas.` }],
              [{ a: String(c * s + d), m: 'C\'est la valeur du membre de droite. Compare-la avec le membre de gauche.' }, { a: String(c * s + d + a * s), m: `Pour trouver un terme d'une somme, on soustrait l'autre terme : ici, $${a} \\times ${S}$.` }, { a: String(d - a * s), m: `Dans le membre de droite aussi, il faut remplacer $x$ par $${s}$ et calculer.` }],
              [{ a: rep(d, a), m: `C'est la valeur de la parenthèse entière. Elle est formée de $x$ et du nombre caché.` }, { a: String(d - a * s), m: `Le facteur $${a}$ multiplie aussi le nombre caché. Divise d'abord les deux membres par $${a}$.` }, { a: rep(d + a * s, a), m: `La parenthèse est la somme de $${S}$ et du nombre caché : pour le trouver, on soustrait $${S}$.` }]
            ][f];
            return exo({
              title: 'Retrouver un nombre caché dans une équation', skill: 'Utiliser la solution d\'une équation', statement: `Le nombre $${s}$ est la solution de cette équation :\n$$${eq}$$\nQuel nombre est caché par le carré ?`, answer: String(h),
              hint1: 'Une solution rend l\'égalité vraie. Par quoi peux-tu remplacer $x$ ?', hint2: `Remplace $x$ par $${S}$ : tu obtiens une égalité où le seul nombre inconnu est dans le carré.`,
              solution: `Le nombre $${s}$ est solution : on remplace $x$ par $${S}$.\n\n${pas}`, fautes: [{ a: String(s), m: 'C\'est la solution de l\'équation, donc la valeur de $x$. On demande le nombre caché.' }, ...FA]
            });
          },
          () => { // à quelle étape ?
            const m = pick(MOTIFS), { a, b } = m, n = cherche(() => rnd(8, 60), (z) => z !== a + b), t = a * n + b;
            return exo({
              title: 'À quelle étape du motif ?', skill: 'Mettre un problème en équation',
              statement: `Ce motif de carreaux grandit régulièrement.${motif(m)}Quelle étape compte exactement $${t}$ carreaux ? Donner son numéro.`, answer: String(n),
              hint1: 'Écris le nombre de carreaux de l\'étape $n$ en fonction de $n$.', hint2: `On ajoute $${a}$ carreaux à chaque étape. À l'étape $1$, il y en a $${a + b}$, soit $${a} \\times 1 + ${b}$.`,
              solution: `On compte $${a + b}$, $${2 * a + b}$, puis $${3 * a + b}$ carreaux : on en ajoute $${a}$ à chaque étape. L'étape $n$ compte donc $${a}n + ${b}$ carreaux.\n\nOn résout $${a}n + ${b} = ${t}$ : $${a}n = ${t - b}$, donc $n = ${n}$.\n\nVérification : $${a} \\times ${n} + ${b} = ${t}$. C'est l'étape $${n}$.`,
              fautes: [{ a: [String(n - 1), String(n + 1)], m: `Essaie ta méthode sur l'étape $2$, qui compte $${2 * a + b}$ carreaux : trouves-tu bien le numéro $2$ ?` }, { a: String(t - b), m: `Il reste à diviser : on ajoute $${a}$ carreaux à chaque étape, et non un seul.` }, { a: rep(t, a), m: `Tu as divisé tous les carreaux par $${a}$. Une partie du motif ne grandit pas : combien a-t-elle de carreaux ?` },
                { a: rep(t, a + b), m: 'Tu as divisé par le nombre de carreaux de l\'étape $1$. Mais on n\'ajoute pas tout le motif à chaque étape.' }, { a: String(a * t + b), m: 'C\'est le nombre de carreaux d\'une étape bien plus lointaine. Ici, le nombre de carreaux est connu, on cherche l\'étape.' }]
            });
          },
          () => { // identités ou non
            const k = rnd(2, 7), a = cherche(() => rnd(2, 9), (z) => z !== k), b = rnd(3, 9), v = pick([2, 3, 5]), non = (g, d) => `Pour $x = ${v}$, on trouve $${g}$ à gauche et $${d}$ à droite.`;
            const P = [
              [[`${k}x + ${a}x = ${k + a}x`, 'On regroupe des termes en $x$, on ajoute les nombres placés devant.'], [`${k}x + ${a} = ${k + a}x`, non(k * v + a, (k + a) * v)]],
              [[`${k}(x + ${a}) = ${k}x + ${k * a}`, `Le facteur $${k}$ multiplie les deux termes.`], [`${k}(x + ${a}) = ${k}x + ${a}`, non(k * (v + a), k * v + a)]],
              [[`-(x - ${b}) = -x + ${b}`, 'Le signe $-$ change le signe des deux termes.'], [`-(x - ${b}) = -x - ${b}`, non(b - v, -v - b)]],
              [[`${k + 1}x - x = ${poly([k, 0])}`, `$${k + 1}$ fois $x$, moins une fois $x$, il reste $${k}$ fois $x$.`], [`${k + 1}x - x = ${k + 1}`, non(k * v, k + 1)]],
              [['x \\times x = x^2', 'C\'est la définition du carré.'], ['x \\times x = 2x', non(v === 2 ? 9 : v * v, v === 2 ? 6 : 2 * v).replace('x = 2$', 'x = 3$')]],
              [[`${b} - (x + ${a}) = ${b} - x - ${a}`, 'Le signe $-$ change le signe des deux termes.'], [`${b} - (x + ${a}) = ${b} - x + ${a}`, non(b - v - a, b - v + a)]]
            ];
            const l = cherche(() => melange(P).slice(0, 4).map((c) => { const u = rnd(0, 1); return { t: `$${c[u][0]}$`, v: u === 0, p: c[u][1] }; }), (z) => z.some((c) => c.v) && z.filter((c) => !c.v).length > 1 && !z.some((c) => /Pour \$x = (\d)\$, on trouve \$(-?\d+)\$ à gauche et \$\2\$/.test(c.p)));
            return multi({
              titre: 'Égalités toujours vraies', competence: 'Reconnaître une identité', sujet: 'Une identité est une égalité vraie pour toutes les valeurs de $x$.', question: 'Quelles égalités sont des identités ?', propositions: l,
              indice: 'Pour chaque égalité, essaie une valeur de $x$, par exemple $x = 10$. Si les deux membres sont différents, c\'est réglé.', indice2: 'Pour les égalités qui résistent, développe ou réduis un membre jusqu\'à obtenir l\'autre.'
            });
          }
        ],
        4: [
          () => { // démonstration à remettre dans l'ordre
            const f = rnd(0, 5), p = [3, 5, 7][f];
            const mult = (k, r) => `Comme $${r}$ est un entier, ce nombre est un multiple de $${k}$.`;
            let but, E;
            if (f < 3) {
              const m = (p - 1) / 2, suite = n1(p).map((i) => (i ? `(n + ${i})` : 'n'));
              but = `la somme de ${['trois', 'cinq', 'sept'][f]} entiers consécutifs est toujours un multiple de $${p}$`;
              E = [`On note $n$ le plus petit de ces entiers. Les suivants sont $n + 1$${p > 3 ? ', ' : ' et '}$n + 2$${p > 3 ? `, et ainsi de suite jusqu'à $n + ${p - 1}$` : ''}.`, `Leur somme est $${p > 3 ? `n + (n + 1) + \\dots + (n + ${p - 1})` : suite.join(' + ')}$.`, `On réduit : la somme est égale à $${p}n + ${p * m}$.`, `On factorise : la somme est égale à $${p}(n + ${m})$.`, mult(p, `n + ${m}`)];
            } else if (f === 3) {
              but = 'la somme de deux nombres impairs consécutifs est toujours un multiple de $4$';
              E = ['On note $2n + 1$ le plus petit de ces nombres, avec $n$ entier. Le suivant est $2n + 3$.', 'Leur somme est $(2n + 1) + (2n + 3)$.', 'On réduit : la somme est égale à $4n + 4$.', 'On factorise : la somme est égale à $4(n + 1)$.', mult(4, 'n + 1')];
            } else if (f === 4) {
              but = 'la somme de trois nombres pairs consécutifs est toujours un multiple de $6$';
              E = ['On note $2n$ le plus petit de ces nombres, avec $n$ entier. Les suivants sont $2n + 2$ et $2n + 4$.', 'Leur somme est $2n + (2n + 2) + (2n + 4)$.', 'On réduit : la somme est égale à $6n + 6$.', 'On factorise : la somme est égale à $6(n + 1)$.', mult(6, 'n + 1')];
            } else {
              but = 'si on soustrait à un nombre de deux chiffres la somme de ses chiffres, on obtient toujours un multiple de $9$';
              E = ['On note $d$ le chiffre des dizaines et $u$ celui des unités. Le nombre est $10d + u$.', 'On lui soustrait la somme de ses chiffres : $10d + u - (d + u)$.', 'On supprime les parenthèses : on obtient $10d + u - d - u$.', 'On réduit : le résultat est égal à $9d$.', mult(9, 'd')];
            }
            return ordre({ titre: 'Prouver une propriété des entiers', competence: 'Démontrer avec le calcul littéral', sujet: `On veut prouver que ${but}.\n\nVoici les étapes de la preuve, dans le désordre.`, etapes: E, retenir: 'Pour prouver une propriété vraie pour tous les entiers, on calcule avec une lettre : des exemples ne suffisent pas.', indice: 'Une preuve commence par dire ce que désigne la lettre, et finit par la conclusion.', redaction: true });
          },
          () => { // pyramide
            const K = [1, 3, 3, 1], pos = pick([[1], [2], [0, 1], [0, 2], [1, 3], [2, 3], [0, 3]]), k = pos.reduce((s, i) => s + K[i], 0), x = rnd(-5, 12, [0, 1]), B = n1(4).map((i) => (pos.includes(i) ? null : rnd(2, 9))), c = B.reduce((s, v, i) => s + (v === null ? 0 : v * K[i]), 0), S = k * x + c;
            if (B.includes(x) || S - B.reduce((u, v) => u + (v || 0), 0) === pos.length * x) return this.familles_4N5()[4][1]();
            const cases = (vals) => vals.map((l, i) => l.map((v, j) => { const w = 62, h = 32, X = j * w + i * w / 2, Y = -i * h; return rect(X, Y, w, h, { fond: v === 'x' ? C.bleu : i === 3 ? C.orange : undefined, w: 1.6 }) + T(X + w / 2, Y + 21, v, { t: 13 }); }).join('')).join('');
            const bas = B.map((v) => (v === null ? 'x' : String(v))), l1 = B.map((v) => (v === null ? [1, 0] : [0, v])), som = (l) => l.slice(1).map((v, i) => [l[i][0] + v[0], l[i][1] + v[1]]), l2 = som(l1), l3 = som(l2), e = (l) => l.map(([u, v]) => poly([u, v]));
            return exo({
              title: 'Pyramide de nombres', skill: 'Résoudre un problème avec une équation',
              statement: `Dans cette pyramide, chaque case du dessus contient la somme des deux cases sur lesquelles elle repose.${fig(`Pyramide de quatre étages. Cases du bas, de gauche à droite : ${bas.join(', ')}. Case du sommet : ${S}. Les autres cases sont vides.`, cases([bas, ['', '', ''], ['', ''], [String(S)]]))}Combien vaut $x$ ?`, answer: String(x),
              hint1: 'Remplis les cases vides avec des expressions, étage par étage, en réduisant à chaque fois.', hint2: `Au deuxième étage, on trouve ${liste(e(l2).map((z) => `$${z}$`))}. Continue jusqu'au sommet.`,
              solution: `On remplit la pyramide de bas en haut, en réduisant.\n\nDeuxième étage : ${liste(e(l2).map((z) => `$${z}$`))}.\n\nTroisième étage : ${liste(e(l3).map((z) => `$${z}$`))}.\n\nSommet : $${poly([k, c])}$.\n\nOn résout $${poly([k, c])} = ${S}$ : $${k}x = ${S - c}$, donc $x = ${x}$.`,
              fautes: [{ a: String(S - c), m: DIVISER }, { a: rep(S - B.reduce((s, v) => s + (v || 0), 0), pos.length), m: 'Tu as seulement additionné les quatre cases du bas. Les cases du milieu comptent plusieurs fois : remplis chaque étage.' }, { a: rep(S + c, k), m: NOMBRE }]
            });
          },
          () => { // deux sortes d'objets
            const f = rnd(0, 4), [p, r] = [() => [rnd(9, 12), rnd(5, 7)], () => [4, 2], () => [rnd(3, 5), -1], () => pick([[6, 4], [8, 6], [5, 2]]), () => [2, 1]][f](), z = [40, 40, 20, 25, 45][f], [x, y] = cherche(() => [rnd(4, z - 4), rnd(4, z - 4)], ([u, v]) => u !== v && u + v <= z && u + v >= 12 && p * u + r * v > 0 && u !== p && v !== p), N = x + y, S = p * x + r * y, q = prenom();
            const [en, un, autre, unite] = [
              [`Un groupe achète $${N}$ places de cinéma : des places adultes à $${p}$ € et des places enfants à $${r}$ €. Il paie $${S}$ € en tout. Combien y a-t-il de places **adultes** ?`, 'places adultes', 'places enfants', 'euros'],
              [`Sur un parking, il y a $${N}$ véhicules : des voitures à $4$ roues et des motos à $2$ roues. On compte $${S}$ roues en tout. Combien y a-t-il de **voitures** ?`, 'voitures', 'motos', 'roues'],
              [`Un quiz compte $${N}$ questions. Une bonne réponse rapporte $${p}$ points, une mauvaise en fait perdre $1$. ${q.nom} répond à toutes les questions et obtient $${S}$ points. Combien de **bonnes** réponses a-t-${q.il} données ?`, 'bonnes réponses', 'mauvaises réponses', 'points'],
              [`Une salle de restaurant a $${N}$ tables : des tables de $${p}$ places et des tables de $${r}$ places. Elle peut accueillir $${S}$ personnes. Combien y a-t-il de tables de **$${p}$ places** ?`, `tables de $${p}$ places`, `tables de $${r}$ places`, 'places'],
              [`Une tirelire contient $${N}$ pièces : des pièces de $2$ € et des pièces de $1$ €. Il y a $${S}$ € en tout. Combien y a-t-il de pièces de $2$ € dans la tirelire ?`, 'pièces de $2$ €', 'pièces de $1$ €', 'euros']
            ][f];
            const R = r === -1 ? `- (${N} - x)` : r === 1 ? `+ (${N} - x)` : `+ ${r}(${N} - x)`;
            return exo({
              title: 'Deux sortes d\'objets, un total', skill: 'Mettre un problème en équation', statement: en, answer: String(x),
              hint1: `Note $x$ le nombre de ${un}. Combien y a-t-il alors de ${autre}, en fonction de $x$ ?`, hint2: `Il y a $${N} - x$ ${autre}. Écris le total des ${unite} avec $x$.`,
              solution: `On note $x$ le nombre de ${un}. Il y a alors $${N} - x$ ${autre}.\n\nLe total donne l'équation $${p}x ${R} = ${S}$.\n\nOn développe et on réduit : $${poly([p - r, r * N])} = ${S}$.\n\n${p - r === 1 ? `Donc $x = ${S} - ${r * N} = ${x}$` : `Donc $${p - r}x = ${S - r * N}$ et $x = ${x}$`}.\n\nVérification : $${p} \\times ${x} ${r < 0 ? `- ${y}` : `+ ${r} \\times ${y}`} = ${S}$.`,
              fautes: [{ a: String(y), m: `C'est le nombre de ${autre}. Relis la question.` }, { a: rep(S, p), m: `Tu as fait comme s'il n'y avait que des ${un}. Les autres comptent aussi dans le total.` }, ...(Math.abs(r) === 1 ? [] : [{ a: rep(S - r * N, p - 1), m: `Le facteur $${r}$ multiplie toute la parenthèse $(${N} - x)$, donc aussi $x$.` }]),
                ...(r === -1 ? [{ a: rep(S + N, p - 1), m: `Le signe $-$ devant $(${N} - x)$ change le signe des deux termes de la parenthèse.` }] : []), { a: rep(S, p + r), m: `Tu as fait comme s'il y avait autant de ${un} que de ${autre}. L'énoncé ne le dit pas.` }, { a: String(N / 2), m: 'Tu as partagé en deux parts égales. Calcule le total obtenu : est-ce celui de l\'énoncé ?' }]
            });
          },
          () => { // tour de magie
            const [k, m, a, x] = cherche(() => [rnd(3, 7), rnd(1, 4), rnd(2, 9), rnd(3, 20)], ([u, v, w, y]) => u - v > 1 && w !== y && y !== u && w !== u), M = { 1: '', 2: 'le double du', 3: 'le triple du', 4: 'le quadruple du' }[m], S = k * (x + a) - m * x, p = prenom(), g = k - m;
            return exo({
              title: 'Tour de magie : retrouver le nombre de départ', skill: 'Mettre un programme de calcul en équation',
              statement: `Un magicien donne ces consignes à ${p.nom} :\n\n- choisir un nombre ;\n- lui ajouter $${a}$ ;\n- multiplier le résultat par $${k}$ ;\n- soustraire ${M || 'le'} nombre de départ.\n\n${p.nom} annonce $${S}$. Quel nombre a-t-${p.il} choisi ?`, answer: String(x),
              hint1: 'Note $x$ le nombre choisi et traduis le programme par une expression. Peux-tu remonter les étapes une à une ?', hint2: `L'expression est $${k}(x + ${a}) - ${poly([m, 0])}$. Développe-la, réduis-la, puis écris une équation.`,
              solution: `On note $x$ le nombre choisi. Le programme donne $${k}(x + ${a}) - ${poly([m, 0])}$.\n\nOn développe et on réduit : $${k}x + ${k * a} - ${poly([m, 0])} = ${g}x + ${k * a}$.\n\nOn résout $${g}x + ${k * a} = ${S}$ : $${g}x = ${S - k * a}$, donc $x = ${x}$.\n\nLe secret du magicien : il soustrait $${k * a}$ au nombre annoncé, puis divise par $${g}$.`,
              fautes: [{ a: rep(S - a, g), m: `Le nombre $${a}$ est ajouté avant la multiplication : il est donc multiplié par $${k}$ lui aussi.` }, { a: rep(S - k * a, k), m: 'Tu as oublié la dernière étape : elle change le nombre de $x$ dans l\'expression.' }, { a: String(S - k * a), m: DIVISER }, { a: rep(S - k * a, k + m), m: 'La dernière étape est une soustraction : on enlève des $x$, on n\'en ajoute pas.' }, { a: String(k * (S + a) - m * S), m: 'Tu as appliqué le programme au nombre annoncé. Ici, ce nombre est le résultat, on cherche le départ.' }]
            });
          }
        ]
      };
    }
  });
})();

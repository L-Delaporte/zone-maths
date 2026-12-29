/**
 * 1TC2 (Première, maths hors spécialité : tableaux croisés, nuages, ajustement affine) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/1TC2.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenoms, nb, txt, poly, rep, exo, qcm, multi, tableau, liste } = G.atelier;
  const { C, fig, L, T, point } = G.atelierFigures;
  const R = (x, k = 6) => +x.toFixed(k); // efface les restes du calcul en virgule flottante
  const som = (t) => R(t.reduce((s, v) => s + v, 0));
  const pc = (x) => `${nb(R(x))}\\,\\%`;
  const eq = (a, b) => `y = ${poly([a, b])}`;
  const PART = '\n\n*Saisir le pourcentage sans le symbole %.*';
  const COUPLE = '\n\n*Saisir les coordonnées sous la forme (x ; y), par exemple (4;12,5).*';
  const maj = (s) => s[0].toUpperCase() + s.slice(1);

  // ------------------------------------------------------------------ Lecture des exercices existants
  const num = (t) => { const m = String(t).replace(/\$|\\,|\\%|%|€|adhérents|[a-z]+$|\s/g, '').replace(/\{,\}|,/g, '.'); return /^[+-]?\d+(\.\d+)?$/.test(m) ? Number(m) : null; };
  const paire = (t) => { const m = String(t).replace(/\{,\}/g, '.').replace(/\\,/g, '').match(/\(([^;()]*);([^;()]*)\)/); return m ? [Number(m[1].replace(',', '.')), Number(m[2].replace(',', '.'))] : null; };
  const label = (q) => ((q.statement.match(/aria-label="([^"]*)"/) || [])[1] || '').replace(/−/g, '-');
  const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
  const points = (s) => [...s.matchAll(/\((-?[\d.,]+) ; (-?[\d.,]+)\)/g)].map((m) => [Number(m[1].replace(',', '.')), Number(m[2].replace(',', '.'))]);
  const lignes = (q) => q.statement.split('\n').filter((l) => /^\s*\|/.test(l) && !/:?---/.test(l)).map((l) => l.split('|').slice(1, -1).map((c) => c.trim()));
  const nombres = (l) => l.slice(1).map(num);
  /** « y = -1{,}5x + 30 » donne [-1.5, 30] */
  const droite = (s) => { const m = String(s).replace(/\{,\}/g, '.').match(/y = (-?[\d.]*)x(?: ([+-]) ([\d.]+))?/); return m ? [m[1] === '' ? 1 : m[1] === '-' ? -1 : Number(m[1]), m[3] ? Number(m[3]) * (m[2] === '-' ? -1 : 1) : 0] : null; };
  const an = (q, re) => { const m = q.statement.match(re); return m ? Number(m[1]) : NaN; };
  /** Erreurs [valeur, message], pour une réponse écrite comme pour un choix de QCM ; une même valeur garde la première explication */
  const vals = (q, o, E, reste) => {
    const U = E.filter(([v], i) => Number.isFinite(v) && !E.slice(0, i).some(([w]) => Math.abs(w - v) < 1e-6));
    if (!q.options) return U.map(([v, m]) => ({ a: R(v) === 0 ? '0' : [...new Set([o.decimal(R(v), 4), o.decimal(R(v), 1)])], m }));
    return q.options.map((t, i) => { const v = num(t); if (i === q.correctIndex || v === null) return null; const e = U.find(([w]) => Math.abs(w - v) < 0.06); return e || reste ? { a: t, m: e ? e[1] : reste } : null; }).filter(Boolean);
  };
  const couples = (q, o, E, reste) => {
    if (!q.options) return E.filter(([v]) => v.every(Number.isFinite)).map(([v, m]) => ({ a: `(${o.decimal(R(v[0]), 4)};${o.decimal(R(v[1]), 4)})`, m }));
    return q.options.map((t, i) => { const p = paire(t); if (i === q.correctIndex || !p) return null; const e = E.find(([v]) => Math.abs(v[0] - p[0]) < 0.01 && Math.abs(v[1] - p[1]) < 0.01); return e || reste ? { a: t, m: e ? e[1] : reste } : null; }).filter(Boolean);
  };
  const moy = (P) => [som(P.map((p) => p[0])) / P.length, som(P.map((p) => p[1])) / P.length];
  const ligne1 = (s) => (/non-cadres|ou plus|externes/.test(s) ? 1 : 0), colonne1 = (s) => (/sans |agence|autre moyen|non-sportifs|n'empruntent/.test(s) ? 1 : 0);

  Object.assign(G, {
    fautes_1TC2(q, o) {
      const s = texte(q), T0 = lignes(q);
      const annees = (E, Y0) => { // choix ou réponses qui sont des années : on montre ce que donne le modèle
        const [a, b] = droite(s), S = num((s.match(/(?:dépassera-t-(?:elle|il)|inférieure?\s+à)\s+\$([^$]+)\$/) || [])[1]), bas = a < 0, f = (y) => R(a * (y - Y0) + b), ok = (y) => (bas ? f(y) < S : f(y) > S);
        let bon = Y0; while (!ok(bon) && bon < Y0 + 200) bon++;
        const dit = (y) => (y < Y0 ? 'Cette année est avant le début de l\'étude. Un rang se compte à partir de l\'année de rang $0$.'
          : y < bon ? `En ${y}, le modèle donne $${nb(f(y))}$. Compare ce nombre au seuil demandé.` : `En ${y}, le modèle donne $${nb(f(y))}$. Est-ce la première année qui convient ? Calcule aussi l'année précédente.`);
        return q.options ? q.options.filter((t, i) => i !== q.correctIndex && num(t)).map((t) => ({ a: t, m: dit(num(t)) }))
          : [...E, bon - 1, bon + 1].map((y) => ({ a: String(y), m: dit(y) })).concat([{ a: [String(bon - Y0), o.decimal(R((S - b) / a), 2)], m: `C'est une valeur de $x$, donc un rang. On demande une année : le rang $0$ correspond à ${Y0}.` }]);
      };
      switch (q.title) {
        case 'Fréquence conditionnelle': case 'Fréquence parmi une colonne': case 'Fréquence marginale': {
          if (T0.length < 4) return vals(q, o, [[0.14, 'Tu as divisé par tous les salariés. « Parmi ceux qui viennent en vélo » : seul ce groupe va au dénominateur.'], [0.4, 'C\'est la part des cyclistes parmi tous les salariés. On ne regarde ici que les cyclistes.'], [0.65, 'C\'est la part des cyclistes qui habitent plus loin. Relis le groupe demandé.']]);
          const M = T0.slice(1).map(nombres), N = M[2][2];
          if (q.title === 'Fréquence marginale') {
            const internes = /internes parmi/.test(s), j = internes ? 0 : colonne1((s.match(/fréquence des (.*?) dans l'ensemble/) || [])[1] || ''), k = M[2][j];
            return vals(q, o, [
              ...[0, 1].map((i) => [100 * M[i][j] / N, 'Tu as pris une seule ligne du groupe. « Dans l\'ensemble » : c\'est la ligne « Total » qui compte tout le monde.']),
              ...[0, 1].map((i) => [100 * M[i][j] / k, 'Tu as divisé par le total d\'une colonne. La population de référence est ici tout le monde : quel est son effectif ?']),
              [100 - 100 * k / N, 'Vérifie la colonne que tu as lue : à quel groupe correspond-elle ?'],
              ...[0, 1].map((i) => [100 * M[i][j] / M[i][2], 'Tu as divisé par le total d\'une ligne. La population de référence est ici tout le monde : quel est son effectif ?'])]);
          }
          const [, u, v] = s.match(/fréquence des (.*?) parmi les (.*?) \?/) || [], parLigne = q.title === 'Fréquence conditionnelle';
          if (!v) return [];
          const i = ligne1(parLigne ? v : u), j = colonne1(parLigne ? u : v), n = M[i][j], ref = parLigne ? M[i][2] : M[2][j], autre = parLigne ? M[2][j] : M[i][2];
          return vals(q, o, [
            [100 * n / N, `Tu as divisé par l'effectif total. « Parmi les ${v} » : seul ce groupe va au dénominateur.`],
            [100 * n / autre, `Tu as divisé par l'effectif des ${u}. Le dénominateur est l'effectif du groupe cité après « parmi ».`],
            [100 * ref / N, `C'est la part des ${v} dans tout le tableau. On cherche une part à l'intérieur de ce groupe.`],
            [100 * autre / N, `C'est la part des ${u} dans tout le tableau. Ici, on ne regarde que les ${v}.`],
            [100 - 100 * n / ref, 'Vérifie la case que tu as lue : est-elle à la fois dans la bonne ligne et dans la bonne colonne ?']]);
        }
        case 'Point moyen d\'un nuage': case 'Point moyen': case 'Point moyen lu sur un nuage': {
          const P = q.title === 'Point moyen' ? points(s) : T0.length ? nombres(T0[0]).map((x, i) => [x, nombres(T0[1])[i]]) : points(label(q)), n = P.length, [x, y] = moy(P);
          const med = (t) => { const w = t.slice().sort((a, b) => a - b); return n % 2 ? w[(n - 1) / 2] : (w[n / 2 - 1] + w[n / 2]) / 2; }, mx = med(P.map((p) => p[0])), my = med(P.map((p) => p[1]));
          return couples(q, o, [
            [[x * n, y * n], 'Ce sont les deux sommes. Une moyenne, c\'est la somme divisée par le nombre de points.'],
            ...(Math.abs(mx - x) + Math.abs(my - y) > 0.001 ? [[[x, my], 'Tu as pris une valeur du milieu (la médiane). On demande la moyenne : la somme, divisée par le nombre de points.'], [[mx, my], 'Tu as pris les valeurs du milieu (les médianes). On demande les moyennes : la somme, divisée par le nombre de points.']] : []),
            [[x * n / (n - 1), y * n / (n - 1)], `Compte de nouveau les points : il y en a $${n}$, et l'on divise par ce nombre.`],
            [[y, x], 'L\'abscisse du point moyen est la moyenne des $x$. Elle s\'écrit en premier.']],
          'Reprends les coordonnées une par une : la moyenne des abscisses d\'abord, puis celle des ordonnées.');
        }
        case 'Interpolation ou extrapolation ?':
          return [{ a: /Ni l'une/, m: 'Une droite d\'ajustement sert justement à estimer des valeurs. Reste à savoir où se place l\'année demandée.' },
            { a: /./, m: 'Interpoler, c\'est estimer entre la première et la dernière donnée ; extrapoler, c\'est estimer en dehors. Place les trois années sur un axe.' }];
        case 'Diagramme croisant deux caractères : lire un effectif': case 'Diagramme croisant deux caractères : fréquence conditionnelle': {
          const g = label(q).split(/gradué de \d+ en \d+\. /)[1].replace(/\.$/, '').split(' ; ').map((t) => { const m = t.match(/^(.*?) : (.*?) (\d+), (.*?) (\d+)$/); return { nom: m[1].toLowerCase(), s: [m[2].toLowerCase(), m[4].toLowerCase()], v: [+m[3], +m[5]] }; });
          const total = som(g.map((e) => e.v[0] + e.v[1])), bas = s.toLowerCase(), k = Number(q.answer);
          if (/effectif$/.test(q.title)) return [
            ...[...new Set(g.flatMap((e) => e.v))].filter((v) => v !== k).map((v) => ({ a: String(v), m: 'C\'est l\'effectif d\'une seule barre. « En tout » demande d\'additionner plusieurs barres : lesquelles ?' })),
            { a: String(total), m: 'C\'est le total de toutes les barres du diagramme. La question porte sur un seul groupe.' },
            { a: [...new Set([...g.map((e) => e.v[0] + e.v[1]), ...[0, 1].map((j) => som(g.map((e) => e.v[j])))])].filter((v) => v !== k).map(String), m: 'C\'est le total d\'un autre groupe. Relis la question, puis la légende.' }];
          const nomme = (t) => bas.lastIndexOf(t), i = g.findIndex((e) => nomme(e.nom) >= 0), j = nomme(g[0].s[0]) >= 0 ? 0 : 1;
          if (i < 0) return [];
          const n = g[i].v[j], groupe = g[i].v[0] + g[i].v[1], barres = som(g.map((e) => e.v[j]));
          const E = /pourcentage/.test(s)
            ? [[n / 100, 'C\'est un effectif lu sur le diagramme. Divise-le par l\'effectif du groupe, puis passe en pourcentage.'], [n / total, 'Tu as divisé par l\'effectif total du diagramme. Seul le groupe cité après « parmi » va au dénominateur.'], [n / barres, 'Le dénominateur est l\'effectif du groupe cité après « parmi » : ici, les deux barres d\'un même groupe.'], [g[i].v[1 - j] / groupe, 'Vérifie dans la légende la barre que tu as lue.']].map(([v, m]) => ({ a: [o.decimal(R(100 * v), 4), o.decimal(R(100 * v), 1)], m }))
            : [[[n, total], 'Tu as divisé par l\'effectif total du diagramme. Seul le groupe cité après « parmi » va au dénominateur.'], [[n, groupe], 'Tu as gardé deux barres côte à côte. Le groupe cité après « parmi » a une barre dans chacune des trois catégories.'], [[barres, total], 'C\'est la part du groupe de référence dans tout le diagramme. On cherche une part à l\'intérieur de ce groupe.']].map(([[a, b], m]) => ({ a: o.fraction(a, b), m }));
          return E;
        }
        case 'Ajustement affine au jugé : choisir une droite': {
          const P = points(label(q));
          return q.options.filter((t, i) => i !== q.correctIndex).map((t) => { const [a, b] = droite(t.replace(/\$/g, '')), p = P.reduce((u, w) => (Math.abs(a * w[0] + b - w[1]) > Math.abs(a * u[0] + b - u[1]) ? w : u)); return { a: t, m: `Pour $x = ${p[0]}$, cette droite donne $y = ${nb(R(a * p[0] + b))}$. Compare avec le point du nuage qui a cette abscisse.` }; });
        }
        case 'Estimation lue sur une droite d\'ajustement': {
          const l = label(q), P = points(l.split('Droite')[0]), D = points(l.split('Droite')[1] || ''), m = s.match(/associée à \$x = (\d+)\$|prévoir \$y = (\d+)\$/), pas = [...l.matchAll(/gradué de (\d+) en/g)].map((e) => +e[1]);
          if (!m || D.length < 2) return [];
          const y = m[1] !== undefined, v = Number(y ? m[1] : m[2]), a = (D[1][1] - D[0][1]) / (D[1][0] - D[0][0]), b = D[0][1] - a * D[0][0], bon = R(y ? a * v + b : (v - b) / a), k = pas[y ? 1 : 0];
          return vals(q, o, [
            ...P.filter((p) => p[y ? 0 : 1] === v).map((p) => [p[y ? 1 : 0], 'Tu as lu un point du nuage. L\'estimation se lit sur la droite, en pointillés.']),
            [v, 'C\'est la valeur donnée dans l\'énoncé. Pars de cette valeur, va jusqu\'à la droite, puis lis l\'autre axe.'],
            ...[bon + k, bon - k].map((w) => [w, `Une graduation de l'axe à lire vaut $${k}$. Repère bien le point de la droite, puis suis le quadrillage.`])].filter(([w]) => w !== bon),
          'Pars de la valeur donnée sur son axe, va jusqu\'à la droite en pointillés, puis lis la valeur sur l\'autre axe.');
        }
        case 'Interpréter un ajustement affine':
          return [{ a: /%/, m: 'Le coefficient directeur s\'exprime dans l\'unité de $y$. Un pourcentage se calculerait par rapport à une valeur de départ.' },
            { a: /vaut environ/, m: 'La valeur du modèle à l\'année de rang $0$ se lit pour $x = 0$. Remplace $x$ par $0$ : quel nombre obtiens-tu ?' },
            { a: /multipli/, m: 'Dans $y = ax + b$, on ajoute $a$ chaque fois que $x$ augmente de $1$ : on ne multiplie pas $y$.' }];
        case 'Valeur manquante et point moyen': case 'Ajustement et donnée manquante': {
          const Y = nombres(T0[2]), k = Y.indexOf(null), su = som(Y.filter((v) => v !== null)), ab = droite(s), g = ab ? R(2 * ab[0] + ab[1]) : (points(s.replace(/\{,\}/g, ','))[0] || [])[1];
          return vals(q, o, [
            ...(ab && k !== 2 ? [[ab[0] * k + ab[1], 'C\'est la valeur donnée par la droite pour ce rang. Les points du nuage ne sont pas sur la droite : passe par le point moyen.']] : []),
            [g, 'C\'est l\'ordonnée du point moyen, donc la moyenne des cinq valeurs. Sers-toi de cette moyenne pour retrouver leur somme.'],
            [su / 4, 'C\'est la moyenne des quatre valeurs connues. La moyenne donnée porte sur les cinq valeurs.'],
            [5 * g, 'C\'est la somme des cinq valeurs. Il reste à retirer celles que l\'on connaît.'],
            [su, 'C\'est la somme des quatre valeurs connues. Compare-la à la somme des cinq.'],
            [Math.abs(4 * g - su), 'Tu as multiplié la moyenne par $4$. Elle porte sur les cinq valeurs, avec celle qui manque.']]);
        }
        case 'Estimation par interpolation': {
          const [a, b] = droite(s), Y0 = an(q, /= 0\$ en (\d+)/), x = an(q, / en (\d{4})\./) - Y0;
          return vals(q, o, [[a * x, 'Tu as oublié d\'ajouter l\'ordonnée à l\'origine. L\'équation de la droite a deux termes.'], [a * (x + 1) + b, `Le rang se compte à partir de $0$ : ${Y0} a le rang $0$, et non $1$.`],
            [b - a * x, 'Vérifie le signe du coefficient directeur dans l\'équation, puis refais le calcul.'], [a * (x + Y0) + b, 'Tu as remplacé $x$ par l\'année. Dans l\'équation, $x$ est le rang de l\'année.'], [x, 'C\'est le rang de l\'année. Il faut maintenant le mettre à la place de $x$ dans l\'équation.'], [b, 'C\'est la valeur du modèle pour l\'année de rang $0$.']]);
        }
        case 'Ajustement affine au jugé : prévoir une valeur': {
          const [A, B] = points(s), x = an(q, /pour \$x = (\d+)\$/), a = (B[1] - A[1]) / (B[0] - A[0]), b = A[1] - a * A[0];
          return vals(q, o, [[a * x, 'Tu as oublié l\'ordonnée à l\'origine. L\'équation est de la forme $y = ax + b$.'], ...(A[0] ? [[a * x + A[1], 'L\'ordonnée de $A$ n\'est pas l\'ordonnée à l\'origine : $A$ n\'est pas sur l\'axe vertical.']] : []), [a * x + B[1], 'L\'ordonnée de $B$ n\'est pas l\'ordonnée à l\'origine : $B$ n\'est pas sur l\'axe vertical.'],
            [-a * x + b, 'Vérifie le signe du coefficient directeur : la droite monte-t-elle ou descend-elle ?'], ...(Math.abs(a) === 1 ? [] : [[x / a + b, 'Le coefficient directeur est à l\'envers : c\'est la différence des ordonnées divisée par la différence des abscisses.']])]);
        }
        case 'Droite de Mayer : point moyen d\'un demi-nuage': case 'Équation de la droite de Mayer': case 'Estimer une valeur avec la droite de Mayer': {
          const X = nombres(T0[0]), Y = nombres(T0[1]), P = X.map((x, i) => [x, Y[i]]), m = P.length / 2, [A, B] = [moy(P.slice(0, m)), moy(P.slice(m))], a = R((B[1] - A[1]) / (B[0] - A[0])), b = R(A[1] - a * A[0]);
          if (/demi-nuage/.test(q.title)) {
            const un = /coordonnées de \$G_1/.test(s), M = un ? A : B;
            return couples(q, o, [[un ? B : A, 'Tu as pris l\'autre moitié du nuage. Relis comment $G_1$ et $G_2$ sont définis.'], [moy(P), 'C\'est le point moyen du nuage entier. On ne garde ici qu\'une moitié des points.'], [[M[0] * m, M[1] * m], 'Ce sont les deux sommes. Il reste à diviser par le nombre de points de cette moitié.']]);
          }
          if (/^Éq/.test(q.title)) {
            const e = (u, v) => `y=${o.polynome([R(u), R(v)])}`;
            return [{ a: e(a, A[1]), m: 'L\'ordonnée de $G_1$ n\'est pas l\'ordonnée à l\'origine. Écris que $G_1$ est sur la droite pour trouver $b$.' }, { a: e(a, B[1]), m: 'L\'ordonnée de $G_2$ n\'est pas l\'ordonnée à l\'origine. Écris que $G_2$ est sur la droite pour trouver $b$.' },
              { a: e(-a, R(A[1] + a * A[0])), m: 'Vérifie le signe du coefficient directeur : les $y$ augmentent-ils ou diminuent-ils quand $x$ augmente ?' }, { a: e(a, R(A[1] + a * A[0])), m: 'Pour trouver $b$, on part de $y = ax + b$ avec les coordonnées de $G_1$ : on retire $a \\times x$ des deux côtés.' }];
          }
          const x = an(q, /pour \$x = (\d+)\$/);
          return vals(q, o, [[a * x, 'Tu as oublié l\'ordonnée à l\'origine de la droite $(G_1G_2)$.'], [a * x + A[1], 'L\'ordonnée de $G_1$ n\'est pas l\'ordonnée à l\'origine. Écris que $G_1$ est sur la droite pour trouver $b$.'], [a * x + B[1], 'L\'ordonnée de $G_2$ n\'est pas l\'ordonnée à l\'origine. Écris que $G_2$ est sur la droite pour trouver $b$.'],
            [-a * x + b, 'Vérifie le signe du coefficient directeur : les $y$ augmentent-ils ou diminuent-ils ?'], [moy(P)[1], 'C\'est l\'ordonnée du point moyen du nuage entier. On cherche la valeur donnée par la droite.']]);
        }
        case 'Trouver l\'erreur : utiliser un ajustement affine':
          return ['1', '2', '3', '4'].slice(0, /rang de l'année/.test(s) ? 4 : 3).filter((k) => k !== String(q.answer)).map((k) => ({ a: k, m: 'Refais toi-même le calcul de cette ligne, en partant de la précédente ou de l\'énoncé, puis compare.' }));
        case 'Corriger l\'erreur : utiliser un ajustement affine': {
          const [a, b] = droite(s), y = an(q, /prévoir \$y = (\d+)\$/), Y0 = an(q, /rang de l'année \(\$x = 0\$ en (\d+)/);
          if (Y0) return vals(q, o, [[(y - b) / a, `C'est une valeur de $x$, donc un rang. On demande une année : ${Y0} a le rang $0$.`], [Y0 + (y - b) / a - 1, `Vérifie le passage du rang à l'année : ${Y0} a le rang $0$, et non le rang $1$.`], [Y0 + (y + b) / a, 'Pour isoler le terme en $x$, on fait l\'opération inverse. Contrôle ton rang en le remettant dans l\'équation.'], [Y0 + y - b - a, `$${a}x$ veut dire $${a} \\times x$ : pour trouver $x$, on divise.`]]);
          return vals(q, o, [[(y + b) / a, 'Pour isoler le terme en $x$, on fait l\'opération inverse. Contrôle ton résultat en le remettant dans l\'équation.'], [y / a, 'Tu as divisé avant de t\'occuper du nombre ajouté. Il faut d\'abord isoler le terme en $x$.'], [a * y + b, 'Tu as pris la valeur de $y$ pour celle de $x$. Ici, c\'est $y$ qui est connu : on résout une équation.'], [y - b, `C'est la valeur de $${a}x$. Il reste une étape pour trouver $x$.`], [y - b - a, `$${a}x$ veut dire $${a} \\times x$ : pour trouver $x$, on divise.`]]);
        }
        case 'Droite passant par le point moyen': {
          const Y = nombres(T0[2]), a = num((s.match(/coefficient directeur \$([^$]+)\$/) || [])[1]), g = som(Y) / 5;
          return vals(q, o, [[g, 'C\'est l\'ordonnée du point moyen. L\'ordonnée à l\'origine est la valeur pour $x = 0$.'], [g + 2 * a, 'Écris $\\bar{y} = a\\bar{x} + b$, puis isole $b$ : quelle opération fait passer le produit de l\'autre côté ?'],
            [g - a, 'L\'abscisse du point moyen est la moyenne des cinq rangs, de $0$ à $4$. Vérifie sa valeur.'], [Y[0], 'C\'est la valeur observée au rang $0$. La droite passe près de ce point, pas forcément par ce point.'], [som(Y) - 2 * a, 'Tu as pris la somme des valeurs. L\'ordonnée du point moyen est leur moyenne.']]);
        }
        case 'Ordonnée à l\'origine':
          return vals(q, o, [[40, 'Tu as ajouté le produit $a\\bar{x}$. Écris $\\bar{y} = a\\bar{x} + b$, puis isole $b$.'], [27.5, 'Tu as retiré seulement $a$. Dans l\'équation, $a$ est multiplié par l\'abscisse de $G$.'], [12, 'Tu as divisé l\'ordonnée par $a$. Écris l\'équation de la droite avec les coordonnées de $G$, puis isole $b$.']]);
        case 'Estimer avec un ajustement':
          return vals(q, o, [[4500, 'Compte de nouveau le rang : 2018 a le rang $0$, 2019 le rang $1$, et ainsi de suite.'], [5000, 'Compte de nouveau le rang : 2018 a le rang $0$, et non le rang $1$.'], [4000, 'C\'est la valeur du modèle en 2018, pour $x = 0$.']]);
        case 'Seuil par extrapolation': case 'Année de franchissement d\'un seuil': return annees([], an(q, /= 0\$ en (\d+)/));
        case 'Équation d\'une droite d\'ajustement tracée': {
          const [P, Q] = points(label(q).split('Droite')[1] || ''), m = R((Q[1] - P[1]) / (Q[0] - P[0])), p = R(P[1] - m * P[0]), inv = (Q[0] - P[0]) / (Q[1] - P[1]);
          if (q.options) return q.options.filter((t, i) => i !== q.correctIndex).map((t) => { const [a, b] = droite(t.replace(/\$/g, '')), X = Math.abs(a * P[0] + b - P[1]) > 1e-6 ? ['P', P] : ['Q', Q]; return { a: t, m: `Contrôle avec $${X[0]}$ : pour $x = ${X[1][0]}$, cette équation donne $y = ${nb(R(a * X[1][0] + b, 2))}$. Est-ce bien l'ordonnée de $${X[0]}$ ?` }; });
          const e = (u, v) => `y=${o.polynome([R(u, 4), R(v, 4)])}`;
          return [{ a: e(m, P[1]), m: 'L\'ordonnée de $P$ n\'est pas l\'ordonnée à l\'origine. Écris que $P$ est sur la droite pour trouver le dernier nombre.' }, { a: [e(inv, P[1] - inv * P[0]), e(inv, p)], m: 'Le coefficient directeur est à l\'envers : c\'est la différence des ordonnées divisée par la différence des abscisses.' }, { a: [e(-m, p), e(-m, P[1] + m * P[0])], m: 'Regarde le sens de la droite : quel doit être le signe de son coefficient directeur ?' }];
        }
        case 'Retourner une fréquence conditionnelle': {
          const [N, p, f, h] = [...s.replace(/\\,/g, '').matchAll(/\$(\d+)(?:\\%)?\$/g)].map((m) => +m[1]), n = N * p / 100, a = n * f / 100, c = (N - n) * h / 100;
          return vals(q, o, [[f, 'Cette fréquence est donnée dans l\'énoncé, mais avec une autre population de référence. Quel groupe est cité après « parmi » dans la question ?'], [100 * a / N, 'Tu as divisé par l\'effectif total. Le dénominateur est l\'effectif du groupe cité après « parmi » dans la question.'], [p, 'C\'est la part de ce groupe dans toute la population. Le dénominateur doit changer.'], [f / (f + h) * 100, 'Tu as comparé les deux pourcentages. Ils portent sur des groupes de tailles différentes : passe par les effectifs.'], [100 * (a + c) / N, 'C\'est la part de la population de référence dans l\'ensemble. Il reste à chercher, dans cette population, la part demandée.']],
            'Reconstitue les effectifs du tableau croisé, puis divise la case par l\'effectif du groupe cité après « parmi ».');
        }
        case 'Prévision et valeur observée': {
          const [a, b] = droite(s), x = an(q, /En (\d{4}), la valeur/) - an(q, /= 0\$ en (\d+)/), v = num((s.match(/observée est \$([^$]+)\$/) || [])[1]), y = a * x + b;
          return vals(q, o, [[100 * (v - y) / v, 'Relis l\'ordre de la soustraction dans la formule : quelle valeur vient en premier ?'], [100 * (y - v) / y, 'Tu as divisé par la prévision. La formule divise par la valeur observée.'], [y - v, 'C\'est l\'écart, dans l\'unité de $y$. On demande un écart relatif : divise par la valeur observée.'], [y, 'C\'est la prévision du modèle. Compare-la maintenant à la valeur observée.']], 'Calcule d\'abord la prévision, puis l\'écart « modèle moins observé », puis divise par la valeur observée.');
        }
        case 'Confronter le modèle à la réalité':
          return vals(q, o, [[20, 'Relis l\'ordre de la soustraction : la formule commence par la valeur du modèle.'], [-25, 'Tu as divisé par la prévision. La formule divise par la valeur observée.'], [25, 'Relis la formule : que soustrait-on, et par quelle valeur divise-t-on ?']]);
        case 'Reconstituer un tableau croisé': {
          const [N, n, k, p] = [...s.replace(/\\,/g, '').matchAll(/\$(\d+)(?:\\%)?\$/g)].map((m) => +m[1]), a = k * p / 100, c = k - a;
          return vals(q, o, [[100 * c / N, 'Tu as divisé par l\'effectif total. Le dénominateur est l\'effectif du groupe cité après « parmi » dans la question.'], [100 - p, 'La population de référence a changé : ce n\'est plus celle du pourcentage donné dans l\'énoncé.'], [100 * a / n, 'Tu as calculé la fréquence dans l\'autre groupe d\'âge ou de statut. Relis le groupe cité après « parmi ».'], [100 * k / N, 'C\'est la fréquence dans toute la population. On la cherche dans un seul groupe.'], [p, 'C\'est une donnée de l\'énoncé, avec une autre population de référence.']]);
        }
        case 'Tableau reconstitué':
          return vals(q, o, [[8, 'Tu as divisé par tous les habitants. « Parmi les non-sportifs » : seul ce groupe va au dénominateur.'], [40, 'C\'est une fréquence chez les sportifs. La question porte sur les non-sportifs : construis le tableau.'], [44, 'C\'est la part des moins de $30$ ans dans toute la commune. On la cherche chez les non-sportifs.']]);
        default: return [];
      }
    },

    familles_1TC2() {
      return { 1: P1, 2: P2, 3: P3, 4: P4 };
    }
  });

  // ------------------------------------------------------------------ Nouveaux types
  /** Tableaux croisés : l lignes, c colonnes ; g et h, les mêmes groupes dans une phrase */
  const CROIX = [
    { u: 'spectateurs', de: 'des spectateurs d\'un festival', l: ['Abonnés', 'Non abonnés'], c: ['Concert', 'Théâtre'], g: ['spectateurs abonnés', 'spectateurs non abonnés'], h: ['spectateurs de concert', 'spectateurs de théâtre'] },
    { u: 'voitures', de: 'des voitures d\'un parking', l: ['Électriques', 'Thermiques'], c: ['Récentes', 'Anciennes'], g: ['voitures électriques', 'voitures thermiques'], h: ['voitures récentes', 'voitures anciennes'] },
    { u: 'trajets', de: 'des trajets vers une usine', l: ['Moins de 5 km', '5 km ou plus'], c: ['Vélo', 'Voiture'], g: ['trajets de moins de 5 km', 'trajets de 5 km ou plus'], h: ['trajets à vélo', 'trajets en voiture'] },
    { u: 'séjours', de: 'des séjours dans un camping', l: ['Famille', 'Couple'], c: ['Tente', 'Mobil-home'], g: ['séjours en famille', 'séjours en couple'], h: ['séjours en tente', 'séjours en mobil-home'] },
    { u: 'pommes', de: 'des pommes d\'une coopérative', l: ['Verger nord', 'Verger sud'], c: ['Jus', 'Vente'], g: ['pommes du verger nord', 'pommes du verger sud'], h: ['pommes pour le jus', 'pommes pour la vente'] }
  ];
  /** Quatre effectifs tels que les neuf nombres du tableau soient tous différents */
  const effectifs = () => cherche(() => { const [a, b, c, d] = [rnd(12, 48), rnd(12, 48), rnd(12, 48), rnd(12, 48)]; return [[a, b, a + b], [c, d, c + d], [a + c, b + d, a + b + c + d]]; }, (M) => new Set(M.flat()).size === 9);
  const croise = (K, M) => tableau([['', ...K.c, 'Total'], ...M.map((l, i) => [K.l[i] || 'Total', ...l.map((v) => (typeof v === 'number' ? `$${nb(v)}$` : v))])]);

  /** Nuage de points : axes [début, fin, pas], points, tracés en plus */
  const nuage = ({ x, y, nx, ny, P }) => {
    const X = (v) => 250 * (v - x[0]) / (x[1] - x[0]), Y = (v) => 170 - 160 * (v - y[0]) / (y[1] - y[0]);
    let d = '';
    for (let v = x[0]; v <= x[1] + 1e-9; v += x[2]) d += L(X(v), 170, X(v), 10, { c: C.gris, w: 0.6 }) + T(X(v), 188, txt(R(v)), { t: 13 });
    for (let v = y[0]; v <= y[1] + 1e-9; v += y[2]) d += L(0, Y(v), 250, Y(v), { c: C.gris, w: 0.6 }) + T(-7, Y(v) + 5, txt(R(v)), { a: 'end', t: 13 });
    return fig(`Nuage de points. En abscisse : ${nx}, de ${x[2]} en ${x[2]} à partir de ${x[0]} ; en ordonnée : ${ny}, de ${y[2]} en ${y[2]} à partir de ${y[0]}. Points : ${P.map((p) => `(${txt(p[0])} ; ${txt(p[1])})`).join(', ')}.`,
      d + L(0, 170, 250, 170) + L(0, 170, 0, 10) + P.map((p) => point([X(p[0]), Y(p[1])], C.rouge)).join('') + T(250, 208, nx, { a: 'end', t: 13 }) + T(-4, -4, ny, { a: 'start', t: 13 }));
  };
  /** Part de la dispersion expliquée par une droite, puis par x -> (x - m)² */
  const r2 = (P, f = (v) => v) => { const Q = P.map((p) => [f(p[0]), p[1]]), [mx, my] = moy(Q), c = som(Q.map((p) => (p[0] - mx) * (p[1] - my))), a = som(Q.map((p) => (p[0] - mx) ** 2)), b = som(Q.map((p) => (p[1] - my) ** 2)); return c * c / (a * b || 1); };
  const FORMES = [
    { f: 'monte', x: ['surface peinte (m²)', 10], y: ['peinture (L)', 1] }, { f: 'monte', x: ['distance à vélo (km)', 1], y: ['durée (min)', 5] }, { f: 'monte', x: ['profondeur (m)', 5], y: ['pression en plus (N/cm²)', 5] },
    { f: 'descend', x: ['âge d\'un vélo (ans)', 1], y: ['prix de revente (€)', 50] }, { f: 'descend', x: ['prix d\'un melon (€)', 0.5], y: ['melons vendus par jour', 10] }, { f: 'descend', x: ['durée d\'usage (h)', 1], y: ['charge de la batterie (%)', 10] },
    { f: 'bosse', x: ['engrais (g par plante)', 1], y: ['récolte (kg)', 1] }, { f: 'creux', x: ['vitesse (km/h)', 10], y: ['consommation (L aux 100 km)', 1] }, { f: 'bosse', x: ['prix d\'entrée (€)', 2], y: ['recette (centaines d\'euros)', 5] },
    { f: 'rien', x: ['numéro du maillot', 2], y: ['buts marqués', 2] }, { f: 'rien', x: ['jour de naissance', 3], y: ['note sur 20', 2] }, { f: 'rien', x: ['numéro de la maison', 10], y: ['âge de l\'habitant (ans)', 10] }
  ];

  const P1 = [
    () => { // quel quotient ?
      const K = pick(CROIX), M = effectifs(), i = rnd(0, 1), j = rnd(0, 1), k = rnd(0, 2), n = M[i][j], N = M[2][2], g = K.g[i], h = K.h[j];
      const F = { l: [n, M[i][2]], c: [n, M[2][j]], t: [n, N], m: [M[2][j], N] }, w = (e) => `$\\dfrac{${F[e][0]}}{${F[e][1]}}$`, bon = ['l', 'c', 'm'][k];
      const quoi = [`la part des ${h} parmi les ${g}`, `la part des ${g} parmi les ${h}`, `la part des ${h} dans l'ensemble des ${K.u}`][k], ref = [g, h, K.u][k];
      const dit = { l: `Au dénominateur, tu as mis l'effectif des ${g}. Est-ce la population de référence de la question ?`, c: `Au dénominateur, tu as mis l'effectif des ${h}. Est-ce la population de référence de la question ?`, t: k === 2 ? `Au numérateur, tu as mis une seule case. Où compte-t-on **tous** les ${h} ?`.replace(/\*\*/g, '') : `Tu as divisé par l'effectif total. Le mot « parmi » limite la population à un seul groupe.`, m: `C'est la part des ${h} dans tout le tableau. Le mot « parmi » limite la population à un seul groupe.` };
      return qcm({
        title: 'Choisir le bon quotient', skill: 'Trouver la population de référence d\'une fréquence',
        statement: `Voici la répartition ${K.de}.\n\n${croise(K, M)}\n\nQuel quotient donne **${quoi}** ?`,
        bon: w(bon), faux: melange(['l', 'c', 't', 'm'].filter((e) => e !== bon)).map((e) => [w(e), dit[e]]),
        hint1: 'Quel groupe regarde-t-on ? Son effectif va au dénominateur.', hint2: `La population de référence est formée des ${ref} : cherche leur total dans le tableau.`,
        solution: `La population de référence est formée des ${ref} : il y en a $${F[bon][1]}$.\n\nOn y compte $${F[bon][0]}$ ${h === ref ? g : h}. Le quotient est ${w(bon)}.`
      });
    },
    () => { // une case à retrouver
      const K = pick(CROIX), M = effectifs(), k = rnd(0, 2), i = rnd(0, 1), j = rnd(0, 1), V = M.map((l) => l.slice());
      const ou = k === 2 ? [i, 2] : [i, j]; V[ou[0]][ou[1]] = '$x$';
      V[k === 0 ? i : k === 1 ? 1 - i : i][k === 0 ? 1 - j : j] = '';
      const [t, u, sens] = k === 0 ? [M[2][j], M[1 - i][j], 'colonne'] : k === 1 ? [M[i][2], M[i][1 - j], 'ligne'] : [M[2][2], M[1 - i][2], 'colonne'], r = t - u, nom = sens === 'ligne' ? K.l[i] : k === 2 ? 'Total' : K.c[j];
      return exo({
        title: 'Compléter une case d\'un tableau croisé', skill: 'Utiliser les totaux d\'un tableau croisé',
        statement: `Voici la répartition ${K.de}. Une case est vide, une autre contient $x$.\n\n${croise(K, V)}\n\nQuel nombre faut-il écrire à la place de $x$ ?`, answer: String(r),
        hint1: 'Cherche une ligne ou une colonne où il ne manque que ce nombre.', hint2: `Regarde la ${sens} « ${nom} » : son total est $${t}$.`,
        solution: `Dans la ${sens} « ${nom} », il ne manque que ce nombre. Le total est $${t}$, donc $${t} - ${u} = ${r}$.\n\nOn peut contrôler : $${r} + ${u} = ${t}$.`,
        fautes: [{ a: String(t + u), m: 'Tu as additionné le total et une case. Un total contient déjà toutes les cases de sa ligne ou de sa colonne.' }, { a: String(t), m: `C'est le total de la ${sens} « ${nom} ». Retire ce qui est déjà compté.` },
          ...(k === 2 ? [{ a: String(M[i][V[i][0] === '' ? 1 : 0]), m: 'C\'est une seule case de la ligne. On cherche le total de cette ligne.' }] : [])]
      });
    },
    () => { // forme d'un nuage
      const f = pick(['monte', 'descend', 'courbe', 'rien']), F = pick(FORMES.filter((e) => (f === 'courbe' ? /bosse|creux/ : new RegExp(f)).test(e.f)));
      const P = cherche(() => [1, 2, 3, 4, 5, 6, 7, 8, 9].map((x) => { const b = (rnd(-6, 6)) / 10, y = { monte: 0.9 * x + 0.5, descend: 9.7 - 0.9 * x, bosse: 9 - 0.45 * (x - 5) ** 2, creux: 3 + 0.35 * (x - 5) ** 2 }[F.f]; return [x, f === 'rien' ? rnd(10, 95) / 10 : R(y + b, 1)]; }),
        (l) => l.every((p) => p[1] >= 0.4 && p[1] <= 9.8) && (f === 'rien' ? r2(l) < 0.08 && r2(l, (v) => (v - 5) ** 2) < 0.12 : f === 'courbe' ? r2(l) < 0.05 && r2(l, (v) => (v - 5) ** 2) > 0.85 : r2(l) > 0.92)).map(([x, y]) => [R(x * F.x[1]), F.y[1] >= 10 ? Math.round(y * F.y[1]) : F.f === 'rien' ? Math.round(y * F.y[1]) : R(y * F.y[1], 1)]);
      const W = { monte: 'Une droite qui monte résume bien ce nuage.', descend: 'Une droite qui descend résume bien ce nuage.', courbe: 'Les points suivent une courbe : une droite ne convient pas.', rien: 'Les points sont dispersés : ni droite ni courbe ne se dégage.' };
      const M = { monte: 'Suis les points de gauche à droite : leur hauteur augmente-t-elle régulièrement, du premier au dernier ?', descend: 'Suis les points de gauche à droite : leur hauteur diminue-t-elle régulièrement, du premier au dernier ?', courbe: 'Pose une règle sur la figure, puis suis les points de gauche à droite : dessinent-ils vraiment une courbe régulière ?', rien: 'Suis les points de gauche à droite : leurs hauteurs changent-elles vraiment au hasard ?' };
      return qcm({
        title: 'Décrire un nuage de points', skill: 'Reconnaître si un ajustement affine convient', statement: `Que montre ce nuage de points ?${nuage({ x: [0, 10 * F.x[1], 2 * F.x[1]], y: [0, 10 * F.y[1], 2 * F.y[1]], nx: F.x[0], ny: F.y[0], P })}`,
        bon: W[f], faux: melange(Object.keys(W).filter((e) => e !== f)).map((e) => [W[e], M[e]]),
        hint1: 'Suis les points de gauche à droite. Que fait leur hauteur ?', hint2: 'Imagine une règle posée au milieu des points : passe-t-elle près de tous ?',
        solution: { monte: 'De gauche à droite, les points montent, presque alignés. Une droite de coefficient directeur positif passe près de tous.', descend: 'De gauche à droite, les points descendent, presque alignés. Une droite de coefficient directeur négatif passe près de tous.', bosse: 'Les points montent, puis redescendent : ils suivent une courbe. Une droite passerait loin de beaucoup d\'entre eux.', creux: 'Les points descendent, puis remontent : ils suivent une courbe. Une droite passerait loin de beaucoup d\'entre eux.', rien: 'Des points voisins ont des hauteurs très différentes, sans régularité. Connaître $x$ n\'aide pas à prévoir $y$.' }[F.f]
      });
    }
  ];

  const ENQUETES = [['Régime', ['demi-pensionnaire', 'externe'], 'Venue', ['bus', 'vélo'], 'les demi-pensionnaires', 'les externes', 'viennent en bus', 'viennent à vélo', 'élève'],
    ['Taille', ['petit', 'grand'], 'Pelage', ['noir', 'roux'], 'les petits chiens', 'les grands chiens', 'ont le pelage noir', 'ont le pelage roux', 'chien'],
    ['Visite', ['courte', 'longue'], 'Avis', ['satisfait', 'déçu'], 'les clients des visites courtes', 'les clients des visites longues', 'sont satisfaits', 'sont déçus', 'client']];
  const DUELS = [
    ['Deux auto-écoles comparent leurs résultats à l\'examen.', ['Volant bleu', 'Route 21'], 'candidats reçus', 'candidats', [50, 80]], ['Deux ateliers fabriquent la même lampe.', ['L\'atelier Nord', 'L\'atelier Sud'], 'lampes sans défaut', 'lampes contrôlées', [80, 98]],
    ['On sème des graines de deux marques.', ['Vertige', 'Potager'], 'graines germées', 'graines semées', [70, 95]], ['On observe deux lignes de bus.', ['Ligne 4', 'Ligne 9'], 'bus à l\'heure', 'bus observés', [65, 95]]];
  const CAUSES = [
    ['Dans une école primaire, les élèves qui ont les plus grands pieds lisent le mieux.', ['L\'âge des élèves', 'les élèves plus âgés ont de plus grands pieds et lisent depuis plus longtemps'], ['La marque des chaussures', 'Le nombre de livres à la maison', 'La taille des parents'], 'la taille des pieds', 'le niveau en lecture', '021'],
    ['Les jours où l\'on vend beaucoup de lunettes de soleil, il y a plus de coups de soleil.', ['La durée d\'ensoleillement', 'un grand soleil fait acheter des lunettes et brûle la peau'], ['Le prix des lunettes', 'La crème solaire utilisée', 'Le nombre d\'opticiens'], 'les ventes de lunettes', 'les coups de soleil', '121'],
    ['Les communes qui ont le plus de médecins ont aussi le plus de boulangeries.', ['Le nombre d\'habitants', 'plus il y a d\'habitants, plus il faut de médecins et de boulangeries'], ['Le prix du pain', 'La durée des études de médecine', 'La qualité de la farine'], 'le nombre de boulangeries', 'le nombre de médecins', '121'],
    ['Dans un parc, plus on voit de parapluies ouverts, moins on voit de cyclistes.', ['La pluie', 'quand il pleut, on ouvre son parapluie et on laisse son vélo à la maison'], ['Le prix des vélos', 'La taille des parapluies', 'La largeur des allées'], 'le nombre de cyclistes', 'le nombre de parapluies ouverts', '101'],
    ['Les clients qui achètent le plus de pâtes achètent aussi le plus de lait.', ['Le nombre de personnes à nourrir', 'une famille nombreuse achète plus de pâtes et plus de lait'], ['Le prix des pâtes', 'La marque du lait', 'La forme des pâtes'], 'les achats de pâtes', 'les achats de lait', '121'],
    ['Dans une entreprise, les salariés qui ont le plus de cheveux gris gagnent en moyenne plus.', ['L\'âge des salariés', 'avec l\'âge, les cheveux grisonnent et l\'expérience fait monter le salaire'], ['Le prix d\'une coloration', 'La durée du trajet', 'Le nombre de fenêtres du bureau'], 'la couleur des cheveux', 'le salaire', '100'],
    ['Les semaines où l\'on mange le plus de soupe, il y a plus de rhumes.', ['Le froid de l\'hiver', 'en hiver, on mange plus de soupe et les rhumes circulent davantage'], ['Le prix des légumes', 'Le nombre de pharmacies', 'La taille des bols'], 'la quantité de soupe mangée', 'le nombre de rhumes', '101'],
    ['Les jours où une station de ski vend le plus de chocolats chauds, il y a plus de chutes.', ['Le nombre de skieurs', 'plus il y a de monde, plus on vend de chocolats et plus on compte de chutes'], ['Le prix du chocolat', 'La longueur des skis', 'La hauteur des sapins'], 'les ventes de chocolat', 'le nombre de chutes', '120'],
    ['Dans une station balnéaire, plus on vend de maillots de bain, plus la commune consomme d\'eau.', ['Le nombre de vacanciers', 'les vacanciers achètent des maillots et utilisent l\'eau de la commune'], ['La marque des maillots', 'Le prix des maillots', 'Le débit des douches de plage'], 'les ventes de maillots', 'la consommation d\'eau', '112'],
    ['Dans une bibliothèque, les livres les plus lourds sont aussi les plus longs à lire.', ['Le nombre de pages', 'plus il y a de pages, plus le livre est lourd et long à lire'], ['Le prix du livre', 'Le poids du papier', 'La vitesse de lecture'], 'le poids du livre', 'la durée de lecture', '012'],
    ['Les mois où un magasin vend le plus de ventilateurs, il vend aussi le plus de glaces.', ['La température', 'quand il fait chaud, on achète des ventilateurs et des glaces'], ['Le prix des glaces', 'Le prix de l\'électricité', 'Le parfum des glaces'], 'les ventes de ventilateurs', 'les ventes de glaces', '212'],
    ['Les soirs où un stade vend le plus de sandwichs, les bus de la ville sont plus pleins.', ['Le nombre de spectateurs', 'plus il y a de spectateurs, plus on vend de sandwichs et plus les bus se remplissent'], ['Le prix des sandwichs', 'La taille des bus', 'Le nombre de vendeurs'], 'les ventes de sandwichs', 'le remplissage des bus', '121'],
    ['Les logements qui ont le plus de prises électriques sont aussi les plus longs à nettoyer.', ['La surface du logement', 'un grand logement a plus de prises et demande plus de ménage'], ['Le prix de l\'électricité', 'La puissance de l\'aspirateur', 'Le nombre de tapis'], 'le nombre de prises', 'la durée du ménage', '022'],
    ['Dans une région, les mois où l\'on vend le plus de glaces, on compte aussi le plus de piqûres de guêpes.', ['La chaleur de l\'été', 'quand il fait chaud, on achète des glaces et les guêpes sont nombreuses'], ['Le prix des glaces', 'Le nombre de pharmacies', 'La taille des cornets'], 'les ventes de glaces', 'le nombre de piqûres', '101'],
    ['Les jours où un parking de plage est le plus rempli, les sauveteurs interviennent le plus souvent.', ['Le nombre de baigneurs', 'plus il y a de monde à la plage, plus le parking se remplit et plus il y a d\'interventions'], ['Le prix du parking', 'La largeur des places', 'L\'âge des sauveteurs'], 'le remplissage du parking', 'le nombre d\'interventions', '110'],
    ['Les régions où nichent le plus de cigognes sont aussi celles où naissent le plus de bébés.', ['La superficie de la région', 'une région étendue accueille plus de nids et compte souvent plus d\'habitants'], ['Le prix des poussettes', 'La taille des nids', 'La hauteur des cheminées'], 'le nombre de cigognes', 'le nombre de naissances', '011'],
    ['Plus il y a de pompiers sur un incendie, plus les dégâts constatés sont importants.', ['L\'ampleur de l\'incendie', 'un grand incendie mobilise plus de pompiers et détruit davantage'], ['Le nombre de journalistes sur place', 'L\'âge des pompiers', 'Le prix des uniformes'], 'le nombre de pompiers', 'l\'importance des dégâts', '000'],
    ['Les jours où une gare vend le plus de journaux, on y trouve aussi le plus d\'objets perdus.', ['Le nombre de voyageurs', 'plus il y a de voyageurs, plus on vend de journaux et plus on oublie d\'objets'], ['Le prix des journaux', 'La hauteur du hall', 'La taille des bagages'], 'les ventes de journaux', 'le nombre d\'objets perdus', '102'],
    ['Les villes qui ont le plus de feux tricolores ont aussi le plus de coiffeurs.', ['La taille de la population', 'une ville très peuplée a plus de carrefours et plus de clients à coiffer'], ['Le prix d\'une coupe', 'La durée du feu rouge', 'La longueur des cheveux'], 'le nombre de feux tricolores', 'le nombre de coiffeurs', '202'],
    ['Dans une forêt, les arbres qui portent le plus de nids ont aussi le tronc le plus épais.', ['L\'ancienneté des arbres', 'un vieil arbre a un tronc épais et beaucoup de branches où nicher'], ['Le prix du bois', 'La longueur des sentiers', 'Le nombre d\'oiseaux dans la région'], 'le nombre de nids', 'l\'épaisseur du tronc', '001'],
    ['Les adultes qui portent des lunettes pour lire sont plus souvent grands-parents que les autres.', ['L\'âge', 'en vieillissant, on voit moins bien de près et on a plus souvent des petits-enfants'], ['Le prix des montures', 'La taille des lettres imprimées', 'Le nombre de livres lus'], 'le port de lunettes', 'le fait d\'être grand-parent', '111'],
    ['Dans un immeuble, les appartements qui reçoivent le plus de courrier produisent aussi le plus de déchets.', ['Le nombre d\'occupants', 'plus on est nombreux, plus on reçoit de lettres et plus on jette'], ['La taille de la boîte aux lettres', 'Le prix du timbre', 'Le poids des emballages'], 'la quantité de courrier', 'la quantité de déchets', '012'],
    ['Les jours où un musée vend le plus de cartes postales, l\'attente au vestiaire est la plus longue.', ['Le nombre de visiteurs', 'plus il y a de visiteurs, plus on vend de cartes et plus on attend'], ['Le prix des cartes postales', 'La taille des tableaux', 'Le nombre de cintres'], 'les ventes de cartes postales', 'la durée d\'attente', '102'],
    ['Les soirs où les grillons chantent le plus, les terrasses des cafés sont les plus remplies.', ['La température de l\'air', 'par temps chaud, les grillons chantent davantage et on s\'installe dehors'], ['Le prix du café', 'La forme des tables', 'La hauteur de l\'herbe'], 'le chant des grillons', 'le nombre de clients en terrasse', '201'],
    ['Les semaines où l\'on vend le plus de gants, les batteries de voiture tombent le plus en panne.', ['Le froid', 'quand il gèle, on achète des gants et les batteries s\'affaiblissent'], ['La matière des gants', 'L\'âge des batteries', 'Le nombre de garagistes'], 'les ventes de gants', 'les pannes de batterie', '120'],
    ['Les mois où l\'on allume le plus ses lampes, les arbres ont le moins de feuilles.', ['La saison', 'en hiver, les jours sont courts et les arbres ont perdu leurs feuilles'], ['Le prix des ampoules', 'L\'âge des arbres', 'La forme des lampes'], 'l\'utilisation des lampes', 'la quantité de feuilles', '120'],
    ['Les enfants qui ont perdu le plus de dents de lait connaissent aussi le plus de tables de multiplication.', ['L\'âge des enfants', 'en grandissant, on perd ses dents de lait et on apprend ses tables'], ['Le nombre d\'heures de calcul à l\'école', 'Le prix du dentifrice', 'Le nombre de dentistes'], 'le nombre de dents perdues', 'le nombre de tables connues', '200'],
    ['Les pays où l\'on mange le plus de chocolat par habitant ont souvent reçu le plus de prix Nobel par habitant.', ['La richesse du pays', 'un pays riche achète plus de chocolat et finance mieux la recherche'], ['Le goût du chocolat', 'La date de remise des prix', 'La longueur des tablettes'], 'la consommation de chocolat', 'le nombre de prix Nobel', '100'],
    ['Les jours où un magasin vend le plus de charbon de bois, il vend aussi le plus de crème solaire.', ['Le beau temps', 'quand il fait beau, on fait des grillades et on se protège du soleil'], ['Le prix du charbon de bois', 'La marque de la crème', 'La largeur des rayons'], 'les ventes de charbon de bois', 'les ventes de crème solaire', '120'],
    ['Les communes où l\'on vend le plus de tondeuses sont aussi celles où l\'on compte le plus de chiens.', ['Le nombre de maisons avec jardin', 'un jardin se tond et donne de la place pour un chien'], ['Le prix des tondeuses', 'Le bruit des tondeuses', 'Le prix des croquettes'], 'les ventes de tondeuses', 'le nombre de chiens', '112'],
    ['Les jours où un restaurant casse le plus d\'assiettes, il sert aussi le plus de desserts.', ['Le nombre de clients', 'plus il y a de clients, plus on manipule d\'assiettes et plus on sert de desserts'], ['Le prix des assiettes', 'La recette des desserts', 'La solidité des assiettes'], 'le nombre d\'assiettes cassées', 'le nombre de desserts servis', '021'],
    ['Dans le train, plus un voyageur a lu de pages, plus son billet coûtait cher.', ['La longueur du trajet', 'un long trajet laisse le temps de lire et coûte plus cher'], ['Le prix du livre', 'La taille des lettres du livre', 'L\'heure de départ'], 'le nombre de pages lues', 'le prix du billet', '012'],
    ['Les années où les vendanges ont commencé le plus tôt, les piscines ont vendu le plus d\'entrées.', ['La chaleur du printemps et de l\'été', 'quand il fait chaud, le raisin mûrit plus vite et on va se baigner'], ['Le nombre de tonneaux', 'Le prix de l\'entrée à la piscine', 'La taille des bassins'], 'la date des vendanges', 'les entrées à la piscine', '022'],
    ['Chez des randonneurs, ceux qui ont bu le plus d\'eau ont aussi le plus d\'ampoules aux pieds.', ['La distance parcourue', 'plus on marche longtemps, plus on boit et plus les pieds s\'abîment'], ['La taille de la gourde', 'Le prix de la gourde', 'La qualité des chaussettes'], 'la quantité d\'eau bue', 'le nombre d\'ampoules', '102'],
    ['Plus un quartier compte de cafés, plus on y signale de vols de vélos.', ['Le nombre de passants', 'un quartier fréquenté attire les cafés, les vélos garés et les voleurs'], ['Le prix du café', 'La solidité des antivols', 'Le nombre de tables en terrasse'], 'le nombre de cafés', 'le nombre de vols de vélos', '120'],
    ['Les jours où une autoroute reçoit le plus d\'appels de dépannage, ses stations vendent le plus de boissons.', ['Le nombre de véhicules', 'plus il y a de voitures, plus il y a de pannes et plus on s\'arrête pour boire'], ['L\'âge des voitures', 'Le prix des boissons', 'La largeur des panneaux'], 'le nombre d\'appels', 'les ventes de boissons', '120']
  ];
  /** Constats où la première grandeur agit directement sur la seconde : pas de cause cachée à chercher */
  const DIRECTS = [
    ['Sur une même route, les voitures qui roulent le plus vite ont la plus longue distance de freinage.', 'la vitesse', 'la distance de freinage'],
    ['Les jours où il fait le plus froid, le chauffage d\'un gymnase consomme le plus d\'énergie.', 'la température extérieure', 'la consommation du chauffage'],
    ['Pour un même camion, plus le chargement est lourd, plus il faut de carburant.', 'la masse du chargement', 'la consommation de carburant'],
    ['Les téléphones dont l\'écran reste allumé le plus longtemps se déchargent le plus vite.', 'la durée d\'allumage de l\'écran', 'la décharge de la batterie'],
    ['Sur un même feu, plus une casserole contient d\'eau, plus elle met de temps à bouillir.', 'la quantité d\'eau', 'le temps nécessaire pour bouillir'],
    ['À volume égal, les boissons qui contiennent le plus de sucre apportent le plus de calories.', 'la quantité de sucre', 'le nombre de calories'],
    ['Les nuits où une enseigne reste éclairée le plus longtemps, elle consomme le plus d\'électricité.', 'la durée d\'éclairage', 'la consommation d\'électricité'],
    ['Plus on accroche une masse lourde à un ressort, plus il s\'allonge.', 'la masse accrochée', 'l\'allongement du ressort'],
    ['Plus on monte le son d\'une enceinte, plus on l\'entend de loin.', 'le réglage du son', 'la distance à laquelle on entend l\'enceinte'],
    ['Pendant l\'effort, plus un cycliste pédale fort, plus son cœur bat vite.', 'l\'intensité de l\'effort', 'le rythme du cœur']
  ];

  const P2 = [
    () => { // compter dans une liste
      const [t1, A, t2, B, a0, a1, b0, b1, un] = pick(ENQUETES), D = cherche(() => Array.from({ length: pick([9, 10, 11]) }, () => [rnd(0, 1), rnd(0, 1)]), (l) => { const n = l.filter((p) => !p[0]).length, m = l.filter((p) => !p[1]).length, k = l.filter((p) => !p[0] && !p[1]).length; return [n, l.length - n].some((v) => v === 4 || v === 5) && k > 0 && k < Math.min(n, m) && n - k < l.length - m; });
      const taille = (v) => D.filter((p) => p[0] === v).length, i = pick([0, 1].filter((v) => [4, 5].includes(taille(v)))), j = rnd(0, 1), n = taille(i), k = D.filter((p) => p[0] === i && p[1] === j).length, m = D.filter((p) => p[1] === j).length, r = 100 * k / n, bon = String(r);
      const F = [[100 * k / D.length, 'Tu as divisé par le nombre total de lignes. « Parmi » limite la population à un seul groupe.'], [100 * k / m, 'Tu as divisé par l\'effectif de l\'autre caractère. Compte plutôt le groupe cité après « parmi ».'], [k, 'C\'est un effectif. On demande un pourcentage : divise par l\'effectif du groupe.'], [100 - r, 'Relis la dernière colonne de la liste : as-tu compté les bonnes lignes ?']].filter(([v]) => Math.abs(v - r) > 0.01);
      return exo({
        title: 'D\'une liste à un tableau croisé', skill: 'Dresser un tableau croisé à partir de données brutes',
        statement: `Une petite enquête a donné ces résultats, avec une ligne par ${un}.\n\n${tableau([['N°', t1, t2], ...D.map((p, x) => [`$${x + 1}$`, A[p[0]], B[p[1]]])])}\n\nParmi **${[a0, a1][i]}**, quel est le pourcentage de ceux qui **${[b0, b1][j]}** ?${PART}`, answer: bon,
        hint1: 'Compte d\'abord combien de lignes concernent le groupe cité après « parmi ».', hint2: `Il y a $${n}$ lignes « ${A[i]} ». Dans ces lignes seulement, compte les « ${B[j]} ».`,
        solution: `On range les ${un}s dans un tableau croisé.\n\n${tableau([['', maj(B[0]), maj(B[1]), 'Total'], ...[0, 1].map((u) => [maj(A[u]), ...[0, 1].map((w) => `$${D.filter((p) => p[0] === u && p[1] === w).length}$`), `$${taille(u)}$`])])}\n\nLe groupe de référence compte $${n}$ ${un}s, dont $${k}$ « ${B[j]} » : $\\dfrac{${k}}{${n}} = ${nb(r / 100)}$, soit $${pc(r)}$. Dans cette enquête, $${pc(r)}$ d'entre eux ${[b0, b1][j]}.`,
        fautes: F.map(([v, m2]) => ({ a: [rep(R(v, 1)), rep(R(v, 0))].filter((x) => x !== bon), m: m2 })).filter((f) => f.a.length)
      });
    },
    () => { // filtrer un fichier : ET, OU, NON
      const [de, un, x, unite, s, lo, hi, y, V] = pick([['d\'inscrits à un club', 'inscrit', 'Âge', '', 18, 13, 25, 'Sport', ['judo', 'danse']], ['de locations de vélos', 'location', 'Durée', ' (min)', 45, 15, 80, 'Vélo', ['électrique', 'classique']], ['de logements de vacances', 'logement', 'Prix', ' (€)', 80, 45, 120, 'Type', ['studio', 'maison']]]);
      const op = pick(['ET', 'OU', 'ET NON']), sup = pick([true, false]), k = rnd(0, 1), A = (p) => (sup ? p[0] >= s : p[0] < s), B = (p) => p[1] === k, garde = (p) => (op === 'ET' ? A(p) && B(p) : op === 'OU' ? A(p) || B(p) : A(p) && !B(p));
      const compte = (l) => { const n = l.length, a = l.filter(A).length, b = l.filter(B).length, c = l.filter((p) => A(p) && B(p)).length; return { n, a, b, c, r: op === 'ET' ? [c, a + b - c, a, b] : op === 'OU' ? [a + b - c, c, a + b, a + b - 2 * c] : [a - c, c, a, n - b, n - c] }; };
      const D = cherche(() => Array.from({ length: pick([8, 9, 10]) }, () => [rnd(lo, hi), rnd(0, 1)]), (l) => { const { n, a, b, c, r } = compte(l); return c > 0 && a > c && b > c && a + b - c < n && new Set(r).size === r.length; });
      const { r } = compte(D), rangs = (f) => liste(D.map((p, i) => (f(p) ? `$${i + 1}$` : '')).filter(Boolean)), c1 = `${x} $${sup ? '\\geq' : '<'} ${s}$`, c2 = `${y} = ${V[k]}`;
      const M = { ET: ['Tu as gardé les lignes qui vérifient au moins une condition. Quel mot relie les deux conditions ?', 'Tu as compté les lignes qui vérifient la première condition. Que demande la seconde ?', 'Tu as compté les lignes qui vérifient la seconde condition. Que demande la première ?'], OU: ['Tu as gardé seulement les lignes qui vérifient les deux conditions à la fois. Quel mot relie les deux conditions ?', 'Tu as additionné les deux comptes. Certaines lignes vérifient les deux conditions : elles ont été comptées deux fois.', 'Tu as retiré les lignes qui vérifient les deux conditions. Avec OU, une telle ligne est gardée aussi.'], 'ET NON': ['Tu as gardé les lignes où la seconde condition est vraie. Que change le mot NON ?', 'Tu as compté les lignes qui vérifient la première condition. Tiens compte aussi de la seconde.', 'Tu as tenu compte de NON, mais pas de la première condition.', 'NON ne porte que sur la seconde condition. La première doit rester vraie.'] }[op];
      return exo({
        title: 'Filtrer un fichier avec ET, OU, NON', skill: 'Repérer les individus qui répondent à des critères',
        statement: `Voici un fichier ${de}, avec une ligne par ${un}.\n\n${tableau([['N°', x + unite, y], ...D.map((p, i) => [`$${i + 1}$`, `$${p[0]}$`, V[p[1]]])])}\n\nUn tableur garde les lignes telles que :\n\n**${c1} ${op} ${op === 'ET NON' ? `(${c2})` : c2}**\n\nCombien de lignes garde-t-il ?`, answer: String(r[0]),
        hint1: 'Traite une condition à la fois : note les numéros des lignes qui la vérifient.', hint2: { ET: 'ET : les deux conditions sont vraies sur la même ligne.', OU: 'OU : au moins une des deux conditions est vraie. Une ligne ne compte qu\'une fois.', 'ET NON': 'NON renverse la condition qui suit : on veut qu\'elle soit fausse.' }[op],
        solution: `« ${c1} » est vrai aux lignes ${rangs(A)}.\n\n« ${c2} » est ${op === 'ET NON' ? 'faux' : 'vrai'} aux lignes ${rangs(op === 'ET NON' ? (p) => !B(p) : B)}.\n\nOn garde les lignes présentes dans ${op === 'OU' ? 'au moins une des deux listes, comptées une seule fois' : 'les deux listes'}, donc $${r[0]}$ ${r[0] > 1 ? 'lignes' : 'ligne'} : ${rangs(garde)}.`,
        fautes: M.map((m, i) => ({ a: String(r[i + 1]), m }))
      });
    },
    () => { // deux groupes, deux tailles
      const [intro, noms, ok, tous, [lo, hi]] = pick(DUELS), [n1, n2, p1, p2] = cherche(() => [pick([150, 200, 250, 300, 400]), pick([50, 60, 80, 120, 140]), rnd(lo, hi), rnd(lo, hi)], ([a, b, p, q]) => Number.isInteger(a * p / 100) && Number.isInteger(b * q / 100) && a * p > b * q && q - p >= 3 && q - p <= 20 && a * p / 100 - b * q / 100 !== q - p);
      const k1 = n1 * p1 / 100, k2 = n2 * p2 / 100, E = pick([[noms[0], noms[1]], [noms[1], noms[0]]]), l = melange([[E[0], k1, n1], [E[1], k2, n2]]);
      return exo({
        title: 'Comparer deux groupes de tailles différentes', skill: 'Comparer des fréquences plutôt que des effectifs',
        statement: `${intro}\n\n${tableau([['', maj(ok), maj(tous)], ...l.map((t) => [t[0], `$${t[1]}$`, `$${t[2]}$`])])}\n\nCalculer le pourcentage de ${ok} pour chaque ligne du tableau. De combien de **points** le plus grand pourcentage dépasse-t-il l'autre ?`, answer: String(p2 - p1),
        hint1: 'On ne compare pas les effectifs : les deux groupes n\'ont pas la même taille.', hint2: `Pour la première ligne, calcule $${l[0][1]} \\div ${l[0][2]}$.`,
        solution: `${l.map((t) => `${t[0]} : $\\dfrac{${t[1]}}{${t[2]}} = ${nb(R(t[1] / t[2]))}$, soit $${pc(100 * t[1] / t[2])}$.`).join('\n\n')}\n\nL'écart est de $${p2} - ${p1} = ${p2 - p1}$ points, en faveur de « ${E[1]} ». Pourtant, c'est l'autre groupe qui a le plus grand nombre de ${ok}.`,
        fautes: [{ a: String(k1 - k2), m: `C'est la différence des nombres de ${ok}. Les groupes n'ont pas la même taille : calcule d'abord deux pourcentages.` }, { a: rep(R(100 * (p2 - p1) / p1, 1)), m: 'Tu as calculé un taux d\'évolution. Entre deux pourcentages, un écart en points est une simple différence.' }, { a: [String(p1), String(p2)], m: 'C\'est l\'un des deux pourcentages. On demande l\'écart entre les deux.' }].filter((f) => ![].concat(f.a).includes(String(p2 - p1)))
      });
    },
    () => { // la troisième variable : la nommer, savoir la garder identique, ou repérer s'il y en a une
      const base = { title: 'Corrélation : chercher la cause cachée', skill: 'Distinguer corrélation et causalité' }, forme = pick(['nommer', 'nommer', 'fixer', 'fixer', 'directe', 'cachee']);
      if (forme === 'directe' || forme === 'cachee') {
        const directe = forme === 'directe', D = tire(DIRECTS, directe ? 1 : 3), K = tire(CAUSES, directe ? 3 : 1), agir = (x, y) => `Imagine qu'on change seulement ${x}, sans toucher au reste. Est-ce que cela changerait ${y} ?`;
        const [c, [cause, pourquoi]] = K[0];
        return qcm({
          ...base, statement: directe ? 'Dans chaque constat, deux grandeurs varient ensemble.\n\nDans quel constat l\'une des deux grandeurs agit-elle **directement** sur l\'autre ?' : 'Dans chaque constat, deux grandeurs varient ensemble.\n\nQuel constat s\'explique plutôt par une **troisième grandeur**, qui agit sur les deux autres ?',
          bon: directe ? D[0][0] : c, faux: directe ? K.map(([t, , , x, y]) => [t, agir(x, y)]) : D.map(([t, x, y]) => [t, agir(x, y)]),
          hint1: 'Pour chaque constat, nomme les deux grandeurs qui varient ensemble.', hint2: 'Imagine qu\'on change une seule des deux grandeurs, sans toucher au reste. L\'autre changerait-elle ?',
          solution: directe ? `« ${D[0][0]} » Si l'on change seulement ${D[0][1]}, on change aussi ${D[0][2]} : le lien est direct.\n\nLes autres constats s'expliquent par une troisième grandeur : ${liste(K.map(([, [b]]) => `« ${b} »`))}.`
            : `« ${c} » ${cause} explique les deux : ${pourquoi}.\n\nDans les autres constats, l'une des grandeurs agit directement sur l'autre.`
        });
      }
      const [fait, [bon, pourquoi], F, x, y, sur] = pick(CAUSES), nommer = forme === 'nommer';
      return qcm({
        ...base, statement: nommer ? `On a constaté ceci :\n\n« ${fait} »\n\nQuelle troisième grandeur peut expliquer **les deux** à la fois ?`
          : `On a constaté ceci :\n\n« ${fait} »\n\nOn veut savoir si l'une des deux grandeurs agit vraiment sur l'autre. Pour cela, on compare des cas où une troisième grandeur, liée **aux deux**, reste la même. Quelle est cette troisième grandeur ?`, bon,
        faux: melange(F.map((t, i) => [t, sur[i] === '0' ? `Ce choix agit-il sur ${x} ? Et sur ${y} ? Il faut répondre deux fois « oui ».` : `Ce choix peut agir sur ${sur[i] === '1' ? x : y}. Agit-il aussi sur ${sur[i] === '1' ? y : x} ?`])),
        hint1: 'Aucune des deux grandeurs ne cause l\'autre. Cherche ce qui les fait varier ensemble.', hint2: 'Prends chaque choix. S\'il change, que devient la première grandeur ? Et la seconde ?',
        solution: `${bon} : ${pourquoi}.\n\n${nommer ? 'Les deux grandeurs varient ensemble, sans que l\'une soit la cause de l\'autre.' : 'Si l\'on compare des cas où cette grandeur est la même, le lien entre les deux autres doit disparaître ou s\'affaiblir : l\'une n\'est pas la cause de l\'autre.'} Les autres choix n'agissent pas sur les deux à la fois.`
      });
    }
  ];

  /** Droites à interpréter : x en unités u, y en unités v */
  const DROITES = [
    { d: 'le prix $y$ d\'une course en taxi (en €) selon la distance $x$ (en km)', x: [4, 25], a: [1.5, 1.8, 2.2], b: [4, 5, 6], q: 'la distance', u: 'km', y: 'le prix', v: '€' },
    { d: 'la consommation $y$ de chauffage d\'une maison (en kWh par jour) selon la température extérieure $x$ (en °C)', x: [2, 16], a: [-2.5, -3, -3.5], b: [60, 65, 70], q: 'la température', u: '°C', y: 'la consommation', v: 'kWh' },
    { d: 'la durée $y$ d\'une randonnée (en minutes) selon sa longueur $x$ (en km)', x: [5, 20], a: [15, 16, 18], b: [10, 20, 30], q: 'la longueur', u: 'km', y: 'la durée', v: 'minutes' },
    { d: 'la hauteur $y$ d\'une bougie (en cm) selon sa durée de combustion $x$ (en heures)', x: [1, 8], a: [-1.5, -1.8, -2], b: [22, 24, 25], q: 'la durée de combustion', u: 'heures', y: 'la hauteur', v: 'cm' }
  ];
  const P3 = [
    () => multi((() => { // que dit la droite ?
      const D = pick(DROITES), a = pick(D.a), b = pick(D.b), x = rnd(D.x[0] + 1, D.x[1] - 1), f = (v) => R(a * v + b), k = rnd(2, 5), mot = a > 0 ? 'augmente' : 'diminue', c = Math.abs(a);
      const dehors = pick([D.x[1] + rnd(2, 4), rnd(D.x[0] + 1, D.x[1] - 1)]), inter = dehors < D.x[1], dit = pick([true, false]), vrai = (p) => Math.random() < p;
      const v1 = vrai(0.5), v2 = vrai(0.5), v4 = vrai(0.5), seul = vrai(0.5), w2 = v2 ? f(x) : pick([R(a * x), f(x + 1), R(b - a * x)].filter((w) => w > 0 && w !== f(x))), P = [
        { t: `Quand ${D.q} augmente de $${k}$ ${D.u}, ${D.y} ${mot} d'environ $${v1 ? nb(R(c * k)) : seul ? nb(c) : pc(c * k)}$${v1 || seul ? ` ${D.v}` : ''}.`, v: v1, p: `le coefficient directeur est une variation dans l'unité de $y$ : $${nb(c)} \\times ${k} = ${nb(R(c * k))}$ ${D.v}` },
        { t: `Pour $x = ${x}$, le modèle donne $y = ${nb(w2)}$.`, v: v2, p: `$${nb(a)} \\times ${x} + ${b} = ${nb(f(x))}$` },
        { t: `Estimer $y$ pour $x = ${dehors}$, c'est ${dit ? 'interpoler' : 'extrapoler'}.`, v: dit === inter, p: `les données vont de $${D.x[0]}$ à $${D.x[1]}$, et $${dehors}$ est ${inter ? 'entre ces deux valeurs' : 'en dehors'}` },
        v4 ? { t: 'Un point observé peut se trouver au-dessous de la droite.', v: true, p: 'la droite passe au plus près des points, sans passer forcément par chacun' } : { t: 'Tous les points observés sont exactement sur la droite.', v: false, p: 'la droite passe au plus près des points, sans passer forcément par chacun' },
        { t: `Pour $x = 0$, le modèle donne $y = ${nb(vrai(0.5) ? b : a)}$.`, v: null, p: `pour $x = 0$, il reste $y = ${b}$` }];
      P[4].v = P[4].t.includes(`y = ${nb(b)}$`);
      const l = cherche(() => melange(P).slice(0, 4), (t) => t.some((e) => e.v) && t.some((e) => !e.v) || !(P.some((e) => e.v) && P.some((e) => !e.v)));
      if (!l.some((e) => e.v)) l[0] = { t: `Quand ${D.q} augmente, le modèle prévoit que ${D.y} ${mot}.`, v: true, p: `le coefficient directeur est ${a > 0 ? 'positif' : 'négatif'}` };
      if (!l.some((e) => !e.v)) l[0] = { t: `Quand ${D.q} augmente, le modèle prévoit que ${D.y} ${a > 0 ? 'diminue' : 'augmente'}.`, v: false, p: `le coefficient directeur est ${a > 0 ? 'positif' : 'négatif'}` };
      return {
        titre: 'Faire parler une droite d\'ajustement', competence: 'Interpréter et utiliser un ajustement affine',
        sujet: `On étudie ${D.d}. Les données vont de $x = ${D.x[0]}$ à $x = ${D.x[1]}$. Un tableur donne la droite d'ajustement d'équation $${eq(a, b)}$.`,
        propositions: l.map((e) => ({ t: e.t, v: e.v, p: `${maj(e.p[0] === '$' ? `on a ${e.p}` : e.p)}.` })),
        indice: 'Dans $y = ax + b$, que devient $y$ quand $x$ augmente de $1$ ? Et quand $x = 0$ ?', indice2: 'Contrôle chaque valeur annoncée en la recalculant avec l\'équation, et regarde son unité.'
      };
    })()),
    () => { // deux droites, laquelle est la plus proche ?
      const [c, x0, bx] = pick([['la hauteur $y$ d\'un plant de haricot (en cm) au bout de $x$ jours', 3, [2, 6]], ['le nombre $y$ de colis livrés en $x$ heures', 1, [3, 9]], ['la distance $y$ parcourue (en km) au bout de $x$ minutes de vélo', 10, [1, 4]]]), [p, q] = prenoms(2);
      const pas = x0 === 10 ? 10 : 1, X = [0, 1, 2, 3].map((i) => x0 + pas * i), t = cherche(() => {
        const u = pas === 10 ? 0.2 : rnd(2, 5), a = pas === 10 ? pick([0.2, 0.3]) : u, b = rnd(...bx), a2 = R(a + pick([-1, 1]) / (pas === 10 ? 10 : 1)), b2 = rnd(...bx), Y = X.map((x) => R(a * x + b + rnd(-3, 3)));
        const e = (m, k) => Y.map((y, i) => R(y - m * X[i] - k)), [E1, E2] = [e(a, b), e(a2, b2)], S = [E1, E2].map((E) => som(E.map(Math.abs)));
        return { a, b, a2, b2, Y, E: [E1, E2], S };
      }, (d) => d.b !== d.b2 && d.E.flat().every(Boolean) && Math.abs(d.S[0] - d.S[1]) >= 2 && Math.min(...d.S) >= 2 && d.Y.every((y, i) => y > 0 && (!i || y > d.Y[i - 1])) && d.E.every((E, i) => Math.abs(som(E)) !== d.S[i] && Math.abs(som(E)) !== Math.min(...d.S)) && d.a2 > 0);
      const ordreD = pick([0, 1]), dr = [[t.a, t.b, t.E[0], t.S[0]], [t.a2, t.b2, t.E[1], t.S[1]]]; if (ordreD) dr.reverse();
      const best = dr[0][3] < dr[1][3] ? 0 : 1, m = dr[best][3], noms = [p, q], calc = (d) => d[2].map((e) => nb(Math.abs(e))).join(' + ');
      return exo({
        title: 'Départager deux droites', skill: 'Mesurer l\'écart entre un modèle et des observations',
        statement: `On relève ${c}.\n\n${tableau([['$x$', ...X.map((x) => `$${x}$`)], ['$y$', ...t.Y.map((y) => `$${nb(y)}$`)]])}\n\n${p.nom} propose la droite $${eq(dr[0][0], dr[0][1])}$. ${q.nom} propose la droite $${eq(dr[1][0], dr[1][1])}$.\n\nPour chaque droite, on additionne les écarts, comptés positivement, entre $y$ observé et $y$ prévu. Quelle est la **plus petite** des deux sommes ?`, answer: rep(m),
        hint1: 'Pour chaque valeur de $x$, calcule ce que prévoit la droite, puis l\'écart avec la valeur du tableau.', hint2: `Avec la droite ${p.de}, pour $x = ${X[0]}$, on prévoit $${nb(R(dr[0][0] * X[0] + dr[0][1]))}$, et l'on a observé $${nb(t.Y[0])}$.`,
        solution: `${dr.map((d, i) => `Droite ${noms[i].de} : elle prévoit $${X.map((x) => nb(R(d[0] * x + d[1]))).join('\\ ;\\ ')}$. Somme des écarts : $${calc(d)} = ${nb(d[3])}$.`).join('\n\n')}\n\nLa plus petite somme est $${nb(m)}$ : la droite ${noms[best].de} est la plus proche des observations.`,
        fautes: [{ a: rep(dr[1 - best][3]), m: 'C\'est bien la somme pour une droite, mais compare-la à celle de l\'autre droite.' }, { a: [...new Set(dr.map((d) => rep(Math.abs(som(d[2])))))], m: 'As-tu laissé des écarts de signes contraires s\'annuler ? On les compte tous positivement, puis on additionne les quatre.' }].filter((f, i, l) => ![].concat(f.a).includes(rep(m)))
      });
    },
    () => { // quand la prévision devient-elle impossible ?
      const [quoi, haut, A, B] = pick([['la part, en %, des logements d\'une ville reliés à la fibre', 1, [3.5, 6.5], [35, 55]], ['la part, en %, des déchets triés dans une commune', 1, [2.5, 4.5], [30, 50]], ['le nombre de cabines téléphoniques d\'une région', 0, [6, 14], [90, 160]], ['le nombre de DVD loués, en milliers, dans une médiathèque', 0, [1.5, 3.5], [22, 38]], ['la hauteur de neige qui reste en juin sur un glacier, en mètres', 0, [0.3, 0.7], [4, 7]]]);
      const Y0 = rnd(2010, 2015), [a, b, z] = cherche(() => { const u = Number.isInteger(A[0]) ? rnd(A[0], A[1]) : rnd(A[0] * 10, A[1] * 10) / 10, v = rnd(...B); return [u, v, haut ? (100 - v) / u : v / u]; }, (t) => Math.abs(t[2] - Math.round(t[2])) > 0.12 && t[2] > 8.3 && t[2] < 18 && t[0] !== 1), n = Math.ceil(z), f = (x) => R((haut ? a : -a) * x + b), an1 = Y0 + n, m = haut ? a : -a;
      return exo({
        title: 'Jusqu\'où le modèle a-t-il un sens ?', skill: 'Repérer une extrapolation impossible',
        statement: `On étudie ${quoi}, de ${Y0} à ${Y0 + 7}. L'année ${Y0} a le rang $x = 0$. Un tableur donne la droite d'ajustement $${eq(m, b)}$.\n\nQuelle est la première année pour laquelle ce modèle prévoit une valeur **impossible** ?`, answer: String(an1),
        hint1: 'Quelles valeurs cette grandeur ne peut-elle jamais prendre ? Pense à la plus petite et à la plus grande.', hint2: haut ? 'Une part ne dépasse pas $100\\,\\%$. Cherche quand $y > 100$.' : 'Une quantité n\'est jamais négative. Cherche quand $y < 0$.',
        solution: `${haut ? 'Une part ne peut pas dépasser $100\\,\\%$.' : 'Cette grandeur ne peut pas être négative.'} On résout $${poly([m, b])} ${haut ? '> 100' : '< 0'}$ : on trouve $x > ${haut ? `\\dfrac{${100 - b}}{${nb(a)}}` : `\\dfrac{${b}}{${nb(a)}}`}$, soit ${R(z, 1) === R(z) ? '' : 'environ '}$${nb(R(z, 1))}$.\n\nLe premier rang entier est $${n}$, donc l'année ${an1}. On contrôle : $${nb(f(n - 1))}$ en ${an1 - 1}, puis $${nb(f(n))}$ en ${an1}. Bien avant cette date, la tendance aura changé : une extrapolation a des limites.`,
        fautes: [{ a: String(an1 - 1), m: `En ${an1 - 1}, le modèle donne $${nb(f(n - 1))}$. Cette valeur est-elle impossible ?` }, { a: String(an1 + 1), m: `Le modèle donne $${nb(f(n + 1))}$ en ${an1 + 1}. Regarde ce qu'il donnait l'année précédente.` }, { a: [String(n), rep(R(z, 1))], m: `C'est une valeur de $x$, donc un rang. On demande une année : ${Y0} a le rang $0$.` }, ...(n === 9 ? [] : [{ a: String(Y0 + 8), m: 'Une valeur hors des données est une extrapolation. Elle peut encore être possible : calcule-la.' }])].filter((e) => ![].concat(e.a).includes(String(an1)))
      });
    }
  ];

  const RIVAUX = [
    { i: 'Deux compagnies de train publient leurs résultats.', n: ['Alizé', 'Mistral'], c: ['Trajets courts', 'Trajets longs'], p: ['pour les trajets courts', 'pour les trajets longs'], ok: 'trains à l\'heure', de: 'des trains', etat: 'à l\'heure', dur: 'des trajets longs', plus: 'a une plus grande part de trains à l\'heure', hi: [80, 95], lo: [50, 75] },
    { i: 'Deux cliniques publient leurs résultats.', n: ['La clinique du Lac', 'La clinique du Parc'], c: ['Opérations simples', 'Opérations difficiles'], p: ['pour les opérations simples', 'pour les opérations difficiles'], ok: 'opérations réussies', de: 'des opérations', etat: 'réussies', dur: 'des opérations difficiles', plus: 'a une plus grande part d\'opérations réussies', hi: [90, 98], lo: [65, 85] },
    { i: 'Deux écoles de conduite publient leurs résultats.', n: ['Bon Cap', 'Feu Vert Plus'], c: ['Première tentative', 'Nouvelle tentative'], p: ['à la première tentative', 'lors d\'une nouvelle tentative'], ok: 'candidats reçus', de: 'des candidats', etat: 'reçus', dur: 'des candidats qui repassent l\'examen', plus: 'a une plus grande part de candidats reçus', hi: [60, 80], lo: [35, 55] }
  ];
  const DEUX = [['d\'une ville, en milliers par jour', 'les trajets en voiture', 'les trajets à vélo', 'trajets à vélo'], ['d\'un journal, en milliers', 'les abonnements papier', 'les abonnements numériques', 'abonnements numériques'], ['d\'un marché, en centaines par mois', 'les paiements en espèces', 'les paiements par carte', 'paiements par carte']];
  const ALERTES = [
    ['Une banque surveille ses paiements', 'des paiements sont frauduleux', 'des paiements frauduleux', 'des paiements normaux', 'paiements signalés', 'paiements vraiment frauduleux', 'paiements frauduleux'],
    ['Une messagerie filtre le courrier', 'des messages sont dangereux', 'des messages dangereux', 'des messages normaux', 'messages signalés', 'messages vraiment dangereux', 'messages dangereux'],
    ['On dépiste une maladie avec un test rapide', 'des personnes testées sont malades', 'des malades', 'des personnes non malades', 'personnes signalées', 'malades', 'malades'],
    ['Une usine contrôle ses pièces avec une caméra', 'des pièces ont un défaut', 'des pièces qui ont un défaut', 'des pièces sans défaut', 'pièces signalées', 'pièces qui ont vraiment un défaut', 'pièces qui ont un défaut']
  ];

  const P4 = [
    () => multi((() => { // classement qui s'inverse
      const K = pick(RIVAUX), veut = Math.random() < 0.7, d = cherche(() => {
        const [N, r] = [[pick([100, 200]), pick([300, 400, 500])], [rnd(...K.hi), rnd(...K.lo)]], e = [rnd(3, 7), rnd(3, 7)]; // A : surtout le difficile ; B : surtout le facile
        const n = [N, pick([[400, 100], [300, 200], [500, 100], [400, 200]])], t = [r, [r[0] - e[0], r[1] - e[1]]];
        return { n, t, g: [0, 1].map((i) => R(100 * (n[i][0] * t[i][0] + n[i][1] * t[i][1]) / 100 / (n[i][0] + n[i][1]), 4)) };
      }, (u) => u.g.every((v) => Math.abs(v * 10 - Math.round(v * 10)) < 1e-6) && Math.abs(u.g[0] - u.g[1]) > 1.5 && (u.g[0] < u.g[1]) === veut);
      const o = pick([[0, 1], [1, 0]]), nom = (i) => K.n[o[i]], T1 = [0, 1].map((c) => [K.c[c], ...[0, 1].map((k) => { const i = o.indexOf(k); return `$${nb(d.n[i][c] * d.t[i][c] / 100)}$ sur $${d.n[i][c]}$`; })]);
      const duel = (ou, v, s) => { const x = rnd(0, 1), m = v[0] > v[1] ? 0 : 1; return { t: `${maj(ou)}, ${nom(x).replace(/^La/, 'la')} ${K.plus}.`, v: x === m, p: `$${pc(v[0])}$ pour ${nom(0).replace(/^La/, 'la')}, $${pc(v[1])}$ pour ${nom(1).replace(/^La/, 'la')}${s}` }; };
      const P = cherche(() => {
        const i = rnd(0, 1), v = Math.random() < 0.5, w = v ? d.g[i] : (d.t[i][0] + d.t[i][1]) / 2, l = [duel(K.p[0], [d.t[0][0], d.t[1][0]], ''), duel(K.p[1], [d.t[0][1], d.t[1][1]], ''), duel('au total', d.g, veut ? `. Le classement s'inverse, car ${nom(0).replace(/^La/, 'la')} a surtout ${K.dur}, où les résultats sont moins bons` : ''),
          { t: `Au total, $${pc(w)}$ ${K.de} de ${nom(i).replace(/^La/, 'la')} sont ${K.etat}.`, v, p: `on additionne les effectifs des deux lignes : $\\dfrac{${nb(som([0, 1].map((c) => d.n[i][c] * d.t[i][c] / 100)))}}{${som(d.n[i])}} = ${nb(R(d.g[i] / 100))}$` }];
        return l;
      }, (l) => l.some((e) => e.v) && l.some((e) => !e.v));
      return {
        titre: 'Un classement qui s\'inverse', competence: 'Comparer des fréquences par catégorie et au total', sujet: `${K.i} Voici le nombre de ${K.ok} dans chaque catégorie.\n\n${tableau([['', ...K.n], ...T1])}`,
        propositions: P.map((e) => ({ t: e.t, v: e.v, p: `${maj(e.p)}.` })),
        indice: 'Calcule une fréquence pour chaque case, puis une fréquence au total pour chaque colonne.', indice2: 'Pour le total d\'une colonne, additionne les réussites, puis les effectifs. La moyenne des deux pourcentages ne convient pas : les effectifs diffèrent.'
      };
    })()),
    () => { // deux droites qui se croisent
      const [ou, u, v, court] = pick(DEUX), Y0 = rnd(2016, 2019), [a, b, c, d] = cherche(() => [rnd(3, 9) / 2, rnd(55, 85), rnd(3, 9) / 2, rnd(12, 35)], (t) => { const x = (t[1] - t[3]) / (t[0] + t[2]); return x > 6.2 && x < 14 && Math.abs(x - Math.round(x)) > 0.1 && t[0] !== t[2]; });
      const z = (b - d) / (a + c), n = Math.ceil(z), f = (x) => R(-a * x + b), g = (x) => R(c * x + d);
      return exo({
        title: 'Deux tendances qui se croisent', skill: 'Comparer deux ajustements affines',
        statement: `On suit ${u} et ${v} ${ou}, de ${Y0} à ${Y0 + 5}. L'année ${Y0} a le rang $x = 0$. Un tableur donne deux droites d'ajustement :\n\n- ${u} : $${eq(-a, b)}$ ;\n- ${v} : $${eq(c, d)}$.\n\nSi les deux tendances continuent, quelle est la première année où il y aura plus ${/^a/.test(court) ? 'd\'' : 'de '}${court} que ${/^les a/.test(u) ? 'd\'' : 'de '}${u.replace(/^les /, '')} ?`, answer: String(Y0 + n),
        hint1: 'Traduis la question par une inéquation entre les deux expressions.', hint2: `On cherche les rangs $x$ tels que $${poly([c, d])} > ${poly([-a, b])}$.`,
        solution: `On résout $${poly([c, d])} > ${poly([-a, b])}$. On regroupe les termes en $x$ : $${nb(a + c)}x > ${b - d}$, donc $x > \\dfrac{${b - d}}{${nb(a + c)}}$, soit ${R(z, 1) === R(z) ? '' : 'environ '}$${nb(R(z, 1))}$.\n\nLe premier rang entier est $${n}$, donc l'année ${Y0 + n}. On contrôle. Au rang $${n - 1}$, on prévoit $${nb(g(n - 1))}$ contre $${nb(f(n - 1))}$. Au rang $${n}$, on prévoit $${nb(g(n))}$ contre $${nb(f(n))}$.\n\nC'est une extrapolation : elle suppose que rien ne change.`,
        fautes: [{ a: String(Y0 + n - 1), m: `En ${Y0 + n - 1}, les modèles donnent $${nb(g(n - 1))}$ pour ${v} et $${nb(f(n - 1))}$ pour ${u}. Lequel est le plus grand ?` }, { a: [String(n), rep(R(z, 1))], m: `C'est une valeur de $x$, donc un rang. On demande une année : ${Y0} a le rang $0$.` },
          ...[(b + d) / (a + c), (b - d) / Math.abs(c - a)].map((x) => String(Y0 + Math.ceil(R(x)))).filter((y, i, l) => ![Y0 + n, Y0 + n - 1].includes(+y) && l.indexOf(y) === i).map((y) => ({ a: y, m: 'Quand un terme change de côté, on fait l\'opération inverse. Regroupe les $x$ d\'un côté, les nombres de l\'autre, et contrôle les signes.' }))]
      });
    },
    () => { // retirer une mesure fausse
      const [c, X, Y, inc] = pick([['Un café note chaque jour la température $x$ (en °C) et le nombre $y$ de boissons chaudes vendues', [13, 17], [50, 80], 'jours'], ['Un maraîcher note chaque semaine l\'arrosage $x$ (en L par plant) et la récolte $y$ (en kg)', [13, 17], [50, 80], 'semaines'], ['Une station note chaque jour la vitesse du vent $x$ (en km/h) et l\'énergie produite $y$ (en kWh)', [22, 30], [60, 90], 'jours']]);
      const [n, x, y, dx, dy] = cherche(() => [rnd(5, 9), rnd(...X), rnd(...Y), pick([-1, 1]), rnd(-9, 12)], (t) => Math.abs(t[4]) > 4 && t[2] + t[0] * t[4] >= 2), g = [x + dx, y + dy], p = [x + n * dx, y + n * dy], S = [n * g[0], n * g[1]];
      return exo({
        title: 'Écarter une mesure fausse', skill: 'Mesurer l\'effet d\'un point sur le point moyen',
        statement: `${c}. Après $${n}$ ${inc}, le point moyen du nuage est $G(${g[0]} ; ${g[1]})$.\n\nOn découvre que la mesure $(${p[0]} ; ${p[1]})$ est fausse. On la **supprime**. Quelles sont les coordonnées du nouveau point moyen ?${COUPLE}`, answer: `(${x};${y})`,
        hint1: 'On ne connaît pas toutes les mesures, mais on peut retrouver leur somme.', hint2: `La somme des $${n}$ abscisses est $${n} \\times ${g[0]} = ${S[0]}$. Retire l'abscisse fausse : combien de mesures reste-t-il ?`,
        solution: `**Abscisses.** Leur somme est $${n} \\times ${g[0]} = ${S[0]}$. Sans la mesure fausse, elle devient $${S[0]} - ${p[0]} = ${S[0] - p[0]}$. Il reste $${n - 1}$ mesures : $\\dfrac{${S[0] - p[0]}}{${n - 1}} = ${x}$.\n\n**Ordonnées.** $${n} \\times ${g[1]} = ${S[1]}$, puis $${S[1]} - ${p[1]} = ${S[1] - p[1]}$ et $\\dfrac{${S[1] - p[1]}}{${n - 1}} = ${y}$.\n\nLe nouveau point moyen est $(${x} ; ${y})$. Une seule mesure fausse avait déplacé la moyenne des $y$ de $${nb(Math.abs(dy))}$.`,
        fautes: [{ a: `(${rep(R((S[0] - p[0]) / n, 4))};${rep(R((S[1] - p[1]) / n, 4))})`, m: `Tu as divisé par $${n}$. Une mesure a été supprimée : combien en reste-t-il ?` }, { a: `(${rep((g[0] + p[0]) / 2)};${rep((g[1] + p[1]) / 2)})`, m: 'Tu as pris le milieu du point moyen et de la mesure fausse. Passe plutôt par les sommes de toutes les mesures.' }, { a: `(${S[0] - p[0]};${S[1] - p[1]})`, m: 'Ce sont les sommes sans la mesure fausse. Il reste à diviser par le nombre de mesures gardées.' }, { a: `(${g[0]};${g[1]})`, m: 'C\'est l\'ancien point moyen. Supprimer une mesure éloignée le déplace.' }]
      });
    },
    () => { // que vaut une alerte ?
      const [intro, a1, a2, a3, b1, b2, b3] = pick(ALERTES), [p, d, f, r] = cherche(() => { const t = [rnd(1, 5), pick([75, 80, 85, 90, 95]), rnd(2, 12)]; return [...t, 100 * t[0] * t[1] / (t[0] * t[1] + (100 - t[0]) * t[2])]; }, (t) => Math.abs(t[3] - Math.floor(t[3]) - 0.5) > 0.12 && Math.abs(t[3] - Math.round(t[3])) > 0.03 && ![t[0], t[2], t[1]].includes(Math.round(t[3])));
      const N = 10000, m = N * p / 100, v = m * d / 100, w = (N - m) * f / 100, bon = Math.round(r), sain = Math.round(100 * v / N);
      return exo({
        title: 'Que vaut une alerte ?', skill: 'Imaginer une population pour retourner une fréquence',
        statement: `${intro} : $${p}\\,\\%$ ${a1}. Le contrôle signale $${d}\\,\\%$ ${a2}, mais aussi, par erreur, $${f}\\,\\%$ ${a3}.\n\nParmi les ${b1}, quel est le pourcentage de ${b2} ?\n\n*Arrondir à l'unité. Saisir le nombre sans le symbole %.*`, answer: String(bon),
        hint1: 'Aucun effectif n\'est donné : imagine une population, par exemple $10\\,000$ cas, et fais le tableau croisé.', hint2: `Sur $10\\,000$ cas, il y a $${nb(m)}$ ${b3} : le contrôle en signale $${nb(v)}$. Compte aussi les erreurs parmi les $${nb(N - m)}$ autres.`,
        solution: `On imagine $10\\,000$ cas.\n\n${tableau([['', 'Alerte', 'Pas d\'alerte', 'Total'], [maj(b3), `$${nb(v)}$`, `$${nb(m - v)}$`, `$${nb(m)}$`], ['Autres', `$${nb(w)}$`, `$${nb(N - m - w)}$`, `$${nb(N - m)}$`], ['Total', `$${nb(v + w)}$`, `$${nb(N - v - w)}$`, '$10\\,000$']])}\n\n$\\dfrac{${nb(v)}}{${nb(v + w)}} \\approx ${nb(R(r / 100, 3))}$, soit environ $${bon}\\,\\%$. Les cas normaux sont si nombreux qu'une petite part d'erreurs produit beaucoup de fausses alertes.`,
        fautes: [{ a: String(d), m: 'Cette fréquence est donnée dans l\'énoncé, avec une autre population de référence. Ici, on divise par le nombre de cas signalés.' }, { a: [...new Set([100 - f, Math.round(100 * d / (d + f))])].filter((v) => v !== d).map(String), m: 'Tu as combiné les pourcentages de l\'énoncé. Ils portent sur des groupes de tailles très différentes : passe par des effectifs.' }, { a: [...new Set([rep(R(100 * v / N, 2)), String(sain)])], m: 'Tu as divisé par toute la population imaginée. « Parmi » limite le dénominateur aux cas signalés.' }, { a: String(100 - bon), m: 'Relis la question : quelle case du tableau faut-il mettre au numérateur ?' }].filter((e) => ![].concat(e.a).includes(String(bon)))
      });
    }
  ];
})();

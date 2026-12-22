// Fichier généré par scripts/build_chapters.js d'après js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const SOURCES = {
'crpe-07': ['6D1', '5D1', '4D1', 'Org2', '5D2', '4D2', 'Org4']
};
const STATIC_SHARE = { 1: 0.1, 2: 0.15, 3: 0.4, 4: 0.55 };
const TITLE_FIXES = [
    [/^Pour aller plus loin\s*:\s*/, ''],
    [/^Défi,\s*pour aller plus loin\s*:\s*/, 'Défi : '],
    [/\s*\(pour aller plus loin\)/gi, ''],
    [/^Complément \(utile en seconde\)\s*:\s*/, ''],
    [/^Défi\s+(?:[3-6](?:ème|e)|Seconde|seconde)\s*:\s*/, 'Défi : '],
    [/^Problème type [Bb]revet\s*:\s*/, 'Problème en plusieurs étapes : '],
    [/^Défi type [Bb]revet\s*:\s*/, 'Défi : '],
    [/\s*\((?:[3-6](?:ème|e)|[Bb]revet|[Ss]econde)\)/g, ''],
    [/\s+type [Bb]revet\b/g, ''],
    [/\s+(?:en|de) [3-6](?:ème|e)\b/g, '']
  ];
const upperFirst = s => s.replace(/^([a-zàâçéèêëîïôûù])/, c => c.toUpperCase());
const adaptTitle = s => upperFirst(TITLE_FIXES.reduce((acc, [re, by]) => acc.replace(re, by), String(s)).trim());
const adaptStatement = s => {
    const out = String(s)
      .replace(/^\*\*Pour aller plus loin — Complément \(utile en seconde\)\.\*\*\s*/, '')
      .replace(/^\*\*Pour aller plus loin\*\*\s*(?:\([^()]*\))?\s*(?:[.:]\s*)?/, '');
    return out === s ? s : upperFirst(out);
  };
const adaptText = s => String(s)
    .replace(/\*\*Pour aller plus loin\*\*\s*(?:\([^()]*\))?\s*:\s*([a-zàâçéèêëîïôûù])/g, (m, c) => c.toUpperCase())
    .replace(/\(relation démontrée dans le cours, rubrique « Pour aller plus loin »\)/g, '(conséquence du théorème de Pythagore dans le triangle rectangle)')
    .replace(/Formule directe de Seconde\s*:/g, 'Formule directe :');
const VOUS_ER = ('abaisse additionne affiche ajoute analyse applique arrête arrange associe barre calcule cherche colorie commence compare '
    + 'compte confronte considère continue contrôle coche cumule décale décide découpe décompose démontre dessine détermine '
    + 'développe distribue divise échange écarte effectue élimine encadre enlève essaie estime étudie évalue examine exécute exprime '
    + 'factorise ferme garde identifie imagine indique interprète inverse isole justifie laisse liste marque mesure mime multiplie nomme note '
    + 'observe oublie ouvre partage passe pense place plie pose précise procède raisonne ramène range rappelle rapporte rassemble recompte '
    + 'recopie recommence recule regarde regroupe relève remarque remonte remplace renverse repère répète reporte représente respecte '
    + 'retire retourne retrouve sépare simplifie situe souligne superpose supprime tape termine teste trace transforme travaille traite '
    + 'trie trouve utilise vérifie appelle avance cite complète déplace déroule donne double entoure explique forme cache monte montre '
    + 'parle prolonge prouve récite tourne visualise amène élève classe occupe demande dresse aide concentre').split(' ');
const VOUS = { rappelle: 'rappelez', appelle: 'appelez', essaie: 'essayez', élève: 'élevez' };
VOUS_ER.forEach(v => { if (!VOUS[v]) VOUS[v] = v.replace(/è([a-z]+)e$/, (m, c) => (/^(?:enl|rel|ram|am)/.test(v) ? 'e' : 'é') + c + 'e') + 'z'; });
('fais faites|refais refaites|défais défaites|dis dites|écris écrivez|réécris réécrivez|décris décrivez|inscris inscrivez|lis lisez|relis relisez|'
    + 'choisis choisissez|convertis convertissez|remplis remplissez|réfléchis réfléchissez|rétablis rétablissez|arrondis arrondissez|agrandis agrandissez|'
    + 'définis définissez|établis établissez|réunis réunissez|finis finissez|traduis traduisez|réduis réduisez|déduis déduisez|construis construisez|'
    + 'reconstruis reconstruisez|soustrais soustrayez|reconnais reconnaissez|résous résolvez|mets mettez|suis suivez|parcours parcourez|rends rendez|'
    + 'descends descendez|réponds répondez|confonds confondez|étends étendez|prends prenez|reprends reprenez|pars partez|repars repartez|souviens souvenez|retiens retenez|'
    + 'reviens revenez|obtiens obtenez|sers servez|vois voyez|rabats rabattez|joins joignez|conclus concluez').split('|').forEach(p => { const [a, b] = p.split(' '); VOUS[a] = b; });
const VOUS_NOM = /^(?:note|compte|trace|place|range|marque|liste|double|forme|mesure|remarque|partage|échange|passe|pose|monte|garde|barre|tape|coche|cache|estime|rabats|suis|recule|élève|classe|demande|aide|contrôle)$/;
const VOUS_DET = /^(?:[ -](?:l[ae]s?|une?|vos|votre|t(?:on|a|es|oi)|chaque|cet?|cett?e|ces|combien|que|tous|toutes?|sur|dans|deux|trois|à|au|aux|en|entre|bien|par|jusqu'au|jusqu'à|de combien|pos|ceux|celui|celles?|direction|d'abord|ensuite|[a-zéèê]+ment|ainsi|comme|plutôt|son|sa|ses|leurs?)(?![a-zà-ÿ])| (?:l'|«|\(|\u0001|\d|[A-Z]\b))/;
const vousVerb = (verb, after, strict) => {
    const low = verb.toLowerCase(), out = Object.prototype.hasOwnProperty.call(VOUS, low) ? VOUS[low] : null;
    if (!out || /^-tu/.test(after) || (/^\s*:/.test(after) && VOUS_NOM.test(low)) || ((strict || VOUS_NOM.test(low)) && !VOUS_DET.test(after))) return null;
    if (low === 'note' && /^ (?:\d|\u0001\d+\u0002(?! (?:l[ae]s? |l'|une? )))/.test(after)) return null;
    return verb[0] === low[0] ? out : out[0].toUpperCase() + out.slice(1);
  };
const vousTu = v => {
    const known = { as: 'avez', es: 'êtes', peux: 'pouvez', veux: 'voulez', dois: 'devez', sais: 'savez', vas: 'allez', connais: 'connaissez', arrives: 'arrivez', lis: 'lisez', saurais: 'sauriez' };
    if (Object.prototype.hasOwnProperty.call(known, v)) return known[v];
    if (Object.prototype.hasOwnProperty.call(VOUS, v)) return VOUS[v];
    const er = v.replace(/s$/, '');
    return Object.prototype.hasOwnProperty.call(VOUS, er) ? VOUS[er] : null;
  };
const LETTRE = 'A-Za-zÀ-ÖØ-öø-ÿ';
const vouvoie = s => {
    const kept = [];
    const masked = String(s).replace(/<svg[\s\S]*?<\/svg>|```[\s\S]*?```|\$\$[\s\S]*?\$\$|\$[^$]*\$|`[^`]*`|<[^>]+>/g, m => { kept.push(m); return '\u0001' + (kept.length - 1) + '\u0002'; });
    let lost = false;
    const out = masked.split(/((?:[.!?…]+(?=[\s*]|$)|\n)[\s*•)]*)/).map((part, i) => {
      if (i % 2) return part;
      let imp = false;
      let t = part.replace(new RegExp(`^([\\s*•(–—-]*(?:(?:Puis|Ensuite|Enfin|D'abord|ou|et|Étape \\d+|Astuce|Méthode|Conseil|Rappel)\\s*(?:\\*\\*)?\\s*[,:]?\\s+(?:\\*\\*)?)?)((?:N[e'] ?)?)([${LETTRE}]+)`), (m, pre, neg, verb, pos, all) => {
        const v = vousVerb(verb, all.slice(pos + m.length));
        if (!v) return m;
        imp = true;
        return pre + neg + v;
      });
      const next = new RegExp(`((?:\\b(?:puis|et|ou|sinon|donc|ensuite|enfin|alors|d'abord),? (?:ne |n')?|[,;:»)] ?(?:\\*\\*)?(?:(?:puis|et|ou|sinon|donc|ensuite|enfin|alors|d'abord) )?(?:ne |n')?))([${LETTRE}]+)`, 'g');
      const opened = imp || new RegExp('^[\\s*•(]*(?:Pour|Si|Quand|Avant|Après|Puis|Ensuite|Enfin|D\'abord|Dans|Avec|Au|À|Sur|Sous|Ici|Une fois|Lorsque)(?=[\\s,])').test(t);
      t = t.replace(next, (m, pre, verb, pos, all) => {
        if (verb[0] !== verb[0].toLowerCase()) { const w = /:/.test(pre) && vousVerb(verb, all.slice(pos + m.length)); return w ? pre + w : m; }
        if (!(imp || /[:;]|donc/.test(pre) || (opened && /^,/.test(pre)))) return m;
        const v = vousVerb(verb, all.slice(pos + m.length), !imp);
        if (!v) return m;
        imp = true;
        return pre + v;
      });
      return t
        .replace(new RegExp(`([${LETTRE}]+)-toi(?![${LETTRE}])`, 'g'), (m, verb) => { const v = VOUS[verb.toLowerCase()]; if (!v) { if (!/ez$/.test(verb)) lost = true; return m; } return (verb[0] === verb[0].toLowerCase() ? v : v[0].toUpperCase() + v.slice(1)) + '-vous'; })
        .replace(new RegExp(`(^|[^${LETTRE}'-])([Tt])u ((?:ne |n'|le |la |les |l'|en |y )*)((?:t'|te )?(?:en )?)(« )?([${LETTRE}]+)`, 'g'), (m, a, T, neg, refl, guil, verb) => {
          const v = vousTu(verb);
          if (!v) { lost = true; return m; }
          return `${a}${T === 'T' ? 'V' : 'v'}ous ${neg}${refl ? 'vous ' + refl.replace(/^(?:t'|te )/, '') : ''}${guil || ''}${v}`;
        })
        .replace(new RegExp(`([${LETTRE}]+)-tu(?![${LETTRE}])`, 'g'), (m, verb) => { const v = vousTu(verb.toLowerCase()); if (!v) { lost = true; return m; } return (verb[0] === verb[0].toLowerCase() ? v : v[0].toUpperCase() + v.slice(1)) + '-vous'; })
        .replace(new RegExp(`(^|[^${LETTRE}'])(ton|ta|tes|te|toi|Ton|Ta|Tes)(?![${LETTRE}'\u2019])`, 'g'), (m, a, w) => a + { ton: 'votre', ta: 'votre', tes: 'vos', te: 'vous', toi: 'vous', Ton: 'Votre', Ta: 'Votre', Tes: 'Vos' }[w])
        .replace(new RegExp(`(^|[^${LETTRE}'-])t'(?=[aeiouyhéèê])`, 'g'), '$1vous ');
    }).join('');
    return lost ? String(s) : out.replace(/\u0001(\d+)\u0002/g, (m, i) => kept[Number(i)]);
  };
const api = {
    CRPE_SOURCES: Object.assign({}, window.MathsGenerators.CRPE_SOURCES, SOURCES),
    _crpeFromCollege(chapterId, tier, mastery) {
      const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
      if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
      const sources = (SOURCES[chapterId] || []).filter(s => typeof this['generate' + s] === 'function');
      if (!sources.length) return null;
      const src = sources[Math.floor(Math.random() * sources.length)];
      const srcTier = t < 4 && Math.random() < 0.5 ? t + 1 : t;
      let q = null;
      try {
        q = this['generate' + src](srcTier, mastery);
      } catch (e) {
        q = null;
      }
      if (!q || !q.statement) return null;
      if (q.title) q.title = adaptTitle(q.title);
      q.statement = vouvoie(adaptStatement(q.statement));
      ['hint1', 'hint2', 'solution'].forEach(k => { if (typeof q[k] === 'string') q[k] = vouvoie(adaptText(q[k])); });
      q.chapterId = chapterId;
      q.tier = t;
      q.id = `${chapterId}-${src}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      return q;
    }
  };
Object.keys(SOURCES).forEach(id => {
    api['generate' + id] = function (tier, mastery) {
      return api._crpeFromCollege.call(this, id, tier, mastery);
    };
  });
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const net = (x) => +Number(x).toFixed(8);
const nb = (x) => { const [e, d] = String(net(Math.abs(x))).split('.'); return (x < 0 ? '-' : '') + G.formatThousands(+e) + (d ? `{,}${d}` : ''); };
const rep = (x) => String(net(x)).replace('.', ',');
const fig = (x) => rep(x).replace('-', '−');
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const frac = (a, b) => r`\dfrac{${a}}{${b}}`;
const fracRep = (a, b) => { const g = pgcd(a, b); return b / g === 1 ? `${a / g}` : `${a / g}/${b / g}`; };
const fracTex = (a, b) => { const g = pgcd(a, b); return b / g === 1 ? `${a / g}` : frac(a / g, b / g); };
const simp = (a, b) => (pgcd(a, b) > 1 ? ` = ${fracTex(a, b)}` : '');
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const accent = String.fromCharCode(96);
const cellule = (s) => accent + s + accent;
const C = { t: 'var(--text-main, #0f172a)', m: 'var(--text-muted, #64748b)', b: 'var(--fig-bleu, #2563eb)', r: 'var(--fig-rouge, #dc2626)', v: 'var(--fig-vert, #047857)', o: 'var(--fig-orange, #b45309)' };
const f1 = (x) => +x.toFixed(1);
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round">${body}</g></svg>\n\n`;
const ln = (x1, y1, x2, y2, c = C.t, w = 1.8, dash = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const tx = (x, y, s, c = C.t, a = 'middle', z = 14) => `<text x="${f1(x)}" y="${f1(y)}" fill="${c}" text-anchor="${a}" font-size="${z}" font-weight="700">${s}</text>`;
const po = (pts, c = C.t, fill = 'none', op = 0.15, w = 1.8) => `<polygon points="${pts.map((p) => p.map(f1).join(',')).join(' ')}" fill="${fill}" fill-opacity="${op}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const analyser = (sujets) => G._crpeAnalyser(sujets);
const prevoir = (sujets) => G._crpePrevoir(sujets);
const juger = (banque, tier) => G._crpeJuger(banque, tier);
const ordonner = (o) => G._crpeOrdonner(o);
const ELEVE_07 = [
    {
      consigne: 'On demande la médiane d\'une série de cinq valeurs.', texte: true, tirer: () => { const l = []; while (l.length < 5) l.push(rnd(2, 30, l)); return l; }, montre: (l) => `$${l.join('$ ; $')}$`,
      juste: { f: (l) => l.slice().sort((a, b) => a - b)[2], t: 'On range les valeurs, puis on prend celle du milieu, ici la troisième.' },
      regles: [
        { t: 'Il prend la valeur du milieu sans ranger la série.', f: (l) => l[2], o: 'Il connaît l\'idée de milieu, mais pas la première étape. On lui donne la même série dans un autre ordre : la médiane ne devrait pas changer.' },
        { t: 'Il calcule la moyenne des cinq valeurs.', f: (l) => l.reduce((a, b) => a + b) / 5, o: 'Il confond deux indicateurs. Une série avec une valeur très grande montre qu\'ils n\'ont pas le même sens.' },
        { t: 'Il calcule la moyenne de la plus petite et de la plus grande valeur.', f: (l) => (Math.min(...l) + Math.max(...l)) / 2, o: 'Il cherche le milieu de l\'intervalle, et non le milieu de la liste. On lui fait compter les valeurs de chaque côté.' },
        { t: 'Il calcule l\'écart entre la plus grande et la plus petite valeur.', f: (l) => Math.max(...l) - Math.min(...l), o: 'Il donne l\'étendue, qui mesure la dispersion et non le centre de la série.' }
      ], piste: 'Rangez la série, puis comparez la réponse à la moyenne, au milieu et à l\'étendue.'
    },
    {
      consigne: 'On demande la moyenne de deux notes qui n\'ont pas le même coefficient.', texte: true, tirer: () => [rnd(4, 20), rnd(1, 5), rnd(4, 20), rnd(1, 5)], valide: ([a, p, b, q]) => a !== b && p !== q, montre: ([a, p, b, q]) => r`$${a}$ (coefficient $${p}$) et $${b}$ (coefficient $${q}$)`,
      juste: { f: ([a, p, b, q]) => (a * p + b * q) / (p + q), t: 'On multiplie chaque note par son coefficient, puis on divise par la somme des coefficients.' },
      regles: [
        { t: 'Il fait la moyenne des deux notes, sans regarder les coefficients.', f: ([a, , b]) => (a + b) / 2, o: 'Il oublie qu\'une note de coefficient $3$ compte trois fois. On peut lui faire écrire la liste complète des notes.' },
        { t: 'Il multiplie par les coefficients, puis divise par le nombre de notes.', f: ([a, p, b, q]) => (a * p + b * q) / 2, o: 'Le numérateur est juste, mais il divise par $2$ au lieu de la somme des coefficients. Le résultat peut dépasser $20$ : c\'est un signal d\'alerte.' },
        { t: 'Il multiplie par les coefficients et oublie de diviser.', f: ([a, p, b, q]) => a * p + b * q, o: 'Il donne le total des points. Une moyenne est toujours comprise entre la plus petite et la plus grande note.' },
        { t: 'Il additionne les notes, puis divise par la somme des coefficients.', f: ([a, p, b, q]) => (a + b) / (p + q), o: 'Il n\'utilise les coefficients qu\'au dénominateur. La réponse est plus petite que les deux notes : c\'est impossible.' }
      ], piste: 'Une moyenne est comprise entre les deux notes : est-ce le cas de ses réponses ?'
    }
  ];
const AFFIRM_07 = {
    titre: 'Statistiques et probabilités : juger des affirmations', sujet: 'Les séries sont formées de nombres.', indice2: 'Essayez avec les séries 1 ; 2 ; 9 et 5 ; 5 ; 5, un dé équilibré et une pièce équilibrée.',
    vrais: [
      [r`Si l'on ajoute $2$ à toutes les valeurs d'une série, la moyenne augmente de $2$.`, r`Avec $n$ valeurs, la somme augmente de $2n$, donc la moyenne de $2n \div n = 2$.`],
      [r`Une moyenne est toujours comprise entre la plus petite et la plus grande valeur.`, r`Si toutes les valeurs étaient remplacées par la plus grande, la moyenne serait cette plus grande valeur. De même avec la plus petite.`],
      [r`La somme des probabilités de toutes les issues d'une expérience est égale à $1$.`, r`L'événement certain a pour probabilité $1$.`],
      [r`Remplacer la plus grande valeur d'une série de cinq valeurs distinctes par une valeur encore plus grande ne change pas la médiane.`, r`La troisième valeur de la série rangée reste la même.`],
      [r`Après cinq « pile » de suite, la probabilité d'obtenir « face » avec une pièce équilibrée est toujours $\frac{1}{2}$.`, r`La pièce n'a pas de mémoire : les lancers sont indépendants.`],
      [r`La moyenne d'une série de nombres entiers peut ne pas être un nombre entier.`, r`Par exemple, la moyenne de $1$ et $2$ est $1{,}5$.`]
    ],
    faux: [
      [r`Dans toute série, la moitié des valeurs est supérieure à la moyenne.`, r`Contre-exemple : $1$, $2$ et $9$ ont pour moyenne $4$, et une seule valeur la dépasse. C'est la médiane qui partage en deux.`],
      [r`Si une classe a $12$ de moyenne et une autre $14$, la moyenne de l'ensemble des élèves est toujours $13$.`, r`Cela dépend des effectifs : avec $10$ et $30$ élèves, on trouve $540 \div 40 = 13{,}5$.`],
      [r`Avec un dé équilibré, en six lancers, on obtient toujours exactement une fois le $6$.`, r`La probabilité $\frac{1}{6}$ décrit la fréquence sur un très grand nombre de lancers.`],
      [r`Deux séries de même moyenne ont toujours la même étendue.`, r`Contre-exemple : $5 ; 5$ et $0 ; 10$ ont la même moyenne, mais des étendues $0$ et $10$.`],
      [r`En lançant deux dés équilibrés, toutes les sommes de $2$ à $12$ ont la même probabilité.`, r`$2$ s'obtient d'une seule façon, $7$ de six façons sur $36$.`],
      [r`La médiane d'une série est toujours une valeur de la série.`, r`Contre-exemple : la médiane de $1$ et $3$ est $2$.`]
    ]
  };
const PREUVES_07 = [
    {
      titre: 'Ordonner une preuve : ajouter un même nombre à toutes les notes', sujet: r`Un professeur ajoute $k$ points à chacune des $n$ notes d'un devoir. On veut démontrer que la moyenne augmente de $k$.`,
      etapes: [
        r`On note $S$ la somme des $n$ notes avant la modification : la moyenne est $\frac{S}{n}$.`,
        r`Chacune des $n$ notes augmente de $k$, donc la somme $S$ devient $S + nk$.`,
        r`On divise cette nouvelle somme par $n$ : la nouvelle moyenne est $\frac{S + nk}{n}$.`,
        r`On sépare cette fraction en deux : $\frac{S}{n} + \frac{nk}{n} = \frac{S}{n} + k$.`,
        r`On reconnaît l'ancienne moyenne, augmentée de $k$.`
      ],
      retenir: r`En revanche, l'étendue ne change pas : le minimum et le maximum augmentent tous les deux de $k$.`
    },
    {
      titre: 'Ordonner une preuve : la moyenne de deux classes', sujet: r`Une classe de $20$ élèves a $11$ de moyenne, une autre de $30$ élèves a $14$. On veut calculer la moyenne de l'ensemble et montrer que ce n'est pas $12{,}5$.`,
      etapes: [
        r`On cherche d'abord le total des points de chaque classe : $20 \times 11 = 220$ et $30 \times 14 = 420$.`,
        r`On additionne ces deux totaux : $640$ points.`,
        r`Ces $640$ points sont répartis entre $20 + 30 = 50$ élèves.`,
        r`On divise ces deux nombres : $640 \div 50 = 12{,}8$.`,
        r`Cette moyenne n'est pas $12{,}5$ : la classe la plus nombreuse compte davantage.`
      ],
      retenir: r`On ne fait la moyenne de deux moyennes que si les effectifs sont égaux. Sinon, on revient aux totaux.`
    },
    {
      titre: 'Ordonner une preuve : au moins un « pile »', sujet: r`On lance deux fois une pièce équilibrée. On veut calculer la probabilité d'obtenir au moins une fois « pile », en passant par l'événement contraire.`,
      etapes: [
        r`On nomme $E$ l'événement « obtenir au moins une fois pile ».`,
        r`Le contraire de $E$ est « n'obtenir que des faces », c'est-à-dire face, puis face.`,
        r`Cette issue est l'une des quatre issues équiprobables de l'expérience : sa probabilité est $\frac{1}{4}$.`,
        r`Les probabilités de deux événements contraires ont pour somme $1$, donc on calcule $1 - \frac{1}{4}$.`,
        r`On conclut : la probabilité de $E$ est $\frac{3}{4}$.`
      ],
      retenir: r`« Au moins un » se traite souvent par l'événement contraire, « aucun ».`
    }
  ];
const NOMS = ['Lina', 'Omar', 'Zoé', 'Hugo', 'Inès', 'Malo', 'Jade', 'Noé', 'Sami', 'Rose'];
const tableurStat = () => {
    const [titre, lo, hi] = pick([['Livres lus', 1, 15], ['Points', 5, 40], ['Taille du plant (cm)', 8, 60], ['Tours de piste', 2, 18]]), v = Array.from({ length: 5 }, () => rnd(lo, hi)), noms = G.shuffle(NOMS.slice()).slice(0, 5), s = (l) => l.reduce((a, b) => a + b, 0);
    const [f, val, ex] = pick([
      ['=SOMME(B2:B6)', s(v), r`On additionne les cinq valeurs : $${v.join(' + ')} = ${s(v)}$.`], ['=MOYENNE(B2:B6)', s(v) / 5, r`On additionne les cinq valeurs, puis on divise par $5$ : $${s(v)} \div 5 = ${nb(s(v) / 5)}$.`],
      ['=SOMME(B3:B5)', s(v.slice(1, 4)), r`Seules les cellules B3, B4 et B5 comptent : $${v.slice(1, 4).join(' + ')} = ${s(v.slice(1, 4))}$.`], ['=MAX(B2:B6)-MIN(B2:B6)', Math.max(...v) - Math.min(...v), r`On soustrait la plus petite valeur de la plus grande : $${Math.max(...v)} - ${Math.min(...v)} = ${Math.max(...v) - Math.min(...v)}$. C'est l'étendue de la série.`],
      ['=MOYENNE(B2;B6)', (v[0] + v[4]) / 2, r`Avec un point-virgule, on ne prend que les deux cellules B2 et B6 : $(${v[0]} + ${v[4]}) \div 2 = ${nb((v[0] + v[4]) / 2)}$. Les deux points auraient désigné toute la plage.`]
    ]);
    return exo({
      title: 'Tableur : SOMME, MOYENNE, MAX et MIN', skill: 'Lire une fonction statistique du tableur',
      statement: `Voici une feuille de calcul.\n\n| | A | B |\n|:---:|:---|:---:|\n| **1** | Élève | ${titre} |\n${v.map((x, i) => `| **${i + 2}** | ${noms[i]} | $${x}$ |`).join('\n')}\n\nDans la cellule B7, on écrit ${cellule(f)}.\n\n**Quel nombre s'affiche ?**`, answer: rep(val), placeholder: 'Un nombre',
      hint1: 'Entourez d\'abord les cellules concernées par la formule.', hint2: '« B2:B6 » désigne toutes les cellules de B2 à B6. « B2;B6 » désigne seulement ces deux cellules.', solution: ex
    });
  };
const etirer = () => {
    const cols = ['Lundi', 'Mardi', 'Jeudi'], T = Array.from({ length: 4 }, () => cols.map(() => rnd(8, 60))), noms = G.shuffle(['CP', 'CE1', 'CE2', 'CM1', 'CM2']).slice(0, 4), j = rnd(1, 2), L = 'BCD', col = (k) => T.map((l) => l[k]), s = col(j).reduce((a, b) => a + b, 0), m = rnd(0, 2);
    const f = [`=SOMME(B2:B5)`, `=B2+B3-B5`, `=MOYENNE(B2:B5)`][m], v = [s, T[0][j] + T[1][j] - T[3][j], s / 4][m];
    if (v < 0) return etirer();
    return exo({
      title: 'Tableur : étirer une formule vers la droite', skill: 'Prévoir l\'effet de la recopie d\'une formule',
      statement: `Voici le nombre de repas servis à la cantine.\n\n| | A | B | C | D |\n|:---:|:---:|:---:|:---:|:---:|\n| **1** | Classe | ${cols.join(' | ')} |\n${T.map((l, i) => `| **${i + 2}** | ${noms[i]} | ${l.map((x) => `$${x}$`).join(' | ')} |`).join('\n')}\n\nDans la cellule B6, on écrit ${cellule(f)}. On étire cette formule vers la droite, jusqu'à D6.\n\n**Quel nombre s'affiche dans la cellule ${L[j]}6 ?**`, answer: rep(v), placeholder: 'Un nombre',
      hint1: `Écrivez la formule que contient la cellule ${L[j]}6.`, hint2: 'Quand on étire vers la droite, les lettres des colonnes avancent et les numéros de ligne ne changent pas.',
      solution: `Dans ${L[j]}6, la formule devient ${cellule(f.replace(/B/g, L[j]))}. ` + [r`On calcule $${col(j).join(' + ')} = ${s}$.`, r`On calcule $${T[0][j]} + ${T[1][j]} - ${T[3][j]} = ${v}$.`, r`On calcule $(${col(j).join(' + ')}) \div 4 = ${nb(v)}$.`][m]
    });
  };
const croise = () => { const [l, c] = pick([[['Filles', 'Garçons'], ['Football', 'Danse', 'Judo']], [['CM1', 'CM2'], ['À pied', 'En car', 'En voiture']], [['Matin', 'Soir'], ['Adultes', 'Enfants', 'Groupes']]]); return { l, c, t: l.map(() => c.map(() => rnd(4, 38))) }; };
const tabCroise = ({ l, c, t }, voir) => {
    const s = (a) => a.reduce((x, y) => x + y, 0), M = t.map((x) => x.concat(s(x))); M.push(M[0].map((x, j) => x + M[1][j]));
    return { M, md: `| | ${c.join(' | ')} | Total |\n|:---|:---:|:---:|:---:|:---:|\n${M.map((x, i) => `| ${i < 2 ? l[i] : 'Total'} | ${x.map((v, j) => (voir(i, j) ? `$${v}$` : voir(i, j) === null ? '**?**' : '')).join(' | ')} |`).join('\n')}` };
  };
const croiseTrou = () => {
    const d = croise(), i = rnd(0, 1), j = rnd(0, 2), k = pick([0, 1, 2].filter((x) => x !== j)), mode = rnd(0, 1);
    const { M, md } = tabCroise(d, (a, b) => (a === i && b === j ? null : !(mode && ((a === i && b === k) || (a === 1 - i && b === j)))));
    const v = M[i][j], autre = M[1 - i][k], tot = M[2][k];
    return exo({
      title: 'Compléter un tableau croisé', skill: 'Utiliser les totaux d\'un tableau à double entrée', statement: `Le tableau croise deux renseignements. Certaines cases sont effacées.\n\n${md}\n\n**Quel nombre faut-il écrire à la place du point d'interrogation ?**`, answer: String(v), placeholder: 'Un entier',
      hint1: 'Cherchez une ligne ou une colonne où il ne manque qu\'un nombre.', hint2: 'Le total d\'une ligne ou d\'une colonne est la somme de ses cases.',
      solution: mode ? r`Colonne « ${d.c[k]} » : $${tot} - ${autre} = ${M[i][k]}$. Puis, sur la ligne « ${d.l[i]} » : $${M[i][3]} - ${M[i].slice(0, 3).filter((_, b) => b !== j).join(' - ')} = ${v}$.` : r`Sur la ligne « ${d.l[i]} » : $${M[i][3]} - ${M[i].slice(0, 3).filter((_, b) => b !== j).join(' - ')} = ${v}$.

**Contrôle.** Colonne « ${d.c[j]} » : $${M[0][j]} + ${M[1][j]} = ${M[2][j]}$.`
    });
  };
const croiseProba = () => {
    const d = croise(), { M, md } = tabCroise(d, () => true), i = rnd(0, 1), j = rnd(0, 2), N = M[2][3], A = `« ${d.l[i]} »`, B = `« ${d.c[j]} »`;
    const [q, n, t, ex] = pick([
      [`On choisit au hasard une fiche parmi toutes. **Quelle est la probabilité qu'elle porte à la fois ${A} et ${B} ?**`, M[i][j], N, `La case qui croise ${A} et ${B} contient $${M[i][j]}$, sur un total général de $${N}$.`],
      [`On choisit au hasard une fiche parmi toutes. **Quelle est la probabilité qu'elle porte ${A} ou ${B} (ou les deux) ?**`, M[i][3] + M[2][j] - M[i][j], N, `On ajoute les deux totaux et on retire la case commune, comptée deux fois : $${M[i][3]} + ${M[2][j]} - ${M[i][j]} = ${M[i][3] + M[2][j] - M[i][j]}$, sur un total général de $${N}$.`],
      [`On choisit au hasard une fiche **parmi celles qui portent ${A}**. **Quelle est la probabilité qu'elle porte ${B} ?**`, M[i][j], M[i][3], `On ne regarde que la ligne ${A} : son total est $${M[i][3]}$, et la case ${B} contient $${M[i][j]}$.`],
      [`On choisit au hasard une fiche **parmi celles qui portent ${B}**. **Quelle est la probabilité qu'elle porte ${A} ?**`, M[i][j], M[2][j], `On ne regarde que la colonne ${B} : son total est $${M[2][j]}$, et la case ${A} contient $${M[i][j]}$.`]
    ]);
    return exo({
      title: 'Probabilité dans un tableau croisé', skill: 'Choisir le bon total pour une probabilité', statement: `Pour une enquête, chaque personne a rempli une fiche. Le tableau donne le nombre de fiches.\n\n${md}\n\n${q} *(fraction)*`, answer: fracRep(n, t), placeholder: 'Ex. : 3/20',
      hint1: 'Parmi quelles fiches fait-on le tirage ? Leur nombre est le dénominateur.', hint2: 'Relisez la question : « et », « ou » et « parmi » ne désignent pas les mêmes cases.', solution: r`${ex}

La probabilité est $${frac(n, t)}${simp(n, t)}$.`
    });
  };
const boites = (L, noms) => {
    const X = (v) => 66 + v * 13, h = 30 + L.length * 46;
    return svg(345, h + 26, L.map((b, i) => `Boîte à moustaches ${noms[i]} : minimum ${b[0]}, premier quartile ${b[1]}, médiane ${b[2]}, troisième quartile ${b[3]}, maximum ${b[4]}`).join('. ') + '. Axe gradué de 0 à 20.',
      Array.from({ length: 21 }, (_, v) => ln(X(v), 14, X(v), h, C.m, v % 5 ? 0.3 : 0.8) + (v % 2 ? '' : tx(X(v), h + 17, v, C.t, 'middle', 12))).join('') + ln(X(0), h, X(20), h)
      + L.map((b, i) => { const y = 38 + i * 46, c = [C.b, C.o][i]; return tx(6, y + 5, noms[i], c, 'start', 13) + ln(X(b[0]), y, X(b[1]), y, c, 2) + ln(X(b[3]), y, X(b[4]), y, c, 2) + ln(X(b[0]), y - 8, X(b[0]), y + 8, c, 2) + ln(X(b[4]), y - 8, X(b[4]), y + 8, c, 2) + po([[X(b[1]), y - 13], [X(b[3]), y - 13], [X(b[3]), y + 13], [X(b[1]), y + 13]], c, c, 0.16, 2) + ln(X(b[2]), y - 13, X(b[2]), y + 13, c, 3); }).join(''));
  };
const serie = () => { let b; do { b = Array.from({ length: 5 }, () => rnd(1, 20)).sort((x, y) => x - y); } while (b.some((v, i) => i && v - b[i - 1] < 1)); return b; };
const boiteLire = (tier) => {
    const b = serie(), n = 20 * rnd(2, 12), [q, v, s, h] = tier === 1 ? pick([
      ['**Quelle est la médiane de la série ?**', b[2], r`La médiane est repérée par le trait épais à l'intérieur de la boîte : $${b[2]}$.`, 'La médiane est le trait placé à l\'intérieur de la boîte.'],
      ['**Quelle est l\'étendue de la série ?**', b[4] - b[0], r`L'étendue est la différence entre le maximum et le minimum, les bouts des moustaches : $${b[4]} - ${b[0]} = ${b[4] - b[0]}$.`, 'L\'étendue va d\'un bout à l\'autre des moustaches.'],
      ['**Quel est l\'écart interquartile de la série ?**', b[3] - b[1], r`C'est la longueur de la boîte : $Q_3 - Q_1 = ${b[3]} - ${b[1]} = ${b[3] - b[1]}$.`, r`L'écart interquartile est $Q_3 - Q_1$ : la longueur de la boîte.`]
    ]) : pick([
      [r`La série compte $${n}$ notes. **Combien de notes, au minimum, sont inférieures ou égales à $${b[1]}$ ?**`, n / 4, r`$${b[1]}$ est le premier quartile : au moins un quart des notes lui sont inférieures ou égales. $${n} \div 4 = ${n / 4}$.`, r`$${b[1]}$ est le premier quartile.`],
      [r`La série compte $${n}$ notes. **Combien de notes, au minimum, sont inférieures ou égales à $${b[2]}$ ?**`, n / 2, r`$${b[2]}$ est la médiane : au moins la moitié des notes lui sont inférieures ou égales. $${n} \div 2 = ${n / 2}$.`, r`$${b[2]}$ est la médiane.`],
      [r`La série compte $${n}$ notes. **Combien de notes, au minimum, sont inférieures ou égales à $${b[3]}$ ?**`, n * 3 / 4, r`$${b[3]}$ est le troisième quartile : au moins les trois quarts des notes lui sont inférieures ou égales. $${frac(3, 4)} \times ${n} = ${n * 3 / 4}$.`, r`$${b[3]}$ est le troisième quartile.`]
    ]);
    return exo({ title: tier === 1 ? 'Lire une boîte à moustaches' : 'Boîte à moustaches : combien de valeurs ?', skill: 'Interpréter une boîte à moustaches', statement: `Le diagramme résume une série de notes sur $20$.${boites([b], ['Notes'])}${q}`, answer: String(v), placeholder: 'Un entier', hint1: 'Repérez, de gauche à droite : le minimum, le premier quartile, la médiane, le troisième quartile et le maximum.', hint2: h, solution: s });
  };
const deuxBoites = () => {
    let a, b; do { a = serie(); b = serie(); } while (a[2] === b[2] || a[3] - a[1] === b[3] - b[1] || a[4] - a[0] === b[4] - b[0] || a[1] === b[1] || a[3] === b[2]);
    const e = (x) => x[4] - x[0], q = (x) => x[3] - x[1], P = [
      ['La classe A a la médiane la plus grande.', a[2] > b[2], r`Médianes : $${a[2]}$ pour A et $${b[2]}$ pour B.`], ['L\'étendue est plus grande dans la classe A.', e(a) > e(b), r`Étendues : $${e(a)}$ pour A et $${e(b)}$ pour B.`],
      ['L\'écart interquartile est plus grand dans la classe B.', q(b) > q(a), r`Écarts interquartiles : $${q(a)}$ pour A et $${q(b)}$ pour B.`], [r`Dans la classe A, au moins la moitié des notes sont supérieures ou égales à $${b[2]}$.`, a[2] >= b[2], a[2] >= b[2] ? r`La médiane de A est $${a[2]}$, donc au moins la moitié des notes atteignent $${a[2]}$, et $${a[2]} \geq ${b[2]}$.` : null],
      [r`Dans la classe B, au moins trois quarts des notes sont supérieures ou égales à $${b[1]}$.`, true, r`$${b[1]}$ est le premier quartile de B.`], ['La meilleure note de B est supérieure à la meilleure note de A.', b[4] > a[4], r`Maximums : $${a[4]}$ pour A et $${b[4]}$ pour B.`],
      [r`Dans la classe A, trois quarts des notes sont strictement supérieures à $${a[3]}$.`, false, r`$${a[3]}$ est le troisième quartile : au moins trois quarts des notes lui sont inférieures ou égales.`]
    ].filter((p) => p[2]).map(([t, v, p]) => ({ t, v, p }));
    let ch; do { ch = G.shuffle(P.slice()).slice(0, 4); } while (!ch.some((p) => p.v) || ch.every((p) => p.v));
    return G._multiQuestion({
      titre: 'Comparer deux classes avec des boîtes à moustaches', competence: 'Comparer deux séries par leur position et leur dispersion', sujet: `Deux classes ont passé la même évaluation, notée sur $20$.${boites([a, b], ['A', 'B'])}`, propositions: ch,
      indice: 'Écrivez les cinq nombres lus sur chaque diagramme avant de juger.', indice2: 'La boîte contient au moins la moitié des valeurs. Le trait à l\'intérieur est la médiane, et non la moyenne.'
    });
  };
const formuleFixe = () => {
    const h = rnd(0, 1), v = Array.from({ length: 4 }, () => 5 * rnd(1, 12)), s = v.reduce((a, b) => a + b, 0), cats = pick([['Pomme', 'Poire', 'Kiwi', 'Banane'], ['Vélo', 'Marche', 'Bus', 'Voiture'], ['Roman', 'BD', 'Conte', 'Album']]);
    const tab = h ? `| | A | B | C | D | E | F |\n|:---:|:---:|:---:|:---:|:---:|:---:|:---:|\n| **1** | Choix | ${cats.join(' | ')} | Total |\n| **2** | Effectif | ${v.map((x) => `$${x}$`).join(' | ')} | $${s}$ |\n| **3** | Fréquence | | | | | |` : `| | A | B | C |\n|:---:|:---:|:---:|:---:|\n| **1** | Choix | Effectif | Fréquence |\n${v.map((x, i) => `| **${i + 2}** | ${cats[i]} | $${x}$ | |`).join('\n')}\n| **6** | Total | $${s}$ | |`;
    const o = h ? ['=B2/$F2', '=B2/F2', '=B2/F$2', '=$B2/$F2'] : ['=B2/B$6', '=B2/B6', '=B2/$B6', '=B$2/B$6'];
    return qcm({
      title: 'Tableur : fixer une cellule avec le symbole dollar', skill: 'Distinguer référence relative et référence absolue',
      statement: `Voici une feuille de calcul.\n\n${tab}\n\nOn veut calculer toutes les fréquences avec une seule formule, écrite dans la cellule ${h ? 'B3, puis étirée vers la droite jusqu\'à E3' : 'C2, puis étirée vers le bas jusqu\'à C5'}.\n\n**Quelle formule convient ?**`, options: o.map(cellule),
      hint1: 'Écrivez la formule obtenue dans la cellule suivante, pour chaque proposition.', hint2: `Le symbole ${cellule('$')} fixe ce qui est écrit juste après lui : une colonne ou une ligne. Quand on étire vers ${h ? 'la droite, ce sont les lettres' : 'le bas, ce sont les numéros de ligne'} qui changent.`,
      solution: `La formule ${cellule(o[0])} convient. L'effectif change à chaque recopie, mais le total doit rester le même : il faut fixer ${h ? 'la colonne F' : 'la ligne 6'}.\n\nAvec ${cellule(o[1])}, ${h ? 'la cellule C3 contiendrait ' + cellule('=C2/G2') : 'la cellule C3 contiendrait ' + cellule('=B3/B7')} : la cellule du total est vide à cet endroit, et le tableur signale une division par zéro. ${cellule(o[2])} a le même défaut, car le symbole ne fixe pas ce qui change. ${cellule(o[3])} donne partout la même fréquence, puisque l'effectif est fixé lui aussi.`
    });
  };
const noteCorrigee = () => {
    const n = pick([20, 24, 25, 30, 32, 40]), m = rnd(16, 28) / 2, a = rnd(2, 9), b = a + pick([4, 5, 6, 8, 10].filter((d) => Number.isInteger(d / n * 1000))), v = net(m + (b - a) / n);
    return exo({
      title: 'Corriger une note mal saisie', skill: 'Raisonner sur le total des valeurs', statement: r`La moyenne d'un groupe de $${n}$ élèves est $${nb(m)}$. Le professeur s'aperçoit qu'il a saisi $${a}$ au lieu de $${b}$ pour un élève.

**Quelle est la moyenne corrigée ?** *(valeur exacte)*`, answer: rep(v), placeholder: 'Un nombre décimal',
      hint1: 'De combien le total des points augmente-t-il ?', hint2: r`L'erreur de $${b - a}$ points se partage entre les $${n}$ élèves.`,
      solution: r`Le total des points augmente de $${b} - ${a} = ${b - a}$. La moyenne augmente donc de $${b - a} \div ${n} = ${nb((b - a) / n)}$.

La moyenne corrigée est $${nb(m)} + ${nb((b - a) / n)} = ${nb(v)}$.

**Contrôle.** $${n} \times ${nb(m)} + ${b - a} = ${nb(n * m + b - a)}$, et $${nb(n * m + b - a)} \div ${n} = ${nb(v)}$.`
    });
  };
const croisePourcent = () => {
    let N, p, q, t, a, b; do { N = 100 * rnd(2, 8); p = 5 * rnd(6, 16); q = 5 * rnd(2, 16); t = 5 * rnd(2, 16); a = N * p * q / 1e4; b = N * (100 - p) * t / 1e4; } while (!Number.isInteger(a) || !Number.isInteger(b) || q === t);
    return exo({
      title: 'Des pourcentages au tableau croisé', skill: 'Organiser des données pour calculer une probabilité', statement: r`Dans une école de $${N}$ élèves, $${p}\,\%$ mangent à la cantine. Parmi ceux qui mangent à la cantine, $${q}\,\%$ viennent en car. Parmi les autres, $${t}\,\%$ viennent en car.

On choisit au hasard un élève **qui vient en car**. **Quelle est la probabilité qu'il mange à la cantine ?** *(fraction)*`, answer: fracRep(a, a + b), placeholder: 'Ex. : 3/20',
      hint1: 'Construisez un tableau croisé d\'effectifs : cantine ou non, car ou non.', hint2: 'Le tirage se fait seulement parmi les élèves qui viennent en car : leur nombre est le dénominateur.',
      solution: r`Cantine : $${N * p / 100}$ élèves, dont $${N * p / 100} \times ${nb(q / 100)} = ${a}$ viennent en car. Autres : $${N - N * p / 100}$ élèves, dont $${N - N * p / 100} \times ${nb(t / 100)} = ${b}$ viennent en car.

| | Cantine | Pas de cantine | Total |
|:---|:---:|:---:|:---:|
| En car | $${a}$ | $${b}$ | $${a + b}$ |
| Autrement | $${N * p / 100 - a}$ | $${N - N * p / 100 - b}$ | $${N - a - b}$ |
| Total | $${N * p / 100}$ | $${N - N * p / 100}$ | $${N}$ |

Parmi les $${a + b}$ élèves qui viennent en car, $${a}$ mangent à la cantine : la probabilité est $${frac(a, a + b)}${simp(a, a + b)}$.`
    });
  };
const effectifInconnu = () => {
    let n, m1, m2, m, x; do { n = rnd(12, 30); m1 = rnd(18, 30) / 2; m2 = rnd(18, 32) / 2; m = rnd(Math.min(m1, m2) * 5 + 1, Math.max(m1, m2) * 5 - 1) / 5; x = n * (m - m1) / (m2 - m); } while (m1 === m2 || Math.abs(x - Math.round(x)) > 1e-9 || x < 8 || x > 35); x = Math.round(x);
    return exo({
      title: 'Retrouver un effectif à partir des moyennes', skill: 'Mettre en équation un problème de moyennes', statement: r`Une classe de $${n}$ élèves a pour moyenne $${nb(m1)}$. Une autre classe a pour moyenne $${nb(m2)}$. La moyenne de l'ensemble des élèves des deux classes est $${nb(m)}$.

**Combien y a-t-il d'élèves dans la seconde classe ?**`, answer: String(x), placeholder: 'Un entier',
      hint1: r`Notez $x$ l'effectif cherché et écrivez le total des points de chaque classe.`, hint2: r`$${n} \times ${nb(m1)} + ${nb(m2)} \times x = ${nb(m)} \times (${n} + x)$.`,
      solution: r`Avec $x$ élèves dans la seconde classe, le total des points est $${nb(n * m1)} + ${nb(m2)} \times x$. C'est aussi $${nb(m)} \times (${n} + x) = ${nb(n * m)} + ${nb(m)} \times x$.

On obtient $${nb(Math.abs(m2 - m))} \times x = ${nb(Math.abs(n * (m - m1)))}$, donc $x = ${x}$.

**Autre idée.** L'écart à la moyenne se compense : $${n} \times ${nb(Math.abs(m - m1))} = ${nb(n * Math.abs(m - m1))}$ d'un côté, $${x} \times ${nb(Math.abs(m2 - m))} = ${nb(x * Math.abs(m2 - m))}$ de l'autre.`
    });
  };
const deuxBoules = () => {
    const a = rnd(2, 7), b = rnd(2, 7, [a]), n = a + b, f = a * (a - 1) + b * (b - 1), [x, y] = pick([['rouges', 'vertes'], ['noires', 'blanches'], ['bleues', 'jaunes']]);
    return exo({
      title: 'Deux tirages sans remise : même couleur', skill: 'Traiter une expérience à deux épreuves', statement: r`Un sac contient $${a}$ boules ${x} et $${b}$ boules ${y}, indiscernables au toucher. On tire une boule, on la garde, puis on en tire une seconde.

**Quelle est la probabilité d'obtenir deux boules de la même couleur ?** *(fraction)*`, answer: fracRep(f, n * (n - 1)), placeholder: 'Ex. : 7/15',
      hint1: 'Combien reste-t-il de boules dans le sac au second tirage ?', hint2: 'Construisez un arbre, puis ajoutez les probabilités des deux chemins qui conviennent.',
      solution: r`Au premier tirage, il y a $${n}$ boules ; au second, il en reste $${n - 1}$.

Deux ${x} : $${frac(a, n)} \times ${frac(a - 1, n - 1)} = ${frac(a * (a - 1), n * (n - 1))}$. Deux ${y} : $${frac(b, n)} \times ${frac(b - 1, n - 1)} = ${frac(b * (b - 1), n * (n - 1))}$.

La probabilité cherchée est la somme : $${frac(f, n * (n - 1))}${simp(f, n * (n - 1))}$.`
    });
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_crpe-07'(tier) {
      return tire(tier, {
        1: [tableurStat, croiseTrou, boiteLire], 2: [etirer, croiseProba, boiteLire, () => prevoir(ELEVE_07)],
        3: [formuleFixe, deuxBoites, noteCorrigee, () => analyser(ELEVE_07), () => juger(AFFIRM_07, 3), () => ordonner(pick(PREUVES_07))], 4: [croisePourcent, effectifInconnu, deuxBoules, () => juger(AFFIRM_07, 4), () => ordonner(pick(PREUVES_07))]
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["crpe-07"] = "c2aaec";

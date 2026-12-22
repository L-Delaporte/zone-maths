// Fichier généré par scripts/build_chapters.js d'après js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const SOURCES = {
'crpe-09': ['6G3', '6G4', '5G3', '4G2', 'G0', 'G1', 'G2', 'G2bis', 'G7', '4G1']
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
const net = (x) => +Number(x).toFixed(8);
const nb = (x) => { const [e, d] = String(net(Math.abs(x))).split('.'); return (x < 0 ? '-' : '') + G.formatThousands(+e) + (d ? `{,}${d}` : ''); };
const rep = (x) => String(net(x)).replace('.', ',');
const fig = (x) => rep(x).replace('-', '−');
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const frac = (a, b) => r`\dfrac{${a}}{${b}}`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const C = { t: 'var(--text-main, #0f172a)', m: 'var(--text-muted, #64748b)', b: 'var(--fig-bleu, #2563eb)', r: 'var(--fig-rouge, #dc2626)', v: 'var(--fig-vert, #047857)', o: 'var(--fig-orange, #b45309)' };
const f1 = (x) => +x.toFixed(1);
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round">${body}</g></svg>\n\n`;
const ln = (x1, y1, x2, y2, c = C.t, w = 1.8, dash = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const tx = (x, y, s, c = C.t, a = 'middle', z = 14) => `<text x="${f1(x)}" y="${f1(y)}" fill="${c}" text-anchor="${a}" font-size="${z}" font-weight="700">${s}</text>`;
const po = (pts, c = C.t, fill = 'none', op = 0.15, w = 1.8) => `<polygon points="${pts.map((p) => p.map(f1).join(',')).join(' ')}" fill="${fill}" fill-opacity="${op}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const arc = (S, A, B, R, c, lab, k = 1.75) => {
    const u = Math.atan2(A[1] - S[1], A[0] - S[0]); let d = Math.atan2(B[1] - S[1], B[0] - S[0]) - u; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    const p = (t, q) => [S[0] + q * Math.cos(t), S[1] + q * Math.sin(t)], a = p(u, R), b = p(u + d, R), m = p(u + d / 2, R * k);
    return `<path d="M ${f1(a[0])} ${f1(a[1])} A ${R} ${R} 0 0 ${d > 0 ? 1 : 0} ${f1(b[0])} ${f1(b[1])}" fill="none" stroke="${c}" stroke-width="1.8"/>` + tx(m[0], m[1] + 5, lab, c, 'middle', 13);
  };
const droit = (S, A, B, k = 10) => { const u = (P) => { const n = Math.hypot(P[0] - S[0], P[1] - S[1]); return [(P[0] - S[0]) / n * k, (P[1] - S[1]) / n * k]; }, a = u(A), b = u(B); return `<polyline points="${[[S[0] + a[0], S[1] + a[1]], [S[0] + a[0] + b[0], S[1] + a[1] + b[1]], [S[0] + b[0], S[1] + b[1]]].map((p) => p.map(f1).join(',')).join(' ')}" fill="none" stroke="${C.r}" stroke-width="1.5"/>`; };
const analyser = (sujets) => G._crpeAnalyser(sujets);
const prevoir = (sujets) => G._crpePrevoir(sujets);
const juger = (banque, tier) => G._crpeJuger(banque, tier);
const ordonner = (o) => G._crpeOrdonner(o);
const TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [10, 24, 26], [20, 21, 29], [18, 24, 30], [16, 30, 34]];
const ELEVE_09 = [
    {
      consigne: 'On donne les deux côtés de l\'angle droit d\'un triangle rectangle, en centimètres. On demande la longueur de l\'hypoténuse.', texte: true, tirer: () => pick(TRI), montre: ([a, b]) => r`côtés de $${a}$ cm et $${b}$ cm`,
      juste: { f: ([, , c]) => c, t: 'On additionne les carrés des deux côtés, puis on prend la racine carrée du résultat.' },
      regles: [
        { t: 'Il additionne les deux côtés.', f: ([a, b]) => a + b, o: r`Il pense que $\sqrt{a^2 + b^2} = a + b$. L'inégalité triangulaire montre que c'est impossible : l'hypoténuse est plus courte que ce trajet.` },
        { t: 'Il additionne les carrés et oublie la racine carrée.', f: ([a, b]) => a * a + b * b, o: 'Il donne l\'aire du carré construit sur l\'hypoténuse. Un dessin à l\'échelle montre que la longueur est bien trop grande.' },
        { t: 'Il double chaque côté au lieu de l\'élever au carré, puis additionne.', f: ([a, b]) => 2 * a + 2 * b, o: 'Il lit l\'exposant 2 comme une multiplication par 2. On revient à l\'aire d\'un carré.' },
        { t: 'Il multiplie les deux côtés.', f: ([a, b]) => a * b, o: 'Il calcule l\'aire d\'un rectangle. On lui demande ce que représente chaque nombre : une longueur ou une aire ?' }
      ], piste: r`Calculez $a + b$, $a \times b$ et $a^2 + b^2$ pour chaque triangle.`
    },
    {
      consigne: r`Dans un triangle $ABC$, $M$ est un point de $[AB]$, $N$ un point de $[AC]$, et les droites $(MN)$ et $(BC)$ sont parallèles. On demande la longueur $BC$, en centimètres.`, texte: true, tirer: () => [rnd(2, 9), rnd(2, 14), rnd(2, 12)], valide: ([a, b]) => a !== b, montre: ([a, b, m]) => r`$AM = ${a}$, $MB = ${b}$, $MN = ${m}$`,
      juste: { f: ([a, b, m]) => m * (a + b) / a, t: r`$AB = AM + MB$, puis $\frac{AM}{AB} = \frac{MN}{BC}$.` },
      regles: [
        { t: r`Il utilise $MB$ à la place de $AB$ dans les quotients.`, f: ([a, b, m]) => m * b / a, o: r`Il prend les longueurs lues sur la figure. On lui fait repasser en deux couleurs les triangles $AMN$ et $ABC$ : leurs côtés partent tous deux de $A$.` },
        { t: r`Il ajoute $MB$ à $MN$.`, f: ([, b, m]) => m + b, o: 'C\'est le modèle additif : « j\'ajoute la même longueur partout ». Un agrandissement multiplie les longueurs, il n\'ajoute pas.' },
        { t: r`Il multiplie $MN$ par $AB$ et oublie de diviser par $AM$.`, f: ([a, b, m]) => m * (a + b), o: 'Il n\'écrit pas l\'égalité des quotients. On lui fait calculer le coefficient d\'agrandissement avant toute chose.' },
        { t: r`Il pense que $MN$ est la moitié de $BC$.`, f: ([, , m]) => 2 * m, o: 'Il applique le théorème des milieux sans vérifier son hypothèse : ici, M n\'est pas le milieu.' }
      ], piste: r`Faites un croquis et écrivez la longueur $AB$.`
    }
  ];
const AFFIRM_09 = {
    titre: 'Triangles : juger des affirmations', sujet: 'On ne considère que des triangles non aplatis.', indice2: 'Dessinez un triangle très pointu, un triangle rectangle et un triangle équilatéral.',
    vrais: [
      [r`Un triangle ne peut pas avoir deux angles obtus.`, r`Leur somme dépasserait déjà $180°$.`],
      [r`Un triangle isocèle qui a un angle de $60°$ est toujours équilatéral.`, r`Si c'est l'angle au sommet, les deux autres valent $(180 - 60) \div 2 = 60$. Si c'est un angle à la base, l'autre aussi, et le troisième vaut $60°$.`],
      [r`Dans un triangle rectangle, les deux angles aigus ont pour somme $90°$.`, r`$180 - 90 = 90$.`],
      [r`Dans un triangle rectangle, l'hypoténuse est le côté le plus long.`, r`Son carré est la somme des carrés des deux autres côtés : il est plus grand que chacun d'eux.`],
      [r`Dans un triangle rectangle, le milieu de l'hypoténuse est à égale distance des trois sommets.`, r`C'est le centre du cercle circonscrit.`],
      [r`La droite qui passe par les milieux de deux côtés d'un triangle est parallèle au troisième côté.`, r`C'est le théorème des milieux, un cas particulier de la réciproque de Thalès.`]
    ],
    faux: [
      [r`Il existe un triangle dont les côtés mesurent $3$ cm, $4$ cm et $8$ cm.`, r`$3 + 4 = 7 < 8$ : l'inégalité triangulaire n'est pas vérifiée.`],
      [r`Deux triangles qui ont les mêmes angles sont toujours superposables.`, r`Contre-exemple : deux triangles équilatéraux de côtés $2$ cm et $5$ cm. Ils sont seulement semblables.`],
      [r`Un triangle ne peut pas être à la fois rectangle et isocèle.`, r`Contre-exemple : la moitié d'un carré coupé selon une diagonale.`],
      [r`Pour prouver qu'un triangle est rectangle, il suffit de le vérifier avec une équerre.`, r`Une mesure n'est jamais exacte. On utilise la réciproque du théorème de Pythagore, ou les angles.`],
      [r`Le triangle de côtés $6$, $7$ et $9$ est rectangle.`, r`$9^2 = 81$, mais $6^2 + 7^2 = 85$. D'après la contraposée du théorème de Pythagore, il n'est pas rectangle.`],
      [r`Si l'on double tous les côtés d'un triangle, ses angles doublent.`, r`Les angles ne changent pas dans un agrandissement.`]
    ]
  };
const PREUVES_09 = [
    () => ({
      titre: 'Ordonner une preuve : somme des angles d\'un triangle', sujet: r`$ABC$ est un triangle. On veut démontrer que la somme de ses trois angles vaut $180°$.`,
      etapes: [
        r`On trace la droite $(d)$ parallèle à $(BC)$ qui passe par $A$.`,
        r`Cette parallèle forme avec les droites $(AB)$ et $(AC)$ deux couples d'angles alternes-internes.`,
        r`Les droites étant parallèles, les angles de chaque couple sont égaux : on retrouve en $A$ les angles $\widehat{ABC}$ et $\widehat{ACB}$.`,
        r`Ces deux angles et l'angle $\widehat{BAC}$ sont côte à côte le long de $(d)$ : ils forment un angle plat.`,
        r`Un angle plat mesure $180°$, donc $\widehat{ABC} + \widehat{BAC} + \widehat{ACB} = 180°$.`
      ],
      retenir: r`Découper les trois coins et les accoler montre le résultat aux élèves. Seule cette démonstration le prouve pour tous les triangles.`
    }),
    () => {
      const [am, ab, an, ac] = pick([[4, 10, 5, 12], [3, 8, 4, 11], [6, 9, 8, 13], [2, 5, 3, 8], [5, 7, 6, 9]]); return {
        titre: 'Ordonner une rédaction : droites non parallèles', redaction: true, sujet: r`Dans le triangle $ABC$, $M$ est un point de $[AB]$ et $N$ un point de $[AC]$. On donne $AM = ${am}$, $AB = ${ab}$, $AN = ${an}$ et $AC = ${ac}$. On veut montrer que $(MN)$ et $(BC)$ ne sont pas parallèles.`,
        etapes: [
          r`On calcule séparément les deux quotients : $\frac{AM}{AB} = \frac{${am}}{${ab}}$ et $\frac{AN}{AC} = \frac{${an}}{${ac}}$.`,
          r`Pour les comparer, on calcule les produits en croix : $${am} \times ${ac} = ${am * ac}$ et $${ab} \times ${an} = ${ab * an}$.`,
          r`Ces deux produits sont différents, donc $\frac{AM}{AB} \neq \frac{AN}{AC}$.`,
          r`Or, si les droites étaient parallèles, ces quotients seraient égaux, d'après le théorème de Thalès.`,
          r`On conclut, par contraposée : $(MN)$ et $(BC)$ ne sont pas parallèles.`
        ],
        retenir: r`Quotients différents : contraposée du théorème de Thalès. Quotients égaux : réciproque.` };
    },
    () => ({
      titre: 'Ordonner une preuve : le théorème de Pythagore par les aires', sujet: r`On place, dans un carré de côté $a + b$, quatre triangles rectangles identiques de côtés $a$, $b$ et d'hypoténuse $c$, un dans chaque coin. On admet que la partie centrale est un carré de côté $c$. On veut démontrer que $a^2 + b^2 = c^2$.`,
      etapes: [
        r`Le grand carré a pour aire $(a + b)^2$.`,
        r`On développe cette première expression : l'aire est $a^2 + 2ab + b^2$.`,
        r`On calcule maintenant la même aire par découpage : quatre triangles et le carré central, soit $4 \times \frac{ab}{2} + c^2 = 2ab + c^2$.`,
        r`Les deux calculs donnent la même aire : $a^2 + 2ab + b^2 = 2ab + c^2$.`,
        r`On soustrait $2ab$ aux deux membres de cette égalité : $a^2 + b^2 = c^2$.`
      ],
      retenir: r`Calculer la même aire de deux façons est une idée très féconde : elle sert aussi pour les identités remarquables.`
    })
  ];
const tri = (b, c, w = 150, x0 = 70, y1 = 150) => { const T = (d) => Math.tan(d * Math.PI / 180), k = 1 / T(b) + 1 / T(c), h = w / k, z = h > 125 ? 125 / h : 1; return { B: [x0, y1], C: [x0 + w * z, y1], A: [x0 + h * z / T(b), y1 - h * z] }; };
const exterieur = (tier) => {
    let a, b; if (tier === 1) { do { a = rnd(35, 95); b = rnd(35, 85); } while (a + b > 145 || a + b < 75); } else { b = rnd(36, 72); a = 180 - 2 * b; }
    const c = 180 - a - b, { A, B, C: K } = tri(b, c), D = [K[0] + 75, K[1]], ext = a + b, som = tier === 1 ? 0 : rnd(0, 1);
    const lab = tier === 1 ? [`${a}°`, `${b}°`, '?'] : som ? ['?', '', `${ext}°`] : [`${a}°`, '', '?'], res = tier === 1 ? ext : som ? a : ext;
    const desc = tier === 1 ? `L’angle en A mesure ${a} degrés et l’angle en B ${b} degrés. On cherche l’angle ACD` : som ? `Les côtés AB et AC sont codés égaux. L’angle ACD mesure ${ext} degrés. On cherche l’angle en A` : `Les côtés AB et AC sont codés égaux. L’angle en A mesure ${a} degrés. On cherche l’angle ACD`;
    const code = (P, Q) => { const m = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], n = Math.hypot(P[0] - Q[0], P[1] - Q[1]), u = [-(Q[1] - P[1]) / n * 6, (Q[0] - P[0]) / n * 6]; return ln(m[0] - u[0], m[1] - u[1], m[0] + u[0], m[1] + u[1], C.r, 2); };
    const g = svg(330, 180, `Triangle ABC. Le point D est sur la demi-droite issue de B passant par C, au-delà de C. ${desc}.`, po([A, B, K], C.t, C.b, 0.1, 2) + ln(K[0], K[1], D[0], D[1], C.t, 2) + tx(A[0], A[1] - 8, 'A') + tx(B[0] - 9, B[1] + 15, 'B') + tx(K[0], K[1] + 19, 'C') + tx(D[0], D[1] + 19, 'D') + (lab[0] ? arc(A, B, K, 16, lab[0] === '?' ? C.r : C.b, lab[0], 2) : '') + (lab[1] ? arc(B, K, A, 20, C.b, lab[1], 1.85) : '') + arc(K, D, A, 17, lab[2] === '?' ? C.r : C.b, lab[2], 1.9) + (tier === 1 ? '' : code(A, B) + code(A, K)));
    return exo({
      title: tier === 1 ? 'Angle extérieur d\'un triangle' : 'Angle extérieur d\'un triangle isocèle', skill: 'Calculer un angle en plusieurs étapes', statement: `Les points $B$, $C$ et $D$ sont alignés.${tier === 1 ? '' : ' Le triangle $ABC$ est isocèle en $A$.'}${g}**Quelle est la mesure de l'angle ${som ? r`$\widehat{BAC}$` : r`$\widehat{ACD}$`}, en degrés ?**`, answer: String(res), placeholder: 'En degrés',
      hint1: som ? r`Commencez par l'angle $\widehat{ACB}$ : il forme un angle plat avec $\widehat{ACD}$.` : r`Commencez par l'angle $\widehat{ACB}$ du triangle.`, hint2: tier === 1 ? r`La somme des angles d'un triangle vaut $180°$, et un angle plat mesure $180°$.` : 'Dans un triangle isocèle, les deux angles à la base sont égaux.',
      solution: tier === 1 ? r`Dans le triangle : $\widehat{ACB} = 180 - ${a} - ${b} = ${c}°$. Les points $B$, $C$, $D$ sont alignés : $\widehat{ACD} = 180 - ${c} = ${ext}°$.

**À retenir.** L'angle extérieur est égal à la somme des deux angles opposés : $${a} + ${b} = ${ext}$.` : som ? r`Angle plat en $C$ : $\widehat{ACB} = 180 - ${ext} = ${c}°$. Le triangle est isocèle en $A$, donc $\widehat{ABC} = ${c}°$.

Somme des angles : $\widehat{BAC} = 180 - 2 \times ${c} = ${a}°$.` : r`Le triangle est isocèle en $A$ : $\widehat{ACB} = (180 - ${a}) \div 2 = ${c}°$.

Angle plat en $C$ : $\widehat{ACD} = 180 - ${c} = ${ext}°$.`
    });
  };
const carresCotes = () => {
    let p, q; do { p = rnd(5, 60); q = rnd(5, 60); } while (p === q); const g = rnd(0, 1), S = p + q, v = g ? S : q, a = 34 + p * 0.25, b = 34 + q * 0.25, n = Math.hypot(a, b), k = 66 / n, x = 95, y = 112, A = [x, y - a * k * 1], B = [x + b * k, y], K = [x, y];
    const dx = B[0] - A[0], dy = B[1] - A[1], c1 = [A, K, [K[0] - (K[1] - A[1]), K[1]], [A[0] - (K[1] - A[1]), A[1]]], c2 = [K, B, [B[0], B[1] + (B[0] - K[0])], [K[0], K[1] + (B[0] - K[0])]], c3 = [A, B, [B[0] + dy, B[1] - dx], [A[0] + dy, A[1] - dx]], mil = (P) => [P.reduce((s, t) => s + t[0], 0) / 4, P.reduce((s, t) => s + t[1], 0) / 4];
    const lab = [`${p}`, g ? `${q}` : '?', g ? '?' : `${S}`], M = [c1, c2, c3].map(mil), pts = c1.concat(c2, c3), y0 = Math.min(...pts.map((t) => t[1])) - 6, D = (P) => P.map((t) => [t[0], t[1] - y0]);
    return exo({
      title: 'Les carrés construits sur les côtés', skill: 'Interpréter le théorème de Pythagore avec des aires', statement: `Sur les trois côtés d'un triangle rectangle, on a construit des carrés. Les nombres donnent leurs aires, en cm². La figure n'est pas à l'échelle.${svg(230, f1(Math.max(...pts.map((t) => t[1])) - y0 + 8), `Triangle rectangle et trois carrés construits sur ses côtés. Carrés des côtés de l’angle droit : aires ${lab[0]} et ${lab[1]}. Carré de l’hypoténuse : aire ${lab[2]}.`, po(D([A, B, K]), C.t, C.m, 0.2, 2) + po(D(c1), C.b, C.b, 0.14) + po(D(c2), C.v, C.v, 0.14) + po(D(c3), C.o, C.o, 0.14) + droit(...D([K, A, B]), 8) + M.map((m, i) => tx(m[0], m[1] - y0 + 5, lab[i], lab[i] === '?' ? C.r : [C.b, C.v, C.o][i], 'middle', 15)).join(''))}**Quelle est l'aire du carré marqué d'un point d'interrogation, en cm² ?**`,
      answer: String(v), placeholder: 'En cm²', hint1: 'Repérez le carré construit sur l\'hypoténuse, en face de l\'angle droit.', hint2: 'L\'aire de ce carré est la somme des aires des deux autres.',
      solution: g ? r`Le carré cherché est construit sur l'hypoténuse. D'après le théorème de Pythagore, son aire est la somme des deux autres : $${p} + ${q} = ${S}$ cm².

Il est inutile de calculer les côtés.` : r`Le carré de l'hypoténuse a pour aire $${S}$ cm². D'après le théorème de Pythagore, l'aire cherchée est $${S} - ${p} = ${q}$ cm².

Il est inutile de calculer les côtés.`
    });
  };
const aiguilles = (tier) => {
    const h = tier === 1 ? rnd(1, 11, [6]) : rnd(1, 11), m = tier === 1 ? 0 : 10 * rnd(1, 5), d = Math.abs(30 * h - 5.5 * m), v = Math.min(d, 360 - d); if (v === 0) return aiguilles(tier);
    return exo({
      title: tier === 1 ? 'Angle des aiguilles à l\'heure pile' : 'Angle des aiguilles à une heure quelconque', skill: 'Raisonner sur une rotation régulière', statement: r`**Quel angle, en degrés, forment les deux aiguilles d'une horloge à $${h}$ h${m ? r` $${m}$` : ''} ?** *(le plus petit des deux angles)*`, answer: rep(v), placeholder: 'En degrés',
      hint1: tier === 1 ? 'En combien de parties égales les heures partagent-elles le tour du cadran ?' : 'De combien de degrés chaque aiguille tourne-t-elle en une minute ?', hint2: tier === 1 ? r`Entre deux heures voisines, il y a $360 \div 12 = 30$ degrés.` : r`La grande aiguille tourne de $6°$ par minute, la petite de $0{,}5°$ par minute : elle n'est plus en face de l'heure.`,
      solution: tier === 1 ? r`Les $12$ heures partagent le tour en angles de $360 \div 12 = 30$ degrés. À $${h}$ h, la grande aiguille est sur le $12$ et la petite sur le $${h}$.

${h <= 6 ? r`L'angle est $${h} \times 30 = ${v}$ degrés.` : r`Par le plus court chemin, il y a $12 - ${h} = ${12 - h}$ intervalle${h < 11 ? 's' : ''} : $${12 - h} \times 30 = ${v}$ degrés.`}` : r`On mesure les angles à partir du $12$, dans le sens des aiguilles.

Grande aiguille : $${m} \times 6 = ${6 * m}$ degrés. Petite aiguille : $${h} \times 30 + ${m} \times 0{,}5 = ${30 * h + m / 2}$ degrés.

L'écart est $${d}$ degrés${d > 180 ? r`. Le plus petit angle est $360 - ${d} = ${v}$ degrés` : ''}.

**Attention.** À $${h}$ h $${m}$, la petite aiguille a déjà dépassé le $${h}$ de $${m / 2}$ degrés.`
    });
  };
const troisiemeCote = () => {
    let a, b; do { a = rnd(3, 14); b = rnd(3, 20); } while (a === b);
    return exo({
      title: 'Combien de triangles possibles ?', skill: 'Utiliser l\'inégalité triangulaire', statement: r`Deux côtés d'un triangle mesurent $${a}$ cm et $${b}$ cm. Le troisième côté est un nombre entier de centimètres. Le triangle n'est pas aplati.

**Combien y a-t-il de valeurs possibles pour ce troisième côté ?**`, answer: String(2 * Math.min(a, b) - 1), placeholder: 'Un entier',
      hint1: 'Quelle est la plus grande valeur possible ? Et la plus petite ?', hint2: r`Le troisième côté est strictement compris entre $${Math.max(a, b)} - ${Math.min(a, b)}$ et $${a} + ${b}$.`,
      solution: r`Notons $x$ le troisième côté. Il faut $x < ${a} + ${b} = ${a + b}$. Il faut aussi que le plus grand des deux autres soit plus petit que la somme du troisième et de l'autre : $${Math.max(a, b)} < x + ${Math.min(a, b)}$, donc $x > ${Math.abs(a - b)}$.

$x$ va de $${Math.abs(a - b) + 1}$ à $${a + b - 1}$ : il y a $${a + b - 1} - ${Math.abs(a - b) + 1} + 1 = ${2 * Math.min(a, b) - 1}$ valeurs.`
    });
  };
const parallelesOuNon = () => {
    const eg = rnd(0, 1); let am, ab, an, ac;
    if (eg) { const [p, q] = pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 7], [1, 3]]), u = pick([1.5, 2, 3, 4]), v = pick([1, 2.5, 5, 3.5].filter((x) => x !== u)); [am, ab, an, ac] = [p * u, q * u, p * v, q * v]; } else do { am = rnd(2, 8); const d = rnd(2, 6); ab = am + d; an = rnd(2, 9, [am]); ac = an + pick([d, d + 1, d - 1]); } while (am * ac === an * ab || ac <= an);
    const z = Math.min(130 / ab, 135 / ac), A = [165, 20], u = [-0.62, 0.785], w = [0.62, 0.785], pt = (d, v) => [A[0] + d * z * v[0], A[1] + d * z * v[1]], M = pt(am, u), B = pt(ab, u), N = pt(an, w), K = pt(ac, w);
    const g = svg(330, f1(Math.max(B[1], K[1]) + 26), `Triangle ABC, avec M sur le segment AB et N sur le segment AC. AM = ${fig(am)}, AB = ${fig(ab)}, AN = ${fig(an)}, AC = ${fig(ac)}.`, po([A, B, K], C.t, C.b, 0.1, 2) + ln(M[0], M[1], N[0], N[1], C.r, 2.2) + tx(A[0], 14, 'A') + tx(B[0] - 9, B[1] + 14, 'B') + tx(K[0] + 9, K[1] + 14, 'C') + tx(M[0] - 12, M[1] + 5, 'M') + tx(N[0] + 12, N[1] + 5, 'N'));
    const Q = r`$\dfrac{AM}{AB}$ et $\dfrac{AN}{AC}$`, op = [
      `Les quotients ${Q} sont ${eg ? 'égaux' : 'différents'}, donc $(MN)$ et $(BC)$ ${eg ? 'sont parallèles, d\'après la réciproque' : 'ne sont pas parallèles, d\'après la contraposée'} du théorème de Thalès.`,
      `Les quotients ${Q} sont ${eg ? 'différents' : 'égaux'}, donc $(MN)$ et $(BC)$ ${eg ? 'ne sont pas parallèles, d\'après la contraposée' : 'sont parallèles, d\'après la réciproque'} du théorème de Thalès.`,
      eg ? `Les quotients ${Q} sont égaux, donc $(MN)$ et $(BC)$ sont parallèles, d'après la contraposée du théorème de Thalès.` : `Les quotients ${Q} sont différents, donc $(MN)$ et $(BC)$ ne sont pas parallèles, d'après la réciproque du théorème de Thalès.`,
      r`On ne peut pas conclure, car les longueurs $MN$ et $BC$ ne sont pas données.`
    ];
    return qcm({
      title: 'Parallèles ou non : choisir la justification', skill: 'Distinguer réciproque et contraposée de Thalès', statement: r`$M$ est un point de $[AB]$ et $N$ un point de $[AC]$. On donne $AM = ${nb(am)}$, $AB = ${nb(ab)}$, $AN = ${nb(an)}$ et $AC = ${nb(ac)}$, en centimètres. La figure n'est pas à l'échelle.${g}**Quelle justification est juste ?**`, options: op,
      hint1: 'Calculez séparément les deux quotients, sans supposer que les droites sont parallèles.', hint2: r`Comparez les produits en croix : $${nb(am)} \times ${nb(ac)}$ et $${nb(ab)} \times ${nb(an)}$.`,
      solution: r`Produits en croix : $${nb(am)} \times ${nb(ac)} = ${nb(am * ac)}$ et $${nb(ab)} \times ${nb(an)} = ${nb(ab * an)}$. ${eg ? r`Ils sont égaux, donc $\dfrac{AM}{AB} = \dfrac{AN}{AC}$. Les points $A$, $M$, $B$ et $A$, $N$, $C$ sont alignés dans le même ordre : les droites sont parallèles, d'après la réciproque du théorème de Thalès.` : r`Ils sont différents, donc $\dfrac{AM}{AB} \neq \dfrac{AN}{AC}$. Si les droites étaient parallèles, ces quotients seraient égaux : elles ne le sont donc pas. C'est la contraposée du théorème de Thalès.`}

Les longueurs $MN$ et $BC$ ne sont pas nécessaires pour conclure.`
    });
  };
const riviere = () => {
    let a, b, c, L; do { a = 5 * rnd(3, 16); b = rnd(3, 20); c = rnd(2, 24); L = a * c / b; } while (!Number.isInteger(L) || L < 12 || L > 160 || a <= b || c === b);
    const P = { T: [70, 20], A: [70, 96], K: [200, 96], D: [282, 96], E: [282, 144] };
    const g = svg(330, 166, `La rive est une droite horizontale. L’arbre T est sur l’autre rive, juste en face du point A : l’angle en A est droit. Sur la rive, on trouve dans l’ordre A, C et D. AC mesure ${a} m et CD ${b} m. Le point E est de l’autre côté de la rive, l’angle en D est droit, et DE mesure ${c} m. Les points T, C et E sont alignés.`,
      `<rect x="10" y="26" width="310" height="64" fill="${C.b}" fill-opacity="0.12"/>` + ln(10, 96, 320, 96, C.t, 2) + ln(...P.T, ...P.A, C.r, 2, '5 4') + ln(...P.T, ...P.E, C.o, 1.6) + ln(...P.D, ...P.E, C.t, 2) + droit(P.A, P.T, P.K, 9) + droit(P.D, P.E, [330, 96], 7) + tx(58, 24, 'T') + tx(66, 114, 'A') + tx(202, 90, 'C', C.t, 'start') + tx(284, 90, 'D') + tx(294, 156, 'E') + tx(135, 114, `${a} m`, C.t, 'middle', 13) + tx(246, 90, `${b} m`, C.t, 'middle', 12) + tx(288, 126, `${c} m`, C.t, 'start', 12) + tx(60, 62, '?', C.r, 'end', 16));
    return exo({
      title: 'Mesurer la largeur d\'une rivière', skill: 'Modéliser par une configuration de Thalès', statement: `Pour mesurer la largeur d'une rivière sans la traverser, une classe vise un arbre $T$ situé en face, au bord de l'eau. Les élèves plantent des piquets comme sur la figure, qui n'est pas à l'échelle.${g}**Quelle est la largeur $AT$ de la rivière, en mètres ?**`, answer: String(L), placeholder: 'En mètres',
      hint1: r`Que peut-on dire des droites $(AT)$ et $(DE)$ ? Pourquoi ?`, hint2: r`Dans la configuration en papillon de sommet $C$ : $\dfrac{CA}{CD} = \dfrac{CT}{CE} = \dfrac{AT}{DE}$.`,
      solution: r`Les droites $(AT)$ et $(DE)$ sont perpendiculaires à la même droite $(AD)$ : elles sont parallèles. Les droites $(AD)$ et $(TE)$ se coupent en $C$.

D'après le théorème de Thalès, $\dfrac{AT}{DE} = \dfrac{CA}{CD}$, donc $AT = ${c} \times ${frac(a, b)} = ${L}$ m.`
    });
  };
const quadriPythagore = () => {
    const [a, b, d, c, e] = pick([[3, 4, 5, 12, 13], [6, 8, 10, 24, 26], [9, 12, 15, 8, 17], [9, 12, 15, 20, 25], [9, 12, 15, 36, 39], [12, 16, 20, 21, 29], [12, 16, 20, 15, 25], [7, 24, 25, 60, 65], [15, 20, 25, 60, 65], [5, 12, 13, 84, 85], [16, 12, 20, 48, 52], [8, 6, 10, 24, 26]]);
    const K = { B: [0, 0], A: [0, -a], C: [b, 0] }, u = [a / d, b / d], D0 = [K.C[0] + u[0] * c, K.C[1] - u[1] * c], pts = [K.A, K.B, K.C, D0], x0 = Math.min(...pts.map((p) => p[0])), y0 = Math.min(...pts.map((p) => p[1])), W = Math.max(...pts.map((p) => p[0])) - x0, H = Math.max(...pts.map((p) => p[1])) - y0, k = Math.min(230 / W, 170 / H), T = ([x, y]) => [48 + (x - x0) * k, 24 + (y - y0) * k], [A, B, E, D] = pts.map(T);
    const m = (P, Q, t, dx, dy) => tx((P[0] + Q[0]) / 2 + dx, (P[1] + Q[1]) / 2 + dy, t, C.t, 'middle', 13), g = svg(320, f1(Math.max(B[1], E[1]) + 34), `Quadrilatère ABCD partagé par la diagonale AC. Le triangle ABC est rectangle en B, le triangle ACD est rectangle en C. AB = ${a}, BC = ${b}, CD = ${c}.`, po([A, B, E, D], C.t, C.v, 0.1, 2) + ln(...A, ...E, C.m, 1.6, '5 4') + droit(B, A, E, 9) + droit(E, A, D, 9) + tx(A[0] - 11, A[1] + 2, 'A') + tx(B[0] - 9, B[1] + 14, 'B') + tx(E[0] + 6, E[1] + 16, 'C') + tx(D[0] + 10, D[1] - 6, 'D') + m(A, B, a, -13, 5) + m(B, E, b, 0, 17) + m(E, D, c, 14, 10));
    const aire = rnd(0, 1), v = aire ? a * b / 2 + d * c / 2 : a + b + c + e;
    return exo({
      title: aire ? 'Aire d\'un quadrilatère partagé en deux triangles' : 'Périmètre d\'un quadrilatère partagé en deux triangles', skill: 'Enchaîner deux raisonnements avec Pythagore', statement: r`Les longueurs sont en mètres. La figure n'est pas forcément à l'échelle.${g}**${aire ? 'Quelle est l\'aire du quadrilatère $ABCD$, en m² ?' : 'Quel est le périmètre du quadrilatère $ABCD$, en mètres ?'}**`, answer: rep(v), placeholder: aire ? 'En m²' : 'En mètres',
      hint1: r`Calculez d'abord la diagonale $AC$.`, hint2: aire ? r`Dans le triangle $ACD$, rectangle en $C$, les côtés de l'angle droit sont $[AC]$ et $[CD]$.` : r`Il manque la longueur $AD$ : c'est l'hypoténuse du triangle $ACD$.`,
      solution: r`Triangle $ABC$ rectangle en $B$ : $AC^2 = ${a}^2 + ${b}^2 = ${d * d}$, donc $AC = ${d}$ m.

${aire ? r`Aire de $ABC$ : $${frac(r`${a} \times ${b}`, 2)} = ${nb(a * b / 2)}$ m². Aire de $ACD$ : $${frac(r`${d} \times ${c}`, 2)} = ${nb(d * c / 2)}$ m².

Aire totale : $${nb(a * b / 2)} + ${nb(d * c / 2)} = ${nb(v)}$ m².` : r`Triangle $ACD$ rectangle en $C$ : $AD^2 = ${d}^2 + ${c}^2 = ${nb(e * e)}$, donc $AD = ${e}$ m.

Périmètre : $${a} + ${b} + ${c} + ${e} = ${v}$ m. La diagonale n'en fait pas partie.`}`
    });
  };
const tour = () => {
    let al, d, h; do { al = rnd(20, 38); d = 5 * rnd(3, 16); h = d * Math.tan(al * Math.PI / 180) / (1 - Math.tan(al * Math.PI / 180)); } while (Math.abs(h % 1 - 0.5) < 0.06 || h > 120 || h < 8);
    const t = Math.tan(al * Math.PI / 180), H = 110, X = 296, B = [X - H, 130], A = [X - H / t < 18 ? 18 : X - H / t, 130], S = [X, 20], P = [X, 130], v = Math.round(h);
    return exo({
      title: 'Hauteur d\'une tour vue sous deux angles', skill: 'Mettre en équation un problème de trigonométrie', statement: `Depuis le point $A$, on voit le sommet $S$ d'une tour sous un angle de $${al}°$. On avance de $${d}$ m vers la tour, jusqu'au point $B$ : on le voit alors sous un angle de $45°$. La figure n'est pas à l'échelle.${svg(330, 158, `Tour verticale PS, avec P à son pied. Les points A, B et P sont alignés sur le sol. L’angle PAS mesure ${al} degrés, l’angle PBS mesure 45 degrés, et AB mesure ${d} m.`, ln(8, 130, 320, 130, C.m) + ln(...P, ...S, C.r, 3) + ln(...A, ...S, C.b) + ln(...B, ...S, C.b) + droit(P, S, A, 9) + arc(A, P, S, 26, C.b, `${al}°`, 1.7) + arc(B, P, S, 20, C.b, '45°', 1.8) + tx(A[0], 148, 'A') + tx(B[0], 148, 'B') + tx(P[0], 148, 'P') + tx(S[0] + 11, 22, 'S') + tx((A[0] + B[0]) / 2, 148, `${d} m`, C.t, 'middle', 13))}**Quelle est la hauteur de la tour, arrondie au mètre ?**`,
      answer: String(v), placeholder: 'En mètres, arrondie à l\'unité', hint1: r`Que peut-on dire du triangle $PBS$ ? Comparez $PB$ et $PS$.`, hint2: r`Notez $h$ la hauteur. Alors $PA = ${d} + h$, et $\tan(${al}°) = \dfrac{h}{${d} + h}$.`,
      solution: r`Le triangle $PBS$ est rectangle en $P$ avec un angle de $45°$ : il est isocèle, donc $PB = PS = h$.

Dans le triangle $PAS$, rectangle en $P$ : $\tan(${al}°) = \dfrac{h}{${d} + h}$, donc $h = (${d} + h)\tan(${al}°)$.

On isole $h$ : $h(1 - \tan(${al}°)) = ${d}\tan(${al}°)$, donc $h = \dfrac{${d}\tan(${al}°)}{1 - \tan(${al}°)} \approx ${v}$ m.`
    });
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_crpe-09'(tier) {
      return tire(tier, {
        1: [exterieur, carresCotes, aiguilles], 2: [exterieur, troisiemeCote, () => prevoir(ELEVE_09)],
        3: [parallelesOuNon, aiguilles, () => analyser(ELEVE_09), () => juger(AFFIRM_09, 3), () => ordonner(pick(PREUVES_09)())], 4: [riviere, quadriPythagore, tour, () => juger(AFFIRM_09, 4), () => ordonner(pick(PREUVES_09)())]
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["crpe-09"] = "c2aaec";

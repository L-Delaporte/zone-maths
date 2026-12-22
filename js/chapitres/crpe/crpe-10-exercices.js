// Fichier généré par scripts/build_chapters.js d'après js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const SOURCES = {
'crpe-10': ['6G2', '5G2', '5G5', '6G5', '4G3', 'G3', 'G6', 'G4', 'G5']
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
const exo = (o) => Object.assign({ type: 'exact' }, o);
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
const ELEVE_10 = [
    {
      consigne: 'On agrandit une figure et on demande sa nouvelle aire, en cm².', texte: true, tirer: () => [rnd(3, 20), rnd(3, 6)], montre: ([a, k]) => r`aire de $${a}$ cm², longueurs multipliées par $${k}$`,
      juste: { f: ([a, k]) => a * k * k, t: r`Dans un agrandissement de rapport $k$, les aires sont multipliées par $k^2$.` },
      regles: [
        { t: 'Il multiplie l\'aire par le rapport.', f: ([a, k]) => a * k, o: 'Il applique aux aires ce qui est vrai pour les longueurs. On peut dessiner un carreau et son agrandissement, puis compter.' },
        { t: 'Il multiplie l\'aire par le double du rapport.', f: ([a, k]) => 2 * a * k, o: 'Il sait que les deux dimensions changent, mais il ajoute les effets au lieu de les multiplier.' },
        { t: 'Il multiplie l\'aire par le cube du rapport.', f: ([a, k]) => a * k ** 3, o: 'Il confond aire et volume. On lui fait compter le nombre de longueurs multipliées dans la formule.' },
        { t: 'Il ajoute le rapport à l\'aire.', f: ([a, k]) => a + k, o: 'C\'est le modèle additif. On lui rappelle qu\'un agrandissement multiplie les longueurs.' }
      ], piste: 'Divisez chaque réponse par l\'aire de départ, puis comparez au rapport.'
    },
    {
      consigne: 'On demande le nombre d\'arêtes d\'un prisme droit.', texte: true, tirer: () => rnd(4, 12), montre: (n) => r`base à $${n}$ côtés`,
      juste: { f: (n) => 3 * n, t: 'Il y a les côtés des deux bases, et une arête latérale pour chaque sommet de la base.' },
      regles: [
        { t: 'Il compte seulement les arêtes des deux bases.', f: (n) => 2 * n, o: 'Il oublie les arêtes qui relient les deux bases, souvent cachées sur le dessin. Un squelette en pailles les fait apparaître.' },
        { t: 'Il compte les faces.', f: (n) => n + 2, o: 'Il confond les mots « face » et « arête ». On les fait toucher du doigt sur un solide.' },
        { t: 'Il additionne les côtés de toutes les faces, sans voir que chaque arête est comptée deux fois.', f: (n) => 6 * n, o: 'Il raisonne sur le patron à plat. On lui fait colorier une arête sur le solide : elle borde deux faces.' },
        { t: 'Il compte seulement les arêtes d\'une base.', f: (n) => n, o: 'Il ne considère que la face visible. On lui fait retourner le solide.' }
      ], piste: 'Pour un pavé droit, la base a 4 côtés : il y a 6 faces, 8 sommets et 12 arêtes.'
    }
  ];
const AFFIRM_10 = {
    titre: 'Figures et solides : juger des affirmations', sujet: 'Les quadrilatères considérés ne sont pas croisés.', indice2: 'Dessinez un cerf-volant, un losange aplati, un rectangle allongé et un trapèze.',
    vrais: [
      [r`Tout carré est un losange.`, r`Un carré a quatre côtés égaux : c'est la définition du losange.`],
      [r`Un parallélogramme qui a un angle droit est toujours un rectangle.`, r`Ses angles opposés sont égaux et ses angles consécutifs ont pour somme $180°$ : tous valent $90°$.`],
      [r`Un quadrilatère dont les diagonales se coupent en leur milieu est toujours un parallélogramme.`, r`Ce milieu est un centre de symétrie : les côtés opposés sont parallèles.`],
      [r`Une symétrie axiale conserve les longueurs et les angles.`, r`On obtient une figure superposable, après retournement.`],
      [r`La section d'une pyramide par un plan parallèle à sa base est une réduction de cette base.`, r`Ses côtés sont parallèles à ceux de la base, et les longueurs sont proportionnelles.`],
      [r`Un cube a $12$ arêtes.`, r`$4$ sur chaque base et $4$ arêtes verticales.`]
    ],
    faux: [
      [r`Un quadrilatère dont les diagonales sont perpendiculaires est toujours un losange.`, r`Contre-exemple : un cerf-volant. Il faut aussi que les diagonales aient le même milieu.`],
      [r`Un quadrilatère dont les diagonales ont la même longueur est toujours un rectangle.`, r`Contre-exemple : un trapèze isocèle.`],
      [r`Tout rectangle est un carré.`, r`Contre-exemple : un rectangle de $3$ cm sur $5$ cm. C'est l'inverse qui est vrai.`],
      [r`Une homothétie de rapport $2$ conserve les longueurs.`, r`Elle les double. Ce sont les angles qui sont conservés.`],
      [r`Un quadrilatère qui a deux côtés parallèles est toujours un parallélogramme.`, r`Contre-exemple : un trapèze. Il faut deux paires de côtés parallèles.`],
      [r`Un parallélogramme a toujours un axe de symétrie.`, r`En général, il n'en a pas : une diagonale ne convient que pour un losange. Il a toujours un centre de symétrie.`]
    ]
  };
const PREUVES_10 = [
    {
      titre: 'Ordonner une preuve : diagonales et parallélogramme', sujet: r`Les diagonales $[AC]$ et $[BD]$ d'un quadrilatère $ABCD$ ont le même milieu $O$. On veut démontrer que $ABCD$ est un parallélogramme.`,
      etapes: [
        r`Comme $O$ est le milieu de $[AC]$ et de $[BD]$, la symétrie de centre $O$ transforme $A$ en $C$ et $B$ en $D$.`,
        r`Cette symétrie transforme donc la droite $(AB)$ en la droite $(CD)$.`,
        r`Or une symétrie centrale transforme une droite en une droite parallèle : $(AB)$ et $(CD)$ sont parallèles.`,
        r`On fait le même raisonnement avec l'autre paire de côtés : $(BC)$ et $(DA)$ sont parallèles aussi.`,
        r`Les côtés opposés sont parallèles deux à deux : $ABCD$ est un parallélogramme.`
      ],
      retenir: r`Cette propriété permet de construire un parallélogramme avec une règle graduée, sans équerre.`
    },
    {
      titre: 'Ordonner une preuve : diagonales d\'un rectangle', sujet: r`$ABCD$ est un rectangle. On veut démontrer que ses diagonales ont la même longueur.`,
      etapes: [
        r`Le triangle $ABC$ est rectangle en $B$, donc $AC^2 = AB^2 + BC^2$.`,
        r`De la même façon, le triangle $BCD$ est rectangle en $C$, donc $BD^2 = BC^2 + CD^2$.`,
        r`Dans cette dernière égalité, on remplace $CD$ par $AB$, car les côtés opposés d'un rectangle sont égaux : $BD^2 = BC^2 + AB^2$.`,
        r`On compare avec l'égalité obtenue pour l'autre diagonale : $AC^2 = BD^2$.`,
        r`Des longueurs sont positives, donc l'égalité de leurs carrés donne $AC = BD$.`
      ],
      retenir: r`Attention à la réciproque : des diagonales égales ne suffisent pas. Il faut un parallélogramme au départ.`
    },
    {
      titre: 'Ordonner une preuve : somme des angles d\'un pentagone', sujet: r`$ABCDE$ est un pentagone convexe. On veut démontrer que la somme de ses angles vaut $540°$.`,
      etapes: [
        r`On trace les diagonales issues de $A$ : ce sont $[AC]$ et $[AD]$.`,
        r`Elles partagent le pentagone en trois triangles : $ABC$, $ACD$ et $ADE$.`,
        r`Les angles de ces trois triangles, mis ensemble, forment exactement les angles du pentagone.`,
        r`Or la somme des angles d'un triangle vaut $180°$ : on a donc $3 \times 180°$.`,
        r`On conclut : la somme des angles du pentagone est $540°$.`
      ],
      retenir: r`Avec $n$ côtés, on obtient $n - 2$ triangles : la somme des angles vaut $(n - 2) \times 180°$.`
    }
  ];
const chasles = (tier) => {
    const L = G.shuffle(['A', 'B', 'C', 'D', 'E', 'M', 'N', 'K']), v = (a, b) => r`\overrightarrow{${a}${b}}`, [a, b, c, d] = L;
    const [e, s, ex] = tier === 1 ? pick([
      [`${v(a, b)} + ${v(b, c)}`, a + c, r`Le premier vecteur se termine en $${b}$, là où le second commence : $${v(a, b)} + ${v(b, c)} = ${v(a, c)}$.`],
      [`${v(b, c)} + ${v(a, b)}`, a + c, r`L'ordre de la somme ne compte pas : $${v(a, b)} + ${v(b, c)} = ${v(a, c)}$.`],
      [`${v(a, b)} + ${v(b, c)} + ${v(c, d)}`, a + d, r`On enchaîne deux fois la relation de Chasles : $${v(a, b)} + ${v(b, c)} = ${v(a, c)}$, puis $${v(a, c)} + ${v(c, d)} = ${v(a, d)}$.`]
    ]) : pick([
      [`${v(a, b)} - ${v(c, b)}`, a + c, r`$-${v(c, b)} = ${v(b, c)}$, donc la somme est $${v(a, b)} + ${v(b, c)} = ${v(a, c)}$.`],
      [`${v(a, b)} - ${v(a, c)}`, c + b, r`$-${v(a, c)} = ${v(c, a)}$, donc la somme est $${v(c, a)} + ${v(a, b)} = ${v(c, b)}$.`],
      [`${v(c, d)} + ${v(a, b)} - ${v(c, b)}`, a + d, r`$-${v(c, b)} = ${v(b, c)}$. On range : $${v(a, b)} + ${v(b, c)} + ${v(c, d)} = ${v(a, d)}$.`]
    ]);
    return exo({
      title: tier === 1 ? 'Relation de Chasles : écrire un seul vecteur' : 'Relation de Chasles avec une soustraction', skill: 'Simplifier une somme de vecteurs', statement: r`**Écrire avec un seul vecteur :** $${e}$.

*Donner seulement les deux lettres, dans l'ordre. Par exemple, écrire ST pour $\overrightarrow{ST}$.*`, answer: s, placeholder: 'Deux lettres, ex. : ST',
      hint1: tier === 1 ? 'Cherchez la lettre où un vecteur se termine et où l\'autre commence.' : 'Remplacez la soustraction par l\'addition du vecteur opposé.', hint2: tier === 1 ? r`Relation de Chasles : $\overrightarrow{RS} + \overrightarrow{ST} = \overrightarrow{RT}$.` : r`$-\overrightarrow{RS} = \overrightarrow{SR}$ : on échange les deux lettres.`, solution: ex + r` La réponse est $${v(s[0], s[1])}$.`
    });
  };
const separes = (a, b, c, d, p) => {
    const L = (P, Q) => Array.from({ length: 13 }, (_, i) => [P[0] + (Q[0] - P[0]) * i / 12, P[1] + (Q[1] - P[1]) * i / 12]), A = L(a, b), B = L(c, d), loin = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]) > 0.85;
    return A.every((P) => loin(P, p) && B.every((Q) => loin(P, Q))) && B.every((P) => loin(P, p));
  };
const translations = (tier) => {
    let a, b, c, d, m, u, w, e; do { u = [rnd(-3, 4), rnd(-3, 3)]; w = [rnd(-3, 4), rnd(-3, 3)]; a = [rnd(0, 9), rnd(0, 6)]; b = [a[0] + u[0], a[1] + u[1]]; c = [rnd(0, 9), rnd(0, 6)]; d = [c[0] + w[0], c[1] + w[1]]; m = [rnd(0, 9), rnd(0, 6)]; e = [m[0] + u[0] + w[0], m[1] + u[1] + w[1]]; } while ([b, d, m, e].some(([x, y]) => x < 0 || x > 9 || y < 0 || y > 6) || !(u[0] || u[1]) || !(w[0] || w[1]) || new Set([a, b, c, d, m].map(String)).size < 5 || (u[0] + w[0] === 0 && u[1] + w[1] === 0) || !separes(a, b, c, d, tier > 1 ? e : m));
    const X = (x) => 28 + x * 31, Y = (y) => 196 - y * 28, fl = (P, Q, k) => { const p = [X(P[0]), Y(P[1])], q = [X(Q[0]), Y(Q[1])], t = Math.atan2(q[1] - p[1], q[0] - p[0]), g = (s) => [q[0] - 10 * Math.cos(t + s), q[1] - 10 * Math.sin(t + s)]; return ln(p[0], p[1], q[0], q[1], k, 2.4) + po([q, g(0.42), g(-0.42)], k, k, 1, 1); }, pt = (P, n, k = C.t) => `<circle cx="${X(P[0])}" cy="${Y(P[1])}" r="3.2" fill="${k}"/>` + tx(X(P[0]) + 9, Y(P[1]) - 6, n, k, 'middle', 13);
    const inv = tier > 1, vu = inv ? e : m, s = (P) => `(${P[0]} ; ${P[1]})`, g = svg(330, 222, `Quadrillage repéré, abscisses de 0 à 9, ordonnées de 0 à 6. Points : A${s(a)}, B${s(b)}, C${s(c)}, D${s(d)} et ${inv ? 'N' : 'M'}${s(vu)}. Une flèche va de A à B, une autre de C à D.`,
      Array.from({ length: 10 }, (_, i) => ln(X(i), Y(0), X(i), Y(6), C.m, i ? 0.4 : 1.4) + tx(X(i), 213, i, C.m, 'middle', 11)).join('') + Array.from({ length: 7 }, (_, i) => ln(X(0), Y(i), X(9), Y(i), C.m, i ? 0.4 : 1.4) + tx(17, Y(i) + 4, i, C.m, 'middle', 11)).join('') + fl(a, b, C.b) + fl(c, d, C.o) + pt(a, 'A', C.b) + pt(b, 'B', C.b) + pt(c, 'C', C.o) + pt(d, 'D', C.o) + pt(vu, inv ? 'N' : 'M', C.r)), sg = (n) => (!n ? 'aucun déplacement horizontal' : n < 0 ? `${-n} vers la gauche` : `${n} vers la droite`), sv = (n) => (!n ? 'aucun déplacement vertical' : n < 0 ? `${-n} vers le bas` : `${n} vers le haut`), S = [u[0] + w[0], u[1] + w[1]];
    return exo({
      title: inv ? 'Deux translations à la suite : retrouver le point de départ' : 'Deux translations à la suite', skill: 'Composer deux translations', statement: `On applique la translation qui transforme $A$ en $B$, puis la translation qui transforme $C$ en $D$.${g}${inv ? r`Le point $M$ a pour image finale le point $N$. **Quelles sont les coordonnées de $M$ ?**` : r`**Quelles sont les coordonnées de l'image finale du point $M$ ?**`}`, answer: `(${(inv ? m : e).join(' ; ')})`, placeholder: 'Ex. : (3 ; 5)',
      hint1: 'Traduisez chaque flèche par un déplacement horizontal et un déplacement vertical.', hint2: inv ? 'Ajoutez les deux déplacements, puis faites-les en sens inverse à partir de N.' : 'Ajoutez les deux déplacements, puis appliquez le total au point M.',
      solution: r`De $A$ à $B$ : ${sg(u[0])}, ${sv(u[1])}. De $C$ à $D$ : ${sg(w[0])}, ${sv(w[1])}. Au total : ${sg(S[0])}, ${sv(S[1])}.

${inv ? r`On part de $N(${e[0]} ; ${e[1]})$ et on fait le trajet inverse : $M(${m[0]} ; ${m[1]})$.` : r`On part de $M(${m[0]} ; ${m[1]})$ : l'image finale a pour coordonnées $(${e[0]} ; ${e[1]})$.`}

**À retenir.** Deux translations à la suite donnent une translation : leurs vecteurs s'ajoutent.`
    });
  };
const quatriemeAngle = () => {
    let a, b, c, d; do { a = rnd(55, 130); b = rnd(55, 130); c = rnd(55, 130); d = 360 - a - b - c; } while (d < 45 || d > 140 || new Set([a, b, c, d]).size < 4);
    return exo({
      title: 'Quatrième angle d\'un quadrilatère', skill: 'Utiliser la somme des angles d\'un quadrilatère', statement: r`$ABCD$ est un quadrilatère convexe. On donne $\widehat{A} = ${a}°$, $\widehat{B} = ${b}°$ et $\widehat{C} = ${c}°$.

**Quelle est la mesure de l'angle $\widehat{D}$, en degrés ?**`, answer: String(d), placeholder: 'En degrés', hint1: 'Une diagonale partage le quadrilatère en deux triangles.', hint2: r`La somme des angles d'un quadrilatère convexe est $2 \times 180° = 360°$.`,
      solution: r`Une diagonale partage $ABCD$ en deux triangles : la somme des quatre angles est $2 \times 180 = 360$ degrés.

$\widehat{D} = 360 - ${a} - ${b} - ${c} = ${d}°$.`
    });
  };
const polygoneRegulier = () => {
    const [n, nom] = pick([[5, 'pentagone'], [6, 'hexagone'], [8, 'octogone'], [9, 'polygone à 9 côtés'], [10, 'décagone'], [12, 'dodécagone'], [15, 'polygone à 15 côtés'], [18, 'polygone à 18 côtés'], [20, 'polygone à 20 côtés']]), S = (n - 2) * 180, m = rnd(0, 2), a = S / n;
    const [q, v, ex] = [[`**Quelle est la somme des angles d'un ${nom} convexe, en degrés ?**`, S, r`Les diagonales issues d'un sommet partagent ce polygone en $${n} - 2 = ${n - 2}$ triangles. La somme des angles est $${n - 2} \times 180 = ${nb(S)}$ degrés.`], [`**Combien mesure un angle entre deux côtés consécutifs d'un ${nom} régulier, en degrés ?**`, a, r`Le polygone se partage en $${n - 2}$ triangles : la somme des angles est $${n - 2} \times 180 = ${nb(S)}$ degrés. Les $${n}$ angles sont égaux : $${nb(S)} \div ${n} = ${a}$ degrés.`], [r`Chaque angle entre deux côtés consécutifs d'un polygone régulier mesure $${a}°$. **Combien ce polygone a-t-il de côtés ?**`, n, r`À chaque sommet, l'angle extérieur est $180 - ${a} = ${180 - a}$ degrés. En faisant le tour, on tourne de $360$ degrés : il y a $360 \div ${180 - a} = ${n}$ côtés.

**Contrôle.** $(${n} - 2) \times 180 \div ${n} = ${a}$.`]][m];
    return exo({ title: 'Angles d\'un polygone', skill: 'Décomposer un polygone en triangles', statement: q, answer: String(v), placeholder: m < 2 ? 'En degrés' : 'Nombre de côtés', hint1: m < 2 ? 'Tracez toutes les diagonales issues d\'un même sommet. Combien de triangles obtient-on ?' : 'De combien tourne-t-on à chaque sommet quand on fait le tour du polygone ?', hint2: m < 2 ? r`Avec $n$ côtés, on obtient $n - 2$ triangles, dont la somme des angles est $180°$ chacun.` : r`L'angle extérieur vaut $180 - ${a}$ degrés. Sur un tour complet, ces angles ont pour somme $360°$.`, solution: ex });
  };
const cylindreCoupe = () => {
    const [d, l, R] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17]]), h = rnd(6, 24), aire = rnd(0, 1), k = 62 / R, O = [90, 82], M = [90 - l * k, 82 + d * k], N = [90 + l * k, 82 + d * k];
    return exo({
      title: 'Section d\'un cylindre parallèle à son axe', skill: 'Se ramener à une figure plane', statement: `On coupe un cylindre de rayon $${R}$ cm et de hauteur $${h}$ cm par un plan parallèle à son axe, à $${d}$ cm de l'axe. La section est un rectangle. La figure montre le cylindre **vu de dessus** : $[MN]$ est un côté de la section.${svg(180, 164, `Cercle de centre O et de rayon ${R} cm. La corde MN est à ${d} cm du centre O. H est le milieu de MN, et OH est perpendiculaire à MN.`, `<circle cx="90" cy="82" r="62" fill="${C.b}" fill-opacity="0.1" stroke="${C.t}" stroke-width="2"/>` + ln(...M, ...N, C.r, 2.6) + ln(...O, 90, 82 + d * k, C.t, 1.6, '4 3') + ln(...O, ...N, C.b, 1.6) + droit([90, 82 + d * k], O, N, 7) + `<circle cx="90" cy="82" r="3" fill="${C.t}"/>` + tx(82, 78, 'O') + tx(M[0] - 9, M[1] + 9, 'M') + tx(N[0] + 9, N[1] + 9, 'N') + tx(90, 82 + d * k + 16, 'H'))}**${aire ? 'Quelle est l\'aire de la section, en cm² ?' : 'Quelle est la longueur $MN$, en centimètres ?'}**`,
      answer: String(aire ? 2 * l * h : 2 * l), placeholder: aire ? 'En cm²' : 'En cm', hint1: r`Dans le triangle $OHN$, que représentent $OH$ et $ON$ ?`, hint2: r`Le triangle $OHN$ est rectangle en $H$ : calculez $HN$, puis doublez.`,
      solution: r`$OH = ${d}$ cm est la distance de l'axe au plan, et $ON = ${R}$ cm est un rayon. Le triangle $OHN$ est rectangle en $H$ : $HN^2 = ${R}^2 - ${d}^2 = ${l * l}$, donc $HN = ${l}$ cm.

$H$ est le milieu de $[MN]$ : $MN = 2 \times ${l} = ${2 * l}$ cm.${aire ? r`

L'autre dimension du rectangle est la hauteur du cylindre : l'aire est $${2 * l} \times ${h} = ${2 * l * h}$ cm².` : ''}`
    });
  };
const diagonales = () => {
    const n = rnd(6, 16), D = n * (n - 3) / 2, inv = rnd(0, 1);
    return exo({
      title: 'Compter les diagonales d\'un polygone', skill: 'Dénombrer sans compter deux fois', statement: inv ? r`Un polygone convexe a exactement $${D}$ diagonales.

**Combien a-t-il de côtés ?**` : r`**Combien de diagonales possède un polygone convexe à $${n}$ côtés ?**`, answer: String(inv ? n : D), placeholder: 'Un entier', hint1: r`Combien de diagonales partent d'un même sommet, dans un polygone à ${inv ? '$n$' : `$${n}$`} côtés ?`, hint2: 'D\'un sommet, on ne trace de diagonale ni vers lui-même ni vers ses deux voisins. Chaque diagonale a deux extrémités : elle est comptée deux fois.',
      solution: inv ? r`Avec $n$ côtés, il part $n - 3$ diagonales de chaque sommet, et chacune est comptée deux fois : il y en a $\dfrac{n(n - 3)}{2}$.

On cherche $n(n - 3) = ${2 * D}$. Deux nombres entiers dont l'écart est $3$ et le produit $${2 * D}$ : $${n} \times ${n - 3} = ${2 * D}$. Le polygone a $${n}$ côtés.` : r`De chaque sommet partent $${n} - 3 = ${n - 3}$ diagonales. Pour les $${n}$ sommets, cela fait $${n} \times ${n - 3} = ${n * (n - 3)}$ extrémités.

Chaque diagonale a deux extrémités : il y en a $${n * (n - 3)} \div 2 = ${D}$.`
    });
  };
const solideTronque = () => {
    const [nom, S, A, F, d] = pick([['un cube', 8, 12, 6, 3], ['un tétraèdre', 4, 6, 4, 3], ['un prisme droit à base triangulaire', 6, 9, 5, 3], ['un prisme droit à base hexagonale', 12, 18, 8, 3], ['un prisme droit à base pentagonale', 10, 15, 7, 3]]), k = rnd(1, S), m = rnd(0, 2), v = [S + 2 * k, A + 3 * k, F + k][m];
    return exo({
      title: 'Couper les coins d\'un solide', skill: 'Dénombrer les éléments d\'un solide', statement: r`On part d'${nom}. On coupe $${k}$ de ses sommets : chaque coupe est petite et enlève un seul coin. Les coupes ne se touchent pas.

**Combien ${['de sommets', 'd\'arêtes', 'de faces'][m]} le nouveau solide possède-t-il ?**`, answer: String(v), placeholder: 'Un entier', hint1: `Que se passe-t-il quand on coupe un seul coin, où se rejoignent ${d} arêtes ?`, hint2: 'Une coupe crée une petite face triangulaire : trois sommets et trois arêtes apparaissent, un sommet disparaît.',
      solution: r`Au départ : $${S}$ sommets, $${A}$ arêtes et $${F}$ faces.

${[r`Chaque coupe enlève $1$ sommet et en crée $3$ : $${S} + ${k} \times 2 = ${v}$ sommets.`, r`Chaque coupe crée $3$ arêtes, et les anciennes arêtes sont seulement raccourcies : $${A} + ${k} \times 3 = ${v}$ arêtes.`, r`Chaque coupe crée une face triangulaire : $${F} + ${k} = ${v}$ faces.`][m]}

**Contrôle.** Pour le nouveau solide, sommets $-$ arêtes $+$ faces $= ${S + 2 * k} - ${A + 3 * k} + ${F + k} = 2$ : la relation d'Euler est vérifiée.`
    });
  };
const sectionPyramide = () => {
    let p, q, u, c; do { p = rnd(1, 4); q = rnd(2, 6); u = rnd(2, 6); c = q * rnd(1, 5); } while (p >= q || pgcd(p, q) > 1); const H = q * u, x = p * u, s = c * p / q, v = rnd(0, 1);
    return exo({
      title: v ? 'À quelle hauteur a-t-on coupé la pyramide ?' : 'Volume enlevé à une pyramide', skill: 'Utiliser une réduction dans une section', statement: r`Une pyramide régulière a pour base un carré de $${c}$ cm de côté. Sa hauteur est $${H}$ cm. On la coupe par un plan parallèle à la base : la section est un carré ${v ? r`d'aire $${nb(s * s)}$ cm²` : r`de $${nb(s)}$ cm de côté`}.

**${v ? 'À quelle distance du sommet le plan passe-t-il, en centimètres ?' : 'Quel est le volume de la petite pyramide enlevée, en cm³ ?'}**${v ? '' : ' *(fraction ou valeur exacte)*'}`, answer: v ? String(x) : fracRep(s * s * x, 3), placeholder: v ? 'En cm' : 'En cm³',
      hint1: 'La petite pyramide est une réduction de la grande. Quel est le rapport de réduction ?', hint2: v ? r`Le côté de la section est $\sqrt{${nb(s * s)}}$ cm. Comparez-le à $${c}$ cm.` : r`Le rapport des côtés est aussi celui des hauteurs. Puis $V = \dfrac{\text{aire de la base} \times \text{hauteur}}{3}$.`,
      solution: r`${v ? r`La section a pour côté $\sqrt{${nb(s * s)}} = ${nb(s)}$ cm. ` : ''}Le rapport de réduction est $${s === p ? fracTex(p, q) : frac(nb(s), c) + ' = ' + fracTex(p, q)}$. La petite pyramide a donc pour hauteur $${fracTex(p, q)} \times ${H} = ${x}$ cm.

${v ? r`Le plan passe à $${x}$ cm du sommet.

**Attention.** Le rapport des aires est $${fracTex(p * p, q * q)}$ : c'est le carré du rapport des longueurs.` : r`Son volume est $${frac(r`${nb(s * s)} \times ${x}`, 3)} = ${s * s * x % 3 ? frac(s * s * x, 3) : nb(s * s * x / 3)}$ cm³.`}`
    });
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_crpe-10'(tier) {
      return tire(tier, {
        1: [chasles, translations, quatriemeAngle], 2: [chasles, translations, polygoneRegulier, () => prevoir(ELEVE_10)],
        3: [cylindreCoupe, () => analyser(ELEVE_10), () => juger(AFFIRM_10, 3), () => ordonner(pick(PREUVES_10))], 4: [diagonales, solideTronque, sectionPyramide, () => juger(AFFIRM_10, 4), () => ordonner(pick(PREUVES_10))]
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["crpe-10"] = "c2aaec";

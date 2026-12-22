// Fichier généré par scripts/build_chapters.js d'après js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const SOURCES = {
'crpe-11': ['6A1', '5A1', '4A1', 'Algo']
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
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const accent = String.fromCharCode(96);
const cellule = (s) => accent + s + accent;
const scratch = (s) => '\n\n' + accent.repeat(3) + 'scratch\n' + s + '\n' + accent.repeat(3) + '\n\n';
const C = { t: 'var(--text-main, #0f172a)', m: 'var(--text-muted, #64748b)', b: 'var(--fig-bleu, #2563eb)', r: 'var(--fig-rouge, #dc2626)', v: 'var(--fig-vert, #047857)', o: 'var(--fig-orange, #b45309)' };
const f1 = (x) => +x.toFixed(1);
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round">${body}</g></svg>\n\n`;
const ln = (x1, y1, x2, y2, c = C.t, w = 1.8, dash = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const tx = (x, y, s, c = C.t, a = 'middle', z = 14) => `<text x="${f1(x)}" y="${f1(y)}" fill="${c}" text-anchor="${a}" font-size="${z}" font-weight="700">${s}</text>`;
const arc = (S, A, B, R, c, lab, k = 1.75) => {
    const u = Math.atan2(A[1] - S[1], A[0] - S[0]); let d = Math.atan2(B[1] - S[1], B[0] - S[0]) - u; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    const p = (t, q) => [S[0] + q * Math.cos(t), S[1] + q * Math.sin(t)], a = p(u, R), b = p(u + d, R), m = p(u + d / 2, R * k);
    return `<path d="M ${f1(a[0])} ${f1(a[1])} A ${R} ${R} 0 0 ${d > 0 ? 1 : 0} ${f1(b[0])} ${f1(b[1])}" fill="none" stroke="${c}" stroke-width="1.8"/>` + tx(m[0], m[1] + 5, lab, c, 'middle', 13);
  };
const droit = (S, A, B, k = 10) => { const u = (P) => { const n = Math.hypot(P[0] - S[0], P[1] - S[1]); return [(P[0] - S[0]) / n * k, (P[1] - S[1]) / n * k]; }, a = u(A), b = u(B); return `<polyline points="${[[S[0] + a[0], S[1] + a[1]], [S[0] + a[0] + b[0], S[1] + a[1] + b[1]], [S[0] + b[0], S[1] + b[1]]].map((p) => p.map(f1).join(',')).join(' ')}" fill="none" stroke="${C.r}" stroke-width="1.5"/>`; };
const analyser = (sujets) => G._crpeAnalyser(sujets);
const prevoir = (sujets) => G._crpePrevoir(sujets);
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
const ELEVE_11 = [
    {
      consigne: 'On demande le nombre affiché à la fin d\'un script.', texte: true, tirer: () => [rnd(2, 9), rnd(3, 6), rnd(2, 9)], montre: ([a, k, b]) => r`mettre $s$ à $${a}$ ; répéter $${k}$ fois « ajouter $${b}$ à $s$ » ; dire $s$`,
      juste: { f: ([a, k, b]) => a + k * b, t: 'La valeur de départ est conservée, puis on ajoute autant de fois que le nombre de passages.' },
      regles: [
        { t: 'Il exécute une seule fois le contenu de la boucle.', f: ([a, , b]) => a + b, o: 'Il lit le script comme une suite d\'instructions simples. On lui fait mimer le script avec des jetons.' },
        { t: 'Il oublie la valeur de départ.', f: ([, k, b]) => k * b, o: 'Il ne regarde que la boucle. Un tableau de suivi commence toujours par la ligne « avant la boucle ».' },
        { t: 'Il ajoute les deux nombres, puis multiplie par le nombre de passages.', f: ([a, k, b]) => (a + b) * k, o: 'Il répète aussi la première instruction. On observe le décalage : elle est placée avant la boucle, pas dedans.' },
        { t: 'Il fait un passage de moins que prévu.', f: ([a, k, b]) => a + (k - 1) * b, o: 'Il compte la valeur de départ comme un premier passage. On numérote les passages dans le tableau de suivi.' }
      ], piste: 'Dressez le tableau de suivi, puis cherchez quelle ligne l\'élève a lue ou sautée.'
    },
    {
      consigne: 'Un script fait tracer au lutin un polygone régulier. On demande de combien de degrés le lutin doit tourner à chaque sommet.', texte: true, tirer: () => pick([3, 5, 6, 9, 10, 12, 15, 18, 20]), montre: (n) => r`polygone régulier à $${n}$ côtés`,
      juste: { f: (n) => 360 / n, t: 'En faisant le tour de la figure, le lutin tourne en tout de 360 degrés.' },
      regles: [
        { t: 'Il donne l\'angle entre deux côtés de la figure.', f: (n) => 180 - 360 / n, o: 'Il pense à l\'angle qu\'il voit dans la figure, et non au virage du lutin. On lui fait parcourir la figure à pied.' },
        { t: 'Il divise 180 degrés par le nombre de côtés.', f: (n) => 180 / n, o: 'Il se souvient de la somme des angles du triangle. On lui demande dans quelle direction le lutin regarde à la fin.' },
        { t: 'Il donne la somme des angles du polygone.', f: (n) => 180 * (n - 2), o: 'Il connaît une formule, mais elle répond à une autre question. On revient au mouvement du lutin.' },
        { t: 'Il répond toujours un tour complet.', f: () => 360, o: 'Il sait que le lutin fait un tour en tout, mais oublie de le partager entre les sommets.' }
      ], piste: r`Calculez $360 \div n$, l'angle intérieur, puis cherchez le lien avec ses réponses.`
    }
  ];
const PREUVES_11 = [
    () => { const n = rnd(4, 12), q = pick(['une fête de l\'école', 'une sortie', 'la bibliothèque']); return {
      titre: 'Ordonner un programme : partager une dépense', code: true, sujet: r`Pour ${q}, deux classes partagent à égalité le prix de $${n}$ articles. Un script demande les prix l'un après l'autre, puis affiche une seule fois la part d'une classe. La variable $t$ contient le total, puis la part.`,
      etapes: ['mettre t à (0)', `répéter ${n} fois`, '    demander [Prix ?] et attendre', '    ajouter (réponse) à t', 'mettre t à (t / 2)', 'dire (t)'],
      retenir: 'Ce qui est fait une seule fois est placé avant ou après la boucle : la mise à zéro avant, le partage et l\'affichage après.' }; },
    () => { const a = rnd(2, 9), k = rnd(4, 9); return {
      titre: 'Ordonner un programme : une somme de doubles', code: true, sujet: r`Un script calcule la somme de $${k + 1}$ nombres. Le premier est $${a}$, et chacun des suivants est le double du précédent : $${a} + ${2 * a} + ${4 * a} + \ldots$ La variable $n$ contient le dernier nombre calculé et $s$ la somme.`,
      etapes: [`mettre n à (${a})`, 'mettre s à (n)', `répéter ${k} fois`, '    mettre n à (2 * n)', '    ajouter (n) à s', 'dire (s)'],
      retenir: 'La somme contient déjà le premier nombre avant la boucle. Il faut donc doubler avant d\'ajouter, sinon ce premier nombre serait compté deux fois.' }; },
    () => { const m = pick(['bonjour', 'merci', 'bravo', 'au revoir']), k = pick([2, 3, 5, 10]); return {
      titre: 'Ordonner un programme : multiple ou non', code: true, sujet: r`Un script demande un nombre et dit s'il est multiple de $${k}$. Il termine toujours par « ${m} ».`,
      etapes: ['demander [Un nombre ?] et attendre', `si ((reste de (réponse) divisé par (${k})) = 0) alors`, '    dire [multiple]', 'sinon', '    dire [non multiple]', `dire [${m}]`],
      retenir: 'Le mot « sinon » est aligné avec « si ». La dernière instruction n\'est pas décalée : elle est exécutée dans tous les cas.' }; }
  ];
const cmp = (op, a, b) => ({ '<': a < b, '>': a > b, '=': a === b })[op];
const conditionComposee = () => {
    const [v, a, b, p, q] = [rnd(1, 30), rnd(5, 14), rnd(16, 26), rnd(2, 9), rnd(10, 40)], [lie, o1, o2] = pick([['et', '>', '<'], ['ou', '<', '>']]), A = cmp(o1, v, a), B = cmp(o2, v, b), T = lie === 'et' ? A && B : A || B, n = T ? v * p : v + q, vf = (x) => (x ? 'vraie' : 'fausse');
    return exo({
      title: 'Condition composée avec « et » ou « ou »', skill: 'Évaluer une condition composée', statement: `Voici un script.${scratch(`mettre n à (${v})\nsi ((n ${o1} ${a}) ${lie} (n ${o2} ${b})) alors\n    mettre n à (${p} * n)\nsinon\n    ajouter (${q}) à n\ndire (n)`)}**Quel nombre le lutin affiche-t-il ?**`, answer: String(n), placeholder: 'Un entier',
      hint1: r`Pour $n = ${v}$, dites si chacune des deux petites conditions est vraie ou fausse.`, hint2: lie === 'et' ? 'Avec « et », il faut que les deux soient vraies.' : 'Avec « ou », il suffit qu\'une des deux soit vraie.',
      solution: r`Pour $n = ${v}$, « $n ${o1} ${a}$ » est ${vf(A)} et « $n ${o2} ${b}$ » est ${vf(B)}. Avec « ${lie} », la condition est donc ${vf(T)}.

Le lutin exécute ${T ? r`le premier bloc : $${p} \times ${v} = ${n}$` : r`le bloc « sinon » : $${v} + ${q} = ${n}$`}. Il affiche $${n}$.`
    });
  };
const echange = () => {
    const a = rnd(2, 20), b = rnd(2, 20, [a]), m = rnd(0, 2), k = rnd(2, 5), code = [`mettre c à (a)\nmettre a à (b)\nmettre b à (c)`, `mettre a à (b)\nmettre b à (a)`, `mettre a à (a + b)\nmettre b à (a - b)`][m], fin = [[b, a], [b, b], [a + b, a]][m], i = rnd(0, 1), res = i ? fin[1] : fin[0];
    return exo({
      title: 'Suivre l\'échange de deux variables', skill: 'Distinguer ancienne et nouvelle valeur', statement: `Voici un script.${scratch(`mettre a à (${a})\nmettre b à (${b})\n${code}\ndire (${k} * ${i ? 'b' : 'a'})`)}**Quel nombre le lutin affiche-t-il ?**`, answer: String(k * res), placeholder: 'Un entier',
      hint1: 'Dressez un tableau avec une ligne par instruction et une colonne par variable.', hint2: 'Quand on écrit « mettre a à … », l\'ancienne valeur de $a$ est perdue.',
      solution: [r`$c$ garde la valeur $${a}$, puis $a$ prend la valeur $${b}$ et $b$ prend la valeur $${a}$ : les deux valeurs sont échangées.`, r`$a$ prend la valeur $${b}$. L'ancienne valeur $${a}$ est perdue : à la ligne suivante, $b$ reçoit la nouvelle valeur de $a$, donc $${b}$. L'échange n'a pas eu lieu, il fallait une troisième variable.`, r`$a$ prend la valeur $${a} + ${b} = ${a + b}$. Puis $b$ prend la valeur $${a + b} - ${b} = ${a}$.`][m] + r`

À la fin, $${i ? 'b' : 'a'} = ${res}$. Le lutin affiche $${k} \times ${res} = ${k * res}$.`
    });
  };
const passages = (tier) => {
    let a, p, L, x, k, c; do { a = rnd(1, 12); p = rnd(3, 9); L = tier === 1 ? rnd(20, 60) : rnd(80, 900); x = a; k = 0; c = tier === 1 ? null : [pick([2, 3]), rnd(1, 9)]; while (x <= L && k < 60) { x = tier === 1 ? x + p : x * c[0] + c[1]; k++; } } while (k < 3 || k > 12);
    const l = []; for (let y = a, i = 0; i <= k; i++) { l.push(y); y = tier === 1 ? y + p : y * c[0] + c[1]; }
    const inv = tier > 1 && rnd(0, 1);
    return exo({
      title: tier === 1 ? 'Combien de passages dans la boucle ?' : 'Boucle « jusqu\'à ce que » : passages et valeur finale', skill: 'Suivre une boucle conditionnelle', statement: `Voici un script.${scratch(`mettre n à (${a})\nrépéter jusqu'à ce que (n > ${L})\n    ${tier === 1 ? `ajouter (${p}) à n` : `mettre n à ((${c[0]} * n) + ${c[1]})`}\ndire (n)`)}**${inv ? 'Quel nombre le lutin affiche-t-il ?' : 'Combien de passages la boucle fait-elle ?'}**`, answer: String(inv ? x : k), placeholder: 'Un entier',
      hint1: r`Écrivez les valeurs successives de $n$ et comptez les passages, pas les valeurs.`, hint2: r`On s'arrête dès que $n$ dépasse strictement $${L}$. Après le premier passage, $n = ${l[1]}$.`,
      solution: r`Valeurs successives de $n$ : $${l[0]}$ au départ, puis $${l.slice(1).map(nb).join('$, $')}$.

La boucle s'arrête quand $n = ${nb(x)}$, car $${nb(x)} > ${L}$. ${inv ? r`Le lutin affiche $${nb(x)}$, après $${k}$ passages.` : r`Il y a eu $${k}$ passages : la valeur de départ n'en est pas un.`}`
    });
  };
const tableauSuivi = () => {
    const a = rnd(1, 6), d = rnd(1, 4), k = rnd(4, 5), m = rnd(0, 1), lig = [[a, 0]]; for (let i = 0; i < k; i++) { const [n, s] = lig[i]; lig.push(m ? [n + d, s + n + d] : [n + d, s + n]); }
    const L = rnd(2, k), j = rnd(0, 1) ? 1 : (L > 2 ? 0 : 1), res = lig[L][j];
    return exo({
      title: 'Compléter un tableau de suivi', skill: 'Suivre deux variables dans une boucle', statement: `Voici un script, puis son tableau de suivi.${scratch(`mettre n à (${a})\nmettre s à (0)\nrépéter ${k} fois\n    ${m ? `ajouter (${d}) à n\n    ajouter (n) à s` : `ajouter (n) à s\n    ajouter (${d}) à n`}`)}\n\n| Moment | $n$ | $s$ |\n|:---|:---:|:---:|\n${lig.slice(0, L + 1).map(([n, s], i) => `| ${i ? `Après le passage ${i}` : 'Avant la boucle'} | ${i === L ? (j ? '…' : '**?**') : `$${n}$`} | ${i === L ? (j ? '**?**' : '…') : i > 1 ? '…' : `$${s}$`} |`).join('\n')}\n\n**Quel nombre faut-il écrire à la place du point d'interrogation ?**`, answer: String(res), placeholder: 'Un entier',
      hint1: 'Complétez le tableau ligne par ligne, sans sauter d\'étape.', hint2: m ? r`Dans la boucle, $n$ change **avant** d'être ajouté à $s$.` : r`Dans la boucle, on ajoute à $s$ la valeur de $n$ **avant** qu'elle change.`,
      solution: r`${m ? r`À chaque passage, $n$ augmente de $${d}$, puis cette nouvelle valeur est ajoutée à $s$.` : r`À chaque passage, la valeur actuelle de $n$ est ajoutée à $s$, puis $n$ augmente de $${d}$.`}

| Moment | $n$ | $s$ |
|:---|:---:|:---:|
${lig.slice(0, L + 1).map(([n, s], i) => `| ${i ? `Après le passage ${i}` : 'Avant la boucle'} | $${n}$ | $${s}$ |`).join('\n')}

Le nombre cherché est $${res}$.`
    });
  };
const compterCondition = () => {
    let a, b, t, l; const N = pick([20, 30, 40]); do { a = rnd(4, N / 2); b = rnd(N / 2 + 1, N - 3); t = rnd(0, 2); l = Array.from({ length: N }, (_, i) => i + 1).filter((n) => [n > a && n < b, n < a || n > b, n > a && n % 2 === 0][t]); } while (l.length < 4 || l.length > N - 3);
    const c = [`(n > ${a}) et (n < ${b})`, `(n < ${a}) ou (n > ${b})`, `(n > ${a}) et ((reste de (n) divisé par (2)) = 0)`][t];
    return exo({
      title: 'Compter les nombres qui vérifient une condition', skill: 'Interpréter une condition composée', statement: r`On teste la condition suivante pour tous les entiers $n$ de $1$ à $${N}$ :

${cellule(c)}

**Pour combien de ces entiers la condition est-elle vraie ?**`, answer: String(l.length), placeholder: 'Un entier', hint1: 'Placez les entiers sur une droite et coloriez ceux qui conviennent.', hint2: ['Avec « et », on garde les nombres qui conviennent aux deux conditions. Les bornes sont exclues.', 'Avec « ou », on garde les nombres qui conviennent à au moins une condition. Les bornes sont exclues.', 'Un reste nul dans la division par 2 veut dire que le nombre est pair.'][t],
      solution: [r`Il faut $n > ${a}$ et $n < ${b}$ : les entiers de $${a + 1}$ à $${b - 1}$. Il y en a $${b - 1} - ${a + 1} + 1 = ${l.length}$.`, r`Les entiers plus petits que $${a}$ vont de $1$ à $${a - 1}$ : il y en a $${a - 1}$. Ceux qui dépassent $${b}$ vont de $${b + 1}$ à $${N}$ : il y en a $${N - b}$. En tout : $${l.length}$.`, r`Il faut un nombre pair, strictement supérieur à $${a}$ : de $${l[0]}$ à $${l[l.length - 1]}$, de $2$ en $2$. Il y en a $${l.length}$.`][t]
    });
  };
const negation = () => {
    const a = rnd(3, 12), b = a + rnd(5, 20), m = rnd(0, 1), F = (o1, l, o2) => `(n ${o1} ${a}) ${l} (n ${o2} ${b})`, dep = m ? F('<', 'ou', '>') : F('>', 'et', '<');
    const o = m ? [F('≥', 'et', '≤'), F('>', 'et', '<'), F('≥', 'ou', '≤'), F('>', 'ou', '<')] : [F('≤', 'ou', '≥'), F('<', 'ou', '>'), F('≤', 'et', '≥'), F('<', 'et', '>')];
    return qcm({
      title: 'Écrire le contraire d\'une condition', skill: 'Nier une condition composée', statement: r`Un élève a écrit « si ${cellule(dep)} alors ». Pour traiter les autres cas, il cherche la condition contraire, vraie exactement quand la première est fausse.

**Quelle condition convient ?**`, options: o.map(cellule), hint1: r`Testez les nombres $${a}$ et $${b}$, puis un nombre entre les deux et un nombre au-delà.`, hint2: 'Le contraire de « A et B » est « non A ou non B ». Le contraire de « A ou B » est « non A et non B ».',
      solution: `La condition ${cellule(o[0])} convient. Le contraire d'une condition avec « ${m ? 'ou' : 'et'} » s'écrit avec « ${m ? 'et' : 'ou'} », et le contraire de « $>$ » est « $\\leq$ », celui de « $<$ » est « $\\geq$ ».\n\n**Contrôle.** Pour $n = ${a}$, la première condition est fausse : son contraire doit être vrai. C'est ce qui élimine ${cellule(o[1])}. Quant à ${cellule(o[2])} et ${cellule(o[3])}, elles sont ${m ? 'vraies pour tous les nombres' : 'fausses pour tous les nombres'}.`
    });
  };
const jugerScript = () => {
    const a = rnd(1, 5), p = rnd(2, 4), L = rnd(12, 30), S = [], N = []; let n = a, s = 0, k = 0; while (n <= L) { S.push(s); N.push(n); s += n; n += p; k++; } const m = N[N.length - 1];
    const P = [
      [r`La boucle fait $${k}$ passages.`, true, r`$n$ prend successivement les valeurs $${N.join('$, $')}$ : il y a $${k}$ passages.`], [r`La boucle fait $${k + 1}$ passages.`, false, r`Il y a $${k}$ passages : la valeur $n = ${n}$ arrête la boucle.`],
      [r`À la fin, $n$ vaut $${n}$.`, true, r`$n$ vaut $${m}$ au début du dernier passage, puis on lui ajoute $${p}$.`], [r`À la fin, $n$ vaut $${L}$.`, n === L, r`$n$ vaut $${n}$ à la fin : la première valeur qui dépasse $${L}$.`],
      [r`Le lutin affiche $${s}$.`, true, r`$${N.join(' + ')} = ${s}$.`], [r`Le lutin affiche $${s + n}$.`, false, r`La valeur $${n}$ n'est pas ajoutée, car la boucle s'est arrêtée : il affiche $${s}$.`],
      [r`Si l'on remplace $${L}$ par $${n - 1}$, le lutin affiche le même nombre.`, true, r`La boucle s'arrête toujours à $n = ${n}$, puisque $${m} \leq ${n - 1}$ et $${n} > ${n - 1}$.`], [r`Si l'on échange les deux instructions de la boucle, le lutin affiche le même nombre.`, false, r`On ajouterait à $s$ les valeurs $${N.slice(1).concat(n).join('$, $')}$ : la somme serait plus grande.`]
    ].filter(([t]) => !(t.includes('Si l\'on remplace') && n - 1 === L)).map(([t, v, q]) => ({ t, v, p: q }));
    let ch; do { ch = G.shuffle(P.slice()).slice(0, 4); } while (!ch.some((x) => x.v) || ch.every((x) => x.v));
    return G._multiQuestion({
      titre: 'Juger des affirmations sur un script', competence: 'Analyser le déroulement d\'un script', sujet: `Voici un script.${scratch(`mettre n à (${a})\nmettre s à (0)\nrépéter jusqu'à ce que (n > ${L})\n    ajouter (n) à s\n    ajouter (${p}) à n\ndire (s)`)}`, propositions: ch,
      indice: r`Dressez le tableau de suivi de $n$ et de $s$, jusqu'à l'arrêt de la boucle.`, indice2: r`Au premier passage, $s$ devient $${a}$ et $n$ devient $${a + p}$.`
    });
  };
const entree = () => {
    let k, a, b, x, v; do { k = rnd(2, 4); a = rnd(2, 3); b = rnd(1, 9); x = rnd(1, 9); v = x; for (let i = 0; i < k; i++) v = a * v + b; } while (v > 2000);
    const rem = [v]; for (let i = 0; i < k; i++) rem.push((rem[i] - b) / a);
    return exo({
      title: 'Retrouver le nombre de départ d\'un script', skill: 'Remonter un algorithme', statement: `Voici un script.${scratch(`demander [Choisir un nombre] et attendre\nmettre n à (réponse)\nrépéter ${k} fois\n    mettre n à ((${a} * n) + ${b})\ndire (n)`)}Le lutin a affiché $${nb(v)}$. **Quel nombre avait été choisi ?**`, answer: String(x), placeholder: 'Un entier',
      hint1: 'Remontez le script à partir de la fin, passage par passage.', hint2: r`Pour annuler un passage, on soustrait $${b}$, puis on divise par $${a}$.`,
      solution: r`Un passage multiplie par $${a}$ puis ajoute $${b}$. On l'annule avec les opérations contraires, dans l'ordre inverse : soustraire $${b}$, puis diviser par $${a}$.

En remontant les $${k}$ passages : $${rem.map(nb).join('$, puis $')}$. Le nombre choisi est $${x}$.`
    });
  };
const euclide = () => {
    let a, b, l, d; do { d = rnd(2, 9); a = d * rnd(3, 14); b = d * rnd(3, 14); l = [[a, b]]; let [u, v] = [a, b]; while (u !== v && l.length < 30) { if (u > v) u -= v; else v -= u; l.push([u, v]); } } while (a === b || l.length < 4 || l.length > 9); const g = l[l.length - 1][0], k = l.length - 1, q = rnd(0, 1);
    return exo({
      title: 'Soustractions successives', skill: 'Exécuter un algorithme avec boucle et condition', statement: `Voici un script.${scratch(`mettre a à (${a})\nmettre b à (${b})\nmettre c à (0)\nrépéter jusqu'à ce que (a = b)\n    si (a > b) alors\n        mettre a à (a - b)\n    sinon\n        mettre b à (b - a)\n    ajouter (1) à c\ndire (${q ? 'a' : 'c'})`)}**Quel nombre le lutin affiche-t-il ?**`, answer: String(q ? g : k), placeholder: 'Un entier',
      hint1: r`Écrivez les couples $(a ; b)$ successifs. À chaque passage, un seul des deux nombres change.`, hint2: r`Après le premier passage, on a $(a ; b) = (${l[1].join(' ; ')})$.`,
      solution: r`Couples successifs : $${l.map((c) => `(${c.join(' ; ')})`).join('$, $')}$. La boucle s'arrête quand les deux nombres sont égaux, après $${k}$ passages.

Le lutin affiche $${q ? g : k}$.

**À retenir.** Un diviseur commun de $a$ et $b$ divise aussi leur différence : cet algorithme trouve le plus grand diviseur commun, ici $${g}$.`
    });
  };
const syracuse = () => {
    let n, l; do { n = rnd(5, 60); l = [n]; while (l[l.length - 1] !== 1) { const x = l[l.length - 1]; l.push(x % 2 ? 3 * x + 1 : x / 2); } } while (l.length < 6 || l.length > 14); const q = rnd(0, 1), M = Math.max(...l);
    return exo({
      title: 'Pair ou impair : suivre un script jusqu\'à 1', skill: 'Suivre une boucle avec une condition', statement: `Voici un script.${scratch(`mettre n à (${n})\nmettre c à (0)\n${q ? `mettre m à (${n})\n` : ''}répéter jusqu'à ce que (n = 1)\n    si ((reste de (n) divisé par (2)) = 0) alors\n        mettre n à (n / 2)\n    sinon\n        mettre n à ((3 * n) + 1)\n${q ? '    si (n > m) alors\n        mettre m à (n)\n' : ''}    ajouter (1) à c\ndire (${q ? 'm' : 'c'})`)}**Quel nombre le lutin affiche-t-il ?**`, answer: String(q ? M : l.length - 1), placeholder: 'Un entier',
      hint1: r`Écrivez toutes les valeurs de $n$, jusqu'à $1$.`, hint2: q ? r`La variable $m$ garde la plus grande valeur prise par $n$.` : r`La variable $c$ compte les passages dans la boucle : la valeur de départ n'est pas comptée.`,
      solution: r`Valeurs de $n$ : $${l.join('$, $')}$.

${q ? r`$m$ est remplacé chaque fois que $n$ le dépasse : à la fin, il contient la plus grande valeur, $${M}$.` : r`Il y a $${l.length - 1}$ passages dans la boucle : $c$ vaut $${l.length - 1}$.`} C'est ce qu'affiche le lutin.`
    });
  };
const compteurBoucle = () => {
    let N, a, b, l; do { N = rnd(30, 80); a = pick([2, 3, 4, 5]); b = pick([3, 5, 7, 10].filter((x) => x % a)); l = rnd(0, 1); } while (b < a); const n1 = Math.floor(N / a), n2 = Math.floor(N / b), m = a * b / pgcd(a, b), n12 = Math.floor(N / m), v = l ? n1 + n2 - n12 : n12, re = (k) => `((reste de (n) divisé par (${k})) = 0)`;
    if (v < 1) return compteurBoucle();
    return exo({
      title: 'Compter avec une boucle et une condition composée', skill: 'Traduire un script en problème d\'arithmétique', statement: `Voici un script.${scratch(`mettre n à (1)\nmettre c à (0)\nrépéter ${N} fois\n    si (${re(a)} ${l ? 'ou' : 'et'} ${re(b)}) alors\n        ajouter (1) à c\n    ajouter (1) à n\ndire (c)`)}**Quel nombre le lutin affiche-t-il ?**`, answer: String(v), placeholder: 'Un entier',
      hint1: r`Quelles sont les valeurs prises par $n$ dans la boucle ? Que veut dire « le reste est $0$ » ?`, hint2: l ? r`Comptez les multiples de $${a}$, puis ceux de $${b}$. Certains sont comptés deux fois.` : r`Un nombre multiple de $${a}$ et de $${b}$ est un multiple de $${m}$.`,
      solution: r`Dans la boucle, $n$ prend les valeurs de $1$ à $${N}$. Le compteur $c$ augmente quand $n$ est un multiple de $${a}$ ${l ? 'ou' : 'et'} de $${b}$.

${l ? r`De $1$ à $${N}$, il y a $${n1}$ multiples de $${a}$ et $${n2}$ multiples de $${b}$. Les multiples de $${m}$, au nombre de $${n12}$, sont dans les deux listes : on ne les compte qu'une fois. On obtient $${n1} + ${n2} - ${n12} = ${v}$.` : r`Ce sont les multiples de $${m}$. Or $${N} = ${m} \times ${n12}${N % m ? ` + ${N % m}` : ''}$ : il y en a $${v}$.`} Le lutin affiche $${v}$.`
    });
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_crpe-11'(tier) {
      return tire(tier, {
        1: [conditionComposee, echange, passages], 2: [passages, tableauSuivi, compterCondition, () => prevoir(ELEVE_11)],
        3: [negation, jugerScript, () => analyser(ELEVE_11), () => ordonner(pick(PREUVES_11)())], 4: [entree, euclide, syracuse, compteurBoucle]
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["crpe-11"] = "c2aaec";

// Fichier généré par scripts/build_chapters.js d'après js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const SOURCES = {
'crpe-01': ['6N5', 'N5', '6N1']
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
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const C = { t: 'var(--text-main, #0f172a)', m: 'var(--text-muted, #64748b)', b: 'var(--fig-bleu, #2563eb)', r: 'var(--fig-rouge, #dc2626)', v: 'var(--fig-vert, #047857)', o: 'var(--fig-orange, #b45309)' };
const f1 = (x) => +x.toFixed(1);
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round">${body}</g></svg>\n\n`;
const ln = (x1, y1, x2, y2, c = C.t, w = 1.8, dash = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const tx = (x, y, s, c = C.t, a = 'middle', z = 14) => `<text x="${f1(x)}" y="${f1(y)}" fill="${c}" text-anchor="${a}" font-size="${z}" font-weight="700">${s}</text>`;
const casEleve = (sujets) => {
    const s = pick(sujets), regle = pick(s.regles), voir = s.affiche || ((v) => nb(v)), calcul = (d) => (s.texte ? s.montre(d) : `$${s.montre(d)}$`), p = [];
    for (let k = 0; k < 20000 && p.length < 3; k++) {
      const d = s.tirer(), v = [...s.regles.map((x) => x.f(d)), s.juste.f(d)];
      if (v.some((x) => typeof x === 'number' && (!Number.isFinite(x) || Math.abs(x - +x.toFixed(4)) > 1e-9 || (!s.decimal && Math.abs(x - Math.round(x)) > 1e-9)))) continue;
      if (new Set(v.map(voir)).size < v.length || (s.valide && !s.valide(d)) || p.some((q) => s.montre(q) === s.montre(d))) continue;
      p.push(d);
    }
    if (p.length < 3) throw new Error('règle fausse : données introuvables');
    const lignes = p.slice(0, 2).map((d) => `- ${calcul(d)} : il répond **$${voir(regle.f(d))}$**.`).join('\n');
    return { s, regle, voir, p, lignes, calcul };
  };
const analyser = (sujets) => {
    const { s, regle, voir, p, lignes, calcul } = casEleve(sujets);
    return qcm({
      title: 'Trouver la règle fausse d\'un élève', skill: 'Analyser l\'erreur d\'un élève à partir de ses réponses',
      statement: `${s.consigne} Voici deux réponses du même élève.\n\n${lignes}\n\n**Quelle règle fausse explique ses deux réponses ?**`,
      options: [regle.t].concat(s.regles.filter((x) => x !== regle).map((x) => x.t)),
      hint1: 'Cherchez d\'abord la réponse juste, puis essayez chaque règle sur le premier calcul.', hint2: s.piste,
      solution: `**La règle de l'élève.** ${regle.t} Sur les deux calculs, elle donne bien $${voir(regle.f(p[0]))}$ puis $${voir(regle.f(p[1]))}$. Les autres règles donnent d'autres nombres.\n\n**Réponses justes.** ${p.slice(0, 2).map((d) => `${calcul(d)} : $${voir(s.juste.f(d))}$`).join(' ; ')}. ${s.juste.t}\n\n**D'où vient l'erreur, que proposer ?** ${regle.o}`
    });
  };
const prevoir = (sujets) => {
    const { s, regle, voir, p, lignes, calcul } = casEleve(sujets), v = regle.f(p[2]);
    return exo({
      title: 'Prévoir la réponse d\'un élève qui se trompe', skill: 'Reproduire une erreur d\'élève pour la comprendre',
      statement: `${s.consigne} Un élève applique toujours la même règle, qui est fausse.\n\n${lignes}\n\n**Que répondra-t-il pour ${s.texte ? 'le cas suivant' : calcul(p[2])} ?**${s.texte ? `\n\n- ${calcul(p[2])}` : ''}${s.note ? `\n\n*${s.note}*` : ''}`,
      answer: s.saisie ? s.saisie(v) : rep(v), placeholder: 'La réponse de l\'élève', ...(s.plus || {}),
      hint1: 'Ne donnez pas la réponse juste : cherchez comment l\'élève a obtenu ses deux réponses.', hint2: s.piste,
      solution: `**La règle de l'élève.** ${regle.t}\n\nPour ${s.texte ? 'le dernier cas' : calcul(p[2])}, elle donne $${voir(v)}$. La réponse juste est $${voir(s.juste.f(p[2]))}$. ${s.juste.t}\n\n**D'où vient l'erreur, que proposer ?** ${regle.o}`
    });
  };
const juger = (b, tier) => {
    const n = tier === 4 ? 5 : 4, k = rnd(1, n - 1), prop = (v) => ([t, p]) => ({ t, v, p });
    return G._multiQuestion({
      titre: b.titre, competence: 'Juger une affirmation et le justifier', sujet: b.sujet,
      propositions: G.shuffle(b.vrais.slice()).slice(0, k).map(prop(true)).concat(G.shuffle(b.faux.slice()).slice(0, n - k).map(prop(false))),
      indice: b.indice || 'Pour chaque affirmation, cherchez un contre-exemple. Un seul suffit pour montrer qu\'elle est fausse.', indice2: b.indice2
    });
  };
const ordonner = (o) => G._orderQuestion(Object.assign({ indice: 'Cherchez d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.' }, o));
const ELEVE_01 = [
    {
      consigne: 'On demande **combien de dizaines, en tout**, contient un nombre.', tirer: () => rnd(1201, 9899), valide: (n) => !/0/.test(String(n)),
      montre: (n) => nb(n), juste: { f: (n) => Math.floor(n / 10), t: 'On lit tous les chiffres situés à gauche des unités : une centaine contient déjà $10$ dizaines.' },
      regles: [
        { t: 'Il donne le chiffre des dizaines.', f: (n) => Math.floor(n / 10) % 10, o: 'Il confond le chiffre et le nombre de dizaines. On peut lui faire échanger les centaines contre des dizaines avec du matériel.' },
        { t: 'Il donne le nombre de centaines.', f: (n) => Math.floor(n / 100), o: 'Il se trompe d\'une colonne. Un tableau de numération et la question « Combien de paquets de dix ? » l\'aident à se repérer.' },
        { t: 'Il donne le nombre formé par les deux derniers chiffres.', f: (n) => n % 100, o: 'Il lit les dizaines et les unités ensemble, sans tenir compte des centaines et des milliers. On peut lui faire décomposer le nombre.' },
        { t: 'Il donne le chiffre des centaines.', f: (n) => Math.floor(n / 100) % 10, o: 'Il se trompe de colonne et ne voit qu\'un chiffre. On reprend le nom de chaque rang, puis les échanges entre rangs.' }
      ], piste: 'Écrivez le nombre dans un tableau : milliers, centaines, dizaines, unités.'
    },
    {
      consigne: 'On demande **combien de minibus** il faut pour transporter tous les élèves.', tirer: () => [rnd(31, 98), pick([6, 7, 8, 9])], valide: ([a, b]) => a % b > 1 && a / b > 4,
      texte: true, montre: ([a, b]) => r`$${a}$ élèves, $${b}$ places par minibus`, juste: { f: ([a, b]) => Math.ceil(a / b), t: 'Le reste compte : il faut un minibus de plus pour les derniers élèves.' },
      regles: [
        { t: 'Il donne le quotient de la division et oublie le reste.', f: ([a, b]) => Math.floor(a / b), o: 'La division est bien faite, mais son résultat n\'est pas replacé dans la situation. On lui demande : « Où sont assis les élèves du reste ? »' },
        { t: 'Il donne le reste de la division.', f: ([a, b]) => a % b, o: 'Il ne sait plus ce que désigne chaque nombre de la division. On lui fait nommer « nombre de minibus pleins » et « élèves restants ».' },
        { t: 'Il additionne le quotient et le reste.', f: ([a, b]) => Math.floor(a / b) + a % b, o: 'Il compte un minibus par élève restant. Un dessin montre que ces élèves tiennent dans un seul minibus.' },
        { t: 'Il soustrait le nombre de places du nombre d\'élèves.', f: ([a, b]) => a - b, o: 'Il choisit une opération sans se représenter la situation. On peut lui faire remplir les minibus un par un.' }
      ], piste: 'Posez la division euclidienne, puis regardez ce que l\'élève fait du quotient et du reste.'
    }
  ];
const AFFIRM_01 = {
    titre: 'Nombres entiers : juger des affirmations', sujet: 'On considère des nombres entiers strictement positifs.',
    indice2: 'Testez de petits nombres : 2, 3, 6, 12. Pour les sommes, notez $n$ le premier entier.',
    vrais: [
      [r`La somme de trois entiers consécutifs est toujours un multiple de $3$.`, r`$n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)$.`],
      [r`Le produit de deux entiers consécutifs est toujours pair.`, r`De deux entiers consécutifs, l'un est pair, donc le produit est pair.`],
      [r`Un nombre divisible par $9$ est toujours divisible par $3$.`, r`$9k = 3 \times 3k$.`],
      [r`La somme de deux nombres impairs est toujours paire.`, r`$(2a + 1) + (2b + 1) = 2(a + b + 1)$.`],
      [r`Si un entier en divise deux autres, alors il divise aussi leur somme.`, r`$da + db = d(a + b)$.`],
      [r`Un nombre divisible par $2$ et par $3$ est toujours divisible par $6$.`, r`Sa décomposition en facteurs premiers contient un facteur $2$ et un facteur $3$, donc le produit $6$.`]
    ],
    faux: [
      [r`La somme de quatre entiers consécutifs est toujours un multiple de $4$.`, r`Contre-exemple : $1 + 2 + 3 + 4 = 10$.`],
      [r`Un nombre divisible par $3$ est toujours divisible par $9$.`, r`Contre-exemple : $6$.`],
      [r`Tous les nombres premiers sont impairs.`, r`Contre-exemple : $2$ est premier et pair.`],
      [r`Un nombre dont le chiffre des unités est $3$ est toujours divisible par $3$.`, r`Contre-exemple : $13$. Pour $3$, on regarde la somme des chiffres.`],
      [r`La somme de deux nombres premiers n'est jamais un nombre premier.`, r`Contre-exemple : $2 + 3 = 5$.`],
      [r`De deux entiers, le plus grand a toujours le plus de diviseurs.`, r`Contre-exemple : $12$ a six diviseurs, $13$ n'en a que deux.`]
    ]
  };
const PREUVES_01 = [
    {
      titre: 'Ordonner une preuve : critère de divisibilité par 9', sujet: r`On veut démontrer que si la somme des chiffres d'un nombre de trois chiffres est un multiple de $9$, alors ce nombre est un multiple de $9$.`,
      etapes: [
        r`On note $a$, $b$ et $c$ les chiffres des centaines, des dizaines et des unités du nombre $N$.`,
        r`D'après la numération de position, $N = 100a + 10b + c$.`,
        r`On fait apparaître la somme des chiffres dans cette écriture : $N = 99a + 9b + (a + b + c)$.`,
        r`Or, par hypothèse, cette parenthèse est un multiple de $9$ : elle s'écrit $9k$, avec $k$ entier.`,
        r`En remplaçant, $N = 99a + 9b + 9k = 9(11a + b + k)$ : c'est un multiple de $9$.`
      ],
      retenir: r`$100 = 99 + 1$ et $10 = 9 + 1$ : c'est ce qui fait apparaître la somme des chiffres. La même preuve sert pour $3$.`
    },
    {
      titre: 'Ordonner une preuve : le carré d\'un nombre impair', sujet: r`On veut démontrer que le carré d'un nombre impair est impair.`,
      etapes: [
        r`Soit $n$ un nombre impair : il existe un entier $k$ tel que $n = 2k + 1$.`,
        r`On élève cette expression au carré : $n^2 = (2k + 1)^2 = 4k^2 + 4k + 1$.`,
        r`On met $2$ en facteur dans les deux premiers termes du résultat : $n^2 = 2(2k^2 + 2k) + 1$.`,
        r`Le nombre $m = 2k^2 + 2k$, lu dans cette parenthèse, est un entier.`,
        r`Donc $n^2 = 2m + 1$ : le carré est impair.`
      ],
      retenir: r`Pour prouver qu'un nombre est impair, on l'écrit sous la forme $2m + 1$, avec $m$ entier.`
    },
    {
      titre: 'Ordonner une preuve : somme de cinq entiers consécutifs', sujet: r`On veut démontrer que la somme de cinq entiers consécutifs est un multiple de $5$.`,
      etapes: [
        r`On note $n$ l'entier du milieu.`,
        r`Les cinq entiers sont donc $n - 2$, $n - 1$, $n$, $n + 1$ et $n + 2$.`,
        r`On les additionne : $S = (n - 2) + (n - 1) + n + (n + 1) + (n + 2)$.`,
        r`Dans cette somme, les nombres $-2$, $-1$, $1$ et $2$ se compensent : il reste $S = 5n$.`,
        r`Comme $n$ est entier, $S$ est un multiple de $5$ : c'est cinq fois le nombre du milieu.`
      ],
      retenir: r`Choisir l'entier du milieu simplifie le calcul. Avec le plus petit entier $n$, on trouverait $5n + 10 = 5(n + 2)$.`
    }
  ];
const resteEleve = () => {
    const b = rnd(4, 12), q = rnd(6, 16), re = rnd(1, b - 1), k = rnd(1, 2), a = b * q + re;
    return exo({
      title: 'Corriger une division euclidienne', skill: 'Contrôler le reste d\'une division euclidienne',
      statement: r`Un élève divise $${a}$ par $${b}$. Il écrit : $${a} = ${b} \times ${q - k} + ${re + k * b}$.

L'égalité est juste, mais ce n'est pas la division euclidienne.

**Quel est le reste de la division euclidienne de $${a}$ par $${b}$ ?**`,
      answer: String(re), placeholder: 'Un entier', hint1: r`Comparez $${re + k * b}$ et $${b}$ : peut-on encore former un paquet ?`, hint2: 'Le reste doit être strictement inférieur au diviseur.',
      solution: r`Le nombre $${re + k * b}$ est supérieur ou égal à $${b}$ : on peut encore retirer $${k === 1 ? `${b}$, une fois` : `${b}$, deux fois`}.

$${re + k * b} = ${b} \times ${k} + ${re}$, donc $${a} = ${b} \times ${q} + ${re}$, avec $${re} < ${b}$. Le reste est $${re}$ et le quotient $${q}$.`
    });
  };
const paquets = () => {
    const [u, quoi, lot] = pick([[10, 'de $N$ crayons, vendus', 'boîtes'], [100, 'de $N$ enveloppes, vendues', 'paquets'], [100, 'de $N$ gommettes, vendues', 'planches'], [1000, 'de $N$ feuilles, vendues', 'cartons']]), n = u === 1000 ? rnd(12, 98) * 1000 + rnd(1, 9) * 100 : rnd(11, 99) * u + rnd(1, u - 1);
    return exo({
      title: 'Commander par paquets de 10, 100 ou 1 000', skill: 'Utiliser le nombre de dizaines, de centaines ou de milliers',
      statement: r`Une école a besoin ${quoi.replace('N', nb(n))} par ${lot} de $${nb(u)}$.

**Quel est le nombre minimal de ${lot} à commander ?**`,
      answer: String(Math.ceil(n / u)), placeholder: 'Un entier', hint1: r`Combien de fois $${nb(u)}$ y a-t-il, en tout, dans $${nb(n)}$ ?`, hint2: 'Lisez les chiffres situés à gauche du rang concerné, puis pensez à ce qui reste.',
      solution: r`Il y a $${Math.floor(n / u)}$ fois $${nb(u)}$ dans $${nb(n)}$, et il reste $${n % u}$. En effet, $${nb(n)} = ${Math.floor(n / u)} \times ${nb(u)} + ${n % u}$.

$${Math.floor(n / u)}$ ${lot} ne suffisent pas, à cause du reste : il faut commander $${Math.ceil(n / u)}$ ${lot}.`
    });
  };
const arbre = (tier) => {
    const P = [2, 3, 5, 7], p = [pick(P), pick(P), pick(P), pick([2, 3, 5, 7, 11])], A = p[0] * p[1], B = p[2] * p[3], N = A * B;
    const cache = tier === 1 ? pick(['N', 'A', 'B']) : pick([2, 3]);
    const v = (k, x) => (cache === k ? '?' : tier > 1 && k === 'B' ? '…' : String(x)), f = p.map((x, i) => v(i, x)), n = v('N', N), a = v('A', A), b = v('B', B);
    const rond = (x, s) => `<circle cx="${x}" cy="134" r="15" fill="${C.v}" fill-opacity="0.15" stroke="${C.v}" stroke-width="1.8"/>` + tx(x, 139.5, s, s === '?' ? C.r : C.v, 'middle', 16);
    const fig = svg(300, 160, `Arbre de décomposition. En haut : ${n}. En dessous : ${a} et ${b}. Sous ${a} : ${f[0]} et ${f[1]}. Sous ${b} : ${f[2]} et ${f[3]}.`,
      ln(136, 30, 100, 60, C.m) + ln(164, 30, 200, 60, C.m) + ln(80, 84, 58, 120, C.m) + ln(98, 84, 116, 120, C.m) + ln(202, 84, 184, 120, C.m) + ln(220, 84, 242, 120, C.m)
      + tx(150, 26, n, n === '?' ? C.r : C.t, 'middle', 17) + tx(88, 78, a, a === '?' ? C.r : C.t, 'middle', 17) + tx(212, 78, b, b === '?' ? C.r : C.t, 'middle', 17) + rond(52, f[0]) + rond(122, f[1]) + rond(178, f[2]) + rond(248, f[3]));
    const val = cache === 'N' ? N : cache === 'A' ? A : cache === 'B' ? B : p[cache];
    return exo({
      title: 'Compléter un arbre de décomposition', skill: 'Lire une décomposition en facteurs premiers',
      statement: `Chaque nombre de l'arbre est le produit des deux nombres placés juste en dessous.${tier > 1 ? ' Un nombre a été effacé (…).' : ''}${fig}**Quel nombre se cache derrière le point d'interrogation ?**`,
      answer: String(val), placeholder: 'Un entier', hint1: tier === 1 ? 'Repérez les nombres reliés au point d\'interrogation.' : 'Retrouvez d\'abord le nombre effacé, à partir du nombre du haut.', hint2: tier === 1 ? 'Un nombre est le produit des deux nombres placés dessous.' : `Le nombre du haut, $${nb(N)}$, est le produit de $${A}$ par le nombre effacé.`,
      solution: cache === 'N' ? r`Le nombre du haut est le produit des deux nombres placés dessous : $${A} \times ${B} = ${nb(N)}$.` : typeof cache === 'string' ? r`Ce nombre est le produit des deux nombres premiers placés dessous : $${cache === 'A' ? `${p[0]} \\times ${p[1]} = ${A}` : `${p[2]} \\times ${p[3]} = ${B}`}$.

**Contrôle.** $${A} \times ${B} = ${nb(N)}$.` : r`Le nombre effacé vaut $${nb(N)} \div ${A} = ${B}$. Il est le produit des deux nombres placés dessous, dont l'un vaut $${p[5 - cache]}$ : l'autre est $${B} \div ${p[5 - cache]} = ${val}$.

**Contrôle.** $${p.join(' \\times ')} = ${nb(N)}$.`
    });
  };
const multipleProche = () => {
    let d, n; do { d = pick([6, 7, 8, 9, 11, 12, 13, 15]); n = rnd(150, 990); } while (n % d === 0 || 2 * (n % d) === d);
    const bas = n - (n % d), haut = bas + d, res = n - bas < haut - n ? bas : haut;
    return exo({
      title: 'Le multiple le plus proche', skill: 'Encadrer un nombre par deux multiples consécutifs',
      statement: r`**Quel est le multiple de $${d}$ le plus proche de $${n}$ ?**`,
      answer: String(res), placeholder: 'Un entier', hint1: r`Encadrez $${n}$ par deux multiples de $${d}$ qui se suivent.`, hint2: r`Le reste de la division de $${n}$ par $${d}$ dit de combien on dépasse le multiple du dessous.`,
      solution: r`$${n} = ${d} \times ${bas / d} + ${n % d}$. Donc $${bas} < ${n} < ${haut}$, où $${bas}$ et $${haut}$ sont deux multiples de $${d}$ qui se suivent.

$${n}$ est à $${n - bas}$ de $${bas}$ et à $${haut - n}$ de $${haut}$ : le plus proche est $${res}$.`
    });
  };
const PREMIERS = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31];
const jusquOu = () => {
    let n; do { n = rnd(101, 899); } while (PREMIERS.some((p) => n % p === 0));
    const p = PREMIERS.filter((x) => x * x <= n).pop(), s = PREMIERS[PREMIERS.indexOf(p) + 1];
    return exo({
      title: 'Nombre premier : jusqu\'où essayer ?', skill: 'Organiser un test de primalité',
      statement: r`Pour savoir si $${n}$ est premier, on le divise par les nombres premiers, dans l'ordre : $2$, $3$, $5$, etc. Aucune division ne tombe juste.

**Quel est le dernier nombre premier qu'il faut essayer avant de pouvoir conclure que $${n}$ est premier ?**`,
      answer: String(p), placeholder: 'Un nombre premier', hint1: r`Si $${n}$ était un produit de deux facteurs, que pourrait-on dire du plus petit des deux ?`, hint2: r`On s'arrête dès que le carré du nombre premier essayé dépasse $${n}$.`,
      solution: r`Si $${n} = a \times b$ avec $a \leq b$, alors $a^2 \leq ${n}$. Il suffit donc d'essayer les nombres premiers dont le carré ne dépasse pas $${n}$.

$${p}^2 = ${p * p} \leq ${n}$, mais $${s}^2 = ${s * s} > ${n}$. Le dernier essai utile est $${p}$.`
    });
  };
const contreExemple = () => {
    const [a, b] = pick([[4, 6], [6, 9], [6, 8], [4, 10], [6, 10], [8, 12], [9, 12], [10, 15], [6, 15], [9, 15], [10, 12], [12, 18], [8, 20], [14, 21], [12, 15], [8, 10]]), m = a * b / pgcd(a, b);
    return exo({
      title: 'Le plus petit contre-exemple', skill: 'Réfuter une affirmation par un contre-exemple',
      statement: r`Un élève affirme : « Si un nombre est divisible par $${a}$ et par $${b}$, alors il est divisible par $${a} \times ${b} = ${a * b}$. » C'est faux.

**Quel est le plus petit entier strictement positif qui le prouve ?**`,
      answer: String(m), placeholder: 'Un entier', hint1: r`Un contre-exemple est divisible par $${a}$ et par $${b}$, mais pas par $${a * b}$.`, hint2: r`Cherchez le plus petit multiple commun non nul de $${a}$ et $${b}$.`,
      solution: r`Un contre-exemple doit être un multiple commun de $${a}$ et $${b}$. Le plus petit est $${m} = ${a} \times ${m / a} = ${b} \times ${m / b}$.

Il n'est pas divisible par $${a * b}$, puisqu'il est plus petit que $${a * b}$ et non nul : l'affirmation est fausse.

**À retenir.** On ne multiplie deux critères que pour des nombres premiers entre eux. Ici, $${a}$ et $${b}$ ont $${pgcd(a, b)}$ comme diviseur commun.`
    });
  };
const bus = () => {
    let p, q, m; do { p = pick([6, 8, 9, 10, 12, 15, 16, 18, 20]); q = pick([10, 12, 14, 15, 18, 20, 24, 25]); m = p * q / pgcd(p, q); } while (p === q || m > 150 || m === Math.max(p, q));
    const h = rnd(6, 8), d = rnd(4, 6), n = Math.floor(60 * d / m) + 1;
    return exo({
      title: 'Compter les départs communs de deux bus', skill: 'Modéliser par des multiples communs',
      statement: r`Deux bus partent ensemble de la gare à $${h}$ h. Ensuite, le premier part toutes les $${p}$ minutes et le second toutes les $${q}$ minutes.

**Combien de fois partent-ils ensemble entre $${h}$ h et $${h + d}$ h, ces deux heures comprises ?**`,
      answer: String(n), placeholder: 'Un entier', hint1: 'Cherchez au bout de combien de minutes les deux bus partent de nouveau ensemble.', hint2: r`Décomposez $${p}$ et $${q}$ en facteurs premiers. N'oubliez pas le premier départ, celui de $${h}$ h.`,
      solution: r`Les bus repartent ensemble au bout d'un nombre de minutes multiple de $${p}$ et de $${q}$. Le plus petit multiple commun non nul est $${m}$.

De $${h}$ h à $${h + d}$ h, il s'écoule $${60 * d}$ minutes, et $${60 * d} = ${m} \times ${n - 1}${60 * d % m ? ` + ${60 * d % m}` : ''}$. Il y a donc $${n - 1}$ départ${n > 2 ? 's' : ''} commun${n > 2 ? 's' : ''} après celui de $${h}$ h, soit $${n}$ en tout.`
    });
  };
const memeReste = () => {
    const d = rnd(12, 36), re = rnd(2, 9); let u, v; do { u = rnd(3, 11); v = rnd(3, 11); } while (u >= v || pgcd(u, v) > 1);
    return exo({
      title: 'Retrouver un diviseur à partir des restes', skill: 'Se ramener à un plus grand diviseur commun',
      statement: r`Une directrice partage $${d * u + re}$ cahiers et $${d * v + re}$ stylos entre plusieurs classes. Toutes les classes reçoivent le même nombre de cahiers et le même nombre de stylos. Il reste $${re}$ cahiers et $${re}$ stylos.

**Quel est le plus grand nombre de classes possible ?**`,
      answer: String(d), placeholder: 'Un entier', hint1: 'Combien de cahiers et combien de stylos ont été réellement distribués ?', hint2: 'Le nombre de classes divise les deux quantités distribuées : cherchez leur plus grand diviseur commun.',
      solution: r`On a distribué $${d * u + re} - ${re} = ${d * u}$ cahiers et $${d * v + re} - ${re} = ${d * v}$ stylos. Le nombre de classes divise ces deux nombres.

$${d * u} = ${d} \times ${u}$ et $${d * v} = ${d} \times ${v}$, et $${u}$ et $${v}$ n'ont pas d'autre diviseur commun que $1$. Le plus grand diviseur commun est $${d}$ : au plus $${d}$ classes.

**Contrôle.** Le reste $${re}$ est bien inférieur à $${d}$.`
    });
  };
const retourne = () => {
    const a = rnd(4, 9), c = rnd(1, a - 1), D = 99 * (a - c);
    return exo({
      title: 'Retourner un nombre de trois chiffres', skill: 'Utiliser une écriture littérale en base dix',
      statement: r`On choisit un nombre de trois chiffres, dont le chiffre des centaines est $${a}$. On écrit ses chiffres dans l'ordre inverse, puis on soustrait ce nouveau nombre du premier. On trouve $${D}$.

**Quel était le chiffre des unités du nombre choisi ?**`,
      answer: String(c), placeholder: 'Un chiffre', hint1: r`Notez $a$, $b$ et $c$ les trois chiffres : le nombre choisi s'écrit $100a + 10b + c$.`, hint2: r`Écrivez aussi le nombre retourné, puis calculez la différence : le chiffre des dizaines disparaît.`,
      solution: r`Le nombre choisi est $100a + 10b + c$, le nombre retourné $100c + 10b + a$. Leur différence est $99a - 99c = 99(a - c)$ : c'est toujours un multiple de $99$.

$99(a - c) = ${D}$ donne $a - c = ${a - c}$. Comme $a = ${a}$, on a $c = ${a} - ${a - c} = ${c}$.

**Contrôle.** Avec $0$ pour chiffre des dizaines : $${a}0${c} - ${c}0${a} = ${D}$.`
    });
  };
const quotient = () => {
    const [f, u, v] = pick([
      () => { const s = pick([4, 5, 8, 12, 15, 20, 25]), d = rnd(45, 480); return [r`Une commune de $${s}$ km² compte $${nb(s * d)}$ habitants. **Quelle est sa densité de population, en habitants par kilomètre carré ?**`, r`On divise le nombre d'habitants par l'aire : $${nb(s * d)} \div ${s} = ${d}$ habitants par km².`, d]; },
      () => { const s = pick([4, 5, 8, 12, 16]), d = pick([6.5, 7, 7.5, 8, 5.5, 9]); return [r`Un champ de $${s}$ hectares a produit $${nb(s * d)}$ tonnes de blé. **Quel est son rendement, en tonnes par hectare ?**`, r`On divise la masse récoltée par l'aire du champ : $${nb(s * d)} \div ${s} = ${nb(d)}$ t/ha.`, d]; },
      () => { const s = pick([3, 4, 5, 6]), d = rnd(85, 190); return [r`Un élève lit un texte de $${nb(s * d)}$ mots en $${s}$ minutes. **Quelle est sa vitesse de lecture, en mots par minute ?**`, r`On divise le nombre de mots par la durée : $${nb(s * d)} \div ${s} = ${d}$ mots par minute.`, d]; }
    ])();
    return exo({
      title: 'Calculer une grandeur quotient', skill: 'Lire une unité composée', statement: f, answer: rep(v), placeholder: 'Un nombre',
      hint1: 'Le mot « par » de l\'unité indique une division.', hint2: 'L\'unité écrite avant « par » se met au numérateur, celle écrite après au dénominateur.',
      solution: `${u}\n\nC'est une grandeur quotient : elle dit combien il y en a pour **une** unité de la grandeur écrite après « par ».`
    });
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_crpe-01'(tier) {
      return tire(tier, {
        1: [resteEleve, paquets, arbre], 2: [arbre, multipleProche, jusquOu, () => prevoir(ELEVE_01)],
        3: [() => analyser(ELEVE_01), () => juger(AFFIRM_01, 3), () => ordonner(pick(PREUVES_01)), contreExemple], 4: [bus, memeReste, retourne, () => juger(AFFIRM_01, 4), () => ordonner(pick(PREUVES_01))]
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["crpe-01"] = "c2aaec";

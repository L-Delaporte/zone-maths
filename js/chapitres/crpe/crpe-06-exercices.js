// Fichier généré par scripts/build_chapters.js d'après js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const SOURCES = {
'crpe-06': ['5P2', '4P2', 'Org1', 'Org3']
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
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const pm = (n) => (n < 0 ? `- ${nb(-n)}` : `+ ${nb(n)}`);
const frac = (a, b) => r`\dfrac{${a}}{${b}}`;
const aff = (a, b, x = 'x') => `${a === 1 ? '' : a === -1 ? '-' : nb(a)}${x}${b ? ' ' + pm(b) : ''}`;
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
const lin = ([, b, c]) => `${b}n + ${c}`;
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
const ELEVE_06 = [
    {
      consigne: r`On demande l'image d'un nombre négatif par une fonction.`, tirer: () => [rnd(2, 6), rnd(1, 9)], texte: true, montre: ([x, b]) => `$f(x) = x^2 + ${b}$, image de $-${x}$`,
      juste: { f: ([x, b]) => x * x + b, t: 'Le carré d\'un nombre négatif est positif.' },
      regles: [
        { t: 'Il calcule le double au lieu du carré.', f: ([x, b]) => -2 * x + b, o: r`Il lit l'exposant comme un facteur. On lui fait écrire $x^2 = x \times x$.` },
        { t: 'Il garde le signe moins devant le carré.', f: ([x, b]) => -x * x + b, o: r`Il oublie les parenthèses : il calcule $-x^2$ au lieu de $(-x)^2$. On lui fait écrire les deux facteurs négatifs.` },
        { t: 'Il ajoute d\'abord, puis élève au carré.', f: ([x, b]) => (b - x) ** 2, o: 'Il n\'applique pas les priorités : la puissance se calcule avant l\'addition.' },
        { t: 'Il calcule le carré et oublie d\'ajouter le nombre.', f: ([x]) => x * x, o: 'Il s\'arrête avant la fin du calcul. On lui fait écrire l\'expression complète avant de calculer.' }
      ], piste: r`Écrivez l'expression avec des parenthèses autour du nombre négatif.`
    },
    {
      consigne: r`On demande l'antécédent d'un nombre par une fonction affine.`, tirer: () => { const a = rnd(2, 5), b = a * rnd(1, 4), x = rnd(3, 12); return [a, b, a * x + b]; }, texte: true, montre: ([a, b, y]) => r`$f(x) = ${a}x + ${b}$, antécédent de $${y}$`,
      juste: { f: ([a, b, y]) => (y - b) / a, t: r`On résout $f(x) = y$ : on soustrait, puis on divise.` },
      regles: [
        { t: 'Il calcule l\'image au lieu de l\'antécédent.', f: ([a, b, y]) => a * y + b, o: r`Il confond ce qui entre dans la machine et ce qui en sort. On lui demande : « Ce nombre, est-ce $x$ ou $f(x)$ ? »` },
        { t: 'Il ajoute la constante au lieu de la soustraire, puis divise.', f: ([a, b, y]) => (y + b) / a, o: 'Il remonte le calcul sans prendre l\'opération contraire. Une vérification en remplaçant $x$ montre l\'erreur.' },
        { t: 'Il divise d\'abord, puis soustrait la constante.', f: ([a, b, y]) => y / a - b, o: 'Il prend les bonnes opérations dans le mauvais ordre. On remonte la machine en partant de la dernière opération.' },
        { t: 'Il soustrait la constante, puis soustrait le coefficient.', f: ([a, b, y]) => y - b - a, o: r`Il lit $3x$ comme $3 + x$. On lui rappelle que la multiplication est sous-entendue.` }
      ], piste: r`Résolvez d'abord l'équation $f(x) = y$ correctement, puis cherchez l'étape modifiée.`
    }
  ];
const AFFIRM_06 = {
    titre: 'Fonctions : juger des affirmations', sujet: 'Les fonctions sont définies pour tous les nombres, sauf indication contraire.', indice2: r`Essayez avec $f(x) = 2x$, $f(x) = x + 1$ et $f(x) = x^2$.`,
    vrais: [
      [r`Toute fonction linéaire est une fonction affine.`, r`Une fonction linéaire s'écrit $f(x) = ax$ : c'est une fonction affine $ax + b$ avec $b = 0$.`],
      [r`Un nombre peut avoir plusieurs antécédents par une même fonction.`, r`Par la fonction carré, $9$ a deux antécédents : $-3$ et $3$.`],
      [r`Si $f$ est linéaire, alors $f(2x) = 2f(x)$ pour tout nombre $x$.`, r`$a \times 2x = 2 \times ax$ : c'est la proportionnalité.`],
      [r`La courbe d'une fonction affine est une droite.`, r`C'est la droite d'équation $y = ax + b$.`],
      [r`Le point $(3 ; 7)$ est sur la courbe de $f$ si et seulement si $f(3) = 7$.`, r`Un point de la courbe a pour coordonnées $(x ; f(x))$.`],
      [r`Une fonction constante, comme $f(x) = 5$, est une fonction affine.`, r`$f(x) = 0 \times x + 5$ : c'est le cas $a = 0$.`]
    ],
    faux: [
      [r`Toute situation représentée par une droite est une situation de proportionnalité.`, r`Il faut aussi que la droite passe par l'origine. Contre-exemple : un taxi avec une prise en charge.`],
      [r`Tout nombre a au moins un antécédent par la fonction carré.`, r`Contre-exemple : $-1$ n'en a aucun, car un carré est positif ou nul.`],
      [r`Pour toute fonction affine $f$, $f(a + b) = f(a) + f(b)$.`, r`Contre-exemple : $f(x) = x + 1$ donne $f(1 + 1) = 3$, mais $f(1) + f(1) = 4$.`],
      [r`Un nombre peut avoir deux images différentes par une même fonction.`, r`Une fonction associe à chaque nombre une seule image.`],
      [r`$f(3)$ signifie « $f$ multiplié par $3$ ».`, r`$f(3)$ est l'image de $3$ par la fonction $f$.`],
      [r`Pour tracer la courbe de la fonction carré, il suffit de placer deux points.`, r`Deux points suffisent pour une droite. La courbe de la fonction carré est une parabole.`]
    ]
  };
const PREUVES_06 = [
    () => ({
      titre: 'Ordonner une preuve : les accroissements d\'une fonction affine', sujet: r`Soit $f(x) = ax + b$. On veut démontrer que, quand $x$ augmente de $1$, $f(x)$ varie toujours de $a$.`,
      etapes: [r`On prend un nombre $x$ quelconque : son image est $f(x) = ax + b$.`, r`On calcule aussi l'image du nombre suivant : $f(x + 1) = a(x + 1) + b = ax + a + b$.`, r`On soustrait la première image de la seconde : $f(x + 1) - f(x) = (ax + a + b) - (ax + b)$.`, r`On réduit cette différence : il reste $a$.`, r`Le résultat ne dépend pas de $x$ : la variation est toujours la même, égale à $a$.`],
      retenir: r`C'est pour cela que la courbe est une droite : elle monte, ou descend, toujours du même pas, son coefficient directeur.`
    }),
    () => { const a = rnd(2, 5), b = rnd(1, 9), p = rnd(1, 4), q = p + rnd(2, 5); return {
      titre: 'Ordonner une rédaction : trouver une fonction affine', redaction: true, sujet: r`$f$ est une fonction affine telle que $f(${p}) = ${a * p + b}$ et $f(${q}) = ${a * q + b}$. On cherche $f(x)$.`,
      etapes: [r`Comme $f$ est affine, il existe deux nombres $a$ et $b$ tels que $f(x) = ax + b$.`, r`Le coefficient $a$ est le quotient des accroissements : $a = \frac{${a * q + b} - ${a * p + b}}{${q} - ${p}} = ${a}$.`, r`On remplace $a$ par cette valeur dans $f(${p}) = ${a * p + b}$ : $${a} \times ${p} + b = ${a * p + b}$.`, r`On en déduit $b = ${a * p + b} - ${a * p} = ${b}$.`, r`Donc $f(x) = ${a}x + ${b}$. On contrôle : $f(${q}) = ${a * q} + ${b} = ${a * q + b}$.`],
      retenir: r`On calcule $a$ d'abord, $b$ ensuite, et on contrôle avec la valeur qui n'a pas servi à trouver $b$.` }; },
    () => { const p = rnd(6, 9), q = p - rnd(2, 4), k = rnd(6, 20), ab = (p - q) * k; return {
      titre: 'Ordonner une rédaction : comparer deux tarifs', redaction: true, sujet: r`Tarif A : $${p}$ € la séance. Tarif B : $${ab}$ € d'abonnement, puis $${q}$ € la séance. On cherche à partir de combien de séances le tarif B est le moins cher.`,
      etapes: [r`On note $x$ le nombre de séances.`, r`Pour ce nombre de séances, on paie $${p}x$ avec A et $${q}x + ${ab}$ avec B.`, r`On compare ces deux prix : B est moins cher quand $${q}x + ${ab} < ${p}x$.`, r`On soustrait $${q}x$ aux deux membres de l'inéquation : $${ab} < ${p - q}x$.`, r`On divise par $${p - q}$ : $x > ${k}$.`, r`Le nombre de séances est entier : le tarif B est le moins cher à partir de $${k + 1}$ séances.`],
      retenir: r`Une inéquation donne « $x > ${k}$ » ; la question porte sur un nombre entier. Il faut conclure par une phrase.` }; }
  ];
const cellule = (s) => String.fromCharCode(96) + s + String.fromCharCode(96);
const tableurValeur = (tier) => {
    const x0 = rnd(-3, 6), pas = rnd(1, 3), a = rnd(2, 6), b = rnd(1, 9), L = tier === 1 ? 2 : rnd(4, 6), [fo, f, te] = pick([
      [(l) => `=${a}*A${l}+${b}`, (x) => a * x + b, (x) => r`${a} \times ${par(x)} + ${b}`], [(l) => `=${a}*(A${l}-${b})`, (x) => a * (x - b), (x) => r`${a} \times (${x} - ${b})`],
      [(l) => `=A${l}*A${l}+${b}`, (x) => x * x + b, (x) => r`${par(x)} \times ${par(x)} + ${b}`], [(l) => `=A${l}*(A${l}+${a})`, (x) => x * (x + a), (x) => r`${par(x)} \times (${x} + ${a})`]
    ]);
    const X = (l) => x0 + (l - 2) * pas, x = X(L), v = f(x), lignes = tier === 1 ? [2] : [2, 3, 4, 5, 6];
    return exo({
      title: tier === 1 ? 'Tableur : prévoir la valeur affichée' : 'Tableur : étirer une formule vers le bas', skill: 'Lire une formule de tableur',
      statement: `Voici une feuille de calcul. La cellule B2 contient la formule ${cellule(fo(2))}.${tier === 1 ? '' : ' On l\'étire vers le bas jusqu\'à la cellule B6.'}\n\n| | A | B |\n|:---:|:---:|:---:|\n| **1** | $x$ | $f(x)$ |\n${lignes.map((l) => `| **${l}** | $${X(l)}$ | |`).join('\n')}\n\n**Quel nombre s'affiche dans la cellule B${L} ?**`, answer: String(v), placeholder: 'Un nombre',
      hint1: tier === 1 ? 'A2 désigne le contenu de la cellule située colonne A, ligne 2.' : `Quelle formule la cellule B${L} contient-elle après l'étirement ?`, hint2: tier === 1 ? 'L\'étoile est le signe de la multiplication. Les priorités sont les mêmes qu\'en calcul à la main.' : `Quand on étire vers le bas, le numéro de ligne augmente : A2 devient A${L}.`,
      solution: `${tier === 1 ? `La cellule A2 contient $${x}$.` : `Dans B${L}, la formule devient ${cellule(fo(L))}, et la cellule A${L} contient $${x}$.`}\n\nLe tableur calcule $${te(x)} = ${v}$.`
    });
  };
const accroissement = (tier) => {
    const a = rnd(-6, 7, [0, 1, -1]), b = rnd(-9, 9, [0]), h = rnd(3, 12), x = rnd(-3, 6), y = a * x + b;
    return tier === 1 ? exo({
      title: 'Accroissement d\'une fonction affine', skill: 'Interpréter le coefficient directeur', statement: r`Soit $f(x) = ${aff(a, b)}$. Le nombre $x$ augmente de $${h}$.

**De combien ${a > 0 ? 'augmente' : 'diminue'} $f(x)$ ?** *(nombre positif)*`, answer: String(Math.abs(a) * h), placeholder: 'Un entier',
      hint1: r`Que se passe-t-il pour $f(x)$ quand $x$ augmente de $1$ ?`, hint2: r`Quand $x$ augmente de $1$, $f(x)$ ${a > 0 ? 'augmente' : 'diminue'} de $${Math.abs(a)}$.`,
      solution: r`Le coefficient de $x$ est $${a}$ : quand $x$ augmente de $1$, $f(x)$ ${a > 0 ? 'augmente' : 'diminue'} de $${Math.abs(a)}$. Quand $x$ augmente de $${h}$, la variation est $${h}$ fois plus grande : $${h} \times ${Math.abs(a)} = ${Math.abs(a) * h}$.

Le nombre $${b}$ ne joue aucun rôle : il déplace la droite sans changer sa pente.`
    }) : exo({
      title: 'Calculer une image sans connaître la formule', skill: 'Utiliser la proportionnalité des accroissements', statement: r`$f$ est une fonction affine de coefficient directeur $${a}$, et $f(${x}) = ${y}$.

**Combien vaut $f(${x + h})$ ?**`, answer: String(y + a * h), placeholder: 'Un entier relatif',
      hint1: r`De combien $x$ augmente-t-il quand on passe de $${x}$ à $${x + h}$ ?`, hint2: r`Chaque fois que $x$ augmente de $1$, $f(x)$ varie de $${a}$.`,
      solution: r`De $${x}$ à $${x + h}$, $x$ augmente de $${h}$. $f(x)$ varie donc de $${h} \times ${par(a)} = ${a * h}$.

$f(${x + h}) = ${y} ${pm(a * h)} = ${y + a * h}$.

**Contrôle.** La formule est $f(x) = ${aff(a, b)}$ : on retrouve $f(${x + h}) = ${y + a * h}$.`
    });
  };
const escalier = (tier) => {
    const p = [0]; let s = pick([1.5, 2, 2.5]); for (let i = 1; i <= 5; i++) { p.push(s); s = net(s + pick([1, 1.5, 2])); }
    const Y = (y) => 168 - y * 140 / p[5], X = (x) => 44 + x * 54, inv = tier > 1, k = rnd(1, 5), mn = pick([10, 20, 30, 40, 50]), entier = !inv && rnd(0, 2) === 0, bud = inv ? net(p[k] + (k < 5 ? pick([0, 0.5]) : 0)) : 0;
    const f = (x) => nb(x).replace('{,}', ',');
    const fig = svg(345, 208, `Prix d’un parking en fonction de la durée, en marches d’escalier. ${[1, 2, 3, 4, 5].map((i) => `De plus de ${i - 1} h à ${i} h compris : ${f(p[i])} euros`).join('. ')}.`,
      [1, 2, 3, 4, 5].map((i) => ln(44, Y(p[i]), X(i), Y(p[i]), C.m, 0.6, '3 4') + tx(39, Y(p[i]) + 4, f(p[i]), C.t, 'end', 12) + ln(X(i), 168, X(i), 173) + tx(X(i), 187, i, C.t, 'middle', 12) + ln(X(i - 1), Y(p[i]), X(i), Y(p[i]), C.b, 3) + `<circle cx="${X(i)}" cy="${f1(Y(p[i]))}" r="4" fill="${C.b}"/><circle cx="${X(i - 1)}" cy="${f1(Y(p[i]))}" r="3.6" fill="var(--bg-card, #ffffff)" stroke="${C.b}" stroke-width="1.6"/>`).join('') + ln(44, 168, 334, 168) + ln(44, 168, 44, 14) + tx(334, 203, 'durée (h)', C.t, 'end', 12) + tx(49, 14, 'prix (€)', C.t, 'start', 12));
    return exo({
      title: inv ? 'Graphique en escalier : durée maximale' : 'Graphique en escalier : lire un prix', skill: 'Lire une fonction représentée par des segments horizontaux',
      statement: `Le graphique donne le prix d'un parking en fonction de la durée. Un point plein appartient à la courbe, un point vide n'y appartient pas.${fig}${inv ? r`**Avec $${nb(bud)}$ €, pendant combien d'heures peut-on se garer, au maximum ?**` : r`**Combien paie-t-on pour ${entier ? `$${k}$ h` : `$${k - 1 ? `${k - 1}$ h $${mn}` : mn}$ min`} ?** *(en euros)*`}`,
      answer: inv ? String(k) : rep(p[k]), placeholder: inv ? 'Nombre d\'heures' : 'En euros', hint1: inv ? 'Repérez le budget sur l\'axe vertical.' : 'Repérez la durée sur l\'axe horizontal, puis montez jusqu\'au segment.', hint2: inv ? 'Cherchez la marche la plus haute dont le prix ne dépasse pas le budget, puis regardez où elle s\'arrête.' : 'Pour une durée entière, regardez le point plein : il donne le prix.',
      solution: inv ? r`La marche la plus haute qui ne dépasse pas $${nb(bud)}$ € est celle à $${nb(p[k])}$ €. Elle s'arrête à $${k}$ h, et son point de droite est plein : $${k}$ h est compris.

On peut se garer $${k}$ h au maximum.${k < 5 ? r` Au-delà, le prix passe à $${nb(p[k + 1])}$ €.` : ''}` : r`Cette durée est comprise entre $${k - 1}$ h (exclu) et $${k}$ h (inclus). Le segment correspondant est à la hauteur $${nb(p[k])}$ : on paie $${nb(p[k])}$ €.

**Attention.** Le prix n'est pas proportionnel à la durée : il ne change qu'aux heures pleines.`
    });
  };
const courbes = () => {
    let a, b, c, d, x; do { a = pick([1, 2, 3, -1]); c = pick([-2, -1, 1, 0]); x = rnd(1, 4); b = rnd(-4, 5); d = a * x + b - c * x; } while (a === c || [0, 6].some((t) => [a * t + b, c * t + d].some((y) => y < -5 || y > 11)));
    const y = a * x + b, X = (u) => 36 + u * 44, Y = (v) => 196 - (v + 5) * 11.5, f = (u) => a * u + b, g = (u) => c * u + d, m = (n) => String(n).replace('-', '−');
    const fig = svg(330, 216, `Repère avec deux droites. La courbe de f passe par les points (0 ; ${b}) et (6 ; ${f(6)}). La courbe de g passe par les points (0 ; ${d}) et (6 ; ${g(6)}).`,
      Array.from({ length: 7 }, (_, i) => ln(X(i), Y(-5), X(i), Y(11), C.m, 0.45) + (i ? tx(X(i), Y(0) + 15, i, C.t, 'middle', 11) : '')).join('') + Array.from({ length: 17 }, (_, i) => i - 5).map((v) => ln(X(0), Y(v), X(6), Y(v), C.m, 0.45) + (v % 2 ? '' : tx(X(0) - 7, Y(v) + 4, m(v), C.t, 'end', 11))).join('') + ln(X(0), Y(0), X(6) + 8, Y(0)) + ln(X(0), Y(-5), X(0), Y(11) - 6)
      + ln(X(0), Y(b), X(6), Y(f(6)), C.b, 2.6) + ln(X(0), Y(d), X(6), Y(g(6)), C.r, 2.6) + tx(X(6) + 9, Y(f(6)) + 4, '<tspan font-style="italic">f</tspan>', C.b, 'start', 16) + tx(X(6) + 9, Y(g(6)) + 4, '<tspan font-style="italic">g</tspan>', C.r, 'start', 16));
    const u = rnd(0, 6), w = rnd(0, 6, [x]), P = [
      [`$f(${u}) = ${f(u)}$`, r`On lit l'ordonnée du point d'abscisse $${u}$ sur la droite de $f$.`, true], [`$f(${u}) = ${g(u)}$`, r`$f(${u}) = ${f(u)}$. Le nombre $${g(u)}$ se lit sur l'autre droite.`, f(u) === g(u)],
      [r`L'équation $f(x) = g(x)$ a pour solution $${x}$.`, r`Les droites se coupent au point $(${x} ; ${y})$ : la solution est l'abscisse, $${x}$.`, true], [r`L'équation $f(x) = g(x)$ a pour solution $${y}$.`, r`Les droites se coupent au point $(${x} ; ${y})$ : la solution est l'abscisse $${x}$, et non l'ordonnée.`, x === y],
      [r`$f(${w}) < g(${w})$`, r`Pour $x = ${w}$, on lit $f(${w}) = ${f(w)}$ et $g(${w}) = ${g(w)}$.`, f(w) < g(w)], [r`Le coefficient directeur de la droite de $g$ est $${c}$.`, r`Quand $x$ augmente de $1$, $g(x)$ varie de $${c}$.`, true],
      [r`Le coefficient directeur de la droite de $f$ est $${b}$.`, r`$${b}$ est l'ordonnée à l'origine. Le coefficient directeur est $${a}$.`, a === b], [r`La fonction $f$ est linéaire.`, b ? r`Sa droite ne passe pas par l'origine : $f(0) = ${b}$.` : r`Sa droite passe par l'origine.`, b === 0]
    ].map(([t, p, v]) => ({ t, p, v }));
    let ch; do { ch = G.shuffle(P.slice()).slice(0, 4); } while (!ch.some((q) => q.v) || new Set(ch.map((q) => q.t)).size < 4);
    return G._multiQuestion({
      titre: 'Deux droites : juger des lectures graphiques', competence: 'Lire images, solutions et coefficients sur un graphique', sujet: `Voici les courbes de deux fonctions affines $f$ et $g$.${fig}`, propositions: ch,
      indice: 'Une image se lit sur l\'axe vertical, une solution d\'équation sur l\'axe horizontal.', indice2: r`Les deux droites se coupent au point $(${x} ; ${y})$.`
    });
  };
const tarifs = () => { let p, q, ab, F, s1, s2; do { p = rnd(6, 12); q = p - rnd(2, 5); s1 = rnd(4, 12); ab = (p - q) * s1; s2 = rnd(s1 + 4, 40); F = ab + q * s2; } while (F > 260 || q < 2); return { p, q, ab, F, s1, s2 }; };
const texteTarifs = ({ p, q, ab, F }) => r`Une piscine propose trois tarifs :

- tarif A : $${p}$ € par entrée ;
- tarif B : un abonnement de $${ab}$ €, puis $${q}$ € par entrée ;
- tarif C : un forfait de $${F}$ €, entrées illimitées.`;
const troisTarifs = () => {
    const t = tarifs(), n = pick([rnd(2, t.s1 - 1), rnd(t.s1 + 1, t.s2 - 1), rnd(t.s2 + 1, t.s2 + 15)]), v = [t.p * n, t.ab + t.q * n, t.F], m = Math.min(...v);
    return exo({
      title: 'Trois tarifs : payer le moins possible', skill: 'Modéliser et comparer trois fonctions', statement: `${texteTarifs(t)}\n\n**Combien paie-t-on, au minimum, pour $${n}$ entrées ?** *(en euros)*`, answer: String(m), placeholder: 'En euros',
      hint1: r`Calculez le prix de $${n}$ entrées avec chacun des trois tarifs.`, hint2: r`Avec le tarif B, on paie $${t.q} \times ${n} + ${t.ab}$.`,
      solution: r`Tarif A : $${t.p} \times ${n} = ${v[0]}$ €. Tarif B : $${t.ab} + ${t.q} \times ${n} = ${v[1]}$ €. Tarif C : $${t.F}$ €.

Le moins cher est le tarif ${'ABC'[v.indexOf(m)]} : on paie $${m}$ €.`
    });
  };
const tarifsPlage = () => {
    const t = tarifs(), n = t.s2 - t.s1 - 1;
    return exo({
      title: 'Trois tarifs : quand choisir l\'abonnement ?', skill: 'Résoudre deux inéquations et interpréter', statement: `${texteTarifs(t)}\n\n**Pour combien de nombres d'entrées différents le tarif B est-il strictement le moins cher des trois ?**`, answer: String(n), placeholder: 'Un entier',
      hint1: r`Notez $x$ le nombre d'entrées et écrivez les trois prix.`, hint2: r`B doit être moins cher que A : $${t.q}x + ${t.ab} < ${t.p}x$. Il doit aussi être moins cher que C.`,
      solution: r`Pour $x$ entrées, A coûte $${t.p}x$, B coûte $${t.q}x + ${t.ab}$ et C coûte $${t.F}$.

B est moins cher que A quand $${t.ab} < ${t.p - t.q}x$, donc $x > ${t.s1}$. B est moins cher que C quand $${t.q}x < ${t.F - t.ab}$, donc $x < ${t.s2}$.

$x$ est un entier strictement compris entre $${t.s1}$ et $${t.s2}$ : de $${t.s1 + 1}$ à $${t.s2 - 1}$, il y a $${n}$ valeurs.`
    });
  };
const intrus = () => {
    const a = rnd(-4, 6, [0, 1, -1]), b = rnd(-6, 9), xs = [rnd(-4, -1)]; while (xs.length < 5) xs.push(xs[xs.length - 1] + rnd(1, 3));
    const k = rnd(0, 4), ys = xs.map((x) => a * x + b), faux = ys[k] + pick([-1, 1, 2, -2]) * (Math.abs(a) > 1 ? 1 : 2), aff2 = ys.map((y, i) => (i === k ? faux : y)); if (aff2.filter((y) => y === faux).length > 1) return intrus();
    return exo({
      title: 'Trouver la valeur fausse d\'un tableau', skill: 'Reconnaître une fonction affine dans un tableau', statement: r`$f$ est une fonction affine. Un élève a complété son tableau de valeurs, avec **une seule erreur** dans la ligne du bas.

| $x$ | ${xs.map((x) => `$${x}$`).join(' | ')} |
|:---:|${':---:|'.repeat(5)}
| $f(x)$ | ${aff2.map((y) => `$${y}$`).join(' | ')} |

**Quelle est la valeur fausse ?**`, answer: String(faux), placeholder: 'Un nombre de la ligne du bas',
      hint1: r`Pour une fonction affine, l'accroissement de $f(x)$ est proportionnel à celui de $x$. Attention, les valeurs de $x$ ne sont pas régulières.`, hint2: r`Calculez, d'une colonne à la suivante, le quotient de l'accroissement de $f(x)$ par celui de $x$. Le même quotient doit revenir.`,
      solution: r`Le coefficient directeur vaut $${a}$ : c'est le quotient obtenu avec toutes les colonnes qui ne contiennent pas l'erreur. On trouve ensuite $f(x) = ${aff(a, b)}$.

Pour $x = ${xs[k]}$, on devrait lire $${a} \times ${par(xs[k])} ${b ? pm(b) : ''} = ${ys[k]}$, et non $${faux}$. La valeur fausse est $${faux}$.`
    });
  };
const vidange = () => {
    const a = pick([4, 5, 6, 8, 12, 15]), t1 = rnd(3, 10), t2 = t1 + rnd(3, 12), T = t2 + rnd(5, 30), V = (t) => a * (T - t);
    return exo({
      title: 'Prévoir quand une cuve sera vide', skill: 'Déterminer une fonction affine et l\'utiliser', statement: r`Une cuve se vide régulièrement. Au bout de $${t1}$ minutes, il reste $${V(t1)}$ L. Au bout de $${t2}$ minutes, il reste $${V(t2)}$ L.

**Au bout de combien de minutes, depuis le début, la cuve sera-t-elle vide ?**`, answer: String(T), placeholder: 'En minutes',
      hint1: 'Combien de litres s\'écoulent en une minute ?', hint2: r`Entre les deux mesures, $${t2 - t1}$ minutes passent et $${V(t1) - V(t2)}$ L s'écoulent.`,
      solution: r`En $${t2} - ${t1} = ${t2 - t1}$ min, il s'écoule $${V(t1)} - ${V(t2)} = ${V(t1) - V(t2)}$ L, soit $${a}$ L par minute.

Au bout de $${t2}$ min, il reste $${V(t2)}$ L : il faut encore $${V(t2)} \div ${a} = ${V(t2) / a}$ min. La cuve est vide au bout de $${t2} + ${V(t2) / a} = ${T}$ minutes.

**Avec une fonction.** Le volume restant est $V(t) = ${V(0)} - ${a}t$, et $V(${T}) = 0$.`
    });
  };
const rectangleAire = () => {
    let a, b; do { a = rnd(3, 14); b = rnd(5, 20); } while (a >= b); const S = a + b;
    return exo({
      title: 'Retrouver un rectangle par sa fonction aire', skill: 'Modéliser une aire et chercher un antécédent', statement: r`Avec une corde de $${2 * S}$ m, on délimite un rectangle. On note $x$ sa largeur, en mètres, et $\mathcal{A}(x)$ son aire. On veut une aire de $${a * b}$ m².

**Quelle est la longueur (le plus grand côté) de ce rectangle, en mètres ?**`, answer: String(b), placeholder: 'En mètres',
      hint1: r`La largeur et la longueur ont pour somme $${S}$. Exprimez la longueur avec $x$.`, hint2: r`On cherche $x$ tel que $x(${S} - x) = ${a * b}$ : dressez un tableau de valeurs.`,
      solution: r`Le demi-périmètre est $${S}$ m : la longueur est $${S} - x$ et $\mathcal{A}(x) = x(${S} - x)$.

On cherche les antécédents de $${a * b}$ : deux nombres de somme $${S}$ et de produit $${a * b}$. Un tableau de valeurs donne $${a}$ et $${b}$, car $${a} \times ${b} = ${a * b}$ et $${a} + ${b} = ${S}$.

La largeur est $${a}$ m et la longueur $${b}$ m.`
    });
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_crpe-06'(tier) {
      return tire(tier, {
        1: [tableurValeur, accroissement, escalier], 2: [tableurValeur, accroissement, escalier, () => prevoir(ELEVE_06)],
        3: [courbes, troisTarifs, intrus, () => analyser(ELEVE_06), () => juger(AFFIRM_06, 3), () => ordonner(pick(PREUVES_06)())], 4: [tarifsPlage, vidange, rectangleAire, () => juger(AFFIRM_06, 4), () => ordonner(pick(PREUVES_06)())]
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["crpe-06"] = "c2aaec";

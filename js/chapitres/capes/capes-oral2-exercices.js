// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsCapes.js, js/complementsCapesB.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list.slice());
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const nb = (x) => { const [e, d] = String(Math.abs(+x.toFixed(9))).split('.'); return `${x < 0 ? '-' : ''}${e.length > 4 ? e.replace(/\B(?=(\d{3})+$)/g, '\\,') : e}${d ? `{,}${d}` : ''}`; };
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const red = (a, b) => { const g = pgcd(a, b) * (b < 0 ? -1 : 1); return [a / g + 0, b / g]; };
const fr = (a, b = 1) => { const [p, q] = red(a, b); return q === 1 ? nb(p) : r`${p < 0 ? '-' : ''}\frac{${nb(Math.abs(p))}}{${nb(q)}}`; };
const rep = (l) => `(${l.join(';')})`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const juger = (o, vrai, faux, n = 4) => {
    const k = rnd(1, 3);
    return G._multiQuestion({
      titre: o.titre, competence: o.competence || 'Juger une affirmation et savoir la justifier', sujet: o.sujet, indice: o.indice, indice2: o.indice2,
      propositions: melange(vrai).slice(0, k).map(([t, p]) => ({ t, v: true, p })).concat(melange(faux).slice(0, n - k).map(([t, p]) => ({ t, v: false, p })))
    });
  };
const preuve = (titre, sujet, etapes, retenir, indice) => G._orderQuestion({ titre: 'Ordonner une preuve : ' + titre, sujet, etapes, retenir, indice, competence: 'Organiser une démonstration' });
const critique = (o) => exo(Object.assign({
    title: `${o.juste ? 'Rectifier' : 'Critiquer'} une solution : ${o.titre}`, skill: o.juste ? 'Corriger une solution fausse' : 'Repérer la première étape fausse d\'une solution',
    statement: `**Énoncé.** ${o.enonce}\n\n**Solution proposée par un étudiant.**\n\n${o.etapes.map((e, i) => `**Étape ${i + 1}.** ${e}`).join('\n\n')}\n\n${o.juste ? `Cette solution contient une erreur. ${o.juste.demande}` : 'Cette solution contient une erreur. **Quelle est la première étape fausse ?**\n\n*Écrire seulement son numéro.*'}`,
    hint1: o.indice, hint2: o.indice2,
    solution: `La première étape fausse est l'**étape ${o.fausse}**. ${o.pourquoi}\n\n**Solution correcte.** ${o.correction}`
  }, o.juste ? { answer: o.juste.answer, placeholder: o.juste.placeholder } : { answer: String(o.fausse), acceptedAnswers: [`étape ${o.fausse}`], placeholder: 'Numéro de l\'étape' }));
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
const R2 = (v) => Math.round(v * 100) / 100;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const plan = (xmin, xmax, ymin, ymax, u, gx = 16, gy = 14) => {
    const X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * u;
    let body = '';
    for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 });
    for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 });
    body += T(X(1), Y(0) + 13, '1', { s: 11, w: 500 }) + T(X(0) - 7, Y(1) + 4, '1', { s: 11, w: 500 });
    return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * u, body };
  };
const plus = (l) => l.map((x, i) => (i ? (x < 0 ? ` + (${nb(x)})` : ` + ${nb(x)}`) : nb(x))).join('');
const etapesDe = (titre, competence, sujet, etapes, retenir, indice) => G._orderQuestion({ titre, competence, sujet, etapes, retenir, indice });
const phraseFausse = (titre, b) => exo({
    title: titre, skill: 'Repérer ce qui contredit une règle',
    statement: `**Situation.** ${b.cas}\n\n**Réponse d'un candidat.**\n\n${b.ph.map((t, i) => `**Phrase ${i + 1}.** ${t}`).join('\n\n')}\n\nUne seule de ces phrases est contraire à une règle donnée dans la fiche. **Laquelle ?**\n\n*Écrire seulement son numéro.*`,
    answer: String(b.faux), acceptedAnswers: [`phrase ${b.faux}`], placeholder: 'Numéro de la phrase',
    hint1: 'Pour chaque phrase, se demander : est-ce le rôle du professeur, et est-ce que la règle le permet ?', hint2: 'Points à vérifier : neutralité, secret, enquête, règle négociée, élève humilié, famille prévenue à tort.',
    solution: `C'est la **phrase ${b.faux}**. ${b.p}\n\n**Ce que l'on peut dire à la place.** ${b.juste}\n\nD'autres formulations sont possibles : le jury regarde le respect de la règle et la justesse du geste.`
  });
const orLaicite = (n) => juger({
    titre: 'Laïcité et neutralité : juger des affirmations', competence: 'Énoncer une règle avec précision', sujet: 'Les affirmations portent sur l\'enseignement public.', indice: 'Se demander d\'abord de qui l\'on parle : un agent public, un élève ou un parent.',
    indice2: 'La neutralité s\'impose à l\'État et à ses agents. La liberté de conscience appartient à tous.'
  }, [
    ['La loi de 1905 garantit la liberté de conscience et le libre exercice des cultes.', 'Elle ajoute que la République ne reconnaît, ne salarie ni ne subventionne aucun culte.'],
    ['Un professeur ne manifeste pas ses convictions religieuses pendant son service.', 'Agent public, il est tenu à la neutralité dans l\'exercice de ses fonctions.'],
    ['Les élèves ne sont pas soumis à l\'obligation de neutralité des agents publics.', 'Ils sont usagers du service public. Leur liberté de conscience est protégée, dans les limites de la loi du 15 mars 2004 et du règlement intérieur.'],
    ['La loi du 15 mars 2004 vise les signes et tenues qui manifestent ostensiblement une appartenance religieuse.', 'Elle s\'applique aux élèves des écoles, collèges et lycées publics.'],
    ['Avant une procédure disciplinaire pour un signe ostensible, un dialogue avec l\'élève est prévu.', 'La loi du 15 mars 2004 fait précéder la procédure disciplinaire d\'un dialogue.'],
    ['Un élève ne peut pas invoquer une conviction religieuse pour contester l\'étude d\'une question au programme.', 'C\'est un point de la Charte de la laïcité à l\'École.'],
    ['La laïcité repose sur la neutralité de l\'État, l\'égalité des citoyens et le respect des croyances.', 'Ce sont les trois idées de la définition donnée dans la fiche.']
  ], [
    ['La laïcité interdit aux élèves d\'avoir des convictions religieuses.', 'Elle protège la liberté de conscience de chacun. Elle encadre les manifestations, pas les convictions.'],
    ['Un professeur peut porter un signe religieux visible en classe si ses élèves sont d\'accord.', 'La neutralité ne dépend pas de l\'accord des élèves : c\'est une obligation de l\'agent.'],
    ['La loi du 15 mars 2004 cesse de s\'appliquer à un élève de lycée devenu majeur.', 'Elle vise les élèves des écoles, collèges et lycées publics, sans distinction d\'âge.'],
    ['La loi de 1905 autorise l\'État à financer les cultes, à condition de les traiter tous de la même façon.', 'La République ne salarie ni ne subventionne aucun culte.'],
    ['Un parent qui accompagne une sortie est soumis à la loi du 15 mars 2004.', 'Cette loi concerne les élèves. Le parent accompagnateur est un usager ; le prosélytisme lui reste interdit.'],
    ['Seuls les professeurs, et non les autres agents de l\'établissement, sont tenus à la neutralité.', 'Tout agent du service public de l\'enseignement y est tenu dans l\'exercice de ses fonctions.'],
    ['La laïcité conduit l\'enseignant à dire aux élèves quelles croyances sont fausses.', 'L\'enseignant ne juge pas les croyances. Il montre comment un savoir s\'établit.']
  ], n);
const orAgent = (n) => juger({
    titre: 'Droits et obligations du professeur : juger des affirmations', competence: 'Énoncer une règle avec précision', sujet: 'Un professeur de l\'enseignement public est un fonctionnaire de l\'État.', indice: 'Distinguer ce qui vaut en service et ce qui vaut en dehors du service.',
    indice2: 'Chercher les mots trop forts : « toujours », « jamais », « tout ordre », « aucun ».'
  }, [
    ['Un professeur peut adhérer à un parti politique ou à une association.', 'Sa liberté d\'opinion est garantie. Il reste neutre en classe et garde le devoir de réserve dans son expression publique.'],
    ['Un professeur menacé par un parent en raison de ses fonctions peut demander la protection fonctionnelle.', 'Elle est due par l\'administration à l\'agent attaqué en raison de ses fonctions. Elle se demande par écrit.'],
    ['Un professeur peut refuser un ordre manifestement illégal et de nature à compromettre gravement un intérêt public.', 'C\'est l\'exception prévue à l\'obligation d\'obéissance hiérarchique. Les deux conditions sont exigées ensemble.'],
    ['Le devoir de réserve a été dégagé par la jurisprudence.', 'Il modère l\'expression publique de l\'agent, y compris en dehors du service.'],
    ['Un professeur ne révèle pas à un parent ce qu\'il a appris sur un autre élève dans ses fonctions.', 'Il est tenu au secret professionnel et à la discrétion professionnelle.'],
    ['Coopérer au sein d\'une équipe et avec les parents fait partie des compétences attendues d\'un professeur.', 'C\'est une des compétences du référentiel de 2013.'],
    ['Un professeur ne met ni sa fonction ni ses élèves au service de son engagement personnel.', 'Il est libre de s\'engager en dehors de ses fonctions, mais sans utiliser sa fonction, ses élèves ou le nom de son établissement.']
  ], [
    ['Un professeur peut ne pas appliquer une consigne dès qu\'il la juge peu efficace.', 'Un désaccord pédagogique ne suffit pas. Il faut un ordre manifestement illégal et de nature à compromettre gravement un intérêt public.'],
    ['Un fonctionnaire n\'a pas le droit d\'avoir une opinion politique.', 'Sa liberté d\'opinion est garantie. Il ne la manifeste pas dans son service.'],
    ['La protection fonctionnelle est une récompense accordée aux agents bien notés.', 'Elle est due par l\'administration à tout agent attaqué en raison de ses fonctions.'],
    ['Le devoir de réserve ne concerne que les propos tenus pendant les cours.', 'Il concerne l\'expression publique de l\'agent. En classe, c\'est la neutralité qui s\'impose.'],
    ['Un professeur peut distribuer à ses élèves un texte militant s\'il précise que c\'est son avis personnel.', 'Le préciser ne change rien : en classe, le professeur reste neutre.'],
    ['Pour être équitable, un professeur traite tous les élèves de façon identique, sans tenir compte de leurs besoins.', 'Prendre en compte la diversité des élèves est une compétence attendue. L\'équité n\'est pas l\'uniformité.'],
    ['Un professeur demande la protection fonctionnelle au parent qui l\'a injurié.', 'Il la demande par écrit à son administration.']
  ], n);
const orProtection = (n) => juger({
    titre: 'Protection des élèves : juger des affirmations', competence: 'Connaître les circuits de protection', sujet: 'Un professeur recueille la parole d\'un élève ou constate des faits inquiétants.', indice: 'Distinguer un risque, un danger grave et immédiat, et un délit.',
    indice2: 'Trois circuits : information préoccupante pour un risque, procureur de la République en cas de danger grave et immédiat, article 40 du Code de procédure pénale pour un crime ou un délit.'
  }, [
    ['Une information préoccupante est transmise à la cellule départementale chargée de la recueillir.', 'Elle est adressée au président du conseil départemental, par cette cellule.'],
    ['En cas de danger grave et immédiat, le procureur de la République est saisi directement.', 'L\'urgence ne permet pas d\'attendre une évaluation.'],
    ['Un fonctionnaire qui apprend un crime ou un délit dans ses fonctions doit en aviser le procureur de la République.', 'C\'est l\'article 40 du Code de procédure pénale. Il s\'applique quand un élève révèle des violences qu\'il a subies.'],
    ['Le professeur explique à l\'élève qu\'il devra parler à des personnes capables de le protéger.', 'Il ne promet pas le secret, et il dit pourquoi.'],
    ['Le professeur informe sans délai le chef d\'établissement et les personnels sociaux ou de santé.', 'Il ne reste pas seul : ces personnels voient ce qu\'il ne voit pas.'],
    ['Le professeur écrit ce qu\'il a vu et entendu, sans interprétation.', 'Une trace écrite factuelle aide les services compétents.'],
    ['Le harcèlement scolaire est un délit.', 'C\'est le cas depuis la loi du 2 mars 2022.']
  ], [
    ['Le professeur promet le secret, pour ne pas perdre la confiance de l\'élève.', 'Une promesse trahie romprait la confiance bien plus sûrement. Il explique qu\'il doit prévenir des personnes capables d\'aider.'],
    ['Le professeur interroge les camarades et les voisins pour vérifier les faits avant de prévenir.', 'Il n\'enquête pas lui-même. Il transmet ce qu\'il a vu et entendu.'],
    ['Si un élève dénonce des violences à la maison, le professeur appelle d\'abord les parents.', 'Cela peut exposer l\'élève. L\'information passe par les circuits de protection de l\'enfance.'],
    ['Le professeur attend d\'avoir une preuve certaine avant de transmettre ses inquiétudes.', 'Un risque suffit pour une information préoccupante. Établir les faits est le rôle des services compétents.'],
    ['Prévenir le chef d\'établissement est inutile si l\'élève demande de ne rien dire.', 'La protection de l\'élève passe avant sa demande de silence, et il faut la lui expliquer.'],
    ['Seul un professeur principal peut signaler qu\'un élève est en danger.', 'Tout personnel qui a connaissance d\'un danger doit transmettre l\'information.'],
    ['Le harcèlement scolaire ne concerne que l\'établissement, et jamais la justice.', 'C\'est un délit depuis la loi du 2 mars 2022.']
  ], n);
const orEntretien = (n) => juger({
    titre: 'Présentation et échange avec le jury : juger des affirmations', competence: 'Préparer l\'épreuve d\'entretien', sujet: 'Les affirmations portent sur les conseils de la fiche.', indice: 'Se demander ce que le jury peut apprendre du candidat dans chaque cas.',
    indice2: 'Le jury n\'attend pas une réponse type : il regarde si le candidat écoute, nuance et raisonne.'
  }, [
    ['Mieux vaut retenir les idées clés et leur ordre que réciter un texte.', 'Le jury 2026 a souvent entendu des présentations apprises par cœur, dites sur un autre ton que le reste de l\'entretien.'],
    ['Chaque étape citée du parcours doit éclairer le choix du métier.', 'La présentation montre une cohérence. Ce n\'est pas un curriculum vitae récité.'],
    ['On peut parler d\'une réorientation, en disant ce qu\'on en a appris.', 'Le jury apprécie la sincérité et les parcours variés.'],
    ['Si l\'on ne se souvient plus d\'un numéro d\'article, on énonce le principe avec précision.', 'Un numéro d\'article faux dessert le candidat.'],
    ['Une réponse à une question ouverte peut contenir une objection et une conclusion provisoire.', 'C\'est la méthode proposée : préciser, donner une idée, donner une objection, conclure provisoirement.'],
    ['On raconte une expérience sans donner d\'élément qui permette d\'identifier un élève.', 'La fiche le rappelle pour le troisième temps de la présentation.'],
    ['Une fin de présentation réussie donne au jury une question à poser.', 'C\'est le rôle du cinquième temps : dire ce que l\'on cherche encore à apprendre.']
  ], [
    ['Il faut cacher un échec au jury, car il fait mauvaise impression.', 'Mieux vaut dire ce qui s\'est passé en une phrase, puis ce que l\'on en a appris.'],
    ['Une bonne présentation énumère toutes les dates et tous les diplômes.', 'Deux ou trois étapes suffisent, chacune reliée à ce qu\'elle a appris.'],
    ['Pour chaque question ouverte, le jury attend une réponse unique, à réciter.', 'Il n\'attend pas une réponse type. Il regarde si la réflexion évolue.'],
    ['Citer beaucoup d\'articles, même sans en être sûr, renforce une réponse.', 'On ne cite que des textes dont on est sûr.'],
    ['Critiquer les collègues observés en stage montre son esprit critique.', 'La présentation évoque les élèves, l\'équipe et le service public, sans jugement sur des collègues.'],
    ['Pour gagner du temps, il vaut mieux répondre avant la fin de la question.', 'Il faut écouter la question en entier, puis la préciser.'],
    ['Changer d\'avis pendant l\'échange est toujours un signe de faiblesse.', 'Faire évoluer son propos après une objection est au contraire ce que le jury observe.']
  ], n);
const orPersonnes = (n) => {
    const loi = Math.random() < 0.5, A = [['Un professeur de mathématiques, pendant son cours', 1], ['Une assistante d\'éducation qui surveille la cour', 1], ['Un professeur stagiaire, pendant une réunion avec des parents', 1], ['La conseillère principale d\'éducation, dans son bureau', 1], ['Un professeur, pendant un voyage scolaire qu\'il encadre', 1]], E = [['Une élève de sixième d\'un collège public', 2], ['Un élève majeur de terminale d\'un lycée public', 2], ['Une élève de CM2 d\'une école publique', 2], ['Un élève de seconde d\'un lycée public', 2]], P = [['Une mère d\'élève qui accompagne une sortie au musée', 3], ['Un père d\'élève qui vient à la réunion parents-professeurs', 3]];
    const fin = loi ? ' est concerné par l\'interdiction faite aux élèves (loi du 15 mars 2004).' : ' est tenu à l\'obligation de neutralité des agents publics.', acc = (t) => fin.replace(/ est (concerné|tenu)/, (m, w) => ` est ${/^(Une|La) /.test(t) ? w + 'e' : w}`);
    const ok = loi ? E : A, ko = loi ? A.concat(P) : E.concat(P), why = { 1: 'C\'est un agent public dans l\'exercice de ses fonctions : il est tenu à la neutralité, et cette règle est différente de la loi du 15 mars 2004.', 2: 'C\'est un élève d\'un établissement public : la loi du 15 mars 2004 s\'applique, sans distinction d\'âge. L\'élève n\'est pas tenu à la neutralité des agents.', 3: 'Un parent est un usager : il n\'est ni agent public, ni élève. Il serait tenu à la neutralité s\'il animait en classe une activité comparable à celle d\'un enseignant.' };
    return juger({ titre: 'À qui la règle s\'applique-t-elle ?', competence: 'Qualifier une personne avant d\'appliquer une règle', sujet: loi ? 'On considère l\'interdiction des signes religieux ostensibles.' : 'On considère l\'obligation de neutralité religieuse.', indice: 'Classer chaque personne : agent public, élève ou parent.', indice2: loi ? 'La loi du 15 mars 2004 vise les élèves des écoles, collèges et lycées publics.' : 'La neutralité s\'impose aux agents publics dans l\'exercice de leurs fonctions, qu\'ils enseignent ou non.' },
      ok.map(([t, k]) => [`${t}${t.includes(', ') ? ',' : ''}${acc(t)}`, why[k]]), ko.map(([t, k]) => [`${t}${t.includes(', ') ? ',' : ''}${acc(t)}`, why[k]]), n);
  };
const orPresentation = () => {
    const b = pick([
      ['J\'ai une licence de mathématiques et je prépare le concours depuis un an.', 'Deux étapes expliquent mon choix : du tutorat auprès d\'élèves de sixième, puis un emploi d\'animateur, où j\'ai appris à donner des consignes claires.', 'Voici un moment précis de ce tutorat : une élève ajoutait les numérateurs et les dénominateurs. Je lui ai fait plier une bande de papier, et elle a corrigé elle-même.', 'De ces expériences, je tire une conception du métier : faire accéder chacun au raisonnement, avec l\'aide de toute une équipe.', 'Il me reste à apprendre à gérer une classe entière aux niveaux très différents, et j\'aimerais en parler avec vous.'],
      ['Je suis ingénieur de formation, et je me présente aujourd\'hui au concours de professeur de mathématiques.', 'Mon parcours a deux étapes : cinq ans en entreprise, puis des cours du soir donnés à des adultes, qui m\'ont fait préférer la transmission.', 'Lors d\'un de ces cours, un adulte était bloqué par les pourcentages. Nous sommes partis de sa fiche de paie, et il a fini par expliquer la méthode aux autres.', 'J\'en retiens que l\'enseignant relie les notions à des questions qui ont du sens, au service de tous les élèves.', 'Je dois encore découvrir le travail en équipe dans un collège : c\'est la question que je me pose le plus.'],
      ['Je termine un master et j\'ai choisi le concours de mathématiques.', 'J\'ai commencé par des études de biologie, puis j\'ai changé d\'orientation. Ce changement m\'a appris à demander de l\'aide et à reprendre les bases.', 'Pendant mon stage d\'observation, j\'ai ensuite animé une séance sur les aires. Des élèves découpaient des figures, et leurs erreurs m\'ont servi de point de départ.', 'Cette séance a précisé ma conception du métier : partir de ce que les élèves pensent, pour les amener à prouver.', 'Pour finir, je voudrais progresser sur l\'évaluation : comment noter sans décourager ?'],
      ['Titulaire d\'une licence de physique, je souhaite enseigner les mathématiques.', 'J\'ai été bénévole dans un club d\'échecs, puis surveillante dans un collège : j\'y ai découvert les élèves en dehors de la classe.', 'Un soir d\'étude, dans ce collège, trois élèves refusaient un problème de géométrie. Je leur ai demandé une figure à main levée, et la discussion est partie de leurs dessins.', 'C\'est ce qui fonde mon idée du métier : donner à chacun un moyen de commencer.', 'J\'aimerais encore apprendre à travailler avec les familles, et je serais heureuse d\'en discuter.']
    ]);
    return etapesDe('Ordonner une présentation de cinq minutes', 'Construire une présentation cohérente', 'Voici cinq extraits de la présentation d\'une personne candidate. Elle suit les cinq temps proposés dans la fiche.', b,
      'Les cinq temps sont : se situer, les étapes du parcours, une expérience précise, une conception du métier, ce que l\'on cherche encore à apprendre. C\'est une trame possible : une autre organisation peut convenir si elle reste cohérente.', 'Commencer par la phrase qui dit seulement qui parle. La dernière ouvre l\'échange.');
  };
const orQuestion = () => {
    const [q, l] = pick([
      ['Les mathématiques servent-elles à former l\'esprit critique ?', ['Que veut-on dire par « esprit critique » ? J\'entends ici : savoir demander une preuve et accepter d\'avoir tort.', 'Dans ce sens, je dirais d\'abord oui. En classe, une conjecture vérifiée sur cent exemples peut être réfutée par un seul contre-exemple.', 'On peut pourtant objecter à cette première idée que l\'on peut réussir en mathématiques en appliquant des recettes, sans rien critiquer.', 'Compte tenu de cette objection, je conclurais provisoirement que tout dépend des activités proposées : il faut des moments de recherche et de débat.']],
      ['Faut-il donner du travail à la maison ?', ['De quel travail parle-t-on, et pour quel âge ? Je distingue relire une leçon et chercher un problème nouveau.', 'Une fois cette distinction faite, je pense qu\'un entraînement court aide à mémoriser : par exemple, trois calculs déjà vus en classe.', 'Une objection sérieuse à cet entraînement : tous les élèves n\'ont pas les mêmes conditions de travail chez eux.', 'Cette inégalité me conduit à une position provisoire : un travail court, faisable seul, et une aide dans l\'établissement.']],
      ['Un professeur doit-il tout savoir ?', ['Que signifie « tout savoir » ? Il y a les savoirs de la discipline, et la façon de les enseigner.', 'Pour la discipline, ma première idée est qu\'il faut une maîtrise solide, bien au-delà du programme, pour répondre à une question imprévue.', 'Mais on peut opposer à cette exigence qu\'aucun enseignant ne connaît toutes les réponses, et que le cacher aux élèves serait une erreur.', 'Je dirais donc, pour l\'instant, qu\'il doit savoir dire « je ne sais pas, cherchons », puis revenir avec une réponse exacte.']],
      ['L\'erreur est-elle utile pour apprendre ?', ['De quelle erreur s\'agit-il ? Une étourderie et une règle fausse ne se traitent pas de la même façon.', 'Prenons ce second cas : une règle fausse, appliquée avec constance, montre au professeur comment l\'élève raisonne. Elle est donc utile.', 'Il y a cependant une objection à cette utilité : une erreur soulignée sans explication peut décourager.', 'J\'en conclus provisoirement que l\'erreur est utile quand elle est analysée, dans une classe où l\'on peut se tromper sans être jugé.']]
    ]);
    return etapesDe('Ordonner une réponse à une question ouverte', 'Répondre en nuançant', `Le jury demande : « ${q} » Voici une réponse possible, qui suit la méthode de la fiche.`, l,
      'La méthode proposée : préciser la question, donner une première idée avec un exemple, donner une objection, conclure provisoirement. Une autre opinion serait tout aussi recevable : c\'est la construction qui est évaluée ici.', 'On ne peut pas répondre avant d\'avoir précisé les mots de la question.');
  };
const orConduite = () => {
    const [q, l] = pick([
      ['Un élève conteste un exercice sur la datation d\'un fossile au nom de sa religion.', ['J\'identifie l\'enjeu : le programme s\'impose à tous, et la liberté de conscience de l\'élève est protégée.', 'Dans la classe, je m\'appuie sur ce principe : je distingue savoir et croyance, sans juger, et le cours continue.', 'Après l\'heure, j\'informe le professeur principal et le chef d\'établissement de cet échange.', 'Si la contestation persiste malgré ce premier échange avec l\'équipe, l\'établissement engage un dialogue avec la famille et peut saisir l\'équipe académique Valeurs de la République.']],
      ['Pendant un travail de groupe, des moqueries visent toujours le même élève.', ['Je repère d\'abord de quoi il s\'agit : des moqueries répétées peuvent relever du harcèlement, et la sécurité de l\'élève est en jeu.', 'Pour cette raison, je les fais cesser immédiatement, sans discours humiliant, et je protège l\'élève visé.', 'À la fin du cours, une fois le calme revenu, je signale les faits au conseiller principal d\'éducation et au chef d\'établissement.', 'À partir de ce signalement, l\'établissement traite la situation avec le protocole pHARe, et je participe au suivi.']],
      ['Un élève refuse de travailler avec une camarade parce qu\'elle est une fille.', ['Je nomme l\'enjeu : l\'égalité entre les filles et les garçons, qui s\'impose à tous.', 'Au nom de ce principe, je maintiens le groupe et je rappelle la règle, calmement, sans ouvrir de débat.', 'Je rends compte ensuite de cet incident au conseiller principal d\'éducation et au professeur principal.', 'Avec ces collègues, nous prévoyons un entretien avec l\'élève et sa famille, puis un travail en classe sur l\'égalité.']],
      ['Une élève confie qu\'elle est frappée à la maison.', ['Je reconnais la gravité de la situation : une mineure est en danger, et sa protection passe avant tout.', 'Devant elle, je l\'écoute donc sans mener d\'enquête, et je lui explique que je ne peux pas promettre le secret.', 'Aussitôt après cette conversation, j\'alerte le chef d\'établissement et l\'assistant de service social, sans contacter la famille.', 'Avec eux, un signalement est adressé sans délai au procureur de la République, avec copie au président du conseil départemental.']],
      ['Un parent injurie le professeur dans un message après une mauvaise note.', ['Je qualifie la situation : un agent public est attaqué en raison de ses fonctions.', 'Puisqu\'il s\'agit d\'une attaque, je ne réponds pas sur le même ton et je conserve le message.', 'Je transmets ce message au chef d\'établissement et je lui décris les faits.', 'Avec son appui, je demande par écrit la protection fonctionnelle à mon administration.']]
    ]);
    return etapesDe('Ordonner une conduite face à une situation', 'Construire une réponse à une mise en situation', `**Situation.** ${q}\n\nVoici une réponse possible, dans l'ordre de la fiche : analyser, agir sur le moment, ne pas rester seul, assurer la suite.`, l,
      'Le jury attend une démarche : nommer l\'enjeu, agir avec calme, s\'appuyer sur l\'équipe, assurer la suite. En cas de danger immédiat, on alerte sans attendre. D\'autres gestes que ceux-ci peuvent être justifiés.', 'Chercher la phrase qui nomme l\'enjeu, puis repérer les mots qui renvoient à une phrase précédente.');
  };
const orErreur = () => phraseFausse('Repérer l\'erreur d\'une réponse au jury', pick([
    { cas: 'Un élève demande au professeur quelle est sa religion.', ph: ['Je réponds avec courtoisie que cette question est personnelle.', 'Je lui dis ma religion, puisqu\'il la demande, en précisant que je respecte les autres.', 'Je rappelle qu\'un professeur est neutre pendant son service.', 'Je reviens ensuite à l\'exercice en cours.'], faux: 2, p: 'Le professeur, agent public, ne manifeste pas ses convictions religieuses dans l\'exercice de ses fonctions, même si un élève l\'interroge.', juste: '« Je ne réponds pas à cette question en classe : la neutralité garantit que chacun est traité de la même façon. »' },
    { cas: 'Une élève se confie sur des messages humiliants reçus chaque soir. Elle demande de ne rien dire.', ph: ['Je l\'écoute et je la remercie de m\'avoir parlé.', 'J\'informe sans délai le conseiller principal d\'éducation et le chef d\'établissement.', 'Je garde une trace écrite de ce qu\'elle m\'a dit.', 'Je lui promets auparavant de garder le secret, pour préserver sa confiance.'], faux: 4, p: 'On ne promet pas le secret à un élève qui révèle une situation de danger.', juste: '« Je ne peux pas te promettre de garder cela pour moi, mais je vais chercher de l\'aide avec toi. »' },
    { cas: 'Un collègue conteste une décision de la direction, qu\'il trouve peu efficace.', ph: ['Un professeur est tenu à l\'obéissance hiérarchique.', 'Il peut exprimer son désaccord dans les réunions prévues.', 'Il peut aussi ne pas appliquer la décision s\'il la juge inutile.', 'Il pourrait refuser un ordre manifestement illégal et de nature à compromettre gravement un intérêt public.'], faux: 3, p: 'Juger une décision inutile ne suffit pas pour ne pas l\'appliquer. L\'exception demande un ordre manifestement illégal et de nature à compromettre gravement un intérêt public.', juste: 'Il l\'applique, et il fait part de son désaccord par les voies prévues.' },
    { cas: 'Un élève de lycée, majeur, porte un signe religieux ostensible.', ph: ['Je qualifie d\'abord la situation : la loi du 15 mars 2004 est en jeu.', 'Comme cet élève est majeur, la loi ne s\'applique plus à lui.', 'Je rappelle calmement la règle, sans débat sur les croyances.', 'J\'informe le chef d\'établissement, qui organise le dialogue.'], faux: 2, p: 'La loi vise les élèves des écoles, collèges et lycées publics, sans distinction d\'âge.', juste: 'La majorité peut changer le destinataire de certaines informations, mais pas cette règle.' },
    { cas: 'Un élève dénonce des violences subies à la maison.', ph: ['Je recueille sa parole sans insister.', 'J\'appelle ses parents le soir même pour entendre leur version.', 'J\'alerte sans délai le chef d\'établissement et les personnels sociaux.', 'J\'écris ce que l\'élève m\'a dit, sans interprétation.'], faux: 2, p: 'Contacter la famille peut exposer l\'élève. Ce n\'est pas non plus au professeur d\'établir les faits.', juste: 'On transmet l\'information par les circuits de protection de l\'enfance, et les services compétents décident.' },
    { cas: 'Un professeur est engagé dans une association.', ph: ['Il est libre de s\'engager en dehors de ses fonctions.', 'En classe, il reste neutre.', 'Dans son expression publique, il garde le devoir de réserve.', 'Il peut inviter ses élèves à rejoindre l\'association, si l\'adhésion est gratuite.'], faux: 4, p: 'Le professeur n\'utilise ni sa fonction ni ses élèves au service de son engagement. La gratuité n\'y change rien.', juste: 'Il sépare son engagement personnel et sa classe.' },
    { cas: 'Une mère d\'élève demande le nom de l\'élève qui a bousculé son fils.', ph: ['Je lui assure que l\'établissement prend la situation en charge.', 'Je lui propose de rencontrer le conseiller principal d\'éducation.', 'Je lui donne le nom de l\'élève, car elle a le droit de savoir.', 'Je reste disponible pour parler de la scolarité de son fils.'], faux: 3, p: 'Ce que le professeur apprend dans ses fonctions relève de la discrétion professionnelle. Il ne donne pas d\'information sur un autre élève.', juste: 'On parle à un parent de son propre enfant, et on l\'oriente vers le conseiller principal d\'éducation.' },
    { cas: 'Un élève lance une insulte pendant le cours.', ph: ['Je fais cesser les propos immédiatement.', 'Je rappelle la règle et je protège l\'élève visé.', 'Je fais lire l\'insulte à voix haute par son auteur devant la classe, pour qu\'il ait honte.', 'J\'informe le conseiller principal d\'éducation.'], faux: 3, p: 'Le professeur fait cesser le trouble **sans humilier** personne. Répéter l\'insulte blesse aussi une seconde fois l\'élève visé.', juste: '« Cette remarque blesse quelqu\'un, elle s\'arrête là. » L\'auteur est reçu ensuite, hors du groupe.' }
  ]));
const orActions = (n) => {
    const [q, v, f] = pick([
      ['Un élève révèle, à la fin du cours, qu\'il est harcelé par des camarades.', [['L\'écouter et prendre sa parole au sérieux.', 'Recueillir la parole est le premier geste de protection.'], ['Lui dire que l\'on doit prévenir des personnes capables de l\'aider.', 'On ne promet pas le secret, et on explique pourquoi.'], ['Informer sans délai le conseiller principal d\'éducation et le chef d\'établissement.', 'Ce sont les relais prévus en cas de harcèlement.'], ['Noter les faits rapportés, sans les interpréter.', 'Une trace écrite factuelle aide ceux qui traitent la situation.']], [['Convoquer soi-même les élèves cités, pour établir la vérité.', 'Le professeur n\'enquête pas. Les entretiens sont menés par l\'équipe de l\'établissement formée au protocole pHARe.'], ['Lui conseiller d\'attendre quelques semaines avant d\'en reparler.', 'Le harcèlement est un délit : on alerte sans attendre.'], ['Raconter les faits à toute la classe, en citant son nom.', 'Cela l\'exposerait et l\'humilierait.'], ['Lui promettre que personne n\'en saura rien.', 'On ne promet pas le secret à un élève en danger.']]],
      ['Une élève entre en cours avec un signe religieux ostensible.', [['Rappeler la règle avec calme.', 'La loi du 15 mars 2004 s\'applique aux élèves des établissements publics.'], ['Informer le chef d\'établissement, qui organise le dialogue.', 'Un dialogue précède toute procédure disciplinaire.'], ['Éviter toute discussion sur la valeur de ses croyances.', 'On rappelle la règle sans ouvrir de débat sur les croyances.'], ['Veiller à ce que la classe ne se moque pas d\'elle.', 'Protéger les élèves et ne pas humilier font partie des premiers réflexes.']], [['Décider seul de l\'exclure définitivement du cours.', 'Un dialogue vient d\'abord. Si l\'élève persiste, c\'est le chef d\'établissement qui engage la procédure disciplinaire.'], ['Lui permettre de garder ce signe si elle travaille bien.', 'On ne négocie pas une règle.'], ['Demander à la classe de voter sur la question.', 'Une règle de droit ne dépend pas d\'un vote de la classe.'], ['Lui expliquer que sa religion a tort.', 'Le professeur est neutre et ne juge pas les croyances.']]],
      ['Un parent publie des messages injurieux contre un professeur, à cause d\'une note.', [['Conserver une copie des messages.', 'Les faits doivent pouvoir être établis.'], ['Prévenir le chef d\'établissement.', 'Le professeur ne reste pas seul.'], ['Demander par écrit la protection fonctionnelle.', 'Elle est due à l\'agent attaqué en raison de ses fonctions.'], ['Rester mesuré dans son expression publique.', 'Le devoir de réserve s\'applique aussi en dehors du service.']], [['Répondre en public en décrivant les difficultés de l\'enfant.', 'Le professeur est tenu à la discrétion professionnelle.'], ['Augmenter la note pour que les messages cessent.', 'La note se justifie par des critères, elle ne se négocie pas sous la menace.'], ['Reprocher ces messages à l\'enfant devant la classe.', 'L\'élève n\'en est pas responsable, et on n\'humilie personne.'], ['Ne rien dire, car un professeur n\'a droit à aucune protection.', 'La protection fonctionnelle est un droit.']]],
      ['Un élève refuse une activité au programme au nom de ses convictions.', [['Rappeler que le programme s\'impose à tous les élèves.', 'Une conviction ne permet pas de contester une question au programme.'], ['Distinguer un savoir, qui se prouve ou se vérifie, et une croyance.', 'C\'est la distinction que propose la fiche.'], ['Poursuivre le cours, et proposer d\'en reparler après.', 'On ne laisse pas l\'incident prendre toute la place.'], ['En informer le professeur principal ou le chef d\'établissement.', 'Le même principe doit s\'appliquer dans toutes les classes.']], [['Le dispenser de l\'activité pour éviter un conflit.', 'On ne négocie pas une règle : l\'élève suit l\'ensemble des enseignements.'], ['Supprimer ce chapitre pour toute la classe.', 'Le professeur traite les questions au programme.'], ['Ouvrir un débat pour savoir si sa religion dit vrai.', 'Le professeur ne juge pas les croyances.'], ['Se moquer de ses convictions pour clore la discussion.', 'On ne doit humilier personne.']]]
    ]);
    return juger({ titre: 'Actions conformes aux règles', competence: 'Choisir des gestes professionnels', sujet: `**Situation.** ${q}\n\nChaque proposition décrit une action. Elle est « juste » si elle respecte les règles données dans la fiche.`, indice: 'Pour chaque action : protège-t-elle l\'élève ? Respecte-t-elle la règle ? Est-ce le rôle du professeur ?', indice2: 'À éviter : promettre le secret, enquêter, négocier une règle, humilier, décider seul d\'une sanction qui relève du chef d\'établissement.' }, v, f, n);
  };
const CAS = [
    { q: 'Un élève refuse un exercice de probabilités au nom de ses convictions.', r: ['L\'assiduité s\'impose à tous les élèves, pour l\'ensemble des enseignements.', 'Une conviction religieuse ne permet pas de contester une question au programme.'], i: ['Expliquer à l\'élève que modéliser le hasard n\'est pas jouer.', 'Reprendre l\'exercice avec la classe, sans humilier l\'élève.'], d: ['Organiser un dialogue avec la famille si les refus se répètent.', 'Informer dans les jours suivants le professeur principal et le chef d\'établissement.'] },
    { q: 'Un élève confie qu\'il est harcelé depuis des semaines par des camarades.', r: ['Le harcèlement scolaire est un délit depuis la loi du 2 mars 2022.', 'L\'École doit protéger les élèves contre le harcèlement.'], i: ['Écouter l\'élève et lui dire que l\'on ne peut pas promettre le secret.', 'Alerter le jour même le chef d\'établissement et le conseiller principal d\'éducation.'], d: ['Suivre la situation avec l\'équipe, dans le cadre du protocole pHARe.', 'Mener avec la classe un travail de prévention.'] },
    { q: 'Une lycéenne entre en classe avec un signe religieux ostensible.', r: ['L\'article L. 141-5-1 interdit aux élèves des établissements publics les signes religieux ostensibles.', 'Un dialogue avec l\'élève précède la procédure disciplinaire.'], i: ['Rappeler la règle calmement, sans débat sur les croyances.', 'Faire cesser les commentaires des autres élèves.'], d: ['Participer au dialogue conduit par le chef d\'établissement.', 'S\'appuyer, si besoin, sur l\'équipe académique Valeurs de la République.'] },
    { q: 'Un parent menace et injurie le professeur au téléphone après une note.', r: ['L\'administration doit protéger l\'agent attaqué en raison de ses fonctions.', 'Le professeur reste tenu à la discrétion professionnelle.'], i: ['Mettre fin à l\'échange avec calme et noter les propos.', 'Prévenir aussitôt le chef d\'établissement.'], d: ['Demander par écrit la protection fonctionnelle.', 'Prévoir, avec la direction, un cadre pour les prochains échanges avec ce parent.'] },
    { q: 'Le sujet distribué à un élève dyslexique ne respecte pas son plan d\'accompagnement personnalisé.', r: ['Les aménagements d\'un plan d\'accompagnement personnalisé s\'imposent au professeur.', 'L\'école veille à la scolarisation inclusive de tous les enfants.'], i: ['Fournir tout de suite un énoncé adapté, sans attirer l\'attention sur l\'élève.', 'Tenir compte du temps perdu avant la fin du devoir.'], d: ['Préparer les prochains devoirs avec les aménagements prévus.', 'Faire le point avec le professeur principal sur l\'application du plan dans toutes les matières.'] },
    { q: 'Une élève dit que son beau-père la frappe et qu\'elle craint la réaction de sa mère.', r: ['L\'article 40 du Code de procédure pénale oblige un fonctionnaire à signaler au procureur les violences qu\'un élève lui révèle.', 'La protection du mineur passe avant sa demande de silence.'], i: ['Écouter l\'élève sans mener d\'enquête et sans promettre le secret.', 'Prévenir aussitôt le chef d\'établissement et l\'assistant de service social.'], d: ['Répondre, dans les jours suivants, aux demandes des services compétents.', 'Rester attentif à l\'élève dans les semaines qui suivent, avec les personnels sociaux et de santé.'] }
  ];
const NOM = { r: 'la règle de droit', i: 'la réaction immédiate', d: 'l\'action durable' }, POURQUOI = { r: 'Cette phrase énonce une règle ou un principe : elle dit le droit, pas ce que l\'on fait.', i: 'C\'est un geste du professeur, sur le moment ou le jour même.', d: 'C\'est une action menée ensuite, avec l\'équipe, pour régler durablement la situation.' };
const casTemps = (n) => {
    const c = pick(CAS), k = pick(['r', 'i', 'd']), T = ['r', 'i', 'd'], w = (x) => c[x].map((t) => [`« ${t} »`, POURQUOI[x]]);
    const vrai = w(k), faux = T.filter((x) => x !== k).flatMap(w), nv = rnd(1, 2);
    return G._multiQuestion({
      titre: 'Reconnaître les trois temps d\'une réponse', competence: 'Structurer une étude de cas', sujet: `**Situation.** ${c.q}\n\nChaque proposition cite une phrase d'une réponse complète. Une proposition est « juste » si sa phrase relève de **${NOM[k]}**.`,
      propositions: melange(vrai).slice(0, nv).map(([t, p]) => ({ t, v: true, p })).concat(melange(faux).slice(0, n - nv).map(([t, p]) => ({ t, v: false, p }))),
      indice: 'Une règle s\'énonce, une réaction se fait sur le moment, une action durable se mène ensuite avec d\'autres.', indice2: 'Repérer les mots de temps : « tout de suite », « aussitôt », « dans les semaines qui suivent », « prochains ».'
    });
  };
const casOrdre = () => {
    const [q, l] = pick([
      ['Pendant un devoir surveillé, une élève consulte des formules cachées sous sa trousse.', ['Je situe d\'abord la règle : la fraude est contraire au règlement intérieur, et une sanction disciplinaire ne relève pas du professeur.', 'En application de cette règle, je fais cesser la fraude discrètement, et l\'élève continue le devoir.', 'Dès la fin de ce devoir, je note ce que j\'ai constaté, sans interprétation.', 'Je transmets cette note au conseiller principal d\'éducation et au chef d\'établissement.', 'Quand la suite est décidée avec eux, je reprends avec l\'élève la préparation des évaluations.']],
      ['Un élève reçoit des messages humiliants de camarades sur un réseau social.', ['Je qualifie les faits : le harcèlement est un délit, même quand il a lieu en ligne.', 'Compte tenu de cette gravité, j\'écoute l\'élève et je lui explique que je ne garderai pas le secret.', 'Juste après cet entretien, j\'alerte le chef d\'établissement et le conseiller principal d\'éducation.', 'Une fois alertés, ils mettent en œuvre le protocole pHARe et reçoivent la famille.', 'Pendant et après cette prise en charge, je participe au suivi de l\'élève et à la prévention dans la classe.']],
      ['Un père refuse de parler à la professeure principale et exige un homme.', ['Je nomme le principe : l\'égalité entre les femmes et les hommes s\'impose aux usagers du service public.', 'M\'appuyant sur ce principe, je le rappelle au père avec calme, et je lui propose de poursuivre l\'entretien.', 'S\'il refuse cette proposition, je mets fin à l\'échange sans agressivité.', 'J\'informe alors le chef d\'établissement de ce refus et je lui en laisse une trace écrite.', 'À partir de cet écrit, la direction reçoit le père et rappelle la règle au nom de l\'établissement.']],
      ['L\'alarme de mise en sûreté retentit. La porte de la salle ne ferme pas à clé. Il s\'agissait d\'un exercice.', ['Je pense au cadre : chaque établissement a un plan particulier de mise en sûreté, travaillé en exercice.', 'J\'applique immédiatement les consignes de ce plan et je rassure les élèves.', 'Quand la fin de l\'alerte est annoncée, je fais le point avec la classe sur ce qui a été difficile.', 'Je signale ensuite par écrit au chef d\'établissement ces difficultés, dont la porte qui ne ferme pas.', 'Après ce signalement, l\'équipe corrige le problème et prépare l\'exercice suivant.']]
    ]);
    return etapesDe('Ordonner la réponse à une étude de cas', 'Construire une réponse en trois temps', `**Situation.** ${q}\n\nVoici les étapes d'une réponse possible : la règle, puis la réaction immédiate, puis l'action durable.`, l,
      'Règle de droit, réaction immédiate, action durable : les trois temps sont nécessaires. En cas d\'urgence, on agit d\'abord ; c\'est dans la réponse au jury que l\'on commence par nommer la règle. D\'autres gestes peuvent être défendus.', 'La réponse commence par la règle. Chaque étape reprend un mot de la précédente : « cette règle », « cette note », « ce refus ».');
  };
const casUrgence = (n) => juger({
    titre: 'Urgence ou temps du dialogue ?', competence: 'Apprécier l\'urgence d\'une situation', sujet: 'Chaque proposition affirme qu\'une situation demande d\'**agir sans délai**, avant tout dialogue sur le fond.', indice: 'Une personne est-elle en danger maintenant ?', indice2: 'Dans la fiche, l\'urgence concerne le danger grave et immédiat, l\'alerte de mise en sûreté et le malaise.'
  }, [
    ['Un élève perd connaissance pendant le cours : il y a urgence.', 'C\'est un malaise : on alerte les secours et les personnels de santé sans délai.'],
    ['L\'alarme de mise en sûreté retentit : il y a urgence.', 'On applique aussitôt les consignes du plan de mise en sûreté.'],
    ['Une élève montre des traces de coups et a peur de rentrer chez elle ce soir : il y a urgence.', 'Le danger est grave et immédiat : on alerte aussitôt le chef d\'établissement, et le procureur de la République est saisi directement.'],
    ['Une élève allergique réagit après un pique-nique : il y a urgence.', 'On applique sans attendre le protocole prévu pour elle et on appelle les secours.'],
    ['Un élève dit qu\'un camarade a apporté un couteau : il y a urgence.', 'La sécurité de tous est en jeu : on alerte immédiatement le chef d\'établissement.']
  ], [
    ['Un élève conteste une question au programme : il y a urgence.', 'On rappelle la règle, puis le dialogue se fait avec l\'équipe et la famille.'],
    ['Une famille annonce des absences régulières le vendredi après-midi : il y a urgence.', 'On rappelle l\'obligation d\'assiduité, puis le chef d\'établissement dialogue avec la famille.'],
    ['Un élève porte une tenue dont le caractère religieux est discuté : il y a urgence.', 'On rappelle la règle, et le chef d\'établissement organise un dialogue.'],
    ['Un parent demande des explications sur une note : il y a urgence.', 'Un rendez-vous permet d\'expliquer les critères à partir de la copie.'],
    ['Des élèves proposent une décoration religieuse pour le hall : il y a urgence.', 'On explique le principe de neutralité, sans précipitation, et on cherche une autre idée avec eux.'],
    ['Un élève se dit « nul en mathématiques » : il y a urgence.', 'La situation demande de l\'attention et un suivi, pas une intervention dans la minute.']
  ], n);
const casRelais = (n) => juger({
    titre: 'Choisir le bon relais', competence: 'Identifier les interlocuteurs', sujet: 'Chaque proposition associe une situation et un relais principal.', indice: 'Se rappeler le tableau des relais : à chaque situation, une personne ou un circuit.', indice2: 'Harcèlement : protocole pHARe. Mineur en risque de danger : cellule départementale. Violences révélées ou danger immédiat : procureur. Agent attaqué : protection fonctionnelle.'
  }, [
    ['Harcèlement entre élèves : chef d\'établissement et conseiller principal d\'éducation.', 'Ils mettent en œuvre le protocole pHARe.'],
    ['Mineur en risque de danger : information préoccupante à la cellule départementale.', 'C\'est le circuit de la protection de l\'enfance.'],
    ['Danger grave et immédiat pour un élève : procureur de la République.', 'Il est saisi directement, en lien avec le chef d\'établissement.'],
    ['Atteinte à la laïcité : chef d\'établissement et équipe académique Valeurs de la République.', 'Cette équipe conseille et accompagne les établissements.'],
    ['Professeur injurié en raison de ses fonctions : chef d\'établissement et demande de protection fonctionnelle.', 'La protection se demande par écrit à l\'administration.'],
    ['Problème de santé d\'un élève : infirmier et médecin scolaire.', 'Ils interviennent aussi dans les plans et projets d\'accompagnement.'],
    ['Refus de travail répété : professeur principal, conseiller principal d\'éducation et famille.', 'C\'est un problème de travail ou de comportement : le dialogue avec la famille est la règle.']
  ], [
    ['Violences subies à la maison : appel du professeur aux parents.', 'Contacter la famille peut exposer l\'élève. On alerte le chef d\'établissement et le service social, et les violences sont signalées au procureur de la République.'],
    ['Harcèlement entre élèves : confrontation organisée par le professeur devant la classe.', 'Le professeur n\'enquête pas et n\'humilie personne. Il alerte.'],
    ['Procédure disciplinaire : décision du professeur principal.', 'Elle est engagée par le chef d\'établissement. Un professeur peut donner une punition scolaire, pas une sanction disciplinaire.'],
    ['Injures d\'un parent contre un professeur : réponse publique du professeur sur le même réseau.', 'Il prévient le chef d\'établissement et demande la protection fonctionnelle.'],
    ['Atteinte à la laïcité : débat en classe sur la religion de l\'élève.', 'On rappelle la règle sans débattre des croyances, et on informe le chef d\'établissement.'],
    ['Élève en danger : attente du prochain conseil de classe.', 'L\'information se transmet sans délai.'],
    ['Aménagements d\'un plan d\'accompagnement personnalisé : choix libre de chaque professeur.', 'Ces aménagements s\'imposent aux professeurs.']
  ], n);
const casFamille = (n) => juger({
    titre: 'Prévenir la famille ou passer par un autre circuit', competence: 'Protéger l\'élève en informant la bonne personne', sujet: 'Un professeur veut savoir s\'il doit s\'adresser à la famille.', indice: 'L\'information de la famille peut-elle mettre l\'élève en danger ?', indice2: 'La famille est associée pour le travail et le comportement. Elle ne l\'est pas par le professeur quand le danger vient de la maison.'
  }, [
    ['Pour un refus de travail qui se répète, un dialogue avec la famille est la règle.', 'Le professeur principal et le conseiller principal d\'éducation y participent.'],
    ['Si l\'élève dénonce des violences à la maison, le professeur ne contacte pas la famille.', 'Cela pourrait l\'exposer. Les services compétents décident.'],
    ['Après une information préoccupante, ce sont les services compétents qui apprécient la situation.', 'Le professeur transmet ce qu\'il a vu et entendu. Il n\'évalue pas seul.'],
    ['Pour des absences répétées, l\'établissement prend contact avec la famille.', 'L\'assiduité est une obligation, et la famille est un interlocuteur.'],
    ['Associer la famille suppose que l\'intérêt de l\'élève le permette.', 'C\'est la condition donnée dans la démarche en trois temps.'],
    ['Le professeur peut dire à l\'élève à qui il va parler, et rester présent à ses côtés.', 'Expliquer ce que l\'on fait préserve la confiance.']
  ], [
    ['Il faut toujours prévenir la famille en premier, quelle que soit la situation.', 'Non, si l\'élève dénonce des violences à la maison.'],
    ['La famille n\'est jamais informée des problèmes de travail, pour ne pas inquiéter l\'élève.', 'C\'est l\'inverse : pour le travail et le comportement, le dialogue avec la famille est la règle.'],
    ['Le professeur peut demander aux parents mis en cause de confirmer les faits par écrit.', 'Le professeur n\'enquête pas, et ce contact pourrait exposer l\'élève.'],
    ['Si l\'élève demande le silence, le professeur n\'informe personne.', 'La protection de l\'élève impose de transmettre l\'information.'],
    ['Transmettre une information préoccupante, c\'est accuser les parents.', 'C\'est signaler une inquiétude pour qu\'elle soit évaluée. Le professeur ne juge pas.'],
    ['Un frère ou une sœur scolarisé dans l\'établissement peut servir d\'intermédiaire avec les parents.', 'On ne fait pas porter cette charge à un autre élève : on passe par les circuits prévus.']
  ], n);
const casErreur = () => phraseFausse('Repérer l\'erreur dans une étude de cas', pick([
    { cas: 'Un élève de quatrième utilise son téléphone pendant le cours.', ph: ['Je fais cesser l\'usage du téléphone, sans interrompre longtemps le cours.', 'Je fouille ensuite ses messages pour savoir à qui il écrivait.', 'J\'applique ce que prévoit le règlement intérieur.', 'J\'informe le conseiller principal d\'éducation si les faits se répètent.'], faux: 2, p: 'Le professeur fait cesser le trouble, mais il n\'enquête pas. Le contenu du téléphone relève de la vie privée de l\'élève.', juste: 'On rappelle la règle, on applique le règlement intérieur, et le cours reprend.' },
    { cas: 'Une élève dit que des camarades la harcèlent en ligne.', ph: ['Je l\'écoute et je lui dis que je vais chercher de l\'aide.', 'J\'interroge moi-même chaque camarade cité, pour savoir qui dit vrai.', 'J\'alerte le chef d\'établissement et le conseiller principal d\'éducation.', 'Je participe ensuite au suivi avec l\'équipe.'], faux: 2, p: 'Mener une enquête n\'est pas le rôle du professeur. Cela peut aussi aggraver la situation de l\'élève.', juste: 'On transmet ce que l\'on a vu et entendu, et l\'équipe met en œuvre le protocole pHARe.' },
    { cas: 'En troisième, un élève insulte le professeur devant la classe.', ph: ['Je reste calme et je fais cesser l\'incident.', 'Je confie l\'élève à la vie scolaire si le cours ne peut pas continuer.', 'Je lui annonce que je l\'exclus définitivement de l\'établissement.', 'Je rédige un rapport factuel pour le chef d\'établissement.'], faux: 3, p: 'Un professeur ne prononce pas de sanction disciplinaire. Seul le conseil de discipline peut décider une exclusion définitive de l\'établissement.', juste: 'Le professeur écrit les faits. Après une violence verbale envers un personnel, le chef d\'établissement est tenu d\'engager une procédure disciplinaire.' },
    { cas: 'Un élève refuse de travailler avec une camarade parce qu\'elle est une fille.', ph: ['L\'égalité entre les filles et les garçons s\'impose à tous.', 'Je rappelle cette règle sans humilier l\'élève.', 'J\'accepte de changer le groupe, à titre d\'exception, pour que le cours continue.', 'J\'en informe le conseiller principal d\'éducation.'], faux: 3, p: 'On ne négocie pas une règle. Céder une fois la rend impossible à appliquer ensuite, et blesse l\'élève refusée.', juste: 'On maintient le groupe, on protège l\'élève visée et l\'on informe l\'équipe.' },
    { cas: 'Une mère qui porte un foulard se propose pour accompagner une sortie au musée.', ph: ['Elle n\'est ni agent public ni élève.', 'L\'article L. 141-5-1 ne s\'applique donc pas à elle.', 'Je refuse sa présence, car tout adulte présent est tenu à la neutralité.', 'En cas de doute, j\'en parle au chef d\'établissement avant la sortie.'], faux: 3, p: 'Le parent accompagnateur est un usager : il n\'est pas soumis à la neutralité des agents publics. Un refus de principe est donc contraire à la règle.', juste: 'On l\'accueille comme les autres parents, et l\'on rappelle à tous les consignes de la sortie, dont l\'interdiction du prosélytisme. Une restriction se justifie au cas par cas, par l\'ordre public ou le bon fonctionnement du service.' },
    { cas: 'Des élèves contestent la règle sur les signes religieux.', ph: ['J\'explique la règle et ce qu\'elle protège.', 'Je propose un vote de la classe pour décider si elle s\'applique chez nous.', 'Je ne débats pas des croyances de chacun.', 'Je signale au chef d\'établissement que la règle est mal comprise.'], faux: 2, p: 'Une règle de droit ne se négocie pas et ne dépend pas d\'un vote de la classe.', juste: 'On peut en revanche faire réfléchir au sens de la règle, par exemple avec la Charte de la laïcité.' },
    { cas: 'Un élève arrive souvent avec des traces de coups.', ph: ['Je note ce que je constate, avec les dates.', 'J\'attends d\'être certain de l\'origine des coups avant d\'en parler.', 'Je ne pose pas de questions insistantes à l\'élève.', 'Je m\'appuie sur l\'infirmier et l\'assistant de service social.'], faux: 2, p: 'Un risque de danger suffit pour transmettre l\'information. Établir les faits est le rôle des services compétents.', juste: 'On alerte sans délai le chef d\'établissement et les personnels sociaux et de santé.' },
    { cas: 'Un collègue porte en classe un signe religieux visible.', ph: ['Un professeur est tenu à la neutralité dans l\'exercice de ses fonctions.', 'Je peux d\'abord lui en parler, avec tact.', 'Je règle la question seul, devant ses élèves, pour qu\'ils connaissent la règle.', 'Le chef d\'établissement est informé : il lui revient de rappeler ses obligations à un agent.'], faux: 3, p: 'Régler seul, devant les élèves, un manquement d\'un collègue est une erreur citée dans la fiche. Un collègue n\'a pas d\'autorité hiérarchique sur un autre.', juste: 'L\'échange se fait hors de la présence des élèves, et la direction traite la suite.' }
  ]));
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_capes-oral2'(tier) {
      return tire(tier, {
        1: [() => orLaicite(4), () => orPersonnes(4), () => orEntretien(4), orPresentation],
        2: [() => orAgent(4), () => orProtection(4), orQuestion, orErreur, () => orActions(4)],
        3: [() => orProtection(5), () => orAgent(5), orConduite, orErreur, () => orActions(4)],
        4: [() => orActions(5), () => orProtection(5), orConduite, orQuestion, orErreur]
      });
    },
'complement_capes-oral2-cas'(tier) {
      return tire(tier, {
        1: [() => casTemps(4), () => casUrgence(4), () => casRelais(4)],
        2: [() => casTemps(5), () => casRelais(4), casErreur, casOrdre],
        3: [casOrdre, casErreur, () => casFamille(4), () => casTemps(5)],
        4: [() => casFamille(5), casOrdre, casErreur, () => casRelais(5)]
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["capes-oral2"] = "6d206a";

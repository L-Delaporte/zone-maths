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
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const juger = (o, vrai, faux, n = 4) => {
    const k = rnd(1, 3);
    return G._multiQuestion({
      titre: o.titre, competence: o.competence || 'Juger une affirmation et savoir la justifier', sujet: o.sujet, indice: o.indice, indice2: o.indice2,
      propositions: melange(vrai).slice(0, k).map(([t, p]) => ({ t, v: true, p })).concat(melange(faux).slice(0, n - k).map(([t, p]) => ({ t, v: false, p })))
    });
  };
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
const etapesDe = (titre, competence, sujet, etapes, retenir, indice) => G._orderQuestion({ titre, competence, sujet, etapes, retenir, indice });
const phraseFausse = (titre, b) => exo({
    title: titre, skill: 'Repérer ce qui contredit une règle',
    statement: `**Situation.** ${b.cas}\n\n**Réponse d'un candidat.**\n\n${b.ph.map((t, i) => `**Phrase ${i + 1}.** ${t}`).join('\n\n')}\n\nUne seule de ces phrases est contraire à une règle donnée dans la fiche. **Laquelle ?**\n\n*Écrire seulement son numéro.*`,
    answer: String(b.faux), acceptedAnswers: [`phrase ${b.faux}`], placeholder: 'Numéro de la phrase',
    hint1: 'Pour chaque phrase, se demander : est-ce le rôle du professeur, et est-ce que la règle le permet ?', hint2: 'Points à vérifier : neutralité, secret, enquête, règle négociée, élève humilié, famille prévenue à tort.',
    solution: `C'est la **phrase ${b.faux}**. ${b.p}\n\n**Ce que l'on peut dire à la place.** ${b.juste}\n\nD'autres formulations sont possibles : le jury regarde le respect de la règle et la justesse du geste.`
  });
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
(window.MathsChapitres = window.MathsChapitres || {})["capes-oral2-cas"] = "6d206a";

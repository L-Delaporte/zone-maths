# L'Établi des Maths

Site de mathématiques gratuit et sans compte, de la 6e à l'agrégation : <https://etabli-des-maths.fr>.
HTML, CSS et JavaScript sans étape de compilation ni dépendance npm, publié par GitHub Pages depuis `main`.
Les scripts du dépôt n'ont besoin que de Node (version 22 ou plus).

Publier (`git push` sur `main`) met le site en ligne pour les élèves : c'est toujours une décision du propriétaire.

## Organisation

| Emplacement | Rôle |
| --- | --- |
| `index.html` | application ; déclare les données chargées à la demande |
| `js/app.js`, `js/app/*.js` | cœur et vues (accueil, outils, entraînement, cours, fiches, défi, bilan) |
| `js/data/*.js` | contenus : c'est la source de vérité |
| `js/generatorsCore.js`, `js/*Generators*.js`, `js/generators6e.js` | exercices générés ; aiguillage dans `generateForChapter` |
| `js/adaptiveEngine.js` | correction des réponses (`validateAnswer`, analyseur sans `eval`) |
| `js/chapitres/` | morceaux par chapitre de tous les niveaux, **générés** par `scripts/build_chapters.js` : ne pas les modifier à la main |
| `js/min/`, `css/min/` | copies sans commentaires ni indentation, **générées** par `scripts/build_versions.js` (`scripts/light.js`), que les pages appellent à la place de `js/` et `css/` : une modification n'est visible qu'après ce script |
| `cours/`, `sujets-de-concours/`, `sitemap.xml`, pages piliers | pages statiques **générées** : ne pas les modifier à la main |
| `sw.js` | service worker ; sa liste de pré-cache est générée |
| `scripts/` | génération et tests |
| `scripts/legacy/` | anciens scripts : **ne jamais les lancer**, ils écraseraient `js/data/*.js` |

### Ordre de chargement

Les scripts partagent des variables `window.*` : l'ordre des balises d'`index.html` compte.

1. `eventDelegation`, `themeInit`, KaTeX ;
2. les chapitres (`js/data/chapters*.js`) et les défis ;
3. les moteurs (`badges`, `storage`, `mathRenderer`, `adaptiveEngine`, `generatorsCore`, etc.), puis `dataLoader` ;
4. `app.js`, puis `js/app/{home,tools,training,course,sheets,defi,stats}.js`, qui complètent `window.MathsApp` par `Object.assign` ; `test_core.js` refuse une clé définie deux fois ;
5. `pwaManager`, `analytics`.

Les fichiers de chaque niveau sont chargés à la demande par `js/dataLoader.js`, d'après le bloc `<script id="level-bundles">` d'`index.html`. Un nouveau fichier de niveau doit y être déclaré : les pages générées et les tests lisent cette même liste (`scripts/tests/load_site.js`).

### Chargement par chapitre

Ouvrir un chapitre ne télécharge que ce chapitre (15 à 75 Ko, 90 Ko pour 1T8, 75 à 155 Ko au CRPE). `scripts/build_chapters.js` découpe les fichiers de `level-bundles` (générateurs et données), sans toucher aux sources, et écrit le bloc `<script id="chapter-packs">` d'`index.html`. Retour arrière : un niveau retiré de ce bloc est chargé en entier d'après `level-bundles`.

| Morceau | Contenu | Chargé |
| --- | --- | --- |
| `commun.js` (un par classe) | fonctions partagées des générateurs | au premier chapitre ouvert |
| `<id>-contenu.js` | cours, flashcards, exercices rédigés | à l'ouverture du chapitre |
| `<id>-exercices.js` | générateurs, les quatre paliers | à l'ouverture du chapitre |
| `<id>-devoirs.js` | banque de DS, fiches | onglet Fiches, Devoir Flash |

- Le reste de la classe est ensuite mis en cache en arrière-plan, sans être exécuté ; jamais en économie de données ni en 2G. Les devoirs n'en font partie que si le site est installé comme application.
- Les outils (rituel, Devoir Flash, flashcards, labo, preuves) sont déclarés dans le bloc `<script id="tool-scripts">` et chargés à leur première ouverture, par `whenToolReady(nom, fn)`. Le service worker les garde en cache d'avance.
- Un écran qui utilise les données d'un chapitre passe par `whenChaptersReady(ids, morceaux, fn)` (`js/app.js`).
- Un chapitre reçoit tout le code que ses générateurs atteignent **par leur nom** ; ce qui sert à trois chapitres ou plus va dans `commun.js`. Un nom calculé doit commencer par un texte fixe suivi de l'identifiant (`this['gen_' + id]`), ou figurer en toutes lettres dans une liste de familles.
- Dans un module, une table `{ '6N1': …, '6N2': … }` et un appel `reg('2G1', …)` sont répartis par chapitre. Le code de branchement d'un module doit donc accepter de s'exécuter plusieurs fois, avec une partie des chapitres seulement.
- Le CRPE (chapitres du collège déclarés dans `SOURCES`), la santé, le PASS et le véto embarquent ce qu'ils utilisent d'autres classes : les fichiers de ces générateurs figurent dans leur liste de `level-bundles`, sinon la construction échoue.
- Les cours et les devoirs sont livrés en JSON, le code sans ses commentaires (`scripts/light.js`).
- `test_chapter_packs.js` compare chaque chapitre chargé seul à la source complète, à graine égale.
- GitHub Pages ignore `?v=` : après une mise en ligne, un élève peut recevoir des exercices plus récents que le `commun.js` gardé en cache. Les deux portent la même empreinte ; si elle diffère, `_checkPack` (`js/dataLoader.js`) les redemande.

## Commandes

```sh
python3 -m http.server 8765 --bind 127.0.0.1  # aperçu local (pas de file://)
node scripts/build_chapters.js                # morceaux par chapitre (js/chapitres/), avant build_versions.js
node scripts/build_versions.js                # copies légères (js/min/, css/min/), empreintes ?v= et pré-cache du service worker
node scripts/build_seo_pages.js               # cours/, sitemap.xml et pages piliers
node scripts/tests/run.js                     # tous les tests ; --quick : moins de tirages par générateur
node scripts/tests/e2e_brave.js [URL]         # parcours dans un navigateur
node scripts/build_qr_codes.js                # QR codes, après un ajout de chapitres (paquet npm qrcode, voir le script)
node scripts/indexnow.js --changed            # après la mise en ligne : signale les pages modifiées à Bing (IndexNow)
```

Avant une mise en ligne : `build_chapters.js`, `build_versions.js`, `build_seo_pages.js`, puis `run.js`, qui doit être entièrement vert. Une fois GitHub Pages à jour, `indexnow.js --changed` signale les pages modifiées par le dernier commit (`--since=<commit>` pour plusieurs, sans option pour tout le sitemap, `--dry-run` pour voir la liste). La clé est le fichier `<clé>.txt` à la racine : ne pas le supprimer.

Sans URL, `e2e_brave.js` sert lui-même le dépôt sur un port libre (ou `E2E_PORT`). Il utilise `CHROME_BIN` s'il est défini, sinon le premier trouvé parmi `brave`, `chromium` et `google-chrome`.

## Intégration continue

`.github/workflows/tests.yml` lance `run.js` à chaque push et pull request, ainsi que le parcours navigateur dans un job séparé et non bloquant.

Ce contrôle est **informatif** : la publication « depuis une branche » de GitHub Pages n'attend pas son résultat. Pour qu'un échec empêche la mise en ligne, il faut au choix :

- passer la source de Pages sur « GitHub Actions », avec un job de déploiement qui dépend du job `tests` ;
- travailler par branches et protéger `main` en exigeant ce contrôle avant la fusion.

## Ajouter un chapitre ou un niveau

**Chapitre**

1. Le déclarer dans le fichier `js/data/chapters*.js` du niveau, avec un identifiant conforme à la table ci-dessous.
2. Écrire le cours, les exercices, les fiches et la banque de DS dans les fichiers du niveau.
3. Si besoin, ajouter un générateur (voir `generateForChapter` dans `js/generatorsCore.js`).
4. Lancer `build_qr_codes.js`, puis la séquence d'avant mise en ligne.

**Niveau** : en plus, déclarer ses fichiers dans `level-bundles`, puis compléter `VALID_LEVELS` et les libellés de `js/app.js`, `LEVELS` dans `scripts/build_seo_pages.js` et `CHAPTER_ID_RULES` dans `scripts/tests/test_data_content.js`. Certains traitements dépendent du niveau : les chercher dans `js/` à partir d'un niveau voisin.

L'URL d'une page de cours est dérivée du **titre** du chapitre : changer un `title` change l'URL. Une page relais est alors générée d'après `scripts/cours_urls.json`, à committer avec `cours/`.

## Événements saisonniers (Noël, Pâques…)

Pendant une fête : décor, calendrier de l'Avent sur l'accueil, palier spécial dans chaque chapitre du collège et du lycée, badges et ornements propres à l'édition. Le site redevient normal **de lui-même** à la fin de la période (date de l'appareil, hors ligne compris) ; les badges et ornements gagnés restent acquis.

| Emplacement | Rôle |
| --- | --- |
| `js/themeInit.js` (`MATHS_SEASONS`) | dates de chaque édition (source unique, incluses, heure locale) et décor `data-season` |
| `js/events.js` (`MathsEvents`) | calendrier, compteurs (`data.events`), badges (famille `evenements`), ornements, dessins SVG (`ART` : champ `art` des badges et ornements, `doors` des cases ouvertes), bannière (`banner` : compte à rebours) |
| `js/app/events.js` | bannière et carte de l'accueil, cadeau d'un nouvel ornement, ornement porté, étagère du Bilan |
| `js/data/events_<id>.js`, `js/seasonalGenerators.js` (+ extensions `seasonalGeneratorsCollege.js`, `…LyceeA.js`, `…LyceeB.js`, familles ajoutées par `register`) | énigmes et générateurs, chargés seulement pendant la fête, dans l'ordre du bloc `event-bundles` d'`index.html` ; vérificateurs indépendants dans `scripts/tests/seasonal_verify_*.js` |
| `css/style.css` (`[data-season="…"]`) | décor, jamais à l'impression ni en affichage simplifié |

**Moments de la fête** (`phases` d'une édition dans `MATHS_SEASONS`, attribut `data-season-phase`) : le décor et la bannière changent d'ambiance au fil des jours. Pour Noël 2026 :
- `avent` du 1er au 23 décembre ;
- `noel` du 24 au 30 décembre, puis du 3 au 5 janvier ;
- `nouvel-an` du 31 décembre au 2 janvier : bannière dorée et petits feux d'artifice, sans animation si l'élève en demande moins ;
- `epiphanie` les 6 et 7 janvier : une fève cachée dans l'en-tête d'un chapitre du niveau de l'élève (toujours le même), qui donne le badge « Fève de l'Épiphanie 2027 ».

Les titres et sous-titres de la bannière par moment sont dans `banner.phases` (`js/events.js`).

Le palier spécial est un mode à part : il ne modifie ni la maîtrise, ni les paliers validés, ni le Grand Maître. Aperçu d'une date en local seulement : `http://127.0.0.1:8765/?date=2026-12-05` (`?date=` pour revenir à aujourd'hui).

**Nouvelle édition** (ex. `paques-2027`) : une ligne dans `MATHS_SEASONS`, une entrée dans `EVENTS` (`js/events.js`), son contenu déclaré dans `event-bundles`, le décor CSS, puis la séquence d'avant mise en ligne. Les identifiants d'édition sont définitifs : ne jamais supprimer une édition passée de `MATHS_SEASONS` ni d'`EVENTS`, ses badges en dépendent.

## Destructeur de lacunes

L'élève (de la 5e à la L3, aux concours et aux prépas) donne sa classe, le site teste les compétences des années précédentes, répare une lacune à la fois, puis vérifie à J+3, J+10 et J+30. Lien direct : `?mode=lacunes`.

| Emplacement | Rôle |
| --- | --- |
| `js/data/lacunes.js`, puis `lacunes_lycee.js` et `lacunes_licence.js` (`MATHS_LACUNES`) | carte des 230 compétences (80 du collège, 105 du lycée, 45 de L1 et L2) : classe, prérequis, exercices, rappel de cours |
| `js/lacunesEngine.js` (`MathsLacunes`) | règles, sans écran ni horloge : choix des questions, classement, réparations, contrôles |
| `js/lacunesUi.js` (`MathsLacunesUi`) | écrans, dans la fenêtre `#lacunes-modal` |
| `data.lacunes` (`_normalizeLacunes`, `js/storage.js`) | test en cours, acquis, réparations, lacunes détruites |
| `scripts/tests/test_lacunes.js` | carte, tirage de chaque titre, règles, effet sur les chapitres, 30 000 élèves simulés (`--details`) |

- **Compétence** : `id` (définitif, il est dans la progression des élèves), `domain`, `level`, `label`, `requires`, `sources` (`[chapitre, palier, ...titres]`), puis `method` (`[chapitre, début du titre]`) ou `reminder` (`{ example, steps }`), `guess?`, `calc?` (calculatrice permise, affiché à chaque question), `typed?` (consigne de saisie : les QCM de ces titres deviennent des réponses à écrire).
- **`requires`** : seulement ce que l'exercice fait réellement utiliser. Réussir la compétence suffit à en déduire que ses prérequis sont acquis.
- **`uses?`** : compétences utiles, mais qu'une réussite ne prouve pas ; aucune déduction. Si une réparation bloque, celle que le carnet signale comme lacune ou fragile est proposée.
- **`sources`** : titres d'exercices générés à réponse saisie. Renommer un exercice cité ici fait échouer `test_lacunes.js`.
- **Ce qui compte dans les chapitres** : seulement les questions faites seul d'une réparation, justes ou fausses (`recordRepairAnswer`, même règle que l'entraînement par `recordTrace`). Le test, les questions guidées et les contrôles ne comptent pas.
- **Classes** (`CLASSES`, `AS`, `js/lacunesEngine.js`) : chaque classe reprend les acquis des niveaux précédents. Les 1res tronc commun et techno sont traitées comme la 1re, le CRPE revoit le collège, la prépa santé, le PASS et le véto vont jusqu'à la Terminale, le CAPES jusqu'à la L2. À partir de la 1re, les domaines sont rangés par cycle, avec un bilan par cycle.
- **Option** (`only` d'un domaine) : « Maths expertes » n'est proposé qu'en L1, L2, L3 et CAPES, jamais dans un bilan.
- **Questions ratées** (`review`) : la sauvegarde garde la graine du tirage, pas l'énoncé ; `replay` retrouve la question, ou l'ignore si le générateur a changé depuis.
- **Bilan imprimé** (`printReport`, `reportHtml`) : bouton de la carte des acquis, pour le domaine ou le bilan affiché. La feuille `#lac-print` n'existe que pendant l'impression ; nom, prénom et classe s'écrivent à la main, rien n'est enregistré.
- **Seuils** (`MAX_DOMAIN`, `MAX_MORE`, `MAX_ALL`, `NEEDED`, `WINDOW`, `DELAYS`) : en tête de `js/lacunesEngine.js`.

## Accueil, écran d'exercice et bilan

| Ce que voit l'élève | Emplacement | Test |
| --- | --- | --- |
| « À travailler maintenant » : les chapitres conseillés, du plus urgent au moins urgent (quatre au plus, deux sur l'accueil) | `nextSteps`, `renderNextStepsHtml` (`js/app/stats.js`), repris par l'accueil (`renderHomeNext`, `js/app/home.js`) | `test_conseils.js` |
| Exemple dans le champ vide et aide dessous | `answerFieldHelp` (`js/app/training.js`) : dépend de la forme de la réponse, ne la dévoile pas, ne répète pas une consigne en italique de l'énoncé (« *Saisir un nombre entier.* ») | `test_saisie.js` |
| « 🔎 Dans ta réponse » après une réponse fausse | `js/fautes.js` : explication du choix d'un QCM, erreurs du chapitre (`fautes_<id>`), règles communes ; se tait dans le doute, ne donne jamais la réponse avant la correction | `test_fautes.js` |
| Jamais deux fois de suite le même type d'exercice | `_drawVaried` (`js/adaptiveEngine.js`), champ `form` posé par `generateForChapter` | `test_variete.js` |

- **Changer d'onglet** (`switchTab`, `js/app.js`) : chaque onglet s'ouvre en haut puis retrouve sa place ; l'exercice reste tel que l'élève l'a laissé (`isExerciseShown`). Le redessiner effacerait sa réponse, et permettrait de rejouer un exercice déjà réussi.
- **Chargement** (`showLoadingWorkspace`) : le cadre a déjà sa taille finale, rien ne bouge quand l'exercice arrive.
- **Remise à zéro** (« Tout à 0 % », « Réinitialiser ce chapitre ») : utilisée en salle informatique entre deux classes, à garder visible sans menu.
- **Rituel et Devoir Flash** : les choix d'un QCM sont repris à l'écran, sur la feuille, à l'impression et dans la copie. Les réglages et la dernière sélection sont gardés dans `etabli_rituel`, un réglage de l'appareil et non de l'élève.
- **Impression** : `@page { margin: 0 }` est voulu (ni adresse ni date du navigateur). Les marges viennent de `body`, répétées sur chaque feuille par `box-decoration-break: clone`.

## Aides à l'apprentissage dans l'entraînement

Aux exercices de chaque générateur s'ajoutent des formes choisies pour leur effet sur l'apprentissage. Le générateur commun (`generateForChapter`, `js/generatorsCore.js`) les tire au sort ; elles comptent comme les autres questions.

| Forme | Emplacement | Test |
| --- | --- | --- |
| « Trouver l'erreur », « Corriger l'erreur » (paliers 2 et 3, `ERROR_RATE`) | `js/erreursCollege.js`, `js/erreursLycee.js` : une méthode `erreur_<chapitre>(palier)` par chapitre, qui décrit un travail d'élève et sa ligne fausse | `test_erreurs.js` recalcule la première ligne fausse, le résultat juste et le travail corrigé |
| Lecture d'un schéma (paliers 1 à 3, `SCHEMA_RATE`) : bandes, aires, roues, arbres d'effectifs, cube | `js/schemas.js` : `schema_<chapitre>(palier)` | `test_schemas.js` recalcule la réponse d'après l'`aria-label` de la figure |
| « Comparer deux méthodes » (paliers 1 à 3) et « Remettre dans l'ordre » une démonstration, une rédaction ou un programme (paliers 2 et 3), `METHODE_RATE` | `js/methodes.js` : `methode_<chapitre>(palier)` | `test_methodes.js` recalcule la valeur cachée d'après l'énoncé, retrouve l'ordre et exécute les programmes |
| Types propres à un chapitre (`FAMILY_RATE` : 11 % des questions par type, la moitié au plus) : figures à lire, choix d'une méthode, problèmes, preuves | `js/familles/<id>.js` : `familles_<id>()` renvoie `{ palier: [une fonction par type] }`, et `fautes_<id>(exercice, outils)` les erreurs reconnues | `test_familles.js` (`--only=<id>`, `--samples`) recalcule chaque réponse avec `scripts/tests/familles/<id>.js`, une autre voie que le générateur ; `test_fautes.js` |
| Points du programme absents des générateurs du chapitre (`COMPLEMENT_RATE`, tous paliers) : division euclidienne, motifs, fréquences, grandeurs composées, etc. | `js/complementsCollege.js`, `js/complementsLycee.js` : `complement_<chapitre>(palier)`, ou `null` si le palier n'est pas prévu | `test_complements_college.js`, `test_complements_lycee.js` recalculent chaque réponse d'après l'énoncé |
| « Voir un exemple résolu » (compte comme un indice), « Refaire un exercice du même type » | `drawTwin` : même titre, même palier, autre énoncé | `test_mix.js` |
| « Séance mélangée » (`?mode=melange`) : dix questions de plusieurs chapitres, sans dire lesquels | `js/mixUi.js` (`MathsMixRules`, `MathsMixUi`), `data.mix` | `test_mix.js` |

- Ajouter une famille : écrire la méthode dans le fichier du niveau, puis relancer `build_chapters.js`. Le test refuse un chapitre inconnu ou, pour un schéma, sans vérificateur indépendant.
- `js/atelier.js`, boîte à outils des chapitres (`G.atelier`, `atelierFigures`, `atelierTableaux`, `atelierSolides`) : hasard, écriture des nombres, formes de question, figures cadrées et décrites toutes seules. Déclarée en tête de chaque niveau ; `test_atelier.js`.
- La réponse d'un type change d'un tirage à l'autre : une question qui a toujours la même réponse se devine.
- `answerType` `developpement` et `factorisation` acceptent n'importe quelle lettre, une seule par expression (`exprLetter`).
- `test_egalites.js` recalcule les égalités numériques des cours, des corrigés et des indices (`scripts/tests/egalites.js`).
- Le corrigé affiché peut reprendre l'expression de l'énoncé (`formatSolutionWithInitialExpr`, `js/adaptiveEngine.js`) : jamais une donnée, ni une ligne d'un travail faux.

## Cours et exercices du supérieur

De la L1 à l'agrégation, CRPE, santé, PASS et véto compris, tous les cours suivent le même modèle. Au collège et au lycée, les chapitres repris depuis décembre 2026 le suivent aussi, avec un fichier par chapitre (`js/data/cours/<id>.js`) ; le cours des autres est dans les données du niveau.

| Élément | Emplacement |
| --- | --- |
| Cours de L1, L2, L3, CRPE, santé, PASS et véto | un fichier par chapitre, `js/data/cours/<id>.js`, déclaré dans `level-bundles` après les données du niveau |
| Fiches du CAPES et cours d'agrégation | `js/data/data_capes.js`, `js/data/data_agreg_XX.js` |
| Exercices générés supplémentaires | `js/complements<Niveau>.js` : `complement_<chapitre>(palier)`, tirés dans 45 % des cas (`COMPLEMENT_RATE_SUP`) |
| Contrôle des cours et des corrigés de QCM | `scripts/tests/test_course_format.js` (`--only=<id>`) |
| Recalcul indépendant des exercices | `scripts/tests/test_complements_sup.js` (`--only=<id>`, `--samples` pour lire un énoncé par famille) et `sup_verify_*.js` |

- **Champs ajoutés aux cours** : `intro`, `prerequis` (`[{ id?, pour }]`, affichés en liens) et `recap` (4 à 9 lignes, « À retenir »). Un cours du supérieur sans `intro` fait échouer le test.
- **Encadrés** : une ligne `:::type Titre facultatif`, le contenu, une ligne `:::`, jamais imbriqués. Types : `definition`, `theoreme`, `propriete`, `corollaire`, `lemme`, `exemple`, `contre-exemple`, `methode`, `idee`, `remarque`, `attention`, et deux types repliés, `demonstration` et `question`.
- **Figures** : couleurs `var(--fig-bleu)`, `--fig-rouge`, `--fig-vert`, `--fig-violet`, `--fig-orange`, qui ne changent pas avec les thèmes saisonniers ; classe `geo-svg-figure` et `aria-label` complet.
- **Formes communes** (`js/generatorsCore.js`) : `_orderQuestion` (étapes à remettre dans l'ordre) et `_multiQuestion` (plusieurs propositions justes, réponse en lettres, `answerType: 'lettres'`).
- **QCM** : les choix sont mélangés à l'affichage. Un corrigé, un indice ou une explication reprend le contenu d'un choix, jamais son rang (« la deuxième est fausse »).
- **Explication d'un mauvais choix** (« 🔎 Dans ta réponse ») : `explanations` dans un exercice rédigé, aligné sur `options` ; dans un générateur, `[choix, message]` à la place d'un distracteur de `makeMcq`, sinon `fautes: [{ a, m }]`. Le message reste vrai à chaque tirage et ne donne pas la réponse.

## Sujets complets de concours

Des sujets originaux au format et à la durée des épreuves (CRPE, CAPES, agrégation, agro-véto, prépa santé, PASS), avec corrigé et barème par question.

- Source : `js/data/sujets/<nom>.js`, qui ajoute à `window.MATHS_SUJETS`. Ces fichiers ne sont **pas chargés par l’application** : `scripts/sujets_pages.js`, appelé par `build_seo_pages.js`, en fait des pages imprimables dans `sujets-de-concours/`. L’onglet « Fiches » des niveaux de concours y renvoie.
- Champs : `id` (définitif, il fait l’adresse), `level`, `concours`, `epreuve`, `titre`, `titreTag`, `description`, `duree`, `points`, `calculatrice`, `noteCalculatrice?`, `intro`, `chapitres`, `parties[{titre, points, duree?, chapitres?, enonce, corrige, bareme, conseils?}]`.
- `scripts/tests/test_sujets.js` (`--only=<début d’id>`) contrôle le format, le total des points, les formules et la présence d’un corrigé pour chaque question numérotée, puis lance les recalculs indépendants `sujets_verify_*.js`.

## Agrégation

Le niveau `agreg` prépare les deux concours. Un chapitre a `scope: 'both'` ou `'externe'` ; dans un chapitre commun, ce qui est propre à l'externe porte aussi `scope: 'externe'` ou la mention « (externe) ». Les familles d'exercices hors du programme de l'interne sont listées dans `EXTERNE` (`js/agregGenerators.js`), qui ajoute la mention à l'énoncé.

- `js/data/agreg_lecons.js` : intitulés des leçons de l'externe (session 2027) et des sujets de l'interne (liste de 2024), à mettre à jour chaque année. Un développement les cite par `agregLecons([externe], [interne])` ; un numéro inconnu fait échouer le chargement.
- L'index « leçon → développements » du chapitre `agreg-27` est calculé : son fichier est chargé après ceux des autres chapitres.
- `js/agregGen*.js` : générateurs dédiés (`AGREG_DEDICATED`), avec un recalcul indépendant par famille dans `scripts/tests/agreg_verify_*.js`. Un seul chapitre : `node scripts/tests/test_agreg_generators.js --only=agreg-05 --n=200`.
- Les exercices rédigés peuvent être des QCM ; les sujets (`MATHS_DS_BANK`) n'en contiennent pas.

## Médailles des badges

Les badges permanents, les rangs de chapitre et les trophées de régularité ont une médaille illustrée (`assets/badges/*.webp`, 192 px, fond transparent). `js/badges.js` associe chaque badge à son image (`ART`, `RANK_ART`, `STREAK_ART`) ; un badge sans image, ou une image indisponible hors connexion, garde son émoji. Les images ne se chargent qu'à l'affichage. `test_events.js` vérifie qu'aucune ne manque.

## Identifiants

Les identifiants de chapitre figurent dans les liens, les QR codes imprimés et la progression des élèves : **ne jamais les renommer**. Il en va de même pour la clé `localStorage` `maths_3e_progress_v1`, qui contient la progression de tout le site malgré son nom. `test_data_content.js` refuse un nouvel identifiant hors convention.

| Niveau | `level` | Identifiants | Données principales | `cours/` |
| --- | --- | --- | --- | --- |
| 6e | `6eme` | `6N1`, `6G1`… | `data_6eme`, `flashcards_6eme`, `ds_bank_6eme` | `6e` |
| 5e | `5eme` | `5N1`, `5G1`… | `data_5eme`, `ds_bank_5eme` | `5e` |
| 4e | `4eme` | `4N1`, `4G1`… | `data_4eme`, `ds_bank_4eme` | `4e` |
| 3e | `3eme` | historiques : `N1`, `N2bis`, `G0`, `Org1`, `Algo`… ; nouveaux : `3N1`… | `courses`, `exercises`, `worksheets`, `brevet_problems`, `ds_bank_3eme` | `3e` |
| Seconde | `2nde` | `2N1`, `2A1`… | `data_2nde`, `flashcards_2nde`, `ds_bank_2nde` | `seconde` |
| Première | `1ere` | `1A1`, `1G1`… | `data_1ere`, `flashcards_1ere`, `ds_bank_1ere` | `premiere` |
| Première, maths hors spécialité | `1tc` | `1TC1`… | `data_1tc`, `ds_bank_1tc` | `premiere-tronc-commun` |
| Première technologique | `1techno` | `1T1`… ; `1T8` : série STD2A | `data_1techno`, `ds_bank_1techno`, `data_1T8` | `premiere-technologique` |
| Terminale | `tale` | `TA1`, `TG1`… ; `TX` : maths expertes ; `TC` : maths complémentaires | `data_terminale`, `flashcards_tale`, `ds_bank_tale`, `data_complementaires` | `terminale` |
| Licence 1 à 3 | `L1`, `L2`, `L3` | `L1-LOG`, `L2-DET`… | `cours/L1-LOG`…, `data_l1` (exercices, fiches), `ds_bank_l1`, `data_L1-CAL`, `data_L3-HOL`, `data_L3-EDQ` (tout le chapitre sauf le cours), `data_proofs`… | `l1`, `l2`, `l3` |
| CAPES | `capes` | `capes-01`, `capes-oral2`, `capes-oral2-cas` | `data_capes`, `ds_bank_capes`, `data_proofs` | `capes` |
| Agrégation | `agreg` | `agreg-01`… | `chapters_agreg`, `data_agreg_01` à `_28`, `agreg_lecons` | `agregation` |
| CRPE | `crpe` | `crpe-01`… | `chapters_crpe`, `cours/crpe-XX`, `exercises_crpe`, `ds_bank_crpe` | `professeur-des-ecoles` |
| Prépa santé | `sante` | `sante-01`… | `chapters_sante`, `cours/sante-XX`, `exercises_sante`, `ds_bank_sante` | `prepa-sante` |
| PASS / L.AS | `pass` | `pass-01`… | `chapters_sante`, `cours/pass-XX`, `exercises_pass`, `ds_bank_pass`, `data_pass-12` | `pass-las` |
| Véto (BCPST) | `veto` | `veto-01`… | `chapters_veto`, `cours/veto-XX`, `exercises_veto`, `exercises_veto_b`, `ds_bank_veto` | `veto-bcpst` |

## Format des données

Des littéraux JavaScript assignés à des variables globales, sans compilation. Ce schéma résume les champs ; `?` marque un champ facultatif. `test_data_content.js` et `test_ds_banks.js` contrôlent la cohérence.

| Objet | Champs |
| --- | --- |
| Chapitre (`MATHS_CHAPTERS`) | `id`, `level`, `domain`, `domainName`, `folder`, `num`, `title`, `shortTitle`, `icon`, `badge`, `color`, `description`, `skills`, `complement?` |
| Cours (`MATHS_COURSES`) | `title`, `objectives`, `intro?`, `prerequis?[{id?, pour}]`, `recap?`, `keyPoints[{title, content}]`, `methods[{title, example, steps}]`, `traps`, `flashcards[{q, a}]`, `domain?`, `level?` ; agrégation : `scope?`, `developments?[{title, lessons, statement, proof, tips}]`, `trueFalse?`, `juryQuestions?`, `lessonIndex?` |
| Exercice (`MATHS_EXERCISES`) | `id`, `tier`, `title`, `statement`, `type`, `hint1`, `solution`, `answer?`, `hint2?`, `skill?`, `chapterId?`, `options?`, `correctIndex?`, `placeholder?`, `explanations?`, `acceptedAnswers?`, `answerType?`, `steps?` |
| Fiche (`MATHS_WORKSHEETS`) | `id`, `filename`, `title`, `statement`, `solution`, `type?` |
| Leçon de CAPES (`CAPES_LESSONS`) | `id`, `num`, `title`, `domain`, `level`, `prerequisites`, `intro?`, `prerequis?`, `recap?`, `plan[{part, content}]`, `keyTheorem{title, statement, proof}`, `developments`, `juryTips`, `complement?` |
| DS (`MATHS_DS_BANK`) | `id` préfixé par le chapitre, `title`, `difficulty` (1 à 4), `points` (2 à 10), `statement`, `solution`, `calculator?` |
| Problème de brevet (`MATHS_BREVET_PROBLEMS`) | `id`, `theme`, `points`, `title`, `statement`, `solution` |
| Flashcard supplémentaire (`MATHS_EXTRA_FLASHCARDS`) | `q`, `a` |

Une nouvelle banque de DS suit un format unique : un objet indenté par exercice, comme `ds_bank_4eme.js`. Quand un contenu très long est modifié, le découper en paragraphes. Le CRPE, la prépa santé, le PASS et le véto ont cinq exercices par chapitre : le « DS type » y alterne un DS rédigé et un DS de questions tirées au sort (`createDsTypeSheet`).

## Conventions

- Français : virgule décimale `{,}` en mode math, intervalles `]a ; b[`, espace avant `;`, `:`, `?` et `!`.
- Formules à l'écran (`prepareTex`, `formulaBlocks` et `gridTables`, `js/mathRenderer.js` ; mêmes règles dans les pages générées) : passage à la ligne entre deux membres, sinon deux termes, deux facteurs ou deux nombres d'une liste, jamais dans une parenthèse courte ; un tableau quadrillé `$$\begin{array}{|c|…` devient un vrai tableau. Pas de phrase dans `\text{…}` : elle ne passe pas à la ligne sur un téléphone. Tests : `test_formules_lignes.js`, `test_tableaux.js`, `test_audit_renderer.js`.
- Contenus originaux, sans reprise ni mention de sites tiers.
- Exercices en plein écran : classe `exo-focus` sur `<body>` (`setExerciseFocus`, `js/app/training.js`), doublée du plein écran du navigateur sauf sur iPad et iPhone.
- Scratch seul au collège, Python au lycée. Pas de QCM dans les DS.
- Factorisation toujours complète (`answerType` `factorisation`). Cos, sin et tan en fraction exacte ; seuls les longueurs et les angles s'arrondissent.
- Paliers à 6/8 ou 7/8 avec indice ; Grand Maître sans erreur ni indice.
- Politique de sécurité stricte (`scripts/csp.js`) : ni `eval`, ni attribut `on*=` (utiliser `data-click` et `data-args`), ni script en ligne exécutable.

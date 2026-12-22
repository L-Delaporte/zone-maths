// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateG4(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    const f = (x, d = 6) => this._h3b_f(x, d);
    const H2F = "Rappel : aire d'une sphère de rayon $R$ : $\\mathcal{A} = 4\\pi R^2$ ; volume d'une boule de rayon $R$ : $\\mathcal{V} = \\frac{4}{3}\\pi R^3$.";
    const H2S = "Rappel : quand un plan coupe une sphère de centre $O$ et de rayon $R$, à la distance $OH$ du centre, la section est un cercle de centre $H$ ; pour tout point $M$ de ce cercle, le triangle $OHM$ est rectangle en $H$.";
    const H2G = "Rappel : la latitude se mesure de 0° à 90° vers le Nord ou le Sud à partir de l'équateur ; la longitude de 0° à 180° vers l'Est ou l'Ouest à partir du méridien de Greenwich. On écrit (latitude ; longitude).";
    const geo = (la, lo) => `(${Math.abs(la)}° ${la >= 0 ? 'N' : 'S'} ; ${Math.abs(lo)}° ${lo >= 0 ? 'E' : 'O'})`;
    const aireSph = () => {
      const D = Math.random() < 0.4; const R = this.randInt(2, 12); const n = 4 * R * R;
      return this._h3b_mk({
        title: "Aire d'une sphère (valeur exacte)",
        statement: `Une sphère a ${D ? `un diamètre de $${2 * R}\\text{ cm}$` : `un rayon de $${R}\\text{ cm}$`}. On rappelle que l'aire d'une sphère de rayon $R$ est $4\\pi R^2$.\n**Son aire s'écrit $n\\pi\\text{ cm}^2$. Donner le nombre $n$.**`,
        answer: String(n),
        hint1: D ? "La formule utilise le rayon : commence par le déduire du diamètre." : "Remplace $R$ par sa valeur dans la formule ; ne remplace pas $\\pi$ par une valeur approchée.",
        hint2: `Ici $R = ${R}$ : calcule $R^2$, puis multiplie par $4$ ; garde $\\pi$ sans le remplacer.`,
        solution: `${D ? `Le rayon est la moitié du diamètre : $R = ${R}\\text{ cm}$.\n` : ''}$$\\mathcal{A} = 4\\pi R^2 = 4 \\times \\pi \\times ${R}^2 = ${n}\\pi$$\nL'aire vaut $${n}\\pi\\text{ cm}^2$, donc $n = ${n}$.`,
        _v: { k: 'G4.aireSph', R }
      });
    };
    const volBoule = (hard) => () => {
      const R = hard ? this.randChoice([2, 4, 5, 7, 8, 10]) : this.randChoice([3, 6, 9, 12, 15]);
      const D = hard && Math.random() < 0.6;
      const num = 4 * R ** 3; const ans = this.fracAnswer(num, 3);
      return this._h3b_mk({
        title: hard ? "Volume d'une boule (valeur exacte fractionnaire)" : "Volume d'une boule (valeur exacte)",
        statement: `Une boule a ${D ? `un diamètre de $${2 * R}\\text{ cm}$` : `un rayon de $${R}\\text{ cm}$`}.\n**Son volume s'écrit $n\\pi\\text{ cm}^3$. Donner le nombre $n$${hard ? ' (sous forme de fraction irréductible si nécessaire)' : ''}.**`,
        answer: ans,
        hint1: `${D ? 'Calcule d\'abord le rayon. ' : ''}Calcule le cube du rayon, puis multiplie par $\\frac{4}{3}$ ; garde $\\pi$ tel quel.`,
        hint2: H2F.split(' ; ')[1].replace(/^v/, 'Rappel : v'),
        solution: `${D ? `Le rayon vaut $R = ${R}\\text{ cm}$.\n` : ''}$$\\mathcal{V} = \\frac{4}{3}\\pi R^3 = \\frac{4}{3} \\times \\pi \\times ${R}^3 = \\frac{4 \\times ${R ** 3}}{3}\\pi = ${num % 3 === 0 ? num / 3 : `\\frac{${num}}{3}`}\\pi$$\nDonc $n = ${num % 3 === 0 ? num / 3 : `\\frac{${num}}{3}`}$.`,
        _v: { k: 'G4.volBoule', R }
      });
    };
    const vocab = () => {
      const d = f(this.randChoice([2, 3, 4, 5, 6, 7, 8, 10, 12, 1.5, 2.5])); const O = this.randChoice(['O', 'A', 'I', 'K']);
      const items = {
        sphObj: [`${this.randChoice(["L'enveloppe d'une balle de ping-pong", "La surface d'un ballon de baudruche gonflé", "La paroi d'une bulle de savon", 'La surface de la Terre (modélisée)'])} (on ne s'intéresse qu'à la surface) est un modèle de`, 'une sphère'],
        bouleObj: [`${this.randChoice(['Une bille en acier, pleine,', 'Un boulet de canon, plein,', 'Une boule de glace', 'Une orange (avec sa pulpe)'])} est un modèle de`, 'une boule'],
        secS: ["La section d'une sphère par un plan qui la coupe (sans lui être tangent) est", 'un cercle'],
        secB: ["La section d'une boule par un plan qui la coupe (sans lui être tangent) est", 'un disque'],
        espEx: [`L'ensemble des points de l'espace situés à exactement $${d}\\text{ cm}$ d'un point $${O}$ est`, 'une sphère'],
        espLe: [`L'ensemble des points de l'espace situés à $${d}\\text{ cm}$ ou moins d'un point $${O}$ est`, 'une boule'],
        planEx: [`Dans un plan, l'ensemble des points situés à exactement $${d}\\text{ cm}$ d'un point $${O}$ est`, 'un cercle'],
        planLe: [`Dans un plan, l'ensemble des points situés à $${d}\\text{ cm}$ ou moins d'un point $${O}$ est`, 'un disque']
      };
      const i = this.randChoice(Object.keys(items)); const [st, good] = items[i];
      return this._h3b_mk({
        title: 'Sphère ou boule ? Cercle ou disque ?', type: 'mcq',
        statement: `**Compléter :** ${st} …`,
        options: [good, ...['une sphère', 'une boule', 'un cercle', 'un disque'].filter(o => o !== good)],
        hint1: "Demande-toi s'il s'agit d'un objet de l'espace ou d'une figure plane, puis s'il est « creux » (une surface ou une ligne) ou « plein ».",
        hint2: "Rappel : la sphère (surface) et la boule (solide plein) sont dans l'espace ; le cercle (ligne) et le disque (surface pleine) sont dans un plan. Un plan coupe une sphère selon un cercle et une boule selon un disque.",
        solution: `${st} **${good}**.\nSphère = surface « creuse » de l'espace ; boule = solide plein ; cercle = ligne d'un plan ; disque = surface plane pleine délimitée par un cercle.`,
        _v: { k: 'G4.vocab', i }
      });
    };
    const lireGeo = () => {
      let la, lo; do { la = this.randChoice([-60, -30, 30, 60]); lo = this.randChoice([-150, -120, -90, -60, -30, 30, 60, 90, 120, 150]); } while (Math.abs(la) === Math.abs(lo));
      const good = geo(la, lo);
      const opts = [good, geo(-la, lo), geo(la, -lo), `(${Math.abs(lo)}° ${la >= 0 ? 'N' : 'S'} ; ${Math.abs(la)}° ${lo >= 0 ? 'E' : 'O'})`];
      return this._h3b_mk({
        title: 'Lire la latitude et la longitude', type: 'mcq',
        statement: `${this._h3b_figPlani(la, lo)}Sur ce planisphère, les parallèles et les méridiens sont tracés tous les 30°.\n**Quelles sont les coordonnées géographiques du point $M$ ?**`,
        options: opts,
        hint1: "Repère d'abord la position de $M$ par rapport à l'équateur (Nord ou Sud ?), puis par rapport au méridien de Greenwich (Est ou Ouest ?).",
        hint2: H2G,
        solution: `$M$ est ${la > 0 ? 'au-dessus' : 'au-dessous'} de l'équateur, sur le parallèle ${Math.abs(la)}° ${la > 0 ? 'Nord' : 'Sud'} : sa latitude est ${Math.abs(la)}° ${la > 0 ? 'N' : 'S'}.\n$M$ est ${lo > 0 ? 'à droite (Est)' : 'à gauche (Ouest)'} du méridien de Greenwich, sur le méridien ${Math.abs(lo)}° : sa longitude est ${Math.abs(lo)}° ${lo > 0 ? 'E' : 'O'}.\nCoordonnées : ${good}.`,
        _v: { k: 'G4.lireGeo', la, lo }
      });
    };
    const arrondi = () => {
      const mode = this.randChoice(['aire', 'vol']); const R = this.randChoice([2.5, 3.5, 4, 4.5, 6, 7, 1.5, 8]);
      const v = mode === 'aire' ? 4 * Math.PI * R * R : 4 / 3 * Math.PI * R ** 3;
      if (this._h3b_edge(v, 0)) return arrondi();
      return this._h3b_mk({
        title: mode === 'aire' ? "Aire d'une sphère (valeur arrondie)" : "Volume d'une boule (valeur arrondie)",
        statement: `${mode === 'aire' ? 'Une sphère' : 'Une boule'} a un rayon de $${f(R)}\\text{ cm}$.${mode === 'aire' ? " On rappelle que l'aire d'une sphère de rayon $R$ est $4\\pi R^2$." : ''}\n**Calculer ${mode === 'aire' ? 'son aire, en $\\text{cm}^2$' : 'son volume, en $\\text{cm}^3$'}, arrondi${mode === 'aire' ? 'e' : ''} à l'unité.**`,
        answer: String(Math.round(v)),
        hint1: mode === 'aire' ? "Applique la formule de l'aire avec le carré du rayon, puis utilise la touche $\\pi$ de la calculatrice." : "Applique la formule du volume avec le cube du rayon, puis utilise la touche $\\pi$ de la calculatrice.",
        hint2: mode === 'aire' ? `Ici $\\mathcal{A} = 4 \\times \\pi \\times ${f(R)}^2$ : tape ce calcul à la calculatrice, puis arrondis.` : H2F.split(' ; ')[1].replace(/^v/, 'Rappel : v'),
        solution: mode === 'aire' ? `$$\\mathcal{A} = 4\\pi R^2 = 4 \\times \\pi \\times ${f(R)}^2 = ${f(4 * R * R)}\\pi \\approx ${Math.round(v)}$$\nL'aire est d'environ $${Math.round(v)}\\text{ cm}^2$.` : `$$\\mathcal{V} = \\frac{4}{3}\\pi R^3 = \\frac{4}{3} \\times \\pi \\times ${f(R)}^3 \\approx ${Math.round(v)}$$\nLe volume est d'environ $${Math.round(v)}\\text{ cm}^3$.`,
        _v: { k: 'G4.arrondi', mode, R }
      });
    };
    const sectionR = () => {
      const tr = this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]); const sw = Math.random() < 0.5;
      const d = sw ? tr[0] : tr[1], r = sw ? tr[1] : tr[0], R = tr[2];
      return this._h3b_mk({
        title: "Section d'une sphère : rayon du cercle",
        statement: `${this._h3b_figSphere({ OM: `R = ${R} cm`, OH: `${d} cm`, HM: '? cm' })}Une sphère de centre $O$ et de rayon $${R}\\text{ cm}$ est coupée par un plan situé à $${d}\\text{ cm}$ du centre : $OH = ${d}\\text{ cm}$. La section est un cercle de centre $H$ ; $M$ est un point de ce cercle.\n**Calculer le rayon $HM$ du cercle de section, en cm.**`,
        answer: String(r),
        hint1: "Le triangle $OHM$ est rectangle en $H$ ; son hypoténuse est un rayon de la sphère.",
        hint2: H2S,
        solution: `Le triangle $OHM$ est rectangle en $H$ et $OM = ${R}\\text{ cm}$ (rayon de la sphère). D'après le théorème de Pythagore :\n$$HM^2 = OM^2 - OH^2 = ${R}^2 - ${d}^2 = ${R * R} - ${d * d} = ${r * r}$$\n$$HM = \\sqrt{${r * r}} = ${r}$$\nLe cercle de section a un rayon de $${r}\\text{ cm}$.`,
        _v: { k: 'G4.sectionR', R, d }
      });
    };
    const latDiff = () => {
      const l1 = this.randInt(5, 70); const south = Math.random() < 0.6; const l2 = south ? -this.randInt(5, 60) : this.randInt(5, 70, [l1]);
      const lo = this.randInt(1, 170) * (Math.random() < 0.5 ? 1 : -1);
      const dlt = Math.abs(l1 - l2);
      if ([90, 100, 180].includes(dlt)) return latDiff();
      const lof = `${Math.abs(lo)}° ${lo > 0 ? 'E' : 'O'}`;
      return this._h3b_mk({
        title: 'Repérage terrestre : écart de latitude',
        statement: `Deux villes sont situées sur le même méridien : $A$ a pour coordonnées (${l1}° N ; ${lof}) et $B$ a pour coordonnées (${Math.abs(l2)}° ${l2 > 0 ? 'N' : 'S'} ; ${lof}).\n**Quel est l'écart de latitude entre ces deux villes, en degrés ?**`,
        answer: String(dlt),
        hint1: south ? "Les deux villes sont de part et d'autre de l'équateur : les deux angles s'ajoutent." : "Les deux villes sont dans le même hémisphère : on calcule la différence des latitudes.",
        hint2: H2G,
        solution: south ? `$A$ est à ${l1}° au nord de l'équateur et $B$ à ${-l2}° au sud : l'écart est $${l1} + ${-l2} = ${dlt}$ degrés.` : `$A$ et $B$ sont toutes deux dans l'hémisphère Nord : l'écart est $${Math.max(l1, l2)} - ${Math.min(l1, l2)} = ${dlt}$ degrés.`,
        _v: { k: 'G4.latDiff', l1, l2 }
      });
    };
    const sectionAire = () => {
      const tr = this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [7, 24, 25]]); const sw = Math.random() < 0.5;
      const d = sw ? tr[0] : tr[1], r = sw ? tr[1] : tr[0], R = tr[2];
      return this._h3b_mk({
        title: "Section d'une boule : aire du disque",
        statement: `${this._h3b_figSphere({ OM: `${R} cm`, OH: `${d} cm` })}Une boule de centre $O$ et de rayon $${R}\\text{ cm}$ est coupée par un plan situé à $${d}\\text{ cm}$ du centre. La section est un disque de centre $H$ ($OH = ${d}\\text{ cm}$).\n**L'aire de cette section s'écrit $n\\pi\\text{ cm}^2$ : donner $n$.**`,
        answer: String(r * r),
        hint1: "Il faut le rayon $HM$ du disque (triangle $OHM$ rectangle en $H$) ; l'aire d'un disque s'exprime avec le carré de son rayon.",
        hint2: H2S + " Aire d'un disque de rayon $r$ : $\\pi r^2$.",
        solution: `Étape 1 : $OHM$ est rectangle en $H$ ; d'après le théorème de Pythagore, $HM^2 = OM^2 - OH^2 = ${R}^2 - ${d}^2 = ${R * R} - ${d * d} = ${r * r}$.\nÉtape 2 : aire du disque $= \\pi \\times HM^2 = ${r * r}\\pi$.\nDonc $n = ${r * r}$.`,
        _v: { k: 'G4.sectionAire', R, d }
      });
    };
    const sectionDist = () => {
      const tr = this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [20, 21, 29]]); const sw = Math.random() < 0.5;
      const d = sw ? tr[0] : tr[1], r = sw ? tr[1] : tr[0], R = tr[2];
      return this._h3b_mk({
        title: "Section d'une sphère : distance du plan au centre",
        statement: `${this._h3b_figSphere({ OM: `${R} cm`, HM: `${r} cm`, OH: '? cm' })}Une sphère de centre $O$ et de rayon $${R}\\text{ cm}$ est coupée par un plan selon un cercle de centre $H$ et de rayon $${r}\\text{ cm}$ ($M$ est un point de ce cercle).\n**À quelle distance $OH$ du centre se trouve le plan, en cm ?**`,
        answer: String(d),
        hint1: "Dans le triangle $OHM$ rectangle en $H$, tu connais l'hypoténuse et un côté de l'angle droit.",
        hint2: H2S,
        solution: `Le triangle $OHM$ est rectangle en $H$ avec $OM = ${R}$ et $HM = ${r}$. D'après le théorème de Pythagore :\n$$OH^2 = OM^2 - HM^2 = ${R}^2 - ${r}^2 = ${R * R} - ${r * r} = ${d * d}$$\nDonc $OH = ${d}\\text{ cm}$.`,
        _v: { k: 'G4.sectionDist', R, r }
      });
    };
    const litres = () => {
      const D = this.randChoice([20, 24, 30, 36, 40, 50, 60]); const R = D / 2;
      const Vc = 4 / 3 * Math.PI * R ** 3; const L = Vc / 1000;
      if (this._h3b_edge(L, 1)) return litres();
      const obj = this.randChoice(['un aquarium sphérique', 'une boule à neige géante', 'un ballon de baudruche gonflé']);
      return this._h3b_mk({
        title: 'Volume d\'une boule en litres',
        statement: `On modélise ${obj} par une boule de diamètre $${D}\\text{ cm}$.\n**Quel est son volume, en litres, arrondi au dixième ?** (rappel : $1\\text{ L} = 1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$)`,
        answer: this._h3b_num(L, 1),
        hint1: "Commence par le rayon, calcule le volume en $\\text{cm}^3$, puis convertis en litres.",
        hint2: H2F.split(' ; ')[1].replace(/^v/, 'Rappel : v'),
        solution: `Étape 1 : rayon $R = ${R}\\text{ cm}$.\nÉtape 2 : $\\mathcal{V} = \\frac{4}{3} \\times \\pi \\times ${R}^3 \\approx ${f(+Vc.toFixed(1))}\\text{ cm}^3$.\nÉtape 3 : on divise par $1\\,000$ : $\\mathcal{V} \\approx ${f(+L.toFixed(1))}\\text{ L}$.`,
        _v: { k: 'G4.litres', D }
      });
    };
    const ratioR = () => {
      const [R1, R2] = this.randChoice([[2, 6], [3, 9], [4, 6], [6, 9], [5, 10], [10, 5], [8, 4], [6, 3], [4, 10], [10, 4], [8, 12], [4, 2], [2, 8], [5, 15], [10, 25]]);
      const k = R2 / R1; const what = this.randChoice(['aire', 'vol']);
      const m = what === 'aire' ? k * k : k ** 3;
      const entier = Number.isInteger(+m.toFixed(6));
      return this._h3b_mk({
        title: 'Effet du rayon sur l\'aire ou le volume',
        statement: `Le rayon d'une ${what === 'aire' ? 'sphère' : 'boule'} passe de $${R1}\\text{ cm}$ à $${R2}\\text{ cm}$.${what === 'aire' ? " On rappelle que l'aire d'une sphère de rayon $R$ est $4\\pi R^2$." : ''}\n**Par quel nombre ${what === 'aire' ? 'son aire est-elle multipliée' : 'son volume est-il multiplié'} ?**${entier ? '' : ' (réponse sous forme décimale)'}`,
        answer: this._h3b_num(m, 6),
        hint1: `Cherche d'abord le nombre $k$ par lequel le rayon est multiplié (nouveau rayon divisé par ancien rayon). Dans la formule ${what === 'aire' ? "de l'aire, le rayon apparaît au carré" : 'du volume, le rayon apparaît au cube'}.`,
        hint2: "Rappel : quand les longueurs sont multipliées par $k$, les aires sont multipliées par $k^2$ et les volumes par $k^3$.",
        solution: `Le rayon est multiplié par $k = \\frac{${R2}}{${R1}} = ${f(k)}$ ; ${what === 'aire' ? `l'aire $4\\pi R^2$ est multipliée par $${f(k)}^2 = ${f(m)}$` : `le volume $\\frac{4}{3}\\pi R^3$ est multiplié par $${f(k)}^3 = ${f(m)}$`}.`,
        _v: { k: 'G4.ratioR', kk: k, what }
      });
    };
    const antipode = () => {
      const la = this.randChoice([10, 20, 30, 40, 45, 50, 60]) * (Math.random() < 0.5 ? 1 : -1);
      const lo = this.randChoice([10, 20, 30, 40, 50, 60, 70, 100, 120, 135, 150]) * (Math.random() < 0.5 ? 1 : -1);
      const alo = (180 - Math.abs(lo)) * (lo > 0 ? -1 : 1);
      const good = geo(-la, alo);
      const opts = [good, geo(-la, lo), geo(la, alo), geo(-la, -lo)];
      return this._h3b_mk({
        title: 'Défi : le point diamétralement opposé', type: 'mcq',
        statement: `Le point $P$ de la surface terrestre a pour coordonnées ${geo(la, lo)}. On perce la Terre en ligne droite en passant par son centre $O$ : on ressort au point $Q$ diamétralement opposé à $P$.\n**Quelles sont les coordonnées de $Q$ ?**`,
        options: opts,
        hint1: "Le centre $O$ est le milieu de $[PQ]$ : $Q$ est dans l'autre hémisphère (latitude) et sur le demi-méridien « en face » (les deux longitudes totalisent un demi-tour).",
        hint2: H2G,
        solution: `Par la symétrie de centre $O$ : la latitude garde la même mesure mais change d'hémisphère : ${Math.abs(la)}° ${la > 0 ? 'S' : 'N'}.\nLe méridien de $Q$ est le prolongement de celui de $P$ de l'autre côté de l'axe des pôles : $180 - ${Math.abs(lo)} = ${180 - Math.abs(lo)}$, côté ${lo > 0 ? 'Ouest' : 'Est'}.\nDonc $Q$ ${good}.`,
        _v: { k: 'G4.antipode', la, lo }
      });
    };
    const composite = () => {
      const R = this.randChoice([3, 6, 9]); const h = this.randChoice([5, 8, 10, 12, 15, 20]);
      const n = R * R * h + 2 * R ** 3 / 3;
      return this._h3b_mk({
        title: 'Problème type brevet : volume d\'un solide composé',
        statement: `Un silo à grain est formé d'un cylindre de rayon $${R}\\text{ m}$ et de hauteur $${h}\\text{ m}$, surmonté d'une demi-boule de même rayon.\n**Son volume total s'écrit $n\\pi\\text{ m}^3$ : donner $n$.**`,
        answer: String(n),
        hint1: "Additionne le volume du cylindre et le volume de la demi-boule (la moitié du volume de la boule entière), en gardant $\\pi$ en facteur.",
        hint2: "Rappels : volume d'un cylindre $\\pi R^2 h$ ; " + H2F.split(' ; ')[1] + '.',
        solution: `Étape 1 : cylindre : $\\pi \\times ${R}^2 \\times ${h} = ${R * R * h}\\pi$.\nÉtape 2 : demi-boule : $\\frac{1}{2} \\times \\frac{4}{3} \\times \\pi \\times ${R}^3 = ${2 * R ** 3 / 3}\\pi$.\nÉtape 3 : total : $${R * R * h}\\pi + ${2 * R ** 3 / 3}\\pi = ${n}\\pi$.\nDonc $n = ${n}$.`,
        _v: { k: 'G4.composite', R, h }
      });
    };
    const meridien = () => {
      const C = 40000; const d9 = this.randChoice([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18]) * 9; const back = Math.random() < 0.4;
      const dist = C * d9 / 360;
      return this._h3b_mk({
        title: back ? "Problème type brevet : écart de latitude d'après une distance" : 'Problème type brevet : distance le long d\'un méridien',
        statement: back
          ? `On modélise la Terre par une boule ; un méridien complet (grand cercle passant par les pôles) mesure $40\\,000\\text{ km}$. Deux villes du même méridien sont distantes de $${this.formatThousands(dist)}\\text{ km}$ le long de ce méridien.\n**Quel est leur écart de latitude, en degrés ?**`
          : `On modélise la Terre par une boule ; un méridien complet (grand cercle passant par les pôles) mesure $40\\,000\\text{ km}$. Deux villes sont situées sur le même méridien, avec un écart de latitude de $${d9}^\\circ$.\n**Quelle distance, en km, les sépare le long de ce méridien ?**`,
        answer: String(back ? d9 : dist),
        hint1: "La longueur d'un arc de cercle est proportionnelle à l'angle au centre : un tour complet correspond à $360^\\circ$.",
        hint2: H2G,
        solution: back
          ? `Proportionnalité : $40\\,000\\text{ km} \\leftrightarrow 360^\\circ$. Écart $= \\frac{${this.formatThousands(dist)} \\times 360}{40\\,000} = ${d9}$ degrés.`
          : `Proportionnalité : $360^\\circ \\leftrightarrow 40\\,000\\text{ km}$. Distance $= \\frac{${d9}}{360} \\times 40\\,000 = ${this.formatThousands(dist)}$ km.`,
        _v: { k: 'G4.meridien', d9, back }
      });
    };
    const tube = () => {
      const n = this.randChoice([2, 3, 4]); const D = this.randChoice([4, 5, 6, 6.5, 7]); const R = D / 2;
      const Vcyl = Math.PI * R * R * n * D, Vb = n * 4 / 3 * Math.PI * R ** 3; const air = Vcyl - Vb;
      if (this._h3b_edge(air, 0)) return tube();
      return this._h3b_mk({
        title: 'Problème type brevet : balles dans un tube',
        statement: `Un tube cylindrique contient exactement ${n} balles de diamètre $${f(D)}\\text{ cm}$ empilées : le diamètre intérieur du tube est égal à celui des balles et sa hauteur vaut ${n} diamètres.\n**Quel est le volume d'air restant dans le tube, en $\\text{cm}^3$, arrondi à l'unité ?**`,
        answer: String(Math.round(air)),
        hint1: "Calcule le volume intérieur du tube (rayon et hauteur à déduire du diamètre des balles), puis soustrais le volume total des balles.",
        hint2: "Rappels : volume d'un cylindre $\\pi R^2 h$ ; " + H2F.split(' ; ')[1] + '.',
        solution: `Étape 1 : rayon $R = ${f(R)}\\text{ cm}$, hauteur du tube $h = ${n} \\times ${f(D)} = ${f(n * D)}\\text{ cm}$ ; $\\mathcal{V}_{\\text{tube}} = \\pi \\times ${f(R)}^2 \\times ${f(n * D)} \\approx ${f(+Vcyl.toFixed(2))}\\text{ cm}^3$.\nÉtape 2 : $\\mathcal{V}_{\\text{balles}} = ${n} \\times \\frac{4}{3} \\times \\pi \\times ${f(R)}^3 \\approx ${f(+Vb.toFixed(2))}\\text{ cm}^3$.\nÉtape 3 : air $\\approx ${f(+Vcyl.toFixed(2))} - ${f(+Vb.toFixed(2))} \\approx ${Math.round(air)}\\text{ cm}^3$.`,
        _v: { k: 'G4.tube', n, D }
      });
    };
    const dome = () => {
      const R = this.randChoice([3, 4, 5, 6, 8]); const c = this.randChoice([10, 12, 15, 20, 25]);
      const S = 2 * Math.PI * R * R; const pots = Math.ceil(S / c);
      if (Math.abs(S / c - Math.round(S / c)) < 0.02) return dome();
      return this._h3b_mk({
        title: "Problème type brevet : peindre un dôme",
        statement: `Le toit d'un observatoire est une demi-sphère de rayon $${R}\\text{ m}$. On veut peindre sa surface extérieure. Un pot de peinture permet de couvrir $${c}\\text{ m}^2$. On rappelle que l'aire d'une sphère de rayon $R$ est $4\\pi R^2$.\n**Combien de pots faut-il acheter au minimum ?**`,
        answer: String(pots),
        hint1: "La surface à peindre est la moitié de l'aire d'une sphère ; divise-la par la surface couverte par un pot, puis réfléchis à l'arrondi (on ne peut acheter que des pots entiers).",
        hint2: `La surface à peindre vaut $\\frac{1}{2} \\times 4\\pi \\times ${R}^2$, soit $2\\pi \\times ${R}^2$.`,
        solution: `Étape 1 : surface $= \\frac{1}{2} \\times 4\\pi R^2 = 2 \\times \\pi \\times ${R}^2 \\approx ${f(+S.toFixed(2))}\\text{ m}^2$.\nÉtape 2 : $\\frac{${f(+S.toFixed(2))}}{${c}} \\approx ${f(+(S / c).toFixed(2))}$.\nÉtape 3 : il faut un nombre entier de pots, arrondi à l'unité **supérieure** : ${pots} pots.`,
        _v: { k: 'G4.dome', R, c }
      });
    };
    const parallele = () => {
      const la = this.randChoice([20, 30, 40, 45, 50, 60, 70]); const R = 6400;
      const L = 2 * Math.PI * R * Math.cos(la * Math.PI / 180);
      if (this._h3b_edge(L / 100, 0)) return parallele();
      const Lr = Math.round(L / 100) * 100;
      return this._h3b_mk({
        title: 'Défi : longueur d\'un parallèle terrestre',
        statement: `On modélise la Terre par une sphère de centre $O$ et de rayon $6\\,400\\text{ km}$. Le parallèle de latitude ${la}° N est un cercle dont le centre est sur l'axe des pôles ; son rayon $r$ vérifie $r = 6\\,400 \\times \\cos(${la}^\\circ)$ (triangle rectangle formé par le centre de la Terre, le centre du parallèle et un point du parallèle).\n**Calculer la longueur de ce parallèle, en km, arrondie à la centaine.**`,
        answer: String(Lr),
        hint1: "Calcule d'abord le rayon $r$ du parallèle à la calculatrice (mode degrés), puis le périmètre de ce cercle.",
        hint2: "Rappel : périmètre d'un cercle de rayon $r$ : $2\\pi r$. " + H2G.replace('Rappel : ', ''),
        solution: `Étape 1 : $r = 6\\,400 \\times \\cos(${la}^\\circ) \\approx ${f(+(R * Math.cos(la * Math.PI / 180)).toFixed(1))}\\text{ km}$.\nÉtape 2 : longueur $= 2\\pi r \\approx ${this.formatThousands(Math.round(L))}\\text{ km}$.\nArrondi à la centaine : $${this.formatThousands(Lr)}\\text{ km}$.`,
        _v: { k: 'G4.parallele', la }
      });
    };
    const fam = {
      1: [aireSph, volBoule(false), vocab, lireGeo],
      2: [volBoule(true), arrondi, sectionR, latDiff, lireGeo],
      3: [sectionAire, sectionDist, litres, ratioR, antipode],
      4: [composite, meridien, tube, dome, parallele]
    };
    const q = this._h3b_pick(fam[t]);
    q.chapterId = 'G4'; q.tier = t;
    return q;
  },
_h3b_figPlani(lat, lon, label = 'M') {
    const W = 320, H = 196, x0 = 44, y0 = 14, w = 260, h = 150;
    const X = lo => x0 + (lo + 180) / 360 * w, Y = la => y0 + (90 - la) / 180 * h;
    let s = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="rgba(59, 130, 246, 0.06)" stroke="#94a3b8" stroke-width="1" />`;
    for (let lo = -150; lo <= 150; lo += 30) s += this._h3b_ln({ x: X(lo), y: Y(90) }, { x: X(lo), y: Y(-90) }, { c: lo === 0 ? '#e11d48' : '#cbd5e1', w: lo === 0 ? 1.8 : 0.8 });
    for (let la = -60; la <= 60; la += 30) s += this._h3b_ln({ x: X(-180), y: Y(la) }, { x: X(180), y: Y(la) }, { c: la === 0 ? 'var(--primary, #2563eb)' : '#cbd5e1', w: la === 0 ? 1.8 : 0.8 });
    for (const la of [60, 30, 0, -30, -60]) s += this._h3b_tx(x0 - 4, Y(la) + 4, la === 0 ? '0°' : `${Math.abs(la)}° ${la > 0 ? 'N' : 'S'}`, { a: 'end', fs: 10, fw: 600, c: '#64748b' });
    for (const lo of [-120, -60, 0, 60, 120]) s += this._h3b_tx(X(lo), y0 + h + 14, lo === 0 ? '0°' : `${Math.abs(lo)}° ${lo > 0 ? 'E' : 'O'}`, { fs: 10, fw: 600, c: '#64748b' });
    s += this._h3b_tx(X(0) + 4, y0 + 10, 'Greenwich', { a: 'start', fs: 10, c: '#e11d48' }) + this._h3b_tx(X(-180) + 4, Y(0) - 4, 'Équateur', { a: 'start', fs: 10, c: 'var(--primary, #2563eb)' });
    if (lat !== null) { const p = { x: X(lon), y: Y(lat) }; s += this._h3b_dot(p, { c: '#0f172a', r: 4 }) + this._h3b_tx(p.x + 7, p.y - 6, label, { a: 'start', fs: 13 }); }
    return this._h3b_svg(W, H, s, 320);
  },
_h3b_figSphere(lab) {
    const c = { x: 150, y: 112 }, R = 82, d = 40, r = Math.sqrt(R * R - d * d);
    const Hp = { x: c.x, y: c.y - d }, M = { x: c.x + r, y: c.y - d };
    let s = `<circle cx="${c.x}" cy="${c.y}" r="${R}" fill="rgba(59, 130, 246, 0.06)" stroke="var(--text-main, #334155)" stroke-width="2" />`;
    s += `<ellipse cx="${c.x}" cy="${c.y}" rx="${R}" ry="16" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3" />`;
    s += `<ellipse cx="${Hp.x}" cy="${Hp.y}" rx="${Math.round(r)}" ry="12" fill="rgba(225, 29, 72, 0.08)" stroke="#e11d48" stroke-width="1.8" />`;
    s += this._h3b_ln(c, Hp, { dash: '4,3', c: 'var(--primary, #2563eb)', w: 1.6 }) + this._h3b_ln(Hp, M, { c: '#e11d48', w: 1.8 }) + this._h3b_ln(c, M, { c: 'var(--primary, #2563eb)', w: 1.6 });
    s += this._h3b_ra(Hp, M, c, 9);
    s += this._h3b_dot(c, { c: '#0f172a' }) + this._h3b_dot(Hp, { c: '#0f172a' }) + this._h3b_dot(M, { c: '#0f172a' });
    s += this._h3b_tx(c.x - 12, c.y + 6, 'O') + this._h3b_tx(Hp.x - 12, Hp.y - 4, 'H') + this._h3b_tx(M.x + 10, M.y - 4, 'M');
    if (lab.OH) s += this.buildSvgPill(c.x - 30, (c.y + Hp.y) / 2 + 4, lab.OH, lab.OH.startsWith('?'));
    if (lab.HM) s += this.buildSvgPill((Hp.x + M.x) / 2, Hp.y - 22, lab.HM, lab.HM.startsWith('?'));
    if (lab.OM) s += this.buildSvgPill((c.x + M.x) / 2 + 22, (c.y + M.y) / 2 + 14, lab.OM, lab.OM.startsWith('?'));
    return this._h3b_svg(300, 210, s, 280);
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_G4() {
      const r = 3 * rnd(1, 4), k = 4 * r ** 3 / 3;
      return {
        type: 'relations', sujet: 'volume d\'une boule', intro: `Une boule a un diamètre de $${2 * r}$ cm. ${nom()} calcule son volume.`, fausse: 3, v: { r, V: k * Math.PI },
        lignes: [`$r = ${2 * r} \\div 2 = ${r}$`, `$V = \\dfrac{4}{3} \\times \\pi \\times ${r}^3$`, `$V = \\dfrac{4}{3} \\times \\pi \\times ${3 * r}$`, `$V = ${4 * r}\\pi$`],
        pourquoi: `$${r}^3 = ${r} \\times ${r} \\times ${r} = ${r ** 3}$, et non $${r} \\times 3$.`,
        correction: `$V = \\dfrac{4}{3} \\times \\pi \\times ${r ** 3} = ${k}\\pi$ cm³.`,
        demande: 'Le volume exact s\'écrit $k\\pi$ cm³. Combien vaut $k$ ?', reponse: k, cible: `4*${r}^3/3`,
        indice: 'Que veut dire l\'exposant $3$ ?', indice2: 'Calcule le cube du rayon avant de multiplier par $\\frac{4}{3}$.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const exo = (o) => Object.assign({ type: 'exact' }, o);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_G4(tier) {
      const mat = pick([['en acier', 7.8], ['en aluminium', 2.7], ['en cuivre', 8.9], ['en or', 19.3], ['en verre', 2.5], ['en chêne', 0.7]]), V = 10 * rnd(1, 20), m = Math.round(mat[1] * V * 10) / 10;
      if (tier === 1) {
        return exo({
          title: 'Masse volumique : calculer une masse', skill: 'Utiliser une masse volumique', statement: `Un objet plein ${mat[0]} a un volume de $${V}$ cm³. La masse volumique du matériau est $${dec(mat[1])}$ g/cm³. Quelle est la masse de l'objet, en grammes ?`, answer: txt(m),
          hint1: `Que signifie « $${dec(mat[1])}$ g/cm³ » pour $1$ cm³ de matière ?`, hint2: 'La masse est proportionnelle au volume.', solution: `$1$ cm³ pèse $${dec(mat[1])}$ g, donc $${V}$ cm³ pèsent $${V} \\times ${dec(mat[1])} = ${dec(m)}$ g.`
        });
      }
      if (tier === 2) {
        return exo({
          title: 'Masse volumique : retrouver un volume', skill: 'Utiliser une masse volumique', statement: `Un objet plein ${mat[0]} pèse $${dec(m)}$ g. La masse volumique du matériau est $${dec(mat[1])}$ g/cm³. Quel est son volume, en cm³ ?`, answer: String(V),
          hint1: 'Le volume et la masse sont proportionnels.', hint2: `Combien de fois $${dec(mat[1])}$ g y a-t-il dans $${dec(m)}$ g ?`, solution: `$${dec(m)} \\div ${dec(mat[1])} = ${V}$ : le volume est $${V}$ cm³.`
        });
      }
      const r = rnd(2, 9), vol = 4 / 3 * Math.PI * r ** 3, masse = Math.round(vol * mat[1]);
      if (tier === 3) {
        return exo({
          title: 'Masse d\'une boule', skill: 'Utiliser une masse volumique', statement: `Une boule pleine ${mat[0]} a pour rayon $${r}$ cm. La masse volumique du matériau est $${dec(mat[1])}$ g/cm³. Quelle est sa masse, arrondie au gramme ?`, answer: String(masse),
          hint1: 'Calcule d\'abord le volume de la boule, sans l\'arrondir.', hint2: 'Le volume d\'une boule de rayon $r$ est $\\dfrac{4}{3}\\pi r^3$.', solution: `Volume : $\\dfrac{4}{3} \\times \\pi \\times ${r}^3$ cm³, soit environ $${dec(Math.round(vol * 100) / 100)}$ cm³.\n\nMasse : on multiplie la valeur exacte du volume par $${dec(mat[1])}$ et on obtient environ $${masse}$ g.`
        });
      }
      const k = pick([2, 3]);
      return exo({
        title: 'Défi : masses de deux boules du même matériau', skill: 'Raisonner sur une masse volumique', statement: `Une boule pleine pèse $${10 * r}$ g. Une seconde boule pleine, du même matériau, a un rayon $${k}$ fois plus grand. Combien pèse-t-elle, en grammes ?`, answer: String(10 * r * k ** 3),
        hint1: 'Par combien le volume est-il multiplié quand le rayon est multiplié par ce nombre ?', hint2: 'À matériau égal, la masse est proportionnelle au volume.',
        solution: `Le volume d'une boule est $\\dfrac{4}{3}\\pi r^3$. Si le rayon est multiplié par $${k}$, le volume est multiplié par $${k}^3 = ${k ** 3}$, et la masse aussi.\n\n$${10 * r} \\times ${k ** 3} = ${10 * r * k ** 3}$ g.`
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["G4"] = "16bca6";

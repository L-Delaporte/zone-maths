// Fichier généré par scripts/build_chapters.js d'après js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
generate6M4(tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const T = x => this._6tex(x), A = x => this._6ans(x);
      const D = m => this._6mDur(m), Hr = m => this._6mHour(m);
      const mk = (o, sk) => this._6mQ('6M4', t, o, sk);
      if (t === 1) {
        const st = this.randChoice(['tomin', 'tohm', 'tosec']);
        if (st === 'tomin') {
          const h = this.randInt(1, 6), m = this.randInt(0, 59);
          const txt = m === 0 ? `${h} h` : `${h} h ${m} min`;
          return mk({
            title: 'Convertir en minutes',
            statement: `Convertir **${txt}** en minutes.`,
            type: 'exact', answer: String(h * 60 + m), placeholder: 'Ex : 135',
            hint1: 'Convertis d\'abord les heures en minutes, puis ajoute les minutes restantes.',
            hint2: 'Une heure compte soixante minutes.',
            solution: `**Étape 1 :** $${h}\\text{ h} = ${h} \\times 60\\text{ min} = ${h * 60}\\text{ min}$.\n**Étape 2 :** $$${h * 60} + ${m} = ${h * 60 + m}\\text{ min}$$ Donc ${txt} = **${h * 60 + m} min**.`,
            _v: { k: '6M4.tomin', h, m }
          }, 'Convertir');
        }
        if (st === 'tohm') {
          let n;
          do { n = this.randInt(65, 299); } while (n % 60 === 0);
          const correct = D(n);
          const wrong = [];
          if (Math.floor(n / 100) >= 1 && n % 100 < 60) wrong.push(`${Math.floor(n / 100)} h ${n % 100} min`);
          wrong.push(D(n + 60), D(n - 60), D(n + 10), D(n - 10));
          const q = mk({
            title: 'Convertir des minutes en heures et minutes',
            statement: `À quelle durée correspondent **${n} minutes** ?`,
            hint1: '1 h = 60 min : cherche combien de fois 60 « rentre » dans le nombre de minutes.',
            hint2: `Division euclidienne de ${n} par 60.`,
            solution: `$${n} = ${Math.floor(n / 60)} \\times 60 + ${n % 60}$, donc ${n} min = **${correct}**.\n(Attention : une heure ne compte pas 100 minutes !)`,
            _v: { k: '6M4.tohm', n }
          }, 'Convertir');
          return this._6mcq(q, correct, wrong.filter(w => !/^-|^0 /.test(w)));
        }
        const m = this.randInt(1, 9), s = this.randInt(1, 59);
        return mk({
          title: 'Convertir en secondes',
          statement: `Convertir **${m} min ${s} s** en secondes.`,
          type: 'exact', answer: String(m * 60 + s), placeholder: 'Ex : 200',
          hint1: 'Convertis d\'abord les minutes en secondes, puis ajoute les secondes restantes.',
          hint2: '1 min = 60 s.',
          solution: `**Étape 1 :** $${m}\\text{ min} = ${m} \\times 60\\text{ s} = ${m * 60}\\text{ s}$.\n**Étape 2 :** $$${m * 60} + ${s} = ${m * 60 + s}\\text{ s}$$ Donc ${m} min ${s} s = **${m * 60 + s} s**.`,
          _v: { k: '6M4.tosec', m, s }
        }, 'Convertir');
      }
      if (t === 2) {
        const st = this.randChoice(['between', 'end', 'days']);
        if (st === 'between') {
          const s = this.randInt(7 * 12, 18 * 12) * 5;
          const d = this.randInt(4, 60) * 5;
          return mk({
            title: 'Calculer une durée en minutes',
            statement: `Un match commence à **${Hr(s)}** et se termine à **${Hr(s + d)}** le même jour.\n**Combien de minutes a-t-il duré ?**`,
            type: 'exact', answer: String(d), placeholder: 'Ex : 95',
            hint1: 'Passe par une heure « ronde » intermédiaire.',
            hint2: 'Durée = horaire de fin − horaire de début ; une heure compte soixante minutes. Méthode du « saut » : on complète d\'abord jusqu\'à l\'heure ronde.',
            solution: `**Méthode du saut :** de ${Hr(s)} à ${Hr(Math.ceil(s / 60) * 60)} : ${Math.ceil(s / 60) * 60 - s} min` + (s + d > Math.ceil(s / 60) * 60 ? ` ; puis de ${Hr(Math.ceil(s / 60) * 60)} à ${Hr(s + d)} : ${s + d - Math.ceil(s / 60) * 60} min.\nTotal : $${Math.ceil(s / 60) * 60 - s} + ${s + d - Math.ceil(s / 60) * 60} = ${d}$ min.` : '.') + `\nLe match a duré ${D(d)}, soit **${d} min**.`,
            _v: { k: '6M4.between', s, e: s + d }
          }, 'Calculer');
        }
        if (st === 'end') {
          const s = this.randInt(7 * 12, 17 * 12) * 5;
          const d = this.randInt(5, 50) * 5;
          const correct = Hr(s + d);
          const q = mk({
            title: 'Calculer un horaire de fin',
            statement: `Un film dure **${D(d)}**. La séance commence à **${Hr(s)}**.\n**À quelle heure le film se termine-t-il ?**`,
            hint1: 'Ajoute d\'abord les heures, puis les minutes.',
            hint2: 'Si tu obtiens 60 minutes ou plus, convertis 60 min en 1 h.',
            solution: `Horaire de fin = horaire de début + durée.\nOn ajoute ${D(d)} à ${Hr(s)} : cela fait ${Math.floor(s / 60) + Math.floor(d / 60)} h et ${s % 60 + d % 60} min` + (s % 60 + d % 60 >= 60 ? `, or ${s % 60 + d % 60} min = 1 h ${s % 60 + d % 60 - 60} min` : '') + `.\nLe film se termine à **${correct}**.`,
            _v: { k: '6M4.end', s, d }
          }, 'Calculer');
          return this._6mcq(q, correct, [Hr(s + d + 40), Hr(s + d - 60), Hr(s + d + 60), Hr(s + d - 40)]);
        }
        const j = this.randInt(1, 6), h = this.randInt(1, 23);
        return mk({
          title: 'Jours et heures',
          statement: `Convertir **${j} jour${j > 1 ? 's' : ''} et ${h} h** en heures.`,
          type: 'exact', answer: String(24 * j + h), placeholder: 'Ex : 50',
          hint1: 'Convertis d\'abord les jours en heures, puis ajoute les heures restantes.',
          hint2: '1 jour = 24 h.',
          solution: `**Étape 1 :** $${j}\\text{ j} = ${j} \\times 24\\text{ h} = ${24 * j}\\text{ h}$.\n**Étape 2 :** $$${24 * j} + ${h} = ${24 * j + h}\\text{ h}$$ Donc la durée vaut **${24 * j + h} h**.`,
          _v: { k: '6M4.days', j, h }
        }, 'Convertir');
      }
      if (t === 3) {
        const st = this.randChoice(['betweenhm', 'start', 'sum']);
        if (st === 'betweenhm') {
          const s = this.randInt(6 * 12, 14 * 12) * 5 + this.randInt(0, 4);
          let d;
          do { d = this.randInt(70, 420); } while (d % 60 === 0);
          const correct = D(d);
          const q = mk({
            title: 'Durée entre deux horaires',
            statement: `Un train part à **${Hr(s)}** et arrive à **${Hr(s + d)}** le même jour.\n**Quelle est la durée du trajet ?**`,
            hint1: 'Compte d\'abord jusqu\'à l\'heure ronde suivante, puis les heures entières, puis les minutes restantes.',
            hint2: 'Durée = horaire d\'arrivée − horaire de départ ; 1 h = 60 min.',
            solution: `**Étape 1 :** de ${Hr(s)} à ${Hr(Math.ceil(s / 60) * 60)} : ${Math.ceil(s / 60) * 60 - s} min.\n**Étape 2 :** de ${Hr(Math.ceil(s / 60) * 60)} à ${Hr(s + d)} : ${D(s + d - Math.ceil(s / 60) * 60)}.\n**Étape 3 :** en tout ${d} min ; or $${d} = ${Math.floor(d / 60)} \\times 60 + ${d % 60}$.\nLe trajet dure **${correct}**.`,
            _v: { k: '6M4.betweenhm', s, e: s + d }
          }, 'Calculer');
          return this._6mcq(q, correct, [D(d + 40), D(d - 40), D(d + 60), D(d - 60)]);
        }
        if (st === 'start') {
          const e = this.randInt(10 * 12, 20 * 12) * 5;
          const d = this.randInt(14, 80) * 5;
          const correct = Hr(e - d);
          const q = mk({
            title: 'Retrouver un horaire de début',
            statement: `Une randonnée a duré **${D(d)}** et s'est terminée à **${Hr(e)}**.\n**À quelle heure a-t-elle commencé ?**`,
            hint1: 'On remonte le temps : on soustrait la durée à l\'horaire de fin.',
            hint2: 'Soustrais d\'abord les heures, puis les minutes (en « empruntant » 60 min si besoin).',
            solution: `Horaire de début = horaire de fin − durée.\nOn retire ${D(d)} à ${Hr(e)}` + ((e % 60) < (d % 60) ? ` : comme ${e % 60} < ${d % 60}, on « emprunte » 1 h = 60 min, ${Hr(e)} = ${Math.floor(e / 60) - 1} h ${e % 60 + 60} min.` : '.') + `\nLa randonnée a commencé à **${correct}**.`,
            _v: { k: '6M4.start', e, d }
          }, 'Raisonner');
          return this._6mcq(q, correct, [Hr(e - d + 40), Hr(e - d - 40), Hr(e - d + 60), Hr(e + d)]);
        }
        const a = this.randInt(20, 170), b = this.randInt(20, 170);
        const correct = D(a + b);
        const q = mk({
          title: 'Additionner des durées',
          statement: `Pour un devoir, Noé travaille **${D(a)}** le samedi et **${D(b)}** le dimanche.\n**Quelle est la durée totale de travail ?**`,
          hint1: 'Additionne les heures entre elles et les minutes entre elles.',
          hint2: '1 h = 60 min : si le total des minutes atteint 60 ou plus, on convertit 60 min en 1 h.',
          solution: `**Étape 1 :** on convertit en minutes : ${D(a)} = ${a} min et ${D(b)} = ${b} min.\n**Étape 2 :** $${a} + ${b} = ${a + b}$ min.\n**Étape 3 :** $${a + b} = ${Math.floor((a + b) / 60)} \\times 60 + ${(a + b) % 60}$, soit **${correct}**.`,
          _v: { k: '6M4.sum', a, b }
        }, 'Calculer');
        return this._6mcq(q, correct, [D(a + b + 40), D(a + b - 40), D(a + b + 60), D(a + b + 20)]);
      }
      const st = this.randChoice(['hms', 'night', 'dech', 'todec']);
      if (st === 'hms') {
        const h = this.randInt(1, 3), m = this.randInt(1, 59), s = this.randInt(1, 59);
        return mk({
          title: 'Tout en secondes',
          statement: `Un marathonien court pendant **${h} h ${m} min ${s} s**.\n**Combien de secondes cela représente-t-il ?**`,
          type: 'exact', answer: String(h * 3600 + m * 60 + s), placeholder: 'Ex : 4500',
          hint1: 'Convertis séparément les heures et les minutes en secondes, puis additionne le tout.',
          hint2: '1 h = 3 600 s et 1 min = 60 s.',
          solution: `$$${h} \\times 3\\,600 + ${m} \\times 60 + ${s} = ${T(h * 3600)} + ${m * 60} + ${s} = ${T(h * 3600 + m * 60 + s)}\\text{ s}$$`,
          _v: { k: '6M4.hms', h, m, s }
        }, 'Convertir');
      }
      if (st === 'night') {
        const s = this.randInt(20 * 12, 23 * 12 + 11) * 5;
        const d = this.randInt(13, 90) * 5;
        const correct = Hr(s + d) + (s + d >= 1440 ? ' le lendemain' : '');
        const q = mk({
          title: 'Voyage de nuit',
          statement: `Un car de nuit part à **${Hr(s)}** pour un trajet de **${D(d)}**.\n**À quelle heure arrive-t-il ?**`,
          hint1: 'Compte d\'abord le temps qu\'il reste jusqu\'à minuit, puis le temps restant après minuit.',
          hint2: 'Une journée compte 24 h : à minuit, on repasse à 0 h 00 et on change de jour.',
          solution: `**Étape 1 :** de ${Hr(s)} à minuit : ${1440 - s} min.\n` + (s + d >= 1440 ? `**Étape 2 :** il reste $${d} - ${1440 - s} = ${s + d - 1440}$ min de trajet après minuit.\n` : `**Étape 2 :** le trajet (${d} min) se termine avant minuit.\n`) + `L'arrivée est à **${correct}**.`,
          _v: { k: '6M4.night', s, d }
        }, 'Raisonner');
        const alt = (m) => Hr(m) + (m >= 1440 ? ' le lendemain' : '');
        return this._6mcq(q, correct, [alt(s + d + 40), alt(s + d - 40), alt(s + d + 60), `${Math.floor((s + d) / 60)} h ${String((s + d) % 60).padStart(2, '0')}`]);
      }
      if (st === 'dech') {
        const h = this.randInt(0, 4), qt = this.randChoice([1, 2, 3, 1, 2, 3]);
        const tenth = Math.random() < 0.4 ? this.randChoice([1, 2, 3, 4, 6, 7, 8, 9]) : null;
        const frac = tenth !== null ? tenth / 10 : qt / 4;
        const val = this._6r(h + frac);
        const res = this._6r(val * 60);
        return mk({
          title: 'Heures décimales et minutes',
          statement: `Une course dure $${T(val)}\\text{ h}$.\n**Combien de minutes cela fait-il ?** *(Attention : $${T(val)}\\text{ h}$ ne signifie pas « ${h} h ${Math.round(frac * 100)} min » !)*`,
          type: 'exact', answer: A(res), placeholder: 'Ex : 90',
          hint1: '1 h = 60 min : on multiplie le nombre d\'heures par 60.',
          hint2: '1 h = 60 min, donc une durée en heures décimales se convertit en minutes en la multipliant par 60.',
          solution: `$1\\text{ h} = 60\\text{ min}$, donc on multiplie par 60 :\n$$${T(val)} \\times 60 = ${T(res)}\\text{ min}$$\nLa course dure **${T(res)} min**` + (h > 0 ? ` (soit ${h} h ${T(this._6r(frac * 60))} min).` : '.'),
          _v: { k: '6M4.dech', val }
        }, 'Convertir');
      }
      const h = this.randInt(0, 5), m = this.randChoice([6, 12, 15, 18, 24, 30, 36, 42, 45, 48, 54]);
      const res = this._6r(h + m / 60);
      return mk({
        title: 'Écrire une durée en heures décimales',
        statement: `Écrire la durée **${h === 0 ? '' : `${h} h `}${m} min** en heures, sous forme d'un nombre décimal.`,
        type: 'exact', answer: A(res), placeholder: 'Ex : 1,5',
        hint1: 'Convertis d\'abord les minutes en fraction d\'heure, puis écris cette fraction sous forme décimale.',
        hint2: '1 h = 60 min, donc 1 min = $\\frac{1}{60}$ h : un nombre de minutes se convertit en heures en le divisant par 60.',
        solution: `$${m}\\text{ min} = ${m} \\div 60\\text{ h} = ${T(this._6r(m / 60))}\\text{ h}$, donc la durée vaut $${T(res)}\\text{ h}$.`,
        _v: { k: '6M4.todec', h, m }
      }, 'Convertir');
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6M4'];
const REG = G._6X_reg = G._6X_reg || {};
for (const id of IDS6) {
    delete REG[id];
    const orig = G['generate' + id];
    if (typeof orig !== 'function') continue;
    G['generate' + id] = function (tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const s = REG[id] && REG[id][t];
      if (!s || !s.fams.length) return orig.call(this, t, mastery);
      const r = Math.random() * (s.w + s.fams.length);
      if (r >= s.w) {
        const q = s.fams[Math.floor(r - s.w)].call(this, mastery);
        if (q) return q;
      }
      for (let i = 0; i < 40; i++) {
        const q = orig.call(this, t, mastery);
        if (!q || !q._v || !s.drop.has(q._v.k)) return q;
      }
      return s.fams[Math.floor(Math.random() * s.fams.length)].call(this, mastery);
    };
  }
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenerators._6X_add) return;
const G = window.MathsGenerators;
const PRENOMS = ['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan', 'Lina', 'Tom', 'Zoé', 'Malo'];
const Hr = m => G._6mHour(m), D = m => G._6mDur(m);
const hms = s => `${Math.floor(s / 3600)} h ${String(Math.floor(s / 60) % 60).padStart(2, '0')} min ${String(s % 60).padStart(2, '0')} s`;
G._6X_add('6M4', 1, function () {
    const sub = this.randChoice(['s2a', 'm2a', 'm2s', 'a2s']), n = this.randInt(2, 9);
    const d = {
      s2a: { deb: `${n} siècles`, q: 'Combien d\'années cela fait-il ?', ans: n * 100, fin: 'ans', calc: `$1$ siècle $= 100$ ans, donc $${n} \\times 100 = ${this._6tex(n * 100)}$.` },
      m2a: { deb: `${n} millénaires`, q: 'Combien d\'années cela fait-il ?', ans: n * 1000, fin: 'ans', calc: `$1$ millénaire $= 1\\,000$ ans, donc $${n} \\times 1\\,000 = ${this._6tex(n * 1000)}$.` },
      m2s: { deb: `${n} millénaires`, q: 'Combien de siècles cela fait-il ?', ans: n * 10, fin: 'siècles', calc: `$1$ millénaire $= 1\\,000$ ans $= 10$ siècles, donc $${n} \\times 10 = ${n * 10}$.` },
      a2s: { deb: `${n * 100} ans`, q: 'Combien de siècles cela fait-il ?', ans: n, fin: 'siècles', calc: `$1$ siècle $= 100$ ans, donc $${n * 100} \\div 100 = ${n}$.` }
    }[sub];
    return this._6mQ('6M4', 1, {
      title: 'Siècles et millénaires',
      statement: `Une période dure **${d.deb}**.\n**${d.q}**`,
      type: 'exact', answer: String(d.ans), placeholder: 'Ex : 300',
      hint1: 'Souviens-toi de la durée d\'un siècle et de celle d\'un millénaire.',
      hint2: '1 siècle = 100 ans ; 1 millénaire = 1 000 ans.',
      solution: `${d.calc}\nLa période dure **${this._6txt(d.ans)} ${d.fin}**.`,
      _v: { k: '6M4.siecle', sub, n }
    }, 'Calculer');
  });
G._6X_origWeight('6M4', 1, 3);
G._6X_add('6M4', 1, function () {
    const h = this.randInt(7, 18), m1 = this.randInt(0, 40), m2 = this.randInt(m1 + 5, 59);
    const s = h * 60 + m1, e = h * 60 + m2;
    const [act, pron] = this.randChoice([['Une séance de natation', 'elle'], ['Un cours de musique', 'il'], ['Une partie de jeu', 'elle'], ['Une réunion', 'elle']]);
    return this._6mQ('6M4', 1, {
      title: 'Durée dans une même heure',
      statement: `${act} commence à **${Hr(s)}** et se termine à **${Hr(e)}**.\n**Combien de minutes a-t-${pron} duré ?**`,
      type: 'exact', answer: String(e - s), placeholder: 'Ex : 25',
      hint1: 'Les deux horaires sont dans la même heure : il suffit de comparer les minutes.',
      hint2: 'Durée = horaire de fin − horaire de début.',
      solution: `Les deux horaires sont dans la même heure (${h} h).\nDurée : $${m2} - ${m1} = ${e - s}$ min.\nL'activité a duré **${e - s} minutes**.`,
      _v: { k: '6M4.samehour', s, e }
    }, 'Calculer');
  });
G._6X_add('6M4', 1, function () {
    const w = this.randInt(1, 8), d = this.randInt(1, 6);
    return this._6mQ('6M4', 1, {
      title: 'Semaines et jours',
      statement: `Des vacances durent **${w} semaine${w > 1 ? 's' : ''} et ${d} jour${d > 1 ? 's' : ''}**.\n**Combien de jours cela fait-il en tout ?**`,
      type: 'exact', answer: String(7 * w + d), placeholder: 'Ex : 16',
      hint1: 'Convertis d\'abord les semaines en jours, puis ajoute les jours restants.',
      hint2: '1 semaine = 7 jours.',
      solution: `**Étape 1 :** $${w} \\times 7 = ${7 * w}$ jours.\n**Étape 2 :** $${7 * w} + ${d} = ${7 * w + d}$ jours.\nLes vacances durent **${7 * w + d} jours**.`,
      _v: { k: '6M4.semaines', w, d }
    }, 'Convertir');
  });
G._6X_add('6M4', 2, function () {
    const d = this.randChoice([2, 3, 4, 6, 7, 8, 9]), h = this.randChoice([0, 0, 0, 1, 2]);
    const val = this._6r(h + d / 10), res = (h * 10 + d) * 6;
    const tx = v => this._6tex(v);
    return this._6mQ('6M4', 2, {
      title: 'Des dixièmes d\'heure',
      statement: `Une activité dure $${tx(val)}\\text{ h}$.\n**Combien de minutes cela fait-il ?**`,
      type: 'exact', answer: String(res), placeholder: 'Ex : 18',
      hint1: 'Cherche d\'abord combien de minutes vaut un dixième d\'heure.',
      hint2: '$0{,}1\\text{ h} = 6\\text{ min}$ : compte les dixièmes d\'heure.',
      solution: `$1\\text{ h} = 60\\text{ min}$, donc $0{,}1\\text{ h} = 60 \\div 10 = 6\\text{ min}$.\n$$${tx(val)}\\text{ h} = ${h * 10 + d} \\times 6\\text{ min} = ${res}\\text{ min}$$`,
      _v: { k: '6M4.dixh', h, d }
    }, 'Convertir');
  });
G._6X_add('6M4', 2, function () {
    const X = Math.random() < 0.25 ? this.randInt(11, 20) * 100 : this.randInt(1001, 2099);
    const ans = Math.ceil(X / 100), lo = (ans - 1) * 100 + 1, hi = ans * 100;
    const rom = n => 'X'.repeat(Math.floor(n / 10)) + ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'][n % 10];
    return this._6mQ('6M4', 2, {
      title: 'Retrouver le siècle',
      statement: `**En quel siècle se situe l'année ${X} ?**\nRépondre par un nombre : par exemple, $5$ pour le Ve siècle.`,
      type: 'exact', answer: String(ans), placeholder: 'Ex : 5',
      hint1: 'Le premier siècle va de l\'an 1 à l\'an 100, et chaque siècle dure 100 ans.',
      hint2: `Cherche le premier multiple de 100 supérieur ou égal à ${X}.`,
      solution: `Le siècle qui contient l'année ${X} va de ${lo} à ${hi}, et $${hi} = ${ans} \\times 100$.\nC'est le **${rom(ans)}e siècle**.`,
      _v: { k: '6M4.sieclean', X }
    }, 'Raisonner');
  });
G._6X_origWeight('6M4', 2, 3);
G._6X_add('6M4', 2, function () {
    const n = this.randInt(2, 5), c = this.randChoice([15, 20, 25, 30, 35, 40, 45]);
    const x = this.randInt(65, 110);
    const tot = n * c + x;
    const nom = this.randChoice(PRENOMS);
    return this._6mQ('6M4', 2, {
      title: 'Durée totale de plusieurs activités',
      statement: `Cette semaine, ${nom} a fait ${n} séances de révision de **${c} min** chacune et une longue séance de **${D(x)}**.\n**Combien de minutes a-t-${/^(Léa|Inès|Jade|Chloé|Lina|Zoé)$/.test(nom) ? 'elle' : 'il'} révisé en tout ?**`,
      type: 'exact', answer: String(tot), placeholder: 'Ex : 150',
      hint1: 'Convertis tout en minutes avant d\'additionner.',
      hint2: '1 h = 60 min ; pour plusieurs séances identiques, on peut multiplier.',
      solution: `**Étape 1 :** séances courtes : $${n} \\times ${c} = ${n * c}$ min.\n**Étape 2 :** ${D(x)} $= 60 + ${x - 60} = ${x}$ min.\n**Étape 3 :** $${n * c} + ${x} = ${tot}$ min.\nDurée totale : **${tot} minutes** (soit ${D(tot)}).`,
      _v: { k: '6M4.seances', n, c, x }
    }, 'Calculer');
  });
G._6X_add('6M4', 2, function () {
    const mois = this.randChoice(['janvier', 'mars', 'mai', 'octobre', 'décembre']);
    const d1 = this.randInt(1, 15), d2 = this.randInt(d1 + 3, 31);
    return this._6mQ('6M4', 2, {
      title: 'Compter des jours sur un calendrier',
      statement: `Une exposition ouvre le **${d1 === 1 ? '1er' : d1} ${mois}** au matin et ferme le **${d2} ${mois}** au matin.\n**Combien de jours s'écoulent entre l'ouverture et la fermeture ?**`,
      type: 'exact', answer: String(d2 - d1), placeholder: 'Ex : 12',
      hint1: 'Imagine un compteur qui avance d\'un jour chaque matin : combien de fois avance-t-il ?',
      hint2: 'D\'un même moment d\'un jour au même moment du lendemain, il s\'écoule un jour : la durée est la différence des dates.',
      solution: `Du ${d1 === 1 ? "1er" : d1} au ${d2} ${mois}, au même moment de la journée, il s'écoule $${d2} - ${d1} = ${d2 - d1}$ jours.\n*(Attention : on ne compte pas « les cases » du calendrier, ce qui donnerait ${d2 - d1 + 1}.)*\nRéponse : **${d2 - d1} jours**.`,
      _v: { k: '6M4.calendrier', d1, d2 }
    }, 'Raisonner');
  });
G._6X_add('6M4', 3, function () {
    const bis = Math.random() < 0.5;
    const Y = bis ? this.randChoice([2024, 2028, 2032]) : this.randChoice([2025, 2026, 2027, 2029, 2030]);
    const nf = bis ? 29 : 28;
    let d1, d2, res;
    do { d1 = this.randInt(8, 27); d2 = this.randInt(2, 19); res = nf - d1 + d2; } while (res === d1);
    return this._6mQ('6M4', 3, {
      title: 'Compter les jours autour de février',
      statement: `L'année ${Y} ${bis ? 'est' : 'n\'est pas'} bissextile.\nCette année-là, **combien de jours s'écoulent du ${d1} février au ${d2} mars ?**`,
      type: 'exact', answer: String(res), placeholder: 'Ex : 16',
      hint1: 'Compte d\'abord les jours jusqu\'au dernier jour de février, puis ajoute les jours de mars.',
      hint2: `Cherche le nombre de jours de février cette année-là, retire ${d1}, puis ajoute ${d2}.`,
      solution: `**Étape 1 :** en ${Y}, février compte ${nf} jours. Du ${d1} au ${nf} février : $${nf} - ${d1} = ${nf - d1}$ jour${nf - d1 > 1 ? 's' : ''}.\n**Étape 2 :** on ajoute les ${d2} jours de mars : $${nf - d1} + ${d2} = ${res}$.\nIl s'écoule **${res} jours**.`,
      _v: { k: '6M4.bissextile', bis, d1, d2 }
    }, 'Modéliser');
  });
G._6X_origWeight('6M4', 3, 3);
G._6X_add('6M4', 3, function () {
    const stops = this.shuffle(['Gare', 'Mairie', 'Collège', 'Piscine', 'Marché', 'Hôpital', 'Stade', 'Musée']).slice(0, 5);
    let times;
    do {
      times = [this.randInt(7 * 60 + 30, 17 * 60 + 40)];
      for (let i = 1; i < 5; i++) times.push(times[i - 1] + this.randInt(4, 19));
    } while (Math.floor(times[0] / 60) === Math.floor(times[4] / 60));
    let i, j;
    do { i = this.randInt(0, 3); j = this.randInt(i + 1, 4); } while (Math.floor(times[i] / 60) === Math.floor(times[j] / 60) || j - i < 2);
    const rows = stops.map((st, k) => `\\text{${st}} & ${Math.floor(times[k] / 60)}\\text{ h }${String(times[k] % 60).padStart(2, '0')}`).join(' \\\\ \\hline ');
    const table = `$$\\begin{array}{|l|c|}\\hline \\text{Arrêt} & \\text{Horaire} \\\\ \\hline ${rows} \\\\ \\hline \\end{array}$$`;
    const hr = Math.ceil(times[i] / 60) * 60;
    return this._6mQ('6M4', 3, {
      title: "Lire une fiche d'horaires de bus",
      statement: `Voici les horaires de passage d'un bus :\n${table}\n**Combien de minutes dure le trajet entre l'arrêt « ${stops[i]} » et l'arrêt « ${stops[j]} » ?**`,
      type: 'exact', answer: String(times[j] - times[i]), placeholder: 'Ex : 23',
      hint1: 'Repère les deux horaires dans le tableau, puis compte les minutes en passant par l\'heure ronde.',
      hint2: 'Durée = horaire d\'arrivée − horaire de départ. Méthode du « saut » : on complète jusqu\'à l\'heure ronde, puis on ajoute les minutes restantes.',
      solution: `Départ de « ${stops[i]} » à ${Hr(times[i])}, arrivée à « ${stops[j]} » à ${Hr(times[j])}.\n` +
        `**Étape 1 :** de ${Hr(times[i])} à ${Hr(hr)} : ${hr - times[i]} min.\n**Étape 2 :** de ${Hr(hr)} à ${Hr(times[j])} : ${times[j] - hr} min.\n` +
        `Total : $${hr - times[i]} + ${times[j] - hr} = ${times[j] - times[i]}$. Le trajet dure **${times[j] - times[i]} minutes**.`,
      _v: { k: '6M4.bus', ti: times[i], tj: times[j] }
    }, 'Calculer');
  });
G._6X_add('6M4', 3, function () {
    const n = this.randInt(3, 4), c = this.randChoice([45, 50, 55]), r = this.randChoice([10, 15, 20]);
    const s = 8 * 60 + this.randChoice([0, 5, 10, 15, 30]);
    const e = s + n * c + r;
    return this._6mQ('6M4', 3, {
      title: "Problème d'emploi du temps",
      statement: `Le matin, les cours commencent à **${Hr(s)}** et se terminent à **${Hr(e)}**. Il y a ${n} cours de même durée et une seule récréation de **${r} min**, sans autre pause.\n**Combien de minutes dure un cours ?**`,
      type: 'exact', answer: String(c), placeholder: 'Ex : 55',
      hint1: 'Calcule la durée totale de la matinée en minutes, retire la récréation, puis partage entre les cours.',
      hint2: '1 h = 60 min. Durée = horaire de fin − horaire de début.',
      solution: `**Étape 1 :** de ${Hr(s)} à ${Hr(e)}, il s'écoule ${D(e - s)}, soit $${e - s}$ min.\n**Étape 2 :** sans la récréation : $${e - s} - ${r} = ${n * c}$ min.\n**Étape 3 :** $${n * c} \\div ${n} = ${c}$.\nUn cours dure **${c} minutes**.`,
      _v: { k: '6M4.edt', s, e, r, n }
    }, 'Modéliser');
  });
G._6X_add('6M4', 3, function () {
    const st = this.randInt(9 * 3600, 11 * 3600);
    const d = this.randInt(300, 1700);
    const et = st + d;
    const nom = this.randChoice(PRENOMS);
    return this._6mQ('6M4', 3, {
      title: 'Durée en secondes (chronométrage)',
      statement: `Lors d'une course, ${nom} part à **${hms(st)}** et franchit la ligne d'arrivée à **${hms(et)}**.\n**Quelle est la durée de sa course, en secondes ?**`,
      type: 'exact', answer: String(d), placeholder: 'Ex : 754',
      hint1: 'Calcule l\'écart en minutes et secondes (en « empruntant » 60 s si besoin), puis convertis en secondes.',
      hint2: '1 min = 60 s et 1 h = 60 min = 3 600 s.',
      solution: `Écart entre les deux horaires : ${Math.floor(d / 60)} min ${d % 60} s.\n$$${Math.floor(d / 60)} \\times 60 + ${d % 60} = ${Math.floor(d / 60) * 60} + ${d % 60} = ${this._6tex(d)}\\text{ s}$$\nLa course a duré **${d} secondes**.`,
      _v: { k: '6M4.chrono', st, et }
    }, 'Calculer');
  });
G._6X_origWeight('6M4', 4, 4);
G._6X_add('6M4', 4, function () {
    const s = this.randInt(20 * 12, 23 * 12 + 9) * 5;
    const a = 1440 + this.randInt(4 * 12, 9 * 12) * 5;
    const esc = this.randInt(4, 18) * 5;
    const vol = a - s - esc;
    const ville = this.randChoice(['Montréal', 'Dakar', 'Tokyo', 'Lima', 'Nairobi']);
    return this._6mQ('6M4', 4, {
      title: 'Voyage avec escale',
      statement: `Un avion pour ${ville} décolle à **${Hr(s)}** et arrive à destination le lendemain à **${Hr(a)}** (horaires de Paris). Pendant le voyage, il fait une escale de **${D(esc)}** au sol.\n**Combien de minutes l'avion a-t-il passées en vol ?**`,
      type: 'exact', answer: String(vol), placeholder: 'Ex : 425',
      hint1: 'Calcule d\'abord la durée totale du voyage en passant par minuit, puis retire l\'escale.',
      hint2: 'Une journée compte 24 h ; à minuit, on repasse à 0 h 00. 1 h = 60 min.',
      solution: `**Étape 1 :** de ${Hr(s)} à minuit : ${1440 - s} min ; de minuit à ${Hr(a)} : ${a - 1440} min.\nDurée totale : $${1440 - s} + ${a - 1440} = ${a - s}$ min.\n**Étape 2 :** on retire l'escale : $${a - s} - ${esc} = ${vol}$.\nL'avion a volé **${vol} minutes** (soit ${D(vol)}).`,
      _v: { k: '6M4.escale', s, a, esc }
    }, 'Modéliser');
  });
G._6X_add('6M4', 4, function () {
    const F = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [1, 6], [5, 6], [1, 10], [1, 12]];
    let f1, f2;
    do { f1 = this.randChoice(F); f2 = this.randChoice(F); } while (f1 === f2);
    const m1 = 60 * f1[0] / f1[1], m2 = 60 * f2[0] / f2[1];
    const fr = f => `\\frac{${f[0]}}{${f[1]}}`;
    return this._6mQ('6M4', 4, {
      title: "Fractions d'heure",
      statement: `Un randonneur marche pendant $${fr(f1)}$ d'heure, fait une pause, puis marche encore pendant $${fr(f2)}$ d'heure.\n**Combien de minutes a-t-il marché en tout ?**`,
      type: 'exact', answer: String(m1 + m2), placeholder: 'Ex : 50',
      hint1: 'Convertis chaque fraction d\'heure en minutes, puis additionne.',
      hint2: 'Une heure compte soixante minutes : prendre $\\frac{a}{b}$ d\'heure, c\'est diviser ce nombre de minutes par $b$, puis multiplier par $a$.',
      solution: `**Étape 1 :** $${fr(f1)}$ h $= 60 \\div ${f1[1]} \\times ${f1[0]} = ${m1}$ min.\n**Étape 2 :** $${fr(f2)}$ h $= 60 \\div ${f2[1]} \\times ${f2[0]} = ${m2}$ min.\n**Étape 3 :** $${m1} + ${m2} = ${m1 + m2}$.\nIl a marché **${m1 + m2} minutes**.`,
      _v: { k: '6M4.frach', f1, f2 }
    }, 'Calculer');
  });
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6M4() {
      const h1 = rnd(1, 3), h2 = rnd(1, 3), m1 = rnd(7, 11) * 5, m2 = rnd(7, 11) * 5, m = m1 + m2, faux = m - 40;
      const total = (h1 + h2) * 60 + m;
      return {
        type: 'relations', sujet: 'ajouter des durées', intro: `Un trajet dure $${h1}$ h $${m1}$ min, puis un autre $${h2}$ h $${m2}$ min. ${nom()} calcule la durée totale.`, fausse: 2,
        lignes: [{ t: `$${h1}$ h $${m1}$ min $+ ${h2}$ h $${m2}$ min $= ${h1 + h2}$ h $${m}$ min`, c: `${h1 * 60 + m1}+${h2 * 60 + m2} = ${total}` }, { t: `$${m}$ min $= 1$ h $${faux}$ min`, c: `${m} = ${60 + faux}` }, { t: `La durée totale est $${h1 + h2 + 1}$ h $${faux}$ min.`, c: `${total} = ${(h1 + h2 + 1) * 60 + faux}` }],
        pourquoi: `Une heure compte $60$ minutes, et non $100$ : $${m} - 60 = ${m - 60}$, donc $${m}$ min $= 1$ h $${m - 60 < 10 ? '0' : ''}${m - 60}$ min.`,
        correction: `La durée totale est $${h1 + h2 + 1}$ h $${m - 60 < 10 ? '0' : ''}${m - 60}$ min, soit $${total}$ min.`,
        demande: 'Quelle est la durée totale, en minutes ?', reponse: total, cible: String(total),
        indice: 'Combien de minutes faut-il pour faire une heure ?', indice2: 'Convertis les deux durées en minutes, puis ajoute-les.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6M4"] = "e3afbc";

#!/usr/bin/env node
/**
 * Événements saisonniers (js/themeInit.js, js/events.js) :
 *   - bornes de la période (30 nov., 1er déc., 7 janv., 8 janv.) et décor posé par themeInit ;
 *   - aperçu de date réservé au serveur local ;
 *   - calendrier de l'Avent : case du jour J ouverte jusqu'à J + 2, jamais avant, réponse refusée hors période ;
 *   - palier de fête : compteurs de l'édition et XP, sans rien changer à la progression du chapitre ;
 *   - après la fête : badges et ornement gardés, palier et calendrier disparus, sauvegarde relue à l'identique.
 * Usage : node scripts/tests/test_events.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..', '..');
let errors = 0;
let checks = 0;
const ok = (cond, msg) => { checks++; if (!cond) { errors++; console.error('✖ ' + msg); } };
const eq = (a, b, msg) => ok(JSON.stringify(a) === JSON.stringify(b), `${msg} : ${JSON.stringify(a)} ≠ ${JSON.stringify(b)}`);

function makeStore() {
  const m = new Map();
  return { getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k), clear: () => m.clear() };
}
/** Contexte navigateur minimal ; host : nom d'hôte simulé ; search : chaîne de requête. */
function makeContext(host = 'etabli-des-maths.fr', search = '') {
  const attrs = {};
  const ctx = {
    console, URLSearchParams, Date, Math, JSON, Promise, setTimeout,
    localStorage: makeStore(), sessionStorage: makeStore(),
    location: { hostname: host, search },
    document: {
      documentElement: { setAttribute: (k, v) => { attrs[k] = v; }, removeAttribute: k => { delete attrs[k]; }, hasAttribute: k => k in attrs },
      getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], addEventListener() {},
      createElement: () => ({ style: {}, setAttribute() {}, appendChild() {}, classList: { add() {}, remove() {} } }),
      body: { appendChild() {} }
    },
    matchMedia: () => ({ matches: false }),
    addEventListener() {}, navigator: { userAgent: 'node' }
  };
  ctx.window = ctx;
  ctx.attrs = attrs;
  vm.createContext(ctx);
  return ctx;
}
const run = (ctx, rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
const day = (y, m, d) => new Date(y, m - 1, d, 12);

// ---------------------------------------------------------------- 1. Bornes et décor
for (const [date, active] of [[day(2026, 11, 30), false], [day(2026, 12, 1), true], [day(2026, 12, 25), true], [day(2027, 1, 7), true], [day(2027, 1, 8), false]]) {
  const ctx = makeContext();
  run(ctx, 'js/themeInit.js');
  const s = ctx.MathsSeason.active(date);
  eq(!!s && s.id, active ? 'noel-2026' : false, `Période de Noël le ${date.toLocaleDateString('fr-FR')}`);
}
{
  // Le décor suit la date du jour réelle : on simule une date en surchargeant Date dans le contexte
  const RealDate = Date;
  const at = (y, m, d) => class extends RealDate { constructor(...a) { if (a.length) super(...a); else super(y, m - 1, d, 9); } };
  let ctx = makeContext(); ctx.Date = at(2026, 12, 3); run(ctx, 'js/themeInit.js');
  eq(ctx.attrs['data-season'], 'noel', 'Décor posé le 3 décembre');
  ctx = makeContext(); ctx.Date = at(2027, 1, 8); run(ctx, 'js/themeInit.js');
  eq(ctx.attrs['data-season'], undefined, 'Aucun décor le 8 janvier : site normal');
  ctx = makeContext(); ctx.Date = at(2026, 12, 3); ctx.localStorage.setItem('etabli_decor_saison_off', 'noel-2026'); run(ctx, 'js/themeInit.js');
  eq(ctx.attrs['data-season'], undefined, 'Décor désactivé par l\'élève');
  ctx = makeContext(); ctx.Date = at(2026, 12, 3); ctx.localStorage.setItem('etabli_decor_saison_off', 'paques-2020'); run(ctx, 'js/themeInit.js');
  eq(ctx.attrs['data-season'], 'noel', 'Désactivation d\'une autre édition sans effet');
  // Moments de la fête : attribut data-season-phase
  for (const [y, m, d, phase] of [[2026, 12, 1, 'avent'], [2026, 12, 23, 'avent'], [2026, 12, 25, 'noel'], [2026, 12, 31, 'nouvel-an'],
    [2027, 1, 2, 'nouvel-an'], [2027, 1, 4, 'noel'], [2027, 1, 6, 'epiphanie'], [2027, 1, 7, 'epiphanie']]) {
    ctx = makeContext(); ctx.Date = at(y, m, d); run(ctx, 'js/themeInit.js');
    eq(ctx.attrs['data-season-phase'], phase, `Moment de la fête le ${d}/${m}`);
  }
  ctx = makeContext(); ctx.Date = at(2027, 1, 8); run(ctx, 'js/themeInit.js');
  eq(ctx.attrs['data-season-phase'], undefined, 'Aucun moment de fête le 8 janvier');
  ctx = makeContext(); ctx.Date = at(2026, 12, 31); ctx.localStorage.setItem('etabli_decor_saison_off', 'noel-2026'); run(ctx, 'js/themeInit.js');
  eq(ctx.attrs['data-season-phase'], undefined, 'Pas de moment de fête si le décor est désactivé');
}

// ---------------------------------------------------------------- 2. Aperçu de date : local seulement
{
  let ctx = makeContext('etabli-des-maths.fr', '?date=2026-12-05');
  run(ctx, 'js/themeInit.js');
  eq(ctx.MathsSeason.previewDate(), null, 'Aperçu ignoré sur le site en ligne');
  ctx = makeContext('127.0.0.1', '?date=2026-12-05');
  run(ctx, 'js/themeInit.js');
  const p = ctx.MathsSeason.previewDate();
  eq(p && [p.getFullYear(), p.getMonth() + 1, p.getDate()], [2026, 12, 5], 'Aperçu en local');
  eq(ctx.attrs['data-season'], 'noel', 'Décor de l\'aperçu en local');
  ctx.location.search = '';
  eq(!!ctx.MathsSeason.previewDate(), true, 'Aperçu gardé pendant la navigation (sessionStorage)');
  ctx.location.search = '?date=';
  eq(ctx.MathsSeason.previewDate(), null, 'Aperçu effacé par ?date=');
}

// ---------------------------------------------------------------- 3. Application complète
function makeApp() {
  const ctx = makeContext();
  ['js/themeInit.js', 'js/data/chapters.js', 'js/data/chapters_lycee.js', 'js/data/defis.js', 'js/events.js', 'js/badges.js',
    'js/storage.js', 'js/data/events_noel_2026.js', 'js/seasonalGenerators.js', 'js/seasonalGeneratorsCollege.js', 'js/seasonalGeneratorsLyceeA.js', 'js/seasonalGeneratorsLyceeB.js', 'js/generatorsCore.js', 'js/randomGenerators.js', 'js/adaptiveEngine.js'].forEach(f => run(ctx, f));
  ctx.MathsApp = { currentLevel: '5eme', escapeHtml: s => String(s), getLevelName: l => l };
  let now = day(2026, 12, 3);
  ctx.MathsSeason.now = () => now;
  return { ctx, E: ctx.MathsEvents, S: ctx.MathsStorage, B: ctx.MathsBadges, A: ctx.MathsAdaptiveEngine, setNow: d => { now = d; } };
}
{
  const { E, S, setNow } = makeApp();
  // Règle des cases : jour J à J + 2
  eq(E.adventStatus('noel-2026', 5, day(2026, 12, 4)), 'future', 'Case 5 fermée le 4 décembre');
  eq(E.adventStatus('noel-2026', 5, day(2026, 12, 5)), 'open', 'Case 5 ouverte le 5');
  eq(E.adventStatus('noel-2026', 5, day(2026, 12, 7)), 'open', 'Case 5 ouverte le 7 (J + 2)');
  eq(E.adventStatus('noel-2026', 5, day(2026, 12, 8)), 'closed', 'Case 5 fermée le 8 (J + 3)');
  eq(E.adventStatus('noel-2026', 24, day(2026, 12, 26)), 'open', 'Case 24 ouverte le 26');
  eq(E.adventStatus('noel-2026', 24, day(2026, 12, 27)), 'closed', 'Case 24 fermée le 27');
  eq(E.adventStatus('noel-2026', 1, day(2026, 11, 30)), 'future', 'Case 1 pas encore ouverte le 30 novembre');
  eq(E.adventToday('noel-2026', day(2026, 12, 25)), 0, 'Pas de case le 25 décembre');
  for (const cycle of ['college', 'lycee']) {
    for (let d = 1; d <= 24; d++) ok(!!E.riddle('noel-2026', cycle, d), `Énigme ${cycle} du ${d} décembre`);
  }

  // Réponses : juste, fausse, case future ou fermée
  const r5 = E.riddle('noel-2026', 'college', 5);
  let res = E.answerAdvent('noel-2026', 'college', 5, '-12345', day(2026, 12, 5));
  eq([res.status, res.correct, res.entry.tries, res.entry.solved], ['open', false, 1, false], 'Mauvaise réponse comptée');
  res = E.answerAdvent('noel-2026', 'college', 5, r5.answer, day(2026, 12, 6));
  eq([res.correct, res.entry.solved, res.entry.tries], [true, true, 2], 'Bonne réponse à J + 1');
  res = E.answerAdvent('noel-2026', 'college', 6, E.riddle('noel-2026', 'college', 6).answer, day(2026, 12, 5));
  eq([res.status, res.correct], ['future', false], 'Case future : réponse refusée');
  res = E.answerAdvent('noel-2026', 'college', 1, E.riddle('noel-2026', 'college', 1).answer, day(2026, 12, 5));
  eq([res.status, res.correct], ['closed', false], 'Case fermée : réponse refusée');
  E.revealAdvent('noel-2026', 'lycee', 5, day(2026, 12, 5));
  res = E.answerAdvent('noel-2026', 'lycee', 5, E.riddle('noel-2026', 'lycee', 5).answer, day(2026, 12, 5));
  eq(res.entry.solved, false, 'Corrigé consulté : plus de récompense');
  eq(E.counts(S.load(), 'noel-2026').adventSolved, 1, 'Une énigme résolue');

  // Badges et ornements
  for (let d = 2; d <= 6; d++) {
    E.answerAdvent('noel-2026', 'lycee', d, E.riddle('noel-2026', 'lycee', d).answer, day(2026, 12, d));
  }
  const c = E.counts(S.load(), 'noel-2026');
  eq(c.adventSolved, 5, 'Jours résolus (collège et lycée confondus)');
  ok(E.ornaments(S.load()).find(o => o.id === 'noel-2026_bonnet').unlocked, 'Bonnet gagné après 5 énigmes');
  ok(E.setOrnament('noel-2026_bonnet'), 'Ornement porté');
  ok(!E.setOrnament('noel-2026_etoile'), 'Ornement non gagné refusé');
  setNow(day(2026, 12, 6));
}

// ---------------------------------------------------------------- 4. Palier de fête : progression du chapitre intacte
{
  const { ctx, E, S, B, A, setNow } = makeApp();
  ctx.MathsSeasonalGenerators = ctx.MathsSeasonalGenerators || ctx.window.MathsSeasonalGenerators;
  S.updateChapterProgress('5N1', p => { p.mastery = 42; p.validatedTiers = [1]; p.flawless = true; p.currentTier = 2; p.attempts = 7; return p; });
  const before = JSON.stringify(S.getChapterProgress('5N1'));
  A.startChapterSession('5N1');
  ok(!!A.seasonPalierFor('5N1'), 'Palier Noël proposé en 5e pendant la fête');
  const q = A.setSeasonMode();
  ok(q && q.seasonEvent === 'noel-2026' && /-gen-/.test(q.id), 'Question de fête tirée');
  const xp0 = S.load().user.xp;
  let r = A.submitAnswer(q.type === 'mcq' ? (q.correctIndex + 1) % q.options.length : '-98765');
  eq([r.isCorrect, r.stage], [false, 'hint1'], 'Erreur au palier de fête : indice');
  r = A.submitAnswer(q.type === 'mcq' ? q.correctIndex : q.answer);
  ok(r.isCorrect && r.seasonal, 'Bonne réponse après une erreur');
  ok(S.load().user.xp > xp0, 'XP gagnée au palier de fête');
  eq(S.getChapterProgress('5N1'), JSON.parse(before), 'Progression du chapitre inchangée (maîtrise, paliers, sans-faute)');
  for (let i = 0; i < 6; i++) {
    const qq = A.nextExercise();
    A.submitAnswer(qq.type === 'mcq' ? qq.correctIndex : qq.answer);
  }
  const cnt = E.counts(S.load(), 'noel-2026');
  eq([cnt.palierCorrect, cnt.palierAnswered, cnt.palierChapters], [7, 7, 1], 'Compteurs du palier de fête');
  eq(JSON.stringify(S.getChapterProgress('5N1')), before, 'Toujours aucune trace dans le chapitre');
  B.evaluate({ silent: true });
  const lvl = id => (S.load().badgeLevels || {})[id] || 0;
  ok(lvl('evt_noel-2026_lutin') >= 1, 'Badge Lutin des maths 2026 gagné');
  ok(lvl('evt_noel-2026_tournee') >= 1, 'Badge Tournée du traîneau 2026 gagné');
  A.setTier(1);
  eq(A.state.seasonEvent, null, 'Retour aux paliers habituels');
  ok(!A.state.currentExercise.seasonEvent, 'Question habituelle après le palier de fête');
  eq(A.seasonPalierFor('L1-LOG'), null, 'Pas de palier de fête dans le supérieur');

  // Maths expertes : complexes réservés aux chapitres TX
  ctx.MathsApp.currentLevel = 'tale';
  eq(A.seasonTarget('TX1'), { level: 'tale', domain: 'expertes' }, 'Chapitre de maths expertes');
  eq(A.seasonTarget('TA1'), { level: 'tale', domain: 'nombres' }, 'Chapitre de spécialité');

  // Réveillon
  setNow(day(2026, 12, 24));
  A.startChapterSession('5N1');
  ctx.MathsApp.currentLevel = '5eme';
  const q2 = A.setSeasonMode();
  A.submitAnswer(q2.type === 'mcq' ? q2.correctIndex : q2.answer);
  eq(E.counts(S.load(), 'noel-2026').reveillon, 1, 'Réveillon studieux le 24 décembre');

  // ------------------------------------------------------------ 4 bis. Nouvel An et fève de l'Épiphanie
  const ev = E.active(day(2026, 12, 31));
  eq(E.bannerTitle(ev, day(2026, 12, 31)), 'Bonne fin d\'année 2026 !', 'Bannière du 31 décembre');
  eq(E.bannerTitle(ev, day(2027, 1, 1)), 'Bonne année 2027 !', 'Bannière du 1er janvier');
  eq(E.bannerTitle(ev, day(2027, 1, 4)), 'Bonne année 2027 !', 'Bannière du 4 janvier');
  eq(E.bannerTitle(ev, day(2027, 1, 6)), 'Bonne Épiphanie !', 'Bannière de l\'Épiphanie');
  ctx.document.documentElement.setAttribute('data-season', 'noel');
  setNow(day(2027, 1, 5));
  ok(!E.feveActive() && !E.findFeve(), 'Pas de fève avant le 6 janvier');
  setNow(day(2027, 1, 6));
  ok(E.feveActive(), 'Fève à chercher le 6 janvier');
  const ids = ['5N1', '5N2', '5G1', '5G2'];
  const f1 = E.feveChapter(ids, '5eme');
  ok(ids.includes(f1) && E.feveChapter(ids, '5eme') === f1, 'Fève dans un chapitre du niveau, toujours le même');
  ok(!E.feveFound(), 'Fève pas encore trouvée');
  ok(E.findFeve() && E.feveFound(), 'Fève ramassée');
  eq(E.counts(S.load(), 'noel-2026').feve, 1, 'Fève comptée dans l\'édition');
  ok(E.badgeDefs(S.load()).some(b => b.id === 'evt_noel-2026_feve' && b.value === 1), 'Badge « Fève de l\'Épiphanie 2027 »');
  ctx.document.documentElement.removeAttribute('data-season');
  ok(!E.feveActive(), 'Pas de fève quand le décor est désactivé');

  // ------------------------------------------------------------ 5. Après la fête
  setNow(day(2027, 1, 8));
  eq(E.active(), null, 'Aucun événement le 8 janvier');
  eq(A.seasonPalierFor('5N1'), null, 'Palier Noël disparu');
  A.state.seasonEvent = 'noel-2026';
  const q3 = A.nextExercise();
  ok(q3 && !q3.seasonEvent && A.state.seasonEvent === null, 'Séance en cours : retour au parcours habituel');
  ok(!E.recordPalier('noel-2026', '5N1', { firstSubmission: true, firstCorrect: true }), 'Plus aucun gain après la fête');
  const show = B.getShowcase(S.load());
  ok(show.some(d => d.id === 'evt_noel-2026_lutin' && d.level >= 1), 'Badge gagné toujours affiché');
  ok(!show.some(d => d.id === 'evt_noel-2026_avent' && d.level === 0), 'Badge non gagné masqué après la fête');
  const exported = JSON.parse(JSON.stringify(S.load()));
  const back = S.normalize(exported);
  eq(back.events, exported.events, 'Sauvegarde de l\'édition relue à l\'identique');
  eq(back.badgeLevels, exported.badgeLevels, 'Niveaux de badges relus à l\'identique');
}

// --- Dessins : chaque badge, ornement, case et annonce de Noël a le sien, et chaque image existe
{
  const { E } = makeApp();
  const ev = E.EVENTS['noel-2026'];
  const items = [...ev.badges, ...ev.ornaments, ...ev.announce.before.items, ...ev.announce.during.items].map(x => x.art).concat(ev.doors, 'noel-feve');
  items.forEach(k => ok(E.ART[k] || E.ART_IMG[k], `Dessin ${k}`));
  Object.values(E.ART_IMG).forEach(f => ok(fs.existsSync(path.join(__dirname, '..', '..', f)), `Image ${f}`));
}

// --- Médailles des badges permanents (js/badges.js) : chaque badge, rang et trophée de régularité a une image qui existe
{
  const { S, E, B } = makeApp();
  const file = html => (/src="([^"]+)"/.exec(html) || [])[1];
  const has = (html, label) => ok(file(html) && fs.existsSync(path.join(__dirname, '..', '..', file(html))), `Médaille : ${label}`);
  // Images attendues : à retirer de cette liste dès qu'elles sont fournies
  const pending = ['lacunes', 'remise_a_niveau'];
  B.getDefinitions(S.load()).filter(d => !d.eventId && !pending.includes(d.id)).forEach(d => has(B.medalHtml(d.art, d.icon), d.id));
  [0, 1, 2, 3, 4, 5].forEach(r => has(B.rankMedalHtml(r), `rang ${r}`));
  S.getStreakMilestones().forEach(m => has(B.streakMedalHtml(m.days, m.icon), `série ${m.days}`));
  has(B.medalHtml('badge-coffre', '❔'), 'badge secret');
  ok(/data-emoji="🎓"/.test(E.artHtml('badge-diplome', '🎓')), 'Émoji de secours si l\'image manque');
  eq(B.medalHtml(undefined, '🧱'), '🧱', 'Sans médaille : émoji');
}

if (errors) {
  console.error(`\n✖ ${errors} erreur(s) sur ${checks} vérifications`);
  process.exit(1);
}
console.log(`✔ Événements saisonniers : ${checks} vérifications (dates, calendrier, palier de fête isolé, récompenses gardées après la fête)`);

#!/usr/bin/env node
/**
 * Test de bout en bout dans un navigateur Chromium (headless) via le protocole DevTools, sans dépendance.
 * Usage : node scripts/tests/e2e_brave.js [url_de_base]   (E2E_ONLY=texte : seulement les étapes de ce nom)
 * Sans URL, le script sert lui-même le dépôt sur 127.0.0.1 (port libre, ou E2E_PORT).
 * Navigateur : CHROME_BIN s'il est défini, sinon le premier trouvé parmi brave, chromium et google-chrome.
 * Captures dans ./e2e_shots/ (à côté du script, ignoré par git)
 * Les violations de la Content-Security-Policy (scripts/csp.js) sont collectées sur tout le parcours,
 * et un parcours dédié (clair puis sombre) couvre accueil, défi, niveaux, cours, flashcards, rituel,
 * fiches & DS + impression, brevet/bac blancs, sauvegarde/restauration, pages annexes : 0 attendue.
 */
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');
const http = require('http');

let BASE = process.argv[2];
const OUT = path.join(__dirname, 'e2e_shots');
fs.mkdirSync(OUT, { recursive: true });
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'e2e-brave-'));
const PORT = 9300 + Math.floor(Math.random() * 500);
const sleep = ms => new Promise(r => setTimeout(r, ms));

function findBrowser() {
  const dirs = (process.env.PATH || '').split(path.delimiter);
  return [process.env.CHROME_BIN, 'brave', 'chromium', 'google-chrome'].filter(Boolean)
    .find(name => (path.isAbsolute(name) ? fs.existsSync(name) : dirs.some(d => fs.existsSync(path.join(d, name)))));
}
const browserBin = findBrowser();
if (!browserBin) {
  console.error('Aucun navigateur trouvé : définir CHROME_BIN, ou installer brave, chromium ou google-chrome.');
  process.exit(2);
}

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.woff2': 'font/woff2'
};

/** Sert le dépôt comme GitHub Pages : dossier → index.html, redirection vers l'URL avec « / ». */
function serveSite() {
  const root = path.resolve(__dirname, '..', '..');
  const server = http.createServer((req, res) => {
    try {
      const { pathname } = new URL(req.url, 'http://127.0.0.1');
      let file = path.join(root, decodeURIComponent(pathname));
      if (file !== root && !file.startsWith(root + path.sep)) throw new Error('hors du dépôt');
      if (fs.statSync(file).isDirectory()) {
        if (!pathname.endsWith('/')) { res.writeHead(301, { Location: pathname + '/' }); res.end(); return; }
        file = path.join(file, 'index.html');
      }
      const body = fs.readFileSync(file);
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
      res.end(body);
    } catch (e) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Introuvable');
    }
  });
  return new Promise(resolve => server.listen(Number(process.env.E2E_PORT) || 0, '127.0.0.1', () => resolve(server)));
}

const browser = spawn(browserBin, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  ...(process.env.CI ? ['--no-sandbox'] : []), // les runners d'intégration continue n'ont pas de bac à sable utilisateur
  '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--window-size=1440,900', 'about:blank'], { stdio: 'ignore' });

let ws, msgId = 0;
const pending = new Map();
const errors = [];
const cspViolations = []; // violations de la Content-Security-Policy (événement securitypolicyviolation + console)
let fileChooserWaiter = null;
function send(method, params = {}) {
  const id = ++msgId;
  ws.send(JSON.stringify({ id, method, params }));
  return new Promise((res, rej) => pending.set(id, { res, rej }));
}
async function evaluate(expr) {
  const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(`${expr.slice(0, 80)} → ${r.exceptionDetails.exception && r.exceptionDetails.exception.description}`);
  return r.result.value;
}
async function shot(name, w = 1440, h = 900, mobile = false) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile });
  await sleep(400);
  const r = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUT, name + '.png'), Buffer.from(r.data, 'base64'));
}
async function waitFor(expr, timeout = 8000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeout) {
    try { if (await evaluate(expr)) return true; } catch (e) {}
    await sleep(150);
  }
  throw new Error('Délai dépassé : ' + expr);
}
/** Niveau affichable et chapitre courant chargé (chapitre par chapitre, ou niveau entier s'il n'est pas découpé). */
const ready = level => `(window.MathsApp.isLevelReady('${level}') && window.MathsApp.areChaptersReady([window.MathsApp.currentChapterId], window.MathsApp.partsForTab()))`;
/** Ouvre un chapitre et attend son contenu. */
async function openChapter(id, tab = 'train') {
  await evaluate(`window.MathsApp.selectChapter('${id}'); window.MathsApp.switchTab('${tab}'); true`);
  await waitFor(`window.MathsApp.currentChapterId === '${id}' && window.MathsApp.areChaptersReady(['${id}'], window.MathsApp.partsForTab())`);
}
async function goto(url) {
  await send('Page.navigate', { url });
  await sleep(300);
  await waitFor('document.readyState === "complete"');
  await sleep(600);
}

const results = [];
// E2E_ONLY=lacunes : seulement les étapes dont le nom contient ce texte (mise au point d'un test)
const only = (process.env.E2E_ONLY || '').toLowerCase();
/** Serveur local ? Seul cas où ?date= simule une date (js/themeInit.js). */
const isLocal = () => /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:|\/|$)/.test(BASE);
async function step(label, fn) {
  if (only && !label.toLowerCase().includes(only)) return;
  try {
    const info = await fn();
    results.push(['✔', label, info || '']);
  } catch (e) {
    results.push(['✖', label, e.message]);
  }
}

(async () => {
  if (!BASE) BASE = `http://127.0.0.1:${(await serveSite()).address().port}/`;
  let target;
  for (let i = 0; i < 60 && !target; i++) {
    await sleep(500);
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
      target = list.find(t => t.type === 'page');
    } catch (e) {}
  }
  if (!target) { console.error(`${browserBin} ne répond pas`); browser.kill(); process.exit(2); }
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener('open', r));
  ws.addEventListener('message', ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id).res(m.result || {}); pending.delete(m.id); }
    if (m.method === 'Runtime.bindingCalled' && m.params.name === '__e2eCspReport') cspViolations.push(m.params.payload);
    if (m.method === 'Log.entryAdded' && /Content[ -]Security[ -]Policy/i.test(m.params.entry.text)) cspViolations.push('console ' + m.params.entry.text.slice(0, 200));
    if (m.method === 'Page.fileChooserOpened' && fileChooserWaiter) { fileChooserWaiter(m.params); fileChooserWaiter = null; }
    if (m.method === 'Runtime.exceptionThrown') errors.push('EXCEPTION ' + (m.params.exceptionDetails.exception || {}).description);
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push('console.error ' + m.params.args.map(a => a.value || a.description).join(' '));
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error' && !/goatcounter|gc\.zgo/.test(m.params.entry.url || '')) errors.push('LOG ' + m.params.entry.text + ' ' + (m.params.entry.url || ''));
  });
  await send('Runtime.enable'); await send('Page.enable'); await send('Log.enable');
  // Collecte des violations CSP sur toutes les pages visitées (script injecté par DevTools, hors CSP)
  await send('Runtime.addBinding', { name: '__e2eCspReport' });
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `document.addEventListener('securitypolicyviolation', function (e) {
    try { window.__e2eCspReport(location.pathname + ' : ' + (e.effectiveDirective || e.violatedDirective) + ' bloque ' + (e.blockedURI || '(inline)') + ' (' + (e.sourceFile || '') + ':' + e.lineNumber + ')'); } catch (_) {}
  }, true);` });
  // Présentation d'une fête (js/app/events.js) : marquée « déjà vue dans la session » pour ne pas couvrir le parcours,
  // sauf pendant l'étape qui la teste (drapeau e2e_annonce).
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `try { if (!sessionStorage.getItem('e2e_annonce')) sessionStorage.setItem('etabli_annonce_session', '1'); } catch (_) {}` });
  // E2E_DATE=AAAA-MM-JJ : tout le parcours à une date simulée (aperçu local des événements saisonniers, js/themeInit.js)
  const E2E_DATE = /^\d{4}-\d{2}-\d{2}$/.test(process.env.E2E_DATE || '') ? process.env.E2E_DATE : null;
  if (E2E_DATE) {
    await send('Page.addScriptToEvaluateOnNewDocument', { source: `try { sessionStorage.setItem('etabli_date_apercu', '${E2E_DATE}'); } catch (_) {}` });
    console.log(`(date simulée : ${E2E_DATE})`);
    await step('Événement saisonnier : décor, calendrier, palier de fête', async () => {
      await goto(BASE + 'index.html');
      await waitFor('window.MathsApp && window.MathsEvents');
      const active = await evaluate('!!MathsEvents.active()');
      if (!active) return 'hors période : rien à afficher';
      await waitFor('document.querySelector("#home-event .advent-cell")', 8000);
      const home = await evaluate(`({ season: document.documentElement.getAttribute('data-season'), cells: document.querySelectorAll('#home-event .advent-cell').length })`);
      if (!home.season || home.cells !== 24) throw new Error('calendrier ou décor absent : ' + JSON.stringify(home));
      await goto(BASE + 'index.html?chapitre=4G1');
      await waitFor('document.querySelector(".tier-season")', 8000);
      await evaluate('document.querySelector(".tier-season").click()');
      await waitFor('MathsAdaptiveEngine.state.seasonEvent && MathsAdaptiveEngine.state.currentExercise && MathsAdaptiveEngine.state.currentExercise.seasonEvent', 8000);
      const before = await evaluate('JSON.stringify(MathsStorage.getChapterProgress("4G1"))');
      const res = await evaluate(`(() => { const A = MathsAdaptiveEngine, q = A.state.currentExercise;
        const r = A.submitAnswer(q.type === 'mcq' ? q.correctIndex : q.answer); MathsApp.applyAnswerResult(r, q);
        return { ok: r.isCorrect, tag: document.querySelector('.exo-tier-tag').textContent }; })()`);
      const after = await evaluate('JSON.stringify(MathsStorage.getChapterProgress("4G1"))');
      if (!res.ok || before !== after) throw new Error('palier de fête : ' + JSON.stringify(res) + (before !== after ? ' (progression modifiée)' : ''));
      return `${home.cells} cases, ${res.tag.trim()}`;
    });
  }

  await step('Présentation de fête : ouverture une seule fois, fermeture au clavier', async () => {
    await goto(BASE + 'index.html');
    await waitFor('window.MathsApp && window.MathsEvents');
    const a = await evaluate('(() => { const x = MathsEvents.announcement(); return x ? x.phase : null; })()');
    if (!a) return 'aucune fête annoncée à cette date';
    await evaluate(`sessionStorage.setItem('e2e_annonce', '1'); sessionStorage.removeItem('etabli_annonce_session'); localStorage.removeItem('etabli_annonce_saison'); true`);
    await goto(BASE + 'index.html');
    await waitFor('document.querySelector(".season-announce")', 8000);
    const info = await evaluate(`({ title: document.getElementById('season-announce-title').textContent, focus: document.activeElement && document.activeElement.getAttribute('data-announce') })`);
    if (info.focus !== 'ok') throw new Error('le bouton principal n’a pas le focus');
    await evaluate(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); true`);
    if (await evaluate('!!document.querySelector(".season-announce")')) throw new Error('Échap ne ferme pas la présentation');
    await evaluate(`sessionStorage.removeItem('etabli_annonce_session'); true`);
    await goto(BASE + 'index.html');
    await waitFor('window.MathsApp && window.MathsEvents');
    await new Promise(r => setTimeout(r, 1300));
    const again = await evaluate('!!document.querySelector(".season-announce")');
    await evaluate(`sessionStorage.removeItem('e2e_annonce'); sessionStorage.setItem('etabli_annonce_session', '1'); true`);
    if (again) throw new Error('présentation réaffichée alors qu’elle a déjà été vue');
    return `${a === 'before' ? 'avant' : 'pendant'} : « ${info.title.trim()} »`;
  });

  await step('Épiphanie : la fève est visible et cliquable à toutes les largeurs', async () => {
    if (!isLocal()) return 'non jouée en ligne : la date ne se simule qu’en local';
    for (const [w, h, mobile] of [[390, 844, true], [820, 1180, true], [1440, 900, false]]) {
      await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile });
      await goto(`${BASE}index.html?date=2027-01-06&chapitre=4N1&onglet=train`);
      await waitFor('window.MathsApp && window.MathsEvents && MathsApp.currentChapterId === "4N1" && document.querySelector("#exercise-statement-box h3")', 15000);
      await evaluate(`MathsApp.selectChapter(MathsEvents.feveChapter(MATHS_CHAPTERS.filter(c => MathsApp.chapterInLevel(c, MathsApp.currentLevel)).map(c => c.id), MathsApp.currentLevel)); true`);
      await waitFor('document.getElementById("season-feve")', 8000);
      await sleep(400);
      const on = await evaluate(`(() => { const f = document.getElementById('season-feve'); const r = f.getClientRects()[0]; if (!r) return 'invisible'; const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return t && f.contains(t) ? 'ok' : 'recouverte'; })()`);
      if (on !== 'ok') throw new Error(`fève ${on} à ${w} px`);
    }
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await goto(`${BASE}index.html?date=${E2E_DATE || ''}`);
    await waitFor('!!window.MathsApp', 8000);
  });

  await step('Accueil : chargement sans données de niveau superflues', async () => {
    await goto(BASE + 'index.html');
    await waitFor('window.MathsApp && document.getElementById("home-view").style.display !== "none"');
    const n = await evaluate('performance.getEntriesByType("resource").filter(e => /\\/js\\//.test(e.name)).reduce((s, e) => s + (e.transferSize || e.encodedBodySize || 0), 0)');
    await shot('01_accueil');
    return `${Math.round(n / 1024)} Ko de JS transférés`;
  });

  // --- Chargement chapitre par chapitre (5e, 4e, 3e) ---
  const jsLoaded = `performance.getEntriesByType('resource').map(e => e.name).filter(n => /\\/js\\//.test(n)).map(n => n.replace(/.*\\/js\\//, '').replace(/\\?.*/, ''))`;
  const domScripts = `[...document.scripts].map(s => s.src).filter(s => /chapitres/.test(s)).map(s => s.replace(/.*\\//, '').replace(/\\?.*/, ''))`;
  const statementOf = `((document.querySelector('#exercise-statement-box .exo-body') || {}).textContent || '').trim()`;

  await step('Chapitre seul : premier exercice de 5e sans le reste de la classe', async () => {
    await goto(BASE + 'index.html');
    await waitFor('window.MathsApp && window.MathsApp.isHomeView');
    if (await evaluate(`${domScripts}.length`)) throw new Error('morceaux chargés dès l’accueil sur un profil neuf');
    await evaluate(`window.MathsApp.switchLevel('5eme', true); true`);
    await waitFor(`${statementOf}.length > 5`);
    const scripts = (await evaluate(domScripts)).sort().join(' ');
    if (scripts !== '5N1-contenu.js 5N1-exercices.js commun.js') throw new Error('scripts exécutés : ' + scripts);
    if ((await evaluate(jsLoaded)).some(n => /randomGenerators|data_5eme|ds_bank/.test(n))) throw new Error('fichiers de classe entière téléchargés');
    return scripts;
  });

  await step('Chapitre seul : la suite se prépare sans être exécutée', async () => {
    await waitFor(`${jsLoaded}.filter(n => /5eme\\/.*-exercices/.test(n)).length === 17`, 25000);
    const run = await evaluate(`${domScripts}.length`);
    if (run !== 3) throw new Error(`${run} morceaux exécutés au lieu de 3`);
    if ((await evaluate(jsLoaded)).some(n => /-devoirs/.test(n))) throw new Error('devoirs préparés sans application installée');
    return '17 chapitres en cache';
  });

  await step('Chapitres enchaînés très vite : seul le dernier s’affiche', async () => {
    await evaluate(`['4N1', '4G1', 'N1', '4G2'].forEach(id => window.MathsApp.selectChapter(id)); true`);
    await waitFor(`window.MathsAdaptiveEngine.state.chapterId === '4G2' && ${statementOf}.length > 5`);
    await sleep(800);
    const st = await evaluate(`({ app: window.MathsApp.currentChapterId, engine: window.MathsAdaptiveEngine.state.chapterId, level: window.MathsApp.currentLevel, url: location.search })`);
    if (st.app !== '4G2' || st.engine !== '4G2' || st.level !== '4eme' || !st.url.includes('4G2')) throw new Error(JSON.stringify(st));
    return st.url;
  });

  await step('Échec réseau : message, bouton « Réessayer », puis reprise', async () => {
    await goto(BASE + 'index.html');
    await waitFor('window.MathsApp && window.MathsApp.isHomeView');
    const known = errors.length;
    await send('Network.enable');
    await send('Network.setBypassServiceWorker', { bypass: true });
    await send('Network.setCacheDisabled', { cacheDisabled: true });
    await send('Network.setBlockedURLs', { urls: ['*G3-exercices.js*'] });
    await evaluate(`window.MathsApp.selectChapter('G3'); true`);
    const retry = `document.querySelector('#exercise-statement-box [data-click="MathsApp.selectChapter"]')`;
    await waitFor(`!!${retry}`);
    await send('Network.setBlockedURLs', { urls: [] });
    await evaluate(`${retry}.click(); true`);
    await waitFor(`window.MathsAdaptiveEngine.state.chapterId === 'G3' && ${statementOf}.length > 5`);
    const visible = await evaluate(`getComputedStyle(document.querySelector('.adaptive-control-panel')).visibility`);
    await send('Network.setCacheDisabled', { cacheDisabled: false });
    await send('Network.setBypassServiceWorker', { bypass: false });
    errors.splice(known); // l'échec provoqué est normal
    if (visible !== 'visible') throw new Error('paliers restés masqués');
    return 'G3 ouvert à la deuxième tentative';
  });

  await step('Série partagée (&seed=) : mêmes questions, chapitre déjà en mémoire ou non', async () => {
    const url = BASE + 'index.html?chapitre=5G2&palier=1&seed=classe42';
    const series = `(() => { const out = []; const E = window.MathsAdaptiveEngine; for (let i = 0; i < 5; i++) { out.push(E.state.currentExercise.statement); E.nextExercise(); } return JSON.stringify(out); })()`;
    const runs = [];
    for (let i = 0; i < 2; i++) {
      if (i === 0) await evaluate(`(async () => { for (const k of await caches.keys()) await caches.delete(k); return true; })()`);
      await goto(url);
      await waitFor(`window.MathsAdaptiveEngine.state.chapterId === '5G2' && ${statementOf}.length > 5`);
      await sleep(600);
      runs.push(await evaluate(series));
    }
    if (runs[0] !== runs[1] || runs[0].length < 100) throw new Error('séries différentes');
    return 'identiques';
  });

  await step('Outils sur des chapitres non chargés : rituel, devoir, flashcards, brevet blanc', async () => {
    await goto(BASE + 'index.html?chapitre=4N1');
    await waitFor(`${statementOf}.length > 5`);
    await evaluate(`window.MathsApp.openDiaporamaModal('4G2'); true`);
    await waitFor(`document.getElementById('diaporama-modal').style.display !== 'none'`);
    await evaluate(`document.querySelectorAll('input[name="diapo-chap"]').forEach(c => { c.checked = ['4G2', '4P1'].includes(c.value); }); window.MathsDiaporama.start(); true`);
    await waitFor(`(window.MathsDiaporama.state.questions || []).length > 0`);
    const from = await evaluate(`[...new Set(window.MathsDiaporama.state.questions.map(q => q.chapterId))].sort().join()`);
    if (from !== '4G2,4P1') throw new Error('rituel : ' + from);
    await evaluate(`window.MathsDiaporama.closeModal(); window.MathsApp.openQuizModal('4G3', false); true`);
    await waitFor(`!!window.MathsQuizGenerator && document.getElementById('quiz-modal').style.display !== 'none'`);
    await evaluate(`window.MathsQuizGenerator.generate(); true`);
    await waitFor(`document.querySelectorAll('#quiz-preview-content .quiz-q-card').length > 0`);
    await evaluate(`window.MathsQuizGenerator.closeModal(); window.MathsApp.openFlashcardsModal('4N1'); true`);
    await waitFor(`document.getElementById('flashcards-modal').style.display === 'flex'`);
    await evaluate(`window.MathsFlashcards.closeModal(); window.MathsApp.switchLevel('3eme', true); true`);
    await waitFor(ready('3eme'));
    await evaluate(`window.MathsApp.openQuizModal('N1', false); document.getElementById('quiz-count-select').value = 'dnb-20'; window.MathsQuizGenerator.generate(); true`);
    await waitFor(`[...document.querySelectorAll('.quiz-questions-grid .quiz-q-badge')].filter(b => /^Exercice/.test(b.textContent)).length === 3`, 15000);
    await evaluate(`window.MathsQuizGenerator.closeModal(); true`);
    return 'OK';
  });

  await step('Outils absents du démarrage : première ouverture, échec réseau puis reprise, labo', async () => {
    const tools = ['MathsDiaporama', 'MathsQuizGenerator', 'MathsFlashcards', 'MathVisualizer', 'ProofEngine'];
    await goto(BASE + 'index.html?chapitre=L2-CAL');
    await waitFor(`${statementOf}.length > 5`);
    const early = await evaluate(`${JSON.stringify(tools)}.filter(t => window[t])`);
    if (early.length) throw new Error('chargés au démarrage : ' + early);
    const before = errors.length;
    await send('Network.enable');
    await send('Network.setBypassServiceWorker', { bypass: true });
    await send('Network.setCacheDisabled', { cacheDisabled: true });
    await send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
    await evaluate(`document.getElementById('btn-open-diaporama').click(); true`);
    await waitFor(`/Impossible de charger/.test(document.body.textContent)`);
    await send('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
    await send('Network.setBypassServiceWorker', { bypass: false });
    await send('Network.setCacheDisabled', { cacheDisabled: false });
    errors.splice(before); // l'échec provoqué
    for (const [button, modal, close] of [['btn-open-diaporama', 'diaporama-modal', 'MathsDiaporama.closeModal'], ['btn-open-quiz', 'quiz-modal', 'MathsQuizGenerator.closeModal'],
      ['btn-open-flashcards', 'flashcards-modal', 'MathsFlashcards.closeModal'], ['btn-open-visualizer', 'visualizer-modal', 'MathsApp.closeVisualizerModal']]) {
      await evaluate(`document.getElementById('${button}').click(); true`);
      await waitFor(`getComputedStyle(document.getElementById('${modal}')).display !== 'none'`);
      if (button === 'btn-open-visualizer') await waitFor(`!!window.MathVisualizer`);
      await evaluate(`window.${close}(); true`);
    }
    await evaluate(`window.MathsApp.switchTab('course'); true`);
    await waitFor(`!!document.querySelector('.btn-sm-flashcards')`);
    await evaluate(`document.querySelector('.btn-sm-flashcards').click(); true`);
    await waitFor(`getComputedStyle(document.getElementById('flashcards-modal')).display !== 'none'`);
    await evaluate(`window.MathsFlashcards.closeModal(); true`);
    await evaluate(`window.MathsApp.renderProofEngineUI(); true`);
    await waitFor(`!!window.ProofEngine && document.querySelectorAll('#proof-steps-container .proof-step-item').length > 1`);
    const missing = await evaluate(`${JSON.stringify(tools)}.filter(t => !window[t])`);
    if (missing.length) throw new Error('jamais chargés : ' + missing);
    return tools.length + ' outils';
  });

  // --- Destructeur de lacunes : répond par le vrai formulaire, la date avance avec ?date= ---
  const lacQuestion = `(window.MathsLacunesUi && !!MathsLacunesUi._q)`;
  const lacText = () => evaluate(`document.getElementById('lacunes-body').innerText`);
  const lacChapters = () => evaluate(`JSON.stringify(MathsStorage.load().chapters)`);
  async function lacAnswer(ok) {
    await waitFor(lacQuestion);
    await evaluate(ok === null ? `document.getElementById('lac-idk').click(); true`
      : `(() => { const i = document.getElementById('lac-input'); i.value = ${ok ? 'String(MathsLacunesUi._q.q.answer)' : "'987654321'"}; document.querySelector('.lac-form').requestSubmit(); return true; })()`);
  }
  const lacNext = async () => { await waitFor(`!!document.getElementById('lac-next')`); await evaluate(`document.getElementById('lac-next').click(); true`); };
  const lacClick = (text) => evaluate(`(() => { const b = [...document.querySelectorAll('#lacunes-body button')].find(x => x.textContent.includes(${JSON.stringify(text)})); if (!b) throw new Error('bouton absent : ' + ${JSON.stringify(text)}); b.click(); return true; })()`);
  const lacOpen = async (date) => {
    await goto(`${BASE}?date=${date}`);
    await evaluate(`MathsApp.openLacunes(); true`);
    await waitFor(`!!document.querySelector('#lacunes-body .lac-title')`);
  };

  await step('Lacunes : test d’un domaine, pause, reprise, rien dans les chapitres', async () => {
    await goto(BASE);
    await evaluate('localStorage.clear(); true');
    await lacOpen('2026-11-17');
    const tools = await evaluate(`performance.getEntriesByType('resource').filter(r => /acunes/.test(r.name)).length`);
    if (tools < 3) throw new Error('fichiers de l’outil non chargés à la demande');
    await evaluate(`MathsLacunesUi.setLevel('4eme'); true`);
    const before = await lacChapters();
    await lacClick('Fractions');
    await lacAnswer(false);
    await sleep(200);
    await waitFor(lacQuestion);
    await shot('lacunes-question');
    await lacClick('Faire une pause');
    await goto(BASE + '?date=2026-11-17');
    await lacOpen('2026-11-17');
    if (!/Test en pause/.test(await lacText())) throw new Error('reprise non proposée');
    await lacClick('Reprendre');
    await waitFor(lacQuestion);
    if (!/question 2/.test(await lacText())) throw new Error('la reprise ne continue pas à la question 2');
    let n = 1;
    while (n < 16) {
      // Manquent : fractions égales et fraction d'une quantité ; le reste est acquis
      await waitFor(`${lacQuestion} || !!document.querySelector('.lac-list')`);
      if (!(await evaluate(lacQuestion))) break;
      const id = await evaluate(`MathsLacunes.nextSkill(MathsStorage.getLacunes().test)`);
      await lacAnswer(['fra-egales', 'fra-multiples', 'fra-quelconques', 'fra-comparer', 'fra-quantite'].includes(id) ? null : true);
      n++;
      await sleep(80);
    }
    await waitFor(`!!document.querySelector('.lac-first')`);
    await shot('lacunes-acquis');
    if (await lacChapters() !== before) throw new Error('le test a modifié la progression des chapitres');
    // Questions ratées : revues après un rechargement, avec la réponse donnée et la correction
    await lacClick('questions ratées');
    await waitFor(`document.querySelectorAll('#lacunes-body .lac-review').length > 1`);
    await evaluate(`document.querySelector('.lac-review details').open = true; true`);
    await shot('lacunes-ratees');
    const missed = await evaluate(`document.querySelectorAll('#lacunes-body .lac-review').length`);
    const kept = await evaluate(`MathsStorage.getLacunes().review.items.length`);
    if (missed !== kept || !/987654321/.test(await lacText())) throw new Error(`questions ratées : ${missed} affichées sur ${kept}`);
    await lacClick('Retour');
    await waitFor(`!!document.querySelector('.lac-first')`);
    const skills = await evaluate(`MathsStorage.getLacunes().skills`);
    if (skills['fra-egales'].st !== 'lacune') throw new Error(`fra-egales : ${JSON.stringify(skills['fra-egales'])}`);
    // Bilan imprimé : la feuille seule, puis plus rien dans la page
    await evaluate(`window.print = () => {}; true`);
    await lacClick('Imprimer ce bilan');
    await send('Emulation.setEmulatedMedia', { media: 'print' });
    const sheet = await evaluate(`(() => { const s = document.getElementById('lac-print'); const seen = [...document.body.children].filter(x => getComputedStyle(x).display !== 'none').map(x => x.id || x.tagName);
      return { seen: seen.join(), rows: s.querySelectorAll('tbody tr').length, todo: s.querySelectorAll('ol li').length, wide: s.scrollWidth - s.clientWidth, text: s.innerText }; })()`);
    await shot('lacunes-bilan-imprime', 700, 1000);
    await send('Emulation.setEmulatedMedia', { media: '' });
    await evaluate(`window.dispatchEvent(new Event('afterprint')); true`);
    const gaps = Object.values(skills).filter((s) => ['lacune', 'fragile'].includes(s.st)).length;
    if (sheet.seen !== 'lac-print' || sheet.rows !== 1 || sheet.todo !== gaps || sheet.wide > 0 || !/Bilan de mes acquis · Fractions/.test(sheet.text) || /undefined|null|NaN/.test(sheet.text)) throw new Error(`bilan imprimé : ${JSON.stringify(sheet)}`);
    if (await evaluate(`!!document.getElementById('lac-print') || document.body.classList.contains('lacunes-printing')`)) throw new Error('bilan imprimé resté dans la page');
    return `${n} questions, première réparation : ${await evaluate(`document.querySelector('.lac-first-name').textContent`)}`;
  });

  await step('Lacunes : réparation comptée dans le chapitre, retour à l’exemple après deux échecs', async () => {
    await lacOpen('2026-11-17');
    await evaluate(`MathsLacunesUi.repair('fra-egales'); true`);
    await waitFor(`!!document.querySelector('.lac-lesson')`);
    await shot('lacunes-exemple');
    const before = await lacChapters();
    await lacClick('J\'ai compris');
    await waitFor(lacQuestion);
    if (!(await evaluate(`!!document.querySelector('.lac-help')`))) throw new Error('question guidée sans aide');
    await lacAnswer(true);
    await lacNext();
    if (await lacChapters() !== before) throw new Error('la question guidée compte dans le chapitre');
    await lacAnswer(false);
    await shot('lacunes-correction');
    await lacNext();
    await lacAnswer(null);
    await lacNext();
    await waitFor(`/On reprend plus tranquillement/.test(document.getElementById('lacunes-body').innerText)`);
    await lacClick('Revoir l\'exemple');
    await waitFor(`!!document.querySelector('.lac-lesson')`);
    await lacClick('J\'ai compris');
    await lacAnswer(true);
    await lacNext();
    for (let k = 0; k < 4; k++) { await lacAnswer(true); await lacNext(); }
    await waitFor(`/c'est réparé/.test(document.getElementById('lacunes-body').innerText)`);
    await shot('lacunes-reparee');
    const p = await evaluate(`MathsStorage.getChapterProgress('6N6')`);
    if (p.attempts !== 6 || p.tierWindows[2].length !== 6 || p.flawless !== true) throw new Error(`trace dans 6N6 : ${JSON.stringify(p)}`);
    return `6N6 : ${p.attempts} réponses comptées, contrôle le ${await evaluate(`MathsStorage.getLacunes().skills['fra-egales'].due`)}`;
  });

  await step('Lacunes : contrôles à J+3, J+10 et J+30, accueil, lacune détruite et badge', async () => {
    if (!isLocal()) return 'non jouée en ligne : la date ne se simule qu’en local';
    const seen = [];
    for (const date of ['2026-11-20', '2026-11-27', '2026-12-17']) {
      await goto(`${BASE}?date=${date}`);
      await waitFor(`!!document.querySelector('.home-lacunes.is-due')`);
      seen.push(await evaluate(`document.getElementById('home-lacunes-sub').textContent.slice(0, 26)`));
      if (date === '2026-11-20') await shot('lacunes-accueil');
      const before = await lacChapters();
      await evaluate(`document.getElementById('home-lacunes-btn').click(); true`);
      await waitFor(`!!document.querySelector('#lacunes-body .lac-title')`);
      await lacClick('Vérifier');
      await lacAnswer(true); await lacNext();
      await lacAnswer(true); await lacNext();
      await waitFor(`/Vérification terminée/.test(document.getElementById('lacunes-body').innerText)`);
      if (await lacChapters() !== before) throw new Error('un contrôle a modifié la progression des chapitres');
    }
    await shot('lacunes-detruite');
    const book = await evaluate(`MathsStorage.getLacunes()`);
    if (book.won.join() !== 'fra-egales') throw new Error(`lacunes détruites : ${book.won}`);
    if (!(await evaluate(`MathsStorage.load().badgeLevels.lacunes`))) throw new Error('badge non attribué');
    return seen[0];
  });

  await step('Lacunes : méthode du cours affichée pour chaque compétence, « Continuer » jusqu’à 20', async () => {
    await lacOpen('2026-11-17');
    const missing = await evaluate(`(async () => {
      const list = MATHS_LACUNES.skills.filter(s => s.method);
      await MathsDataLoader.ensureChapters([...new Set(list.map(s => s.method[0]))], ['contenu']);
      return list.filter(s => !MathsLacunesUi._lesson(s.id).steps.length || !MathsLacunesUi._lessonHtml(s.id)).map(s => s.id);
    })()`);
    if (missing.length) throw new Error(`sans méthode : ${missing}`);
    await evaluate(`localStorage.clear(); MathsLacunesUi.setLevel('4eme'); MathsLacunesUi.repair('rel-soustraction'); true`);
    await waitFor(`document.querySelectorAll('#lacunes-body .method-step-item').length >= 3`);
    await shot('lacunes-methode');
    await evaluate(`MathsLacunesUi.setLevel('2nde'); MathsLacunesUi.startTest('litteral'); true`);
    for (let n = 0; n < 15; n++) { await lacAnswer(n % 3 !== 2); await sleep(60); await waitFor(`${lacQuestion} || !!document.querySelector('.lac-list')`); }
    await lacClick('Continuer (5 questions au plus)');
    await waitFor(lacQuestion);
    if (!/question 16/.test(await lacText()) || !/20 questions au plus/.test(await lacText())) throw new Error('« Continuer » ne reprend pas à la question 16');
    return 'question 16 sur 20';
  });

  await step('Lacunes : lycée et supérieur, chaque compétence avec les morceaux du site', async () => {
    await lacOpen('2026-11-17');
    const res = JSON.parse(await evaluate(`(async () => {
      const list = MATHS_LACUNES.skills.filter(s => MATHS_LACUNES.domains[s.domain].cycle !== 'college');
      const bad = [];
      const box = document.createElement('div');
      for (const s of list) {
        await MathsDataLoader.ensureChapters(MathsLacunes.chaptersOf(s.id), ['exercices']);
        if (s.method) await MathsDataLoader.ensureChapters([s.method[0]], ['contenu']);
        const q = MathsLacunes.question(s.id);
        if (!q) { bad.push(s.id + ' : aucune question'); continue; }
        box.innerHTML = MathsLacunesUi._lessonHtml(s.id) + MathsLacunesUi.html(q.statement) + MathsLacunesUi.html(q.solution);
        MathsRenderer.renderElement(box);
        if (box.querySelector('.katex-error') || /\\$/.test(box.textContent)) bad.push(s.id + ' : formule');
      }
      return JSON.stringify([list.length, bad]);
    })()`));
    if (res[1].length) throw new Error(res[1].join(' ; '));
    return `${res[0]} compétences`;
  });

  await step('Lacunes : bilan du lycée en L1, 1re techno reprise après rechargement', async () => {
    await evaluate(`localStorage.clear(); MathsLacunesUi.setLevel('L1'); true`);
    await shot('lacunes-l1-accueil', 1280, 1000);
    if (await evaluate(`document.querySelectorAll('#lacunes-body .lac-cycle:not(.lac-class)').length`) !== 2) throw new Error('cycles');
    await lacClick('Bilan du lycée');
    for (let n = 0; n < 4; n++) { await lacAnswer(n % 2 ? null : true); await sleep(150); await waitFor(lacQuestion); }
    if (!/Bilan du lycée · question 5/.test(await lacText())) throw new Error('question 5 attendue');
    await evaluate(`MathsLacunesUi.endTest(); true`);
    await shot('lacunes-l1-acquis', 1280, 1000);
    // Après un bilan : ce qui est vérifié est dit, et la suite se fait domaine par domaine
    if (!/\d+ sur \d+ compétences vérifiées/.test(await lacText())) throw new Error('part vérifiée absente');
    await send('Emulation.setDeviceMetricsOverride', { width: 360, height: 740, deviceScaleFactor: 1, mobile: true });
    if (await evaluate(`(() => { const b = document.getElementById('lacunes-body'); return b.scrollWidth - b.clientWidth; })()`) > 0) throw new Error('débordement de la carte des acquis');
    await shot('lacunes-l1-acquis-tel', 360, 740, true);
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await lacClick('Compléter :');
    await waitFor(lacQuestion);
    if (!/question 1/.test(await lacText()) || await evaluate(`MathsLacunes.isWide(MathsStorage.getLacunes().test.scope)`)) throw new Error('« Compléter » doit ouvrir un seul domaine');
    await evaluate(`MathsLacunesUi.repair('exr-matrices'); true`);
    await waitFor(`document.querySelectorAll('#lacunes-body .method-step-item').length >= 3`);
    await shot('lacunes-l1-rappel', 1280, 1000);
    await evaluate(`localStorage.clear(); MathsLacunesUi.setLevel('1techno'); MathsLacunesUi.startTest('litteral'); true`);
    await lacAnswer(true);
    await sleep(200);
    await lacOpen('2026-11-17');
    await lacClick('Reprendre');
    await waitFor(lacQuestion);
    if (!/question 2/.test(await lacText())) throw new Error('test en pause perdu en 1re techno');
    for (const [name, w, h] of [['tel', 360, 740], ['tablette', 1024, 700]]) {
      await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: true });
      await evaluate(`MathsLacunesUi.setLevel('L3'); true`);
      const over = `(() => { const b = document.getElementById('lacunes-body'); return b.scrollWidth - b.clientWidth; })()`;
      if (await evaluate(over) > 0) throw new Error(`${name} : débordement à l'accueil`);
      await shot(`lacunes-l3-${name}`, w, h, true);
      for (const id of ['lin-produit', 'exr-matrices', 'pyt-seuil', 'lin-systeme', 'cal-chasles', 'int-limite']) {
        await evaluate(`MathsLacunesUi.repair('${id}'); true`);
        await waitFor(`document.querySelectorAll('#lacunes-body .method-step-item').length >= 3 && document.querySelector('#lacunes-body .lac-title').textContent.startsWith(MathsLacunes.skill('${id}').label.slice(0, 15))`);
        if (await evaluate(over) > 0) throw new Error(`${name} : débordement, rappel ${id}`);
        await evaluate(`MathsLacunesUi.guided('${id}'); true`);
        await waitFor(lacQuestion);
        if (await evaluate(over) > 0) throw new Error(`${name} : débordement, question ${id}`);
        if (id === 'lin-produit') await shot(`lacunes-l3-${name}-question`, w, h, true);
      }
    }
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await evaluate('localStorage.clear(); true');
    return 'L1, 1re techno, L3 sur téléphone et tablette';
  });

  await step('Lacunes : lien ?mode=lacunes sur un profil neuf, puis fermeture', async () => {
    await evaluate('localStorage.clear(); true');
    await goto(`${BASE}?mode=lacunes`);
    await waitFor(`!!document.querySelector('#lacunes-body .lac-title')`);
    await evaluate(`document.querySelector('#lacunes-modal .modal-close-btn').click(); true`);
    await sleep(400);
    const view = await evaluate(`JSON.stringify([MathsApp.isHomeView, document.getElementById('home-view').style.display, document.getElementById('lacunes-modal').style.display])`);
    if (view !== '[true,"flex","none"]') throw new Error(`vue après fermeture : ${view}`);
    return 'retour à l’accueil';
  });

  await step('Lacunes : téléphone et tablette, clavier mathématique, Entrée, Retour, hors connexion', async () => {
    const overflow = () => evaluate(`document.documentElement.scrollWidth - innerWidth + Math.max(0, document.getElementById('lacunes-body').scrollWidth - document.getElementById('lacunes-body').clientWidth)`);
    for (const [name, w, h] of [['tel', 360, 740], ['tablette', 1024, 700]]) {
      await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: true });
      await lacOpen('2026-11-17');
      if (await overflow() > 0) throw new Error(`${name} : débordement à l'accueil de l'outil`);
      await shot(`lacunes-${name}-accueil`, w, h, true);
      await evaluate(`MathsLacunesUi.startTest('relatifs'); true`);
      await waitFor(lacQuestion);
      await evaluate(`MathsLacunesUi._keyboard || document.getElementById('lac-kb-toggle').click(); document.querySelector('#lac-keyboard [data-val="7"]').click(); document.querySelector('#lac-keyboard [data-val="4"]').click(); document.querySelector('#lac-keyboard [data-action="backspace"]').click(); true`);
      if (await evaluate(`document.getElementById('lac-input').value`) !== '7') throw new Error('clavier mathématique');
      if (await overflow() > 0) throw new Error(`${name} : débordement sur une question`);
      await shot(`lacunes-${name}-question`, w, h, true);
      const n = await evaluate(`MathsStorage.getLacunes().test.answers.length`);
      await evaluate(`document.querySelector('#lac-keyboard [data-action="enter"]').click(); true`);
      await waitFor(`MathsStorage.getLacunes().test.answers.length === ${n + 1} && ${lacQuestion}`);
    }
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    // Coupure du réseau en plein test : les exercices suivants sont déjà là
    await sleep(2500);
    await send('Network.enable');
    await send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
    try {
      await lacAnswer(true);
      await sleep(150);
      await waitFor(lacQuestion);
    } finally {
      await send('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
    }
    await evaluate('history.back(); true');
    await waitFor(`document.getElementById('lacunes-modal').style.display === 'none'`);
    return 'sans débordement';
  });

  await step('Séance mélangée : dix questions, bilan, chapitres comptés, téléphone', async () => {
    await send('Emulation.setDeviceMetricsOverride', { width: 360, height: 740, deviceScaleFactor: 1, mobile: true });
    await goto(BASE);
    await evaluate('localStorage.clear(); true');
    await goto(BASE + '?mode=melange');
    await waitFor("!!document.querySelector('#mix-body .mix-chapter')");
    await evaluate("(() => { const b = [...document.querySelectorAll('.mix-chapter input')]; b.forEach((x, i) => { x.checked = i < 3; }); return true; })()");
    await shot('melange-tel-choix', 360, 740, true);
    await evaluate('MathsMixUi.start(); true');
    const wide = [];
    for (let k = 0; k < 10; k++) {
      await waitFor('!!(window.MathsMixUi && MathsMixUi._q)');
      wide.push(await evaluate("document.documentElement.scrollWidth - innerWidth + Math.max(0, document.getElementById('mix-body').scrollWidth - document.getElementById('mix-body').clientWidth)"));
      if (k === 0) await shot('melange-tel-question', 360, 740, true);
      await evaluate("(() => { const m = document.getElementById('mix-body'); const i = m.querySelector('#lac-input'); i.value = " + (k === 4 ? "'987654321'" : 'String(MathsMixUi._q.q.answer)') + "; m.querySelector('.lac-form').requestSubmit(); return true; })()");
      await waitFor("!!document.getElementById('lac-next')");
      await evaluate("document.getElementById('lac-next').click(); true");
    }
    await waitFor("/Séance terminée/i.test(document.getElementById('mix-body').innerText)");
    await sleep(300);
    await evaluate("(() => { const b = [...document.querySelectorAll('button')].find((x) => /^Continuer/.test(x.textContent.trim()) && x.offsetParent); if (b) b.click(); return true; })()");
    await shot('melange-tel-bilan', 360, 740, true);
    const end = await evaluate("({ text: document.getElementById('mix-body').innerText, n: Object.values(MathsStorage.load().chapters).reduce((s, c) => s + (c.attempts || 0), 0), mix: MathsStorage.getMix() })");
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    if (Math.max(...wide) > 0) throw new Error('débordement : ' + wide.join());
    if (!/9 bonnes réponses sur 10/.test(end.text) || /undefined|NaN/.test(end.text)) throw new Error('bilan : ' + end.text.slice(0, 200));
    if (end.n !== 10 || end.mix.sessions !== 1) throw new Error('réponses comptées : ' + JSON.stringify(end));
    return '9 sur 10, trois chapitres';
  });

  await step('Séance mélangée en 2nde : une correction à chaque question, avec ou sans aide à la saisie', async () => {
    await goto(BASE);
    await evaluate('localStorage.clear(); true');
    await goto(BASE + '?chapitre=2N1');
    await waitFor("window.MathsApp && MathsApp.currentChapterId === '2N1' && !!MathsAdaptiveEngine.state.currentExercise");
    await goto(BASE + '?mode=melange');
    await waitFor("!!document.querySelector('#mix-body .mix-chapter')");
    await evaluate("(() => { [...document.querySelectorAll('.mix-chapter input')].forEach((x, i) => { x.checked = i < 4; }); MathsMixUi.start(); return true; })()");
    let bare = 0;
    for (let k = 0; k < 10; k++) {
      await waitFor('!!(window.MathsMixUi && MathsMixUi._q)');
      bare += await evaluate("(() => { const m = document.getElementById('mix-body'), n = m.querySelector('.input-tip') ? 0 : 1; m.querySelector('#lac-input').value = String(MathsMixUi._q.q.answer); m.querySelector('.lac-form').requestSubmit(); return n; })()");
      await waitFor("!!document.getElementById('lac-next')");
      await evaluate("document.getElementById('lac-next').click(); true");
    }
    if (!bare) throw new Error('aucune question sans aide : le cas visé n’est pas essayé');
    return `${bare} questions sur 10 sans aide`;
  });

  await step('Tableaux au téléphone : entiers si possible, sans mot coupé', async () => {
    await send('Emulation.setDeviceMetricsOverride', { width: 360, height: 740, deviceScaleFactor: 1, mobile: true });
    await goto(BASE + '?chapitre=N3&onglet=fiches');
    await waitFor("window.MathsApp && MathsApp.currentChapterId === 'N3' && !!document.querySelector('.math-p')");
    const seen = await evaluate(`(async () => {
      const box = document.createElement('div'); document.querySelector('.math-p').parentElement.prepend(box);
      const small = '| Planète | Mercure | Terre | Neptune |\\n|:---|:---:|:---:|:---:|\\n| Distance au Soleil (km) | $5{,}8 \\\\times 10^{7}$ | $1{,}5 \\\\times 10^{8}$ | $4{,}5 \\\\times 10^{9}$ |';
      const large = '| Grandeur | Première | Deuxième | Troisième | Quatrième | Cinquième | Sixième | Septième |\\n|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|\\n| Température | $5{,}8 \\\\times 10^{7}$ | 1 | 2 | 3 | 4 | 5 | 6 |';
      box.innerHTML = MathsRenderer.markdownToHtml(small) + MathsRenderer.markdownToHtml(large); MathsRenderer.renderElement(box);
      await new Promise((r) => setTimeout(r, 400));
      const cut = (cell) => { const r = document.createRange(); r.selectNodeContents(cell); return r.getClientRects().length; };
      const out = [...box.querySelectorAll('.math-table-container')].map((t) => ({ hidden: t.scrollWidth - t.clientWidth, tight: t.classList.contains('is-tight'), firstHead: cut(t.querySelector('th')) }));
      box.remove(); return out;
    })()`);
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    if (seen.length !== 2 || seen[0].hidden > 1 || seen[1].hidden < 2 || seen[1].tight || seen.some((t) => t.firstHead !== 1)) throw new Error(JSON.stringify(seen));
    return 'petit tableau entier, grand tableau qui défile';
  });

  await step('Double clic sur « Valider », cinquième choix au clavier, fiches indisponibles, liste des chapitres au téléphone', async () => {
    await goto(BASE + '?chapitre=4N1&onglet=entrainement');
    await waitFor("window.MathsApp && MathsApp.currentChapterId === '4N1' && !!MathsAdaptiveEngine.state.currentExercise && !!document.querySelector('#exercise-input-zone > *')");
    const put = (q) => evaluate("(() => { MathsAdaptiveEngine.state.currentExercise = Object.assign({ id: 'essai', chapterId: '4N1', tier: 1, title: 'Essai', hint1: 'Indice.', hint2: 'Indice.', solution: 'Correction.' }, " + JSON.stringify(q) + "); MathsAdaptiveEngine.state.mistakesOnCurrent = 0; MathsApp.renderTrainingView(); return true; })()");
    const shown = () => evaluate("({ statement: MathsAdaptiveEngine.state.currentExercise.statement, feedback: document.getElementById('exercise-feedback-zone').innerText, box: document.getElementById('exercise-statement-box').innerText })");
    // Réponse juste, double clic : la correction reste à l'écran
    await put({ type: 'exact', statement: 'Calculer $-3 + 10$.', answer: '7' });
    const at = await evaluate("(() => { document.getElementById('math-user-input').value = '7'; const b = document.getElementById('btn-validate-answer'); b.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()");
    for (const clickCount of [1, 2]) for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x: at.x, y: at.y, button: 'left', clickCount });
    const first = await shown();
    if (!/Bravo/.test(first.feedback) || !/-3 \+ 10/.test(first.statement)) throw new Error('double clic : la correction est sautée (' + JSON.stringify(first).slice(0, 160) + ')');
    // Un QCM à cinq choix se fait aussi au clavier
    await evaluate("(() => { for (const id of ['reward-unlock-modal', 'unlock-modal']) { const m = document.getElementById(id); if (m) m.style.display = 'none'; } return true; })()");
    await put({ type: 'mcq', statement: 'Quel est le cinquième choix ?', options: ['un', 'deux', 'trois', 'quatre', 'cinq'], correctIndex: 4, answer: 'cinq' });
    await evaluate("(() => { if (document.activeElement) document.activeElement.blur(); document.dispatchEvent(new KeyboardEvent('keydown', { key: 'e', bubbles: true })); return true; })()");
    const picked = await evaluate("[...document.querySelectorAll('.mcq-opt-btn')].findIndex((b) => b.classList.contains('selected') || b.getAttribute('aria-pressed') === 'true' || b.getAttribute('aria-checked') === 'true')");
    if (picked !== 4) throw new Error('touche E : choix ' + (picked + 1) + ' au lieu de 5');
    // Fiches indisponibles : l'exercice reste en place
    await evaluate("(() => { MathsApp.showChapterFailure('4N1', 'sheets'); return true; })()");
    if (!/cinquième choix/.test((await shown()).box)) throw new Error('fiches indisponibles : l’exercice a disparu');
    // Accueil du téléphone : « Tous mes chapitres » ouvre la liste
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    await goto(BASE);
    const list = "[...document.querySelectorAll('#home-next button')].find((b) => /^Tous mes chapitres/.test(b.textContent.trim()) && b.getClientRects().length)";
    await waitFor('!!' + list);
    await evaluate(list + '.click(); true');
    await waitFor("(() => { const c = document.querySelector('#sidebar-chapters.mobile-open .chapter-card'); return !!c && c.getClientRects().length > 0; })()");
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    return 'quatre gestes';
  });

  await step('Entraînement : exemple résolu, exercice du même type, « Trouver l’erreur » et schéma', async () => {
    const place = (test) => evaluate("(() => { const E = MathsAdaptiveEngine, G = MathsGenerators; let q = null; for (let k = 0; k < 3000; k++) { const x = G.generateForChapter(MathsApp.currentChapterId, 2); if (x && (" + test + ")) { q = Object.assign(x, { tier: 2 }); break; } } if (!q) return null; E.state.manualTierSelected = true; E.nextExercise(q); MathsApp.renderTrainingView(); return E.state.currentExercise.title; })()");
    await goto(BASE + '?chapitre=4N5&onglet=entrainement');
    await waitFor("window.MathsApp && MathsApp.currentChapterId === '4N5' && !!document.querySelector('#exercise-input-zone')");
    await evaluate("MathsApp.switchTab('train'); true");
    const names = [];
    for (const [test, name] of [["/^Trouver l'erreur/.test(x.title)", 'erreur'], ['/rectangle partagé/.test(x.title)', 'schema']]) {
      const title = await place(test);
      if (!title) throw new Error(name + ' : exercice jamais tiré');
      await waitFor("!!document.getElementById('btn-example')");
      await shot('entrainement-' + name);
      await evaluate("document.getElementById('btn-example').click(); true");
      await waitFor("/Exemple résolu/.test(document.getElementById('exercise-feedback-zone').innerText)");
      await evaluate("document.getElementById('exercise-feedback-zone').scrollIntoView({ block: 'center', behavior: 'instant' }); true");
      await shot('entrainement-' + name + '-exemple');
      if (await evaluate("document.querySelectorAll('.katex-error').length")) throw new Error(name + ' : formule illisible');
      const input = "document.querySelector('#exercise-input-zone input')";
      for (let k = 0; k < 3 && !(await evaluate("!!document.querySelector('.twin-box button')")); k++) {
        await evaluate(input + ".value = '99'; MathsApp.submitCurrentAnswer(); true");
        await sleep(400);
      }
      if (!(await evaluate("!!document.querySelector('.twin-box button')"))) throw new Error(name + ' : pas de second exercice proposé');
      await evaluate("document.querySelector('.twin-box button').click(); true");
      await sleep(300);
      const again = await evaluate('MathsAdaptiveEngine.state.currentExercise.title');
      if (again !== title) throw new Error(name + ' : « ' + title + ' » suivi de « ' + again + ' »');
      names.push(title);
    }
    return names.join(' ; ');
  });

  await step('CAPES : description de la leçon dans l’en-tête et dans la recherche', async () => {
    await goto(BASE + 'index.html?chapitre=capes-07');
    await waitFor(`${statementOf}.length > 5`);
    await waitFor(`document.getElementById('chapter-hero-desc').textContent.length > 20`);
    const word = await evaluate(`(() => { const c = window.MATHS_CHAPTERS.find(x => x.id === 'capes-07'); return c.description.split(/[^A-Za-zÀ-ÿ]+/).filter(w => w.length > 6 && !(c.title + c.shortTitle + c.domainName).toLowerCase().includes(w.toLowerCase()))[0]; })()`);
    await goto(BASE + 'index.html?chapitre=capes-01');
    await waitFor(`${statementOf}.length > 5`);
    await evaluate(`window.MathsApp.searchQuery = ${JSON.stringify(word)}; window.MathsApp.renderChaptersGrid(); true`);
    await waitFor(`document.getElementById('chapters-list-container').innerHTML.includes('capes-07')`);
    await evaluate(`window.MathsApp.searchQuery = ''; window.MathsApp.renderChaptersGrid(); true`);
    return `« ${word} » trouve capes-07`;
  });

  await step('Hors connexion : un autre chapitre de la classe préparée s’ouvre', async () => {
    await goto(BASE + 'index.html?chapitre=5N1');
    await waitFor(`${statementOf}.length > 5`);
    await waitFor(`navigator.serviceWorker.ready.then(() => true)`);
    await goto(BASE + 'index.html?chapitre=5N1'); // page désormais servie par le service worker
    await waitFor(`caches.keys().then(async ks => { let n = 0; for (const k of ks) n += (await (await caches.open(k)).keys()).filter(r => /5eme\\/.*-exercices/.test(r.url)).length; return n >= 17; })`, 25000);
    await send('Network.enable');
    await send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
    try {
      await evaluate(`window.MathsApp.selectChapter('5P2'); true`);
      await waitFor(`window.MathsAdaptiveEngine.state.chapterId === '5P2' && ${statementOf}.length > 5`);
      // Outil jamais ouvert : servi par le pré-cache du service worker
      await evaluate(`window.MathsApp.openDiaporamaModal('5P2'); true`);
      await waitFor(`!!window.MathsDiaporama && document.getElementById('diaporama-modal').style.display !== 'none'`);
      await evaluate(`window.MathsDiaporama.closeModal(); true`);
    } finally {
      await send('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
    }
    return '5P2 et le rituel ouverts sans réseau';
  });

  for (const level of ['6eme', '5eme', '4eme', '3eme', '2nde', '1ere', '1tc', '1techno', 'tale', 'L1', 'L2', 'L3', 'capes', 'agreg', 'crpe', 'sante', 'pass', 'veto']) {
    await step(`Niveau ${level} : chargement + chapitre + exercice`, async () => {
      await evaluate(`window.MathsApp.switchLevel('${level}', true)`);
      await waitFor(`${ready(level)} && window.MathsApp.currentLevel === '${level}'`);
      await sleep(400);
      const chap = await evaluate(`(window.MATHS_CHAPTERS.find(c => c.level === '${level}') || {}).id`);
      await openChapter(chap, 'train');
      await sleep(500);
      const statement = await evaluate(`(document.querySelector('#exercise-statement-box .exo-body') || {}).textContent || ''`);
      if (statement.trim().length < 5) throw new Error(`pas d'énoncé pour ${chap}`);
      const url = await evaluate('location.search');
      if (!url.includes(chap)) throw new Error(`URL non synchronisée (${url})`);
      await evaluate(`window.MathsApp.switchTab('course'); true`);
      await sleep(400);
      const courseLen = await evaluate(`(document.getElementById('tab-course') || document.querySelector('.course-sheet-header') || {textContent:''}).textContent.length`);
      if (level === '6eme' || level === '3eme') await shot(`02_${level}_cours`);
      await evaluate(`window.MathsApp.switchTab('train'); true`);
      return `${chap} — énoncé « ${statement.trim().slice(0, 60)}… » — cours ${courseLen} car.`;
    });
  }

  // Profil sans rien en mémoire à chaque niveau : un morceau oublié se verrait ici
  await step('Tous les chapitres, niveau par niveau : exercice, cours et fiches', async () => {
    const levels = await evaluate(`[...new Set(window.MATHS_CHAPTERS.map(c => c.level || '3eme'))]`);
    const before = errors.length;
    let count = 0;
    for (const level of levels) {
      const ids = await evaluate(`window.MATHS_CHAPTERS.filter(c => (c.level || '3eme') === '${level}').map(c => c.id)`);
      await goto(`${BASE}index.html?chapitre=${ids[0]}`);
      for (const id of ids) {
        await openChapter(id, 'train');
        await waitFor(`window.MathsAdaptiveEngine.state.chapterId === '${id}' && ${statementOf}.length > 5`);
        await evaluate(`window.MathsApp.switchTab('course'); true`);
        await waitFor(`document.getElementById('course-content-container').textContent.length > 400`);
        await evaluate(`window.MathsApp.switchTab('sheets'); true`);
        await waitFor(`window.MathsApp.areChaptersReady(['${id}'], ['devoirs']) && document.getElementById('sheets-content-container').textContent.length > 200`);
        count++;
      }
    }
    if (errors.length > before) throw new Error(errors.slice(before, before + 3).join(' | '));
    return `${count} chapitres, ${levels.length} niveaux`;
  });

  await step('Devoir et rituel sur des chapitres non chargés (6e, 2nde, 1re, L1, CAPES, CRPE, PASS)', async () => {
    const out = [];
    for (const [level, id, other] of [['6eme', '6N1', '6G3'], ['2nde', '2N1', '2S2'], ['1techno', '1T1', '1T5'], ['1ere', '1A1', '1S1'], ['L1', 'L1-LOG', 'L1-GEO'], ['capes', 'capes-01', 'capes-07'], ['crpe', 'crpe-01', 'crpe-09'], ['pass', 'pass-01', 'pass-04']]) {
      await goto(`${BASE}index.html?chapitre=${id}`);
      await waitFor(`${statementOf}.length > 5`);
      await evaluate(`window.MathsApp.openQuizModal('${other}', false); true`);
      await waitFor(`!!window.MathsQuizGenerator && document.getElementById('quiz-modal').style.display !== 'none'`);
      await evaluate(`window.MathsQuizGenerator.generate(); true`);
      await waitFor(`document.querySelectorAll('#quiz-preview-content .quiz-q-card').length > 0`);
      await evaluate(`window.MathsQuizGenerator.closeModal(); window.MathsApp.openDiaporamaModal('${other}'); true`);
      await waitFor(`document.getElementById('diaporama-modal').style.display !== 'none'`);
      await evaluate(`document.querySelectorAll('input[name="diapo-chap"]').forEach(c => { c.checked = c.value === '${other}'; }); window.MathsDiaporama.start(); true`);
      await waitFor(`(window.MathsDiaporama.state.questions || []).length > 0 && window.MathsDiaporama.state.questions.every(q => q.chapterId === '${other}')`);
      await evaluate(`window.MathsDiaporama.closeModal(); true`);
      out.push(other);
    }
    return out.join(', ');
  });

  await step('Réponse fausse puis bonne réponse (saisie exacte)', async () => {
    await evaluate(`window.MathsApp.switchLevel('3eme', false)`);
    await waitFor(`${ready('3eme')}`);
    await openChapter('N1');
    for (let i = 0; i < 30; i++) {
      await evaluate(`window.MathsApp.selectChapter('N1'); window.MathsApp.switchTab('train'); window.MathsAdaptiveEngine.nextExercise(); window.MathsApp.renderTrainingView(); true`);
      if (await evaluate(`window.MathsAdaptiveEngine.state.currentExercise.type === 'exact'`)) break;
    }
    const ex = await evaluate(`({ type: window.MathsAdaptiveEngine.state.currentExercise.type, answer: window.MathsAdaptiveEngine.state.currentExercise.answer })`);
    if (ex.type !== 'exact') return 'pas de question à saisie trouvée (QCM uniquement)';
    const input = `document.querySelector('#exercise-input-zone input')`;
    await evaluate(`${input}.value = 'réponse fausse'; ${input}.dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter', bubbles: true})); true`);
    await sleep(500);
    await evaluate(`(document.querySelector('#exercise-input-zone button.btn-primary, #btn-submit-answer') || {click(){}}).click(); true`);
    await sleep(400);
    const fb1 = await evaluate(`(document.getElementById('exercise-feedback-zone') || {}).className || ''`);
    await shot('03_feedback_faux');
    return `réponse attendue ${ex.answer} — retour : ${fb1}`;
  });

  await step('Fiches & DS : racines, flèches de vecteurs et flèches de variations visibles', async () => {
    const out = [];
    for (const [chap, sel] of [['4N4', '.katex .sqrt svg'], ['2G1', '.katex .accent svg, .katex .accent-body svg, .katex .hide-tail svg'], ['1A3', '.vt-fleche']]) {
      await goto(`${BASE}index.html?chapitre=${chap}&onglet=fiches`);
      await waitFor(`document.querySelectorAll('#sheets-content-container .ws-chip').length > 1`);
      const n = await evaluate(`document.querySelectorAll('#sheets-content-container .ws-chip').length`);
      let seen = 0;
      for (let i = 0; i < n; i++) {
        await evaluate(`MathsApp.selectSheet(${i}); document.querySelectorAll('#sheets-content-container details').forEach(d => { d.open = true; }); true`);
        await sleep(200);
        const h = await evaluate(`[...document.querySelectorAll('#sheets-content-container .ws-body')].flatMap(b => [...b.querySelectorAll('${sel}')]).filter(s => s.parentElement.getClientRects().length).map(s => s.getBoundingClientRect().height)`);
        const flat = h.filter(x => x < 4).length;
        if (flat) throw new Error(`${chap}, fiche ${i + 1} : ${flat} dessin(s) invisible(s) sur ${h.length}`);
        seen += h.length;
      }
      if (!seen) throw new Error(`${chap} : aucun dessin trouvé (${sel})`);
      out.push(`${chap} ${seen}`);
    }
    return out.join(', ');
  });

  await step('Onglets Fiches & DS et Bilan (3e, 6e, Terminale)', async () => {
    const out = [];
    for (const [lvl, chap] of [['3eme', 'N1'], ['6eme', '6N4'], ['tale', 'TA1']]) {
      await evaluate(`window.MathsApp.switchLevel('${lvl}', false)`);
      await waitFor(`${ready(lvl)}`);
      await openChapter(chap, 'sheets');
      await sleep(500);
      const sheets = await evaluate(`(document.getElementById('sheets-content-container') || document.querySelector('[id*="sheet"]') || {textContent: ''}).textContent.length`);
      await evaluate(`window.MathsApp.switchTab('stats'); true`);
      await sleep(400);
      const stats = await evaluate(`(document.getElementById('stats-content-container') || document.querySelector('[id*="stats"]') || {textContent: ''}).textContent.length`);
      if (lvl === '3eme') await shot('03b_bilan');
      out.push(`${chap} fiches ${sheets} car. / bilan ${stats} car.`);
      await evaluate(`window.MathsApp.switchTab('train'); true`);
    }
    return out.join(' · ');
  });

  await step('Fiches & DS : fiches rédigées + fiche générée + DS sur 20 (6e, 4e, 3e, 1re, L2, CAPES)', async () => {
    // css/sheets.css est injectée si la page ne la déclare pas encore
    await evaluate(`(() => { if (![...document.styleSheets].some(s => /sheets\\.css/.test(s.href || ''))) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'css/sheets.css'; document.head.appendChild(l); } return true; })()`);
    const out = [];
    for (const [lvl, chap] of [['6eme', '6N4'], ['4eme', '4G2'], ['3eme', 'G1'], ['1ere', '1A1'], ['L2', 'L2-RED1'], ['capes', 'capes-03']]) {
      await evaluate(`window.MathsApp.switchLevel('${lvl}', false)`);
      await waitFor(`${ready(lvl)}`);
      await openChapter(chap, 'sheets');
      await sleep(400);
      const n = await evaluate(`document.querySelectorAll('#sheets-content-container .ws-chip').length`);
      const kinds = [];
      for (let i = 0; i < n; i++) {
        await evaluate(`window.MathsApp.selectSheet(${i}); true`);
        await sleep(150);
        const r = await evaluate(`(() => { const C = document.getElementById('sheets-content-container'); const body = C.querySelector('.ws-subject .ws-body');
          const pts = [...C.querySelectorAll('.ws-subject .ws-ex-title .ws-pts')].reduce((s, e) => s + parseFloat(e.textContent.replace(',', '.')), 0);
          return { type: (C.querySelector('.ws-sheet').className.match(/ws-type-(\\S+)/) || [])[1], len: body ? body.textContent.trim().length : 0,
            kerr: C.querySelectorAll('.katex-error').length, print: !!C.querySelector('[data-print="subject"]'), sol: !!C.querySelector('.sheet-solution'), pts }; })()`);
        if (r.len < 150) throw new Error(`${chap} fiche ${i} vide ou trop courte (${r.len} car.)`);
        if (r.kerr) throw new Error(`${chap} fiche ${i} : ${r.kerr} erreur(s) KaTeX`);
        if (!r.print) throw new Error(`${chap} fiche ${i} : bouton imprimer absent`);
        if (r.type !== 'ds_type' && r.type !== 'entrainement_genere' && !r.sol) throw new Error(`${chap} fiche ${i} : corrigé absent`);
        if (r.type === 'ds_type' && r.pts !== 20) throw new Error(`${chap} : DS noté sur ${r.pts} au lieu de 20`);
        kinds.push(r.type);
      }
      if (!kinds.includes('ds_type') || !kinds.includes('entrainement_genere')) throw new Error(`${chap} : fiche générée ou DS manquant (${kinds})`);
      if (lvl === '1ere') await shot('03c_fiches_ds');
      out.push(`${chap} ${n} fiches`);
    }
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    await sleep(300);
    const over = await evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth');
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    if (over > 2) throw new Error(`débordement horizontal mobile de ${over} px`);
    await evaluate(`window.MathsApp.switchTab('train'); true`);
    return out.join(' · ');
  });

  await step('DS sans QCM (banques rédigées) + brevet blanc et bac blanc', async () => {
    const out = [];
    for (const [lvl, chap] of [['2nde', '2S4'], ['tale', 'TA4'], ['L2', 'L2-DET'], ['capes', 'capes-05'], ['4eme', '4G1']]) {
      await evaluate(`window.MathsApp.switchLevel('${lvl}', false)`);
      await waitFor(`${ready(lvl)}`);
      await openChapter(chap, 'sheets');
      await sleep(600);
      await evaluate(`(()=>{const b=[...document.querySelectorAll('#sheets-content-container button, #sheets-content-container [role=tab]')].find(x=>/DS/.test(x.textContent)); if(b) b.click(); return true})()`);
      await sleep(700);
      const st = await evaluate(`({ choices: document.querySelectorAll('#sheets-content-container .ws-choices').length, exercises: document.querySelectorAll('#sheets-content-container .ws-exercise').length, err: document.querySelectorAll('#sheets-content-container .katex-error').length, bank: !!(window.MATHS_DS_BANK && window.MATHS_DS_BANK['${chap}']) })`);
      if (lvl === 'tale') await shot('12_ds_banque_tale');
      if (st.choices || !st.exercises || st.err) throw new Error(`${chap} ${JSON.stringify(st)}`);
      out.push(`${chap}: ${st.exercises} ex.${st.bank ? ' (banque)' : ''}`);
    }
    await evaluate(`window.MathsApp.switchLevel('3eme', false)`);
    await waitFor(`${ready('3eme')}`);
    await evaluate("window.MathsApp.openQuizModal('N1', false); true");
    await sleep(600);
    await evaluate("document.getElementById('quiz-count-select').value='dnb-20'; window.MathsQuizGenerator.generate(); true");
    await sleep(1200);
    const br = await evaluate(`({ bank: [...document.querySelectorAll('.quiz-questions-grid .quiz-q-badge')].filter(b => /^Exercice/.test(b.textContent)).length, err: document.querySelectorAll('#quiz-preview-content .katex-error').length })`);
    await evaluate("window.MathsQuizGenerator.closeModal(); true");
    if (br.bank !== 3 || br.err) throw new Error('brevet ' + JSON.stringify(br));
    await evaluate(`window.MathsApp.switchLevel('tale', false)`);
    await evaluate("window.MathsApp.openQuizModal('TA4', false); true");
    await sleep(600);
    await evaluate("document.getElementById('quiz-count-select').value='bac-20'; window.MathsQuizGenerator.generate(); true");
    await sleep(1200);
    const bac = await evaluate(`({ cards: document.querySelectorAll('.quiz-questions-grid .quiz-q-card').length, mcq: /Choisir|Entourer|A\.\s/.test(document.querySelector('.quiz-questions-grid').textContent) && document.querySelectorAll('.quiz-questions-grid .quiz-q-card ol li').length > 50, err: document.querySelectorAll('#quiz-preview-content .katex-error').length })`);
    await shot('13_bac_blanc');
    await evaluate("window.MathsQuizGenerator.closeModal(); true");
    if (bac.cards !== 4 || bac.err) throw new Error('bac ' + JSON.stringify(bac));
    await evaluate(`window.MathsApp.switchLevel('1ere', false)`);
    await waitFor(`${ready('1ere')}`);
    for (const format of ['ea-20', 'ea-20-sans-spe', 'ea-20-techno']) {
      await evaluate("window.MathsApp.openQuizModal('1A1', false); true");
      await sleep(600);
      await evaluate(`document.getElementById('quiz-count-select').value='${format}'; window.MathsQuizGenerator.generate(); true`);
      await sleep(1200);
      const ea = await evaluate(`({ cards: document.querySelectorAll('.quiz-questions-grid .quiz-q-card').length, err: document.querySelectorAll('#quiz-preview-content .katex-error').length, mcq: document.querySelectorAll('#quiz-preview-content .quiz-mcq-choices').length, svg: document.querySelectorAll('#quiz-preview-content svg').length })`);
      await shot('13_' + format);
      await evaluate("window.MathsQuizGenerator.closeModal(); true");
      if (ea.cards !== 15 || ea.err || ea.mcq) throw new Error(format + ' ' + JSON.stringify(ea));
    }
    return out.join(' · ') + ' · brevet 3 problèmes · bac 4 exercices';
  });

  await step('Navigation clavier : Tab atteint les cartes de l’accueil', async () => {
    await evaluate(`window.MathsApp.showHomeView(); true`);
    await sleep(300);
    const roles = await evaluate(`[...document.querySelectorAll('.home-tool-card, .home-cycle-card, .home-resume-card')].filter(e => e.getAttribute('role') === 'button' && e.tabIndex === 0).length`);
    if (!roles) throw new Error('cartes non focusables');
    return `${roles} cartes focusables`;
  });

  await step('Exercices en plein écran : tablettes et téléphone, sortie par le bouton, par Échap et par un onglet', async () => {
    const out = [];
    const on = `document.body.classList.contains('exo-focus')`;
    for (const [w, h, name] of [[1024, 690, 'tablette_paysage'], [768, 950, 'tablette_portrait'], [390, 760, 'telephone']]) {
      await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: true });
      await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
      await goto(BASE + 'index.html?chapitre=G6');
      await waitFor(`${statementOf}.length > 5`);
      const top = `Math.round(document.getElementById('exercise-statement-box').getBoundingClientRect().top)`;
      const before = await evaluate(top);
      // Vrai clic : le navigateur refuse son plein écran à un clic simulé par script
      const click = async () => {
        const [x, y] = JSON.parse(await evaluate(`(() => { const b = document.getElementById('btn-exo-quit') || document.getElementById('btn-exo-focus'); b.scrollIntoView({ block: 'center' }); const r = b.getBoundingClientRect(); return JSON.stringify([r.x + r.width / 2, r.y + r.height / 2]); })()`));
        await send('Page.bringToFront');
        for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 });
      };
      if (!await evaluate(`document.getElementById('btn-exo-focus').getClientRects().length > 0`)) throw new Error('bouton invisible : ' + name);
      await shot('plein_ecran_avant_' + name, w, h, true);
      await click();
      await waitFor(`${on} && !!document.fullscreenElement`);
      await sleep(300);
      const state = JSON.parse(await evaluate(`JSON.stringify({ top: ${top}, header: document.querySelector('.app-header').getClientRects().length, over: document.documentElement.scrollWidth - innerWidth, quit: (r => r.width > 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight)(document.getElementById('btn-exo-quit').getBoundingClientRect()) })`));
      await shot('plein_ecran_' + name, w, h, true);
      if (state.header || state.over > 0 || !state.quit || state.top >= before || state.top > h * 0.4) throw new Error(name + ' : ' + JSON.stringify({ before, ...state }));
      await evaluate(`window.MathsAdaptiveEngine.nextExercise(); window.MathsApp.renderTrainingView(); true`);
      if (!await evaluate(on)) throw new Error('mode perdu à la question suivante');
      await click();
      await waitFor(`!${on} && !document.fullscreenElement`); await sleep(500);
      await click();
      await waitFor(`${on} && !!document.fullscreenElement`);
      await evaluate(`document.exitFullscreen(); true`);
      await waitFor(`!${on}`); await sleep(500);
      // Le bouton « Quitter » reste à l'écran quand la page défile et pendant un chargement
      await click();
      await waitFor(`${on} && !!document.fullscreenElement`);
      await evaluate(`window.scrollTo(0, 99999); window.MathsApp.showLoadingWorkspace(); true`);
      if (!await evaluate(`(() => { const r = document.getElementById('btn-exo-quit').getBoundingClientRect(), e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !!e && !!e.closest('#btn-exo-quit'); })()`)) throw new Error('impossible de quitter pendant un chargement : ' + name);
      await click();
      await waitFor(`!${on} && !document.fullscreenElement`);
      await evaluate(`window.MathsApp.setWorkspaceLoading(false); window.MathsApp.renderTrainingView(); true`); await sleep(500);
      // Quitté avant que le navigateur ait accordé son plein écran (double appui) : on n'y reste pas
      await click();
      await evaluate(`window.MathsApp.setExerciseFocus(false); true`);
      await sleep(900);
      if (await evaluate(`${on} || !!document.fullscreenElement`)) throw new Error('bloqué après un double appui : ' + name);
      out.push(`${name} : énoncé à ${state.top} px au lieu de ${before}`);
    }
    await evaluate(`window.MathsApp.setExerciseFocus(true); window.MathsApp.switchTab('course'); true`);
    if (await evaluate(on)) throw new Error('mode resté actif dans le cours');
    await evaluate(`window.MathsApp.switchTab('train'); window.MathsApp.setExerciseFocus(true); document.activeElement.blur(); document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); true`);
    if (await evaluate(on)) throw new Error('Échap sans effet');
    await send('Emulation.setTouchEmulationEnabled', { enabled: false });
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    return out.join(' ; ');
  });

  await step('Modale + Échap + retour du focus', async () => {
    await evaluate(`window.MathsApp.showModeExplainer('adaptive'); true`);
    await sleep(300);
    const inside = await evaluate(`document.getElementById('mode-explainer-modal').contains(document.activeElement)`);
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await sleep(300);
    const closed = await evaluate(`document.getElementById('mode-explainer-modal').style.display === 'none'`);
    if (!closed) throw new Error('Échap ne ferme pas la modale');
    return `focus dans la modale : ${inside}`;
  });

  await step('Flashcards / Rituel / Devoir blanc (3e)', async () => {
    await evaluate(`window.MathsApp.switchLevel('3eme', false); window.MathsApp.openDiaporamaModal('N1'); true`);
    await sleep(500);
    const d = await evaluate(`document.getElementById('diaporama-modal').style.display`);
    await evaluate(`window.MathsDiaporama.closeModal(); window.MathsApp.openQuizModal('N1', true); true`);
    await sleep(1200);
    await shot('04_devoir_blanc');
    const q = await evaluate(`document.getElementById('quiz-modal').textContent.length`);
    await evaluate(`window.MathsQuizGenerator.closeModal(); window.MathsApp.openFlashcardsModal('N1'); true`);
    await sleep(500);
    const f = await evaluate(`document.getElementById('flashcards-modal').style.display`);
    await evaluate(`window.MathsFlashcards.closeModal(); true`);
    return `rituel ${d}, devoir ${q} car., flashcards ${f}`;
  });

  await step('Lien partagé ?chapitre=6G3&mode=rituel (niveau non chargé)', async () => {
    await goto(BASE + 'index.html?chapitre=6G3&mode=rituel');
    await waitFor(`window.MathsDataLoader && ${ready('6eme')} && document.getElementById('diaporama-modal').style.display !== 'none'`, 10000);
    await shot('05_lien_rituel_6e');
    return 'rituel 6e ouvert';
  });

  await step('Lien ?chapitre=N1&palier=4 sur un profil neuf : aucun palier débloqué', async () => {
    await evaluate("localStorage.clear(); true");
    await goto(BASE + 'index.html?chapitre=N1&palier=4');
    await sleep(1500);
    const st = await evaluate(`({ tier: window.MathsAdaptiveEngine.state.currentTier, validated: JSON.stringify((window.MathsStorage.getChapterProgress('N1').validatedTiers) || []), t4: window.MathsAdaptiveEngine.isTierUnlocked('N1', 4) })`);
    if (st.tier !== 1 || st.t4 || st.validated !== '[]') throw new Error(JSON.stringify(st));
    return 'reste au palier 1, palier 4 verrouillé';
  });

  await step('Partager à ma classe : lien, QR code et message ENT', async () => {
    await goto(BASE + 'index.html?chapitre=G1');
    await sleep(1200);
    await evaluate("document.getElementById('btn-share-training').click(); true");
    await sleep(500);
    const st = await evaluate(`({ open: document.getElementById('share-class-modal').style.display, url: document.getElementById('share-class-url').value, qr: document.querySelector('.share-class-qr img').naturalWidth, msg: document.getElementById('share-class-msg').value.length })`);
    await shot('11_partage_classe');
    if (st.open !== 'flex' || !st.url.includes('chapitre=G1') || !st.qr || st.msg < 30) throw new Error(JSON.stringify(st));
    await evaluate("window.MathsApp.closeShareModal(); true");
    return st.url;
  });

  await step('Bouton Retour du navigateur', async () => {
    await goto(BASE + 'index.html');
    await waitFor('window.MathsApp && window.MathsApp.isHomeView');
    await evaluate(`window.MathsApp.selectChapter('N1'); true`);
    await sleep(800);
    await evaluate(`window.MathsApp.selectChapter('N2'); true`);
    await sleep(400);
    await evaluate('history.back(); true');
    await sleep(800);
    const cur = await evaluate('window.MathsApp.currentChapterId + " " + location.search');
    if (!cur.startsWith('N1')) throw new Error('retour vers ' + cur);
    return cur;
  });

  // --- Accessibilité (RGAA / WCAG 2.2 AA) : contrôles légers et stables ---
  // Contraste du texte visible sous ROOT (fonds composés, dégradés pris au pire, opacité héritée).
  const CONTRAST = (root) => `(() => {
    const cv = document.createElement('canvas'); cv.width = cv.height = 1; const cx = cv.getContext('2d', { willReadFrequently: true });
    const parse = c => { cx.clearRect(0,0,1,1); cx.fillStyle = '#000'; cx.fillStyle = c; cx.fillRect(0,0,1,1); const d = cx.getImageData(0,0,1,1).data; return [d[0], d[1], d[2], d[3] / 255]; };
    const blend = (t, b) => { const a = t[3]; return [t[0]*a + b[0]*(1-a), t[1]*a + b[1]*(1-a), t[2]*a + b[2]*(1-a), 1]; };
    const lum = c => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126*f(c[0]) + 0.7152*f(c[1]) + 0.0722*f(c[2]); };
    const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const bgs = el => { const layers = []; for (let n = el; n && n.nodeType === 1; n = n.parentElement) { const cs = getComputedStyle(n);
        const g = (cs.backgroundImage.match(/(rgba?\\([^)]*\\)|#[0-9a-f]{3,8})/gi) || []);
        if (/gradient/.test(cs.backgroundImage) && g.length) { const below = n.parentElement ? bgs(n.parentElement)[0] : [255,255,255,1]; return g.map(c => layers.reduceRight((acc, l) => blend(l, acc), blend(parse(c), below))); }
        const c = parse(cs.backgroundColor); if (c[3] > 0) { layers.push(c); if (c[3] >= 0.999) break; } }
      return [layers.reduceRight((acc, l) => blend(l, acc), [255,255,255,1])]; };
    const fails = []; const seen = new Set();
    const w = document.createTreeWalker(document.querySelector(${JSON.stringify(root)}), NodeFilter.SHOW_TEXT); let t;
    while ((t = w.nextNode())) {
      if (!/[\\p{L}\\p{N}]/u.test(t.nodeValue)) continue;
      const el = t.parentElement; if (!el || seen.has(el)) continue; seen.add(el);
      if (el.closest('script,style,.katex-mathml,.skip-link,.cours-skip,.sr-only,[aria-disabled="true"]')) continue;
      const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
      const cs = getComputedStyle(el); if (cs.visibility !== 'visible') continue;
      let op = 1; for (let n = el; n && n.nodeType === 1; n = n.parentElement) op *= parseFloat(getComputedStyle(n).opacity); if (op < 0.05) continue;
      const fg = parse(cs.color); const size = parseFloat(cs.fontSize), wt = parseInt(cs.fontWeight);
      const need = (size >= 24 || (size >= 18.66 && wt >= 700)) ? 3 : 4.5;
      const worst = Math.min(...bgs(el).map(bg => { let f = blend(fg, bg); if (op < 1) f = blend([f[0], f[1], f[2], op], bg); return ratio(f, bg); }));
      if (worst < need - 0.05) fails.push((el.id ? '#' + el.id : el.tagName.toLowerCase() + '.' + [...el.classList].slice(0, 2).join('.')) + ' ' + worst.toFixed(2) + ' « ' + t.nodeValue.trim().slice(0, 25) + ' »');
    }
    return fails;
  })()`;

  await step('Accessibilité : contrastes clair/sombre, lien d’évitement, champ étiqueté, onglets ARIA, récapitulatif du rituel', async () => {
    const out = [];
    for (const theme of ['light', 'dark']) {
      await evaluate(`localStorage.clear(); localStorage.setItem('maths_3e_progress_v1', JSON.stringify({ theme: '${theme}' })); true`);
      await goto(BASE + 'index.html');
      await waitFor('window.MathsApp && window.MathsApp.isHomeView');
      if (await evaluate('document.documentElement.getAttribute("data-theme")') !== theme && theme === 'dark') throw new Error('thème sombre non appliqué');
      const home = await evaluate(CONTRAST('body'));
      if (home.length) throw new Error(`accueil (${theme}) : ${home.length} texte(s) sous le seuil : ${home.slice(0, 4).join(' ; ')}`);
      await evaluate(`window.MathsApp.switchLevel('3eme', false)`);
      await waitFor(`${ready('3eme')}`);
      await openChapter('N1');
      for (let i = 0; i < 30; i++) {
        await evaluate(`window.MathsApp.selectChapter('N1'); window.MathsApp.switchTab('train'); window.MathsAdaptiveEngine.nextExercise(); window.MathsApp.renderTrainingView(); true`);
        if (await evaluate(`window.MathsAdaptiveEngine.state.currentExercise.type === 'exact'`)) break;
      }
      await sleep(500);
      const exo = await evaluate(CONTRAST('#contenu'));
      if (exo.length) throw new Error(`exercice (${theme}) : ${exo.length} texte(s) sous le seuil : ${exo.slice(0, 4).join(' ; ')}`);
      out.push(`${theme} OK`);
    }
    const skip = await evaluate(`(() => { const a = document.querySelector('body > a.skip-link'); const first = [...document.querySelectorAll('a[href],button,input,[tabindex]')].find(e => e.tabIndex >= 0); return !!a && a === first && !!document.getElementById('contenu') && document.querySelectorAll('main').length === 1 && !!document.getElementById('contenu').closest('main'); })()`);
    if (!skip) throw new Error('lien d’évitement absent, pas en premier, ou région <main id="contenu"> manquante');
    const input = await evaluate(`(() => { const i = document.getElementById('math-user-input'); return !i ? 'absent' : (i.labels && i.labels.length ? i.labels[0].textContent.trim() : (i.getAttribute('aria-label') || '')); })()`);
    if (input === 'absent') out.push('pas de saisie exacte'); else if (!input) throw new Error('champ de réponse sans étiquette'); else out.push(`champ « ${input} »`);
    await evaluate(`window.MathsApp.switchTab('course'); true`);
    await sleep(300);
    const tabs = await evaluate(`[...document.querySelectorAll('.tab-btn')].map(b => b.getAttribute('role') + ':' + b.getAttribute('aria-selected')).join(',')`);
    if (tabs !== 'tab:false,tab:true,tab:false,tab:false') throw new Error('onglets : ' + tabs);
    await evaluate(`window.MathsApp.switchTab('train'); true`);
    if (await evaluate(`document.activeElement && document.activeElement.id === 'home-resume-card'`)) throw new Error('focus volé par l’observateur des modales');
    // Rituel en mode Standard : le récapitulatif doit lister les questions (régression itemsHtml)
    await evaluate(`window.MathsApp.openDiaporamaModal('N1'); true`);
    await sleep(400);
    await evaluate(`(() => { const m = document.getElementById('diapo-mode-select'); if (m) m.value = 'standard'; const t = document.getElementById('diapo-time-select'); if (t) t.value = '0'; window.MathsDiaporama.start(); return true; })()`);
    await sleep(500);
    await evaluate(`window.MathsDiaporama.finish(); true`);
    await sleep(500);
    const recap = await evaluate(`document.querySelectorAll('#diapo-mm-questions-list .diapo-mm-item').length`);
    if (!recap) throw new Error('récapitulatif du rituel standard vide');
    await evaluate(`window.MathsDiaporama.setRecapMode('solutions'); true`);
    await sleep(300);
    const sol = await evaluate(`document.querySelectorAll('#diapo-mm-questions-list .diapo-mm-ans-badge').length`);
    if (sol !== recap) throw new Error(`correction incomplète (${sol}/${recap})`);
    await evaluate(`window.MathsDiaporama.closeModal(); localStorage.clear(); true`);
    out.push(`onglets OK, rituel ${recap} questions récapitulées`);
    return out.join(' · ');
  });

  for (const [name, url] of [['rituels', 'rituels.html'], ['brevet', 'brevet.html'], ['bac', 'bac.html'], ['enseignants', 'enseignants.html'], ['parents', 'parents.html'], ['mentions', 'mentions-legales.html'], ['apropos', 'a-propos.html'], ['cours', 'cours/'], ['cours_6e', 'cours/6e/'], ['cours_pythagore', 'cours/4e/theoreme-de-pythagore.html']]) {
    await step(`Page ${url} (mobile 390 px, pas de débordement)`, async () => {
      await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
      await goto(BASE + url);
      const over = await evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth');
      await shot(`06_${name}_mobile`, 390, 844, true);
      if (over > 2) throw new Error(`débordement horizontal de ${over} px`);
      return 'OK';
    });
  }
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await step('Application en mobile', async () => {
    await goto(BASE + 'index.html');
    await sleep(500);
    const over = await evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth');
    await shot('07_app_mobile', 390, 844, true);
    if (over > 2) throw new Error(`débordement horizontal de ${over} px`);
    return 'OK';
  });

  // --- Téléphone tactile (390×844 puis 360×740) : tiroir des chapitres, modales, flashcards ---
  const rect = sel => evaluate(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e || !e.getClientRects().length) return null; const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; })()`);
  async function tapXY(x, y) {
    await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
    await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await sleep(350);
  }
  async function tap(sel) {
    const r = await rect(sel);
    if (!r) throw new Error('élément invisible : ' + sel);
    await tapXY(r.x + r.w / 2, r.y + r.h / 2);
  }
  // Sur téléphone, les pastilles et les outils sont dans le panneau « ⋯ » de l'en-tête.
  async function tapInHeaderMenu(sel) {
    if (await evaluate(`document.getElementById('btn-header-menu').getAttribute('aria-expanded') !== 'true'`)) await tap('#btn-header-menu');
    await tap(sel);
  }
  const overflowX = () => evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth');
  for (const [w, h] of [[390, 844], [360, 740]]) {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile: true });
    await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });

    await step(`Mobile ${w} px : la barre « Chapitre » ouvre/ferme la liste, le choix d'un chapitre la referme`, async () => {
      await evaluate('localStorage.clear(); true');
      await goto(BASE + 'index.html');
      await waitFor('window.MathsApp && window.MathsApp.isHomeView');
      await evaluate(`window.MathsApp.switchLevel('4eme', true); true`);
      await waitFor(`${ready('4eme')} && !window.MathsApp.isHomeView`);
      await sleep(500);
      const shown = () => evaluate(`getComputedStyle(document.getElementById('sidebar-chapters')).display !== 'none'`);
      if (await shown()) throw new Error('liste des chapitres déjà dépliée à l’arrivée');
      await tap('#mobile-chapter-btn');
      if (!await shown()) throw new Error('1er tap : la liste ne s’ouvre pas');
      if (await evaluate(`document.getElementById('mobile-chapter-btn').getAttribute('aria-expanded')`) !== 'true') throw new Error('aria-expanded non mis à jour');
      await tap('#mobile-chapter-btn');
      if (await shown()) throw new Error('2e tap : la liste ne se referme pas');
      await tap('#mobile-chapter-btn');
      const target = await evaluate(`[...document.querySelectorAll('#sidebar-chapters .chapter-card')].map(c => c.dataset.chapterId)[2]`);
      await evaluate(`document.querySelector('#sidebar-chapters .chapter-card[data-chapter-id="${target}"]').scrollIntoView({ block: 'center' }); true`);
      await sleep(200);
      await tap(`#sidebar-chapters .chapter-card[data-chapter-id="${target}"]`);
      await sleep(400);
      if (await evaluate('window.MathsApp.currentChapterId') !== target) throw new Error('le tap sur le chapitre ne le sélectionne pas');
      if (await shown()) throw new Error('la liste reste ouverte après le choix du chapitre');
      if (await overflowX() > 2) throw new Error('débordement horizontal');
      await shot(`08_chapitres_mobile_${w}`, w, h, true);
      return `${target} choisi, liste refermée`;
    });

    await step(`Mobile ${w} px : popups Niveau et Série lisibles et faciles à fermer (✕, fond, Échap)`, async () => {
      const out = [];
      for (const [pill, id] of [['#header-level-pill', 'level-modal'], ['#header-streak-pill', 'streak-modal']]) {
        const isOpen = () => evaluate(`document.getElementById('${id}').style.display !== 'none'`);
        for (const how of ['croix', 'fond', 'Échap']) {
          await tapInHeaderMenu(pill);
          if (!await isOpen()) throw new Error(`${id} ne s’ouvre pas au tap`);
          const c = await rect(`#${id} .modal-header .modal-close-btn`);
          if (!c || c.w < 44 || c.h < 44) throw new Error(`${id} : bouton ✕ trop petit (${c && Math.round(c.w)}×${c && Math.round(c.h)})`);
          if (c.y < 0 || c.y + c.h > h || c.x + c.w > w) throw new Error(`${id} : bouton ✕ hors de l’écran`);
          const foot = await rect(`#${id} .modal-footer .btn-primary`);
          if (!foot || foot.y + foot.h > h + 1) throw new Error(`${id} : bouton du bas inaccessible`);
          if (await overflowX() > 2) throw new Error(`${id} : débordement horizontal`);
          if (how === 'croix') { await shot(`09_${id}_${w}`, w, h, true); await tap(`#${id} .modal-header .modal-close-btn`); }
          else if (how === 'fond') await tapXY(w / 2, 12);
          else {
            await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
            await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
            await sleep(300);
          }
          if (await isOpen()) throw new Error(`${id} ne se ferme pas (${how})`);
        }
        out.push(id);
      }
      return out.join(' + ') + ' : fermeture ✕ / fond / Échap OK';
    });

    await step(`Mobile ${w} px : séance de flashcards complète au doigt + récapitulatif énoncés/corrections`, async () => {
      await evaluate(`window.MathsApp.switchLevel('3eme', false)`);
      await waitFor(`${ready('3eme')}`);
      await evaluate(`window.MathsApp.selectChapter('N1'); window.scrollTo(0, 0); true`);
      await sleep(1200); // sur mobile, le choix d'un chapitre fait défiler jusqu'à l'exercice (défilement doux)
      await tapInHeaderMenu('#btn-open-flashcards');
      await waitFor(`document.getElementById('flashcards-modal').style.display !== 'none'`);
      const start = '#flashcards-config-screen .modal-footer .btn-primary';
      const r0 = await rect(start);
      if (!r0 || r0.y + r0.h > h + 1) throw new Error('bouton « Démarrer » hors de l’écran');
      await tap(start);
      let n = 0;
      for (; n < 40; n++) {
        if (await evaluate(`document.getElementById('flashcards-summary-screen').style.display !== 'none'`)) break;
        await tap('#fc-flipper');
        if (!await evaluate('window.MathsFlashcards.isRevealed')) throw new Error('le tap sur la carte ne la retourne pas');
        const sel = n === 1 ? '.btn-fc-wrong' : '.btn-fc-correct';
        const b = await rect(sel);
        if (!b || b.y + b.h > h + 1) throw new Error('boutons d’auto-évaluation hors de l’écran');
        await tap(sel);
      }
      const recap = await evaluate(`(() => { const s = document.getElementById('flashcards-summary-screen'); return { items: s.querySelectorAll('.fc-recap-item').length, q: s.querySelectorAll('.fc-recap-q .fc-recap-text').length, a: s.querySelectorAll('.fc-recap-a .fc-recap-text').length, katex: s.querySelectorAll('.katex').length, raw: /\\$[^$]+\\$/.test(s.innerText) }; })()`);
      if (!recap.items || recap.q !== recap.items || recap.a !== recap.items) throw new Error('récapitulatif absent ou incomplet ' + JSON.stringify(recap));
      if (!recap.katex || recap.raw) throw new Error('KaTeX non rendu dans le récapitulatif');
      const close = await rect('#flashcards-summary-screen .modal-close-btn');
      if (!close || close.w < 44 || close.y < 0) throw new Error('bouton ✕ du bilan inaccessible');
      if (await overflowX() > 2) throw new Error('débordement horizontal');
      await evaluate(`document.querySelector('.fc-recap-item').scrollIntoView({ block: 'start' }); true`);
      await shot(`10_flashcards_recap_${w}`, w, h, true);
      await tap('#flashcards-summary-screen .modal-footer .btn-primary');
      if (await evaluate(`document.getElementById('flashcards-modal').style.display !== 'none'`)) throw new Error('« Terminer » ne ferme pas');
      return `${n} cartes jouées, ${recap.items} notions récapitulées (${recap.katex} formules KaTeX)`;
    });
  }
  await send('Emulation.setTouchEmulationEnabled', { enabled: false });

  // ── Content-Security-Policy : parcours complet en clair et en sombre, zéro violation attendue ──
  // (les violations sont collectées pendant TOUT le test, voir __e2eCspReport plus haut)
  const dlDir = fs.mkdtempSync(path.join(os.tmpdir(), 'e2e-dl-'));
  await send('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: dlDir });
  const stubPrint = `window.__prints = 0; window.print = function () { window.__prints++; }; true`;
  const printMedia = async (fn) => {
    await send('Emulation.setEmulatedMedia', { media: 'print' });
    await sleep(500);
    try { return await fn(); } finally { await send('Emulation.setEmulatedMedia', { media: '' }); }
  };
  for (const theme of ['light', 'dark']) {
    const cspStep = async (label, fn) => step(`CSP ${theme} : ${label}`, async () => {
      const before = cspViolations.length;
      const info = await fn();
      await sleep(300);
      const v = cspViolations.slice(before);
      if (v.length) throw new Error(`${v.length} violation(s) : ${[...new Set(v)].slice(0, 3).join(' | ')}`);
      return info;
    });
    const setTheme = `localStorage.setItem('maths_3e_progress_v1', JSON.stringify(Object.assign(JSON.parse(localStorage.getItem('maths_3e_progress_v1') || '{}'), { theme: '${theme}' }))); true`;

    await cspStep('accueil, défi de la semaine, entraînement + cours de chaque grand niveau', async () => {
      await goto(BASE + 'index.html');
      await evaluate('localStorage.clear(); true');
      await evaluate(setTheme);
      await goto(BASE + 'index.html');
      await waitFor('window.MathsApp && window.MathsApp.isHomeView');
      const t = await evaluate('document.documentElement.getAttribute("data-theme")');
      if (t !== theme) throw new Error(`thème ${t} au lieu de ${theme}`);
      // Défi : mauvaise réponse, puis corrigé
      await waitFor('document.getElementById("home-defi-input")');
      await evaluate(`document.getElementById('home-defi-input').value = '123456789'; document.querySelector('.home-defi-submit').click(); true`);
      await sleep(400);
      await evaluate(`(document.querySelector('[data-defi-action="reveal"]') || { click() {} }).click(); true`);
      await sleep(400);
      if (!await evaluate('!!document.getElementById("home-defi-solution")')) throw new Error('corrigé du défi absent');
      const done = [];
      for (const level of ['6eme', '4eme', '3eme', '2nde', 'tale', 'L2', 'capes']) {
        await evaluate(`window.MathsApp.switchLevel('${level}', true)`);
        await waitFor(`${ready(level)} && window.MathsApp.currentLevel === '${level}'`);
        const chap = await evaluate(`(window.MATHS_CHAPTERS.find(c => c.level === '${level}') || {}).id`);
        await openChapter(chap, 'train');
        await sleep(600);
        await evaluate(`window.MathsApp.switchTab('course'); true`);
        await sleep(500);
        done.push(chap);
      }
      return `thème ${t}, défi, ${done.join(' ')}`;
    });

    await cspStep('flashcards, rituel, fiches & DS (génération + impression)', async () => {
      await evaluate(`window.MathsApp.switchLevel('3eme', false)`);
      await waitFor(`${ready('3eme')}`);
      await evaluate(`window.MathsApp.selectChapter('G1'); window.MathsApp.openFlashcardsModal('G1'); true`);
      await sleep(600);
      await evaluate(`window.MathsFlashcards.closeModal(); window.MathsApp.openDiaporamaModal('G1'); true`);
      await sleep(600);
      await evaluate(`window.MathsDiaporama.closeModal(); true`);
      await evaluate(stubPrint);
      await evaluate(`window.MathsApp.switchTab('sheets'); true`);
      await sleep(500);
      const n = await evaluate(`document.querySelectorAll('#sheets-content-container .ws-chip').length`);
      for (let i = 0; i < n; i++) {
        await evaluate(`window.MathsApp.selectSheet(${i}); true`);
        await sleep(200);
      }
      // Impression du dernier sujet (DS) avec corrigé : rendu en média print
      await printMedia(async () => {
        await evaluate(`document.querySelector('#sheets-content-container [data-print="solution"]').click(); true`);
        await sleep(600);
      });
      const prints = await evaluate('window.__prints');
      if (prints < 1) throw new Error('impression non déclenchée');
      await evaluate(`window.MathsApp.switchTab('train'); true`);
      return `${n} fiches, impression ×${prints}`;
    });

    await cspStep('brevet blanc et bac blanc (génération + impression)', async () => {
      await evaluate(stubPrint);
      await evaluate("window.MathsApp.openQuizModal('N1', false); true");
      await sleep(600);
      await evaluate("document.getElementById('quiz-count-select').value='dnb-20'; window.MathsQuizGenerator.generate(); true");
      await sleep(1200);
      await printMedia(async () => {
        await evaluate(`(() => { const b = [...document.querySelectorAll('#quiz-modal [data-click="MathsQuizGenerator.print"]')].find(x => x.offsetParent !== null) || document.querySelector('#quiz-modal [data-click="MathsQuizGenerator.print"]'); b.click(); return true; })()`);
        await sleep(400);
      });
      await evaluate("window.MathsQuizGenerator.closeModal(); true");
      await evaluate(`window.MathsApp.switchLevel('tale', false)`);
      await waitFor(`${ready('tale')}`);
      await evaluate("window.MathsApp.openQuizModal('TA4', false); true");
      await sleep(600);
      await evaluate("document.getElementById('quiz-count-select').value='bac-20'; window.MathsQuizGenerator.generate(); true");
      await sleep(1200);
      const err = await evaluate(`document.querySelectorAll('#quiz-preview-content .katex-error').length`);
      await evaluate("window.MathsQuizGenerator.closeModal(); true");
      if (err) throw new Error(`${err} erreur(s) KaTeX`);
      return `impression ×${await evaluate('window.__prints')}`;
    });

    await cspStep('bilan : sauvegarde (Blob) puis restauration (fichier)', async () => {
      await evaluate(`window.MathsApp.switchTab('stats'); true`);
      await sleep(500);
      for (const f of fs.readdirSync(dlDir)) fs.rmSync(path.join(dlDir, f), { force: true });
      await evaluate(`document.querySelector('[data-click="MathsStorage.exportToJson"]').click(); true`);
      let file;
      for (let i = 0; i < 40 && !file; i++) {
        await sleep(150);
        file = fs.readdirSync(dlDir).find(f => f.endsWith('.json'));
      }
      if (!file) throw new Error('sauvegarde non téléchargée');
      // Fichier encore touché par le système juste après le téléchargement : le lire trop tôt échoue (NotReadableError)
      const etat = () => { const s = fs.statSync(path.join(dlDir, file)); return `${s.size}|${s.mtimeMs}`; };
      for (let i = 0, avant = ''; i < 20 && etat() !== avant; i++) { avant = etat(); await sleep(250); }
      const saved = JSON.parse(fs.readFileSync(path.join(dlDir, file), 'utf8'));
      if (saved.theme !== theme && (saved.user || {}).theme !== theme && JSON.stringify(saved).indexOf(theme) < 0) throw new Error('sauvegarde sans le thème');
      // Restauration : on modifie la progression, puis on recharge le fichier via le vrai sélecteur de fichier
      await evaluate(`localStorage.setItem('maths_3e_progress_v1', JSON.stringify({ theme: '${theme === 'light' ? 'dark' : 'light'}' })); window.confirm = () => true; true`);
      await send('Page.setInterceptFileChooserDialog', { enabled: true });
      const chooser = new Promise(r => { fileChooserWaiter = r; });
      // userGesture : input.click() n'ouvre le sélecteur de fichier qu'avec une activation utilisateur
      await send('Runtime.evaluate', { expression: `document.querySelector('[data-click="MathsApp.handleImportProgress"]').click()`, userGesture: true });
      const fc = await Promise.race([chooser, sleep(4000).then(() => null)]);
      await send('Page.setInterceptFileChooserDialog', { enabled: false });
      if (!fc) { await evaluate(setTheme); throw new Error('sélecteur de fichier non ouvert'); }
      await send('DOM.enable');
      await send('DOM.setFileInputFiles', { files: [path.join(dlDir, file)], backendNodeId: fc.backendNodeId });
      await sleep(1500); // restauration → location.reload()
      await waitFor('document.readyState === "complete" && window.MathsApp');
      const t = await evaluate('document.documentElement.getAttribute("data-theme")');
      if (t !== theme) throw new Error(`thème après restauration : ${t}`);
      return `${file} restauré`;
    });

    for (const [url, extra] of [
      ['rituels.html'], ['brevet.html'], ['bac.html'], ['parents.html'], ['a-propos.html'], ['mentions-legales.html'],
      ['enseignants.html', 'copy'], ['affiche.html', 'print'],
      ['cours/'], ['cours/4e/theoreme-de-pythagore.html'], ['cours/terminale/calcul-integral.html'], ['reussir-le-bac-de-maths/'], ['entrainement-maths/'], ['epreuve-d-entretien-capes/'], ['epreuve-anticipee-de-maths/'], ['maths-complementaires/'],
    ]) {
      await cspStep(url, async () => {
        await goto(BASE + url);
        const t = await evaluate('document.documentElement.getAttribute("data-theme")');
        if (url !== 'affiche.html' && t !== theme) throw new Error(`thème ${t} au lieu de ${theme}`);
        let info = `thème ${t || '—'}`;
        if (extra === 'copy') {
          const st = [];
          for (const id of ['msg-ent', 'msg-parents', 'msg-collegues']) {
            await evaluate(`document.querySelector('[data-copy-target="${id}"]').click(); true`);
            await sleep(400);
            st.push(await evaluate(`document.getElementById('${id}-statut').textContent.trim()`));
          }
          if (st.some(s => !s)) throw new Error('statut de copie vide');
          await evaluate(stubPrint);
          await printMedia(async () => { await evaluate(`document.getElementById('kit-print-qr').click(); true`); await sleep(400); });
          info += `, copie : ${st[0]}, QR imprimés ×${await evaluate('window.__prints')}`;
        } else if (extra === 'print') {
          await evaluate(stubPrint);
          await printMedia(async () => { await evaluate(`document.querySelector('[data-print]').click(); true`); await sleep(400); });
          info += `, impression ×${await evaluate('window.__prints')}`;
        }
        const katex = await evaluate('document.querySelectorAll(".katex").length');
        return info + (katex ? `, ${katex} formules KaTeX` : '');
      });
    }
  }
  await evaluate('localStorage.clear(); true');
  try { fs.rmSync(dlDir, { recursive: true, force: true }); } catch (e) {}

  for (const r of results) console.log(r.join(' '));
  const uniq = [...new Set(errors)];
  console.log(`\nErreurs JavaScript / réseau : ${uniq.length}`);
  uniq.slice(0, 30).forEach(e => console.log('  - ' + e.slice(0, 300)));
  const cspUniq = [...new Set(cspViolations)];
  console.log(`Violations de la Content-Security-Policy (tout le parcours) : ${cspViolations.length}`);
  cspUniq.slice(0, 30).forEach(e => console.log('  - ' + e.slice(0, 300)));
  ws.close();
  browser.kill();
  try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 }); } catch (e) {}
  process.exit(results.some(r => r[0] === '✖') || uniq.length || cspViolations.length ? 1 : 0);
})().catch(e => { console.error(e); browser.kill(); process.exit(2); });

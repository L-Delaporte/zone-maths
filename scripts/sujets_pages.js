/**
 * Pages « Sujets de concours » : sujets-de-concours/index.html et une page imprimable par sujet.
 * Appelé par scripts/build_seo_pages.js. Source : js/data/sujets/*.js (window.MATHS_SUJETS), jamais chargée par l'application.
 * L'identifiant d'un sujet fait son adresse : ne jamais le renommer. Format et contrôles : README, scripts/tests/test_sujets.js.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const NB = '\u00a0';
const DIR = path.join(__dirname, '..', 'js', 'data', 'sujets');

/** Tous les sujets, dans l'ordre des fichiers puis de leur déclaration. */
function loadSujets() {
  const box = { window: {} };
  vm.createContext(box);
  if (fs.existsSync(DIR)) {
    for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith('.js')).sort()) {
      vm.runInContext(fs.readFileSync(path.join(DIR, f), 'utf8'), box, { filename: f });
    }
  }
  return JSON.parse(JSON.stringify(box.window.MATHS_SUJETS || []));
}

/** Rubriques du sommaire, dans l'ordre d'affichage. */
const RUBRIQUES = [
  { level: 'crpe', id: 'crpe', titre: 'Professeur des écoles (CRPE)' },
  { level: 'capes', id: 'capes', titre: 'CAPES de mathématiques' },
  { level: 'agreg', id: 'agregation', titre: 'Agrégation de mathématiques' },
  { level: 'veto', id: 'veto', titre: 'Concours agro-véto (BCPST)' },
  { level: 'sante', id: 'prepa-sante', titre: 'Prépa santé' },
  { level: 'pass', id: 'pass', titre: 'PASS et L.AS' }
];

const pts = (n) => `${String(n).replace('.', ',')}${NB}point${n > 1 ? 's' : ''}`;
const calc = (s) => (s.calculatrice ? 'Calculatrice autorisée' : 'Sans calculatrice');

/**
 * x : fonctions et constantes de build_seo_pages.js. Renvoie les chemins à ajouter au sitemap.
 */
function buildSujets(x) {
  const sujets = loadSujets();
  if (!sujets.length) return [];
  const { ROOT, SITE, HUB, esc, frTypo, inline, rich, section, layout, breadcrumbHtml, breadcrumbLd, trackMeta, writeStable, writeHub, link, AUTHOR_LD, PUBLISHER_LD, DATE_TOKEN, NOTICE, BRAND } = x;
  const written = [];
  const chapitres = (ids) => (ids || []).map((id) => link(id)).join(', ');

  for (const s of sujets) {
    const rub = RUBRIQUES.find((r) => r.level === s.level);
    if (!rub) throw new Error(`Sujet ${s.id} : niveau inconnu ${s.level}`);
    x.setPage(`${HUB.dir}/${s.id}`);
    const url = `${SITE}/${HUB.dir}/${s.id}.html`;
    const nom = String(s.titre).replace(/^Sujet \d+\s*:\s*/, '');
    const title = frTypo(s.titreTag || `${s.concours.split(',')[0]} : sujet corrigé, ${nom}`);
    const desc = frTypo(s.description || `Sujet original et corrigé pour s’entraîner : ${s.concours}. ${s.duree}, barème par question. ${nom}.`);
    const crumbs = [{ name: 'Accueil', href: '../', url: `${SITE}/` }, { name: 'Sujets de concours', href: './', url: `${SITE}/${HUB.dir}/` }, { name: s.titre, url }];
    trackMeta(title, desc, url);
    const enonce = s.parties.map((p, i) => `<article class="cours-card sujet-partie" id="partie-${i + 1}">
<h3>${inline(p.titre)} <span class="sujet-points">${pts(p.points)}${p.duree ? ` · environ ${esc(p.duree)}` : ''}</span></h3>
${rich(p.enonce)}
</article>`).join('\n');
    const corrige = s.parties.map((p) => `<details class="cours-solution sujet-corrige"><summary>${inline(p.titre)}</summary><div class="cours-solution-body">
${rich(p.corrige)}
${p.bareme && p.bareme.length ? `<p class="math-p"><strong>Barème indicatif</strong></p><ul class="cours-list">${p.bareme.map((b) => `<li>${inline(b)}</li>`).join('')}</ul>` : ''}
${p.conseils ? `<p class="math-p"><strong>Conseils</strong></p>${rich(p.conseils)}` : ''}
${p.chapitres && p.chapitres.length ? `<p class="cours-note">Pour revoir le cours${NB}: ${chapitres(p.chapitres)}.</p>` : ''}
</div></details>`).join('\n');
    const freres = sujets.filter((o) => o.level === s.level && o.id !== s.id);
    const body = `${breadcrumbHtml(crumbs)}

    <header class="cours-hero">
      <p class="landing-tag">📄 ${esc(s.concours)}</p>
      <h1 class="cours-title">${esc(frTypo(s.titre))}</h1>
      <p class="cours-lead">${inline(s.intro)}</p>
      <ul class="hub-facts"><li><strong>${esc(s.duree)}</strong><span>${esc(frTypo(s.epreuve))}</span></li><li><strong>${String(s.points).replace('.', ',')}</strong><span>points</span></li><li><strong>${s.parties.length}</strong><span>${s.parties.length > 1 ? 'parties' : 'partie'}</span></li></ul>
      <p class="cours-note"><strong>${calc(s)}.</strong>${s.noteCalculatrice ? ` ${esc(frTypo(s.noteCalculatrice))}` : ''} Sujet original, écrit pour l'entraînement${NB}: ce n'est pas un sujet officiel. Pour imprimer l'énoncé seul, laissez les corrigés repliés${NB}; un corrigé déplié s'imprime à la suite.</p>
      ${NOTICE}
    </header>

${section('enonce', 'Énoncé', enonce)}

${section('sujet-corrige', 'Corrigé et barème', `<p class="cours-note">Composez d'abord en temps limité, puis ouvrez le corrigé partie par partie. Comparez votre rédaction, pas seulement vos résultats.</p>\n${corrige}`)}

${section('sujet-chapitres', 'Chapitres à travailler', `<ul class="cours-list">${(s.chapitres || []).map((id) => `<li>${link(id)} · <a href="../index.html?chapitre=${encodeURIComponent(id)}">s'entraîner</a></li>`).join('')}</ul>`)}

    <nav class="cours-related" aria-label="Autres sujets">
      <div><p class="cours-related-title">${!freres.length ? 'Autres sujets' : ['sante', 'pass'].includes(s.level) ? 'De la même année' : 'Du même concours'}</p><ul>${freres.map((o) => `<li><a href="${o.id}.html">${esc(frTypo(o.titre))}</a>, ${esc(o.concours.replace(/^[^,]*,\s*/, ''))}</li>`).join('')}<li><a href="./">Tous les sujets de concours</a></li></ul></div>
    </nav>`;
    const ld = {
      '@context': 'https://schema.org', '@type': 'LearningResource', name: s.titre, description: desc, url, inLanguage: 'fr', isAccessibleForFree: true,
      learningResourceType: 'Sujet d’entraînement corrigé', educationalUse: 'Entraînement à un concours', dateModified: DATE_TOKEN, author: AUTHOR_LD, publisher: PUBLISHER_LD,
      isPartOf: { '@type': 'WebSite', name: BRAND, url: `${SITE}/` }
    };
    writeStable(path.join(ROOT, HUB.dir, `${s.id}.html`), layout({ depth: 1, title, description: desc, canonical: url, jsonld: [ld, breadcrumbLd(crumbs)], body, active: 'sujets', tag: 'Concours' }), `/${HUB.dir}/${s.id}.html`);
    written.push(`/${HUB.dir}/${s.id}.html`);
  }

  // Sommaire
  const rubs = RUBRIQUES.map((r) => ({ ...r, list: sujets.filter((s) => s.level === r.level) })).filter((r) => r.list.length);
  x.setPage(HUB.dir);
  writeHub({
    key: 'sujets', dir: HUB.dir, crumb: 'Sujets de concours', tag: 'Concours', concours: true,
    title: frTypo('Sujets de maths corrigés : CRPE, CAPES, agrégation'),
    desc: frTypo(`${sujets.length} sujets de maths originaux et corrigés, au format des épreuves : CRPE, CAPES, agrégation, agro-véto, prépa santé et PASS. Barème par question.`),
    kicker: `📄 ${sujets.length} sujets complets · corrigés`,
    h1: 'Sujets de concours de maths corrigés',
    lead: `Des sujets complets, au format et à la durée des épreuves, avec un corrigé rédigé et un barème par question. Ils sont originaux${NB}: ils complètent les annales officielles, sans les remplacer.`,
    ctas: rubs.slice(0, 2).map((r) => [esc(r.titre), `#${r.id}`]).concat([['📚 Les cours', '../cours/#concours']]),
    facts: [[String(sujets.length), 'sujets complets'], [String(rubs.length), 'concours ou examens'], ['0' + NB + '€', 'sans compte ni pub']],
    sections: rubs.map((r) => ({
      id: r.id, title: r.titre,
      html: `      <div class="hub-grid">${r.list.map((s) => `<article class="cours-card"><h3><a href="${s.id}.html">${esc(frTypo(s.titre))}</a></h3><p>${inline(s.intro)}</p><p class="cours-note">${esc(frTypo(s.concours.replace(/^[^,]*,\s*/, '')))}${NB}: ${esc(frTypo(s.epreuve))}. ${esc(s.duree)}, ${pts(s.points)}. ${calc(s)}.</p></article>`).join('')}</div>`
    })).concat([{
      id: 'methode', title: 'Comment travailler un sujet complet', html: `      <ol class="hub-steps">
        <li><strong>Se mettre en conditions.</strong> Téléphone rangé, durée réelle, une seule séance si possible.</li>
        <li><strong>Lire tout l'énoncé</strong> pendant cinq à dix minutes, et repérer les parties indépendantes.</li>
        <li><strong>Commencer par ce que l'on sait faire</strong>, sans sauter la justification${NB}: une réponse juste mais non justifiée perd des points.</li>
        <li><strong>Admettre un résultat</strong> que l'on n'a pas su démontrer, le dire clairement, et poursuivre.</li>
        <li><strong>Corriger avec le barème</strong>, noter les erreurs récurrentes, puis revoir les chapitres indiqués sous chaque corrigé.</li>
        <li><strong>Refaire à froid</strong>, une semaine plus tard, les questions manquées.</li>
      </ol>` }]),
    faqs: [
      { q: 'Ces sujets sont-ils des annales officielles ?', a: 'Non. Ce sont des sujets originaux, écrits pour ce site dans le format des épreuves. Les annales et les rapports de jury publiés par les ministères et les concours restent la référence.' },
      { q: 'Peut-on imprimer un sujet ?', a: 'Oui. Avec les corrigés repliés, seul l’énoncé s’imprime. Un corrigé déplié s’imprime à la suite de l’énoncé.' },
      { q: 'Le barème est-il celui du concours ?', a: 'Non, il est indicatif. Il montre surtout où sont les points : la justification compte autant que le résultat.' },
      { q: 'Que faire après un sujet mal réussi ?', a: 'Reprendre les chapitres indiqués sous chaque corrigé, s’entraîner sur leurs exercices générés, puis refaire les questions manquées une semaine plus tard.' }
    ],
    boxTitle: 'Revoir un chapitre avant de composer',
    boxText: 'Cours, exercices générés et devoirs corrigés pour chaque concours. Gratuit et sans inscription.',
    ldType: 'CollectionPage',
    ld: { audience: { '@type': 'EducationalAudience', educationalRole: 'Candidat à un concours' }, learningResourceType: 'Sujets corrigés' }
  });
  return written;
}

module.exports = { buildSujets, loadSujets, RUBRIQUES };

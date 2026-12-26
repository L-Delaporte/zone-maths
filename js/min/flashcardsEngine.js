// Copie allégée de js/flashcardsEngine.js (scripts/build_versions.js) : modifier la source.
(function () {
'use strict';
const STORAGE_KEY = 'maths_flashcards_leitner_v1';
function shuffle(list) {
for (let i = list.length - 1; i > 0; i--) {
const j = Math.floor(Math.random() * (i + 1));
[list[i], list[j]] = [list[j], list[i]];
}
return list;
}
window.MathsFlashcards = {
leitnerData: {},
sessionQueue: [],
currentIndex: 0,
isRevealed: false,
sessionStats: {
totalCards: 0,
firstTryCorrect: 0,
retriedLearned: 0,
promotedCount: 0,
xpEarned: 0,
missedCards: []
},
activeChapters: [],
sessionSize: 10,
sessionMode: 'smart', 
keydownListenerBound: null,
init() {
this.enrichCoursesWithExtras();
this.loadStorage();
this.bindShortcuts();
const modal = typeof document !== 'undefined' && document.getElementById('flashcards-modal');
if (modal && !modal._fcBackdropBound) {
modal._fcBackdropBound = true;
modal.addEventListener('click', (e) => {
if (e.target === modal) this.confirmClose();
});
}
},
enrichCoursesWithExtras() {
if (window.MathsDataLoader) window.MathsDataLoader.enrichCourses();
},
loadStorage() {
if (window.MathsStorage && window.MathsStorage.isSavingBlocked() && Object.keys(this.leitnerData).length) return;
try {
const raw = localStorage.getItem(STORAGE_KEY);
if (raw) {
this.leitnerData = JSON.parse(raw);
} else {
this.leitnerData = {};
}
} catch (e) {
console.warn('Erreur lecture localStorage flashcards:', e);
this.leitnerData = {};
}
},
saveStorage() {
try {
localStorage.setItem(STORAGE_KEY, JSON.stringify(this.leitnerData));
} catch (e) {
console.warn('Erreur écriture localStorage flashcards:', e);
}
},
getCardState(cardId) {
if (!this.leitnerData[cardId]) {
this.leitnerData[cardId] = {
box: 1, 
reviewsCount: 0,
correctCount: 0,
wrongCount: 0,
consecutiveCorrect: 0,
lastReviewed: null
};
}
return this.leitnerData[cardId];
},
bindShortcuts() {
if (this.keydownListenerBound) return;
this.keydownListenerBound = (e) => {
const modal = document.getElementById('flashcards-modal');
if (!modal || modal.style.display === 'none') return;
const playScreen = document.getElementById('flashcards-play-screen');
if (!playScreen || playScreen.style.display === 'none') return;
if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
if (e.code === 'Space' || e.key === ' ' || e.key === 'Enter') {
e.preventDefault();
if (!this.isRevealed) {
this.revealAnswer();
}
} else if (e.key === '1' || e.key === 'ArrowLeft') {
if (this.isRevealed) {
e.preventDefault();
this.submitEvaluation(false);
}
} else if (e.key === '2' || e.key === 'ArrowRight') {
if (this.isRevealed) {
e.preventDefault();
this.submitEvaluation(true);
}
} else if (e.key === 'Escape') {
if (e.defaultPrevented) return;
e.preventDefault();
this.confirmClose();
}
};
if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
window.addEventListener('keydown', this.keydownListenerBound);
}
},
openModal(preselectedChapterId = null) {
const modal = document.getElementById('flashcards-modal');
if (!modal) return;
this.loadStorage();
modal.style.display = 'flex';
document.body.style.overflow = 'hidden';
document.body.classList.add('modal-open');
const currentLevel = (window.MathsApp && window.MathsApp.currentLevel) || '3eme';
const allChapters = window.MATHS_CHAPTERS || [];
const chapters = allChapters.filter(c => window.MathsChapterLevels.has(c, currentLevel));
const defaultId = (preselectedChapterId && chapters.some(c => c.id === preselectedChapterId))
? preselectedChapterId
: ((window.MathsApp && window.MathsApp.currentChapterId && chapters.some(c => c.id === window.MathsApp.currentChapterId))
? window.MathsApp.currentChapterId
: (chapters[0] ? chapters[0].id : 'N1'));
const container = document.getElementById('flashcards-chapters-checkboxes');
if (container) {
container.innerHTML = chapters.map(c => {
const cards = this.getCourseCards(c.id);
const count = cards.length;
const isDefault = (c.id === defaultId);
return `
            <label class="diapo-chip fc-chap-chip">
              <input type="checkbox" name="fc-chap" value="${c.id}" ${isDefault ? 'checked' : ''} data-change="MathsFlashcards.updateStatsPreview" />
              <span>${c.num} : ${c.shortTitle || c.title} <small class="fc-chip-count">(${count})</small></span>
            </label>
          `;
}).join('');
}
this.updateStatsPreview();
document.getElementById('flashcards-config-screen').style.display = 'block';
document.getElementById('flashcards-play-screen').style.display = 'none';
document.getElementById('flashcards-summary-screen').style.display = 'none';
this.scrollModalTop();
},
scrollModalTop() {
const box = document.querySelector('#flashcards-modal .flashcards-box');
if (box) box.scrollTop = 0;
},
closeModal() {
const modal = document.getElementById('flashcards-modal');
if (modal) modal.style.display = 'none';
document.body.style.overflow = 'auto';
document.body.classList.remove('modal-open');
},
confirmClose() {
if (this.sessionQueue.length > 0 && this.currentIndex < this.sessionQueue.length) {
if (confirm('Veux-tu vraiment quitter la session de flashcards en cours ? Ta progression actuelle sera conservée.')) {
this.closeModal();
}
} else {
this.closeModal();
}
},
selectAllChapters(checked) {
const checkboxes = document.querySelectorAll('input[name="fc-chap"]');
checkboxes.forEach(cb => cb.checked = !!checked);
this.updateStatsPreview();
},
getCourseCards(chapterId) {
const courses = window.MATHS_COURSES || {};
const course = courses[chapterId];
if (!course || !course.flashcards || !Array.isArray(course.flashcards)) {
return [];
}
return course.flashcards.map((fc, idx) => ({
id: `${chapterId}_fc_${idx}`,
chapterId: chapterId,
cardIndex: idx,
q: fc.q,
a: fc.a
}));
},
updateStatsPreview() {
const checkedBoxes = Array.from(document.querySelectorAll('input[name="fc-chap"]:checked')).map(cb => cb.value);
let allCards = [];
checkedBoxes.forEach(cid => {
allCards = allCards.concat(this.getCourseCards(cid));
});
const countsByBox = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
allCards.forEach(c => {
const state = this.getCardState(c.id);
const b = Math.min(Math.max(state.box || 1, 1), 5);
countsByBox[b]++;
});
const startBtn = document.querySelector('#flashcards-config-screen .modal-footer .btn-primary');
if (startBtn) startBtn.disabled = allCards.length === 0;
const summaryEl = document.getElementById('fc-global-stats-summary');
if (summaryEl) {
summaryEl.innerHTML = `
          <div class="fc-boxes-strip">
            <span class="fc-box-pill b1" title="Boîte 1 : À revoir d'urgence / Nouvelles notions">📦 B1 : <strong>${countsByBox[1]}</strong></span>
            <span class="fc-box-pill b2" title="Boîte 2 : En cours d'ancrage">📦 B2 : <strong>${countsByBox[2]}</strong></span>
            <span class="fc-box-pill b3" title="Boîte 3 : Presque maîtrisé">📦 B3 : <strong>${countsByBox[3]}</strong></span>
            <span class="fc-box-pill b4" title="Boîte 4 : Bien mémorisé">📦 B4 : <strong>${countsByBox[4]}</strong></span>
            <span class="fc-box-pill b5" title="Boîte 5 : Mémoire à long terme (Validé !)">🏆 B5 : <strong>${countsByBox[5]}</strong></span>
          </div>
          <div class="fc-total-selected">
            ${allCards.length ? `${allCards.length} notion${allCards.length > 1 ? 's' : ''} disponible${allCards.length > 1 ? 's' : ''} dans les chapitres cochés` : this.noCardsMessage(checkedBoxes)}
          </div>
        `;
}
},
noCardsMessage(checkedChapters) {
const levelHasCards = Array.from(document.querySelectorAll('input[name="fc-chap"]')).some(cb => this.getCourseCards(cb.value).length > 0);
if (!levelHasCards) return 'Pas encore de flashcards pour ce niveau.';
if (!checkedChapters.length) return 'Coche au moins un chapitre pour réviser ses flashcards.';
return 'Aucune flashcard dans les chapitres cochés : choisis un chapitre dont le compteur n\'est pas à (0).';
},
startSession(overrideCards = null) {
let pool = [];
if (overrideCards && overrideCards.length > 0) {
pool = [...overrideCards];
} else {
const checkedBoxes = Array.from(document.querySelectorAll('input[name="fc-chap"]:checked')).map(cb => cb.value);
if (checkedBoxes.length === 0) {
window.MathsApp.showToast('Coche au moins un chapitre pour réviser ses flashcards.');
return;
}
this.activeChapters = checkedBoxes;
checkedBoxes.forEach(cid => {
pool = pool.concat(this.getCourseCards(cid));
});
if (pool.length === 0) {
window.MathsApp.showToast('Aucune flashcard trouvée pour les chapitres sélectionnés.');
return;
}
const countSelect = document.getElementById('fc-count-select');
const countVal = countSelect ? parseInt(countSelect.value, 10) : 10;
this.sessionSize = countVal;
const modeSelect = document.getElementById('fc-mode-select');
this.sessionMode = modeSelect ? modeSelect.value : 'smart';
if (this.sessionMode === 'focus_wrong') {
const b1Cards = pool.filter(c => this.getCardState(c.id).box === 1);
if (b1Cards.length > 0) {
pool = b1Cards;
}
} else if (this.sessionMode === 'smart') {
pool.sort((a, b) => {
const stateA = this.getCardState(a.id);
const stateB = this.getCardState(b.id);
const weightA = stateA.box === 1 ? 10 : (stateA.box === 2 ? 5 : (stateA.box === 3 ? 2 : 1));
const weightB = stateB.box === 1 ? 10 : (stateB.box === 2 ? 5 : (stateB.box === 3 ? 2 : 1));
return (weightB + Math.random() * 2) - (weightA + Math.random() * 2);
});
} else {
shuffle(pool);
}
if (this.sessionSize > 0 && pool.length > this.sessionSize) {
pool = pool.slice(0, this.sessionSize);
}
}
shuffle(pool);
this.sessionQueue = pool.map(card => ({
...card,
isRetry: false,
failedInSession: false
}));
this.sessionCards = this.sessionQueue.map(({ id, chapterId, q, a }) => ({ id, chapterId, q, a }));
this.currentIndex = 0;
this.isRevealed = false;
this.sessionStats = {
totalCards: pool.length,
firstTryCorrect: 0,
retriedLearned: 0,
promotedCount: 0,
xpEarned: 0,
missedCards: []
};
document.getElementById('flashcards-config-screen').style.display = 'none';
document.getElementById('flashcards-play-screen').style.display = 'block';
document.getElementById('flashcards-summary-screen').style.display = 'none';
this.renderCurrentCard();
},
renderCurrentCard() {
if (this.currentIndex >= this.sessionQueue.length) {
this.finishSession();
return;
}
const card = this.sessionQueue[this.currentIndex];
const state = this.getCardState(card.id);
const chMeta = (window.MATHS_CHAPTERS || []).find(c => c.id === card.chapterId);
const chapterLabel = chMeta ? `${chMeta.num} · ${chMeta.shortTitle || chMeta.title}` : card.chapterId;
const chapBadge = document.getElementById('fc-card-chap-badge');
if (chapBadge) chapBadge.textContent = chapterLabel;
const boxBadge = document.getElementById('fc-card-box-badge');
if (boxBadge) {
const boxNames = {
1: '📦 Boîte 1 : À consolider',
2: '📦 Boîte 2 : En cours',
3: '📦 Boîte 3 : Presque acquis',
4: '📦 Boîte 4 : Solide',
5: '🏆 Boîte 5 : Maîtrisé'
};
boxBadge.textContent = boxNames[state.box] || `📦 Boîte ${state.box}`;
boxBadge.className = `fc-pill-box b${state.box}`;
}
const progressText = document.getElementById('fc-progress-text');
if (progressText) {
progressText.innerHTML = `Notion <strong>${this.currentIndex + 1}</strong> sur <strong>${this.sessionQueue.length}</strong>${card.isRetry ? ' <span class="fc-retry-tag">(Répétition)</span>' : ''}`;
}
const progressBar = document.getElementById('fc-progress-bar');
if (progressBar) {
const pct = Math.min(100, Math.round(((this.currentIndex) / this.sessionQueue.length) * 100));
progressBar.style.width = `${pct}%`;
}
this.isRevealed = false;
const flipper = document.getElementById('fc-flipper');
if (flipper) flipper.classList.remove('is-flipped');
this.scrollModalTop();
const preActions = document.getElementById('fc-pre-reveal-actions');
const postActions = document.getElementById('fc-post-reveal-actions');
if (preActions) preActions.style.display = 'flex';
if (postActions) postActions.style.display = 'none';
const frontContent = document.getElementById('fc-card-front-content');
if (frontContent) {
const qHtml = window.MathsRenderer ? window.MathsRenderer.markdownToHtml(card.q) : card.q;
frontContent.innerHTML = `
          <div class="fc-question-main">${qHtml}</div>
        `;
if (window.MathsRenderer && window.MathsRenderer.renderElement) {
window.MathsRenderer.renderElement(frontContent);
}
}
const backContent = document.getElementById('fc-card-back-content');
if (backContent) {
const aHtml = window.MathsRenderer ? window.MathsRenderer.markdownToHtml(card.a) : card.a;
backContent.innerHTML = `
          <div class="fc-answer-main">${aHtml}</div>
        `;
if (window.MathsRenderer && window.MathsRenderer.renderElement) {
window.MathsRenderer.renderElement(backContent);
}
}
},
revealAnswer() {
if (this.isRevealed) return;
this.isRevealed = true;
const flipper = document.getElementById('fc-flipper');
if (flipper) flipper.classList.add('is-flipped');
const preActions = document.getElementById('fc-pre-reveal-actions');
const postActions = document.getElementById('fc-post-reveal-actions');
if (preActions) preActions.style.display = 'none';
if (postActions) postActions.style.display = 'flex';
if (window.MathsAudio && window.MathsAudio.playTone) {
window.MathsAudio.playTone(330, 'sine', 0.08);
}
},
handleCardClick() {
if (!this.isRevealed) {
this.revealAnswer();
}
},
submitEvaluation(isCorrect) {
if (!this.isRevealed) return;
const currentCard = this.sessionQueue[this.currentIndex];
const state = this.getCardState(currentCard.id);
state.reviewsCount = (state.reviewsCount || 0) + 1;
state.lastReviewed = Date.now();
if (isCorrect) {
state.correctCount = (state.correctCount || 0) + 1;
state.consecutiveCorrect = (state.consecutiveCorrect || 0) + 1;
if (!currentCard.failedInSession) {
this.sessionStats.firstTryCorrect++;
if (state.box < 5) {
state.box++;
this.sessionStats.promotedCount++;
}
const xp = 10;
this.sessionStats.xpEarned += xp;
if (window.MathsApp && window.MathsApp.awardXP) {
window.MathsApp.awardXP(xp);
}
} else {
this.sessionStats.retriedLearned++;
const xp = 5;
this.sessionStats.xpEarned += xp;
if (window.MathsApp && window.MathsApp.awardXP) {
window.MathsApp.awardXP(xp);
}
}
if (window.MathsAudio && window.MathsAudio.playCorrect) {
window.MathsAudio.playCorrect();
}
this.currentIndex++;
} else {
state.wrongCount = (state.wrongCount || 0) + 1;
state.consecutiveCorrect = 0;
state.box = 1;
currentCard.failedInSession = true;
if (!this.sessionStats.missedCards.some(c => c.id === currentCard.id)) {
this.sessionStats.missedCards.push(currentCard);
}
if (window.MathsAudio && window.MathsAudio.playIncorrect) {
window.MathsAudio.playIncorrect();
}
const reinsertOffset = Math.min(3, this.sessionQueue.length - this.currentIndex);
const retryCard = {
...currentCard,
isRetry: true
};
if (reinsertOffset <= 1) {
this.sessionQueue.push(retryCard);
} else {
this.sessionQueue.splice(this.currentIndex + reinsertOffset, 0, retryCard);
}
this.currentIndex++;
}
this.saveStorage();
if (window.MathsBadges) window.MathsBadges.check();
this.renderCurrentCard();
},
finishSession() {
document.getElementById('flashcards-config-screen').style.display = 'none';
document.getElementById('flashcards-play-screen').style.display = 'none';
const summaryScreen = document.getElementById('flashcards-summary-screen');
summaryScreen.style.display = 'block';
this.scrollModalTop();
if (window.MathsConfetti && typeof window.MathsConfetti.launch === 'function') {
window.MathsConfetti.launch();
}
const container = document.getElementById('fc-summary-container');
if (!container) return;
const totalUnique = this.sessionStats.totalCards;
const firstTry = this.sessionStats.firstTryCorrect;
const retried = this.sessionStats.retriedLearned;
const pctFirstTry = totalUnique > 0 ? Math.round((firstTry / totalUnique) * 100) : 100;
let allCards = [];
(this.activeChapters || []).forEach(cid => {
allCards = allCards.concat(this.getCourseCards(cid));
});
const countsByBox = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
allCards.forEach(c => {
const state = this.getCardState(c.id);
countsByBox[state.box]++;
});
let motivationalMsg = "Super entraînement ! Ta mémoire à long terme se construit notion par notion.";
if (pctFirstTry >= 80) {
motivationalMsg = "Impressionnant ! Tes notions de cours sont remarquablement bien maîtrisées.";
} else if (pctFirstTry < 50) {
motivationalMsg = "Excellent travail d'apprentissage ! Les notions répétées aujourd'hui sont maintenant beaucoup plus solides.";
}
container.innerHTML = `
        <div class="fc-summary-header">
          <div class="fc-summary-badge">🎯 ${pctFirstTry} % de réussite au 1er essai</div>
          <p class="fc-summary-motivation">${motivationalMsg}</p>
        </div>

        <div class="fc-stats-grid">
          <div class="fc-stat-card">
            <div class="fc-stat-val text-green">${firstTry} / ${totalUnique}</div>
            <div class="fc-stat-label">Su du premier coup</div>
          </div>
          <div class="fc-stat-card">
            <div class="fc-stat-val text-amber">${retried}</div>
            <div class="fc-stat-label">Appris & validés en répétition</div>
          </div>
          <div class="fc-stat-card">
            <div class="fc-stat-val text-primary">▲ +${this.sessionStats.promotedCount}</div>
            <div class="fc-stat-label">Montée(s) de boîte</div>
          </div>
          <div class="fc-stat-card">
            <div class="fc-stat-val text-purple">+${this.sessionStats.xpEarned} XP</div>
            <div class="fc-stat-label">Points d'expérience gagnés</div>
          </div>
        </div>

        <div class="fc-box-distribution-section">
          <h4><span aria-hidden="true">📦</span> État actuel de tes boîtes de mémorisation (Chapitres révisés) :</h4>
          <div class="fc-boxes-strip large">
            <div class="fc-box-col b1">
              <span class="fc-box-num">${countsByBox[1]}</span>
              <span class="fc-box-title">Boîte 1<br><small>À revoir</small></span>
            </div>
            <div class="fc-box-col b2">
              <span class="fc-box-num">${countsByBox[2]}</span>
              <span class="fc-box-title">Boîte 2<br><small>En cours</small></span>
            </div>
            <div class="fc-box-col b3">
              <span class="fc-box-num">${countsByBox[3]}</span>
              <span class="fc-box-title">Boîte 3<br><small>Acquis</small></span>
            </div>
            <div class="fc-box-col b4">
              <span class="fc-box-num">${countsByBox[4]}</span>
              <span class="fc-box-title">Boîte 4<br><small>Solide</small></span>
            </div>
            <div class="fc-box-col b5">
              <span class="fc-box-num">${countsByBox[5]}</span>
              <span class="fc-box-title">Boîte 5 🏆<br><small>Long terme</small></span>
            </div>
          </div>
        </div>

        ${this.renderSessionRecap()}
      `;
if (window.MathsRenderer && window.MathsRenderer.renderElement) {
window.MathsRenderer.renderElement(container);
}
const retryBtn = document.getElementById('fc-retry-missed-btn');
if (retryBtn) {
if (this.sessionStats.missedCards.length > 0) {
retryBtn.style.display = 'inline-block';
retryBtn.textContent = `🔄 Réviser les ${this.sessionStats.missedCards.length} notion(s) ratée(s)`;
} else {
retryBtn.style.display = 'none';
}
}
},
renderSessionRecap() {
const cards = this.sessionCards || [];
if (!cards.length) return '';
const md = t => (window.MathsRenderer && window.MathsRenderer.markdownToHtml) ? window.MathsRenderer.markdownToHtml(t || '') : (t || '');
const missed = new Set((this.sessionStats.missedCards || []).map(c => c.id));
const items = cards.map((card, i) => {
const chMeta = (window.MATHS_CHAPTERS || []).find(c => c.id === card.chapterId);
const chap = chMeta ? `${chMeta.num} · ${chMeta.shortTitle || chMeta.title}` : card.chapterId;
const wasMissed = missed.has(card.id);
return `
          <li class="fc-recap-item ${wasMissed ? 'is-missed' : 'is-known'}">
            <div class="fc-recap-head">
              <span class="fc-recap-num">${i + 1}</span>
              <span class="fc-recap-chap">${chap}</span>
              <span class="fc-recap-status">${wasMissed ? '🔄 Revue en répétition' : '✅ Sue du premier coup'}</span>
            </div>
            <div class="fc-recap-block fc-recap-q">
              <span class="fc-recap-label">Énoncé</span>
              <div class="fc-recap-text">${md(card.q)}</div>
            </div>
            <div class="fc-recap-block fc-recap-a">
              <span class="fc-recap-label">Correction</span>
              <div class="fc-recap-text">${md(card.a)}</div>
            </div>
          </li>
        `;
}).join('');
return `
        <section class="fc-recap-section" aria-labelledby="fc-recap-title">
          <h4 id="fc-recap-title"><span aria-hidden="true">📝</span> Récapitulatif : énoncés et corrections (${cards.length})</h4>
          <ol class="fc-recap-list">${items}</ol>
        </section>
      `;
},
retryMissedOnly() {
if (this.sessionStats.missedCards.length === 0) return;
this.startSession(this.sessionStats.missedCards);
}
};
if (document.readyState === 'loading') {
document.addEventListener('DOMContentLoaded', () => window.MathsFlashcards.init());
} else {
window.MathsFlashcards.init();
}
})();

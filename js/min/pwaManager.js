// Copie allégée de js/pwaManager.js (scripts/build_versions.js) : modifier la source.
window.MathsPwa = {
deferredPrompt: null,
isIos: false,
isStandalone: false,
init() {
this.isStandalone = window.matchMedia('(display-mode: standalone)').matches ||
window.navigator.standalone === true ||
document.referrer.includes('android-app://');
if (this.isStandalone) {
return;
}
let visits = 0;
try {
visits = parseInt(localStorage.getItem('etabli_visits') || '0', 10) || 0;
if (!sessionStorage.getItem('etabli_visit_counted')) {
visits += 1;
localStorage.setItem('etabli_visits', String(visits));
sessionStorage.setItem('etabli_visit_counted', '1');
}
} catch (e) { }
if (visits < 2) {
return;
}
let dismissedTime = null;
try { dismissedTime = localStorage.getItem('etabli_pwa_dismissed'); } catch (e) { }
if (dismissedTime) {
const elapsed = Date.now() - parseInt(dismissedTime, 10);
if (elapsed < 7 * 24 * 60 * 60 * 1000) {
return;
}
}
this.isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
(navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
window.addEventListener('beforeinstallprompt', (e) => {
e.preventDefault();
this.deferredPrompt = e;
this.showBanner('android');
});
if (this.isIos) {
setTimeout(() => {
this.showBanner('ios');
}, 2500);
}
window.addEventListener('appinstalled', () => {
this.hideBanner();
try { localStorage.setItem('etabli_pwa_installed', 'true'); } catch (e) { }
});
const installBtn = document.getElementById('pwa-install-btn');
if (installBtn) {
installBtn.addEventListener('click', () => this.handleInstallClick());
}
const dismissBtn = document.getElementById('pwa-dismiss-btn');
if (dismissBtn) {
dismissBtn.addEventListener('click', () => this.dismissBanner());
}
const iosCloseBtn = document.getElementById('pwa-ios-modal-close');
if (iosCloseBtn) {
iosCloseBtn.addEventListener('click', () => this.closeIosModal());
}
},
showBanner(platform) {
if (this.isStandalone) return;
if (window.innerWidth > 768 && !this.isIos) return;
const banner = document.getElementById('pwa-install-banner');
if (!banner) return;
const desc = document.getElementById('pwa-banner-desc');
if (desc) {
desc.textContent = platform === 'ios'
? 'Sur iPhone/iPad : contenus déjà ouverts accessibles hors ligne'
: 'Plein écran et contenus déjà ouverts accessibles hors ligne';
desc.style.whiteSpace = 'normal';
}
banner.style.setProperty('display', 'flex', 'important');
},
hideBanner() {
const banner = document.getElementById('pwa-install-banner');
if (!banner) return;
banner.style.opacity = '0';
banner.style.transform = 'translateY(-10px)';
setTimeout(() => {
banner.style.display = 'none';
banner.style.opacity = '';
banner.style.transform = '';
}, 250);
},
dismissBanner() {
this.hideBanner();
try { localStorage.setItem('etabli_pwa_dismissed', Date.now().toString()); } catch (e) { }
},
async handleInstallClick() {
if (this.isIos) {
this.openIosModal();
return;
}
if (this.deferredPrompt) {
this.deferredPrompt.prompt();
try {
const choiceResult = await this.deferredPrompt.userChoice;
if (choiceResult && choiceResult.outcome === 'accepted') {
this.hideBanner();
}
} catch (err) {
console.warn('[PWA] Erreur prompt install :', err);
}
this.deferredPrompt = null;
} else {
this.openIosModal();
}
},
openIosModal() {
const modal = document.getElementById('pwa-ios-modal');
if (modal) {
modal.style.display = 'flex';
}
},
closeIosModal() {
const modal = document.getElementById('pwa-ios-modal');
if (modal) {
modal.style.display = 'none';
}
},
watchUpdates(reg) {
const container = navigator.serviceWorker;
let hadVersion = !!container.controller;
if (reg.waiting && container.controller) this.offerUpdate(reg.waiting);
const onStateChange = (e) => {
if (e.target.state === 'installed' && container.controller) this.offerUpdate(e.target);
};
const followInstalling = () => {
if (reg.installing) reg.installing.addEventListener('statechange', onStateChange);
};
followInstalling();
reg.addEventListener('updatefound', followInstalling);
container.addEventListener('controllerchange', () => {
if (this.reloadOnActivation) window.location.reload();
else if (hadVersion && container.controller) this.offerUpdate(container.controller);
hadVersion = true;
});
let lastCheck = Date.now();
document.addEventListener('visibilitychange', () => {
if (document.visibilityState === 'visible' && Date.now() - lastCheck > 60 * 60 * 1000) {
lastCheck = Date.now();
reg.update().catch(() => {});
}
});
},
offerUpdate(worker) {
const urls = [...document.querySelectorAll('script[src], link[rel="stylesheet"]')].map((el) => el.src || el.href);
const channel = new MessageChannel();
channel.port1.onmessage = (e) => {
if (e.data) worker.postMessage({ type: 'activate' });
else this.showUpdateNotice(worker);
};
worker.postMessage({ type: 'is-current', urls }, [channel.port2]);
},
showUpdateNotice(worker) {
if (document.getElementById('pwa-update-notice')) return;
const notice = document.createElement('div');
notice.id = 'pwa-update-notice';
notice.className = 'pwa-install-banner no-print';
notice.setAttribute('role', 'status');
notice.innerHTML = `
      <div class="pwa-banner-left">
        <div class="pwa-banner-text">
          <strong class="pwa-banner-title">Nouvelle version disponible</strong>
          <span class="pwa-banner-desc" style="white-space: normal">Recharge la page quand tu auras terminé ton exercice.</span>
        </div>
      </div>
      <div class="pwa-banner-actions">
        <button class="pwa-install-btn" type="button">Recharger</button>
        <button class="pwa-dismiss-btn" type="button" aria-label="Plus tard" title="Plus tard">✕</button>
      </div>`;
notice.style.cssText = 'position: fixed; top: calc(env(safe-area-inset-top, 0px) + 0.5rem); left: 0.5rem; right: 0.5rem; ' +
'max-width: 30rem; margin: 0 auto; z-index: 1100; background: var(--bg-surface); border: 1px solid var(--border-color); border-radius: 14px;';
notice.style.setProperty('display', 'flex', 'important');
notice.querySelector('.pwa-install-btn').addEventListener('click', () => {
if (worker.state === 'installed') {
this.reloadOnActivation = true;
worker.postMessage({ type: 'activate' });
} else {
window.location.reload();
}
});
notice.querySelector('.pwa-dismiss-btn').addEventListener('click', () => notice.remove());
document.body.appendChild(notice);
}
};
if (document.readyState === 'loading') {
document.addEventListener('DOMContentLoaded', () => window.MathsPwa.init());
} else {
window.MathsPwa.init();
}
if ('serviceWorker' in navigator) {
window.addEventListener('load', function () {
navigator.serviceWorker.register('./sw.js').then(function (reg) {
console.log('[PWA] Service Worker actif :', reg.scope);
window.MathsPwa.watchUpdates(reg);
}).catch(function (err) {
console.warn('[PWA] Échec enregistrement Service Worker :', err);
});
});
}

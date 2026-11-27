/**
 * L'Établi des Maths — Neige animée du décor de fête (accueil et application).
 *
 * Une toile fixe, derrière le contenu, avec une centaine de flocons au plus : les flocons s'écartent
 * doucement du pointeur de la souris. Remplace la neige CSS (body::after) seulement quand elle tourne.
 *
 * Ne démarre pas (la neige CSS, immobile ou non, reste en place) :
 *   - hors décor de Noël (attribut data-season posé par js/themeInit.js), ou décor désactivé ;
 *   - si l'élève a demandé de réduire les animations, ou en affichage simplifié (data-simple) ;
 *   - à l'impression (la toile est masquée par css/style.css).
 * Économe : pause quand l'onglet est caché, 1,5 pixel par point au plus, aucun calcul sans décor.
 */
(function () {
  'use strict';
  const root = document.documentElement;
  const reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const finePointer = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)').matches : false;

  let canvas = null;
  let ctx = null;
  let flakes = [];
  let raf = 0;
  let w = 0;
  let h = 0;
  let dpr = 1;
  const mouse = { x: -9999, y: -9999, vx: 0, active: false };

  const wanted = () => root.getAttribute('data-season') === 'noel' && !root.hasAttribute('data-simple') && !reduce.matches;

  function makeFlake(top) {
    const r = 0.8 + Math.random() * 2.4;
    return {
      x: Math.random() * w,
      y: top ? -10 - Math.random() * 40 : Math.random() * h,
      r,
      vy: 0.25 + r * 0.22 + Math.random() * 0.25,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.006 + Math.random() * 0.012,
      dx: 0,
      a: 0.45 + Math.random() * 0.5
    };
  }

  function resize() {
    if (!canvas) return;
    dpr = Math.min(1.5, window.devicePixelRatio || 1);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const target = Math.max(30, Math.min(110, Math.round((w * h) / 14000)));
    while (flakes.length < target) flakes.push(makeFlake(false));
    flakes.length = target;
  }

  function frame() {
    raf = 0;
    if (!canvas || document.hidden) return;
    const dark = root.getAttribute('data-theme') === 'dark';
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = dark ? '#ffffff' : '#7f9cc4';
    const R = 110; // rayon d'influence du pointeur (px)
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.sway += f.swaySpeed;
      if (mouse.active) {
        const ex = f.x - mouse.x;
        const ey = f.y - mouse.y;
        const d2 = ex * ex + ey * ey;
        if (d2 < R * R) {
          const d = Math.sqrt(d2) || 1;
          const push = (1 - d / R) * 2.2;
          f.dx += (ex / d) * push + mouse.vx * 0.04 * (1 - d / R);
          f.y += (ey / d) * push * 0.6;
        }
      }
      f.dx *= 0.94;
      f.x += Math.sin(f.sway) * 0.35 + f.dx;
      f.y += f.vy;
      if (f.y > h + 8) Object.assign(f, makeFlake(true));
      if (f.x < -10) f.x = w + 10; else if (f.x > w + 10) f.x = -10;
      ctx.globalAlpha = dark ? f.a : f.a * 0.85;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    mouse.vx *= 0.9;
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (canvas) return;
    canvas = document.createElement('canvas');
    canvas.className = 'season-snow-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    ctx = canvas.getContext('2d');
    if (!ctx) { canvas = null; return; }
    document.body.appendChild(canvas);
    root.classList.add('snow-live');
    flakes = [];
    resize();
    if (!raf) raf = requestAnimationFrame(frame);
  }

  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
    canvas = null;
    ctx = null;
    flakes = [];
    root.classList.remove('snow-live');
  }

  function sync() { if (wanted()) start(); else stop(); }

  function init() {
    sync();
    // Décor activé ou désactivé, affichage simplifié : la neige suit sans recharger la page
    new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-season', 'data-simple'] });
    if (reduce.addEventListener) reduce.addEventListener('change', sync);
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => { if (!document.hidden && canvas && !raf) raf = requestAnimationFrame(frame); });
    if (finePointer) {
      window.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        mouse.vx = e.clientX - (mouse.active ? mouse.x : e.clientX);
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.active = true;
      }, { passive: true });
      document.addEventListener('mouseleave', () => { mouse.active = false; });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

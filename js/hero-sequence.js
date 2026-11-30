/**
 * ==========================================================================
 * LA NOCHE — HERO IMAGE SEQUENCE ENGINE  (split layout)
 * Canvas lives in the RIGHT column (.hseq-canvas-col)
 * 150 frames · ezgif-frame-001.png … ezgif-frame-150.png
 * ==========================================================================
 */

(function HeroSequence() {
  'use strict';

  /* ── CONFIG ─────────────────────────────────────────────────────────── */
  const FRAME_DIR        = 'images/herosection/';
  const FRAME_PREFIX     = 'ezgif-frame-';
  const FRAME_EXT        = '.png';
  const TOTAL_FRAMES     = 151;
  const CACHE_VERSION    = 'v=2';
  const SCROLL_MULTIPLIER = 5;    // ×viewportH of scroll travel
  const LERP_FACTOR      = 0.10;  // Silky smoothness (lower = smoother)

  /* ── DOM refs ───────────────────────────────────────────────────────── */
  const wrapper      = document.getElementById('hero-sequence-wrapper');
  const canvasCol    = document.querySelector('.hseq-canvas-col');
  const canvas       = document.getElementById('hero-seq-canvas');
  const ctx          = canvas.getContext('2d');
  const progressFill = document.getElementById('hseq-progress-fill');
  const swipeHint    = document.getElementById('hseq-swipe-hint');

  if (!wrapper || !canvas || !ctx || !canvasCol) return;

  /* ── State ──────────────────────────────────────────────────────────── */
  const frames   = [];
  let loaded     = 0;
  let allLoaded  = false;

  let targetFrame  = 0;
  let currentFrame = 0;
  let lastDrawn    = -1;

  let dpr  = Math.min(window.devicePixelRatio || 1, 2);
  let colW = 0;   // CSS width  of the canvas column
  let colH = 0;   // CSS height of the canvas column

  /* ── Helpers ─────────────────────────────────────────────────────────  */
  const lerp   = (a, b, t) => a + (b - a) * t;
  const padNum = (n)        => String(n).padStart(3, '0');

  /* ── Measure the right column and size the canvas to match ──────────── */
  function onResize() {
    const rect = canvasCol.getBoundingClientRect();
    colW = rect.width  || (window.innerWidth * 0.58);
    colH = rect.height || window.innerHeight;
    dpr  = Math.min(window.devicePixelRatio || 1, 2);

    // Wrapper height = scroll travel
    wrapper.style.height = (window.innerHeight * SCROLL_MULTIPLIER) + 'px';

    // Physical canvas resolution (HiDPI)
    canvas.width  = Math.round(colW * dpr);
    canvas.height = Math.round(colH * dpr);

    // CSS display size matches the column
    canvas.style.width  = colW + 'px';
    canvas.style.height = colH + 'px';

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Redraw immediately after resize
    lastDrawn = -1;
    const idx = Math.min(Math.round(currentFrame), TOTAL_FRAMES - 1);
    if (frames[idx]) drawFrame(idx);
  }

  /* ── Draw one frame with cover-fit inside the column ────────────────── */
  function drawFrame(index) {
    const img = frames[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;
    if (index === lastDrawn) return;
    lastDrawn = index;

    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // object-fit: cover  within the column dimensions
    const scale  = Math.max(colW / iw, colH / ih);
    const drawW  = iw * scale;
    const drawH  = ih * scale;
    // Centre crop — shift slightly right to favour the subject
    const drawX  = (colW - drawW) / 2;
    const drawY  = (colH - drawH) / 2;

    ctx.clearRect(0, 0, colW, colH);
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }

  /* ── RAF loop ───────────────────────────────────────────────────────── */
  function tick() {
    requestAnimationFrame(tick);
    if (!allLoaded) return;

    currentFrame = lerp(currentFrame, targetFrame, LERP_FACTOR);
    const idx    = Math.min(Math.round(currentFrame), TOTAL_FRAMES - 1);
    drawFrame(idx);

    // HUD progress bar
    if (progressFill) {
      progressFill.style.width =
        ((idx / (TOTAL_FRAMES - 1)) * 100).toFixed(1) + '%';
    }
  }

  /* ── Scroll handler ─────────────────────────────────────────────────── */
  function onScroll() {
    const rect        = wrapper.getBoundingClientRect();
    const totalScroll = wrapper.offsetHeight - window.innerHeight;
    const scrolled    = Math.max(0, -rect.top);
    const progress    = Math.min(scrolled / totalScroll, 1);

    targetFrame = progress * (TOTAL_FRAMES - 1);

    if (swipeHint) {
      swipeHint.classList.toggle('is-hidden', progress > 0.10);
    }
  }

  /* ── Preload all frames ─────────────────────────────────────────────── */
  function preloadFrames() {
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      const idx = i;
      img.src   = FRAME_DIR + FRAME_PREFIX + padNum(i + 1) + FRAME_EXT + '?' + CACHE_VERSION;

      img.onload = () => {
        loaded++;
        if (idx === 0) { lastDrawn = -1; drawFrame(0); }
        if (loaded === TOTAL_FRAMES) allLoaded = true;
      };

      img.onerror = () => {
        loaded++;
        if (loaded === TOTAL_FRAMES) allLoaded = true;
      };

      frames[i] = img;
    }
  }

  /* ── Boot ───────────────────────────────────────────────────────────── */
  function init() {
    onResize();
    preloadFrames();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => {
      // Debounce resize a little
      clearTimeout(window._hseqResizeTimer);
      window._hseqResizeTimer = setTimeout(onResize, 80);
    }, { passive: true });

    tick();
    onScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

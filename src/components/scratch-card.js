(function (App) {
'use strict';

const { haptic } = App.format;

function paintGoldFoil(ctx, w, h) {
  ctx.globalCompositeOperation = 'source-over';
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#c8a556');
  grad.addColorStop(0.28, '#e7d08d');
  grad.addColorStop(0.52, '#c7a04b');
  grad.addColorStop(0.78, '#e8d496');
  grad.addColorStop(1, '#b58d3c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // subtle metallic shimmer speckles
  for (let i = 0; i < 160; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const r = Math.random() * 1.4 + 0.3;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,250,224,0.34)' : 'rgba(120,86,24,0.18)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // delicate inner frame
  ctx.strokeStyle = 'rgba(255,248,225,0.48)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(5.5, 5.5, w - 11, h - 11);

  // centered 4-point star sparkle
  const cx = w / 2, cy = h / 2, s = Math.min(w, h) * 0.11;
  ctx.fillStyle = 'rgba(255,252,238,0.88)';
  ctx.beginPath();
  ctx.moveTo(cx, cy - s);
  ctx.quadraticCurveTo(cx, cy, cx + s, cy);
  ctx.quadraticCurveTo(cx, cy, cx, cy + s);
  ctx.quadraticCurveTo(cx, cy, cx - s, cy);
  ctx.quadraticCurveTo(cx, cy, cx, cy - s);
  ctx.fill();
}

function mountScratchCards(root, { onAllRevealed } = {}) {
  const cards = Array.from(root.querySelectorAll('.scratch-card'));
  let revealedCount = 0;

  cards.forEach((card) => {
    const canvas = card.querySelector('canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    let drawing = false;
    let done = false;
    let lastPt = null;
    let strokeSamples = 0;

    function setup() {
      const rect = card.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(96, Math.round(rect.width));
      const h = Math.max(112, Math.round(rect.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paintGoldFoil(ctx, w, h);
    }

    setup();

    function getPoint(e) {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    function eraseSegment(from, to) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = Math.max(26, canvas.clientWidth * 0.28);
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(to.x, to.y, ctx.lineWidth * 0.48, 0, Math.PI * 2);
      ctx.fill();
    }

    function checkProgress() {
      if (done) return;
      const { width, height } = canvas;
      const data = ctx.getImageData(0, 0, width, height).data;
      let clear = 0;
      const total = data.length / 4;
      for (let i = 3; i < data.length; i += 16) {
        if (data[i] < 40) clear++;
      }
      const ratio = clear / (total / 4);
      if (ratio >= 0.36) revealCard();
    }

    function revealCard() {
      if (done) return;
      done = true;
      card.classList.add('is-scratched');
      haptic();
      revealedCount++;
      if (revealedCount === cards.length) onAllRevealed?.();
    }

    canvas.addEventListener('pointerdown', (e) => {
      if (done) return;
      drawing = true;
      try { canvas.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      const pt = getPoint(e);
      lastPt = pt;
      eraseSegment(pt, { x: pt.x + 0.5, y: pt.y + 0.5 });
      strokeSamples++;
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!drawing || done) return;
      const pt = getPoint(e);
      eraseSegment(lastPt || pt, pt);
      lastPt = pt;
      strokeSamples++;
      if (strokeSamples % 6 === 0) checkProgress();
    });

    const stop = () => {
      if (!drawing) return;
      drawing = false;
      lastPt = null;
      checkProgress();
    };
    canvas.addEventListener('pointerup', stop);
    canvas.addEventListener('pointercancel', stop);

    // Accessibility: keyboard Enter/Space reveals the card
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        revealCard();
      }
    });
  });
}

App.scratch = { mountScratchCards };
})(window.PardaInvite = window.PardaInvite || {});

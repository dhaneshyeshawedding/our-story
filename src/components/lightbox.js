(function (App) {
'use strict';

const { toGujaratiDigits } = App.format;

function createLightbox(photos) {
  if (!photos?.length) return { open() {} };

  const el = document.createElement('div');
  el.className = 'lightbox';
  el.hidden = true;
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.innerHTML = `
    <div class="lightbox-backdrop" data-close></div>
    <div class="lightbox-top">
      <span class="lightbox-counter"></span>
      <button type="button" class="lightbox-close" data-close aria-label="બંધ કરો">✕</button>
    </div>
    <figure class="lightbox-stage">
      <img alt="">
      <figcaption></figcaption>
    </figure>
    <div class="lightbox-nav">
      <button type="button" data-dir="-1" aria-label="અગાઉનો ફોટો">‹</button>
      <button type="button" data-dir="1" aria-label="આગળનો ફોટો">›</button>
    </div>`;
  document.body.appendChild(el);

  const img = el.querySelector('img');
  const cap = el.querySelector('figcaption');
  const counter = el.querySelector('.lightbox-counter');
  let index = 0;

  function render() {
    const p = photos[index];
    img.src = p.src;
    img.alt = p.caption || '';
    cap.textContent = p.caption || '';
    counter.textContent = `${toGujaratiDigits(index + 1)} / ${toGujaratiDigits(photos.length)}`;
  }

  function open(i = 0) {
    index = (i + photos.length) % photos.length;
    render();
    el.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function close() {
    el.hidden = true;
    document.body.style.overflow = '';
  }

  el.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) close();
    const nav = e.target.closest('[data-dir]');
    if (nav) {
      index = (index + Number(nav.dataset.dir) + photos.length) % photos.length;
      render();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (el.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') { index = (index + 1) % photos.length; render(); }
    if (e.key === 'ArrowLeft') { index = (index - 1 + photos.length) % photos.length; render(); }
  });

  return { open, close };
}

App.lightbox = { createLightbox };
})(window.PardaInvite = window.PardaInvite || {});

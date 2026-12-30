(function (App) {
'use strict';

const { haptic } = App.format;

function createToast() {
  const el = document.createElement('div');
  el.className = 'toast';
  el.setAttribute('role', 'status');
  el.setAttribute('aria-live', 'polite');
  document.body.appendChild(el);
  let timer = 0;
  return (msg) => {
    el.textContent = msg;
    el.classList.add('is-shown');
    clearTimeout(timer);
    timer = setTimeout(() => el.classList.remove('is-shown'), 2400);
  };
}

function createFloatingControls(cfg, showToast) {
  const wrap = document.createElement('div');
  wrap.className = 'floating-controls';

  const rsvpJump = document.createElement('button');
  rsvpJump.type = 'button';
  rsvpJump.className = 'float-pill';
  rsvpJump.textContent = 'હાજરી';
  rsvpJump.setAttribute('aria-label', 'હાજરી વિભાગ પર જાઓ');
  rsvpJump.addEventListener('click', () => {
    haptic();
    document.getElementById('rsvp')?.scrollIntoView({ behavior: 'smooth' });
  });
  wrap.appendChild(rsvpJump);

  let audio = null;
  let started = false;
  let musicBtn = null;

  if (cfg.extras.music) {
    audio = Object.assign(new Audio(cfg.extras.music), { loop: true, preload: 'none' });
    musicBtn = document.createElement('button');
    musicBtn.type = 'button';
    musicBtn.className = 'float-music';
    musicBtn.setAttribute('aria-label', 'સંગીત ચાલુ / બંધ કરો');
    musicBtn.innerHTML = '<span class="play-icon">▶</span><span class="pause-icon">❚❚</span>';

    audio.addEventListener('play', () => musicBtn.classList.add('is-playing'));
    audio.addEventListener('pause', () => musicBtn.classList.remove('is-playing'));
    musicBtn.addEventListener('click', () => {
      haptic();
      started = true;
      if (audio.paused) audio.play().catch(() => {});
      else audio.pause();
    });
    wrap.appendChild(musicBtn);
  } else {
    // Share quick-action gold circular button in bottom-right when no mp3 is attached
    const shareBtn = document.createElement('button');
    shareBtn.type = 'button';
    shareBtn.className = 'float-music';
    shareBtn.setAttribute('aria-label', 'આમંત્રણ શેર કરો');
    shareBtn.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5v11M7.8 7.7 12 3.5l4.2 4.2"/><path d="M5.5 11.5v7a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5v-7"/></svg>';
    shareBtn.addEventListener('click', async () => {
      haptic();
      const url = location.href.split('#')[0];
      if (navigator.share) {
        navigator.share({ title: document.title, text: cfg.footer.shareText, url }).catch(() => {});
        return;
      }
      try {
        await navigator.clipboard.writeText(url);
        showToast(cfg.footer.copiedToast);
      } catch {
        showToast(url);
      }
    });
    wrap.appendChild(shareBtn);
  }

  document.body.appendChild(wrap);

  return {
    show() { wrap.classList.add('is-visible'); },
    startMusic() {
      if (!audio || started) return;
      started = true;
      audio.play().catch(() => {});
    },
  };
}

App.controls = { createToast, createFloatingControls };
})(window.PardaInvite = window.PardaInvite || {});

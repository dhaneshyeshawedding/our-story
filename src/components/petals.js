(function (App) {
'use strict';

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const COLOURS = ['#9e1429', '#c8263e', '#e7c16d', '#f5dfa8', '#7d0d1d'];

function createPetals(enabled) {
  if (!enabled || reduceMotion) return () => {};
  const layer = document.createElement('div');
  layer.className = 'petal-layer';
  layer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(layer);

  return function rain(count = 30) {
    const W = window.innerWidth;
    const H = window.innerHeight;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('i');
      const sz = 7 + Math.random() * 8;
      p.className = 'petal';
      p.style.cssText = `width:${sz}px;height:${sz * 1.25}px;left:${Math.random() * W}px;background:${COLOURS[i % COLOURS.length]}`;
      layer.appendChild(p);
      const drift = (Math.random() - 0.5) * 180;
      const spin = (Math.random() - 0.5) * 680;
      p.animate([
        { transform: 'translate3d(0,-30px,0) rotate(0deg) rotateY(0deg)', opacity: 0 },
        { opacity: 0.95, offset: 0.1 },
        { transform: `translate3d(${drift * 0.5}px,${H * 0.5}px,0) rotate(${spin * 0.5}deg) rotateY(180deg)`, offset: 0.5 },
        { transform: `translate3d(${drift}px,${H + 40}px,0) rotate(${spin}deg) rotateY(360deg)`, opacity: 0.85 },
      ], {
        duration: 2800 + Math.random() * 2400,
        delay: Math.random() * 700,
        easing: 'cubic-bezier(.3,.1,.6,1)',
        fill: 'both',
      }).onfinish = () => p.remove();
    }
  };
}

App.petals = { createPetals };
})(window.PardaInvite = window.PardaInvite || {});

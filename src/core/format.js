(function (App) {
'use strict';

const GU_DIGITS = '૦૧૨૩૪૫૬૭૮૯';
const IST_OFFSET_MIN = 330;

function toGujaratiDigits(value) {
  return String(value ?? '').replace(/\d/g, (d) => GU_DIGITS[d]);
}

function parseISTDate(text) {
  const m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T ](\d{1,2}):(\d{2}))?/.exec(String(text ?? '').trim());
  if (!m) return null;
  const y = +m[1], mo = +m[2], d = +m[3];
  const hh = m[4] !== undefined ? +m[4] : 0;
  const mm = m[5] !== undefined ? +m[5] : 0;
  return {
    y, mo, d, hh, mm,
    utc: Date.UTC(y, mo - 1, d, hh, mm) - IST_OFFSET_MIN * 60_000,
  };
}

function readGuestName() {
  try {
    const p = new URLSearchParams(window.location.search);
    return (p.get('guest') || p.get('to') || p.get('name') || '').trim().slice(0, 80);
  } catch {
    return '';
  }
}

function fill(template, vars = {}) {
  return String(template ?? '').replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
}

function haptic() {
  if (navigator.vibrate && !/iP(hone|ad|od)/.test(navigator.userAgent)) {
    try { navigator.vibrate(10); } catch { /* ignore */ }
  }
}

function mapUrlFor(cfg) {
  if (cfg.wedding.mapUrl) return cfg.wedding.mapUrl;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cfg.wedding.mapQuery || cfg.wedding.venueName)}`;
}

App.format = { toGujaratiDigits, parseISTDate, readGuestName, fill, haptic, mapUrlFor };
})(window.PardaInvite = window.PardaInvite || {});

(function (App) {
'use strict';

const { parseISTDate } = App.format;
const stamp = (ms) => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const esc = (v) => String(v ?? '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');

function fold(line) {
  const enc = new TextEncoder();
  const out = [];
  let cur = '', bytes = 0;
  for (const ch of line) {
    const sz = enc.encode(ch).length;
    if (bytes + sz > 73) { out.push(cur); cur = ' '; bytes = 1; }
    cur += ch;
    bytes += sz;
  }
  out.push(cur);
  return out.join('\r\n');
}

function downloadEventICS({ title, start, end, location, description, filename = 'shubh-vivah' }) {
  const s = parseISTDate(start);
  if (!s) return;
  const e = parseISTDate(end) || { utc: s.utc + 3 * 3600e3 };
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//DhaneshYesha//Kankotri//GU',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${s.utc}-${filename}@dhanesh-yesha`,
    `DTSTAMP:${stamp(Date.now())}`,
    `DTSTART:${stamp(s.utc)}`,
    `DTEND:${stamp(e.utc)}`,
    `SUMMARY:${esc(title)}`,
    `LOCATION:${esc(location)}`,
    `DESCRIPTION:${esc(description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].map(fold).join('\r\n');

  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `${filename}.ics` });
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

App.calendar = { downloadEventICS };
})(window.PardaInvite = window.PardaInvite || {});

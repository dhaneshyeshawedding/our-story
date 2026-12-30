(function (App) {
'use strict';

const { raw } = App.html;

/** Signature ruby-rose & antique-gold scrollwork divider (seen under every heading in reference) */
function floralDivider() {
  return raw(`
    <svg class="floral-divider" viewBox="0 0 280 34" aria-hidden="true">
      <defs>
        <radialGradient id="rose-grad" cx="42%" cy="38%" r="60%">
          <stop offset="0%" stop-color="#e1586a"/>
          <stop offset="55%" stop-color="#a81b31"/>
          <stop offset="100%" stop-color="#690a19"/>
        </radialGradient>
        <linearGradient id="gold-filigree" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#b89348" stop-opacity=".2"/>
          <stop offset="25%" stop-color="#b89348"/>
          <stop offset="50%" stop-color="#e1c176"/>
          <stop offset="75%" stop-color="#b89348"/>
          <stop offset="100%" stop-color="#b89348" stop-opacity=".2"/>
        </linearGradient>
      </defs>
      <!-- delicate gold scrollwork tendrils -->
      <path d="M18 17c18-1 30-9 44-7 10 1 12 10 24 10 12 0 18-8 32-8" fill="none" stroke="url(#gold-filigree)" stroke-width="1.25" stroke-linecap="round"/>
      <path d="M36 19c14 5 26 9 40 4 10-4 18-6 36-6" fill="none" stroke="url(#gold-filigree)" stroke-width="1" stroke-linecap="round"/>
      <path d="M262 17c-18-1-30-9-44-7-10 1-12 10-24 10-12 0-18-8-32-8" fill="none" stroke="url(#gold-filigree)" stroke-width="1.25" stroke-linecap="round"/>
      <path d="M244 19c-14 5-26 9-40 4-10-4-18-6-36-6" fill="none" stroke="url(#gold-filigree)" stroke-width="1" stroke-linecap="round"/>
      <!-- emerald leaves -->
      <g fill="#4c6b42" opacity=".9">
        <path d="M124 17c-9-7-18-8-24-3 7 6 16 7 24 3z"/>
        <path d="M122 18c-8 7-17 9-23 5 6-6 15-8 23-5z"/>
        <path d="M156 17c9-7 18-8 24-3-7 6-16 7-24 3z"/>
        <path d="M158 18c8 7 17 9 23 5-6-6-15-8-23-5z"/>
        <path d="M88 15c-6-5-13-5-17-1 5 4 12 5 17 1z"/>
        <path d="M192 15c6-5 13-5 17-1-5 4-12 5-17 1z"/>
      </g>
      <!-- side ruby buds -->
      <circle cx="96" cy="17" r="4" fill="url(#rose-grad)"/>
      <circle cx="184" cy="17" r="4" fill="url(#rose-grad)"/>
      <circle cx="64" cy="16" r="2.4" fill="#c59944"/>
      <circle cx="216" cy="16" r="2.4" fill="#c59944"/>
      <!-- golden halo behind center rose -->
      <circle cx="140" cy="17" r="12.5" fill="none" stroke="#c89e47" stroke-width=".9" stroke-dasharray="1.5 2"/>
      <!-- center ruby rose -->
      <g transform="translate(140 17)">
        <circle r="9.5" fill="url(#rose-grad)"/>
        <path d="M-5 -2c2-4 8-4 10 0-1 5-8 6-10 0z" fill="#d94e61" opacity=".75"/>
        <path d="M-3 1c1-3 5-3 6 0-1 3-5 3-6 0z" fill="#f398a3" opacity=".65"/>
        <circle r="2" fill="#f3d68b"/>
      </g>
      <!-- outer gold sparkles -->
      <circle cx="12" cy="17" r="1.4" fill="#c59944"/>
      <circle cx="268" cy="17" r="1.4" fill="#c59944"/>
    </svg>
  `);
}

/** Circular monogram crest (like TV in reference, rendered with Gujarati ધ | યે) */
function monogramCrest(a = 'ધ', b = 'યે', sizeClass = '') {
  return raw(`
    <div class="monogram-crest ${sizeClass}" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-width="1.6"/>
        <circle cx="60" cy="60" r="49" fill="none" stroke="#c49b46" stroke-width=".85"/>
        <circle cx="60" cy="6" r="2" fill="#c49b46"/>
        <circle cx="60" cy="114" r="2" fill="#c49b46"/>
      </svg>
      <div class="monogram-letters">
        <span>${a}</span><i></i><span>${b}</span>
      </div>
    </div>
  `);
}

/** Ornate multi-tier crystal chandelier with warm flickering candles */
function chandelierSVG() {
  const candle = (x, y, i) => `
    <g transform="translate(${x} ${y})">
      <circle class="ch-glow" cx="0" cy="-12" r="18" fill="url(#ch-halo)" style="--i:${i}"/>
      <rect x="-2" y="-7" width="4" height="8.5" rx="1" fill="#fff7e2"/>
      <path d="M-4.5 1.5h9l-1.3 2.5h-6.4z" fill="url(#ch-gold)"/>
      <path class="ch-flame" style="--i:${i}" d="M0 -18.5C2.8 -13.5 3 -9.5 0 -6.8C-3 -9.5 -2.8 -13.5 0 -18.5Z" fill="url(#ch-fire)"/>
      <path d="M0 -13.5C1.2 -11.4 1.2 -9.3 0 -7.8C-1.2 -9.3 -1.2 -11.4 0 -13.5Z" fill="#fffef2"/>
    </g>`;

  const crystal = (x, y, h = 11) => `
    <g transform="translate(${x} ${y})">
      <line x1="0" y1="0" x2="0" y2="3" stroke="#f6e3ad" stroke-width=".6"/>
      <path d="M0 3L2.5 ${3 + h * 0.45}L0 ${3 + h}L-2.5 ${3 + h * 0.45}Z" fill="#fff8e0" fill-opacity=".88" stroke="#d5ab52" stroke-width=".5"/>
    </g>`;

  return raw(`
    <svg class="chandelier-svg" viewBox="0 0 260 175" aria-hidden="true">
      <defs>
        <linearGradient id="ch-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f7de9a"/>
          <stop offset="55%" stop-color="#c9963b"/>
          <stop offset="100%" stop-color="#7c5519"/>
        </linearGradient>
        <radialGradient id="ch-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffe599" stop-opacity=".9"/>
          <stop offset="45%" stop-color="#ffba49" stop-opacity=".35"/>
          <stop offset="100%" stop-color="#ffba49" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="ch-fire" cx="50%" cy="72%" r="60%">
          <stop offset="0%" stop-color="#fffce0"/>
          <stop offset="48%" stop-color="#ffd15c"/>
          <stop offset="100%" stop-color="#f27a24"/>
        </radialGradient>
      </defs>
      <g class="ch-sway">
        <path d="M130 0v26" stroke="url(#ch-gold)" stroke-width="2.4" stroke-dasharray="3.2 2"/>
        <path d="M112 2h36c-5 7-11 10-18 10s-13-3-18-10z" fill="url(#ch-gold)"/>
        <path d="M130 26v92" stroke="url(#ch-gold)" stroke-width="2.8"/>
        <ellipse cx="130" cy="40" rx="9" ry="5" fill="url(#ch-gold)"/>
        <path d="M118 62c4-8 20-8 24 0-4 7-20 7-24 0z" fill="url(#ch-gold)"/>
        <ellipse cx="130" cy="98" rx="13" ry="6.5" fill="url(#ch-gold)"/>
        <path d="M115 112c5 12 25 12 30 0z" fill="url(#ch-gold)"/>
        <!-- upper tier -->
        <path d="M130 56C112 54 98 63 86 50" fill="none" stroke="url(#ch-gold)" stroke-width="2.1" stroke-linecap="round"/>
        <path d="M130 56C148 54 162 63 174 50" fill="none" stroke="url(#ch-gold)" stroke-width="2.1" stroke-linecap="round"/>
        <!-- lower wide tier -->
        <path d="M126 96C98 99 70 110 42 84" fill="none" stroke="url(#ch-gold)" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M134 96C162 99 190 110 218 84" fill="none" stroke="url(#ch-gold)" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M128 100C110 105 92 112 74 92" fill="none" stroke="url(#ch-gold)" stroke-width="2.1" stroke-linecap="round"/>
        <path d="M132 100C150 105 168 112 186 92" fill="none" stroke="url(#ch-gold)" stroke-width="2.1" stroke-linecap="round"/>
        <!-- crystal bead swags -->
        <path d="M86 54Q108 79 130 70Q152 79 174 54" fill="none" stroke="#fff5d6" stroke-width="1.3" stroke-dasharray="1.5 3.2" stroke-linecap="round"/>
        <path d="M42 88Q84 120 130 109Q176 120 218 88" fill="none" stroke="#fff5d6" stroke-width="1.4" stroke-dasharray="1.6 3.3" stroke-linecap="round"/>
        <path d="M74 96Q102 118 130 112Q158 118 186 96" fill="none" stroke="#f7e7ba" stroke-width="1.1" stroke-dasharray="1.4 3" stroke-linecap="round"/>
        ${crystal(42, 88, 14)}${crystal(74, 96, 15)}${crystal(86, 54, 11)}
        ${crystal(108, 110, 14)}${crystal(130, 120, 22)}${crystal(152, 110, 14)}
        ${crystal(174, 54, 11)}${crystal(186, 96, 15)}${crystal(218, 88, 14)}
        ${candle(42, 82, 0)}${candle(74, 90, 1)}${candle(86, 48, 2)}
        ${candle(130, 38, 3)}${candle(174, 48, 4)}${candle(186, 90, 5)}${candle(218, 82, 6)}
      </g>
    </svg>
  `);
}

/** Couple silhouette on candlelit rose-petal stage (mirrors the iconic 00:06-00:10 frame!) */
function stageCoupleScene() {
  const candleCluster = (cx, cy, s = 1) => `
    <g transform="translate(${cx} ${cy}) scale(${s})">
      <circle cx="0" cy="-16" r="22" fill="url(#stage-glow)" opacity=".75"/>
      <rect x="-12" y="-8" width="5" height="16" rx="1.5" fill="#fff6df"/>
      <rect x="-2" y="-14" width="6" height="22" rx="1.5" fill="#fff6df"/>
      <rect x="8" y="-5" width="4.5" height="13" rx="1.5" fill="#fff6df"/>
      <path class="ch-flame" d="M-9.5 -14c1.6 2.5 1.6 4.5 0 6-1.6-1.5-1.6-3.5 0-6z" fill="#ffcf5c"/>
      <path class="ch-flame" d="M1 -21c1.9 3 1.9 5.2 0 7-1.9-1.8-1.9-4 0-7z" fill="#ffd970"/>
      <path class="ch-flame" d="M10.2 -10.5c1.4 2.2 1.4 4 0 5.5-1.4-1.5-1.4-3.3 0-5.5z" fill="#ffcf5c"/>
    </g>`;

  return raw(`
    <svg class="stage-couple-svg" viewBox="0 0 420 290" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <radialGradient id="stage-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffe8a3" stop-opacity=".95"/>
          <stop offset="55%" stop-color="#f2a944" stop-opacity=".35"/>
          <stop offset="100%" stop-color="#f2a944" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="lehenga-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#b8162c"/>
          <stop offset="55%" stop-color="#870a1c"/>
          <stop offset="100%" stop-color="#520410"/>
        </linearGradient>
        <linearGradient id="sherwani-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#faf1de"/>
          <stop offset="65%" stop-color="#e4d0ac"/>
          <stop offset="100%" stop-color="#c4a97d"/>
        </linearGradient>
        <linearGradient id="floor-reflect" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#6b371b" stop-opacity=".45"/>
          <stop offset="55%" stop-color="#3c130d" stop-opacity=".78"/>
          <stop offset="100%" stop-color="#f8f1e3" stop-opacity="1"/>
        </linearGradient>
      </defs>

      <!-- Reflective stage floor -->
      <rect x="0" y="185" width="420" height="105" fill="url(#floor-reflect)"/>
      <ellipse cx="210" cy="186" rx="195" ry="16" fill="#ffdf9b" opacity=".28"/>

      <!-- Left & Right lush stage flower & candle arrangements -->
      <g opacity=".95">
        <ellipse cx="52" cy="176" rx="54" ry="22" fill="#3b1e10"/>
        <circle cx="24" cy="168" r="14" fill="#9c1426"/><circle cx="44" cy="162" r="13" fill="#f7ead2"/>
        <circle cx="64" cy="168" r="12" fill="#b81c30"/><circle cx="82" cy="174" r="10" fill="#e89a38"/>
        <circle cx="34" cy="178" r="11" fill="#700c1b"/><circle cx="56" cy="179" r="11" fill="#f3e0bc"/>
        ${candleCluster(84, 168, 0.85)}
        ${candleCluster(36, 158, 0.72)}

        <ellipse cx="368" cy="176" rx="54" ry="22" fill="#3b1e10"/>
        <circle cx="396" cy="168" r="14" fill="#9c1426"/><circle cx="376" cy="162" r="13" fill="#f7ead2"/>
        <circle cx="356" cy="168" r="12" fill="#b81c30"/><circle cx="338" cy="174" r="10" fill="#e89a38"/>
        <circle cx="386" cy="178" r="11" fill="#700c1b"/><circle cx="364" cy="179" r="11" fill="#f3e0bc"/>
        ${candleCluster(336, 168, 0.85)}
        ${candleCluster(384, 158, 0.72)}
      </g>

      <!-- Scattered red rose petals on reflective floor -->
      <g fill="#a3152a" opacity=".78">
        <ellipse cx="145" cy="212" rx="4.5" ry="2" transform="rotate(-12 145 212)"/>
        <ellipse cx="172" cy="226" rx="5" ry="2.2" transform="rotate(14 172 226)"/>
        <ellipse cx="242" cy="218" rx="4.5" ry="2" transform="rotate(-18 242 218)"/>
        <ellipse cx="274" cy="208" rx="4" ry="1.8" transform="rotate(10 274 208)"/>
        <ellipse cx="195" cy="242" rx="5" ry="2.1" transform="rotate(8 195 242)"/>
        <ellipse cx="226" cy="236" rx="4.2" ry="1.8" transform="rotate(-14 226 236)"/>
        <ellipse cx="122" cy="232" rx="4" ry="1.8" transform="rotate(20 122 232)"/>
        <ellipse cx="298" cy="228" rx="4.5" ry="2" transform="rotate(-8 298 228)"/>
        <ellipse cx="162" cy="254" rx="4.8" ry="2" transform="rotate(-6 162 254)"/>
        <ellipse cx="255" cy="252" rx="4.8" ry="2" transform="rotate(16 255 252)"/>
      </g>

      <!-- Soft golden reflection beneath the couple -->
      <ellipse cx="210" cy="218" rx="58" ry="18" fill="#5e111b" opacity=".28"/>

      <!-- BRIDE (left, facing lit stage in embroidered crimson & gold lehenga) -->
      <g transform="translate(178 72)">
        <!-- Flowing lehenga skirt -->
        <path d="M-9 58C-18 82-32 118-38 140C-15 147 16 147 36 140C28 116 18 82 12 58Z" fill="url(#lehenga-grad)"/>
        <!-- Gold zardozi hem & panel embroidery -->
        <path d="M-36 134C-14 141 15 141 34 134" fill="none" stroke="#e5c170" stroke-width="3.2" stroke-dasharray="3 2"/>
        <path d="M-33 127C-13 134 14 134 31 127" fill="none" stroke="#d4a64a" stroke-width="1.2"/>
        <path d="M-6 66L-20 132M2 66L0 135M8 66L18 132" stroke="#e5c170" stroke-width=".8" stroke-dasharray="2 3" opacity=".75"/>
        <!-- Blouse & sheer veil dupatta draped from head -->
        <path d="M-11 32C-14 44-13 54-9 60H12C15 54 15 44 12 32Z" fill="#7d0919"/>
        <path d="M0 10C-14 14-20 36-24 68C-27 94-28 116-24 134C-6 126 10 120 22 104C22 72 18 36 12 16Z" fill="#b4172d" fill-opacity=".68" stroke="#e6c373" stroke-width="1.1"/>
        <!-- Bridal bun with mogra gajra & head silhouette -->
        <circle cx="0" cy="21" r="10.5" fill="#231210"/>
        <circle cx="0" cy="26" r="6" fill="#1a0d0b"/>
        <path d="M-6.5 24c3 3 10 3 13 0" fill="none" stroke="#fff7e2" stroke-width="2.6" stroke-linecap="round"/>
      </g>

      <!-- GROOM (right, facing lit stage in royal ivory sherwani & gold stole) -->
      <g transform="translate(232 58)">
        <!-- Churidar trousers -->
        <path d="M-11 106L-9 152H-1L0 112L1 152H9L11 106Z" fill="#d9c49c"/>
        <!-- Shoes -->
        <ellipse cx="-5" cy="153" rx="6" ry="2.6" fill="#4a2614"/>
        <ellipse cx="6" cy="153" rx="6" ry="2.6" fill="#4a2614"/>
        <!-- Tailored ivory sherwani coat -->
        <path d="M-17 36C-21 56-19 88-16 116C-6 120 8 120 17 116C20 88 21 56 17 36C11 31 -11 31 -17 36Z" fill="url(#sherwani-grad)" stroke="#c7a96d" stroke-width=".9"/>
        <!-- Draped embroidered dupatta / shawl over shoulder -->
        <path d="M6 34C15 44 19 72 22 118C16 122 11 122 7 117C9 82 7 54 1 36Z" fill="#efe2c4" stroke="#d1ab5c" stroke-width="1"/>
        <path d="M8 113H21" stroke="#c89a40" stroke-width="2.2"/>
        <!-- Head & neat groom hair -->
        <circle cx="0" cy="20" r="10.8" fill="#1e1310"/>
        <rect x="-4.5" y="29" width="9" height="6" rx="2" fill="#cfa27a"/>
      </g>
    </svg>
  `);
}

/** Full-width illuminated night Haveli / Banquet banner (mirrors 00:34 frame) */
function palaceNightBanner() {
  const archWindow = (x, y, w = 16, h = 24) => `
    <path d="M${x} ${y + h}V${y + 9}Q${x + w / 2} ${y - 2} ${x + w} ${y + 9}V${y + h}Z" fill="url(#win-glow)" stroke="#e7c36f" stroke-width="1"/>`;
  const diyaDot = (x, y) => `
    <circle cx="${x}" cy="${y}" r="5.5" fill="url(#win-glow)" opacity=".55"/>
    <ellipse cx="${x}" cy="${y + 2}" rx="3.4" ry="1.4" fill="#d9a541"/>
    <path d="M${x} ${y - 3.5}c1.4 2 1.4 3.4 0 4.5-1.4-1.1-1.4-2.5 0-4.5z" fill="#fff3b8"/>`;

  return raw(`
    <svg class="palace-banner-svg" viewBox="0 0 420 190" aria-hidden="true">
      <defs>
        <linearGradient id="night-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4e0715"/>
          <stop offset="65%" stop-color="#760c20"/>
          <stop offset="100%" stop-color="#3c0510"/>
        </linearGradient>
        <linearGradient id="palace-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f3d68f"/>
          <stop offset="50%" stop-color="#c99941"/>
          <stop offset="100%" stop-color="#8b6120"/>
        </linearGradient>
        <radialGradient id="win-glow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#fff8d6"/>
          <stop offset="55%" stop-color="#f6bd54"/>
          <stop offset="100%" stop-color="#b85b18"/>
        </radialGradient>
      </defs>
      <!-- Deep ruby night sky + glowing moon & stars -->
      <rect width="420" height="190" fill="url(#night-sky)"/>
      <circle cx="332" cy="34" r="14" fill="#fff5d0" opacity=".92"/>
      <circle cx="332" cy="34" r="24" fill="#ffe49e" opacity=".18"/>
      <g fill="#f7e3a8" opacity=".75">
        <circle cx="48" cy="24" r="1.4"/><circle cx="96" cy="38" r="1.2"/><circle cx="144" cy="18" r="1.6"/>
        <circle cx="238" cy="26" r="1.3"/><circle cx="276" cy="19" r="1.5"/><circle cx="384" cy="46" r="1.3"/>
      </g>

      <!-- Palace / Banquet grand facade -->
      <g>
        <!-- Left & right wings -->
        <rect x="18" y="82" width="132" height="78" fill="#5e1320" stroke="#dfb862" stroke-width="1.2"/>
        <rect x="270" y="82" width="132" height="78" fill="#5e1320" stroke="#dfb862" stroke-width="1.2"/>
        <!-- Wing domes -->
        <path d="M40 82c0-18 14-26 24-34 10 8 24 16 24 34z" fill="url(#palace-gold)"/>
        <path d="M332 82c0-18 14-26 24-34 10 8 24 16 24 34z" fill="url(#palace-gold)"/>
        <path d="M104 82c0-14 10-20 18-26 8 6 18 12 18 26z" fill="url(#palace-gold)"/>
        <path d="M280 82c0-14 10-20 18-26 8 6 18 12 18 26z" fill="url(#palace-gold)"/>

        <!-- Center grand pavilion -->
        <rect x="148" y="64" width="124" height="96" fill="#6b1523" stroke="#edd084" stroke-width="1.5"/>
        <path d="M174 64c0-22 18-32 36-44 18 12 36 22 36 44z" fill="url(#palace-gold)"/>
        <line x1="210" y1="10" x2="210" y2="20" stroke="#f7df9d" stroke-width="2"/>
        <circle cx="210" cy="9" r="2.6" fill="#fff2be"/>

        <!-- Glowing arched windows -->
        ${archWindow(34, 102, 18, 28)}${archWindow(66, 102, 18, 28)}${archWindow(98, 102, 18, 28)}${archWindow(126, 102, 14, 28)}
        ${archWindow(280, 102, 14, 28)}${archWindow(304, 102, 18, 28)}${archWindow(336, 102, 18, 28)}${archWindow(368, 102, 18, 28)}
        ${archWindow(160, 82, 16, 22)}${archWindow(244, 82, 16, 22)}

        <!-- Grand central illuminated entrance arch -->
        <path d="M184 160V108Q210 82 236 108V160Z" fill="url(#win-glow)" stroke="#f6d88b" stroke-width="2"/>
        <path d="M192 160V116Q210 98 228 116V160Z" fill="#7c1022" opacity=".42"/>

        <!-- Floral toran across roof -->
        <path d="M18 84Q51 94 84 84Q117 94 148 84M272 84Q304 94 336 84Q368 94 402 84" fill="none" stroke="#f4c55b" stroke-width="2" stroke-dasharray="3 2"/>
      </g>

      <!-- Courtyard & glowing diyas in foreground -->
      <rect x="0" y="160" width="420" height="30" fill="#460613"/>
      <line x1="0" y1="160" x2="420" y2="160" stroke="#e4bc66" stroke-width="1.4"/>
      ${diyaDot(42, 174)}${diyaDot(96, 178)}${diyaDot(152, 174)}${diyaDot(210, 179)}${diyaDot(268, 174)}${diyaDot(324, 178)}${diyaDot(378, 174)}
    </svg>
  `);
}

/** 7 Bespoke Warm-Toned Illustrations for the Alternating Event Timeline */
function eventIllustration(kind) {
  const art = {
    ganesh: `
      <svg class="ev-art" viewBox="0 0 140 130" aria-hidden="true">
        <circle cx="70" cy="62" r="46" fill="#f3e2bc" opacity=".55"/>
        <circle cx="70" cy="62" r="40" fill="none" stroke="#c89d47" stroke-width="1" stroke-dasharray="2 3"/>
        <!-- Ornate Ganesh outline + red tilak -->
        <path d="M70 22c-6 10-12 14-14 20h28c-2-6-8-10-14-20z" fill="#c79538"/>
        <path d="M52 46c-14-6-26 2-26 16s10 24 22 20" fill="#e5b864" stroke="#8f182a" stroke-width="1.5"/>
        <path d="M88 46c14-6 26 2 26 16s-10 24-22 20" fill="#e5b864" stroke="#8f182a" stroke-width="1.5"/>
        <path d="M56 44h28c4 14 4 28-4 38-4 14 2 24 14 24 8 0 10-8 4-12" fill="none" stroke="#8f182a" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M62 56q4 3 8 0M74 56q4 3 8 0" fill="none" stroke="#5a181e" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M66 47q4 6 8 0" fill="none" stroke="#c02337" stroke-width="2" stroke-linecap="round"/>
        <!-- Diya below -->
        <path d="M46 104c6 12 42 12 48 0z" fill="#b8842d"/>
        <path d="M70 88c5 7 5 12 0 16-5-4-5-9 0-16z" fill="#f39c2b"/>
      </svg>`,

    mandapLight: `
      <svg class="ev-art" viewBox="0 0 140 130" aria-hidden="true">
        <circle cx="70" cy="66" r="44" fill="#f5e4be" opacity=".55"/>
        <!-- Sacred Mandap Muhurat Pillars + Marigold Toran + Mangalkalash -->
        <rect x="28" y="34" width="6" height="76" rx="2" fill="#b9862f"/>
        <rect x="106" y="34" width="6" height="76" rx="2" fill="#b9862f"/>
        <path d="M22 36h96l-8-14H30z" fill="#9c162b" stroke="#dfb862" stroke-width="1.4"/>
        <path d="M32 40Q51 54 70 40Q89 54 108 40" fill="none" stroke="#e89422" stroke-width="4" stroke-dasharray="1 5" stroke-linecap="round"/>
        <g fill="#4f7432">
          <path d="M46 43c3 6 3 12 0 16-3-4-3-10 0-16z"/>
          <path d="M70 41c3 6 3 12 0 16-3-4-3-10 0-16z"/>
          <path d="M94 43c3 6 3 12 0 16-3-4-3-10 0-16z"/>
        </g>
        <!-- Central Brass Kalash -->
        <path d="M56 84c-6 8-4 20 14 20s20-12 14-20z" fill="#c99538" stroke="#805315" stroke-width="1.2"/>
        <ellipse cx="70" cy="76" rx="7" ry="9" fill="#9e5a2b"/>
        <path d="M58 84c-8-4-12-10-10-14 6 2 10 6 12 14zM82 84c8-4 12-10 10-14-6 2-10 6-12 14z" fill="#4f7432"/>
      </svg>`,

    kalash: `
      <svg class="ev-art" viewBox="0 0 140 130" aria-hidden="true">
        <circle cx="70" cy="66" r="44" fill="#f3e2bc" opacity=".55"/>
        <!-- Sacred Grahshanti Kalash with Mango Leaves, Coconut & Swastika -->
        <path d="M46 72c-12 14-10 38 24 38s36-24 24-38z" fill="#c88d2c" stroke="#7c4f13" stroke-width="1.5"/>
        <rect x="52" y="62" width="36" height="10" rx="3" fill="#dfb358" stroke="#7c4f13" stroke-width="1.2"/>
        <ellipse cx="70" cy="48" rx="12" ry="15" fill="#8f4c24" stroke="#5b2d12" stroke-width="1.2"/>
        <g fill="#466e33" stroke="#2c4a1e" stroke-width=".8">
          <path d="M54 64c-14-4-24-14-24-22 12 2 22 10 24 22z"/>
          <path d="M86 64c14-4 24-14 24-22-12 2-22 10-24 22z"/>
          <path d="M58 60c-10-10-12-22-8-30 9 6 12 18 8 30z"/>
          <path d="M82 60c10-10 12-22 8-30-9 6-12 18-8 30z"/>
        </g>
        <!-- Red sacred thread & mark -->
        <path d="M51 74h38" stroke="#a8172b" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="70" cy="89" r="5" fill="#a8172b"/>
        <circle cx="70" cy="89" r="2" fill="#f7de9a"/>
      </svg>`,

    sangeet: `
      <svg class="ev-art" viewBox="0 0 140 130" aria-hidden="true">
        <circle cx="70" cy="66" r="46" fill="#f3e2bc" opacity=".55"/>
        <!-- Harmonium (upper right) + Festive Dholak (center) + Roses (mirrors 00:32!) -->
        <g transform="translate(58 24) rotate(10)">
          <rect x="0" y="0" width="54" height="32" rx="4" fill="#6b2e1b" stroke="#d8ab54" stroke-width="1.5"/>
          <rect x="5" y="18" width="44" height="10" rx="1.5" fill="#fff7e5"/>
          <path d="M10 18v10M16 18v10M22 18v10M28 18v10M34 18v10M40 18v10" stroke="#4a2614" stroke-width="1"/>
          <rect x="12" y="18" width="3" height="6" fill="#2c160c"/>
          <rect x="24" y="18" width="3" height="6" fill="#2c160c"/>
          <rect x="36" y="18" width="3" height="6" fill="#2c160c"/>
        </g>
        <g transform="translate(22 52) rotate(-14)">
          <ellipse cx="38" cy="24" rx="34" ry="18" fill="#8f182a" stroke="#e4bc66" stroke-width="1.5"/>
          <ellipse cx="8" cy="24" rx="7" ry="16" fill="#f6e7c6" stroke="#b68630" stroke-width="1.4"/>
          <ellipse cx="68" cy="24" rx="7" ry="16" fill="#f6e7c6" stroke="#b68630" stroke-width="1.4"/>
          <path d="M14 11L32 39M28 8L46 40M42 8L60 39M14 37L32 9M28 40L46 8M42 40L60 9" stroke="#e8c36c" stroke-width="1.1"/>
        </g>
        <!-- Ruby roses & marigold garland -->
        <circle cx="94" cy="96" r="9" fill="#a81b31"/><circle cx="94" cy="96" r="4" fill="#e26576"/>
        <circle cx="110" cy="84" r="7.5" fill="#e69122"/>
        <circle cx="78" cy="103" r="7" fill="#c7223a"/>
      </svg>`,

    bhojan: `
      <svg class="ev-art" viewBox="0 0 140 130" aria-hidden="true">
        <circle cx="70" cy="66" r="44" fill="#f3e2bc" opacity=".55"/>
        <!-- Royal Brass Thali with Katoris & Floral Center -->
        <circle cx="70" cy="68" r="38" fill="#e6c373" stroke="#9e6d21" stroke-width="2"/>
        <circle cx="70" cy="68" r="31" fill="#f7e8c2" stroke="#c59438" stroke-width="1"/>
        <circle cx="54" cy="52" r="8" fill="#d9a544" stroke="#8f5d18" stroke-width="1"/>
        <circle cx="74" cy="46" r="8" fill="#d9a544" stroke="#8f5d18" stroke-width="1"/>
        <circle cx="90" cy="56" r="8" fill="#d9a544" stroke="#8f5d18" stroke-width="1"/>
        <circle cx="70" cy="79" r="11" fill="#a81b31" opacity=".88"/>
        <circle cx="70" cy="79" r="5" fill="#f7de9a"/>
        <!-- Lotus petals accent -->
        <path d="M52 98q18 8 36 0" fill="none" stroke="#9e6d21" stroke-width="1.4" stroke-linecap="round"/>
      </svg>`,

    jaan: `
      <svg class="ev-art" viewBox="0 0 140 130" aria-hidden="true">
        <circle cx="70" cy="66" r="44" fill="#f3e2bc" opacity=".55"/>
        <!-- Royal Festive Chhatri (Umbrella) & Shehnai for Jaan Prasthan -->
        <path d="M26 62C36 32 104 32 114 62Z" fill="#9c1428" stroke="#e4bc66" stroke-width="1.8"/>
        <path d="M44 62C50 38 90 38 96 62Z" fill="#b81d34"/>
        <path d="M26 62Q37 70 48 62Q59 70 70 62Q81 70 92 62Q103 70 114 62" fill="none" stroke="#e6c373" stroke-width="2.4"/>
        <line x1="70" y1="24" x2="70" y2="112" stroke="#b3822c" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="70" cy="22" r="4.5" fill="#e6c373"/>
        <!-- Festive tassels -->
        <circle cx="34" cy="72" r="3" fill="#e89422"/><circle cx="106" cy="72" r="3" fill="#e89422"/>
        <circle cx="52" cy="74" r="3" fill="#f3d68b"/><circle cx="88" cy="74" r="3" fill="#f3d68b"/>
      </svg>`,

    weddingMandap: `
      <svg class="ev-art" viewBox="0 0 140 130" aria-hidden="true">
        <circle cx="70" cy="66" r="46" fill="#f3e2bc" opacity=".52"/>
        <!-- Crimson & Gold Wedding Mandap with Floral Canopy & Two Royal Seats (mirrors 00:32!) -->
        <rect x="20" y="34" width="6" height="78" fill="#c39236"/>
        <rect x="114" y="34" width="6" height="78" fill="#c39236"/>
        <rect x="34" y="42" width="4" height="68" fill="#a87624" opacity=".7"/>
        <rect x="102" y="42" width="4" height="68" fill="#a87624" opacity=".7"/>
        <!-- Lush crimson rose canopy -->
        <path d="M14 36h112v-10c-12-8-100-8-112 0z" fill="#8f1224" stroke="#e4bc66" stroke-width="1.4"/>
        <g fill="#c9243d">
          <circle cx="24" cy="36" r="6"/><circle cx="38" cy="38" r="6.5"/><circle cx="54" cy="36" r="6"/>
          <circle cx="70" cy="38" r="7"/><circle cx="86" cy="36" r="6"/><circle cx="102" cy="38" r="6.5"/><circle cx="116" cy="36" r="6"/>
        </g>
        <!-- Hanging jasmine strings -->
        <path d="M34 42v20M52 42v16M70 43v20M88 42v16M106 42v20" stroke="#fff7e2" stroke-width="1.6" stroke-dasharray="2 2.5"/>
        <!-- Two royal velvet bridal chairs -->
        <rect x="38" y="84" width="26" height="22" rx="4" fill="#9c1428" stroke="#e2bb63" stroke-width="1.4"/>
        <rect x="76" y="84" width="26" height="22" rx="4" fill="#9c1428" stroke="#e2bb63" stroke-width="1.4"/>
        <rect x="34" y="104" width="72" height="7" rx="2" fill="#c8953a"/>
      </svg>`,
  };
  return raw(art[kind] || art.weddingMandap);
}

App.art = { floralDivider, monogramCrest, chandelierSVG, stageCoupleScene, palaceNightBanner, eventIllustration };
})(window.PardaInvite = window.PardaInvite || {});

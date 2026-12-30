(function (App) {
'use strict';

const cfg = window.INVITE;
if (!cfg) {
  document.getElementById('loader')?.remove();
  document.body.innerHTML = `<p style="color:#f5e6c4;text-align:center;padding:40px 20px;font-family:serif;">invite.config.js માં લખાણની ભૂલ છે.<br>${window.INVITE_CONFIG_ERROR || ''}</p>`;
  return;
}

const { html, $, $$ } = App.html;
const { toGujaratiDigits, parseISTDate, readGuestName, fill, haptic, mapUrlFor } = App.format;
const { downloadEventICS } = App.calendar;
const { floralDivider, monogramCrest, chandelierSVG, stageCoupleScene, palaceNightBanner, eventIllustration } = App.art;
const { mountScratchCards } = App.scratch;
const { createPetals } = App.petals;
const { createLightbox } = App.lightbox;
const { createToast, createFloatingControls } = App.controls;

const guestName = readGuestName();
const groomFull = `${cfg.couple.groom.title} ${cfg.couple.groom.gu}`.trim();
const brideFull = `${cfg.couple.bride.title} ${cfg.couple.bride.gu}`.trim();
const coupleDisplay = `${groomFull} ${cfg.hero.connector} ${brideFull}`;
const [mA, mB] = cfg.couple.monogram || ['ધ', 'યે'];
const guestGreeting = guestName ? fill(cfg.hero.guestPrefix, { guest: guestName }) : '';
const weddingMapLink = mapUrlFor(cfg);

/** Smart 3D divider wrapper: upgrades to 3D PNG/JPG/WebP when present in assets/art/ */
const dividerSlot = (onDark = false) => html`
  <div class="divider-slot${onDark ? ' divider-slot--dark' : ''}" data-art-divider>
    ${floralDivider()}
  </div>`;

// Build alternating timeline items across Day 1 & Day 2
let globalEventIdx = 0;
const timelineGroupsHTML = cfg.celebrations.dayGroups.map((group) => html`
  <div class="timeline-day-header" data-reveal>
    <span class="timeline-diamond">◇</span>
    <p>${group.tithiHeader}</p>
  </div>
  <div class="timeline-list">
    <div class="timeline-spine" aria-hidden="true"></div>
    ${group.events.map((ev) => {
      const idx = globalEventIdx++;
      const isLeft = idx % 2 === 0;
      return html`
        <article class="timeline-item ${isLeft ? 'timeline-item--left' : 'timeline-item--right'}" data-reveal>
          <div class="timeline-node" aria-hidden="true">◇</div>
          <div class="timeline-info">
            <p class="ev-date">${ev.dayBadge}</p>
            <p class="ev-time">${ev.timeText}</p>
            <h3 class="ev-title">${ev.name}</h3>
            <p class="ev-sub">${ev.subtitle}</p>
            <button type="button" class="text-link" data-ics-event="${ev.id}">${cfg.dateSection.addCalendar}</button>
          </div>
          <div class="timeline-visual" data-event-art="${ev.art}">
            ${eventIllustration(ev.art)}
          </div>
        </article>`;
    })}
  </div>
`);

// Render entire editorial page
const app = $('#app');
app.innerHTML = String(html`
  <!-- ═══════════════ 1 · 3D VELVET CURTAIN & CHANDELIER HERO ═══════════════ -->
  <section class="hero-stage" id="hero">
    <div class="hero-top-banner">
      <p class="hero-invited-title">${cfg.hero.closedHeading}</p>
      <p class="hero-invited-sub">${cfg.hero.closedSub}</p>
      ${guestGreeting ? html`<p class="hero-guest-pill">${guestGreeting}</p>` : ''}
    </div>

    <div class="theatre-frame" id="theatre" role="button" tabindex="0" aria-expanded="false" aria-label="${cfg.hero.tapToOpen}">
      <!-- 3D Raster Open Stage Layer (activated automatically when assets/art/parda-open.png is present) -->
      <div class="stage-3d-open" id="stage3dOpen" aria-hidden="true"></div>

      <!-- Built-in fallback carved arch + valance + chandelier + stage -->
      <div class="proscenium-arch fallback-stage" aria-hidden="true"></div>
      <div class="theatre-valance fallback-stage" aria-hidden="true"></div>
      <div class="theatre-chandelier fallback-stage">${chandelierSVG()}</div>

      <div class="stage-backdrop">
        <div class="stage-sheer fallback-stage" aria-hidden="true"></div>
        <div class="stage-warm-glow" aria-hidden="true"></div>

        <!-- Subtle floating 3D golden dust motes -->
        <div class="gold-motes" aria-hidden="true">
          <i style="--x:18%;--y:30%;--s:4px;--d:0s"></i>
          <i style="--x:80%;--y:26%;--s:3.5px;--d:.7s"></i>
          <i style="--x:32%;--y:52%;--s:3px;--d:1.3s"></i>
          <i style="--x:68%;--y:48%;--s:4px;--d:1.9s"></i>
          <i style="--x:50%;--y:38%;--s:3px;--d:.4s"></i>
          <i style="--x:25%;--y:70%;--s:3.5px;--d:1.1s"></i>
          <i style="--x:75%;--y:68%;--s:3px;--d:1.6s"></i>
        </div>

        <!-- Revealed embossed 3D gold hero title over dark crimson velvet top -->
        <div class="stage-headline">
          <p class="stage-welcome">${cfg.hero.welcomeLine}</p>
          <h1 class="stage-couple">${coupleDisplay}</h1>
          ${dividerSlot(true)}
          <p class="stage-city">${cfg.wedding.city}</p>
          ${guestGreeting ? html`<p class="stage-guest-note">${guestGreeting}</p>` : ''}
        </div>

        <!-- Fallback couple standing on stage (hidden automatically when parda-open.png loads) -->
        <div class="stage-couple-art fallback-stage">
          ${cfg.extras.stageCoupleImage
            ? html`<img class="stage-couple-photo" src="${cfg.extras.stageCoupleImage}" alt="${coupleDisplay}">`
            : stageCoupleScene()}
        </div>
      </div>

      <!-- 3D Photorealistic Split Curtain Layers (when assets/art/parda-closed.png loads) -->
      <div class="curtain-3d-pair" id="curtain3dPair" aria-hidden="true">
        <div class="curtain-3d curtain-3d--left"></div>
        <div class="curtain-3d curtain-3d--right"></div>
      </div>

      <!-- Built-in fallback pleated crimson velvet curtains -->
      <div class="curtain-pair fallback-curtain" aria-hidden="true">
        <div class="curtain curtain--left">
          <div class="curtain-velvet"></div>
          <div class="curtain-gold-hem"></div>
          <div class="curtain-tieback"></div>
        </div>
        <div class="curtain curtain--right">
          <div class="curtain-velvet"></div>
          <div class="curtain-gold-hem"></div>
          <div class="curtain-tieback"></div>
        </div>
      </div>

      <div class="stage-garland fallback-curtain" aria-hidden="true"></div>

      <!-- Tap cue when curtains are closed -->
      <div class="theatre-tap-cue">
        <span class="tap-pulse"></span>
        <span>${cfg.hero.tapToOpen}</span>
      </div>
    </div>

    <!-- Seamless misty ivory fade into scrollable body -->
    <div class="hero-fade-bridge">
      <div class="scroll-cue" id="scrollCue">
        <span>${cfg.hero.scrollDown}</span>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
      </div>
    </div>
  </section>

  <!-- ═══════════════ 2 · 3D GOLD-FOIL SCRATCH TO REVEAL THE DATE ═══════════════ -->
  <section class="section section--date" id="date">
    <h2 class="sec-title" data-reveal>${cfg.dateSection.title}</h2>
    <div data-reveal>${dividerSlot()}</div>
    <p class="scratch-prompt" id="scratchPrompt" data-reveal>✦ ${cfg.dateSection.prompt} ✦</p>

    <div class="scratch-grid" data-reveal>
      <div class="scratch-item">
        <div class="scratch-card tilt-3d" tabindex="0" role="button" aria-label="${cfg.wedding.dayLabel}: ${cfg.wedding.scratchDay}">
          <span class="scratch-value scratch-value--big">${cfg.wedding.scratchDay}</span>
          <canvas aria-hidden="true"></canvas>
        </div>
        <span class="scratch-label">${cfg.wedding.dayLabel}</span>
      </div>

      <div class="scratch-item">
        <div class="scratch-card tilt-3d" tabindex="0" role="button" aria-label="${cfg.wedding.monthLabel}: ${cfg.wedding.scratchMonth}">
          <span class="scratch-value scratch-value--month">${cfg.wedding.scratchMonth}</span>
          <canvas aria-hidden="true"></canvas>
        </div>
        <span class="scratch-label">${cfg.wedding.monthLabel}</span>
      </div>

      <div class="scratch-item">
        <div class="scratch-card tilt-3d" tabindex="0" role="button" aria-label="${cfg.wedding.yearLabel}: ${cfg.wedding.scratchYear}">
          <span class="scratch-value scratch-value--big">${cfg.wedding.scratchYear}</span>
          <canvas aria-hidden="true"></canvas>
        </div>
        <span class="scratch-label">${cfg.wedding.yearLabel}</span>
      </div>
    </div>

    <div class="date-reveal-details" id="dateDetails" data-reveal>
      <p class="date-main-line">${cfg.wedding.dateSummary}</p>
      <p class="date-sub-line">${cfg.wedding.tithi}</p>
      <p class="date-sub-line">${cfg.dateSection.note}</p>
      <button type="button" class="text-link" id="mainDateIcs">${cfg.dateSection.addCalendar}</button>
    </div>
  </section>

  <!-- ═══════════════ 3 · ARCH-FRAMED FORMAL KANKOTRI (।। મંગલ પરિણય ।।) ═══════════════ -->
  <section class="section section--kankotri" id="kankotri">
    <div class="arch-card tilt-3d" data-reveal>
      <div class="arch-card-crown" aria-hidden="true">
        <svg viewBox="0 0 360 88" preserveAspectRatio="none">
          <path d="M4 88C4 56 64 40 180 6C296 40 356 56 356 88" fill="none" stroke="#d5bb83" stroke-width="1.4"/>
          <path d="M14 88C14 60 72 46 180 15C288 46 346 60 346 88" fill="none" stroke="#e4cfa2" stroke-width=".95"/>
          <ellipse cx="180" cy="4" rx="2.6" ry="4" fill="none" stroke="#c89e47" stroke-width="1.2"/>
        </svg>
      </div>
      <div class="arch-card-body">
        ${monogramCrest(mA, mB)}

        <div class="kankotri-invocations">
          ${cfg.kankotri.invocations.map((line) => html`<p>${line}</p>`)}
        </div>

        ${dividerSlot()}

        <p class="kankotri-heading">${cfg.kankotri.title}</p>
        <p class="kankotri-prose">${cfg.kankotri.intro}</p>
        <p class="kankotri-origin">${cfg.kankotri.groomOrigin}</p>
        <p class="kankotri-parents">${cfg.kankotri.groomParents}</p>

        <p class="kankotri-name">${groomFull}</p>
        <p class="kankotri-join">${cfg.kankotri.weddingOf}</p>
        <p class="kankotri-name">${brideFull}</p>

        <p class="kankotri-parents">${cfg.kankotri.brideParents}</p>
        <p class="kankotri-prose kankotri-prose--mt">${cfg.kankotri.fixedLine}</p>
        <p class="kankotri-blessing">${cfg.kankotri.blessingLine}</p>

        <div class="kankotri-footer">
          <p class="kankotri-footer-date">${cfg.kankotri.footerDate}</p>
          <p class="kankotri-footer-venue">${cfg.kankotri.footerVenue}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ═══════════════ 4 · MANGALIK PRASANGO (3D ILLUSTRATED TIMELINE) ═══════════════ -->
  <section class="section section--events" id="events">
    <h2 class="sec-title" data-reveal>${cfg.celebrations.title}</h2>
    <div data-reveal>${dividerSlot()}</div>
    ${timelineGroupsHTML}
  </section>

  <!-- ═══════════════ 5 · LIVE COUNTDOWN ═══════════════ -->
  <section class="section section--countdown" id="countdown">
    <h2 class="sec-title" data-reveal>${cfg.countdown.title}</h2>
    <div data-reveal>${dividerSlot()}</div>

    <div class="countdown-row" id="countdownBox" data-reveal>
      <div class="cd-unit"><b data-cd="d">૦૦</b><span>${cfg.countdown.days}</span></div>
      <span class="cd-sep">:</span>
      <div class="cd-unit"><b data-cd="h">૦૦</b><span>${cfg.countdown.hours}</span></div>
      <span class="cd-sep">:</span>
      <div class="cd-unit"><b data-cd="m">૦૦</b><span>${cfg.countdown.minutes}</span></div>
      <span class="cd-sep">:</span>
      <div class="cd-unit"><b data-cd="s">૦૦</b><span>${cfg.countdown.seconds}</span></div>
    </div>
    <p class="countdown-sub" data-reveal>${cfg.countdown.subtitle}</p>
  </section>

  <!-- ═══════════════ 6 · LOCATION + 3D NIGHT BANNER + MAP CARD ═══════════════ -->
  <section class="section section--location" id="location">
    <h2 class="sec-title" data-reveal>${cfg.location.title}</h2>
    <div data-reveal>${dividerSlot()}</div>

    <div class="location-text" data-reveal>
      <p class="loc-city">${cfg.wedding.city}</p>
      <p class="loc-venue">${cfg.wedding.venueName}</p>
      <p class="loc-addr">${cfg.wedding.addressLine1}<br>${cfg.wedding.addressLine2}</p>
    </div>

    <div class="palace-banner" id="palaceBanner" data-reveal>
      ${palaceNightBanner()}
    </div>

    <div class="map-card" id="mapCard" data-reveal>
      <div class="map-stylized" id="mapPreview">
        <svg class="map-roads" viewBox="0 0 360 200" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-10 40C80 50 140 12 240 28C310 38 340 20 370 26" fill="none" stroke="#e4d6bb" stroke-width="5"/>
          <path d="M-10 138C70 112 160 156 260 132C315 120 345 142 370 136" fill="none" stroke="#e4d6bb" stroke-width="6"/>
          <path d="M110 -10C125 65 95 135 128 210" fill="none" stroke="#e8dcc4" stroke-width="4.5"/>
          <path d="M248 -10C234 72 268 130 240 210" fill="none" stroke="#e8dcc4" stroke-width="4.5"/>
        </svg>
        <div class="map-pin" aria-hidden="true">
          <svg viewBox="0 0 32 42" width="28" height="36"><path d="M16 0C7.2 0 0 7.2 0 16c0 11 16 26 16 26s16-15 16-26C32 7.2 24.8 0 16 0zm0 21.5a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11z" fill="#8f1427"/></svg>
        </div>
        <button type="button" class="map-show-btn" id="showMapBtn">${cfg.location.showMapBtn}</button>
      </div>
    </div>

    <div class="location-cta" data-reveal>
      <a class="gold-pill-btn" href="${weddingMapLink}" target="_blank" rel="noopener">${cfg.location.openGoogleMaps}</a>
    </div>
  </section>

  <!-- ═══════════════ 7 · ARCH-FRAMED COUPLE GALLERY ═══════════════ -->
  ${cfg.extras.showGallery && cfg.gallery.photos?.length ? html`
    <section class="section section--gallery" id="gallery">
      <h2 class="sec-title" data-reveal>${cfg.gallery.title}</h2>
      <div data-reveal>${dividerSlot()}</div>
      <div class="gallery-strip" data-reveal>
        ${cfg.gallery.photos.map((p, i) => html`
          <figure class="arch-photo" role="button" tabindex="0" data-photo="${i}">
            <div class="arch-photo-frame">
              <img src="${p.src}" alt="${p.caption || ''}" loading="lazy">
            </div>
            ${p.caption ? html`<figcaption>${p.caption}</figcaption>` : ''}
          </figure>`)}
      </div>
    </section>` : ''}

  <!-- ═══════════════ 8 · OUR FAMILIES (ALL 34 NAMES + NIMANTRAN + TAHUKO) ═══════════════ -->
  <section class="section section--families" id="families">
    <h2 class="sec-title" data-reveal>${cfg.familiesSection.title}</h2>
    <div data-reveal>${dividerSlot()}</div>

    <div class="fam-block" data-reveal>
      <p class="fam-kicker">${cfg.familiesSection.nimantranTitle}</p>
      ${cfg.familiesSection.hosts.map((h) => html`<p class="fam-strong">${h}</p>`)}
      <p class="fam-address">${cfg.familiesSection.residenceAddress}</p>
      <div class="fam-phones">
        ${cfg.familiesSection.phones.map((ph) => html`
          <a class="fam-phone-chip" href="tel:${ph.raw}">મો. ${ph.display}</a>`)}
      </div>
    </div>

    <div class="fam-block" data-reveal>
      <p class="fam-kicker">${cfg.familiesSection.aagmanTitle}</p>
      ${cfg.familiesSection.aagmanNames.map((n) => html`<p class="fam-strong">${n}</p>`)}
    </div>

    <div class="fam-block" data-reveal>
      <p class="fam-kicker">${cfg.familiesSection.darshanTitle}</p>
      <ul class="fam-grid">
        ${cfg.familiesSection.darshanNames.map((n) => html`<li>${n}</li>`)}
      </ul>
    </div>

    <div class="fam-block" data-reveal>
      <p class="fam-kicker">${cfg.familiesSection.snehadhinTitle}</p>
      <ul class="fam-grid">
        ${cfg.familiesSection.snehadhinNames.map((n) => html`<li>${n}</li>`)}
      </ul>
    </div>

    <div class="fam-block fam-block--tahuko" data-reveal>
      <p class="fam-kicker">${cfg.familiesSection.tahukoHeading}</p>
      <p class="fam-tahuko-quote">“${cfg.familiesSection.tahukoLine}”</p>
      <p class="fam-kids">${cfg.familiesSection.kids}</p>
    </div>
  </section>

  <!-- ═══════════════ 9 · INLINE PER-FUNCTION WHATSAPP RSVP ═══════════════ -->
  <section class="section section--rsvp" id="rsvp">
    <h2 class="sec-title" data-reveal>${cfg.rsvp.title}</h2>
    <div data-reveal>${dividerSlot()}</div>
    <p class="rsvp-sub" data-reveal>${cfg.rsvp.subtitle}</p>

    <form class="rsvp-form" id="rsvpForm" novalidate data-reveal>
      <label class="rsvp-field">
        <span class="rsvp-label">${cfg.rsvp.nameLabel}</span>
        <input type="text" name="guestName" id="rsvpName" value="${guestName}" placeholder="${cfg.rsvp.namePlaceholder}" autocomplete="name">
      </label>

      <div class="rsvp-functions">
        ${cfg.rsvp.functions.map((fn, idx) => html`
          <div class="rsvp-fn-row" data-fn-index="${idx}">
            <div class="rsvp-fn-info">
              <p class="rsvp-fn-name">${fn.name}</p>
              <p class="rsvp-fn-date">${fn.date}</p>
            </div>
            <div class="rsvp-stepper">
              <button type="button" class="step-btn" data-step="-1" aria-label="ઘટાડો">−</button>
              <output class="step-val" data-count="${fn.defaultCount}">${toGujaratiDigits(fn.defaultCount)}</output>
              <button type="button" class="step-btn" data-step="1" aria-label="વધારો">+</button>
            </div>
          </div>`)}
      </div>

      ${cfg.rsvp.recipients.length > 1 ? html`
        <div class="rsvp-recipients">
          <span class="rsvp-label">${cfg.rsvp.sendToLabel}</span>
          <div class="rsvp-chip-row">
            ${cfg.rsvp.recipients.map((rec, i) => html`
              <button type="button" class="rec-chip${i === 0 ? ' is-active' : ''}" data-rec="${i}">${rec.label}</button>`)}
          </div>
        </div>` : ''}

      <button type="submit" class="gold-pill-btn gold-pill-btn--full">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.3 19.7l1.3-3.8a8.2 8.2 0 1 1 3.1 2.9z"/><path d="M9.4 8.6c.3-.4.6-.5.9-.5h.4c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6a6 6 0 0 0 2.5 2.5l.6-.5c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.4c0 .3-.2.7-.6.9-.6.3-1.6.4-3-.3a9.6 9.6 0 0 1-3.6-3.6c-.7-1.4-.6-2.4-.4-3.2z"/></svg>
        <span>${cfg.rsvp.submitText}</span>
      </button>
      <p class="rsvp-helper">${cfg.rsvp.helperNote}</p>
    </form>
  </section>

  <!-- ═══════════════ 10 · SIGNATURE CLOSING FOOTER ═══════════════ -->
  <footer class="section section--footer">
    <div data-reveal>${dividerSlot()}</div>
    <p class="footer-love" data-reveal>${cfg.footer.withLove}</p>
    <p class="footer-hosts" data-reveal>${cfg.footer.hostsLine}</p>
    <div data-reveal>${monogramCrest(mA, mB, 'monogram-crest--lg')}</div>
    <p class="footer-couple" data-reveal>${coupleDisplay}</p>
    <div data-reveal>
      <button type="button" class="outline-pill-btn" id="footerShareBtn">${cfg.footer.shareBtn}</button>
    </div>
  </footer>
`);

// ── Automatic 3D Artwork Progressive Hydration ───────────────────────────
// Checks .png / .jpg / .jpeg / .webp variants so whatever format the user saves works seamlessly!
function resolveImage(basePath) {
  if (!basePath) return Promise.resolve(null);
  const stem = basePath.replace(/\.(png|jpe?g|webp)$/i, '');
  const candidates = [basePath, `${stem}.png`, `${stem}.jpg`, `${stem}.jpeg`, `${stem}.webp`]
    .filter((v, i, a) => a.indexOf(v) === i);

  return new Promise((resolve) => {
    let idx = 0;
    const tryNext = () => {
      if (idx >= candidates.length) return resolve(null);
      const url = candidates[idx++];
      const img = new Image();
      img.onload = () => resolve(url);
      img.onerror = tryNext;
      img.src = url;
    };
    tryNext();
  });
}

async function hydrate3DArt() {
  const art = cfg.art || {};

  // 1. 3D Closed Velvet Curtain (split into real 3D sliding left/right drapes)
  const closedUrl = await resolveImage(art.pardaClosed);
  if (closedUrl) {
    const pair = $('#curtain3dPair');
    pair.querySelector('.curtain-3d--left').style.backgroundImage = `url("${closedUrl}")`;
    pair.querySelector('.curtain-3d--right').style.backgroundImage = `url("${closedUrl}")`;
    hero.classList.add('has-3d-curtain');
  }

  // 2. 3D Opened Royal Stage with Couple
  const openUrl = await resolveImage(art.pardaOpen);
  if (openUrl) {
    const openEl = $('#stage3dOpen');
    openEl.style.backgroundImage = `url("${openUrl}")`;
    hero.classList.add('has-3d-stage');
  }

  // 3. 3D Embossed Ruby Rose & Gold Filigree Divider
  const divUrl = await resolveImage(art.floralDivider);
  if (divUrl) {
    $$('[data-art-divider]').forEach((slot) => {
      slot.innerHTML = `<img class="floral-divider-img" src="${divUrl}" alt="" loading="lazy">`;
      slot.classList.add('has-3d-divider');
    });
  }

  // 4. 3D Illuminated Royal Night Banquet Palace Banner
  const palaceUrl = await resolveImage(art.palaceNight);
  if (palaceUrl) {
    const banner = $('#palaceBanner');
    banner.innerHTML = `<img class="palace-banner-img" src="${palaceUrl}" alt="${cfg.wedding.venueName}" loading="lazy">`;
  }

  // 5. All 7 3D Miniature Event Illustrations (supports single or auto-split pair)
  const evMap = art.events || {};
  await Promise.all($$('[data-event-art]').map(async (box) => {
    const key = box.dataset.eventArt;
    const entry = evMap[key];
    if (!entry) return;
    let url = await resolveImage(entry.src);
    let splitHalf = '';
    if (!url && entry.pairSrc) {
      url = await resolveImage(entry.pairSrc);
      if (url) splitHalf = entry.half || '';
    }
    if (!url) return;
    if (splitHalf) {
      box.innerHTML = `<div class="ev-art-split ev-art-split--${splitHalf}"><img class="ev-art-img" src="${url}" alt="" loading="lazy"></div>`;
    } else {
      box.innerHTML = `<img class="ev-art-img" src="${url}" alt="" loading="lazy">`;
    }
  }));
}

// ── Wire Interactions ──────────────────────────────────────────────────
const showToast = createToast();
const petals = createPetals(cfg.extras.petals);
const controls = createFloatingControls(cfg, showToast);
const lightbox = createLightbox(cfg.gallery.photos);

const hero = $('#hero');
const theatre = $('#theatre');
function openCurtains() {
  if (hero.classList.contains('is-open')) return;
  haptic();
  hero.classList.add('is-open');
  theatre.setAttribute('aria-expanded', 'true');
  controls.startMusic();
  setTimeout(() => petals(36), 420);
  setTimeout(() => controls.show(), 1100);
}
theatre.addEventListener('click', openCurtains);
theatre.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCurtains(); }
});
$('#scrollCue')?.addEventListener('click', () => {
  $('#date')?.scrollIntoView({ behavior: 'smooth' });
});

// Subtle 3D tilt interaction on desktop pointers for tactile luxury feel
if (window.matchMedia('(hover: hover)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  $$('.tilt-3d').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      el.style.transform = `perspective(700px) rotateX(${(-ny * 4).toFixed(2)}deg) rotateY(${(nx * 4).toFixed(2)}deg)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });
}

// Scratch-to-Reveal Date Cards
mountScratchCards($('#date'), {
  onAllRevealed() {
    $('#scratchPrompt').textContent = `✦ ${cfg.dateSection.revealedPrompt} ✦`;
    $('#dateDetails')?.classList.add('is-highlighted');
    petals(24);
  },
});

// Calendar (.ics) Downloads
const allEvents = cfg.celebrations.dayGroups.flatMap((g) => g.events);
$('#mainDateIcs')?.addEventListener('click', () => {
  haptic();
  downloadEventICS({
    title: `શુભ વિવાહ · ${coupleDisplay}`,
    start: cfg.wedding.date,
    end: cfg.wedding.endDate,
    location: `${cfg.wedding.venueName}, ${cfg.wedding.addressLine1}, ${cfg.wedding.addressLine2}`,
    description: `${cfg.kankotri.title} — ${cfg.wedding.tithi}`,
    filename: 'dhanesh-yesha-shubh-vivah',
  });
});

app.addEventListener('click', (e) => {
  const icsBtn = e.target.closest('[data-ics-event]');
  if (icsBtn) {
    const ev = allEvents.find((x) => x.id === icsBtn.dataset.icsEvent);
    if (ev) {
      haptic();
      downloadEventICS({
        title: `${ev.name} · ${coupleDisplay}`,
        start: ev.start,
        end: ev.end,
        location: ev.venue,
        description: `${ev.dayBadge} · ${ev.timeText}`,
        filename: ev.id,
      });
    }
  }
  const photoEl = e.target.closest('[data-photo]');
  if (photoEl) lightbox.open(Number(photoEl.dataset.photo));
});

// Live Countdown Timer
const cdBox = $('#countdownBox');
const targetDate = parseISTDate(cfg.wedding.date);
if (cdBox && targetDate) {
  const cells = {
    d: $('[data-cd="d"]', cdBox),
    h: $('[data-cd="h"]', cdBox),
    m: $('[data-cd="m"]', cdBox),
    s: $('[data-cd="s"]', cdBox),
  };
  const updateClock = () => {
    const diff = targetDate.utc - Date.now();
    if (diff <= 0) {
      cdBox.outerHTML = `<p class="countdown-done">${cfg.countdown.doneText}</p>`;
      clearInterval(cdTimer);
      return;
    }
    const d = Math.floor(diff / 864e5);
    const h = Math.floor(diff / 36e5) % 24;
    const m = Math.floor(diff / 6e4) % 60;
    const s = Math.floor(diff / 1e3) % 60;
    cells.d.textContent = toGujaratiDigits(d);
    cells.h.textContent = toGujaratiDigits(String(h).padStart(2, '0'));
    cells.m.textContent = toGujaratiDigits(String(m).padStart(2, '0'));
    cells.s.textContent = toGujaratiDigits(String(s).padStart(2, '0'));
  };
  const cdTimer = setInterval(updateClock, 1000);
  updateClock();
}

// Interactive Map Toggle
$('#showMapBtn')?.addEventListener('click', () => {
  haptic();
  const card = $('#mapCard');
  const q = encodeURIComponent(cfg.wedding.mapQuery || cfg.wedding.venueName);
  card.innerHTML = `<iframe class="map-iframe" title="${cfg.wedding.venueName}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${q}&t=&z=15&ie=UTF8&iwloc=&output=embed"></iframe>`;
});

// Inline Per-Function WhatsApp RSVP Form
const rsvpForm = $('#rsvpForm');
let selectedRecipient = 0;

rsvpForm?.addEventListener('click', (e) => {
  const stepBtn = e.target.closest('[data-step]');
  if (stepBtn) {
    const row = stepBtn.closest('.rsvp-fn-row');
    const out = $('.step-val', row);
    const cur = Number(out.dataset.count || 0);
    const next = Math.max(0, Math.min(25, cur + Number(stepBtn.dataset.step)));
    if (next !== cur) {
      haptic();
      out.dataset.count = String(next);
      out.textContent = toGujaratiDigits(next);
      row.classList.toggle('is-zero', next === 0);
    }
    return;
  }
  const recBtn = e.target.closest('[data-rec]');
  if (recBtn) {
    haptic();
    selectedRecipient = Number(recBtn.dataset.rec);
    $$('[data-rec]', rsvpForm).forEach((b) => b.classList.toggle('is-active', b === recBtn));
  }
});

rsvpForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const nameInput = $('#rsvpName');
  const name = nameInput.value.trim();
  if (!name) {
    nameInput.classList.remove('shake');
    void nameInput.offsetWidth;
    nameInput.classList.add('shake');
    nameInput.focus();
    showToast(cfg.rsvp.nameMissing);
    return;
  }
  const lines = [];
  $$('.rsvp-fn-row', rsvpForm).forEach((row) => {
    const idx = Number(row.dataset.fnIndex);
    const count = Number($('.step-val', row).dataset.count || 0);
    if (count > 0) {
      const fn = cfg.rsvp.functions[idx];
      lines.push(`• ${fn.name}: ${toGujaratiDigits(count)} વ્યક્તિ`);
    }
  });
  const text = lines.length
    ? `${fill(cfg.rsvp.messageHeader, { name })}\n\n${lines.join('\n')}`
    : fill(cfg.rsvp.messageNone, { name });
  const to = cfg.rsvp.recipients[selectedRecipient] || cfg.rsvp.recipients[0];
  haptic();
  window.open(`https://wa.me/${to.phone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});

// Footer Share Button
$('#footerShareBtn')?.addEventListener('click', async () => {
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

// Smooth Scroll-Reveal Animations
const revealEls = $$('[data-reveal]');
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-revealed');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.14, rootMargin: '0px 0px -30px 0px' });
revealEls.forEach((el) => io.observe(el));

// Hydrate 3D artwork + dismiss loader smoothly
Promise.all([
  hydrate3DArt(),
  Promise.race([
    document.fonts?.ready || Promise.resolve(),
    new Promise((r) => setTimeout(r, 1500)),
  ]),
]).then(() => {
  $('#loader')?.classList.add('is-done');
});
})(window.PardaInvite);

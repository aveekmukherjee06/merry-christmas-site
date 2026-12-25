(() => {
  "use strict";

  const DEFAULT_DATA = {
    museum: "BUTTERFLY",
    to: "Shreya",
    from: "Your Bestie",
    msg: "consider a little piece of my inner child wrapped up for you",
  };

  // --- Curated Museum Wings & 11 Wall-Mounted Photo Gifts ---
  const WINGS = [
    {
      id: "wing-courtyard",
      roman: "Wing I • The Sunlit Courtyard",
      title: 'Moments of <span class="gold-italic">Pure Sunshine</span>',
      desc: "Golden hour water, tall green canopies, and the kind of laughter that refuses to stay quiet. Tap any wrapped frame to unwrap its gift.",
      themeClass: "wing-courtyard",
      wallClass: "wall-courtyard",
      exhibits: [
        {
          cat: "SM-001",
          src: "assets/photos/exhibit-03.jpg",
          title: "Golden Hour Drift",
          meta: "Lake Sunset • Digital on Velvet Wall, 2026",
          caption: "Wind in her hair, gold spilling across the water, and a smile bright enough to outshine the sunset.",
          ratio: "ratio-tall",
          frame: "gold",
          wrap: "crimson",
          pos: "center 72%",
        },
        {
          cat: "SM-002",
          src: "assets/photos/exhibit-01.jpg",
          title: "The Seesaw Joy",
          meta: "Park Afternoon • Candid Print, 2026",
          caption: "Proof that staying completely grounded is wildly overrated when the vibe is this good.",
          ratio: "ratio-portrait",
          frame: "bronze",
          wrap: "emerald",
          pos: "center 45%",
        },
        {
          cat: "SM-003",
          src: "assets/photos/exhibit-02.jpg",
          title: "Peace, Chaos & Sunshine",
          meta: "Woodland Trail • Archival Film, 2026",
          caption: "Two fingers up, maximum joy unlocked, zero bad moods permitted past this velvet rope.",
          ratio: "ratio-portrait",
          frame: "walnut",
          wrap: "crimson",
          pos: "center 76%",
        },
        {
          cat: "SM-004",
          src: "assets/photos/exhibit-11.jpg",
          title: "Campus Sunshine Portrait",
          meta: "Palm Garden • Square Collector Print, 2026",
          caption: "Bright morning palms and effortless calm — the kind of frame that immediately softens the whole room.",
          ratio: "ratio-square",
          frame: "gold",
          wrap: "obsidian",
          pos: "center 20%",
        },
      ],
    },
    {
      id: "wing-starlight",
      roman: "Wing II • Starlight & Rhythm",
      title: 'Festivals, Lights & <span class="gold-italic">Night Magic</span>',
      desc: "Where fairy-light tunnels meet crimson garba twirls — the museum’s most radiant after-dark gallery.",
      themeClass: "wing-starlight",
      wallClass: "wall-starlight",
      exhibits: [
        {
          cat: "SM-005",
          src: "assets/photos/exhibit-06.jpg",
          title: "Festival Queen in Motion",
          meta: "Garba Night • Centerpiece Portrait, 2026",
          caption: "Crimson embroidery, midnight sparkle, and turning back like she already knows the room went quiet.",
          ratio: "ratio-tall",
          frame: "gold",
          wrap: "crimson",
          pos: "center 18%",
        },
        {
          cat: "SM-006",
          src: "assets/photos/exhibit-05.jpg",
          title: "Under the Starlight Canopy",
          meta: "Fairy-Light Tunnel • Evening Edition, 2026",
          caption: "A hundred twinkling bulbs overhead, yet the happiest glow in the photograph is right at eye level.",
          ratio: "ratio-portrait",
          frame: "bronze",
          wrap: "emerald",
          pos: "center 72%",
        },
        {
          cat: "SM-007",
          src: "assets/photos/exhibit-07.jpg",
          title: "Midnight Garba Glow",
          meta: "Evening Lawn • Limited Frame, 2026",
          caption: "Oxidized silver, red folds, and quiet magic once the music takes a breath.",
          ratio: "ratio-portrait",
          frame: "walnut",
          wrap: "obsidian",
          pos: "center 62%",
        },
      ],
    },
    {
      id: "wing-poise",
      roman: "Wing III • Timeless Poise & Candids",
      title: 'Sandstone, Grace & <span class="gold-italic">Unfiltered Chaos</span>',
      desc: "Museum-worthy heritage architecture paired with her iconic cheeky humor and unforgettable candid charm.",
      themeClass: "wing-poise",
      wallClass: "wall-poise",
      exhibits: [
        {
          cat: "SM-008",
          src: "assets/photos/exhibit-09.jpg",
          title: "Sandstone & Sunlight",
          meta: "Carved Archway • Heritage Study, 2026",
          caption: "Saffron silk resting against timeless carved stone — belonging in a museum wasn’t even a metaphor here.",
          ratio: "ratio-portrait",
          frame: "gold",
          wrap: "emerald",
          pos: "center 75%",
        },
        {
          cat: "SM-009",
          src: "assets/photos/exhibit-08.jpg",
          title: "The Grand Doorway",
          meta: "Heritage Steps • Framed Classic, 2026",
          caption: "Seated peacefully before monumental wooden doors, smiling like she already holds the master keys.",
          ratio: "ratio-classic",
          frame: "walnut",
          wrap: "crimson",
          pos: "center 78%",
        },
        {
          cat: "SM-010",
          src: "assets/photos/exhibit-04.jpg",
          title: "Certified Icon (Handle With Care)",
          meta: "After-Hours Vault • Restricted Humor, 2026",
          caption: "Security advisory: approach only with sincere compliments, snacks, and iced coffee ready.",
          ratio: "ratio-portrait",
          frame: "bronze",
          wrap: "obsidian",
          pos: "center 28%",
        },
        {
          cat: "SM-011",
          src: "assets/photos/exhibit-10.jpg",
          title: "Main Character Study Break",
          meta: "Classroom Candid • Collector Series, 2026",
          caption: "Glasses on, hibiscus tucked in, effortlessly turning a random afternoon into a favorite memory.",
          ratio: "ratio-portrait",
          frame: "gold",
          wrap: "emerald",
          pos: "center 65%",
        },
      ],
    },
  ];

  // Flat list for Lightbox prev/next navigation
  const ALL_EXHIBITS = [];
  WINGS.forEach((wing) => {
    wing.exhibits.forEach((ex) => {
      ALL_EXHIBITS.push({ ...ex, wingLabel: wing.roman });
    });
  });

  const BONUS_VOUCHERS = [
    "1× Free late-night rant session (unlimited tea-spilling included)",
    "1× Emergency hype-up speech whenever life feels slightly rude",
    "Unlimited terrible jokes delivered with maximum confidence",
    "1× Coffee or favorite snack treat — redeemable on demand",
    "Lifetime protection against overthinking boring texts",
    "1× Honest opinion (gentle version or savage version, your choice)",
  ];

  const CHRISTMAS_WISHES = [
    {
      text: "May your 2027 be packed with fearless dreams, sudden plot twists in your favor, and mornings that actually feel peaceful.",
      tag: "New Year Energy",
    },
    {
      text: "May every deadline turn manageable, every exam feel surprisingly kind, and every small win turn into a loud celebration.",
      tag: "Batchmate Blessing",
    },
    {
      text: "May the inner child in you never lose her spark — keep laughing too hard, dreaming too big, and collecting random happy memories.",
      tag: "Golden Spark",
    },
    {
      text: "May your coffee hit just right, your playlists never miss, and your favorite snacks mysteriously appear whenever you crave them.",
      tag: "Everyday Magic",
    },
    {
      text: "May you always be surrounded by people who cheer for you sincerely, match your kindness, and make ordinary days brighter.",
      tag: "Real Ones",
    },
    {
      text: "May the coming year hand you places worth visiting, photos worth framing, and stories you’ll smile about years from now.",
      tag: "Museum Worthy",
    },
    {
      text: "May stress stay far away, good sleep finally find your schedule, and your smile keep outshining every fairy light.",
      tag: "Peace & Glow",
    },
    {
      text: "HAPPY NEW YEAR IN ADVANCE! May 2027 bring bigger adventures, louder laughter, and zero boring chapters — best wishes always!",
      tag: "Cheers to 2027",
    },
  ];

  // --- Personalization state (URL params > localStorage > defaults) ---
  function loadPersonalization() {
    const params = new URLSearchParams(window.location.search);
    let stored = {};
    try {
      stored = JSON.parse(localStorage.getItem("butterfly_museum_card_v2") || "{}");
    } catch {
      stored = {};
    }

    return {
      museum: (params.get("museum") || stored.museum || DEFAULT_DATA.museum).trim() || DEFAULT_DATA.museum,
      to: (params.get("to") || stored.to || DEFAULT_DATA.to).trim() || DEFAULT_DATA.to,
      from: (params.get("from") || stored.from || DEFAULT_DATA.from).trim() || DEFAULT_DATA.from,
      msg: (params.get("msg") || stored.msg || DEFAULT_DATA.msg).trim() || DEFAULT_DATA.msg,
    };
  }

  let cardData = loadPersonalization();

  function applyPersonalization() {
    const museumName = cardData.museum;
    const name = cardData.to;

    ["door-name", "hero-name", "plaque-name"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = museumName;
    });

    ["tag-to", "letter-to", "footer-to"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = name;
    });

    const navName = document.getElementById("nav-museum-name");
    if (navName) navName.textContent = `${museumName} Museum`;

    const footerName = document.getElementById("footer-museum-name");
    if (footerName) footerName.textContent = `${museumName} Museum`;

    const fromEl = document.getElementById("letter-from");
    if (fromEl) fromEl.textContent = cardData.from;

    const msgEl = document.getElementById("gift-message");
    if (msgEl) msgEl.textContent = cardData.msg;

    document.title = `The ${museumName} Museum — Christmas Edition 2026`;
  }

  applyPersonalization();

  // --- Render Curated Museum Wings & Wall Frames ---
  const museumContainer = document.getElementById("museum-wings");
  const unwrappedSet = new Set();

  function renderWings() {
    if (!museumContainer) return;
    let globalIdx = 0;

    museumContainer.innerHTML = WINGS.map((wing) => {
      const cardsHtml = wing.exhibits
        .map((ex, slotIdx) => {
          const idx = globalIdx++;
          const frameClass = ex.frame === "gold" ? "" : `frame-${ex.frame}`;
          const wrapClass = ex.wrap === "crimson" ? "" : `wrap-${ex.wrap}`;
          return `
            <article class="exhibit-card exhibit-slot-${slotIdx} reveal" data-idx="${idx}">
              <div class="gallery-lamp" aria-hidden="true"></div>
              <button
                type="button"
                class="wall-frame ${frameClass}"
                data-idx="${idx}"
                aria-label="Unwrap gift ${ex.cat}: ${ex.title}"
              >
                <div class="wall-mat">
                  <div class="artwork-viewport ${ex.ratio}">
                    <img
                      src="${ex.src}"
                      alt="${ex.title} — framed portrait of ${cardData.to}"
                      class="artwork-img"
                      loading="lazy"
                      style="object-position: ${ex.pos};"
                    />
                    <div class="gift-cover ${wrapClass}" aria-hidden="true">
                      <span class="cover-ribbon-v"></span>
                      <span class="cover-ribbon-h"></span>
                      <div class="cover-seal">
                        <span class="seal-code">${ex.cat}</span>
                        <span class="seal-tap">Unwrap</span>
                      </div>
                      <span class="cover-hint">Tap to open gift</span>
                    </div>
                    <span class="zoom-pill" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="11" cy="11" r="7" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      </svg>
                      View Close-Up
                    </span>
                  </div>
                </div>
              </button>
              <div class="plaque">
                <span class="plaque-cat">${ex.cat} &bull; Wall Gift</span>
                <h3 class="plaque-title">${ex.title}</h3>
                <p class="plaque-meta">${ex.meta}</p>
                <p class="plaque-caption">${ex.caption}</p>
              </div>
            </article>
          `;
        })
        .join("");

      return `
        <section class="wing-section ${wing.themeClass}" id="${wing.id}">
          <div class="wing-dado" aria-hidden="true"></div>
          <div class="container">
            <div class="wing-header reveal">
              <span class="wing-roman">${wing.roman}</span>
              <h2 class="wing-title">${wing.title}</h2>
              <p class="wing-desc">${wing.desc}</p>
            </div>
            <div class="salon-wall ${wing.wallClass}" data-corridor="${wing.id}">
              ${cardsHtml}
            </div>
            <div class="corridor-controls">
              <button type="button" class="corridor-btn" data-scroll-dir="-1" data-target="${wing.id}" aria-label="Scroll left">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
              </button>
              <span class="corridor-hint">Stroll along the gallery wall</span>
              <button type="button" class="corridor-btn" data-scroll-dir="1" data-target="${wing.id}" aria-label="Scroll right">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
              </button>
            </div>
          </div>
        </section>
      `;
    }).join("");

    document.getElementById("total-count").textContent = String(ALL_EXHIBITS.length);
    bindExhibitHandlers();
  }

  function updateProgress() {
    const count = unwrappedSet.size;
    const total = ALL_EXHIBITS.length;
    const countEl = document.getElementById("unwrapped-count");
    const fillEl = document.getElementById("progress-fill");
    if (countEl) countEl.textContent = String(count);
    if (fillEl) fillEl.style.width = `${Math.round((count / total) * 100)}%`;
  }

  function unwrapExhibit(idx, triggerConfetti = true) {
    const card = document.querySelector(`.exhibit-card[data-idx="${idx}"]`);
    if (!card) return;
    if (!unwrappedSet.has(idx)) {
      unwrappedSet.add(idx);
      card.classList.add("is-unwrapped");
      const btn = card.querySelector(".wall-frame");
      if (btn) btn.setAttribute("aria-label", `Inspect ${ALL_EXHIBITS[idx].title} up close`);
      updateProgress();
      if (triggerConfetti) {
        const rect = card.getBoundingClientRect();
        burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 58);
      }
    }
  }

  function unwrapAll() {
    ALL_EXHIBITS.forEach((_, idx) => {
      setTimeout(() => unwrapExhibit(idx, false), idx * 75);
    });
    burstConfetti(window.innerWidth / 2, window.innerHeight * 0.35, 110);
  }

  function rewrapAll() {
    unwrappedSet.clear();
    document.querySelectorAll(".exhibit-card").forEach((card) => {
      card.classList.remove("is-unwrapped");
      const idx = Number(card.dataset.idx);
      const ex = ALL_EXHIBITS[idx];
      const btn = card.querySelector(".wall-frame");
      if (btn && ex) btn.setAttribute("aria-label", `Unwrap gift ${ex.cat}: ${ex.title}`);
    });
    updateProgress();
  }

  function bindExhibitHandlers() {
    document.querySelectorAll(".wall-frame").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        if (!unwrappedSet.has(idx)) {
          unwrapExhibit(idx, true);
        } else {
          openLightbox(idx);
        }
      });
    });

    document.querySelectorAll(".corridor-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.target;
        const dir = Number(btn.dataset.scrollDir);
        const wall = document.querySelector(`.salon-wall[data-corridor="${targetId}"]`);
        if (wall) wall.scrollBy({ left: dir * 420, behavior: "smooth" });
      });
    });
  }

  renderWings();
  updateProgress();

  // --- Layout Orientation Toggle (Salon Wall vs Gallery Walk) ---
  const salonBtn = document.getElementById("layout-salon");
  const corridorBtn = document.getElementById("layout-corridor");

  function setLayout(mode) {
    const isCorridor = mode === "corridor";
    document.body.classList.toggle("layout-corridor", isCorridor);
    salonBtn?.classList.toggle("is-active", !isCorridor);
    corridorBtn?.classList.toggle("is-active", isCorridor);
  }

  salonBtn?.addEventListener("click", () => setLayout("salon"));
  corridorBtn?.addEventListener("click", () => setLayout("corridor"));

  document.getElementById("unwrap-all-btn")?.addEventListener("click", unwrapAll);
  document.getElementById("hero-unwrap-all")?.addEventListener("click", () => {
    unwrapAll();
    document.getElementById("wing-courtyard")?.scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("rewrap-all-btn")?.addEventListener("click", rewrapAll);

  // --- Grand Entrance Doors ---
  const entranceOverlay = document.getElementById("entrance-overlay");
  const enterBtn = document.getElementById("enter-museum-btn");
  const enterWithMusic = document.getElementById("enter-with-music");
  const reopenDoorsBtn = document.getElementById("reopen-doors");
  const footerDoorsBtn = document.getElementById("footer-doors");

  function openMuseumDoors() {
    if (!entranceOverlay) return;
    if (enterWithMusic?.checked && !musicPlaying) {
      startMusic();
    }
    entranceOverlay.classList.add("is-opening");
    document.body.classList.remove("doors-closed");
    burstConfetti(window.innerWidth / 2, window.innerHeight * 0.45, 70);
    setTimeout(() => {
      entranceOverlay.classList.add("is-open");
    }, 1050);
  }

  function closeMuseumDoors() {
    if (!entranceOverlay) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    entranceOverlay.classList.remove("is-open", "is-opening");
    document.body.classList.add("doors-closed");
  }

  enterBtn?.addEventListener("click", openMuseumDoors);
  reopenDoorsBtn?.addEventListener("click", closeMuseumDoors);
  footerDoorsBtn?.addEventListener("click", closeMuseumDoors);

  // --- Full-Screen Museum Lightbox ---
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbWing = document.getElementById("lb-wing");
  const lbCat = document.getElementById("lb-cat");
  const lbTitle = document.getElementById("lb-title");
  const lbMeta = document.getElementById("lb-meta");
  const lbCaption = document.getElementById("lb-caption");
  const lbIndex = document.getElementById("lb-index");
  let activeLbIndex = 0;

  function showLightboxItem(idx) {
    activeLbIndex = (idx + ALL_EXHIBITS.length) % ALL_EXHIBITS.length;
    const item = ALL_EXHIBITS[activeLbIndex];
    unwrapExhibit(activeLbIndex, false);
    if (lbImg) {
      lbImg.src = item.src;
      lbImg.alt = `${item.title} — ${cardData.to}`;
    }
    if (lbWing) lbWing.textContent = item.wingLabel;
    if (lbCat) lbCat.textContent = item.cat;
    if (lbTitle) lbTitle.textContent = item.title;
    if (lbMeta) lbMeta.textContent = item.meta;
    if (lbCaption) lbCaption.textContent = item.caption;
    if (lbIndex) lbIndex.textContent = `${activeLbIndex + 1} / ${ALL_EXHIBITS.length}`;
  }

  function openLightbox(idx) {
    if (!lightbox) return;
    showLightboxItem(idx);
    lightbox.hidden = false;
  }

  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
  }

  document.getElementById("lb-close")?.addEventListener("click", closeLightbox);
  document.getElementById("lightbox-backdrop")?.addEventListener("click", closeLightbox);
  document.getElementById("lb-prev")?.addEventListener("click", () => showLightboxItem(activeLbIndex - 1));
  document.getElementById("lb-next")?.addEventListener("click", () => showLightboxItem(activeLbIndex + 1));
  document.getElementById("lb-next-btn")?.addEventListener("click", () => showLightboxItem(activeLbIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (lightbox && !lightbox.hidden) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showLightboxItem(activeLbIndex - 1);
      if (e.key === "ArrowRight") showLightboxItem(activeLbIndex + 1);
    }
  });

  // --- Entrance Premiere String Lights ---
  const entranceLights = document.getElementById("entrance-lights");
  if (entranceLights) {
    const eCount = Math.max(12, Math.floor(window.innerWidth / 76));
    for (let i = 0; i < eCount; i++) {
      const b = document.createElement("span");
      b.className = i % 3 === 1 ? "e-bulb is-amber" : "e-bulb";
      b.style.setProperty("--e-dur", `${1.6 + Math.random() * 1.6}s`);
      b.style.setProperty("--e-delay", `${Math.random() * 1.8}s`);
      entranceLights.appendChild(b);
    }
  }

  // --- Fairy Lights ---
  const fairyLights = document.getElementById("fairy-lights");
  if (fairyLights) {
    const bulbCount = Math.max(16, Math.floor(window.innerWidth / 62));
    const colors = ["gold", "warm", "berry"];
    for (let i = 0; i < bulbCount; i++) {
      const bulb = document.createElement("span");
      bulb.className = `bulb ${colors[i % colors.length]}`;
      bulb.style.setProperty("--twinkle-dur", `${2.2 + Math.random() * 1.9}s`);
      bulb.style.setProperty("--twinkle-delay", `${Math.random() * 2.4}s`);
      fairyLights.appendChild(bulb);
    }
  }

  // --- Snow & Golden Museum Dust Canvas ---
  const snowCanvas = document.getElementById("snow-canvas");
  const snowCtx = snowCanvas.getContext("2d");
  const confettiCanvas = document.getElementById("confetti-canvas");
  const confettiCtx = confettiCanvas.getContext("2d");
  let snowEnabled = true;
  let snowflakes = [];
  let particles = [];
  let confettiRaf = null;

  function resizeCanvases() {
    snowCanvas.width = window.innerWidth;
    snowCanvas.height = window.innerHeight;
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }

  function initSnow() {
    const count = Math.min(95, Math.floor((window.innerWidth * window.innerHeight) / 17000));
    snowflakes = Array.from({ length: count }, () => ({
      x: Math.random() * snowCanvas.width,
      y: Math.random() * snowCanvas.height,
      r: 0.9 + Math.random() * 2.4,
      speedY: 0.25 + Math.random() * 0.72,
      speedX: (Math.random() - 0.5) * 0.35,
      opacity: 0.2 + Math.random() * 0.55,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.008 + Math.random() * 0.014,
      gold: Math.random() < 0.32,
    }));
  }

  function drawSnow() {
    snowCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
    if (snowEnabled) {
      for (const s of snowflakes) {
        s.wobble += s.wobbleSpeed;
        s.y += s.speedY;
        s.x += s.speedX + Math.sin(s.wobble) * 0.28;

        if (s.y > snowCanvas.height + 6) {
          s.y = -6;
          s.x = Math.random() * snowCanvas.width;
        }
        if (s.x > snowCanvas.width + 6) s.x = -6;
        if (s.x < -6) s.x = snowCanvas.width + 6;

        snowCtx.beginPath();
        snowCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        snowCtx.fillStyle = s.gold
          ? `rgba(235, 200, 122, ${s.opacity * 0.85})`
          : `rgba(255, 248, 236, ${s.opacity * 0.72})`;
        snowCtx.fill();
      }
    }
    requestAnimationFrame(drawSnow);
  }

  function burstConfetti(originX, originY, amount = 65) {
    const palette = ["#f5dfab", "#d9b56c", "#fff5dc", "#a32f42", "#4e9f76", "#e8c474"];
    for (let i = 0; i < amount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.8 + Math.random() * 7.8;
      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.2,
        size: 4 + Math.random() * 5.5,
        color: palette[Math.floor(Math.random() * palette.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 12,
        life: 1,
        decay: 0.011 + Math.random() * 0.008,
        shape: Math.random() < 0.4 ? "circle" : "rect",
      });
    }
    if (!confettiRaf) updateConfetti();
  }

  function updateConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    particles = particles.filter((p) => p.life > 0);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.15;
      p.vx *= 0.985;
      p.rotation += p.rotSpeed;
      p.life -= p.decay;

      confettiCtx.save();
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate((p.rotation * Math.PI) / 180);
      confettiCtx.globalAlpha = Math.max(0, p.life);
      confettiCtx.fillStyle = p.color;
      if (p.shape === "circle") {
        confettiCtx.beginPath();
        confettiCtx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        confettiCtx.fill();
      } else {
        confettiCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      }
      confettiCtx.restore();
    }
    confettiRaf = particles.length > 0 ? requestAnimationFrame(updateConfetti) : null;
  }

  resizeCanvases();
  initSnow();
  drawSnow();
  window.addEventListener("resize", () => {
    resizeCanvases();
    initSnow();
  });

  const snowToggle = document.getElementById("snow-toggle");
  snowToggle?.addEventListener("click", () => {
    snowEnabled = !snowEnabled;
    snowToggle.setAttribute("aria-pressed", String(snowEnabled));
  });

  // --- Vault Pedestal Gift Box ---
  const giftStage = document.getElementById("gift-stage");
  const giftBox = document.getElementById("gift-box");
  const celebrateBtn = document.getElementById("celebrate-btn");
  const rewrapBtn = document.getElementById("rewrap-btn");
  const nextVoucherBtn = document.getElementById("next-voucher-btn");
  const voucherText = document.getElementById("perk-ticket-text");
  let voucherIdx = 0;

  giftBox?.addEventListener("click", () => {
    if (!giftStage.classList.contains("is-open")) {
      giftStage.classList.add("is-open");
      giftBox.setAttribute("aria-expanded", "true");
      const rect = giftBox.getBoundingClientRect();
      burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 95);
    }
  });

  celebrateBtn?.addEventListener("click", (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    burstConfetti(rect.left + rect.width / 2, rect.top, 80);
  });

  rewrapBtn?.addEventListener("click", () => {
    giftStage.classList.remove("is-open");
    giftBox.setAttribute("aria-expanded", "false");
  });

  nextVoucherBtn?.addEventListener("click", () => {
    voucherIdx = (voucherIdx + 1) % BONUS_VOUCHERS.length;
    if (!voucherText) return;
    voucherText.style.opacity = "0";
    setTimeout(() => {
      voucherText.textContent = BONUS_VOUCHERS[voucherIdx];
      voucherText.style.opacity = "1";
    }, 180);
  });

  // --- Wing V: Wish Salon ---
  const drawWishBtn = document.getElementById("draw-wish-btn");
  const wishNote = document.getElementById("wish-note");
  const wishNum = document.getElementById("wish-note-num");
  const wishText = document.getElementById("wish-note-text");
  const wishTag = document.getElementById("wish-note-tag");
  const wishCounter = document.getElementById("wish-counter");
  let wishIndex = 0;

  drawWishBtn?.addEventListener("click", () => {
    wishIndex = (wishIndex + 1) % CHRISTMAS_WISHES.length;
    const item = CHRISTMAS_WISHES[wishIndex];
    wishNote?.classList.add("is-switching");
    setTimeout(() => {
      if (wishNum) wishNum.textContent = `#${String(wishIndex + 1).padStart(2, "0")}`;
      if (wishText) wishText.textContent = item.text;
      if (wishTag) wishTag.textContent = item.tag;
      if (wishCounter) wishCounter.textContent = `Wish ${wishIndex + 1} of ${CHRISTMAS_WISHES.length}`;
      wishNote?.classList.remove("is-switching");
    }, 220);

    const rect = drawWishBtn.getBoundingClientRect();
    burstConfetti(rect.left + rect.width / 2, rect.top, 26);
  });

  // --- Scroll Reveal & Active Nav Highlight ---
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          document.querySelectorAll(".nav-links a").forEach((a) => {
            a.classList.toggle("is-active", a.dataset.nav === id);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  ["foyer", "wing-courtyard", "wing-starlight", "wing-poise", "vault", "wishes"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) sectionObserver.observe(el);
  });

  // --- Web Audio Music-Box Melody ---
  const musicToggle = document.getElementById("music-toggle");
  let audioCtx = null;
  let musicTimer = null;
  let musicPlaying = false;
  let noteStep = 0;

  const melody = [
    [392.0, 0.35], [523.25, 0.35], [523.25, 0.18], [587.33, 0.18], [523.25, 0.18], [493.88, 0.18],
    [440.0, 0.35], [440.0, 0.35], [440.0, 0.35], [587.33, 0.35], [587.33, 0.18], [659.25, 0.18],
    [587.33, 0.18], [523.25, 0.18], [493.88, 0.35], [392.0, 0.35], [392.0, 0.35], [659.25, 0.35],
    [659.25, 0.18], [698.46, 0.18], [659.25, 0.18], [587.33, 0.18], [523.25, 0.35], [440.0, 0.35],
    [392.0, 0.18], [392.0, 0.18], [440.0, 0.35], [587.33, 0.35], [493.88, 0.35], [523.25, 0.72],
    [0, 0.4],
  ];

  function playNote(freq, dur) {
    if (!audioCtx || freq <= 0) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const overtone = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overGain = audioCtx.createGain();
    overGain.gain.setValueAtTime(0.08, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.07, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur * 1.45);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + dur * 1.5);
    overtone.stop(now + dur * 1.5);
  }

  function stepMelody() {
    if (!musicPlaying) return;
    const [freq, dur] = melody[noteStep % melody.length];
    playNote(freq, dur);
    noteStep++;
    musicTimer = setTimeout(stepMelody, dur * 1000);
  }

  async function startMusic() {
    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === "suspended") await audioCtx.resume();
      musicPlaying = true;
      musicToggle?.setAttribute("aria-pressed", "true");
      stepMelody();
    } catch {
      // autoplay blocked gracefully
    }
  }

  function stopMusic() {
    musicPlaying = false;
    musicToggle?.setAttribute("aria-pressed", "false");
    if (musicTimer) {
      clearTimeout(musicTimer);
      musicTimer = null;
    }
  }

  musicToggle?.addEventListener("click", () => {
    if (musicPlaying) stopMusic();
    else startMusic();
  });

  // --- Personalize Modal ---
  const modalBackdrop = document.getElementById("modal-backdrop");
  const closeModal = document.getElementById("close-modal");
  const form = document.getElementById("personalize-form");
  const inputTo = document.getElementById("input-to");
  const inputFrom = document.getElementById("input-from");
  const inputMsg = document.getElementById("input-msg");
  const copyLinkBtn = document.getElementById("copy-link-btn");
  const copyStatus = document.getElementById("copy-status");

  function showModal() {
    inputTo.value = cardData.to;
    inputFrom.value = cardData.from;
    inputMsg.value = cardData.msg;
    copyStatus.textContent = "";
    modalBackdrop.hidden = false;
    inputTo.focus();
  }

  function hideModal() {
    modalBackdrop.hidden = true;
  }

  document.getElementById("open-customize")?.addEventListener("click", showModal);
  document.getElementById("footer-customize")?.addEventListener("click", showModal);
  closeModal?.addEventListener("click", hideModal);
  modalBackdrop?.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) hideModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop && !modalBackdrop.hidden) hideModal();
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    cardData = {
      museum: cardData.museum || DEFAULT_DATA.museum,
      to: inputTo.value.trim() || DEFAULT_DATA.to,
      from: inputFrom.value.trim() || DEFAULT_DATA.from,
      msg: inputMsg.value.trim() || DEFAULT_DATA.msg,
    };
    try {
      localStorage.setItem("butterfly_museum_card_v2", JSON.stringify(cardData));
    } catch {
      // ignore
    }
    applyPersonalization();
    copyStatus.textContent = "Saved! Your museum is updated.";
    setTimeout(hideModal, 600);
  });

  copyLinkBtn?.addEventListener("click", async () => {
    const url = new URL(window.location.href);
    url.searchParams.set("to", inputTo.value.trim() || DEFAULT_DATA.to);
    url.searchParams.set("from", inputFrom.value.trim() || DEFAULT_DATA.from);
    const customMsg = inputMsg.value.trim() || DEFAULT_DATA.msg;
    if (customMsg !== DEFAULT_DATA.msg) url.searchParams.set("msg", customMsg);
    else url.searchParams.delete("msg");

    try {
      await navigator.clipboard.writeText(url.toString());
      copyStatus.textContent = "Personalized museum link copied!";
    } catch {
      copyStatus.textContent = url.toString();
    }
  });
})();

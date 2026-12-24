(() => {
  "use strict";

  const DEFAULT_DATA = {
    to: "Bestie",
    from: "Your Bestie",
    msg: "I am here still you need gift in your life huhhhh",
  };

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
      text: "May your coffee be warm, your playlists hit every time, and your heart feel ridiculously light today.",
      tag: "Cozy Energy",
    },
    {
      text: "May 2027 bring you bold wins, peaceful mornings, and zero reasons to second-guess how awesome you are.",
      tag: "Main Character",
    },
    {
      text: "May every late-night laugh hurt your cheeks in the best way possible and turn into a core memory.",
      tag: "Core Memories",
    },
    {
      text: "May you always find parking easily, clear skin magically, and good vibes wherever you walk in.",
      tag: "Practical Magic",
    },
    {
      text: "May the people around you always match your warmth, loyalty, and genuinely good energy.",
      tag: "Real Ones Only",
    },
    {
      text: "May you get everything you worked hard for — plus a few unexpected miracles just for fun.",
      tag: "Plot Twist",
    },
    {
      text: "May you never forget how much brighter ordinary days become simply because you’re in them.",
      tag: "Heartfelt",
    },
    {
      text: "May your Christmas be filled with good food, twinkling lights, and minimal annoying people (except me).",
      tag: "Holiday Classic",
    },
  ];

  // --- Personalization state (URL params > localStorage > defaults) ---
  function loadPersonalization() {
    const params = new URLSearchParams(window.location.search);
    let stored = {};
    try {
      stored = JSON.parse(localStorage.getItem("xmas_bestie_card") || "{}");
    } catch {
      stored = {};
    }

    return {
      to: (params.get("to") || stored.to || DEFAULT_DATA.to).trim() || DEFAULT_DATA.to,
      from: (params.get("from") || stored.from || DEFAULT_DATA.from).trim() || DEFAULT_DATA.from,
      msg: (params.get("msg") || stored.msg || DEFAULT_DATA.msg).trim() || DEFAULT_DATA.msg,
    };
  }

  let cardData = loadPersonalization();

  function applyPersonalization() {
    const toEls = [
      document.getElementById("hero-name"),
      document.getElementById("tag-to"),
      document.getElementById("letter-to"),
      document.getElementById("footer-to"),
    ];
    toEls.forEach((el) => {
      if (el) el.textContent = cardData.to;
    });

    const plaque = document.getElementById("globe-plaque");
    if (plaque) plaque.textContent = `For ${cardData.to}`;

    const fromEl = document.getElementById("letter-from");
    if (fromEl) fromEl.textContent = cardData.from;

    const msgEl = document.getElementById("gift-message");
    if (msgEl) msgEl.textContent = cardData.msg;

    document.title = `Merry Christmas, ${cardData.to} ✨`;
  }

  applyPersonalization();

  // --- Fairy Lights ---
  const fairyLights = document.getElementById("fairy-lights");
  if (fairyLights) {
    const bulbCount = Math.max(14, Math.floor(window.innerWidth / 64));
    const colors = ["gold", "warm", "berry"];
    for (let i = 0; i < bulbCount; i++) {
      const bulb = document.createElement("span");
      bulb.className = `bulb ${colors[i % colors.length]}`;
      bulb.style.setProperty("--twinkle-dur", `${2.1 + Math.random() * 1.8}s`);
      bulb.style.setProperty("--twinkle-delay", `${Math.random() * 2.5}s`);
      fairyLights.appendChild(bulb);
    }
  }

  // --- Globe Snowflakes ---
  const globeFlakes = document.getElementById("globe-flakes");
  if (globeFlakes) {
    for (let i = 0; i < 24; i++) {
      const f = document.createElement("span");
      f.className = "g-flake";
      const size = 2 + Math.random() * 3.5;
      f.style.width = `${size}px`;
      f.style.height = `${size}px`;
      f.style.left = `${Math.random() * 100}%`;
      f.style.animationDuration = `${3.8 + Math.random() * 4.2}s`;
      f.style.animationDelay = `${Math.random() * 5}s`;
      f.style.setProperty("--drift", `${(Math.random() - 0.5) * 32}px`);
      globeFlakes.appendChild(f);
    }
  }

  // --- Background Snowfall Canvas ---
  const snowCanvas = document.getElementById("snow-canvas");
  const snowCtx = snowCanvas.getContext("2d");
  let snowEnabled = true;
  let snowflakes = [];

  function resizeCanvases() {
    snowCanvas.width = window.innerWidth;
    snowCanvas.height = window.innerHeight;
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }

  function initSnow() {
    const count = Math.min(115, Math.floor((window.innerWidth * window.innerHeight) / 14500));
    snowflakes = Array.from({ length: count }, () => ({
      x: Math.random() * snowCanvas.width,
      y: Math.random() * snowCanvas.height,
      r: 0.9 + Math.random() * 2.8,
      speedY: 0.35 + Math.random() * 0.95,
      speedX: (Math.random() - 0.5) * 0.45,
      opacity: 0.25 + Math.random() * 0.65,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.008 + Math.random() * 0.015,
      gold: Math.random() < 0.14,
    }));
  }

  function drawSnow() {
    snowCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
    if (snowEnabled) {
      for (const s of snowflakes) {
        s.wobble += s.wobbleSpeed;
        s.y += s.speedY;
        s.x += s.speedX + Math.sin(s.wobble) * 0.35;

        if (s.y > snowCanvas.height + 6) {
          s.y = -6;
          s.x = Math.random() * snowCanvas.width;
        }
        if (s.x > snowCanvas.width + 6) s.x = -6;
        if (s.x < -6) s.x = snowCanvas.width + 6;

        snowCtx.beginPath();
        snowCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        snowCtx.fillStyle = s.gold
          ? `rgba(243, 207, 122, ${s.opacity * 0.85})`
          : `rgba(255, 250, 240, ${s.opacity})`;
        snowCtx.fill();
      }
    }
    requestAnimationFrame(drawSnow);
  }

  // --- Confetti Canvas ---
  const confettiCanvas = document.getElementById("confetti-canvas");
  const confettiCtx = confettiCanvas.getContext("2d");
  let particles = [];
  let confettiRaf = null;

  function burstConfetti(originX, originY, amount = 75) {
    const palette = ["#f3cf7a", "#ffe9ad", "#d94b5d", "#fdf6ea", "#4e9f76", "#f59ca7"];
    for (let i = 0; i < amount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 8.5;
      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.6,
        size: 4 + Math.random() * 6,
        color: palette[Math.floor(Math.random() * palette.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 12,
        life: 1,
        decay: 0.01 + Math.random() * 0.008,
        shape: Math.random() < 0.35 ? "circle" : "rect",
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
      p.vy += 0.16;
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

    if (particles.length > 0) {
      confettiRaf = requestAnimationFrame(updateConfetti);
    } else {
      confettiRaf = null;
    }
  }

  resizeCanvases();
  initSnow();
  drawSnow();
  window.addEventListener("resize", () => {
    resizeCanvases();
    initSnow();
  });

  // --- Snow Toggle ---
  const snowToggle = document.getElementById("snow-toggle");
  snowToggle?.addEventListener("click", () => {
    snowEnabled = !snowEnabled;
    snowToggle.setAttribute("aria-pressed", String(snowEnabled));
  });

  // --- Snow Globe Shake ---
  const snowGlobe = document.getElementById("snow-globe");
  function triggerGlobeShake() {
    if (!snowGlobe) return;
    snowGlobe.classList.remove("shaking");
    void snowGlobe.offsetWidth;
    snowGlobe.classList.add("shaking");
    const rect = snowGlobe.getBoundingClientRect();
    burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 34);
  }
  snowGlobe?.addEventListener("click", triggerGlobeShake);
  snowGlobe?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerGlobeShake();
    }
  });

  // --- Interactive Gift Box ---
  const giftStage = document.getElementById("gift-stage");
  const giftBox = document.getElementById("gift-box");
  const celebrateBtn = document.getElementById("celebrate-btn");
  const rewrapBtn = document.getElementById("rewrap-btn");
  const nextVoucherBtn = document.getElementById("next-voucher-btn");
  const voucherText = document.getElementById("perk-ticket-text");
  let voucherIdx = 0;

  function openGift() {
    const isOpen = giftStage.classList.contains("is-open");
    if (!isOpen) {
      giftStage.classList.add("is-open");
      giftBox.setAttribute("aria-expanded", "true");
      const rect = giftBox.getBoundingClientRect();
      burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 95);
      setTimeout(() => {
        document.getElementById("gift-reveal-card")?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 280);
    } else {
      const rect = giftBox.getBoundingClientRect();
      burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 55);
    }
  }

  giftBox?.addEventListener("click", openGift);
  celebrateBtn?.addEventListener("click", (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    burstConfetti(rect.left + rect.width / 2, rect.top, 85);
  });
  rewrapBtn?.addEventListener("click", () => {
    giftStage.classList.remove("is-open");
    giftBox.setAttribute("aria-expanded", "false");
    giftBox.scrollIntoView({ behavior: "smooth", block: "center" });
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

  // --- Christmas Wish Jar ---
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

  // --- Scroll Reveal ---
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  reveals.forEach((el) => observer.observe(el));

  // --- Subtle Web Audio Music-Box Melody ---
  const musicToggle = document.getElementById("music-toggle");
  let audioCtx = null;
  let musicTimer = null;
  let musicPlaying = false;
  let noteStep = 0;

  // "We Wish You a Merry Christmas" music-box frequencies (Hz)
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
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.02);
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

  musicToggle?.addEventListener("click", async () => {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      await audioCtx.resume();
    }
    musicPlaying = !musicPlaying;
    musicToggle.setAttribute("aria-pressed", String(musicPlaying));
    if (musicPlaying) {
      stepMelody();
    } else if (musicTimer) {
      clearTimeout(musicTimer);
      musicTimer = null;
    }
  });

  // --- Personalize Modal ---
  const modalBackdrop = document.getElementById("modal-backdrop");
  const openCustomize = document.getElementById("open-customize");
  const footerCustomize = document.getElementById("footer-customize");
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

  openCustomize?.addEventListener("click", showModal);
  footerCustomize?.addEventListener("click", showModal);
  closeModal?.addEventListener("click", hideModal);
  modalBackdrop?.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) hideModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalBackdrop.hidden) hideModal();
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    cardData = {
      to: inputTo.value.trim() || DEFAULT_DATA.to,
      from: inputFrom.value.trim() || DEFAULT_DATA.from,
      msg: inputMsg.value.trim() || DEFAULT_DATA.msg,
    };
    try {
      localStorage.setItem("xmas_bestie_card", JSON.stringify(cardData));
    } catch {
      // ignore storage quota errors
    }
    applyPersonalization();
    copyStatus.textContent = "Saved! Your card is updated.";
    setTimeout(hideModal, 650);
  });

  copyLinkBtn?.addEventListener("click", async () => {
    const url = new URL(window.location.href);
    url.searchParams.set("to", inputTo.value.trim() || DEFAULT_DATA.to);
    url.searchParams.set("from", inputFrom.value.trim() || DEFAULT_DATA.from);
    const customMsg = inputMsg.value.trim() || DEFAULT_DATA.msg;
    if (customMsg !== DEFAULT_DATA.msg) {
      url.searchParams.set("msg", customMsg);
    } else {
      url.searchParams.delete("msg");
    }

    try {
      await navigator.clipboard.writeText(url.toString());
      copyStatus.textContent = "Personalized link copied to clipboard!";
    } catch {
      copyStatus.textContent = url.toString();
    }
  });
})();

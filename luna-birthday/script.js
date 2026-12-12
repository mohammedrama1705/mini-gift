/* ==========================================================================
   LUNA'S BIRTHDAY WEBSITE — PAGED CHAPTERS, HEART LOADER, CELENGAN & WRAPPED
   ========================================================================== */

(function () {
  "use strict";

  const CFG = window.BIRTHDAY_CONFIG;

  // ========================================================================
  // DOM REFERENCES
  // ========================================================================
  const floatingDecor = document.getElementById("floatingDecor");
  const interactiveBgCanvas = document.getElementById("interactiveBgCanvas");
  const confettiCanvas = document.getElementById("confettiCanvas");

  // Lock Screen
  const lockScreen = document.getElementById("lockScreen");
  const lockCard = lockScreen.querySelector(".lock-envelope-card");
  const pinDots = Array.from(document.querySelectorAll("#pinDots .pin-dot"));
  const pinFeedback = document.getElementById("pinFeedback");
  const keypad = document.getElementById("keypad");
  const clearPinBtn = document.getElementById("clearPinBtn");
  const backspacePinBtn = document.getElementById("backspacePinBtn");
  const matrixIntroOverlay = document.getElementById("matrixIntroOverlay");
  const matrixIntroCanvas = document.getElementById("matrixIntroCanvas");

  // Audio
  const musicToggleBtn = document.getElementById("musicToggleBtn");
  const musicStatusText = document.getElementById("musicStatusText");
  const bgAudio = document.getElementById("bgAudio");
  const previewAudio = document.getElementById("previewAudio");

  // 3-Second Love Loader
  const loveLoader = document.getElementById("loveLoader");
  const heartFillRect = document.getElementById("heartFillRect");
  const heartWavePath = document.getElementById("heartWavePath");
  const heartPercent = document.getElementById("heartPercent");
  const loveLoaderTitle = document.getElementById("loveLoaderTitle");
  const loveLoaderSub = document.getElementById("loveLoaderSub");

  // Paged Chapters
  const chapterShell = document.getElementById("chapterShell");
  const chapterIndicator = document.getElementById("chapterIndicator");
  const chapterPages = {
    welcome: document.getElementById("pageWelcome"),
    slot: document.getElementById("pageSlot"),
    wrapped: document.getElementById("pageWrapped"),
    finale: document.getElementById("pageFinale"),
    funfact: document.getElementById("pageFunFact"),
    closing: document.getElementById("pageClosing"),
  };
  const goToSlotBtn = document.getElementById("goToSlotBtn");
  const goToWrappedBtn = document.getElementById("goToWrappedBtn");
  const backToWrappedBtn = document.getElementById("backToWrappedBtn");
  const goToFunFactBtn = document.getElementById("goToFunFactBtn");
  const backToFinaleBtn = document.getElementById("backToFinaleBtn");
  const goToClosingBtn = document.getElementById("goToClosingBtn");
  const closingPhotosField = document.getElementById("closingPhotosField");
  const closingConfettiBtn = document.getElementById("closingConfettiBtn");
  const backToFunFactBtn = document.getElementById("backToFunFactBtn");
  const funFactCelenganBtn = document.getElementById("funFactCelenganBtn");

  // Slot Machine & Modals
  const slotCabinetWrap = document.getElementById("slotCabinetWrap");
  const slotLeverBtn = document.getElementById("slotLeverBtn");
  const slotBulbBorder = document.getElementById("slotBulbBorder");
  const casinoFestoon = document.getElementById("casinoFestoon");
  const casinoFloatIcons = document.getElementById("casinoFloatIcons");
  const spinBtn = document.getElementById("spinBtn");
  const spinBtnLabel = document.getElementById("spinBtnLabel");
  const spinCounterBadge = document.getElementById("spinCounterBadge");
  const slotMessage = document.getElementById("slotMessage");
  const reels = [
    document.getElementById("reel1"),
    document.getElementById("reel2"),
    document.getElementById("reel3"),
  ];
  const openCelenganBtn = document.getElementById("openCelenganBtn");
  const celenganCount = document.getElementById("celenganCount");
  const voucherPopupModal = document.getElementById("voucherPopupModal");
  const popupRewardTitle = document.getElementById("popupRewardTitle");
  const popupTicketMount = document.getElementById("popupTicketMount");
  const popupDownloadBtn = document.getElementById("popupDownloadBtn");
  const popupSaveContinueBtn = document.getElementById("popupSaveContinueBtn");
  const celenganModal = document.getElementById("celenganModal");
  const closeCelenganBtn = document.getElementById("closeCelenganBtn");
  const celenganList = document.getElementById("celenganList");

  // Wrapped
  const wrappedScrollContainer = document.getElementById("wrappedScrollContainer");
  const wrappedSideDots = document.getElementById("wrappedSideDots");
  const wrappedHudCounter = document.getElementById("wrappedHudCounter");

  // Grand Finale
  const silkDust = document.getElementById("silkDust");
  const letterCard = document.getElementById("letterCard");
  const lembaranCount = document.getElementById("lembaranCount");
  const letterGreeting = document.getElementById("letterGreeting");
  const letterBody = document.getElementById("letterBody");
  const letterSignature = document.getElementById("letterSignature");
  const prevSheetBtn = document.getElementById("prevSheetBtn");
  const nextSheetBtn = document.getElementById("nextSheetBtn");
  const lembaranDots = document.getElementById("lembaranDots");
  const replayConfettiBtn = document.getElementById("replayConfettiBtn");
  const finaleCelenganBtn = document.getElementById("finaleCelenganBtn");

  // ========================================================================
  // SUBTLE TWINKLING STARLIGHT ACCENTS
  // ========================================================================
  function initFloatingDecor() {
    if (!floatingDecor) return;
    const symbols = ["✦", "✧", "·"];
    const colors = ["#ffffff", "#e9d5ff", "#f9a8d4"];
    const total = 16;

    for (let i = 0; i < total; i++) {
      const el = document.createElement("span");
      const color = colors[i % colors.length];

      el.className = "decor-item";
      el.textContent = symbols[i % symbols.length];
      el.style.left = `${(i * 31 + 5) % 94}%`;
      el.style.color = color;
      el.style.fontSize = `${10 + (i % 3) * 3}px`;
      el.style.setProperty("--max-op", "0.45");

      const dur = 11 + (i % 5) * 2.2;
      const sway = (i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 8);
      el.style.setProperty("--dur", `${dur}s`);
      el.style.setProperty("--delay", `${-((i * 1.7) % dur)}s`);
      el.style.setProperty("--sway", `${sway}px`);

      floatingDecor.appendChild(el);
    }
  }

  // ========================================================================
  // SHOOTING STARS & TWINKLING STARS CANVAS LAYER (60FPS, POINTER-EVENTS NONE)
  // ========================================================================
  function initInteractiveBackground() {
    if (!interactiveBgCanvas) return;
    const ctx = interactiveBgCanvas.getContext("2d");
    if (!ctx) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resizeBgCanvas() {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      interactiveBgCanvas.width = Math.floor(w * dpr);
      interactiveBgCanvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeBgCanvas();
    window.addEventListener("resize", resizeBgCanvas);

    // Subtle twinkling stars
    const twinkleColors = ["#ffffff", "#f3e8ff", "#e9d5ff", "#fbcfe8"];
    const twinkleStars = Array.from({ length: 48 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * (h * 0.85),
      r: 0.8 + (i % 3) * 0.65,
      baseAlpha: 0.25 + (i % 4) * 0.14,
      speed: 1.2 + (i % 5) * 0.55,
      phase: Math.random() * Math.PI * 2,
      color: twinkleColors[i % twinkleColors.length],
      crossGlint: i % 9 === 0,
    }));

    // Diagonal shooting stars (top-right -> bottom-left)
    const shootingStars = [];
    let nextShootAt = performance.now() + 900;

    function spawnShootingStar() {
      const startX = w * (0.35 + Math.random() * 0.72);
      const startY = h * (-0.06 + Math.random() * 0.38);
      const angle = (138 + Math.random() * 14) * (Math.PI / 180); // diagonal down-left
      const speed = 520 + Math.random() * 280; // px/sec
      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 90 + Math.random() * 85,
        life: 0,
        maxLife: 0.75 + Math.random() * 0.45,
        width: 1.6 + Math.random() * 0.9,
      });
    }

    // Gentle stardust cursor trails
    const stardust = [];
    window.addEventListener("pointermove", (e) => {
      if (Math.random() < 0.28) {
        stardust.push({
          x: e.clientX + (Math.random() - 0.5) * 8,
          y: e.clientY + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 18,
          vy: -12 - Math.random() * 18,
          r: 1.3 + Math.random() * 1.4,
          alpha: 0.55,
          color: Math.random() < 0.5 ? "#e9d5ff" : "#f9a8d4",
        });
      }
    });

    let lastTime = performance.now();

    function frame(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const tSec = now / 1000;

      ctx.clearRect(0, 0, w, h);

      // 1. Draw gently twinkling stars
      for (let i = 0; i < twinkleStars.length; i++) {
        const s = twinkleStars[i];
        const pulse = 0.5 + 0.5 * Math.sin(tSec * s.speed + s.phase);
        const alpha = s.baseAlpha * (0.35 + pulse * 0.85);

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x % w, s.y % h, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.crossGlint && pulse > 0.72) {
          const arm = s.r * 3.4;
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo((s.x % w) - arm, s.y % h);
          ctx.lineTo((s.x % w) + arm, s.y % h);
          ctx.moveTo(s.x % w, (s.y % h) - arm);
          ctx.lineTo(s.x % w, (s.y % h) + arm);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 2. Spawn subtle shooting stars at gentle random intervals
      if (now >= nextShootAt && shootingStars.length < 2) {
        spawnShootingStar();
        nextShootAt = now + 2200 + Math.random() * 2800;
      }

      // 3. Update & draw shooting stars with white-lavender fading tails
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        st.life += dt;
        st.x += st.vx * dt;
        st.y += st.vy * dt;

        const progress = st.life / st.maxLife;
        if (progress >= 1 || st.x < -200 || st.y > h + 200) {
          shootingStars.splice(i, 1);
          continue;
        }

        const fade = progress < 0.2
          ? progress / 0.2
          : Math.max(0, 1 - (progress - 0.2) / 0.8);

        const spd = Math.hypot(st.vx, st.vy) || 1;
        const tailX = st.x - (st.vx / spd) * st.length;
        const tailY = st.y - (st.vy / spd) * st.length;

        const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${(0.95 * fade).toFixed(3)})`);
        grad.addColorStop(0.35, `rgba(233, 213, 255, ${(0.65 * fade).toFixed(3)})`);
        grad.addColorStop(1, "rgba(233, 213, 255, 0)");

        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = st.width;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Luminous star head
        const headGlow = ctx.createRadialGradient(st.x, st.y, 0, st.x, st.y, 6);
        headGlow.addColorStop(0, `rgba(255, 255, 255, ${(0.95 * fade).toFixed(3)})`);
        headGlow.addColorStop(0.5, `rgba(233, 213, 255, ${(0.45 * fade).toFixed(3)})`);
        headGlow.addColorStop(1, "rgba(233, 213, 255, 0)");
        ctx.fillStyle = headGlow;
        ctx.beginPath();
        ctx.arc(st.x, st.y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 4. Cursor stardust trails
      for (let i = stardust.length - 1; i >= 0; i--) {
        const p = stardust[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.alpha -= dt * 1.1;
        if (p.alpha <= 0) {
          stardust.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  // ========================================================================
  // WEB AUDIO ENGINE (BACKSOUND + SLOT SFX + SONG PREVIEW FALLBACK)
  // ========================================================================
  let audioCtx = null;
  function getAudioContext() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  const musicState = {
    started: false,
    userMuted: false,
    isDuckedByPreview: false,
    usingFallback: false,
    fallbackTimer: null,
    fallbackStep: 0,
  };

  const FALLBACK_MELODY = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 698.46, 880.0, 698.46,
    523.25, 659.25, 783.99, 1046.5,
    493.88, 587.33, 783.99, 587.33,
  ];

  function playSoftTone(freq, duration = 0.45, volume = 0.045, type = "sine") {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  function startFallbackLoop() {
    if (musicState.fallbackTimer) return;
    musicState.usingFallback = true;
    musicState.fallbackTimer = window.setInterval(() => {
      if (musicState.userMuted || musicState.isDuckedByPreview) return;
      const note = FALLBACK_MELODY[musicState.fallbackStep % FALLBACK_MELODY.length];
      playSoftTone(note, 0.72, 0.038, "triangle");
      musicState.fallbackStep++;
    }, 520);
  }

  function updateMusicFabUI() {
    const activePlaying =
      musicState.started && !musicState.userMuted && !musicState.isDuckedByPreview;

    musicToggleBtn.classList.toggle("is-playing", activePlaying);
    musicToggleBtn.classList.toggle("is-paused", !activePlaying);
    musicToggleBtn.classList.toggle("is-muted", musicState.userMuted);

    if (musicState.userMuted) {
      musicStatusText.textContent = "Muted";
    } else if (musicState.isDuckedByPreview) {
      musicStatusText.textContent = "Paused";
    } else if (musicState.started) {
      musicStatusText.textContent = "On";
    } else {
      musicStatusText.textContent = "Audio";
    }
  }

  function startBacksoundOnce() {
    if (musicState.started) return;
    musicState.started = true;
    getAudioContext();

    if (CFG.audio.backsoundFile && !musicState.usingFallback) {
      bgAudio.src = CFG.audio.backsoundFile;
      bgAudio.volume = CFG.audio.backsoundVolume ?? 0.45;
      const p = bgAudio.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          startFallbackLoop();
          updateMusicFabUI();
        });
      }
    } else {
      startFallbackLoop();
    }
    updateMusicFabUI();
  }

  bgAudio.addEventListener("error", () => {
    if (!musicState.usingFallback) {
      musicState.usingFallback = true;
      if (musicState.started && !musicState.userMuted) {
        startFallbackLoop();
        updateMusicFabUI();
      }
    }
  });

  function pauseBacksoundForPreview() {
    musicState.isDuckedByPreview = true;
    if (!musicState.usingFallback && !bgAudio.paused) {
      bgAudio.pause();
    }
    updateMusicFabUI();
  }

  function resumeBacksoundAfterPreview() {
    musicState.isDuckedByPreview = false;
    if (musicState.started && !musicState.userMuted) {
      if (musicState.usingFallback) {
        startFallbackLoop();
      } else {
        bgAudio.play().catch(() => {});
      }
    }
    updateMusicFabUI();
  }

  musicToggleBtn.addEventListener("click", () => {
    getAudioContext();
    if (!musicState.started) {
      musicState.userMuted = false;
      startBacksoundOnce();
      return;
    }

    musicState.userMuted = !musicState.userMuted;
    if (musicState.userMuted) {
      if (!musicState.usingFallback) bgAudio.pause();
    } else if (!musicState.isDuckedByPreview) {
      if (musicState.usingFallback) {
        startFallbackLoop();
      } else {
        bgAudio.play().catch(() => {});
      }
    }
    updateMusicFabUI();
  });

  function playKeypadTapSound() {
    if (musicState.userMuted) return;
    playSoftTone(680, 0.08, 0.04, "sine");
  }

  function playErrorSound() {
    if (musicState.userMuted) return;
    playSoftTone(240, 0.14, 0.05, "triangle");
    setTimeout(() => playSoftTone(190, 0.18, 0.05, "triangle"), 110);
  }

  function playSlotTick() {
    if (musicState.userMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(380 + Math.random() * 140, now);
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  function playReelLockSound(reelIdx) {
    if (musicState.userMuted) return;
    const pitches = [523.25, 659.25, 783.99];
    playSoftTone(pitches[reelIdx] || 659.25, 0.16, 0.08, "sine");
  }

  function playWinFanfare() {
    if (musicState.userMuted) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((freq, idx) => {
      setTimeout(() => playSoftTone(freq, 0.34, 0.08, "triangle"), idx * 95);
    });
  }

  // ========================================================================
  // 3-SECOND LOVE / HEART FILL LOADING TRANSITION
  // ========================================================================
  const CHAPTER_LABELS = {
    welcome: "Welcome • 14 Des",
    slot: "Chapter 01",
    wrapped: "Chapter 02",
    finale: "Chapter 03 • Surat",
    funfact: "Bonus Chapter • Fun Fact",
    closing: "Penutupan • Luna ✨",
  };

  let isTransitioning = false;

  function navigateWithLoveLoader(targetKey, titleText, subText, onAfterEnter) {
    if (isTransitioning) return;
    isTransitioning = true;
    stopSongPreview();

    loveLoaderTitle.textContent = titleText || "Mengisi cinta buat Luna...";
    loveLoaderSub.textContent = subText || "Menyiapkan chapter berikutnya ✨";
    heartFillRect.setAttribute("y", "110");
    heartPercent.textContent = "0%";
    loveLoader.classList.add("is-active");

    const DURATION = targetKey === "finale" ? 2400 : 900;
    const startTime = performance.now();
    let switched = false;

    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / DURATION);
      // Smooth ease-in-out progress
      const eased =
        progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;

      const yPos = 110 - eased * 112;
      const waveOffset = Math.sin(elapsed * 0.012) * 14;
      heartFillRect.setAttribute("y", yPos.toFixed(2));
      heartWavePath.setAttribute(
        "d",
        `M${-30 + waveOffset} ${yPos.toFixed(1)} Q ${10 + waveOffset} ${(yPos - 7).toFixed(1)} ${45 + waveOffset} ${yPos.toFixed(1)} T ${125 + waveOffset} ${yPos.toFixed(1)} T ${200 + waveOffset} ${yPos.toFixed(1)} L 200 220 L -30 220 Z`
      );
      heartPercent.textContent = `${Math.round(progress * 100)}%`;

      // Switch page silently behind loader right before 100%
      if (progress >= 0.92 && !switched) {
        switched = true;
        activateChapterPage(targetKey);
      }

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          loveLoader.classList.remove("is-active");
          isTransitioning = false;
          if (typeof onAfterEnter === "function") onAfterEnter();
        }, 180);
      }
    }

    requestAnimationFrame(tick);
  }

  function activateChapterPage(targetKey) {
    Object.keys(chapterPages).forEach((key) => {
      const pageEl = chapterPages[key];
      const isTarget = key === targetKey;
      pageEl.classList.toggle("is-active", isTarget);
      if (isTarget) pageEl.scrollTop = 0;
    });
    document.body.classList.toggle("theme-midnight", targetKey === "finale" || targetKey === "funfact" || targetKey === "closing");
    chapterIndicator.textContent = CHAPTER_LABELS[targetKey] || "";
  }

  // ========================================================================
  // LOCK SCREEN (SECRET PIN GATEKEEPER)
  // ========================================================================
  let enteredPin = "";
  let isCheckingPin = false;

  function renderPinDots(isError = false) {
    pinDots.forEach((dot, idx) => {
      dot.classList.toggle("filled", idx < enteredPin.length);
      dot.classList.toggle("error", isError && idx < enteredPin.length);
    });
  }

  function handlePinDigit(digit) {
    if (isCheckingPin) return;
    startBacksoundOnce();
    playKeypadTapSound();

    if (enteredPin.length >= 4) return;
    enteredPin += digit;
    pinFeedback.textContent = "";
    renderPinDots(false);

    if (enteredPin.length === 4) {
      verifyPin();
    }
  }

  // ========================================================================
  // MATRIX DIGITAL RAIN & PARTICLE MORPHING INTRO (3 -> 2 -> 1 -> HEART)
  // ========================================================================
  function runMatrixMorphIntro(onComplete) {
    if (!matrixIntroOverlay || !matrixIntroCanvas) {
      if (typeof onComplete === "function") onComplete();
      return;
    }

    const ctx = matrixIntroCanvas.getContext("2d");
    const offscreen = document.createElement("canvas");
    const offCtx = offscreen.getContext("2d", { willReadFrequently: true });

    const CHARS = "0123456789abcdefghijklmnopqrstuvwxyz";
    const NEON_COLORS = ["#ff1e6e", "#ff3b7f", "#ff5c8d", "#ff0a54", "#ff85a1", "#ffb3c6"];

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resizeCanvas() {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      matrixIntroCanvas.width = Math.floor(w * dpr);
      matrixIntroCanvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      offscreen.width = w;
      offscreen.height = h;
    }
    resizeCanvas();

    const randomChar = () => CHARS[Math.floor(Math.random() * CHARS.length)];

    // Ambient background Matrix Digital Rain columns
    const colGap = w < 500 ? 16 : 20;
    const colCount = Math.ceil(w / colGap);
    const rainCols = Array.from({ length: colCount }, () => ({
      y: Math.random() * h,
      speed: 220 + Math.random() * 280,
      char: randomChar(),
    }));

    // Sample target pixel coordinates for digits or parametric heart
    function sampleTargetPoints(mode) {
      offCtx.clearRect(0, 0, w, h);
      offCtx.fillStyle = "#ffffff";

      const minDim = Math.min(w, h);
      if (mode === "HEART") {
        const cx = w / 2;
        const cy = h / 2 - minDim * 0.02;
        const scale = minDim * 0.0135;

        offCtx.beginPath();
        for (let t = 0; t <= Math.PI * 2 + 0.05; t += 0.03) {
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(
            13 * Math.cos(t) -
            5 * Math.cos(2 * t) -
            2 * Math.cos(3 * t) -
            Math.cos(4 * t)
          );
          const px = cx + hx * scale;
          const py = cy + hy * scale;
          if (t === 0) offCtx.moveTo(px, py);
          else offCtx.lineTo(px, py);
        }
        offCtx.closePath();
        offCtx.fill();
      } else {
        const fontSize = Math.min(w * 0.62, h * 0.56, 360);
        offCtx.font = `900 ${fontSize}px "Plus Jakarta Sans", Arial, sans-serif`;
        offCtx.textAlign = "center";
        offCtx.textBaseline = "middle";
        offCtx.fillText(mode, w / 2, h / 2);
      }

      const img = offCtx.getImageData(0, 0, w, h).data;
      const step = Math.max(6, Math.floor(minDim / 64));
      const points = [];

      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const idx = (y * w + x) * 4 + 3;
          if (img[idx] > 128) {
            points.push({ x, y });
          }
        }
      }

      // Shuffle sampled points for organic particle distribution
      for (let i = points.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [points[i], points[j]] = [points[j], points[i]];
      }
      return points;
    }

    const PARTICLE_COUNT = w < 520 ? 520 : 720;
    const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h - h * 0.25,
      vx: 0,
      vy: 190 + Math.random() * 240,
      tx: w / 2,
      ty: h / 2,
      baseDx: 0,
      baseDy: 0,
      char: randomChar(),
      color: NEON_COLORS[i % NEON_COLORS.length],
      size: (w < 520 ? 11 : 13) + (i % 3) * 1.5,
      isOrbitSpark: false,
      orbitAngle: Math.random() * Math.PI * 2,
      orbitRadius: (Math.min(w, h) * 0.26) + Math.random() * 55,
    }));

    let currentPhase = "RAIN";
    let heartCenter = { x: w / 2, y: h / 2 - Math.min(w, h) * 0.02 };

    function assignTargets(mode) {
      const pts = sampleTargetPoints(mode);
      if (pts.length === 0) return;

      heartCenter = { x: w / 2, y: h / 2 - Math.min(w, h) * 0.02 };
      const activeCount = Math.floor(particles.length * 0.92);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        // Organic swirl impulse when changing shape
        const ang = Math.random() * Math.PI * 2;
        const burst = mode === "HEART" ? 2.4 : 1.7;
        p.vx += Math.cos(ang) * burst;
        p.vy = (Math.random() - 0.5) * burst * 2;

        if (i < activeCount) {
          p.isOrbitSpark = false;
          const pt = pts[i % pts.length];
          p.tx = pt.x + (Math.random() - 0.5) * 3;
          p.ty = pt.y + (Math.random() - 0.5) * 3;
          p.baseDx = p.tx - heartCenter.x;
          p.baseDy = p.ty - heartCenter.y;
        } else {
          p.isOrbitSpark = true;
          p.orbitAngle = Math.random() * Math.PI * 2;
        }
      }
    }

    matrixIntroOverlay.classList.remove("is-exiting");
    matrixIntroOverlay.classList.add("is-visible");

    // Solid initial #0a0a0a fill
    ctx.fillStyle = "#0a0a0a";
    ctx.fillRect(0, 0, w, h);

    // Timeline (seconds):
    // 0.0 - 1.2 : Matrix Digital Rain
    // 1.2 - 2.7 : Morph + hold "3" (1s hold)
    // 2.7 - 4.2 : Morph + hold "2" (1s hold)
    // 4.2 - 5.7 : Morph + hold "1" (1s hold)
    // 5.7 - 8.4 : Morph + 2s Heartbeat on filled Heart
    // 8.4+      : Zoom-in & fade-out to main Welcome page
    let startTime = performance.now();
    let lastTime = startTime;
    matrixIntroOverlay.addEventListener("click", () => { startTime -= 9000; }, { once: true });
    let exited = false;
    let rafId = null;

    const handleResize = () => {
      resizeCanvas();
      if (currentPhase !== "RAIN") assignTargets(currentPhase);
    };
    window.addEventListener("resize", handleResize);

    function frame(now) {
      const elapsed = (now - startTime) / 1000;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // Determine phase transitions
      if (elapsed >= 1.2 && elapsed < 2.7 && currentPhase !== "3") {
        currentPhase = "3";
        assignTargets("3");
      } else if (elapsed >= 2.7 && elapsed < 4.2 && currentPhase !== "2") {
        currentPhase = "2";
        assignTargets("2");
      } else if (elapsed >= 4.2 && elapsed < 5.7 && currentPhase !== "1") {
        currentPhase = "1";
        assignTargets("1");
      } else if (elapsed >= 5.7 && elapsed < 8.45 && currentPhase !== "HEART") {
        currentPhase = "HEART";
        assignTargets("HEART");
      } else if (elapsed >= 8.45 && !exited) {
        exited = true;
        if (typeof onComplete === "function") onComplete();
        matrixIntroOverlay.classList.add("is-exiting");
        setTimeout(() => {
          cancelAnimationFrame(rafId);
          window.removeEventListener("resize", handleResize);
          matrixIntroOverlay.classList.remove("is-visible", "is-exiting");
        }, 900);
      }

      // Semi-transparent #0a0a0a trail fade
      ctx.fillStyle = currentPhase === "RAIN" ? "rgba(10, 10, 10, 0.2)" : "rgba(10, 10, 10, 0.34)";
      ctx.fillRect(0, 0, w, h);

      // 1. Ambient falling Matrix Digital Rain columns
      const rainOpacity = currentPhase === "RAIN" ? 0.72 : 0.22;
      ctx.font = `700 ${w < 500 ? 12 : 14}px monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let i = 0; i < rainCols.length; i++) {
        const col = rainCols[i];
        col.y += col.speed * dt;
        if (col.y > h + 20) {
          col.y = -20 - Math.random() * 120;
        }
        if (Math.random() < 0.25) col.char = randomChar();

        const x = i * colGap + colGap * 0.5;
        ctx.fillStyle = `rgba(255, 77, 136, ${rainOpacity})`;
        ctx.fillText(col.char, x, col.y);

        // Brighter neon tip character
        if (Math.random() < 0.35) {
          ctx.fillStyle = `rgba(255, 214, 231, ${rainOpacity * 0.85})`;
          ctx.fillText(randomChar(), x, col.y - 16);
        }
      }

      // Heartbeat lub-dub double pulse scale during Heart phase
      let heartScale = 1;
      if (currentPhase === "HEART") {
        const ht = Math.max(0, elapsed - 6.2);
        const lub = Math.pow(Math.max(0, Math.sin(ht * 4.5)), 6);
        const dub = Math.pow(Math.max(0, Math.sin(ht * 4.5 - 0.55)), 8);
        heartScale = 1 + lub * 0.095 + dub * 0.055;

        // Subtle warm neon heart aura behind particles
        const glowRadius = Math.min(w, h) * 0.36 * heartScale;
        const radial = ctx.createRadialGradient(
          heartCenter.x,
          heartCenter.y,
          10,
          heartCenter.x,
          heartCenter.y,
          glowRadius
        );
        radial.addColorStop(0, "rgba(255, 46, 122, 0.22)");
        radial.addColorStop(1, "rgba(10, 10, 10, 0)");
        ctx.fillStyle = radial;
        ctx.beginPath();
        ctx.arc(heartCenter.x, heartCenter.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Foreground Morphing Character Particles
      const lerpEase = 1 - Math.pow(0.0005, dt);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (Math.random() < 0.045) {
          p.char = randomChar();
        }

        if (currentPhase === "RAIN") {
          p.y += p.vy * dt;
          if (p.y > h + 20) {
            p.y = -20;
            p.x = Math.random() * w;
          }
        } else if (p.isOrbitSpark) {
          p.orbitAngle += dt * 0.9;
          const ox = w / 2 + Math.cos(p.orbitAngle) * p.orbitRadius;
          const oy = h / 2 + Math.sin(p.orbitAngle) * (p.orbitRadius * 0.85);
          p.x += (ox - p.x) * (lerpEase * 0.45);
          p.y += (oy - p.y) * (lerpEase * 0.45);
        } else {
          let targetX = p.tx;
          let targetY = p.ty;

          if (currentPhase === "HEART") {
            targetX = heartCenter.x + p.baseDx * heartScale;
            targetY = heartCenter.y + p.baseDy * heartScale;
          }

          p.vx *= 0.86;
          p.vy *= 0.86;
          p.x += (targetX - p.x) * lerpEase + p.vx;
          p.y += (targetY - p.y) * lerpEase + p.vy;
        }

        ctx.font = `800 ${p.size}px monospace`;
        ctx.fillStyle = p.isOrbitSpark ? "rgba(255, 133, 161, 0.55)" : p.color;
        ctx.fillText(p.char, p.x, p.y);
      }

      rafId = requestAnimationFrame(frame);
    }

    rafId = requestAnimationFrame(frame);
  }

  function verifyPin() {
    isCheckingPin = true;
    if (enteredPin === CFG.secretPin) {
      startBacksoundOnce();
      playWinFanfare();
      document.title = `Happy Birthday, ${CFG.recipientName} ✨`;
      lockScreen.classList.add("is-unlocking");

      setTimeout(() => {
        lockScreen.style.display = "none";
      }, 500);

      runMatrixMorphIntro(() => {
        chapterShell.hidden = false;
        activateChapterPage("welcome");
        setTimeout(() => launchPastelConfetti(85), 450);
      });
    } else {
      playErrorSound();
      renderPinDots(true);
      pinFeedback.textContent = "Eits, salah! Coba baca lagi suratnya pelan-pelan.";
      lockCard.classList.remove("is-shaking");
      void lockCard.offsetWidth;
      lockCard.classList.add("is-shaking");

      setTimeout(() => {
        enteredPin = "";
        renderPinDots(false);
        isCheckingPin = false;
      }, 650);
    }
  }

  keypad.addEventListener("click", (e) => {
    const btn = e.target.closest(".key-btn[data-digit]");
    if (!btn) return;
    btn.classList.add("is-pressed");
    setTimeout(() => btn.classList.remove("is-pressed"), 140);
    handlePinDigit(btn.dataset.digit);
  });

  clearPinBtn.addEventListener("click", () => {
    if (isCheckingPin) return;
    startBacksoundOnce();
    playKeypadTapSound();
    enteredPin = "";
    pinFeedback.textContent = "";
    renderPinDots(false);
  });

  backspacePinBtn.addEventListener("click", () => {
    if (isCheckingPin) return;
    startBacksoundOnce();
    playKeypadTapSound();
    enteredPin = enteredPin.slice(0, -1);
    pinFeedback.textContent = "";
    renderPinDots(false);
  });

  window.addEventListener("keydown", (e) => {
    if (lockScreen.style.display === "none") return;
    if (/^[0-9]$/.test(e.key)) handlePinDigit(e.key);
    else if (e.key === "Backspace") backspacePinBtn.click();
    else if (e.key === "Escape") clearPinBtn.click();
  });

  // Chapter Buttons -> 3-second Heart Loader
  goToSlotBtn.addEventListener("click", () => {
    navigateWithLoveLoader(
      "slot",
      "Sebentar ya, lagi nyiapin...",
      "Bentar lagi halaman pertamanya kebuka ✨"
    );
  });

  goToWrappedBtn.addEventListener("click", () => {
    if (collectedVouchers.length < MAX_SPINS) return;
    navigateWithLoveLoader(
      "wrapped",
      "Sebentar ya...",
      "Menyiapkan chapter berikutnya ✨",
      () => {
        wrappedScrollContainer.scrollTop = 0;
        setActiveWrappedSlide(0);
      }
    );
  });

  backToWrappedBtn.addEventListener("click", () => {
    navigateWithLoveLoader(
      "wrapped",
      "Sebentar ya...",
      "Membuka chapter sebelumnya ✨",
      () => {
        wrappedScrollContainer.scrollTop = 0;
        setActiveWrappedSlide(0);
      }
    );
  });

  if (goToFunFactBtn) {
    goToFunFactBtn.addEventListener("click", () => {
      navigateWithLoveLoader(
        "funfact",
        "Sebentar ya...",
        "Ada satu fun fact terakhir buat kamu ✨",
        () => launchPastelConfetti(90)
      );
    });
  }

  if (backToFinaleBtn) {
    backToFinaleBtn.addEventListener("click", () => {
      navigateWithLoveLoader(
        "finale",
        "Sebentar ya...",
        "Kembali ke surat ✨"
      );
    });
  }

  if (goToClosingBtn) {
    goToClosingBtn.addEventListener("click", () => {
      initClosingFlyingPhotos();
      navigateWithLoveLoader(
        "closing",
        "Happy Birthday, Luna ✨",
        "Menyiapkan penutupan kecil buat kamu...",
        () => launchPastelConfetti(110)
      );
    });
  }

  if (closingConfettiBtn) {
    closingConfettiBtn.addEventListener("click", () => launchPastelConfetti(130));
  }

  if (backToFunFactBtn) {
    backToFunFactBtn.addEventListener("click", () => {
      navigateWithLoveLoader(
        "funfact",
        "Sebentar ya...",
        "Kembali ke halaman sebelumnya ✨"
      );
    });
  }

  let closingInitialized = false;
  function initClosingFlyingPhotos() {
    if (closingInitialized || !closingPhotosField) return;
    closingInitialized = true;

    const photos = Array.isArray(CFG.scrapbookPhotos) && CFG.scrapbookPhotos.length > 0
      ? CFG.scrapbookPhotos
      : Array.from({ length: 12 }, (_, i) => ({ src: `public/photos/luna-${i + 1}.jpeg`, caption: "" }));

    // Create 18 floating photo cards across 3 depth lanes so the sky feels alive & continuous
    const totalCards = 18;
    const lanes = [8, 22, 38, 54, 70, 82];
    let html = "";

    for (let i = 0; i < totalCards; i++) {
      const item = photos[i % photos.length];
      const depthTier = i % 3; // 0 = far/small, 1 = mid, 2 = near/larger
      const leftPct = (lanes[i % lanes.length] + ((i * 5) % 9) - 4);
      const dur = depthTier === 2 ? 15 + (i % 4) * 2 : depthTier === 1 ? 19 + (i % 4) * 2.2 : 24 + (i % 4) * 2.5;
      const delay = -((i * (dur / totalCards)) * 1.15).toFixed(2);
      const sway = (i % 2 === 0 ? 1 : -1) * (24 + (i % 4) * 12);
      const rotStart = (i % 2 === 0 ? -1 : 1) * (5 + (i % 4) * 3);
      const rotEnd = -rotStart * 1.15;
      const scale = depthTier === 2 ? 1.04 : depthTier === 1 ? 0.88 : 0.72;
      const opacity = depthTier === 2 ? 0.95 : depthTier === 1 ? 0.82 : 0.65;

      html += `
        <div
          class="flying-photo-card tier-${depthTier}"
          style="
            left: ${Math.max(3, Math.min(84, leftPct))}%;
            --dur: ${dur}s;
            --delay: ${delay}s;
            --sway: ${sway}px;
            --rot-a: ${rotStart}deg;
            --rot-b: ${rotEnd}deg;
            --card-scale: ${scale};
            --card-op: ${opacity};
          "
        >
          <div class="flying-photo-frame">
            <img src="${encodeURI(item.src)}" alt="" loading="eager" />
          </div>
        </div>
      `;
    }

    closingPhotosField.innerHTML = html;
  }

  if (funFactCelenganBtn) {
    funFactCelenganBtn.addEventListener("click", () => {
      refreshCelenganUI();
      celenganModal.hidden = false;
    });
  }

  // ========================================================================
  // CHAPTER 01: MINI SLOT MACHINE + REWARD POPUP + CELENGAN VAULT
  // ========================================================================
  const MAX_SPINS = 3;
  let spinsLeft = MAX_SPINS;
  let isSpinning = false;
  let wonCount = 0;
  let pendingPopupVoucher = null;
  const collectedVouchers = [];

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  const prizeQueue = shuffleArray(CFG.vouchers).slice(0, MAX_SPINS);

  function renderVoucherVisual(voucher, isReel = false) {
    if (voucher && voucher.image) {
      const cls = isReel ? ' class="reel-thumb"' : "";
      return `<img${cls} src="${encodeURI(voucher.image)}" alt="${escapeHtml(voucher.id || "voucher")}" />`;
    }
    return voucher ? voucher.icon : "🎁";
  }

  function initSlotReelDefaults() {
    reels.forEach((reelEl, idx) => {
      const strip = reelEl.querySelector(".reel-strip");
      if (!strip) return;
      const ordered = CFG.vouchers.map((_, j) => CFG.vouchers[(j + idx) % CFG.vouchers.length]);
      strip.innerHTML = ordered.map((v) => `<span>${renderVoucherVisual(v, true)}</span>`).join("");
    });
  }

  function buildReelStrip(reelEl, winningPrize) {
    const strip = reelEl.querySelector(".reel-strip");
    const cycles = 14;
    const items = [];
    for (let i = 0; i < cycles; i++) {
      items.push(CFG.vouchers[Math.floor(Math.random() * CFG.vouchers.length)]);
    }
    items.push(winningPrize);

    strip.innerHTML = items.map((v) => `<span>${renderVoucherVisual(v, true)}</span>`).join("");
    strip.style.transition = "none";
    strip.style.transform = "translateY(0px)";
    return items.length - 1;
  }

  function createTicketMarkup(prize, number, ticketId) {
    const serial = `#1412-0${number}`;
    return `
      <div class="voucher-ticket" id="${ticketId}">
        <div class="ticket-main">
          <div class="ticket-top-row">
            <span class="ticket-tag">BIRTHDAY GIFT PASS</span>
            <span class="ticket-serial">${serial}</span>
          </div>
          <div class="ticket-body-row">
            <div class="ticket-icon-box">${renderVoucherVisual(prize, false)}</div>
            <h4 class="ticket-title">${escapeHtml(prize.text)}</h4>
          </div>
          <div class="ticket-meta">
            <span>Untuk: <strong>${escapeHtml(CFG.recipientName)}</strong></span>
            <span>Edisi: <strong>${escapeHtml(CFG.birthdayDate)}</strong></span>
          </div>
        </div>
        <div class="ticket-stub">
          <span class="valid-stamp">VALID</span>
          <span class="stub-date">14 DES</span>
        </div>
      </div>
    `;
  }

  async function downloadTicketAsPng(ticketId, number, btnEl) {
    const ticketEl = document.getElementById(ticketId);
    if (!ticketEl) return;
    if (typeof window.html2canvas !== "function") {
      alert("Library download belum siap. Pastikan koneksi internet aktif ya!");
      return;
    }

    const originalText = btnEl.textContent;
    btnEl.disabled = true;
    btnEl.textContent = "⏳ Menyiapkan PNG...";

    try {
      const canvas = await window.html2canvas(ticketEl, {
        scale: 2.5,
        backgroundColor: null,
        useCORS: true,
        logging: false,
      });

      const link = document.createElement("a");
      link.download = `voucher-luna-${number}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();

      btnEl.textContent = "✅ Berhasil di-download!";
      setTimeout(() => {
        btnEl.textContent = originalText;
        btnEl.disabled = false;
      }, 1700);
    } catch (err) {
      btnEl.textContent = "❌ Gagal, coba lagi";
      btnEl.disabled = false;
    }
  }

  function showRewardPopup(prize, number) {
    pendingPopupVoucher = { prize, number };
    popupRewardTitle.textContent = `Hadiah #${number} Didapat! ✨`;
    popupTicketMount.innerHTML = createTicketMarkup(prize, number, "popupVoucherTicket");
    popupSaveContinueBtn.textContent =
      number < MAX_SPINS
        ? "🐷 Simpan ke Celengan & Lanjut Spin →"
        : "🐷 Simpan ke Celengan & Selesai →";
    voucherPopupModal.hidden = false;
  }

  popupDownloadBtn.addEventListener("click", () => {
    if (!pendingPopupVoucher) return;
    downloadTicketAsPng(
      "popupVoucherTicket",
      pendingPopupVoucher.number,
      popupDownloadBtn
    );
  });

  popupSaveContinueBtn.addEventListener("click", () => {
    if (pendingPopupVoucher) {
      collectedVouchers.push(pendingPopupVoucher);
      pendingPopupVoucher = null;
      refreshCelenganUI();
    }
    voucherPopupModal.hidden = true;

    // Bounce celengan pill
    openCelenganBtn.classList.remove("is-bouncing");
    void openCelenganBtn.offsetWidth;
    openCelenganBtn.classList.add("is-bouncing");

    if (spinsLeft > 0) {
      spinBtn.disabled = false;
      spinBtnLabel.textContent = `SPIN HADIAH (${spinsLeft} lagi)`;
    } else {
      spinBtn.disabled = true;
      spinBtnLabel.textContent = "SEMUA HADIAH TERKUMPUL 🎉";
      slotMessage.textContent =
        "3/3 voucher sudah tersimpan di Celengan! Yuk lanjut ke chapter berikutnya ✨";
      goToWrappedBtn.disabled = false;
      goToWrappedBtn.textContent = "Lanjut ke Chapter Berikutnya →";
    }
  });

  function refreshCelenganUI() {
    celenganCount.textContent = String(collectedVouchers.length);
    if (collectedVouchers.length < MAX_SPINS) {
      goToWrappedBtn.textContent = `Selesaikan 3 Spin Dulu (${collectedVouchers.length}/3) 🔒`;
    }

    if (collectedVouchers.length === 0) {
      celenganList.innerHTML =
        '<p class="celengan-empty">Celengan masih kosong. Putar mesin slot dulu yuk! 🎰</p>';
      return;
    }

    celenganList.innerHTML = collectedVouchers
      .map((item) => {
        const tId = `celengan-ticket-${item.number}`;
        return `
          <div class="celengan-item">
            ${createTicketMarkup(item.prize, item.number, tId)}
            <button
              type="button"
              class="download-voucher-btn"
              data-ticket-id="${tId}"
              data-num="${item.number}"
            >
              ⬇️ Download Voucher (.png)
            </button>
          </div>
        `;
      })
      .join("");
  }

  openCelenganBtn.addEventListener("click", () => {
    refreshCelenganUI();
    celenganModal.hidden = false;
  });

  finaleCelenganBtn.addEventListener("click", () => {
    refreshCelenganUI();
    celenganModal.hidden = false;
  });

  closeCelenganBtn.addEventListener("click", () => {
    celenganModal.hidden = true;
  });

  celenganModal.addEventListener("click", (e) => {
    if (e.target === celenganModal) celenganModal.hidden = true;
  });

  celenganList.addEventListener("click", (e) => {
    const btn = e.target.closest(".download-voucher-btn");
    if (!btn) return;
    downloadTicketAsPng(btn.dataset.ticketId, btn.dataset.num, btn);
  });

  function initCasinoLights() {
    const bulbPalette = [
      { col: "#ffe066", glow: "rgba(255, 224, 102, 0.92)" },
      { col: "#ff8fa3", glow: "rgba(255, 143, 163, 0.92)" },
      { col: "#74c0fc", glow: "rgba(116, 192, 252, 0.92)" },
      { col: "#8ce99a", glow: "rgba(140, 233, 154, 0.92)" },
    ];

    if (casinoFestoon) {
      const count = 16;
      let html = "";
      for (let i = 0; i < count; i++) {
        const b = bulbPalette[i % bulbPalette.length];
        const norm = (i / (count - 1)) * 2 - 1;
        const dip = Math.round((1 - norm * norm) * 14 + 4);
        html += `<span class="festoon-bulb" style="--bulb-color:${b.col};--bulb-glow:${b.glow};--dip:${dip}px;--delay:${(i % 3) * 0.35}s;"></span>`;
      }
      casinoFestoon.innerHTML = html;
    }

    if (casinoFloatIcons) {
      const icons = ["★", "♠", "♥", "♦", "♣", "✨", "🪙", "✦"];
      const cols = ["#ff8fa3", "#f6bd60", "#74c0fc", "#b8b8ff", "#ff758f"];
      let html = "";
      for (let i = 0; i < 18; i++) {
        const left = (i * 23 + 5) % 94;
        const dur = 8 + (i % 5) * 1.5;
        const delay = -((i * 1.3) % dur).toFixed(2);
        const sway = (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 10);
        const size = 14 + (i % 4) * 5;
        html += `<span class="casino-suit" style="left:${left}%;color:${cols[i % cols.length]};font-size:${size}px;--dur:${dur}s;--delay:${delay}s;--sway:${sway}px;--max-op:0.65;">${icons[i % icons.length]}</span>`;
      }
      casinoFloatIcons.innerHTML = html;
    }

    if (slotBulbBorder) {
      let bulbs = "";
      const addBulb = (xStyle, yStyle, idx) => {
        const b = bulbPalette[idx % bulbPalette.length];
        bulbs += `<span class="cabinet-bulb" style="${xStyle}${yStyle}--b-col:${b.col};--b-glow:${b.glow};--b-delay:${(idx % 4) * 0.22}s;"></span>`;
      };

      // Top & bottom edges (9 bulbs each)
      for (let i = 0; i < 9; i++) {
        const pct = 6 + i * 11;
        addBulb(`left:${pct}%;`, "top:-4px;", i);
        addBulb(`left:${pct}%;`, "bottom:-4px;", i + 2);
      }
      // Left & right edges (5 bulbs each)
      for (let i = 0; i < 5; i++) {
        const pct = 16 + i * 17;
        addBulb("left:-4px;", `top:${pct}%;`, i + 1);
        addBulb("right:-4px;", `top:${pct}%;`, i + 3);
      }
      slotBulbBorder.innerHTML = bulbs;
    }
  }

  function spinSlot() {
    if (isSpinning || spinsLeft <= 0) return;
    isSpinning = true;
    spinBtn.disabled = true;
    slotMessage.textContent = "Memutar gulungan hadiah... semoga hoki! ✨";

    if (slotCabinetWrap) {
      slotCabinetWrap.classList.add("lever-pulled", "is-hyped");
      setTimeout(() => slotCabinetWrap.classList.remove("lever-pulled"), 420);
    }

    const prize = prizeQueue[wonCount];
    wonCount++;
    spinsLeft--;
    spinCounterBadge.textContent = `Kesempatan tersisa: ${spinsLeft} / ${MAX_SPINS}`;

    const tickInterval = setInterval(playSlotTick, 95);
    const durations = [1050, 1480, 1920];

    reels.forEach((reelEl, idx) => {
      reelEl.classList.remove("is-locked");
      reelEl.classList.add("is-spinning");

      const finalIndex = buildReelStrip(reelEl, prize);
      const strip = reelEl.querySelector(".reel-strip");
      void strip.offsetHeight;

      strip.style.transition = `transform ${durations[idx]}ms cubic-bezier(0.14, 0.85, 0.25, 1)`;
      strip.style.transform = `translateY(-${finalIndex * 84}px)`;

      setTimeout(() => {
        reelEl.classList.remove("is-spinning");
        reelEl.classList.add("is-locked");
        playReelLockSound(idx);
      }, durations[idx]);
    });

    setTimeout(() => {
      clearInterval(tickInterval);
      playWinFanfare();
      slotMessage.textContent = `Yay! Kamu dapat: ${prize.text}`;
      isSpinning = false;
      if (slotCabinetWrap) slotCabinetWrap.classList.remove("is-hyped");
      showRewardPopup(prize, wonCount);
    }, durations[2] + 200);
  }

  spinBtn.addEventListener("click", spinSlot);
  if (slotLeverBtn) slotLeverBtn.addEventListener("click", spinSlot);

  // ========================================================================
  // CHAPTER 02: "7+7 WRAPPED" (CHROMA GRADIENT + VERTICAL SCROLL-DOWN)
  // ========================================================================
  const CHROMA_THEMES = [
    ["#b4f73d", "#29e5d1", "#ff5e54"], // Intro: Spotify Audio Twin aura
    ["#a6f750", "#38d9a9", "#ff7a59"],
    ["#3bf0d8", "#748ffc", "#ff6b8b"],
    ["#d8ff66", "#ff922b", "#f06595"],
    ["#8ce99a", "#22b8cf", "#845ef7"],
    ["#ff8787", "#ffd43b", "#69db7c"],
    ["#9775fa", "#3bc9db", "#f783ac"],
    ["#c8ff3d", "#20c997", "#ff6b6b"],
    // Songs (8-14)
    ["#b197fc", "#3bf0d8", "#ff6b5b"],
    ["#63e6be", "#4dabf7", "#ffd43b"],
    ["#ff8787", "#da77f2", "#74c0fc"],
    ["#c0eb75", "#20c997", "#ff8787"],
    ["#748ffc", "#3bc9db", "#f06595"],
    ["#ffd43b", "#ff6b6b", "#9775fa"],
    ["#3bf0d8", "#d8ff66", "#ff5d55"],
    // Outro
    ["#d8ff66", "#3bf0d8", "#ff6b8b"],
  ];

  const TWIN_EMBLEM_SVG = `
    <div class="twin-emblem" aria-hidden="true">
      <svg viewBox="0 0 84 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="ringA" x1="0" y1="0" x2="48" y2="48">
            <stop offset="0%" stop-color="#d8ff66" />
            <stop offset="100%" stop-color="#3bf0d8" />
          </linearGradient>
          <linearGradient id="ringB" x1="36" y1="0" x2="84" y2="48">
            <stop offset="0%" stop-color="#ff6b5b" />
            <stop offset="100%" stop-color="#9d6bff" />
          </linearGradient>
        </defs>
        <circle cx="30" cy="24" r="18" stroke="url(#ringA)" stroke-width="3.2" />
        <circle cx="54" cy="24" r="18" stroke="url(#ringB)" stroke-width="3.2" />
      </svg>
    </div>
  `;

  function buildChromaAuraHtml(c1, c2, c3, seed) {
    const palette = [c1, c2, c3, "#eef7a8"];
    let particles = "";
    for (let i = 0; i < 12; i++) {
      const color = palette[(i + seed) % palette.length];
      const left = ((i * 23 + seed * 11) % 92) + 4;
      const dur = 6.5 + ((i + seed) % 5) * 1.4;
      const delay = -(((i * 1.4 + seed) % dur)).toFixed(2);
      const sway = (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 12);

      if (i % 3 === 0) {
        const sym = i % 2 === 0 ? "✦" : "✧";
        const size = 11 + (i % 3) * 4;
        particles += `<span class="wrapped-particle is-spark" style="left:${left}%;color:${color};font-size:${size}px;--dur:${dur}s;--delay:${delay}s;--sway:${sway}px;--max-op:0.75;">${sym}</span>`;
      } else if (i % 3 === 1) {
        const size = 10 + (i % 3) * 5;
        particles += `<span class="wrapped-particle is-ring" style="left:${left}%;width:${size}px;height:${size}px;color:${color};--dur:${dur}s;--delay:${delay}s;--sway:${sway}px;--max-op:0.55;"></span>`;
      } else {
        const size = 5 + (i % 3) * 3;
        particles += `<span class="wrapped-particle" style="left:${left}%;width:${size}px;height:${size}px;background:${color};box-shadow:0 0 10px ${color};--dur:${dur}s;--delay:${delay}s;--sway:${sway}px;--max-op:0.7;"></span>`;
      }
    }

    return `
      <div class="chroma-aura" aria-hidden="true">
        <div class="chroma-blob c1"></div>
        <div class="chroma-blob c2"></div>
        <div class="chroma-blob c3"></div>
        <div class="chroma-blob c4"></div>
        ${particles}
      </div>
    `;
  }

  const PW_ART = {'storm': '<circle cx="60" cy="55" r="26" fill="#ffd36e"/><path d="M22 98q0-24 26-22q8-20 30-8q24-4 24 24z" fill="#fff" opacity=".94"/><path d="M58 100l-9 18h11l-7 18" stroke="#ff4d88" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>', 'sun': '<g stroke="#ffd36e" stroke-width="5" stroke-linecap="round"><path d="M60 12v14M60 124v14M12 75h14M94 75h14M26 31l10 10M84 109l10 10M94 31L84 41M26 119l10-10"/></g><circle cx="60" cy="75" r="31" fill="#ffd36e"/><path d="M48 70h.1M72 70h.1" stroke="#3c2f37" stroke-width="6" stroke-linecap="round"/><path d="M46 84q14 13 28 0" stroke="#3c2f37" stroke-width="4" fill="none" stroke-linecap="round"/>', 'ear': '<path d="M24 86V72a36 36 0 0 1 72 0v14" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="16" y="82" width="18" height="34" rx="9" fill="#ff4d88"/><rect x="86" y="82" width="18" height="34" rx="9" fill="#ff4d88"/><path d="M60 112c-16-11-23-20-14-29 6-5 11-2 14 4 3-6 8-9 14-4 9 9 2 18-14 29z" fill="#ff9aa2"/>', 'dream': '<path d="M14 130h28v-24h28v-24h28v-24h10" stroke="#fff" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M96 24l6 13 14 2-10 10 3 14-13-7-13 7 3-14-10-10 14-2z" fill="#ffd36e"/>'};

  const INFINITY_ROSE_SVG = `
    <div class="scrapbook-infinity-icon" aria-hidden="true">
      <svg viewBox="0 0 92 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="roseLoopA" x1="0" y1="0" x2="54" y2="44">
            <stop offset="0%" stop-color="#fbcfe8" />
            <stop offset="55%" stop-color="#ec4899" />
            <stop offset="100%" stop-color="#fbbf24" />
          </linearGradient>
          <linearGradient id="roseLoopB" x1="38" y1="0" x2="92" y2="44">
            <stop offset="0%" stop-color="#f9a8d4" />
            <stop offset="60%" stop-color="#f43f5e" />
            <stop offset="100%" stop-color="#e9d5ff" />
          </linearGradient>
        </defs>
        <circle cx="31" cy="22" r="16" stroke="url(#roseLoopA)" stroke-width="3.2" />
        <circle cx="61" cy="22" r="16" stroke="url(#roseLoopB)" stroke-width="3.2" />
      </svg>
    </div>
  `;

  function buildWrappedSlides() {
    const slidesHtml = [];

    // 0: SCATTERED POLAROID SCRAPBOOK INTRO SLIDE
    const photos = Array.isArray(CFG.scrapbookPhotos) ? CFG.scrapbookPhotos : [];
    const polaroidsHtml = photos
      .map((item, idx) => {
        const tapeHtml = item.tape !== false ? '<span class="polaroid-tape"></span>' : "";
        const stickerHtml = item.sticker
          ? `<span class="polaroid-sticker">${escapeHtml(item.sticker)}</span>`
          : "";
        return `
          <div
            class="polaroid-card"
            data-polaroid-idx="${idx}"
            style="--rot:${item.rotate ?? 0}deg;"
            tabindex="0"
          >
            ${tapeHtml}
            <div class="polaroid-photo">
              <img src="${encodeURI(item.src)}" alt="${escapeHtml(item.caption || `Memory ${idx + 1}`)}" loading="eager" />
            </div>
            <p class="polaroid-caption">${escapeHtml(item.caption || "")}</p>
            ${stickerHtml}
          </div>
        `;
      })
      .join("");

    slidesHtml.push(`
      <article class="wrapped-slide is-scrapbook-slide" data-slide-idx="0" data-hud="INTRO" style="--c1:${CHROMA_THEMES[0][0]};--c2:${CHROMA_THEMES[0][1]};--c3:${CHROMA_THEMES[0][2]}">
        ${buildChromaAuraHtml(CHROMA_THEMES[0][0], CHROMA_THEMES[0][1], CHROMA_THEMES[0][2], 0)}
        <div class="scrapbook-inner">
          <div class="scrapbook-header">
            ${INFINITY_ROSE_SVG}
            <h2 class="scrapbook-headline">20 years, a thousand versions of Luna.</h2>
            <p class="scrapbook-subtitle">A random archive of moments that are impossible not to replay.</p>
          </div>

          <div class="polaroid-collage" id="polaroidCollage">
            ${polaroidsHtml}
          </div>

          <div class="scrapbook-scroll-hint">
            <span>Scroll to explore</span>
            <span>↓</span>
          </div>
        </div>
      </article>
    `);

    // 1..4: PERSONALITIES (SUPPORTS PHOTO OR SVG FALLBACK)
    CFG.personalities.forEach((p, i) => {
      const idx = i + 1;
      const [c1, c2, c3] = CHROMA_THEMES[idx];
      const visualHtml = p.image
        ? `<img class="pw-photo" src="${encodeURI(p.image)}" alt="${escapeHtml(p.name)}" />`
        : `<svg viewBox="0 0 120 150" aria-hidden="true">${PW_ART[p.art] || ""}</svg>`;
      slidesHtml.push(`
        <article class="wrapped-slide" data-slide-idx="${idx}" data-hud="${idx} / 5" style="--c1:${c1};--c2:${c2};--c3:${c3}">
          ${buildChromaAuraHtml(c1, c2, c3, idx)}
          <div class="wrapped-inner"><div class="pw-wrap">
            <p class="pw-top">Luna, umur 20:</p>
            <div class="pw-frame">${visualHtml}</div>
            <h2 class="pw-name">${escapeHtml(p.name)}</h2>
            <p class="pw-desc">${escapeHtml(p.desc)}</p>
          </div></div>
        </article>`);
    });

    // 5: TOP 5 SONGS PLAYLIST (SPOTIFY WRAPPED + ITUNES API)
    {
      const songs = Array.isArray(CFG.topSongs) ? CFG.topSongs : [];
      const [c1, c2, c3] = CHROMA_THEMES[5];
      const rowsHtml = songs
        .map((song, idx) => {
          const query = encodeURIComponent(`${song.title} ${song.artist}`);
          const sp = song.spotifyUrl || `https://open.spotify.com/search/${query}`;
          const yt = song.youtubeUrl || `https://www.youtube.com/results?search_query=${query}`;
          return `
            <div class="top-song-row" id="topSongRow-${idx}" data-song-idx="${idx}">
              <span class="song-rank">${song.id || idx + 1}</span>
              <div class="song-thumb" id="songThumb-${idx}">🎵</div>
              <div class="song-meta-col">
                <h3 class="song-row-title">${escapeHtml(song.title)}</h3>
                <p class="song-row-artist">${escapeHtml(song.artist)}</p>
                <p class="song-row-quote">“${escapeHtml(song.quote)}”</p>
              </div>
              <div class="song-row-actions">
                <button
                  type="button"
                  class="song-play-btn preview-play-btn"
                  data-song-idx="${idx}"
                  id="previewBtn-${idx}"
                  aria-label="Putar preview ${escapeHtml(song.title)}"
                >▶</button>
                <div class="song-mini-links">
                  <a class="mini-ext-pill" href="${sp}" target="_blank" rel="noopener noreferrer">Spotify ↗</a>
                  <a class="mini-ext-pill" href="${yt}" target="_blank" rel="noopener noreferrer">YT ↗</a>
                </div>
              </div>
            </div>
          `;
        })
        .join("");

      slidesHtml.push(`
        <article class="wrapped-slide is-songs-slide" data-slide-idx="5" data-hud="5 / 5" style="--c1:${c1};--c2:${c2};--c3:${c3}">
          ${buildChromaAuraHtml(c1, c2, c3, 5)}
          <div class="top-songs-wrap">
            <div class="songs-wrapped-header">
              <span class="songs-accent-line"></span>
              <span class="songs-wrapped-badge">Songs That Remind Me of You</span>
              <span class="songs-accent-line right"></span>
            </div>

            <div class="top-songs-card">
              ${rowsHtml}
            </div>

            <button type="button" class="songs-next-cta" id="songsNextSlideBtn">
              Lanjut →
            </button>
          </div>
        </article>
      `);
    }

    // 15: OUTRO -> GRAND FINALE BUTTON
    const [oc1, oc2, oc3] = CHROMA_THEMES[6] || CHROMA_THEMES[CHROMA_THEMES.length - 1];
    slidesHtml.push(`
      <article class="wrapped-slide" data-slide-idx="6" data-hud="SELESAI" style="--c1:${oc1};--c2:${oc2};--c3:${oc3}">
        ${buildChromaAuraHtml(oc1, oc2, oc3, 15)}
        <div class="wrapped-inner">
          <div>
            ${TWIN_EMBLEM_SVG}
            <p class="wrapped-eyebrow">AKHIR DARI 7+7 WRAPPED</p>
            <h2 class="wrapped-intro-big">Satu bagian lagi<br/>sebelum selesai.</h2>
            <div class="wrapped-stat-grid">
              <div>
                <span class="w-stat-label">Hal Kecil</span>
                <span class="w-stat-value">7 / 7 Selesai</span>
              </div>
              <div>
                <span class="w-stat-label">Lagu Pilihan</span>
                <span class="w-stat-value">7 / 7 Selesai</span>
              </div>
            </div>
          </div>

          <button type="button" id="goToFinaleBtn" class="wrapped-finale-cta">
            Buka Halaman Selanjutnya →
          </button>

          <div class="wrapped-bottom-visual">
            <div class="chroma-orb"></div>
            <div class="wrapped-brand-row">
              <span class="wrapped-brand-badge">L</span>
              <span>CHAPTER BERIKUTNYA</span>
            </div>
          </div>
        </div>
      </article>
    `);

    wrappedScrollContainer.innerHTML = slidesHtml.join("");

    // Side Dots
    const total = slidesHtml.length;
    wrappedSideDots.innerHTML = Array.from({ length: total })
      .map(
        (_, idx) =>
          `<button type="button" class="w-side-dot" data-target-slide="${idx}" aria-label="Slide ${idx + 1}"></button>`
      )
      .join("");

    initWrappedObservers();
    loadTopSongsFromItunes();
  }

  // ========================================================================
  // ITUNES SEARCH API HELPER (600x600 ARTWORK + 30S AUDIO PREVIEW)
  // ========================================================================
  const itunesTrackCache = {};

  async function fetchItunesTrackData(query) {
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=song&limit=1`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`iTunes HTTP ${res.status}`);
    const data = await res.json();
    const item = data && Array.isArray(data.results) ? data.results[0] : null;
    if (!item) return null;

    const coverUrl = item.artworkUrl100
      ? item.artworkUrl100.replace("100x100bb", "600x600bb")
      : "";
    return {
      coverUrl,
      previewUrl: item.previewUrl || "",
    };
  }

  function loadTopSongsFromItunes() {
    const songs = Array.isArray(CFG.topSongs) ? CFG.topSongs : [];
    songs.forEach(async (song, idx) => {
      try {
        const info = await fetchItunesTrackData(song.itunesQuery || `${song.title} ${song.artist}`);
        if (!info) return;
        itunesTrackCache[idx] = info;

        if (info.coverUrl) {
          const thumbEl = document.getElementById(`songThumb-${idx}`);
          if (thumbEl) {
            const img = document.createElement("img");
            img.src = info.coverUrl;
            img.alt = `${song.title} cover`;
            img.onerror = () => {
              thumbEl.textContent = "🎵";
            };
            thumbEl.innerHTML = "";
            thumbEl.appendChild(img);
          }
        }
      } catch (err) {
        // Offline / blocked fallback keeps 🎵 icon + Web Audio chord preview
      }
    });
  }

  function setActiveWrappedSlide(idx) {
    const slides = wrappedScrollContainer.querySelectorAll(".wrapped-slide");
    const dots = wrappedSideDots.querySelectorAll(".w-side-dot");

    slides.forEach((s, i) => {
      if (i === idx) {
        s.classList.add("is-in-view");
        wrappedHudCounter.textContent = s.dataset.hud || "";
      }
    });

    dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
  }

  let activeWrappedIndex = 0;
  function initWrappedObservers() {
    const slides = wrappedScrollContainer.querySelectorAll(".wrapped-slide");

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const idx = Number(entry.target.dataset.slideIdx);
              if (idx !== activeWrappedIndex) {
                stopSongPreview();
                activeWrappedIndex = idx;
              }
              setActiveWrappedSlide(idx);
            }
          });
        },
        { root: wrappedScrollContainer, threshold: 0.55 }
      );
      slides.forEach((s) => obs.observe(s));
    } else {
      slides.forEach((s) => s.classList.add("is-in-view"));
    }

    wrappedSideDots.addEventListener("click", (e) => {
      const dot = e.target.closest(".w-side-dot");
      if (!dot) return;
      const targetIdx = Number(dot.dataset.targetSlide);
      const targetEl = slides[targetIdx];
      if (targetEl) targetEl.scrollIntoView({ behavior: "smooth" });
    });

    wrappedScrollContainer.addEventListener("click", (e) => {
      const polaroid = e.target.closest(".polaroid-card");
      if (polaroid) {
        const wasFocused = polaroid.classList.contains("is-focused");
        wrappedScrollContainer
          .querySelectorAll(".polaroid-card.is-focused")
          .forEach((c) => c.classList.remove("is-focused"));
        if (!wasFocused) polaroid.classList.add("is-focused");
        return;
      }

      const playBtn = e.target.closest(".preview-play-btn");
      if (playBtn) {
        const songIdx = Number(playBtn.dataset.songIdx);
        toggleSongPreview(songIdx, playBtn);
        return;
      }

      if (e.target.closest("#songsNextSlideBtn")) {
        const outroSlide = slides[slides.length - 1];
        if (outroSlide) outroSlide.scrollIntoView({ behavior: "smooth" });
        return;
      }

      if (e.target.closest("#goToFinaleBtn")) {
        navigateWithLoveLoader(
          "finale",
          "Sebentar ya...",
          "Membuka halaman selanjutnya ✨",
          () => launchPastelConfetti(135)
        );
      }
    });
  }

  // ========================================================================
  // SONG PREVIEW AUDIO PLAYER (ITUNES 30S PREVIEW + AUTO-BACKSOUND-PAUSE)
  // ========================================================================
  let previewPlaying = false;
  let activePreviewBtn = null;
  let activePreviewRow = null;
  let fallbackPreviewTimer = null;
  let previewProgressTimer = null;
  let previewProgressVal = 0;

  const SONG_CHORDS = [
    [261.63, 329.63, 392.0, 493.88],
    [293.66, 349.23, 440.0, 523.25],
    [329.63, 392.0, 493.88, 587.33],
    [349.23, 440.0, 523.25, 659.25],
    [392.0, 493.88, 587.33, 698.46],
  ];

  function stopSongPreview() {
    if (!previewPlaying) return;
    previewPlaying = false;

    if (!previewAudio.paused) {
      previewAudio.pause();
      previewAudio.currentTime = 0;
    }
    if (fallbackPreviewTimer) {
      clearInterval(fallbackPreviewTimer);
      fallbackPreviewTimer = null;
    }
    if (previewProgressTimer) {
      clearInterval(previewProgressTimer);
      previewProgressTimer = null;
    }

    if (activePreviewBtn) {
      activePreviewBtn.innerHTML = "▶";
      activePreviewBtn = null;
    }
    if (activePreviewRow) {
      activePreviewRow.classList.remove("is-playing");
      activePreviewRow = null;
    }
    resumeBacksoundAfterPreview();
  }

  function startFallbackSongPreview(songIdx, btnEl) {
    const chord = SONG_CHORDS[songIdx % SONG_CHORDS.length];
    let step = 0;
    previewProgressVal = 0;

    playSoftTone(chord[0], 0.6, 0.06, "triangle");
    fallbackPreviewTimer = setInterval(() => {
      if (!previewPlaying) return;
      step++;
      playSoftTone(chord[step % chord.length], 0.55, 0.055, "triangle");
    }, 450);

    previewProgressTimer = setInterval(() => {
      previewProgressVal += 2;
      if (previewProgressVal >= 100) {
        stopSongPreview();
      }
    }, 240);

    btnEl.innerHTML = "⏸";
  }

  function toggleSongPreview(songIdx, btnEl) {
    const songs = Array.isArray(CFG.topSongs) ? CFG.topSongs : [];
    const song = songs[songIdx];
    const rowEl = document.getElementById(`topSongRow-${songIdx}`);
    if (!song || !btnEl) return;

    const wasSameBtn = previewPlaying && activePreviewBtn === btnEl;
    if (previewPlaying) stopSongPreview();
    if (wasSameBtn) return;

    getAudioContext();
    previewPlaying = true;
    activePreviewBtn = btnEl;
    activePreviewRow = rowEl;
    if (rowEl) rowEl.classList.add("is-playing");
    pauseBacksoundForPreview();
    btnEl.innerHTML = "⏸";

    const cached = itunesTrackCache[songIdx];
    const audioSource = (cached && cached.previewUrl) || song.audioFile || "";

    if (audioSource) {
      previewAudio.src = audioSource;
      previewAudio.currentTime = 0;
      previewAudio.volume = 0.8;

      const p = previewAudio.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          startFallbackSongPreview(songIdx, btnEl);
        });
      }
    } else {
      startFallbackSongPreview(songIdx, btnEl);
    }
  }

  previewAudio.addEventListener("ended", stopSongPreview);

  // ========================================================================
  // GRAND FINALE: INTIMATE MIDNIGHT SILK LEMBARAN & PASTEL CONFETTI
  // ========================================================================
  let currentSheetIndex = 0;

  function initSilkDust() {
    if (!silkDust) return;
    let html = "";
    for (let i = 0; i < 20; i++) {
      const left = (i * 23 + 7) % 94;
      const size = 2 + (i % 3) * 1.5;
      const dur = 12 + (i % 5) * 2.5;
      const delay = -((i * 1.9) % dur).toFixed(2);
      const sway = (i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 8);
      html += `<span class="silk-mote" style="left:${left}%;width:${size}px;height:${size}px;--dur:${dur}s;--delay:${delay}s;--sway:${sway}px;--max-op:0.5;"></span>`;
    }
    silkDust.innerHTML = html;
  }

  function formatPoeticInline(rawText) {
    const trimmed = String(rawText).trim();
    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
      return escapeHtml(rawText);
    }
    const safe = escapeHtml(rawText);
    return safe
      .replace(/(^|\s)_([^_\n]+?)_(?=$|\s|[.,!?])/g, '$1<span class="poetic-underline">$2</span>')
      .replace(/\*([^*\n]+?)\*/g, '<span class="poetic-italic">$1</span>');
  }

  function getFinaleSheets() {
    if (Array.isArray(CFG.grandFinale.sheets) && CFG.grandFinale.sheets.length > 0) {
      return CFG.grandFinale.sheets;
    }
    return [{ lines: [{ text: CFG.grandFinale.message || "", align: "left" }] }];
  }

  function renderLembaranSheet(sheetIdx, direction = "none") {
    const sheets = getFinaleSheets();
    currentSheetIndex = Math.max(0, Math.min(sheets.length - 1, sheetIdx));
    const sheet = sheets[currentSheetIndex];
    const isFirst = currentSheetIndex === 0;
    const isLast = currentSheetIndex === sheets.length - 1;

    if (direction !== "none" && letterCard) {
      letterCard.classList.remove("is-flipping-next", "is-flipping-prev");
      void letterCard.offsetWidth;
      letterCard.classList.add(
        direction === "next" ? "is-flipping-next" : "is-flipping-prev"
      );
    }

    const totalPad = String(sheets.length).padStart(2, "0");
    const currPad = String(currentSheetIndex + 1).padStart(2, "0");
    if (lembaranCount) lembaranCount.textContent = `Lembaran ${currPad} / ${totalPad}`;

    if (letterGreeting) {
      letterGreeting.style.display = isFirst ? "block" : "none";
      letterGreeting.textContent = CFG.grandFinale.greeting;
    }

    const lines = Array.isArray(sheet.lines)
      ? sheet.lines
      : [{ text: String(sheet.text || ""), align: "left" }];

    letterBody.innerHTML = lines
      .map((lineObj, i) => {
        const alignClass = `align-${lineObj.align || "left"}`;
        const delay = (0.08 + i * 0.09).toFixed(2);
        return `<p class="sheet-line ${alignClass}" style="--line-delay:${delay}s;">${formatPoeticInline(lineObj.text || "")}</p>`;
      })
      .join("");

    if (letterSignature) {
      letterSignature.textContent = isLast ? CFG.grandFinale.signature : "";
      letterSignature.style.visibility = isLast ? "visible" : "hidden";
    }

    if (prevSheetBtn) prevSheetBtn.disabled = isFirst;
    if (nextSheetBtn) nextSheetBtn.disabled = isLast;

    if (lembaranDots) {
      lembaranDots.innerHTML = sheets
        .map(
          (_, i) =>
            `<button type="button" class="lembaran-dot ${i === currentSheetIndex ? "is-active" : ""}" data-sheet="${i}" aria-label="Lembaran ${i + 1}"></button>`
        )
        .join("");
    }
  }

  function populateFinale() {
    initSilkDust();
    renderLembaranSheet(0, "none");
    populateFunFact();
  }

  function populateFunFact() {
    const ff = CFG.funFactChapter || {
      badge: "FUN FACT • BEHIND THE SCENES",
      title: "Sedikit Cerita di Balik Web Ini 🛠️",
      paragraphs: [
        "Gue ngerjain ini itu selama seminggu terakhir ini, gimana menurut kamu? Semoga hasilnya oke yaaa HAHAHA.",
        "Gue gatau lu udah pernah dapet kayak gini apa ngga, tapi gue harap ini jadi experience baru buat lu (semoga kwkw).",
        "Dan semoga apa yang udah gue lakuin sebelum ini juga dapet kesan baik ya buat lu.",
      ],
    };
    const badgeEl = document.getElementById("funFactBadge");
    const titleEl = document.getElementById("funFactTitle");
    const bodyEl = document.getElementById("funFactBody");
    if (badgeEl && ff.badge) badgeEl.textContent = ff.badge;
    if (titleEl && ff.title) titleEl.textContent = ff.title;
    if (bodyEl && Array.isArray(ff.paragraphs)) {
      bodyEl.innerHTML = ff.paragraphs
        .map((p) => `<p class="funfact-para">${escapeHtml(p)}</p>`)
        .join("");
    }
  }

  if (prevSheetBtn) {
    prevSheetBtn.addEventListener("click", () => {
      if (currentSheetIndex > 0) renderLembaranSheet(currentSheetIndex - 1, "prev");
    });
  }

  if (nextSheetBtn) {
    nextSheetBtn.addEventListener("click", () => {
      const sheets = getFinaleSheets();
      if (currentSheetIndex < sheets.length - 1) {
        renderLembaranSheet(currentSheetIndex + 1, "next");
      }
    });
  }

  if (lembaranDots) {
    lembaranDots.addEventListener("click", (e) => {
      const dot = e.target.closest(".lembaran-dot");
      if (!dot) return;
      const idx = Number(dot.dataset.sheet);
      if (idx !== currentSheetIndex) {
        renderLembaranSheet(idx, idx > currentSheetIndex ? "next" : "prev");
      }
    });
  }

  if (letterCard) {
    let sheetTouchX = 0;
    letterCard.addEventListener(
      "touchstart",
      (e) => {
        sheetTouchX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    letterCard.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].clientX - sheetTouchX;
        const sheets = getFinaleSheets();
        if (dx < -45 && currentSheetIndex < sheets.length - 1) {
          renderLembaranSheet(currentSheetIndex + 1, "next");
        } else if (dx > 45 && currentSheetIndex > 0) {
          renderLembaranSheet(currentSheetIndex - 1, "prev");
        }
      },
      { passive: true }
    );
  }

  const confettiParticles = [];
  let confettiAnimId = null;

  function resizeConfettiCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeConfettiCanvas);
  resizeConfettiCanvas();

  function launchPastelConfetti(count = 115) {
    const pastelColors = [
      "#ffd6e0",
      "#ff9aa2",
      "#cfe8ff",
      "#fff3b0",
      "#e2cfea",
      "#ffb7b2",
    ];
    for (let i = 0; i < count; i++) {
      confettiParticles.push({
        x: Math.random() * confettiCanvas.width,
        y: -20 - Math.random() * 140,
        w: 7 + Math.random() * 6,
        h: 10 + Math.random() * 8,
        vx: (Math.random() - 0.5) * 2.6,
        vy: 1.9 + Math.random() * 2.6,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.12,
        color: pastelColors[i % pastelColors.length],
        alpha: 0.92,
      });
    }
    if (!confettiAnimId) animateConfetti();
  }

  function animateConfetti() {
    const ctx = confettiCanvas.getContext("2d");
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    for (let i = confettiParticles.length - 1; i >= 0; i--) {
      const p = confettiParticles[i];
      p.x += p.vx + Math.sin(p.y * 0.02) * 0.45;
      p.y += p.vy;
      p.rot += p.vRot;

      if (p.y > confettiCanvas.height + 30) {
        confettiParticles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }

    if (confettiParticles.length > 0) {
      confettiAnimId = requestAnimationFrame(animateConfetti);
    } else {
      confettiAnimId = null;
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  replayConfettiBtn.addEventListener("click", () => launchPastelConfetti(120));

  // ========================================================================
  // UTILS & INIT
  // ========================================================================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  initFloatingDecor();
  initInteractiveBackground();
  initCasinoLights();
  initSlotReelDefaults();
  buildWrappedSlides();
  populateFinale();
  initClosingFlyingPhotos();
  refreshCelenganUI();
})();

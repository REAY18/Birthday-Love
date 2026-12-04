document.addEventListener("DOMContentLoaded", () => {
  const SECRET_PASSCODE = "2012";

  const state = {
    videos: [
      {
        title: "វីដេអូចម្រៀងទី ១ 💖",
        subtitle: "វីដេអូផ្ទាល់ពី PC",
        type: "mp4",
        url: "1.mp4",
      },
      {
        title: "វីដេអូចម្រៀងទី ២ 💕",
        subtitle: "វីដេអូផ្ទាល់ពី PC",
        type: "mp4",
        url: "2.mp4",
      },
    ],
    activeVideoIndex: 0,
    album: [
      {
        url: "a.jpg",
        caption: "ច្រមុះឡើងស្រួចCuteម៉ង សមនឹងផ្ពាល់បងដល់ហើយ 💕",
      },
      {
        url: "d1.jpg",
        caption: "ស្រលាញ់រូបនឹងខ្លាំង ផ្កាឈូករបស់បង🪷✨",
      },
      {
        url: "b.jpg",
        caption: "អនុស្សាវរីយ៍មិនអាចបំភ្លេចបាន 🥰",
      },
      {
        url: "c.jpg",
        caption: "ស្នាមញញឹមដ៏ស្រស់ស្អាតរបស់អូនKiww 🥰",
      },
      {
        url: "e.jpg",
        caption: "រីករាយថ្ងៃកំណើតណាម្ចាស់ចិត្ត 🎂",
      },
      {
        url: "f.jpg",
        caption: "នៅតែនឹកសម្លេងគួរអោយស្រលាញ់របស់កូនម៉ាក់រហូត🎂",
      },
    ],
  };

  // Stages & Navigation
  const stageArrow = document.getElementById("stageArrow");
  const stageIntro = document.getElementById("stageIntro");
  const stagePasscode = document.getElementById("stagePasscode");
  const stageMain = document.getElementById("stageMain");

  // Interactive Archery Elements
  const archeryInteractiveBox = document.getElementById(
    "archeryInteractiveBox",
  );
  const pullPrompt = document.getElementById("pullPrompt");
  const bowSvg = document.getElementById("bowSvg");
  const bowString = document.getElementById("bowString");
  const arrowGroup = document.getElementById("arrowGroup");
  const targetHeart = document.getElementById("targetHeart");
  const powerMeterFill = document.getElementById("powerMeterFill");
  const arrowHeartsBurst = document.getElementById("arrowHeartsBurst");
  const arrowRevealBox = document.getElementById("arrowRevealBox");
  const replayArrowBtn = document.getElementById("replayArrowBtn");
  const burstFireworksBtn = document.getElementById("burstFireworksBtn");
  const continueFromArrowBtn = document.getElementById("continueFromArrowBtn");
  const introCelebrationCake = document.getElementById("introCelebrationCake");

  // Romantic Music Elements
  const musicToggleBtn = document.getElementById("musicToggleBtn");
  const musicAudio = document.getElementById("customRomanticAudio");
  const musicSource = document.getElementById("customRomanticSource");
  const musicVolume = document.getElementById("musicVolume");
  const musicPickBtn = document.getElementById("musicPickBtn");
  const musicFileInput = document.getElementById("musicFileInput");
  let audioCtx = null;
  let musicInterval = null;
  let isRomanticMusicOn = true;
  let useSynth = false; // ប្រើភ្លេងសំយោគ បើរក File romantic.mp3 មិនឃើញ
  let musicLevel = 0.22; // សម្លេងខ្សោយស្រទន់ (០ - ១)

  // Passcode Elements
  const keypadBox = document.querySelector(".keypad-box");
  const pinDots = document.querySelectorAll(".pin-dot");
  const passcodeHint = document.getElementById("passcodeHint");
  const keyButtons = document.querySelectorAll(".key-btn");

  // Main Tabs
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  // Wish Elements
  const cakeBox = document.getElementById("cakeBox");
  const candleFlame = document.getElementById("candleFlame");
  const candleStatus = document.getElementById("candleStatus");
  const loveBurstBtn = document.getElementById("loveBurstBtn");

  // Music Video Elements
  const musicVideoPlayer = document.getElementById("musicVideoPlayer");
  const musicVideoSource = document.getElementById("musicVideoSource");
  const youtubePlayer = document.getElementById("youtubePlayer");
  const vinylBadge = document.getElementById("vinylBadge");
  const songTitleDisplay = document.getElementById("songTitleDisplay");
  const songSubtitleDisplay = document.getElementById("songSubtitleDisplay");
  const videoPlaylist = document.getElementById("videoPlaylist");

  // Album & Lightbox
  const albumGrid = document.getElementById("albumGrid");
  const addAlbumPhotoInput = document.getElementById("addAlbumPhotoInput");
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeLightboxBtn = document.getElementById("closeLightboxBtn");

  function showStage(targetStage) {
    [stageArrow, stageIntro, stagePasscode, stageMain].forEach((s) =>
      s.classList.remove("active"),
    );
    targetStage.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ១. ភ្លេង Romantic (File ផ្ទាល់ + សម្លេងខ្សោយ + Fallback ភ្លេងសំយោគ)
  const romanticNotes = [
    523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 698.46, 493.88,
    587.33, 783.99, 587.33, 523.25, 659.25, 783.99, 1046.5,
  ];
  let noteStep = 0;
  musicAudio.volume = musicLevel;

  function playSoftNote(freq) {
    if (!isRomanticMusicOn || !useSynth) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, musicLevel * 0.2), now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 1.0);
  }

  function stopMusic() {
    clearInterval(musicInterval);
    musicInterval = null;
    musicAudio.pause();
  }

  function startRomanticLoop() {
    if (!isRomanticMusicOn) return;
    if (useSynth) {
      if (musicInterval) return;
      musicInterval = setInterval(() => {
        playSoftNote(romanticNotes[noteStep % romanticNotes.length]);
        noteStep++;
      }, 520);
    } else {
      musicAudio.play().catch(() => {});
    }
  }

  function updateMusicButtonUI() {
    musicToggleBtn.textContent = isRomanticMusicOn
      ? "🎶 ភ្លេង Romantic: បើក"
      : "🔇 ភ្លេង Romantic: បិទ";
  }

  musicToggleBtn.addEventListener("click", () => {
    isRomanticMusicOn = !isRomanticMusicOn;
    updateMusicButtonUI();
    if (isRomanticMusicOn) startRomanticLoop();
    else stopMusic();
  });

  musicVolume.addEventListener("input", () => {
    musicLevel = Number(musicVolume.value) / 100;
    musicAudio.volume = musicLevel;
  });

  // ដាក់ភ្លេងផ្ទាល់ពីកុំព្យូទ័រ/ទូរស័ព្ទ
  musicPickBtn.addEventListener("click", () => musicFileInput.click());
  musicFileInput.addEventListener("change", () => {
    const file = musicFileInput.files && musicFileInput.files[0];
    if (!file) return;
    clearInterval(musicInterval);
    musicInterval = null;
    useSynth = false;
    musicAudio.src = URL.createObjectURL(file);
    musicAudio.volume = musicLevel;
    isRomanticMusicOn = true;
    updateMusicButtonUI();
    musicPickBtn.textContent = "📁 " + (file.name.length > 18 ? file.name.slice(0, 16) + "…" : file.name);
    musicAudio.play().catch(() => {});
  });

  // បើគ្មាន romantic.mp3 ក្នុង Folder → ប្រើភ្លេងសំយោគស្រាលៗជំនួស
  musicSource.addEventListener("error", () => {
    useSynth = true;
    startRomanticLoop();
  });

  // Browser តម្រូវឱ្យមានការចុចមុនសិន ទើបចាក់ភ្លេងបាន
  const unlockMusic = () => startRomanticLoop();
  document.addEventListener("pointerdown", unlockMusic, { once: true });
  document.addEventListener("keydown", unlockMusic, { once: true });

  // ពេលចាក់វីដេអូ ឱ្យភ្លេងផ្ទៃខាងក្រោយផ្អាកសិន រួចបន្តវិញពេលវីដេអូឈប់
  musicVideoPlayer.addEventListener("play", stopMusic);
  musicVideoPlayer.addEventListener("pause", startRomanticLoop);
  musicVideoPlayer.addEventListener("ended", startRomanticLoop);

  // ២. កាំជ្រួចផ្ទុះពេញអេក្រង់ (Full-Screen Fireworks + Rockets + Sparkles)
  const fwCanvas = document.getElementById("fireworksCanvas");
  const fwCtx = fwCanvas.getContext("2d");
  let rockets = [];
  let particles = [];

  function resizeFireworks() {
    fwCanvas.width = window.innerWidth;
    fwCanvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeFireworks);
  resizeFireworks();

  function playFireworkPopSound() {
    if (!isRomanticMusicOn) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(240 + Math.random() * 180, now);
    osc.frequency.exponentialRampToValueAtTime(65, now + 0.18);

    gain.gain.setValueAtTime(0.02, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  function explodeAt(x, y, bigBurst = true) {
    const palettes = [
      ["#ff5d8f", "#ff9ebb", "#ffd166", "#ffffff"],
      ["#ffd166", "#ffe599", "#ff758f", "#cdb4db"],
      ["#72efdd", "#64dfdf", "#ffd166", "#ffffff"],
      ["#f72585", "#b5179e", "#ffccd5", "#ffd166"],
    ];
    const palette = palettes[Math.floor(Math.random() * palettes.length)];
    const count = bigBurst ? 64 : 38;

    playFireworkPopSound();

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
      const speed =
        (bigBurst ? 2.2 : 1.6) + Math.random() * (bigBurst ? 6.2 : 4.0);
      particles.push({
        x,
        y,
        prevX: x,
        prevY: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.011 + Math.random() * 0.012,
        radius: 2 + Math.random() * 2.8,
        color: palette[Math.floor(Math.random() * palette.length)],
        sparkle: Math.random() > 0.55,
      });
    }
  }

  function launchRocket() {
    const startX = window.innerWidth * (0.1 + Math.random() * 0.8);
    const startY = window.innerHeight + 10;
    const targetX = startX + (Math.random() - 0.5) * 140;
    const targetY = window.innerHeight * (0.1 + Math.random() * 0.42);
    const colors = ["#ff5d8f", "#ffd166", "#72efdd", "#ff9ebb"];

    rockets.push({
      x: startX,
      y: startY,
      targetX,
      targetY,
      speed: 7.5 + Math.random() * 3.5,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }

  function launchCelebrationSalvo(count = 10) {
    // ផ្ទុះកាំជ្រួចភ្លាមៗនៅចំណុចផ្សេងៗពេញអេក្រង់ + បាញ់គ្រាប់កាំជ្រួចឡើងលើបន្តបន្ទាប់
    for (let i = 0; i < Math.min(4, count); i++) {
      const rx = window.innerWidth * (0.14 + Math.random() * 0.72);
      const ry = window.innerHeight * (0.14 + Math.random() * 0.36);
      explodeAt(rx, ry, true);
    }

    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        launchRocket();
      }, i * 190);
    }
  }

  function renderFireworks() {
    fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);

    // ធ្វើចលនាគ្រាប់កាំជ្រួចហោះឡើងលើ
    rockets = rockets.filter((r) => {
      const dx = r.targetX - r.x;
      const dy = r.targetY - r.y;
      const dist = Math.hypot(dx, dy);

      fwCtx.save();
      fwCtx.beginPath();
      fwCtx.arc(r.x, r.y, 3.2, 0, Math.PI * 2);
      fwCtx.fillStyle = r.color;
      fwCtx.shadowBlur = 12;
      fwCtx.shadowColor = r.color;
      fwCtx.fill();
      fwCtx.restore();

      if (dist <= r.speed + 4) {
        explodeAt(r.targetX, r.targetY, true);
        return false;
      }

      r.x += (dx / dist) * r.speed;
      r.y += (dy / dist) * r.speed;
      return true;
    });

    // ធ្វើចលនាផ្កាកាំជ្រួចផ្ទុះពេញអេក្រង់
    particles = particles.filter((p) => p.alpha > 0.02);
    particles.forEach((p) => {
      p.prevX = p.x;
      p.prevY = p.y;
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.985;
      p.vy = p.vy * 0.985 + 0.065;
      p.alpha -= p.decay;

      const flickerAlpha = p.sparkle
        ? Math.max(
            0,
            p.alpha * (0.55 + 0.45 * Math.sin(Date.now() * 0.03 + p.x)),
          )
        : Math.max(0, p.alpha);

      fwCtx.save();
      fwCtx.globalAlpha = flickerAlpha;
      fwCtx.strokeStyle = p.color;
      fwCtx.lineWidth = p.radius * 0.9;
      fwCtx.lineCap = "round";
      fwCtx.beginPath();
      fwCtx.moveTo(p.prevX, p.prevY);
      fwCtx.lineTo(p.x, p.y);
      fwCtx.stroke();

      fwCtx.beginPath();
      fwCtx.arc(p.x, p.y, p.radius * 0.75, 0, Math.PI * 2);
      fwCtx.fillStyle = p.color;
      fwCtx.fill();
      fwCtx.restore();
    });

    requestAnimationFrame(renderFireworks);
  }
  renderFireworks();

  function triggerBirthdayFireworksShow() {
    arrowRevealBox.classList.remove("celebrate-active");
    void arrowRevealBox.offsetWidth;
    arrowRevealBox.classList.add("celebrate-active");
    spawnHearts(18);
    launchCelebrationSalvo(12);
  }

  // ៣. អូសទាញព្រួញ និងលែងដើម្បីបាញ់ចំបេះដូង (Drag & Shoot)
  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let pullDistance = 0;
  let aimAngleDeg = -22;
  let hasShot = false;
  let flightRaf = null;

  function setBowDrawVisual(pullPx, angleDeg) {
    const clampedPull = Math.max(0, Math.min(48, pullPx));
    const stringPullX = 55 - clampedPull * 0.72;
    bowString.setAttribute(
      "points",
      `55,32 ${stringPullX.toFixed(1)},120 55,208`,
    );
    arrowGroup.setAttribute(
      "transform",
      `translate(${(-clampedPull * 0.72).toFixed(1)}, 0) rotate(${angleDeg.toFixed(1)} 55 120)`,
    );
    powerMeterFill.style.width = `${Math.round((clampedPull / 48) * 100)}%`;
  }

  function resetArcheryStage() {
    cancelAnimationFrame(flightRaf);
    isDragging = false;
    pullDistance = 0;
    aimAngleDeg = -22;
    hasShot = false;

    archeryInteractiveBox.classList.remove("hidden-archery");
    arrowRevealBox.classList.remove("show");
    targetHeart.classList.remove("hit");
    arrowHeartsBurst.innerHTML = "";
    arrowGroup.style.cursor = "grab";
    pullPrompt.innerHTML =
      "🏹 <strong>អូសថយក្រោយ លើធ្នូ រួច</strong><strong>លែងដៃអូន បាញ់បេះដូងពីវៗ</strong>";
    setBowDrawVisual(0, aimAngleDeg);
  }

  function spawnArrowBurstHearts() {
    arrowHeartsBurst.innerHTML = "";
    const emojis = ["💖", "💕", "💗", "✨", "🎂"];
    for (let i = 0; i < 20; i++) {
      const span = document.createElement("span");
      span.className = "burst-mini-heart";
      span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      span.style.right = "20%";
      span.style.top = "28%";
      const angle = (Math.PI * 2 * i) / 20;
      const dist = 70 + Math.random() * 90;
      span.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      span.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
      arrowHeartsBurst.appendChild(span);
    }
  }

  function triggerHeartHitAndBirthday() {
    if (hasShot) return;
    hasShot = true;

    targetHeart.classList.add("hit");
    spawnArrowBurstHearts();
    launchCelebrationSalvo(5);
    startRomanticLoop();

    setTimeout(() => {
      archeryInteractiveBox.classList.add("hidden-archery");
      arrowRevealBox.classList.add("show");
    }, 450);
  }

  function shootArrowFlight(powerRatio) {
    if (hasShot) return;
    const speed = 14 + powerRatio * 14;
    let dist = 0;
    const rad = (aimAngleDeg * Math.PI) / 180;

    setBowDrawVisual(0, aimAngleDeg);

    function step() {
      dist += speed;
      const dx = Math.cos(rad) * dist;
      const dy = Math.sin(rad) * dist;
      arrowGroup.setAttribute(
        "transform",
        `translate(${dx.toFixed(1)}, ${dy.toFixed(1)}) rotate(${aimAngleDeg.toFixed(1)} 55 120)`,
      );

      if (dist >= 235) {
        triggerHeartHitAndBirthday();
        return;
      }
      flightRaf = requestAnimationFrame(step);
    }
    flightRaf = requestAnimationFrame(step);
  }

  function getPointerCoords(e) {
    if (e.touches && e.touches.length > 0) {
      return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
    return { x: e.clientX, y: e.clientY };
  }

  function onDragStart(e) {
    if (hasShot) return;
    const pt = getPointerCoords(e);
    isDragging = true;
    startX = pt.x;
    startY = pt.y;
    arrowGroup.style.cursor = "grabbing";
    startRomanticLoop();
  }

  function onDragMove(e) {
    if (!isDragging || hasShot) return;
    const pt = getPointerCoords(e);
    // អូសថយក្រោយ (ទៅឆ្វេង) ដើម្បីទាញខ្សែធ្នូ និងអូសឡើង/ចុះដើម្បីកំណត់មុំបាញ់
    const pullBackX = Math.max(8, startX - pt.x);
    const deltaY = pt.y - startY;

    pullDistance = Math.min(48, pullBackX * 0.45);
    aimAngleDeg = Math.max(-42, Math.min(10, -22 + deltaY * 0.14));
    setBowDrawVisual(pullDistance, aimAngleDeg);
    pullPrompt.innerHTML =
      "🔥 <strong>លែងដៃ</strong> ដើម្បីបាញ់ព្រួញទៅកាន់បេះដូង!";
  }

  function onDragEnd() {
    if (!isDragging || hasShot) return;
    isDragging = false;
    arrowGroup.style.cursor = "grab";
    const powerRatio = Math.max(0.45, pullDistance / 48);
    shootArrowFlight(powerRatio);
  }

  bowSvg.addEventListener("mousedown", onDragStart);
  window.addEventListener("mousemove", onDragMove);
  window.addEventListener("mouseup", onDragEnd);

  bowSvg.addEventListener("touchstart", onDragStart, { passive: true });
  window.addEventListener("touchmove", onDragMove, { passive: true });
  window.addEventListener("touchend", onDragEnd);

  // បើអ្នកប្រើចុចលើបេះដូងផ្ទាល់ ក៏អាចបាញ់ព្រួញទៅចំបេះដូងបានដែរ
  targetHeart.addEventListener("click", () => {
    if (!hasShot) {
      shootArrowFlight(1);
    }
  });

  replayArrowBtn.addEventListener("click", resetArcheryStage);
  burstFireworksBtn.addEventListener("click", () => launchCelebrationSalvo(4));
  introCelebrationCake.addEventListener("click", () => {
    launchCelebrationSalvo(3);
    spawnHearts(12);
  });

  continueFromArrowBtn.addEventListener("click", () => {
    spawnHearts(14);
    launchCelebrationSalvo(2);
    showStage(stageIntro);
  });

  document.getElementById("goToPasscodeBtn").addEventListener("click", () => {
    spawnHearts(12);
    showStage(stagePasscode);
  });

  // ៤. Password Login (2012)
  let enteredDigits = [];

  function updatePinUI() {
    pinDots.forEach((dot, idx) => {
      if (idx < enteredDigits.length) {
        dot.textContent = "♥";
        dot.classList.add("filled");
      } else {
        dot.textContent = "♡";
        dot.classList.remove("filled");
      }
    });
  }

  function triggerWrongPasscode() {
    passcodeHint.textContent = "លេខកូដមិនត្រឹមត្រូវទេ! សាកល្បងម្តងទៀតណា 💕";
    passcodeHint.style.color = "#c92a2a";
    passcodeHint.style.fontWeight = "600";

    keypadBox.classList.remove("shake");
    void keypadBox.offsetWidth;
    keypadBox.classList.add("shake");

    setTimeout(() => {
      enteredDigits = [];
      updatePinUI();
      passcodeHint.textContent = "បញ្ចូលលេខកូដសម្ងាត់ ៤ ខ្ទង់ដើម្បីបើកកាដូ 🔒";
      passcodeHint.style.color = "";
      passcodeHint.style.fontWeight = "";
    }, 650);
  }

  function checkPasscode() {
    const code = enteredDigits.join("");
    if (code === SECRET_PASSCODE) {
      pinDots.forEach((dot) => {
        dot.textContent = "♥";
        dot.classList.add("filled");
      });
      passcodeHint.textContent = "ត្រឹមត្រូវហើយ! កំពុងបើកកាដូជូនអូន... 💖✨";
      passcodeHint.style.color = "#d6336c";
      passcodeHint.style.fontWeight = "600";
      spawnHearts(24);
      launchCelebrationSalvo(4);

      setTimeout(() => {
        showStage(stageMain);
        enteredDigits = [];
        updatePinUI();
        passcodeHint.textContent =
          "បញ្ចូលលេខកូដសម្ងាត់ ៤ ខ្ទង់ដើម្បីបើកកាដូ 🔒";
        passcodeHint.style.color = "";
        passcodeHint.style.fontWeight = "";
      }, 650);
    } else {
      triggerWrongPasscode();
    }
  }

  keyButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.key;
      const action = btn.dataset.action;

      if (action === "clear") {
        enteredDigits.pop();
        updatePinUI();
        return;
      }

      if (action === "unlock") {
        if (enteredDigits.length === 4) {
          checkPasscode();
        } else {
          passcodeHint.textContent = "សូមបញ្ចូលលេខកូដឱ្យគ្រប់ ៤ ខ្ទង់សិនណា! 🥰";
          passcodeHint.style.color = "#d6336c";
        }
        return;
      }

      if (key !== undefined && enteredDigits.length < 4) {
        enteredDigits.push(key);
        updatePinUI();

        if (enteredDigits.length === 4) {
          setTimeout(checkPasscode, 180);
        }
      }
    });
  });

  // ៥. Tabs
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.tab;
      tabButtons.forEach((b) => b.classList.remove("active"));
      tabPanels.forEach((p) => p.classList.remove("active"));

      btn.classList.add("active");
      document.getElementById(targetId).classList.add("active");
    });
  });

  // ៦. Cake & Hearts & Fireworks
  let candleBlown = false;
  cakeBox.addEventListener("click", () => {
    candleBlown = !candleBlown;
    if (candleBlown) {
      candleFlame.classList.add("out");
      candleStatus.textContent =
        "យេ! សូមឱ្យបំណងប្រាថ្នារបស់អូនក្លាយជាការពិត 🎉💖";
      spawnHearts(25);
      launchCelebrationSalvo(4);
    } else {
      candleFlame.classList.remove("out");
      candleStatus.textContent = "ចុចលើនំខេកដើម្បីផ្លុំទៀនបួងសួង!";
    }
  });

  loveBurstBtn.addEventListener("click", () => {
    spawnHearts(22);
    launchCelebrationSalvo(3);
  });

  // ៧. Music Video (២ បទក្នុងកូដ)
  function extractYouTubeEmbedUrl(url) {
    const regExp =
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = url.match(regExp);
    return match
      ? `https://www.youtube.com/embed/${match[1]}?autoplay=1`
      : null;
  }

  function loadVideo(index) {
    state.activeVideoIndex = index;
    const item = state.videos[index];
    if (!item) return;

    songTitleDisplay.textContent = item.title;
    songSubtitleDisplay.textContent =
      item.subtitle || "កំពុងចាក់វីដេអូចម្រៀងពិសេស";

    const ytEmbed = extractYouTubeEmbedUrl(item.url);

    if (ytEmbed) {
      musicVideoPlayer.pause();
      musicVideoPlayer.classList.add("hidden");
      stopMusic();
      youtubePlayer.src = ytEmbed;
      youtubePlayer.classList.remove("hidden");
      vinylBadge.classList.add("spinning");
    } else {
      youtubePlayer.src = "";
      youtubePlayer.classList.add("hidden");
      musicVideoPlayer.classList.remove("hidden");
      musicVideoSource.src = item.url;
      musicVideoPlayer.load();
      musicVideoPlayer.play().catch(() => {});
    }

    renderPlaylist();
  }

  musicVideoPlayer.addEventListener("play", () =>
    vinylBadge.classList.add("spinning"),
  );
  musicVideoPlayer.addEventListener("pause", () =>
    vinylBadge.classList.remove("spinning"),
  );

  function renderPlaylist() {
    videoPlaylist.innerHTML = "";
    state.videos.forEach((vid, idx) => {
      const div = document.createElement("div");
      div.className = `playlist-item ${idx === state.activeVideoIndex ? "active" : ""}`;
      div.innerHTML = `
        <span>🎬 <strong>${vid.title}</strong></span>
        <span>${idx === state.activeVideoIndex ? "កំពុងចាក់ ▶" : "ចុចស្តាប់"}</span>
      `;
      div.addEventListener("click", () => loadVideo(idx));
      videoPlaylist.appendChild(div);
    });
  }

  // ៨. Album
  function renderAlbum() {
    albumGrid.innerHTML = "";
    state.album.forEach((photo) => {
      const card = document.createElement("div");
      card.className = "album-item";
      card.innerHTML = `
        <img src="${photo.url}" alt="${photo.caption}" loading="lazy" />
        <p>${photo.caption}</p>
      `;
      card.addEventListener("click", () => {
        lightboxImg.src = photo.url;
        lightboxCaption.textContent = photo.caption;
        lightboxModal.classList.remove("hidden");
      });
      albumGrid.appendChild(card);
    });
  }

  addAlbumPhotoInput.addEventListener("change", (e) => {
    const files = Array.from(e.target.files);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        state.album.unshift({
          url: ev.target.result,
          caption: "អនុស្សាវរីយ៍ថ្មីរបស់យើង 💖",
        });
        renderAlbum();
      };
      reader.readAsDataURL(file);
    });
  });

  closeLightboxBtn.addEventListener("click", () => {
    lightboxModal.classList.add("hidden");
  });

  // ៩. Floating Hearts
  function spawnHearts(count = 10) {
    const container = document.getElementById("floatingHearts");
    const icons = ["💖", "💕", "💗", "💓", "🌸", "✨"];
    for (let i = 0; i < count; i++) {
      const span = document.createElement("span");
      span.className = "float-heart";
      span.textContent = icons[Math.floor(Math.random() * icons.length)];
      span.style.left = `${Math.random() * 96}%`;
      span.style.animationDuration = `${3 + Math.random() * 2.5}s`;
      span.style.fontSize = `${18 + Math.random() * 16}px`;
      container.appendChild(span);
      setTimeout(() => span.remove(), 5500);
    }
  }

  // ចាប់ផ្តើមដំណើរការ
  updateMusicButtonUI();
  resetArcheryStage();
  renderPlaylist();
  renderAlbum();
  setInterval(() => spawnHearts(2), 2500);
});
// =========================================
// BACKGROUND ANIMATION ពេញអេក្រង់ (CUTE + CAKE + HEART)
// =========================================
const cuteFullScreenBg = document.getElementById("cuteFullScreenBg");

function createCuteBgParticle() {
  if (!cuteFullScreenBg) return;

  // ក្រុមរូបតំណាង Cute Cute, Cake និង Heart
  const cuteItems = [
    "💖",
    "💗",
    "💕",
    "💘",
    "💝", // Hearts
    "🎂",
    "🧁",
    "🍰",
    "🍓", // Cakes & Sweets
    "🧸",
    "🎀",
    "🐰",
    "🌸",
    "✨",
    "🫧", // Cute Cute Anime Vibe
  ];

  const el = document.createElement("span");
  el.className = "cute-bg-item";
  el.textContent = cuteItems[Math.floor(Math.random() * cuteItems.length)];

  const startLeft = Math.random() * 96;
  const duration = 7 + Math.random() * 6; // 7s - 13s
  const size = 20 + Math.random() * 18; // 20px - 38px
  const driftX = (Math.random() > 0.5 ? 1 : -1) * (25 + Math.random() * 55);
  const rotMid = (Math.random() > 0.5 ? 1 : -1) * (10 + Math.random() * 20);
  const rotEnd = (Math.random() > 0.5 ? 1 : -1) * (10 + Math.random() * 18);

  el.style.left = `${startLeft}%`;
  el.style.fontSize = `${size}px`;
  el.style.animationDuration = `${duration}s`;
  el.style.setProperty("--drift-x", `${driftX}px`);
  el.style.setProperty("--rot-mid", `${rotMid}deg`);
  el.style.setProperty("--rot-end", `${rotEnd}deg`);

  cuteFullScreenBg.appendChild(el);

  setTimeout(() => {
    el.remove();
  }, duration * 1000);
}

// បង្កើតរូបតំណាងចលនាដំបូងពេញផ្ទៃ និងបន្តបង្កើតជាប្រចាំគ្រប់ Page
for (let i = 0; i < 18; i++) {
  setTimeout(createCuteBgParticle, i * 260);
}
setInterval(createCuteBgParticle, 650);
// =========================================
// BACKGROUND ទី ៣៖ បង្កើតរូបតំណាង Cute / Cake / Heart មានចលនារលក
// =========================================
const thirdLayerItems = document.getElementById("thirdLayerItems");

function initThirdLayerBackground() {
  if (!thirdLayerItems) return;
  thirdLayerItems.innerHTML = "";

  const layer3Icons = [
    "🎂",
    "💖",
    "🧸",
    "🧁",
    "💕",
    "🎀",
    "🍰",
    "💗",
    "🐰",
    "🌸",
    "💘",
    "✨",
  ];

  const totalChips = 14;
  for (let i = 0; i < totalChips; i++) {
    const chip = document.createElement("span");
    chip.className = "layer3-chip";
    chip.textContent = layer3Icons[i % layer3Icons.length];

    const leftPct = 6 + ((i * 19) % 86);
    const topPct = 10 + ((i * 23) % 78);
    const delaySec = -(i * 0.65);
    const durSec = 5.5 + (i % 4) * 1.1;

    chip.style.left = `${leftPct}%`;
    chip.style.top = `${topPct}%`;
    chip.style.animationDelay = `${delaySec}s`;
    chip.style.animationDuration = `${durSec}s`;

    thirdLayerItems.appendChild(chip);
  }
}

initThirdLayerBackground();
// =========================================
// BACKGROUND រូបភាពធំៗជាច្រើន ពេញអេក្រង់
// =========================================
const bigPhotoBgLayer = document.getElementById("bigPhotoBgLayer");
const bigBgPhotosInput = document.getElementById("bigBgPhotosInput");

// អ្នកអាចប្តូរទៅជាឈ្មោះ File រូបភាពរបស់អ្នកផ្ទាល់ក្នុង Folder ដូចជា "my1.jpg", "my2.jpg"...
let customBigPhotos = [
  "a.jpg",
  "b.jpg",
  "c.jpg",
  "d.jpg",
  "e.jpg",
  "f.jpg",
];

// កំណត់ទីតាំង និងទំហំធំៗរាយពេញផ្ទាំងអេក្រង់
const bigPhotoSlots = [
  { top: "5%", left: "4%", w: 250, h: 175, mw: 155, mh: 115, rot: -6 },
  { top: "8%", left: "38%", w: 260, h: 180, mw: 160, mh: 120, rot: 5 },
  { top: "6%", left: "72%", w: 255, h: 175, mw: 155, mh: 115, rot: -4 },
  { top: "54%", left: "6%", w: 260, h: 185, mw: 160, mh: 120, rot: 4 },
  { top: "56%", left: "40%", w: 255, h: 180, mw: 155, mh: 115, rot: -5 },
  { top: "52%", left: "71%", w: 265, h: 185, mw: 165, mh: 120, rot: 6 },
];

function renderBigPhotosBackground(photosList) {
  if (!bigPhotoBgLayer) return;
  bigPhotoBgLayer.innerHTML = "";

  bigPhotoSlots.forEach((slot, idx) => {
    const imgUrl = photosList[idx % photosList.length];
    const card = document.createElement("div");
    card.className = "big-bg-photo-card";

    card.style.top = slot.top;
    card.style.left = slot.left;
    card.style.setProperty("--card-w", `${slot.w}px`);
    card.style.setProperty("--card-h", `${slot.h}px`);
    card.style.setProperty("--card-w-mobile", `${slot.mw}px`);
    card.style.setProperty("--card-h-mobile", `${slot.mh}px`);
    card.style.setProperty("--rot-start", `${slot.rot}deg`);
    card.style.setProperty("--rot-mid", `${-slot.rot * 0.8}deg`);
    card.style.setProperty("--rot-end", `${slot.rot * 0.6}deg`);
    card.style.setProperty(
      "--move-x",
      `${(idx % 2 === 0 ? 1 : -1) * (20 + idx * 5)}px`,
    );
    card.style.setProperty(
      "--move-y",
      `${(idx % 2 === 0 ? -1 : 1) * (16 + idx * 4)}px`,
    );
    card.style.setProperty("--dur", `${15 + idx * 2.2}s`);
    card.style.setProperty("--zoom-dur", `${10 + idx * 1.5}s`);

    const img = document.createElement("img");
    img.src = imgUrl;
    img.alt = "រូបភាព Background";
    img.loading = "lazy";

    card.appendChild(img);
    bigPhotoBgLayer.appendChild(card);
  });
}

if (bigBgPhotosInput) {
  bigBgPhotosInput.addEventListener("change", (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const loadedUrls = [];
    let processed = 0;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        loadedUrls.push(ev.target.result);
        processed++;
        if (processed === files.length) {
          customBigPhotos = loadedUrls;
          renderBigPhotosBackground(customBigPhotos);
        }
      };
      reader.readAsDataURL(file);
    });
  });
}

renderBigPhotosBackground(customBigPhotos);

/* ==========================================================================
   HAPPY BIRTHDAY WEBSITE — SCRIPT
   ==========================================================================
   Everything you're likely to want to personalize lives in the CONFIG
   object right below. Edit the values, save the file, refresh the page —
   no need to touch the HTML for text content.
   ========================================================================== */

const CONFIG = {

  // ---- PASSWORD -----------------------------------------------------
  // The unlock code shown on the first screen. Keep it as text (in quotes).
  passcode: "1808",

  // ---- NAMES ---------------------------------------------------------
  boyfriendName: "my love",        // CHANGE HIS NAME HERE (used in a couple of places)
  yourName: "Guchu",           // CHANGE YOUR NAME HERE (used in the letter signature)

  // ---- MUSIC -----------------------------------------------------------
  // CHANGE THE MUSIC FILE NAME HERE — put the mp3 in the assets/ folder
  musicFile: "assets/birthday-song.mp3",

  // ---- CHILDHOOD PHOTO (greeting card) --------------------------------
  // CHANGE THIS IMAGE TO HIS CHILDHOOD PHOTO — replace the file in assets/
  childhoodPhoto: "assets/birthday-childhood.jpg",

  // ---- GREETING CARD MESSAGE ------------------------------------------
  greetingMessage: [
    "Happy birthday to my BABYYYY.",
    "Every year with you feels like the best one yet — wishing you the best birthday ever my love."
  ],

  // ---- OUR BIRTHDAY MEMORIES (timeline) --------------------------------
  // Add, remove, or edit entries here.
  // type: "image"  → set "photo" to a file in assets/ (used for 2022).
  // type: "video"  → set "video" to a file in assets/, under 3 minutes
  //                   (used for 2023–2026). The code lazy-loads and plays
  //                   these automatically — you only need to drop the files
  //                   into assets/ with the exact names listed below.
  memories: [
    {
      year: "2022",
      type: "image",
      photo: "assets/birthday-2022.jpg",
      title: "Our first birthday together",
      desc: "You were in Mumbai, we were in long distance but indeed the most memorable day ever."
    },
    {
      year: "2023",
      type: "video",
      video: "assets/birthday-2023.mp4",
      title: "A little more us",
      desc: "Another year, another reason to celebrate you."
    },
    {
      year: "2024",
      type: "video",
      video: "assets/birthday-2024.mp4",
      title: "Getting closer every year",
      desc: "This one felt extra special."
    },
    {
      year: "2025",
      type: "video",
      video: "assets/birthday-2025.mp4",
      title: "Still my favorite person",
      desc: "Somehow every year gets sweeter."
    },
    {
      year: "2026",
      type: "video",
      video: "assets/birthday-2026.mp4",
      title: "This year's birthday",
      desc: "Here's to you, today and always."
    }
  ],

  // ---- FUTURE MESSAGE ----------------------------------------------------
  futureMessage: "I hope we get to celebrate each other like this for the rest of our lives — every year, every birthday, always together.",

  // ---- 10 PHOTOS / DIFFERENT SIDES OF HIM --------------------------------
  // Add, remove, or edit entries here. "photo" points to a file in assets/.
  gallery: [
    { photo: "assets/photo-01.jpg", caption: "When you're being cute 🥺" },
    { photo: "assets/photo-02.jpg", caption: "That smile ❤️" },
    { photo: "assets/photo-03.jpg", caption: "Mr. Handsome" },
    { photo: "assets/photo-04.jpg", caption: "Looking like a hero 😎" },
    { photo: "assets/photo-05.jpg", caption: "My favorite face" },
    { photo: "assets/photo-06.jpg", caption: "When you're being silly 😂" },
    { photo: "assets/photo-07.jpg", caption: "The softest smile" },
    { photo: "assets/photo-08.jpg", caption: "My handsome boy" },
    { photo: "assets/photo-09.jpg", caption: "My comfort person" },
    { photo: "assets/photo-10.jpg", caption: "Just... you ❤️" }
  ],

  // ---- SHORT LETTER --------------------------------------------------
  letterBody: [
    "I don't say this enough but I'm so grateful for you — for how easy you make it to be happy, and how safe you make it to be myself.",
    "You have this way of turning ordinary days into ones I actually want to remember — a random Tuesday, a bad mood you talked me out of, a joke only the two of us would find funny. I notice it every single time, even when I don't say it out loud.",
    "I love how much you care, even about the small things. I love how you show up for me without me having to ask. And I love that with you, I never have to pretend to be anything other than exactly who I am.",
    "Thank you for being patient with me, for choosing me on the easy days and the hard ones, and for loving me in all the quiet, everyday ways that matter the most.",
    "I can't wait for all the birthdays still ahead of us — the big ones and the quiet ones, the ones we plan for months and the ones that just happen. Whatever they look like, I just want to be there for every single one, right next to you.",
    "Here's to many more years of togetherness my LOVE, and to loving you a little more with each one. I LOVE YOU SO MUCH."
  ],

  // ---- KEEPSAKE PDFs (shown behind "Read It" on the finale page) ------
  // Put your PDF files in assets/ and update the paths below — the exact
  // file names don't matter as long as they match what's written here.
  letterPdf: "assets/my-letter.pdf",           // the letter you wrote him
  greetingCardPdf: "assets/greeting-card.pdf", // the greeting card you made

  // ---- FINAL "I LOVE YOU" MESSAGE (very last thing on the site) -------
  finalLoveMessage: ["I love you.", "You are my everything. ❤️"],

  // ---- TEASER LINE ABOVE THE FINAL BUTTON -----------------------------
  finalTeaser: "psst... before you go",

  // ---- THE FINALE PAGE ("This Is Not It") ------------------------------
  // Shown after tapping the "This Is Not It" button on the letter page.
  finaleEyebrow: "one more thing...",
  finaleHeading: "This Is Not It",
  finaleMessage: [
    "You deserve everything in this world Sweetheart,I hope you liked this small and simple thing I made for you",
    "Here's the last little piece of what I made for you."
  ],
  // CHANGE THIS VIDEO — put the file in assets/, keep this exact name,
  // or update the path below to match your file.
  finaleVideo: "assets/final-surprise.mp4",
  finaleClosing: "with all my love ❤️",

  // ---- WRONG PASSWORD HINT -------------------------------------------
  hintTitle: "Hint 💌",
  hintText: "My favorite person was born this day."
};


/* ==========================================================================
   SCREEN NAVIGATION
   ========================================================================== */
const SCREEN_ORDER = [
  "screen-password",
  "screen-question",
  "screen-card",
  "screen-candle",
  "screen-memories",
  "screen-future",
  "screen-gallery",
  "screen-letter",
  "screen-finale"
];

let currentScreenIndex = 0;

function goToScreen(id, { pushHistory = true } = {}){
  const targetIndex = SCREEN_ORDER.indexOf(id);
  if (targetIndex === -1) return;

  const current = document.querySelector(".screen.is-active");
  const next = document.getElementById(id);
  if (!next || next === current) return;

  if (current){
    current.classList.add("is-leaving");
    current.classList.remove("is-active");
    setTimeout(() => current.classList.remove("is-leaving"), 550);
  }
  next.classList.add("is-active");
  next.scrollTop = 0;

  currentScreenIndex = targetIndex;

  if (pushHistory) window.scrollTo(0, 0);

  // Trigger scroll-reveal check in case the new screen already has
  // cards in view (e.g. memories screen on short devices).
  requestAnimationFrame(revealVisibleCards);

  // Pause any playing memory/finale video when we leave its screen,
  // so nothing keeps playing (and using battery/data) off-screen.
  if (current && current.id !== id){
    current.querySelectorAll("video").forEach(v => { if (!v.paused) v.pause(); });
  }

  // A little celebratory burst the first time the finale screen appears.
  if (id === "screen-finale" && !next.dataset.burstDone){
    next.dataset.burstDone = "1";
    spawnBurst("floaties-finale");
  }
}

function goBack(){
  if (currentScreenIndex <= 0) return;
  goToScreen(SCREEN_ORDER[currentScreenIndex - 1]);
}


/* ==========================================================================
   PASSWORD SCREEN
   ========================================================================== */
function initPasswordScreen(){
  const form = document.getElementById("password-form");
  const input = document.getElementById("password-input");
  const modal = document.getElementById("wrong-password-modal");
  const modalOkBtn = document.getElementById("modal-ok-btn");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = input.value.trim();

    if (value === CONFIG.passcode){
      startMusic();          // user-interaction gesture — safe place to start audio
      goToScreen("screen-question");
      input.value = "";
    } else {
      input.classList.add("shake");
      setTimeout(() => input.classList.remove("shake"), 450);
      modal.classList.add("is-visible");
    }
  });

  modalOkBtn.addEventListener("click", () => {
    modal.classList.remove("is-visible");
    input.value = "";
    input.focus();
  });

  // Also allow closing the modal by tapping the dim overlay
  modal.addEventListener("click", (e) => {
    if (e.target === modal){
      modal.classList.remove("is-visible");
    }
  });
}


/* ==========================================================================
   SURPRISE QUESTION SCREEN — the playful, hard-to-catch NO button
   ========================================================================== */
const NO_BUTTON_TEXTS = ["No 🙈", "Are you sure?", "Really? 🥺", "Think again!", "Nope 😌"];

function initQuestionScreen(){
  const yesBtn = document.getElementById("yes-btn");
  const noBtn = document.getElementById("no-btn");
  const wrap = document.getElementById("question-buttons");

  let dodgeCount = 0;

  yesBtn.addEventListener("click", () => {
    goToScreen("screen-card");
  });

  function dodge(){
    dodgeCount++;

    // Cycle the NO button's text through the playful phrases
    const textIndex = Math.min(dodgeCount, NO_BUTTON_TEXTS.length - 1);
    noBtn.textContent = NO_BUTTON_TEXTS[textIndex];

    // Shrink and fade very slightly with each attempt, but never disappear
    const scale = Math.max(0.62, 1 - dodgeCount * 0.06);
    const opacity = Math.max(0.55, 1 - dodgeCount * 0.05);

    // Keep the button fully inside the wrap container
    const wrapRect = wrap.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    const maxX = Math.max(0, wrapRect.width - btnRect.width);
    const maxY = Math.max(0, wrapRect.height - btnRect.height);

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
    noBtn.style.transform = `translateX(0) scale(${scale})`;
    noBtn.style.opacity = opacity;
  }

  // Trigger the dodge on hover (desktop) so it feels alive before a tap,
  // and on click/touch for mobile.
  noBtn.addEventListener("mouseenter", dodge);
  noBtn.addEventListener("click", (e) => {
    e.preventDefault();
    dodge();
  });
  noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    dodge();
  }, { passive: false });
}


/* ==========================================================================
   MEMORIES SCREEN — render timeline cards from CONFIG.memories
   Supports two entry types automatically:
     "image" → a plain photo (used for 2022)
     "video" → a lazy-loaded, mobile-friendly video player (2023–2026)
   ========================================================================== */
function renderMemories(){
  const container = document.getElementById("timeline");
  container.innerHTML = "";

  CONFIG.memories.forEach((memory) => {
    const card = document.createElement("li");
    card.className = "memory-card";

    const mediaHtml = memory.type === "video"
      ? `
        <div class="memory-video-wrap" data-video-wrap>
          <video data-src="${memory.video}" playsinline preload="none" controls></video>
          <div class="video-play-overlay" data-play-overlay aria-hidden="true">
            <span class="play-circle"></span>
          </div>
        </div>`
      : `
        <div class="memory-photo-wrap">
          <img class="memory-photo" src="${memory.photo}" alt="Birthday memory from ${memory.year}" loading="lazy" onerror="this.style.background='var(--paper-deep)';this.alt='Photo coming soon';">
        </div>`;

    card.innerHTML = `
      <div class="memory-year-row">
        <div class="memory-year">${memory.year}</div>
        <div class="memory-kind">${memory.type === "video" ? "🎞️ video" : "📷 photo"}</div>
      </div>
      ${mediaHtml}
      <div class="memory-title">${memory.title}</div>
      <div class="memory-desc">${memory.desc}</div>
    `;
    container.appendChild(card);
  });

  initMemoryVideos();
}


/* ==========================================================================
   VIDEO PLAYBACK — shared by memory videos and the finale video
   - Lazy-loads the actual file only once the player scrolls near view,
     so the page stays light and smooth on phones.
   - Only one video plays at a time; starting one pauses the others.
   - Pauses/ducks the background music while a video is playing, and
     restores it afterwards, so nothing overlaps.
   ========================================================================== */
const allSiteVideos = [];

function wireVideoElement(video, wrap, overlay){
  allSiteVideos.push(video);

  const showPlaying = () => wrap.classList.add("is-playing");
  const showPaused = () => wrap.classList.remove("is-playing");

  video.addEventListener("play", () => {
    showPlaying();
    duckMusicForVideo();
    // Only one video plays at a time — pause every other one.
    allSiteVideos.forEach(v => { if (v !== video && !v.paused) v.pause(); });
  });
  video.addEventListener("pause", () => { showPaused(); restoreMusicAfterVideo(); });
  video.addEventListener("ended", () => { showPaused(); restoreMusicAfterVideo(); });

  if (overlay){
    overlay.addEventListener("click", () => {
      if (video.paused) video.play().catch(() => {});
    });
  }
}

function loadVideoSrc(video){
  if (video.dataset.src && !video.src){
    video.src = video.dataset.src;
    video.load();
  }
}

function initMemoryVideos(){
  const wraps = document.querySelectorAll("#timeline [data-video-wrap]");

  const lazyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        const video = entry.target.querySelector("video");
        loadVideoSrc(video);
        lazyObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: "200px 0px" });

  wraps.forEach(wrap => {
    const video = wrap.querySelector("video");
    const overlay = wrap.querySelector("[data-play-overlay]");
    wireVideoElement(video, wrap, overlay);
    lazyObserver.observe(wrap);
  });
}

function initFinaleVideo(){
  const wrap = document.getElementById("finale-video-wrap");
  const video = document.getElementById("finale-video");
  const overlay = document.getElementById("finale-play-overlay");
  if (!wrap || !video) return;

  video.dataset.src = CONFIG.finaleVideo;
  wireVideoElement(video, wrap, overlay);

  // The finale is a deliberate destination screen (reached by tapping
  // "This Is Not It"), so load it as soon as that screen is revealed
  // rather than waiting on scroll position.
  const finaleObserver = new MutationObserver(() => {
    const screen = document.getElementById("screen-finale");
    if (screen && screen.classList.contains("is-active")){
      loadVideoSrc(video);
    }
  });
  finaleObserver.observe(document.getElementById("screen-finale"), { attributes: true, attributeFilter: ["class"] });
}


/* ==========================================================================
   GALLERY SCREEN — render polaroid cards from CONFIG.gallery
   ========================================================================== */
function renderGallery(){
  const grid = document.getElementById("gallery-grid");
  grid.innerHTML = "";

  CONFIG.gallery.forEach((item) => {
    const card = document.createElement("figure");
    card.className = "polaroid";
    card.innerHTML = `
      <div class="polaroid-photo">
        <img src="${item.photo}" alt="${item.caption}" loading="lazy" onerror="this.style.background='var(--paper-deep)';this.alt='Photo coming soon';">
      </div>
      <figcaption class="polaroid-caption">${item.caption}</figcaption>
    `;
    grid.appendChild(card);
  });
}


/* ==========================================================================
   SIMPLE TEXT CONTENT — fill in names / messages / photo from CONFIG
   ========================================================================== */
function fillTextContent(){
  document.getElementById("childhood-photo").src = CONFIG.childhoodPhoto;

  const greetingEl = document.getElementById("greeting-message");
  greetingEl.innerHTML = CONFIG.greetingMessage.map(line => `<p>${line}</p>`).join("");

  document.getElementById("future-message").textContent = CONFIG.futureMessage;

  const letterEl = document.getElementById("letter-body");
  letterEl.innerHTML = CONFIG.letterBody.map(line => `<p>${line}</p>`).join("");

  document.getElementById("letter-signoff").textContent = `— Your ${CONFIG.yourName} ❤️`;

  document.getElementById("modal-title").textContent = CONFIG.hintTitle;
  document.getElementById("modal-text").textContent = `"${CONFIG.hintText}"`;

  document.getElementById("final-teaser").textContent = CONFIG.finalTeaser;

  document.getElementById("finale-eyebrow").textContent = CONFIG.finaleEyebrow;
  document.getElementById("finale-heading").textContent = CONFIG.finaleHeading;
  const finaleMsgEl = document.getElementById("finale-message");
  finaleMsgEl.innerHTML = CONFIG.finaleMessage.map(line => `<p>${line}</p>`).join("");
  document.getElementById("finale-closing").textContent = CONFIG.finaleClosing;

  document.getElementById("pdf-letter-link").href = CONFIG.letterPdf;
  document.getElementById("pdf-card-link").href = CONFIG.greetingCardPdf;

  const ilyEl = document.getElementById("ily-message");
  ilyEl.innerHTML = CONFIG.finalLoveMessage.map(line => `<span>${line}</span>`).join(" ");
}


/* ==========================================================================
   "READ IT" — reveals the two keepsake PDF cards on the finale page
   ========================================================================== */
function initReadIt(){
  const btn = document.getElementById("read-it-btn");
  const envelopes = document.getElementById("pdf-envelopes");
  if (!btn || !envelopes) return;

  btn.addEventListener("click", () => {
    const isOpen = envelopes.classList.toggle("is-open");
    btn.textContent = isOpen ? "Hide ✦" : "Read It ✦";
  });
}


/* ==========================================================================
   CANDLE SCREEN — a little "make a wish" birthday moment
   Blow detection tries the microphone first (with the browser's own
   permission prompt); if that's unavailable, denied, or unreliable, the
   press-and-hold button always works as the fallback.
   ========================================================================== */
function initCandleScreen(){
  const askStep = document.getElementById("candle-ask");
  const sceneStep = document.getElementById("candle-scene");
  const revealStep = document.getElementById("candle-reveal");
  const yesBtn = document.getElementById("candle-yes-btn");
  const blowBtn = document.getElementById("candle-blow-btn");
  const countdownEl = document.getElementById("candle-countdown");
  const flame = document.getElementById("candle-flame");
  const smoke = document.getElementById("smoke-wisp");
  const hint = document.getElementById("candle-hint");
  if (!askStep || !sceneStep || !revealStep) return;

  let blown = false;
  let holdTimer = null;

  yesBtn.addEventListener("click", () => {
    askStep.classList.add("is-done");
    sceneStep.classList.add("is-active-step");
    tryMicBlowDetection();
  });

  function startHold(){
    if (blown) return;
    holdTimer = setTimeout(triggerBlow, 700);
  }
  function cancelHold(){
    clearTimeout(holdTimer);
  }
  blowBtn.addEventListener("pointerdown", startHold);
  blowBtn.addEventListener("pointerup", cancelHold);
  blowBtn.addEventListener("pointerleave", cancelHold);
  blowBtn.addEventListener("pointercancel", cancelHold);

  // Optional, best-effort microphone blow detection. Wrapped so any
  // failure (no mic, permission denied, unsupported browser) just leaves
  // the hold-to-blow button as the interaction — nothing ever breaks.
  function tryMicBlowDetection(){
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;

    navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
      if (hint) hint.textContent = "blow into your mic, or hold the button";

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const audioCtx = new AudioCtx();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);

      const stopMic = () => {
        stream.getTracks().forEach(t => t.stop());
        audioCtx.close().catch(() => {});
      };

      let loudFrames = 0;
      const check = () => {
        if (blown){ stopMic(); return; }
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        loudFrames = avg > 55 ? loudFrames + 1 : Math.max(0, loudFrames - 1);
        if (loudFrames > 4){
          triggerBlow();
          stopMic();
          return;
        }
        requestAnimationFrame(check);
      };
      requestAnimationFrame(check);
    }).catch(() => {
      // Mic denied/unavailable — hold-to-blow remains fully functional.
    });
  }

  function triggerBlow(){
    if (blown) return;
    blown = true;
    blowBtn.disabled = true;
    blowBtn.classList.add("is-blown");

    let count = 3;
    if (countdownEl){
      countdownEl.textContent = count;
      countdownEl.classList.add("is-visible");
    }
    const tick = setInterval(() => {
      count--;
      if (count > 0){
        if (countdownEl) countdownEl.textContent = count;
      } else {
        clearInterval(tick);
        if (countdownEl){
          countdownEl.textContent = "";
          countdownEl.classList.remove("is-visible");
        }
        extinguish();
      }
    }, 550);
  }

  function extinguish(){
    if (flame) flame.classList.add("is-out");
    if (smoke) smoke.classList.add("is-rising");
    setTimeout(() => {
      sceneStep.classList.remove("is-active-step");
      sceneStep.classList.add("is-done");
      revealStep.classList.add("is-active-step");
      spawnBurst("floaties-candle", 14);
    }, 750);
  }
}


/* ==========================================================================
   SCROLL REVEAL — fade/slide memory cards in as they enter the viewport
   ========================================================================== */
let cardObserver;

function initScrollReveal(){
  cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add("in-view");
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll(".memory-card").forEach(card => cardObserver.observe(card));
}

function revealVisibleCards(){
  document.querySelectorAll(".memory-card:not(.in-view)").forEach(card => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0){
      card.classList.add("in-view");
    }
  });
}


/* ==========================================================================
   MUSIC CONTROL
   ========================================================================== */
const audio = new Audio(CONFIG.musicFile);
audio.loop = true;
let musicStarted = false;
let musicWasPlayingBeforeDuck = false;
let activeDuckingVideos = 0;

function startMusic(){
  if (musicStarted) return;
  musicStarted = true;

  audio.play().then(() => {
    updateMusicButton(true);
  }).catch(() => {
    // Autoplay was blocked, or the mp3 file isn't in place yet —
    // fail silently and let the visitor press the music button instead.
    updateMusicButton(false);
  });

  document.getElementById("music-control").classList.add("is-visible");
}

function toggleMusic(){
  if (audio.paused){
    audio.play().then(() => updateMusicButton(true)).catch(() => {});
  } else {
    audio.pause();
    updateMusicButton(false);
  }
}

function updateMusicButton(isPlaying){
  const btn = document.getElementById("music-control");
  btn.textContent = isPlaying ? "🎵" : "🔇";
  btn.classList.toggle("is-playing", isPlaying);
}

function initMusicControl(){
  const btn = document.getElementById("music-control");
  btn.addEventListener("click", toggleMusic);
}

// Gently pause the background song while a memory/finale video is playing,
// and resume it automatically once every video is paused again.
function duckMusicForVideo(){
  if (activeDuckingVideos === 0 && !audio.paused){
    musicWasPlayingBeforeDuck = true;
    audio.pause();
  }
  activeDuckingVideos++;
}

function restoreMusicAfterVideo(){
  activeDuckingVideos = Math.max(0, activeDuckingVideos - 1);
  if (activeDuckingVideos === 0 && musicWasPlayingBeforeDuck){
    musicWasPlayingBeforeDuck = false;
    audio.play().then(() => updateMusicButton(true)).catch(() => {});
  }
}


/* ==========================================================================
   FLOATING HEARTS / STARS — ambient decoration layer
   ========================================================================== */
function spawnFloaties(containerId, count = 8){
  const container = document.getElementById(containerId);
  if (!container) return;

  const shapes = ["❤", "✦", "❤", "✦", "•"];

  for (let i = 0; i < count; i++){
    const el = document.createElement("span");
    const shape = shapes[i % shapes.length];
    el.className = "floaty" + (shape === "✦" ? " star" : shape === "•" ? " dot" : "");
    el.textContent = shape;
    el.style.left = `${Math.random() * 100}%`;
    el.style.fontSize = `${10 + Math.random() * 14}px`;
    el.style.setProperty("--drift", `${(Math.random() - 0.5) * 60}px`);
    el.style.animationDuration = `${9 + Math.random() * 8}s`;
    el.style.animationDelay = `${Math.random() * 8}s`;
    container.appendChild(el);
  }
}

// A denser, one-time celebratory burst — used when the finale reveals itself.
function spawnBurst(containerId, count = 16){
  const container = document.getElementById(containerId);
  if (!container) return;
  const shapes = ["❤", "✦", "❤", "✦"];

  for (let i = 0; i < count; i++){
    const el = document.createElement("span");
    const shape = shapes[i % shapes.length];
    el.className = "floaty" + (shape === "✦" ? " star" : "");
    el.textContent = shape;
    el.style.left = `${Math.random() * 100}%`;
    el.style.fontSize = `${11 + Math.random() * 16}px`;
    el.style.setProperty("--drift", `${(Math.random() - 0.5) * 80}px`);
    el.style.animationDuration = `${6 + Math.random() * 5}s`;
    el.style.animationDelay = `${Math.random() * 1.5}s`;
    container.appendChild(el);
  }
}


/* ==========================================================================
   BACK BUTTONS
   ========================================================================== */
function initBackButtons(){
  document.querySelectorAll(".back-btn").forEach(btn => {
    btn.addEventListener("click", goBack);
  });
}


/* ==========================================================================
   INIT
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  fillTextContent();
  renderMemories();
  renderGallery();
  initFinaleVideo();

  initPasswordScreen();
  initQuestionScreen();
  initCandleScreen();
  initReadIt();
  initMusicControl();
  initBackButtons();
  initScrollReveal();

  spawnFloaties("floaties-password", 7);
  spawnFloaties("floaties-question", 6);
  spawnFloaties("floaties-candle", 6);
  spawnFloaties("floaties-future", 6);

  // Start on the password screen
  document.getElementById("screen-password").classList.add("is-active");
});

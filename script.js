/* =========================================================
   PROJETO ROMÂNTICO: TALITA ♡
   JavaScript puro | Otimizado para Safari iOS & GitHub Pages
   ========================================================= */

// OPCIONAL: Coloque a data de início no formato "AAAA-MM-DD" para ativar o contador
// Exemplo: const RELATIONSHIP_START_DATE = "2026-06-12";
const RELATIONSHIP_START_DATE = "";

document.addEventListener("DOMContentLoaded", () => {
  initScrollReveal();
  initFloatingElements();
  initParallaxClouds();
  initMusicPlayer();
  initPolaroidGlow();
  initForeverButton();
  initOptionalCounter();
});

/* ---------- 1. Animações de Entrada (Intersection Observer) ---------- */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ---------- 2. Elementos Flutuantes (Leves e Naturais) ---------- */
function initFloatingElements() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const layer = document.getElementById("floating-layer");
  if (!layer) return;

  const symbols = [
    { char: "♡", color: "#ff4fa0" },
    { char: "❤", color: "#ff2a85" },
    { char: "✦", color: "#ffc2e2" },
    { char: "∞", color: "#ff7ab8" },
    { char: "🌹", color: "#ff4fa0" },
    { char: "💌", color: "#ff8cc6" },
    { char: "✨", color: "#ffd6eb" }
  ];

  // Quantidade equilibrada para não pesar a bateria no iPhone
  const totalItems = window.innerWidth < 600 ? 18 : 26;

  for (let i = 0; i < totalItems; i++) {
    const item = document.createElement("span");
    const chosen = symbols[i % symbols.length];

    item.className = "float-item";
    item.textContent = chosen.char;
    item.style.color = chosen.color;
    item.style.left = `${Math.random() * 96}%`;
    item.style.fontSize = `${0.85 + Math.random() * 1.15}rem`;
    item.style.animationDuration = `${11 + Math.random() * 13}s`;
    item.style.animationDelay = `${Math.random() * -18}s`;
    item.style.setProperty("--item-opacity", (0.28 + Math.random() * 0.45).toFixed(2));
    item.style.setProperty("--drift-x", `${(Math.random() * 70 - 35).toFixed(0)}px`);
    item.style.setProperty("--spin", `${(Math.random() * 50 - 25).toFixed(0)}deg`);

    layer.appendChild(item);
  }
}

/* ---------- 3. Parallax suave nas nuvens ao rolar ---------- */
function initParallaxClouds() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const clouds = document.querySelectorAll(".cloud");
  let ticking = false;

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          clouds.forEach((cloud, index) => {
            const speed = (index + 1) * 0.04;
            cloud.style.transform = `translate3d(0, ${y * speed}px, 0)`;
          });
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );
}

/* ---------- 4. Player Musical (Compatível com Safari iOS) ---------- */
function initMusicPlayer() {
  const audio = document.getElementById("bg-audio");
  const playBtn = document.getElementById("play-pause-btn");
  const playIcon = document.getElementById("play-icon");
  const progressBar = document.getElementById("progress-bar");
  const volumeBar = document.getElementById("volume-bar");
  const muteBtn = document.getElementById("mute-btn");
  const currentTimeEl = document.getElementById("current-time");
  const durationTimeEl = document.getElementById("duration-time");
  const hintEl = document.getElementById("music-hint");
  const iconBox = document.getElementById("music-icon-box");
  const notesContainer = document.getElementById("music-notes");

  if (!audio || !playBtn) return;

  let notesInterval = null;
  audio.volume = parseFloat(volumeBar.value);

  const formatTime = (sec) => {
    if (!Number.isFinite(sec)) return "00:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const spawnNote = () => {
    const note = document.createElement("span");
    note.className = "mini-note";
    note.textContent = Math.random() > 0.5 ? "♪" : "♫";
    note.style.left = `${18 + Math.random() * 68}%`;
    notesContainer.appendChild(note);
    setTimeout(() => note.remove(), 2200);
  };

  playBtn.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        playIcon.textContent = "❚❚";
        hintEl.textContent = "Tocando agora ♡";
        iconBox.classList.add("is-playing");
        if (!notesInterval) notesInterval = setInterval(spawnNote, 650);
      } catch (err) {
        hintEl.textContent = "Adicione o arquivo assets/audio/musica.mp3";
      }
    } else {
      audio.pause();
      playIcon.textContent = "▶";
      hintEl.textContent = "Pausada";
      iconBox.classList.remove("is-playing");
      clearInterval(notesInterval);
      notesInterval = null;
    }
  });

  audio.addEventListener("loadedmetadata", () => {
    durationTimeEl.textContent = formatTime(audio.duration);
  });

  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    progressBar.value = (audio.currentTime / audio.duration) * 100;
    currentTimeEl.textContent = formatTime(audio.currentTime);
  });

  audio.addEventListener("ended", () => {
    playIcon.textContent = "▶";
    iconBox.classList.remove("is-playing");
    clearInterval(notesInterval);
    notesInterval = null;
  });

  progressBar.addEventListener("input", () => {
    if (!audio.duration) return;
    audio.currentTime = (progressBar.value / 100) * audio.duration;
  });

  volumeBar.addEventListener("input", () => {
    audio.volume = parseFloat(volumeBar.value);
    muteBtn.textContent = audio.volume === 0 ? "🔇" : "🔊";
  });

  muteBtn.addEventListener("click", () => {
    audio.muted = !audio.muted;
    muteBtn.textContent = audio.muted ? "🔇" : "🔊";
  });
}

/* ---------- 5. Efeito de Brilho nas Polaroids ao Tocar ---------- */
function initPolaroidGlow() {
  const cards = document.querySelectorAll(".polaroid");
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      cards.forEach((c) => c.classList.remove("active-glow"));
      card.classList.toggle("active-glow");
    });
  });
}

/* ---------- 6. Explosão de Corações no Botão Final ---------- */
function initForeverButton() {
  const btn = document.getElementById("forever-btn");
  const burstLayer = document.getElementById("burst-layer");
  if (!btn || !burstLayer) return;

  btn.addEventListener("click", (e) => {
    const rect = btn.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;
    const icons = ["♡", "❤", "💖", "✨", "∞"];

    for (let i = 0; i < 24; i++) {
      const heart = document.createElement("span");
      heart.className = "burst-heart";
      heart.textContent = icons[i % icons.length];
      heart.style.left = `${originX}px`;
      heart.style.top = `${originY}px`;

      const angle = (Math.PI * 2 * i) / 24 + Math.random() * 0.25;
      const distance = 90 + Math.random() * 140;
      heart.style.setProperty("--bx", `${Math.cos(angle) * distance}px`);
      heart.style.setProperty("--by", `${Math.sin(angle) * distance - 40}px`);
      heart.style.setProperty("--br", `${(Math.random() * 60 - 30).toFixed(0)}deg`);

      burstLayer.appendChild(heart);
      setTimeout(() => heart.remove(), 1850);
    }

    btn.textContent = "♡ Eu te amo, Talita! ♡";
  });
}

/* ---------- 7. Contador Opcional (se data for configurada) ---------- */
function initOptionalCounter() {
  if (!RELATIONSHIP_START_DATE) return;
  const start = new Date(`${RELATIONSHIP_START_DATE}T00:00:00`);
  if (Number.isNaN(start.getTime())) return;

  const box = document.getElementById("relationship-counter");
  const daysEl = document.getElementById("cnt-days");
  const hoursEl = document.getElementById("cnt-hours");
  const minutesEl = document.getElementById("cnt-minutes");
  if (!box) return;

  box.hidden = false;

  const update = () => {
    const diff = Date.now() - start.getTime();
    if (diff < 0) return;
    daysEl.textContent = Math.floor(diff / (1000 * 60 * 60 * 24));
    hoursEl.textContent = Math.floor((diff / (1000 * 60 * 60)) % 24);
    minutesEl.textContent = Math.floor((diff / (1000 * 60)) % 60);
  };

  update();
  setInterval(update, 60000);
}

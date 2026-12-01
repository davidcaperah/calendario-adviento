/**
 * Arranque de la experiencia: portada, nieve, música local
 */

document.addEventListener("DOMContentLoaded", () => {
  const cover = document.getElementById("cover");
  const app = document.getElementById("app");
  const calendar = document.getElementById("calendar");
  const startBtn = document.getElementById("startBtn");
  const musicBtn = document.getElementById("musicBtn");
  const modal = document.getElementById("modal");
  const audioPlayer = document.getElementById("audioPlayer");
  const audioToggle = document.getElementById("audioToggle");
  const audio = document.getElementById("bgAudio");
  const progress = document.getElementById("audioProgress");

  createSnowflakes();
  Calendar.render(calendar);

  // Revisa desbloqueos (por si llega la hora 7:00 p. m. sin recargar)
  window.setInterval(() => Calendar.render(calendar), 30000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) Calendar.render(calendar);
  });

  audio.volume = 0.85;

  function syncMusicUI() {
    const playing = !audio.paused;
    musicBtn.setAttribute("aria-pressed", String(playing));
    musicBtn.querySelector(".music-label").textContent = playing ? "Sonando" : "Música";
    audioToggle.textContent = playing ? "❚❚" : "▶";
    audioToggle.setAttribute("aria-label", playing ? "Pausar música" : "Reproducir música");
    audioPlayer.classList.toggle("is-playing", playing);
  }

  async function playMusic() {
    audioPlayer.hidden = false;
    audioPlayer.classList.add("is-visible");
    try {
      await audio.play();
    } catch {
      // Si el navegador bloquea autoplay, el usuario puede darle play al botón
    }
    syncMusicUI();
  }

  function pauseMusic() {
    audio.pause();
    syncMusicUI();
  }

  async function toggleMusic() {
    if (audio.paused) await playMusic();
    else pauseMusic();
  }

  const book = document.getElementById("book");
  let opening = false;

  function spawnBookHearts() {
    const stage = cover.querySelector(".book-stage") || cover;
    for (let i = 0; i < 10; i++) {
      const heart = document.createElement("span");
      heart.className = "heart-float";
      heart.textContent = i % 2 === 0 ? "♥" : "✦";
      heart.style.left = `${18 + Math.random() * 64}%`;
      heart.style.bottom = `${18 + Math.random() * 35}%`;
      heart.style.animationDelay = `${1.5 + Math.random() * 8}s`;
      heart.style.fontSize = `${0.75 + Math.random() * 0.55}rem`;
      heart.style.color = "rgba(234, 203, 145, 0.55)";
      stage.appendChild(heart);
      window.setTimeout(() => heart.remove(), 14000);
    }
  }

  startBtn.addEventListener("click", () => {
    if (opening) return;
    opening = true;
    startBtn.disabled = true;

    playMusic();
    book.classList.add("is-opening");
    spawnBookHearts();

    // Apertura cinematográfica (~15s)
    window.setTimeout(() => {
      cover.classList.add("is-fading");
      app.classList.remove("is-hidden");
      app.removeAttribute("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 15000);

    window.setTimeout(() => {
      cover.classList.add("is-hidden");
      cover.setAttribute("hidden", "");
    }, 16400);
  });

  musicBtn.addEventListener("click", toggleMusic);
  audioToggle.addEventListener("click", toggleMusic);

  audio.addEventListener("play", syncMusicUI);
  audio.addEventListener("pause", syncMusicUI);
  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    progress.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
  });

  modal.addEventListener("click", (e) => {
    if (e.target.dataset.close === "true") {
      Calendar.closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      Calendar.closeModal();
    }
  });
});

function createSnowflakes() {
  const layer = document.getElementById("snowLayer");
  if (!layer) return;

  const glyphs = ["❄", "✦", "·", "✧"];
  const total = window.matchMedia("(max-width: 600px)").matches ? 18 : 28;

  for (let i = 0; i < total; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = glyphs[i % glyphs.length];
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${7 + Math.random() * 10}px`;
    flake.style.animationDuration = `${9 + Math.random() * 14}s`;
    flake.style.animationDelay = `${Math.random() * 10}s`;
    flake.style.opacity = String(0.35 + Math.random() * 0.45);
    layer.appendChild(flake);
  }
}

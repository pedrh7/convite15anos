const EVENT_DATE = new Date(2026, 9, 24, 19, 0, 0);
const MUSIC_VOLUME = 0.38;

const opening = document.getElementById("opening");
const enterButton = document.getElementById("enterButton");
const portal = document.getElementById("portal");
const mainContent = document.getElementById("mainContent");
const music = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicButton");

function createParticles() {
  const container = document.getElementById("particles");
  const amount = window.innerWidth <= 600 ? 28 : 48;

  for (let i = 0; i < amount; i++) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "vw";
    particle.style.animationDuration = 7 + Math.random() * 9 + "s";
    particle.style.animationDelay = -Math.random() * 12 + "s";
    container.appendChild(particle);
  }
}

function startMusic() {
  if (!music) return;

  music.volume = 0;

  const promise = music.play();

  if (promise) {
    promise.catch(() => {
      musicButton.classList.add("paused");
    });
  }

  let volume = 0;
  const fade = setInterval(() => {
    volume += 0.025;
    music.volume = Math.min(volume, MUSIC_VOLUME);

    if (volume >= MUSIC_VOLUME) {
      clearInterval(fade);
    }
  }, 80);
}

function enterSite() {
  enterButton.disabled = true;
  portal.classList.add("active");

  startMusic();

  setTimeout(() => {
    opening.classList.add("hide");
    mainContent.hidden = false;
    portal.classList.remove("active");

    window.scrollTo({
      top: 0,
      behavior: "instant"
    });

    setupReveal();
  }, 2200);
}

function setupReveal() {
  const elements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach(el => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.14
    }
  );

  elements.forEach(el => observer.observe(el));
}

function updateCountdown() {
  const distance = EVENT_DATE - new Date();

  if (distance <= 0) {
    setTime("days", 0);
    setTime("hours", 0);
    setTime("minutes", 0);
    setTime("seconds", 0);
    return;
  }

  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance / 3600000) % 24);
  const minutes = Math.floor((distance / 60000) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  setTime("days", days);
  setTime("hours", hours);
  setTime("minutes", minutes);
  setTime("seconds", seconds);
}

function setTime(id, value) {
  document.getElementById(id).textContent = String(value).padStart(2, "0");
}

enterButton.addEventListener("click", enterSite);

musicButton.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    music.volume = MUSIC_VOLUME;
    musicButton.classList.remove("paused");
  } else {
    music.pause();
    musicButton.classList.add("paused");
  }
});

createParticles();
updateCountdown();
setInterval(updateCountdown, 1000);

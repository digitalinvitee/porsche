/* DIGITAL AD INTRO */

const adIntro = document.getElementById("adIntro");
const adImages = document.querySelectorAll(".ad-bg");
const adHeadline = document.getElementById("adHeadline");
const enterBtn = document.getElementById("enterBtn");
const site = document.getElementById("site");

const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicText = document.getElementById("musicText");

const headlines = [
  "Private Preview",
  "Stuttgart 2026",
  "Invitation Only",
  "Design in Silence",
  "Reserved Access",
  "Before the Reveal",
  "A First Look",
  "Welcome"
];

let current = 0;
let introFinished = false;
let musicPlaying = false;

/* INTRO SLIDES */

function showIntroSlide(index) {
  adImages.forEach((img) => img.classList.remove("active"));

  if (adImages[index]) {
    adImages[index].classList.add("active");
  }

  if (adHeadline && headlines[index]) {
    adHeadline.textContent = headlines[index];
  }
}

const introInterval = setInterval(() => {
  current++;

  if (current >= adImages.length) {
    finishIntro();
    return;
  }

  showIntroSlide(current);
}, 1900);

function finishIntro() {
  if (introFinished) return;

  introFinished = true;
  clearInterval(introInterval);

  if (adIntro) adIntro.classList.add("hide");
  if (site) site.classList.add("visible");

  playMusic();
}

if (enterBtn) {
  enterBtn.addEventListener("click", finishIntro);
}

/* MUSIC */

function playMusic() {
  if (!bgMusic) return;

  bgMusic.volume = 0.35;

  bgMusic.play()
    .then(() => {
      musicPlaying = true;
      if (musicText) musicText.textContent = "Sound On";
    })
    .catch(() => {
      musicPlaying = false;
      if (musicText) musicText.textContent = "Sound Off";
    });
}

function pauseMusic() {
  if (!bgMusic) return;

  bgMusic.pause();
  musicPlaying = false;

  if (musicText) musicText.textContent = "Sound Off";
}

if (musicToggle) {
  musicToggle.addEventListener("click", (e) => {
    e.stopPropagation();

    if (musicPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  });
}

document.addEventListener(
  "click",
  () => {
    if (!musicPlaying) playMusic();
  },
  { once: true }
);

/* LANGUAGE SWITCH */

const langButtons = document.querySelectorAll(".lang button");
let currentLang = "en";

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  langButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.querySelectorAll("[data-en]").forEach((el) => {
    if (el.dataset[lang]) {
      el.textContent = el.dataset[lang];
    }
  });

  document.querySelectorAll("[data-en-placeholder]").forEach((el) => {
    const key = `${lang}Placeholder`;

    if (el.dataset[key]) {
      el.placeholder = el.dataset[key];
    }
  });
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setLanguage(btn.dataset.lang);
  });
});

/* REVEAL ON SCROLL */

const revealItems = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.16
  }
);

revealItems.forEach((item) => observer.observe(item));

/* COUNTDOWN */

const eventDate = new Date("2026-09-18T18:00:00").getTime();

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function updateCountdown() {
  const now = new Date().getTime();
  const distance = eventDate - now;

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  if (distance <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* RSVP DEMO */

const form = document.querySelector(".rsvp-form");
const formMessage = document.getElementById("formMessage");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (formMessage) {
      formMessage.textContent =
        currentLang === "de"
          ? "Vielen Dank. Ihre Antwort wurde gespeichert."
          : "Thank you. Your response has been saved.";
    }

    form.reset();
  });
}
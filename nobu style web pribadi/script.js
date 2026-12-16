/* ==========================================================
   Poster Oda Nobunaga
   1. Pengaturan (ubah di sini)
   2. Timer gaya VCR
   3. Efek glitch acak
   4. Fallback gambar yang belum ada
   ========================================================== */

/* 1. Pengaturan */
const CONFIG = {
  timerStart: "00:02:20",   // waktu awal timer di kiri atas (JJ:MM:DD)
  glitchMinMs: 2500,        // jeda glitch tercepat
  glitchMaxMs: 6000,        // jeda glitch terlama
  glitchDurationMs: 280     // lama satu kali glitch
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* 2. Timer: berjalan naik tiap detik seperti layar kamera */
const pad = (n) => String(n).padStart(2, "0");

function parseTime(text) {
  const [h, m, s] = text.split(":").map(Number);
  return h * 3600 + m * 60 + s;
}

function formatTime(total) {
  const h = Math.floor(total / 3600) % 100;
  const m = Math.floor(total / 60) % 60;
  const s = total % 60;
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}

function startTimer(element, startText) {
  let seconds = parseTime(startText);
  element.textContent = formatTime(seconds);
  if (reduceMotion) return;          // tetap diam jika pengguna mengurangi gerakan

  setInterval(() => {
    seconds += 1;
    element.textContent = formatTime(seconds);
  }, 1000);
}

/* 3. Glitch acak: judul dan karakter bergeser, muncul garis warna */
const randomBetween = (min, max) => min + Math.random() * (max - min);

function glitchOnce(poster, layer) {
  poster.classList.add("is-glitching");

  const colors = ["rgba(255,30,60,.35)", "rgba(0,220,255,.25)", "rgba(255,255,255,.2)"];
  const barCount = 2 + Math.floor(Math.random() * 3);

  for (let i = 0; i < barCount; i++) {
    const bar = document.createElement("div");
    bar.className = "glitch-bar";
    bar.style.top = `${randomBetween(0, 95)}%`;
    bar.style.height = `${randomBetween(0.5, 4)}%`;
    bar.style.background = colors[i % colors.length];
    bar.style.transform = `translateX(${randomBetween(-4, 4)}%)`;
    layer.appendChild(bar);
  }

  setTimeout(() => {
    poster.classList.remove("is-glitching");
    layer.replaceChildren();
  }, CONFIG.glitchDurationMs);
}

function scheduleGlitch(poster, layer) {
  const wait = randomBetween(CONFIG.glitchMinMs, CONFIG.glitchMaxMs);
  setTimeout(() => {
    glitchOnce(poster, layer);
    scheduleGlitch(poster, layer);
  }, wait);
}

/* 4. Jika file gambar belum ada, tampilkan kotak placeholder */
function setupImageFallback() {
  document.querySelectorAll(".panel img, .character img").forEach((img) => {
    const markEmpty = () => img.parentElement.classList.add("is-empty");
    img.addEventListener("error", markEmpty);
    if (img.complete && img.naturalWidth === 0) markEmpty();
  });
}

/* Jalankan */
document.addEventListener("DOMContentLoaded", () => {
  const poster = document.getElementById("poster");
  const layer = document.getElementById("glitchLayer");

  startTimer(document.getElementById("timer"), CONFIG.timerStart);
  setupImageFallback();
  if (!reduceMotion) scheduleGlitch(poster, layer);
});
// 1. Interaksi klik pada 12 kotak projek
const projectCards = document.querySelectorAll(".project-card");
const projectPreview = document.getElementById("projectPreview");

projectCards.forEach((card) => {
  card.addEventListener("click", () => {
    projectCards.forEach((c) => c.classList.remove("active"));
    card.classList.add("active");

    const title = card.dataset.title;
    const desc = card.dataset.desc;
    projectPreview.textContent = `> ${title}: ${desc}`;
  });
});

// 2. Menggambar Radar Chart Skill (Tema Dark VHS Merah Darah)
const canvas = document.getElementById("skillRadar");
if (canvas) {
  const ctx = canvas.getContext("2d");
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const maxRadius = 90;

  const stats = [
    { label: "HTML", value: 0.85 },
    { label: "CSS", value: 0.75 },
    { label: "JS", value: 0.6 },
    { label: "GIT", value: 0.65 },
    { label: "UI", value: 0.7 },
    { label: "LOGIC", value: 0.8 },
  ];

  const total = stats.length;
  const angleStep = (Math.PI * 2) / total;

  // Jaring heksagon abu-abu gelap
  for (let level = 1; level <= 4; level++) {
    const r = (maxRadius / 4) * level;
    ctx.beginPath();
    for (let i = 0; i < total; i++) {
      const angle = i * angleStep - Math.PI / 2;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = level === 4 ? "#71717a" : "#27272a";
    ctx.lineWidth = level === 4 ? 1.5 : 1;
    ctx.stroke();
  }

  // Garis sumbu & label teks putih
  ctx.font = "bold 11px Consolas, monospace";
  ctx.fillStyle = "#f4f4f5";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  stats.forEach((stat, i) => {
    const angle = i * angleStep - Math.PI / 2;
    const x = cx + Math.cos(angle) * maxRadius;
    const y = cy + Math.sin(angle) * maxRadius;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(x, y);
    ctx.strokeStyle = "#27272a";
    ctx.stroke();

    const lx = cx + Math.cos(angle) * (maxRadius + 24);
    const ly = cy + Math.sin(angle) * (maxRadius + 24);
    ctx.fillText(stat.label, lx, ly);
  });

  // Area nilai statistik merah menyala transparan
  ctx.beginPath();
  stats.forEach((stat, i) => {
    const angle = i * angleStep - Math.PI / 2;
    const r = maxRadius * stat.value;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = "rgba(185, 28, 28, 0.45)";
  ctx.fill();
  ctx.strokeStyle = "#ef4444";
  ctx.lineWidth = 2;
  ctx.stroke();
}

// 3. Simulasi kirim pesan pada form kontak
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    formStatus.textContent = `> REC // Terima kasih, ${name}. Pesan tercatat (simulasi).`;
    contactForm.reset();
  });
}
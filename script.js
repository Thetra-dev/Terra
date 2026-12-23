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
    { label: "CSS", value: 0.70 },
    { label: "JS", value: 0.6 },
    { label: "C++", value: 0.90 },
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

// 3. Kirim pesan & tampilkan daftar komentar dari endpoint eksternal
const COMMENTS_ENDPOINT = "URL_ENDPOINT_KAMU"; // Ganti dengan URL endpoint kamu

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const commentList = document.getElementById("commentList");
const commentCount = document.getElementById("commentCount");

function renderComments(comments) {
  if (!commentList) return;
  commentList.innerHTML = "";

  if (commentCount) {
    commentCount.textContent = `${comments.length} PESAN`;
  }

  if (!comments.length) {
    const empty = document.createElement("p");
    empty.className = "comment-empty";
    empty.textContent = "> Belum ada komentar. Jadi yang pertama menulis!";
    commentList.appendChild(empty);
    return;
  }

  comments.forEach((item) => {
    const card = document.createElement("article");
    card.className = "comment-item";

    const meta = document.createElement("div");
    meta.className = "comment-meta";

    const author = document.createElement("span");
    author.className = "comment-author";
    author.textContent = item.name || "Anonim";

    const time = document.createElement("span");
    time.className = "comment-time";
    time.textContent = item.createdAt
      ? new Date(item.createdAt).toLocaleString("id-ID")
      : "";

    const body = document.createElement("p");
    body.className = "comment-body";
    body.textContent = item.message || "";

    meta.append(author, time);
    card.append(meta, body);
    commentList.appendChild(card);
  });
}

async function loadComments() {
  if (!commentList) return;

  if (!COMMENTS_ENDPOINT || COMMENTS_ENDPOINT === "URL_ENDPOINT_KAMU") {
    commentList.innerHTML = "";
    const info = document.createElement("p");
    info.className = "comment-empty";
    info.textContent = "> Isi COMMENTS_ENDPOINT di script.js untuk memuat komentar.";
    commentList.appendChild(info);
    return;
  }

  try {
    const res = await fetch(COMMENTS_ENDPOINT);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    // Jika endpoint mengembalikan { comments: [...] }, ganti menjadi: data.comments || []
    renderComments(Array.isArray(data) ? data : []);
  } catch (err) {
    commentList.innerHTML = "";
    const errText = document.createElement("p");
    errText.className = "comment-empty";
    errText.textContent = "> Gagal memuat komentar dari server.";
    commentList.appendChild(errText);
  }
}

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const payload = {
      name: document.getElementById("senderName").value.trim(),
      email: document.getElementById("senderEmail").value.trim(),
      message: document.getElementById("senderMessage").value.trim(),
    };

    if (!COMMENTS_ENDPOINT || COMMENTS_ENDPOINT === "URL_ENDPOINT_KAMU") {
      formStatus.textContent = "> WARN // COMMENTS_ENDPOINT belum diisi.";
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    formStatus.textContent = "> REC // Mengirim pesan...";

    try {
      const res = await fetch(COMMENTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      formStatus.textContent = `> REC // Terima kasih, ${payload.name}. Pesan terkirim.`;
      contactForm.reset();
      await loadComments();
    } catch (err) {
      formStatus.textContent = "> ERR // Gagal mengirim pesan. Coba lagi.";
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

loadComments();
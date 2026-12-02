/* =========================================================
   A NIGHT MADE JUST FOR YOU — script.js
   Bagian 1 (CONFIG) adalah satu-satunya yang perlu kamu edit.
   ========================================================= */

/* ---------- 1. CONFIG: EDIT BAGIAN INI ---------- */
const CONFIG = {
  // Nama pacarmu (tampil di bagian Happy Birthday)
  name: "M. Harist Dzulkifli",

  // Pesan yang diketik satu per satu di halaman utama
  typingLines: [
    "Hari ini dunia merayakan kelahiranmu, dan aku merayakan keberuntunganku.",
    "Terima kasih sudah menjadi rumah paling tenang untukku.",
    "Hari ini, semuanya tentang kamu."
  ],

  // Pesan setelah semua lilin padam
  wishText: "Make a wish. Aku sudah punya satu: kamu.",

  // Surat cinta (ganti dengan tulisanmu sendiri)
  letter: {
    greeting: "Untuk seseorang yang selalu punya tempat spesial di hatiku,",
    paragraphs: [
      "Happy birthday, mas sayang! ❤️",
      "Adek mungkin nggak selalu pandai mengungkapkan perasaan lewat kata-kata, tapi ada satu hal yang ingin selalu mas tahu, adek bersyukur karena semesta pernah mempertemukan kita. Terima kasih sudah hadir dan menjadi bagian dari hari-hari adek. Dari sekian banyak hal yang terjadi dalam hidup, mengenal mas adalah salah satu hal yang paling adek syukuri. Bahkan hal-hal sederhana yang kita lakukan bersama bisa menjadi sesuatu yang berarti dan punya tempat tersendiri di ingatan adek.",
      "Ada banyak momen yang sudah kita lewati bersama, baik yang dipenuhi tawa maupun saat keadaan tidak selalu berjalan sesuai harapan. Adek mungkin nggak bisa mengingat setiap detailnya, tetapi adek selalu menghargai setiap waktu yang kita habiskan bersama. Dari mas, adek belajar bahwa hubungan bukan tentang siapa yang paling sempurna, melainkan tentang dua orang yang mau saling memahami, menerima kekurangan, belajar, dan tetap memilih untuk bertahan serta tumbuh bersama.",
      "Di umur mas yang baru ini, adek berharap semoga semua hal baik selalu menemukan jalannya menuju mas sendiri. Semoga mas selalu diberi kesehatan, kebahagiaan, kekuatan, dan kemudahan dalam setiap langkah. Semoga semua impian yang sedang mas perjuangkan satu per satu bisa terwujud. Jangan terlalu keras sama diri sendiri, ya. Kalau suatu hari semuanya terasa melelahkan, ingat bahwa mas nggak harus selalu terlihat kuat. Adek berharap mas selalu punya alasan untuk tersenyum dan merasa bangga dengan diri mas sendiri.",
      "Terakhir, terima kasih sudah menjadi diri mas sendiri. Adek nggak tahu akan ada cerita seperti apa di depan nanti, tetapi adek berharap kita masih bisa saling menemani, merayakan hal-hal kecil, dan menciptakan lebih banyak kenangan bersama.",
      "Happy birthday, my favorite person. I'm so lucky to have you."
    ],
    closing: "Dengan seluruh sayangku,\nSileysa Faedatul Nuraini"
  },

  // Foto kenangan. Letakkan foto di folder "images" lalu ganti nama file di bawah.
  // Jika file belum ada, otomatis tampil kotak placeholder.
  memories: [
    { src: "images/foto1.png", caption: "Awal cerita kita" },
    { src: "images/foto2.png", caption: "Ini adek masih malu" },
    { src: "images/foto3.png", caption: "Pertama kali kita foto sedekat ini" },
    { src: "images/foto4.png", caption: "Jujur adek shock banget tiba-tiba mas ngerangkul adek waktu itu" },
    { src: "images/foto5.png", caption: "Adek suka foto ini, karena mas kelihatan manja banget ke adek" },
    { src: "images/foto6.png", caption: "Ini foto terakhir kita sebelum pisah kemaren, dan akan ada banyak foto lainnya" }
  ],

  // Alasan aku sayang kamu
  reasons: [
    { title: "Kerja keras mas", text: "Adek bangga lihat cara mas berjuang untuk mimpi mas sendiri." },
    { title: "Mas apa adanya", text: "Adek gak perlu berpura-pura ketika bersama mas." },
    { title: "Sikap dewasa mas", text: "Adek suka banget ketika mas bersikap dewasa. Tapi adek gak suka kalo mas marah-marah." },
  ],

  // Doa dan harapan
  wishes: [
    "Semoga mas panjang umur dan sehat selalu.",
    "Semoga rezeki mas selalu mengalir seperti air zam-zam.",
    "Semoga semua impian dan cita-cita mas tercapai.",
    "Semoga kebahagiaan dan keberuntungan selalu menemukan mas dimanapun dan kapanpun itu.",
    "Semoga setiap langkah mas dimudahkan.",
    "Semoga hubungan kita terus tumbuh menjadi lebih baik."
  ],

  // Pesan tersembunyi di bagian akhir
  finalLines: [
    "Kalau suatu hari mas ragu, ingat bahwa ada seseorang yang selalu memilih mas.",
    "Bukan karena mas sempurna, tapi karena mas adalah mas.",
    "Selamat ulang tahun. Terima kasih sudah ada."
  ]
};

/* ---------- Helper ---------- */
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.id);
  toast.id = setTimeout(() => t.classList.remove("show"), 3200);
}

/* ---------- 2. Latar langit: bintang, partikel, bintang jatuh ---------- */
const sky = $("#sky");
const sctx = sky.getContext("2d");
let W, H, stars = [], motes = [], shooting = null;

function buildSky() {
  W = sky.width = innerWidth;
  H = sky.height = innerHeight;
  const count = Math.min(220, Math.floor((W * H) / 7000));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    r: Math.random() * 1.3 + .3,
    t: Math.random() * Math.PI * 2, s: Math.random() * .02 + .005
  }));
  motes = Array.from({ length: 26 }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    r: Math.random() * 2.2 + 1, v: Math.random() * .25 + .08,
    a: Math.random() * .4 + .15
  }));
}

function drawSky() {
  sctx.clearRect(0, 0, W, H);
  for (const s of stars) {
    s.t += s.s;
    const a = .35 + Math.sin(s.t) * .35 + .3;
    sctx.beginPath();
    sctx.fillStyle = `rgba(230,235,245,${Math.max(0, Math.min(1, a))})`;
    sctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    sctx.fill();
  }
  for (const m of motes) {          // partikel emas yang melayang pelan
    m.y -= m.v;
    if (m.y < -10) { m.y = H + 10; m.x = Math.random() * W; }
    const g = sctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 5);
    g.addColorStop(0, `rgba(198,167,106,${m.a})`);
    g.addColorStop(1, "rgba(198,167,106,0)");
    sctx.fillStyle = g;
    sctx.beginPath();
    sctx.arc(m.x, m.y, m.r * 5, 0, Math.PI * 2);
    sctx.fill();
  }
  if (!shooting && !reduceMotion && Math.random() < .002) {   // bintang jatuh langka
    shooting = { x: Math.random() * W * .8, y: Math.random() * H * .4, l: 0 };
  }
  if (shooting) {
    shooting.x += 9; shooting.y += 4; shooting.l += 1;
    const g = sctx.createLinearGradient(shooting.x, shooting.y, shooting.x - 110, shooting.y - 49);
    g.addColorStop(0, "rgba(245,245,245,.9)");
    g.addColorStop(1, "rgba(245,245,245,0)");
    sctx.strokeStyle = g; sctx.lineWidth = 1.5;
    sctx.beginPath();
    sctx.moveTo(shooting.x, shooting.y);
    sctx.lineTo(shooting.x - 110, shooting.y - 49);
    sctx.stroke();
    if (shooting.l > 60) shooting = null;
  }
  requestAnimationFrame(drawSky);
}
buildSky();
addEventListener("resize", buildSky);
drawSky();

/* ---------- 3. Confetti ---------- */
const cv = $("#confetti");
const cctx = cv.getContext("2d");
let pieces = [], confettiRunning = false;
const CONFETTI_COLORS = ["#C6A76A", "#F5F5F5", "#C0C7D1", "#3b5a85", "#d8bd86"];

function sizeConfetti() { cv.width = innerWidth; cv.height = innerHeight; }
sizeConfetti();
addEventListener("resize", sizeConfetti);

function burst(amount = 140, originY = .35) {
  if (reduceMotion) return;
  for (let i = 0; i < amount; i++) {
    pieces.push({
      x: innerWidth / 2 + (Math.random() - .5) * innerWidth * .3,
      y: innerHeight * originY,
      vx: (Math.random() - .5) * 14, vy: Math.random() * -13 - 3,
      w: Math.random() * 8 + 5, h: Math.random() * 5 + 3,
      rot: Math.random() * 6, vr: (Math.random() - .5) * .35,
      c: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)]
    });
  }
  if (!confettiRunning) { confettiRunning = true; stepConfetti(); }
}

function stepConfetti() {
  cctx.clearRect(0, 0, cv.width, cv.height);
  pieces = pieces.filter(p => p.y < cv.height + 30);
  for (const p of pieces) {
    p.vy += .28; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
    cctx.save();
    cctx.translate(p.x, p.y);
    cctx.rotate(p.rot);
    cctx.fillStyle = p.c;
    cctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    cctx.restore();
  }
  if (pieces.length) requestAnimationFrame(stepConfetti);
  else { confettiRunning = false; cctx.clearRect(0, 0, cv.width, cv.height); }
}

/* ---------- 4. Balon ---------- */
const BALLOON_COLORS = ["#2a4468", "#C0C7D1", "#C6A76A", "#192B42", "#F5F5F5"];
function launchBalloons(n = 12) {
  if (reduceMotion) return;
  const box = $("#balloons");
  for (let i = 0; i < n; i++) {
    setTimeout(() => {
      const b = document.createElement("div");
      b.className = "balloon";
      b.style.left = Math.random() * 92 + "vw";
      b.style.setProperty("--c", BALLOON_COLORS[i % BALLOON_COLORS.length]);
      b.style.setProperty("--d", 11 + Math.random() * 7 + "s");
      b.addEventListener("click", () => { b.classList.add("pop"); setTimeout(() => b.remove(), 260); });
      b.addEventListener("animationend", e => { if (e.animationName === "float") b.remove(); });
      box.appendChild(b);
    }, i * 380);
  }
}

/* ---------- 5. Musik ---------- */
const bgm = $("#bgm");
const musicBtn = $("#musicBtn");
function setMusicUI(on) {
  musicBtn.classList.toggle("playing", on);
  musicBtn.setAttribute("aria-pressed", String(on));
  musicBtn.setAttribute("aria-label", on ? "Hentikan musik" : "Putar musik");
  $("#musicLabel").textContent = on ? "Jeda" : "Musik";
}
musicBtn.addEventListener("click", async () => {
  if (!bgm.paused) { bgm.pause(); setMusicUI(false); return; }
  try { await bgm.play(); setMusicUI(true); }
  catch { setMusicUI(false); toast("File musik belum ditemukan. Taruh music.mp3 di folder assets."); }
});
bgm.addEventListener("ended", () => setMusicUI(false));

/* ---------- 6. Render konten dari CONFIG ---------- */
function esc(s) { const d = document.createElement("div"); d.textContent = s; return d.innerHTML; }

function placeholderImg(i) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='500'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#192B42'/><stop offset='1' stop-color='#0B0D12'/></linearGradient></defs><rect width='400' height='500' fill='url(#g)'/><text x='200' y='245' fill='#C6A76A' font-family='Georgia,serif' font-size='28' text-anchor='middle'>Foto ${i + 1}</text><text x='200' y='282' fill='#C0C7D1' font-family='Georgia,serif' font-size='16' text-anchor='middle'>ganti dengan fotomu</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function renderContent() {
  $$("[data-name]").forEach(el => (el.textContent = CONFIG.name));

  $("#letterGreeting").textContent = CONFIG.letter.greeting;
  $("#letterBody").innerHTML = CONFIG.letter.paragraphs.map(p => `<p>${esc(p)}</p>`).join("");
  $("#letterClosing").textContent = CONFIG.letter.closing;

  $("#gallery").innerHTML = CONFIG.memories.map((m, i) => `
    <figure class="polaroid reveal" style="--r:${(i % 2 ? 1 : -1) * (1 + (i % 3))}deg" data-i="${i}" tabindex="0" role="button" aria-label="Buka foto: ${esc(m.caption)}">
      <img src="${esc(m.src)}" alt="${esc(m.caption)}" loading="lazy">
      <figcaption>${esc(m.caption)}</figcaption>
    </figure>`).join("");
  $$("#gallery img").forEach((img, i) => {
    img.addEventListener("error", () => { img.src = placeholderImg(i); }, { once: true });
  });

  $("#reasonGrid").innerHTML = CONFIG.reasons.map((r, i) => `
    <div class="reason reveal" style="--i:${i % 3}">
      <h3>${esc(r.title)}</h3><p>${esc(r.text)}</p>
    </div>`).join("");

  $("#wishList").innerHTML = CONFIG.wishes.map((w, i) => `<li class="reveal" style="--i:0">${esc(w)}</li>`).join("");
  $("#finalLines").innerHTML = CONFIG.finalLines.map(l => `<p>${esc(l)}</p>`).join("");
}
renderContent();

/* ---------- 7. Reveal saat scroll ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    io.unobserve(e.target);
    setTimeout(() => e.target.style.setProperty("--i", 0), 1800); // hilangkan delay agar hover tidak lambat
  });
}, { threshold: .15 });
$$(".reveal").forEach(el => io.observe(el));

/* ---------- 8. Opening -> halaman utama ---------- */
let started = false;
$("#enterBtn").addEventListener("click", async () => {
  if (started) return;
  started = true;
  burst(60, .5);
  $("#opening").classList.add("leaving");
  await sleep(reduceMotion ? 50 : 1000);
  $("#opening").hidden = true;
  $("#main").hidden = false;
  document.body.classList.remove("locked");
  scrollTo(0, 0);
  burst(160, .3);
  launchBalloons(12);
  typeLines();
});

/* ---------- 9. Efek mengetik ---------- */
async function typeLines() {
  const el = $("#typing");
  if (reduceMotion) { el.textContent = CONFIG.typingLines.join(" "); return; }
  while (true) {
    for (const line of CONFIG.typingLines) {
      for (const ch of line) { el.textContent += ch; await sleep(42); }
      await sleep(2200);
      while (el.textContent.length) { el.textContent = el.textContent.slice(0, -2); await sleep(14); }
      await sleep(400);
    }
  }
}

/* ---------- 10. Kue & lilin ---------- */
const candles = $$("[data-candle]");
const wishMsg = $("#wishMsg");
let wished = false;

function checkCandles() {
  const allOut = candles.every(c => c.classList.contains("out"));
  $("#blowBtn").hidden = allOut;
  $("#relightBtn").hidden = !allOut;
  if (allOut && !wished) {
    wished = true;
    wishMsg.textContent = CONFIG.wishText;
    wishMsg.classList.add("show");
    $("#cakeHint").textContent = "";
    burst(180, .45);
    launchBalloons(8);
  }
}
function snuff(c) { c.classList.add("out"); checkCandles(); }
candles.forEach(c => {
  c.addEventListener("click", () => snuff(c));
  c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); snuff(c); } });
});
$("#blowBtn").addEventListener("click", async () => {
  for (const c of candles) { if (!c.classList.contains("out")) { c.classList.add("out"); await sleep(260); } }
  checkCandles();
});
$("#relightBtn").addEventListener("click", () => {
  candles.forEach(c => c.classList.remove("out"));
  wished = false;
  wishMsg.classList.remove("show");
  $("#cakeHint").textContent = "Klik api lilin untuk memadamkannya, atau tiup sekaligus.";
  checkCandles();
});

/* ---------- 11. Surat ---------- */
$("#letterBtn").addEventListener("click", async e => {
  const btn = e.currentTarget;
  btn.hidden = true;
  $("#envelope").classList.add("open");
  await sleep(reduceMotion ? 50 : 1000);
  $("#envelope").classList.add("gone");
  await sleep(reduceMotion ? 50 : 500);
  $("#envelope").hidden = true;
  $("#paper").classList.add("show");
  $("#paper").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
});

/* ---------- 12. Lightbox galeri ---------- */
const lb = $("#lightbox");
let lastFocus = null;
function openLightbox(i) {
  const fig = $(`.polaroid[data-i="${i}"]`);
  lastFocus = fig;
  $("#lbImg").src = $("img", fig).src;
  $("#lbImg").alt = CONFIG.memories[i].caption;
  $("#lbCap").textContent = CONFIG.memories[i].caption;
  lb.hidden = false;
  $("#lbClose").focus();
}
function closeLightbox() { lb.hidden = true; if (lastFocus) lastFocus.focus(); }
$("#gallery").addEventListener("click", e => {
  const fig = e.target.closest(".polaroid");
  if (fig) openLightbox(fig.dataset.i);
});
$("#gallery").addEventListener("keydown", e => {
  const fig = e.target.closest(".polaroid");
  if (fig && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openLightbox(fig.dataset.i); }
});
$("#lbClose").addEventListener("click", closeLightbox);
lb.addEventListener("click", e => { if (e.target === lb) closeLightbox(); });
addEventListener("keydown", e => { if (e.key === "Escape" && !lb.hidden) closeLightbox(); });

/* ---------- 13. Final surprise ---------- */
let finalDone = false;
$("#finalBtn").addEventListener("click", async e => {
  if (finalDone) return;
  finalDone = true;
  e.currentTarget.hidden = true;
  $("#finalReveal").classList.add("show");
  await sleep(reduceMotion ? 50 : 900);
  for (const p of $$("#finalLines p")) { p.classList.add("in"); await sleep(reduceMotion ? 50 : 1700); }
  $(".final-love").classList.add("in");
  burst(220, .5);
  launchBalloons(10);
});
// Cloudflare Worker URL for the permanent worldwide leaderboard
const LEADERBOARD_API = "https://blue-firefly-5688.ecsarmiento03.workers.dev";

/* ---------- 1. LEARN ABOUT DOGS ---------- */
const breeds = [
  { name: "Border Collie", group: "smart", emoji: "🐕", fact: "Widely considered the smartest dog breed; can learn a new command in under 5 repetitions." },
  { name: "Samoyed", group: "fluffy", emoji: "☁️", fact: "Famous for their thick white coat and the cheerful 'Sammy smile' that prevents drool from freezing." },
  { name: "Golden Retriever", group: "family", emoji: "🦮", fact: "Gentle, loyal, and originally bred in Scotland to retrieve waterfowl gently." },
  { name: "Poodle", group: "smart", emoji: "🐩", fact: "Extremely intelligent water retrievers with low-shedding curly coats." },
  { name: "Pomeranian", group: "fluffy", emoji: "🧸", fact: "Tiny fluffy descendants of large Arctic sled dogs, full of energy and personality." },
  { name: "Beagle", group: "family", emoji: "🐶", fact: "Has around 220 million scent receptors—about 44 times more than humans!" }
];

const breedGrid = document.getElementById("breed-grid");

function renderBreeds(filter = "all") {
  const list = filter === "all" ? breeds : breeds.filter(b => b.group === filter);
  breedGrid.innerHTML = list.map(b => `
    <article class="dog-card" title="Click to read aloud!">
      <div class="emoji">${b.emoji}</div>
      <h3>${b.name}</h3>
      <p class="fact">${b.fact}</p>
    </article>
  `).join("");
}

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderBreeds(btn.dataset.group);
  });
});

renderBreeds();

/* ---------- 2. INTERACTIVE QUIZ ---------- */
const quizData = [
  {
    q: "How many scent receptors do dogs roughly have compared to humans?",
    options: ["About the same", "Around 10,000 times more", "Half as many"],
    answer: 1
  },
  {
    q: "Which sense is the first to develop in a newborn puppy?",
    options: ["Sight", "Hearing", "Touch"],
    answer: 2
  },
  {
    q: "Why do dogs have wet noses?",
    options: ["To absorb scent chemicals better", "To scare cats", "Because they drink with their nose"],
    answer: 0
  }
];

let quizIndex = 0;
const qEl = document.getElementById("quiz-question");
const optEl = document.getElementById("quiz-options");
const fbEl = document.getElementById("quiz-feedback");
const nextBtn = document.getElementById("next-quiz-btn");

function loadQuiz() {
  const item = quizData[quizIndex];
  qEl.textContent = item.q;
  fbEl.textContent = "";
  nextBtn.classList.add("hidden");
  optEl.innerHTML = "";
  item.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option";
    btn.textContent = opt;
    btn.onclick = () => {
      if (i === item.answer) {
        fbEl.textContent = "✅ Correct! Good hooman!";
        fbEl.style.color = "#15803d";
      } else {
        fbEl.textContent = `❌ Oops! The answer is: ${item.options[item.answer]}`;
        fbEl.style.color = "#b91c1c";
      }
      nextBtn.classList.remove("hidden");
    };
    optEl.appendChild(btn);
  });
}

nextBtn.addEventListener("click", () => {
  quizIndex = (quizIndex + 1) % quizData.length;
  loadQuiz();
});

loadQuiz();

/* ---------- 3. FLYING DOG (FLUFFY EDITION) GAME ---------- */
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("current-score");
const localBestEl = document.getElementById("local-best");
const startBtn = document.getElementById("start-btn");

let dog = { x: 90, y: 240, vy: 0, radius: 18 };
let pipes = [];
let frame = 0;
let score = 0;
let bestScore = Number(localStorage.getItem("flyingDogBest") || 0);
let running = false;
let gameOver = false;
let animationId;

localBestEl.textContent = bestScore;

function resetGame() {
  dog = { x: 90, y: 240, vy: 0, radius: 18 };
  pipes = [];
  frame = 0;
  score = 0;
  gameOver = false;
  running = true;
  scoreEl.textContent = "0";
  cancelAnimationFrame(animationId);
  loop();
}

function flap() {
  if (!running) {
    resetGame();
    return;
  }
  if (!gameOver) {
    dog.vy = -7.2;
  }
}

canvas.addEventListener("pointerdown", flap);
window.addEventListener("keydown", (e) => {
  if (e.code === "Space" && document.activeElement.tagName !== "INPUT") {
    e.preventDefault();
    flap();
  }
});
startBtn.addEventListener("click", resetGame);

function drawBackground() {
  const sky = ctx.createLinearGradient(0, 0, 0, canvas.height);
  sky.addColorStop(0, "#7dd3fc");
  sky.addColorStop(1, "#e0f2fe");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Fluffy clouds
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  const cloudX = (frame * 0.5) % (canvas.width + 120);
  drawCloud(canvas.width - cloudX + 40, 80);
  drawCloud((canvas.width - cloudX + 260) % (canvas.width + 120) - 60, 150);

  // Grass ground
  ctx.fillStyle = "#22c55e";
  ctx.fillRect(0, canvas.height - 40, canvas.width, 40);
  ctx.fillStyle = "#16a34a";
  ctx.fillRect(0, canvas.height - 40, canvas.width, 8);
}

function drawCloud(x, y) {
  ctx.beginPath();
  ctx.arc(x, y, 18, 0, Math.PI * 2);
  ctx.arc(x + 20, y - 6, 22, 0, Math.PI * 2);
  ctx.arc(x + 42, y, 18, 0, Math.PI * 2);
  ctx.fill();
}

function drawFluffyDog() {
  ctx.save();
  ctx.translate(dog.x, dog.y);
  ctx.rotate(Math.min(Math.max(dog.vy * 0.05, -0.45), 0.55));

  // Tiny wing
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.ellipse(-8, 2 + Math.sin(frame * 0.35) * 3, 12, 7, -0.3, 0, Math.PI * 2);
  ctx.fill();

  // Fluffy body/head
  ctx.fillStyle = "#fff8eb";
  ctx.beginPath();
  ctx.arc(0, 0, dog.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#d9a05b";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Floppy ear
  ctx.fillStyle = "#c27d38";
  ctx.beginPath();
  ctx.ellipse(-8, -4, 7, 11, 0.4, 0, Math.PI * 2);
  ctx.fill();

  // Eye & nose
  ctx.fillStyle = "#1f2937";
  ctx.beginPath();
  ctx.arc(7, -5, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(16, 1, 3.2, 0, Math.PI * 2);
  ctx.fill();

  // Smile
  ctx.strokeStyle = "#1f2937";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(10, 4, 4, 0, Math.PI);
  ctx.stroke();

  ctx.restore();
}

function drawPipes() {
  pipes.forEach(p => {
    ctx.fillStyle = "#f97316";
    // Top gate
    ctx.fillRect(p.x, 0, p.w, p.top);
    // Bottom gate
    ctx.fillRect(p.x, p.top + p.gap, p.w, canvas.height - p.top - p.gap - 40);
    // Caps
    ctx.fillStyle = "#ea580c";
    ctx.fillRect(p.x - 4, p.top - 16, p.w + 8, 16);
    ctx.fillRect(p.x - 4, p.top + p.gap, p.w + 8, 16);
  });
}

function update() {
  frame++;
  dog.vy += 0.38;
  dog.y += dog.vy;

  if (frame % 95 === 0) {
    const gap = 145;
    const top = Math.floor(Math.random() * (canvas.height - gap - 160)) + 50;
    pipes.push({ x: canvas.width, w: 54, top, gap, passed: false });
  }

  pipes.forEach(p => {
    p.x -= 2.6;
    if (!p.passed && p.x + p.w < dog.x) {
      p.passed = true;
      score++;
      scoreEl.textContent = score;
      if (score > bestScore) {
        bestScore = score;
        localBestEl.textContent = bestScore;
        localStorage.setItem("flyingDogBest", bestScore);
      }
    }

    // Collision check
    if (
      dog.x + dog.radius > p.x &&
      dog.x - dog.radius < p.x + p.w &&
      (dog.y - dog.radius < p.top || dog.y + dog.radius > p.top + p.gap)
    ) {
      endGame();
    }
  });

  pipes = pipes.filter(p => p.x + p.w > -10);

  if (dog.y + dog.radius > canvas.height - 40 || dog.y - dog.radius < 0) {
    endGame();
  }
}

function endGame() {
  gameOver = true;
  running = false;
  ctx.fillStyle = "rgba(0,0,0,0.45)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";
  ctx.font = "bold 28px system-ui";
  ctx.textAlign = "center";
  ctx.fillText("Game Over! 🐶", canvas.width / 2, canvas.height / 2 - 12);
  ctx.font = "18px system-ui";
  ctx.fillText(`Score: ${score} — Tap or Start to retry`, canvas.width / 2, canvas.height / 2 + 22);
}

function loop() {
  drawBackground();
  drawPipes();
  drawFluffyDog();
  if (!gameOver) {
    update();
    animationId = requestAnimationFrame(loop);
  }
}

// Initial welcome frame
drawBackground();
drawFluffyDog();
ctx.fillStyle = "#1f2937";
ctx.font = "bold 22px system-ui";
ctx.textAlign = "center";
ctx.fillText("Tap / Space to Fly!", canvas.width / 2, 180);

/* ---------- 4. VIDEO RECORDING (MediaRecorder) ---------- */
const recordBtn = document.getElementById("record-btn");
const downloadLink = document.getElementById("download-video");
let mediaRecorder = null;
let recordedChunks = [];

recordBtn.addEventListener("click", () => {
  if (mediaRecorder && mediaRecorder.state === "recording") {
    mediaRecorder.stop();
    recordBtn.textContent = "⏺ Record Gameplay";
    recordBtn.classList.remove("recording");
    return;
  }

  const stream = canvas.captureStream(30);
  recordedChunks = [];
  mediaRecorder = new MediaRecorder(stream, { mimeType: "video/webm" });

  mediaRecorder.ondataavailable = (e) => {
    if (e.data.size > 0) recordedChunks.push(e.data);
  };

  mediaRecorder.onstop = () => {
    const blob = new Blob(recordedChunks, { type: "video/webm" });
    const url = URL.createObjectURL(blob);
    downloadLink.href = url;
    downloadLink.classList.remove("hidden");
  };

  mediaRecorder.start();
  recordBtn.textContent = "⏹ Stop Recording";
  recordBtn.classList.add("recording");
  downloadLink.classList.add("hidden");
});

/* ---------- 5. WORLDWIDE LEADERBOARD (Cloudflare Worker + localStorage fallback) ---------- */
const lbBody = document.getElementById("leaderboard-body");
const saveBtn = document.getElementById("save-score-btn");
const saveStatus = document.getElementById("save-status");

function getLocalBoard() {
  return JSON.parse(localStorage.getItem("flyingDogWorldFallback") || "[]");
}

function renderLeaderboard(rows) {
  if (!rows.length) {
    lbBody.innerHTML = `<tr><td colspan="5">No scores yet. Be the first!</td></tr>`;
    return;
  }
  lbBody.innerHTML = rows.slice(0, 20).map((r, i) => `
    <tr>
      <td><strong>#${i + 1}</strong></td>
      <td>${escapeHtml(r.name)}</td>
      <td>${escapeHtml(r.country || "GL")}</td>
      <td><strong>${Number(r.score)}</strong></td>
      <td>${new Date(r.date).toLocaleDateString()}</td>
    </tr>
  `).join("");
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, s => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[s]));
}

async function fetchLeaderboard() {
  try {
    const res = await fetch(LEADERBOARD_API);
    if (!res.ok) throw new Error("API unavailable");
    const data = await res.json();
    renderLeaderboard(Array.isArray(data) ? data : (data.scores || []));
  } catch {
    renderLeaderboard(getLocalBoard());
  }
}

saveBtn.addEventListener("click", async () => {
  const name = document.getElementById("player-name").value.trim() || "FluffyPlayer";
  const country = (document.getElementById("player-country").value.trim() || "GL").toUpperCase();
  const payload = { name, country, score: bestScore, date: new Date().toISOString() };

  saveStatus.textContent = "Saving...";
  try {
    const res = await fetch(LEADERBOARD_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("Failed");
    const updated = await res.json();
    renderLeaderboard(Array.isArray(updated) ? updated : (updated.scores || []));
    saveStatus.textContent = "✅ Saved to worldwide ranking!";
  } catch {
    const local = getLocalBoard();
    local.push(payload);
    local.sort((a, b) => b.score - a.score);
    localStorage.setItem("flyingDogWorldFallback", JSON.stringify(local.slice(0, 20)));
    renderLeaderboard(local);
    saveStatus.textContent = "⚠️ Worker not connected yet — saved locally!";
  }
});

document.getElementById("refresh-lb").addEventListener("click", fetchLeaderboard);
fetchLeaderboard();

/* ---------- 6. SOCIAL MEDIA SHARING ---------- */
function getShareText() {
  return `I scored ${bestScore} in Flying Dog on PawSky! 🐶✈️ Can you beat my score?`;
}

document.getElementById("share-native").addEventListener("click", async () => {
  const shareData = { title: "Flying Dog — PawSky", text: getShareText(), url: window.location.href };
  if (navigator.share) {
    try { await navigator.share(shareData); } catch {}
  } else {
    navigator.clipboard.writeText(`${getShareText()} ${window.location.href}`);
    alert("Share text copied! Paste it on your favorite social app.");
  }
});

document.getElementById("share-fb").addEventListener("click", () => {
  const url = encodeURIComponent(window.location.href);
  window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank");
});

document.getElementById("share-x").addEventListener("click", () => {
  const text = encodeURIComponent(getShareText());
  const url = encodeURIComponent(window.location.href);
  window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, "_blank");
});

document.getElementById("copy-link").addEventListener("click", () => {
  navigator.clipboard.writeText(`${getShareText()} ${window.location.href}`);
  alert("Copied your score & link!");
});

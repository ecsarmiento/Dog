// Cloudflare Worker URL for the permanent worldwide leaderboard
const LEADERBOARD_API = "https://blue-firefly-5688.ecsarmiento03.workers.dev";

/* ---------- 1. 20 DOG BREEDS ---------- */
const breeds = [
  { name: "Border Collie", group: "smart", emoji: "🐕", fact: "Widely considered the smartest dog breed; can learn a new command in under 5 repetitions." },
  { name: "Samoyed", group: "fluffy", emoji: "☁️", fact: "Famous for their thick white coat and the cheerful 'Sammy smile' that prevents drool from freezing." },
  { name: "Golden Retriever", group: "family", emoji: "🦮", fact: "Gentle, loyal, and originally bred in Scotland to retrieve waterfowl gently." },
  { name: "Poodle", group: "smart", emoji: "🐩", fact: "Extremely intelligent water retrievers with low-shedding curly coats." },
  { name: "Pomeranian", group: "fluffy", emoji: "🧸", fact: "Tiny fluffy descendants of large Arctic sled dogs, full of energy and personality." },
  { name: "Beagle", group: "family", emoji: "🐶", fact: "Has around 220 million scent receptors—about 44 times more than humans!" },
  { name: "German Shepherd", group: "smart", emoji: "🐕‍🦺", fact: "Versatile working dogs known for courage, loyalty, and excelling in search-and-rescue roles." },
  { name: "Labrador Retriever", group: "family", emoji: "🦴", fact: "Friendly, outgoing, and equipped with webbed paws and an otter-like tail for swimming." },
  { name: "Siberian Husky", group: "athletic", emoji: "🐺", fact: "Built for endurance sledding; famous for striking blue eyes and expressive 'talking' howls." },
  { name: "Corgi (Pembroke Welsh)", group: "family", emoji: "🐾", fact: "Low-slung herding dogs originally bred to nip at cattle heels and duck kicks." },
  { name: "Shih Tzu", group: "tiny", emoji: "🎀", fact: "Known as the 'lion dog,' bred in ancient China to be warm, affectionate palace companions." },
  { name: "Bichon Frise", group: "fluffy", emoji: "🐑", fact: "Cheerful little dogs with plush, powder-puff white curls and a gentle temperament." },
  { name: "Chihuahua", group: "tiny", emoji: "✨", fact: "The smallest recognized dog breed, yet packed with huge confidence and devotion." },
  { name: "Australian Shepherd", group: "athletic", emoji: "🥏", fact: "High-energy herding athletes despite their name—the breed was actually developed in the US." },
  { name: "Dachshund", group: "tiny", emoji: "🌭", fact: "Nicknamed the 'wiener dog,' originally bred in Germany to track and dig out badgers." },
  { name: "Chow Chow", group: "fluffy", emoji: "🦁", fact: "One of the oldest breeds, recognized by its lion-like mane and unique blue-black tongue." },
  { name: "Greyhound", group: "athletic", emoji: "⚡", fact: "The fastest dog breed, capable of sprinting up to 45 mph (72 km/h) yet loves lounging on sofas." },
  { name: "Doberman Pinscher", group: "smart", emoji: "🛡️", fact: "Sleek, fearless, and remarkably quick learners who bond closely with their families." },
  { name: "Yorkshire Terrier", group: "tiny", emoji: "👑", fact: "Tiny dogs with silky, hair-like coats originally bred to catch rats in English textile mills." },
  { name: "Jack Russell Terrier", group: "athletic", emoji: "🎾", fact: "Fearless, bouncy, and capable of jumping more than five times their own height!" }
];

const breedGrid = document.getElementById("breed-grid");

function renderBreeds(filter = "all") {
  const list = filter === "all" ? breeds : breeds.filter(b => b.group === filter);
  breedGrid.innerHTML = list.map(b => `
    <article class="dog-card" title="Click to read aloud!" onclick="speakText('${b.name}. ${b.fact.replace(/'/g, "\\'")}')">
      <div class="emoji">${b.emoji}</div>
      <h3>${b.name}</h3>
      <p class="fact">${b.fact}</p>
    </article>
  `).join("");
}

function speakText(text) {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const msg = new SpeechSynthesisUtterance(text);
    msg.rate = 1;
    window.speechSynthesis.speak(msg);
  }
}

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderBreeds(btn.dataset.group);
  });
});

renderBreeds();

/* ---------- 2. 50 AMAZING THINGS ABOUT DOGS ---------- */
const dogFacts = [
  // Senses & Body
  { cat: "senses", text: "A dog's nose print is as unique as a human fingerprint and can be used to identify them." },
  { cat: "senses", text: "Dogs can smell roughly 10,000 to 100,000 times better than humans." },
  { cat: "senses", text: "Dogs have three eyelids—including a thin third eyelid that keeps their eyes moist and protected." },
  { cat: "senses", text: "Puppies are born blind, deaf, and toothless; their sense of touch develops first." },
  { cat: "senses", text: "A dog's wet nose helps absorb scent chemicals from the air to smell better." },
  { cat: "senses", text: "Dogs primarily sweat through the pads of their paws and cool down by panting." },
  { cat: "senses", text: "Dogs see best in shades of blue and yellow, rather than strictly black and white." },
  { cat: "senses", text: "Dogs can hear sounds at frequencies up to four times higher than humans can." },
  { cat: "senses", text: "A dog's normal body temperature is higher than ours, averaging 101°F to 102.5°F (38.3°C–39.2°C)." },
  { cat: "senses", text: "Dogs have about 18 muscles controlling each ear, letting them tilt and rotate to pinpoint sounds." },
  { cat: "senses", text: "Dogs possess a special organ called the Jacobson's organ inside the roof of their mouth for detecting pheromones." },
  { cat: "senses", text: "Adult dogs have 42 teeth—10 more than adult humans!" },
  { cat: "senses", text: "Dogs have far fewer taste buds than humans (around 1,700 vs. 9,000), which is why smell drives their appetite." },
  { cat: "senses", text: "Dogs' whiskers act like radar, sensing tiny air currents and nearby objects in the dark." },
  // Behavior
  { cat: "behavior", text: "Dogs curl up in a ball to sleep to conserve body heat and protect their vital organs." },
  { cat: "behavior", text: "A tail wagging slightly to the right usually signals happiness, while to the left can indicate nervousness." },
  { cat: "behavior", text: "Dogs dream just like humans—you'll often see their paws twitching during REM sleep." },
  { cat: "behavior", text: "Dogs spin in circles before lying down as an instinct from ancestors flattening grass for a nest." },
  { cat: "behavior", text: "Yawning can be a calming signal in dogs and is even contagious from humans to dogs." },
  { cat: "behavior", text: "The 'puppy dog eyes' expression evolved specifically to communicate with humans." },
  { cat: "behavior", text: "Dogs tilt their heads when you talk to them to better locate sound and read facial expressions." },
  { cat: "behavior", text: "Bringing you a favorite toy is a dog's way of showing trust and wanting to bond." },
  { cat: "behavior", text: "The average dog can understand about 165 words and gestures, and smart breeds can learn many more." },
  { cat: "behavior", text: "Zoomies (sudden bursts of running) are a healthy way dogs release pent-up energy or excitement." },
  { cat: "behavior", text: "Dogs lean against their favorite humans to feel safe, like getting a hug." },
  { cat: "behavior", text: "Dogs can sense human emotions like stress, sadness, or joy through voice tone and body chemistry." },
  { cat: "behavior", text: "Sniffing during walks is mentally stimulating—it's like reading the daily news for dogs!" },
  { cat: "behavior", text: "Dogs sometimes kick grass after going to the bathroom to spread scent from glands in their paws." },
  // History
  { cat: "history", text: "Dogs were the very first animals domesticated by humans, over 15,000 years ago." },
  { cat: "history", text: "Three dogs survived the sinking of the Titanic—all were small breeds kept in first-class cabins." },
  { cat: "history", text: "The Basenji is known as the 'barkless dog' because it makes a unique yodeling sound instead." },
  { cat: "history", text: "Salukis are among the oldest known breeds, appearing in ancient Egyptian carvings thousands of years ago." },
  { cat: "history", text: "Dalmatians are born completely white and develop their famous spots a few weeks after birth." },
  { cat: "history", text: "In ancient Rome, dogs were kept as guardians, companions, and even wore spiked collars." },
  { cat: "history", text: "Newfoundland dogs were bred to assist fishermen and have webbed paws and water-resistant coats." },
  { cat: "history", text: "The Beatles recorded a high-frequency whistle at the end of 'A Day in the Life' just for Paul McCartney's dog." },
  { cat: "history", text: "Laika became the first living animal to orbit Earth in 1957." },
  { cat: "history", text: "There are over 340 recognized dog breeds worldwide, each bred for unique skills or companionship." },
  // Health & Care
  { cat: "care", text: "Chocolate is toxic to dogs because it contains theobromine, which dogs cannot metabolize quickly." },
  { cat: "care", text: "Grapes and raisins can cause sudden kidney failure in dogs and should always be kept out of reach." },
  { cat: "care", text: "Regular brushing removes loose fur, prevents mats, and helps distribute natural skin oils." },
  { cat: "care", text: "Dogs need daily mental stimulation through games, training, or puzzle toys—not just physical walks." },
  { cat: "care", text: "Petting a dog for just 10–15 minutes can lower human blood pressure and reduce stress hormones." },
  { cat: "care", text: "Hot pavement can burn a dog's paw pads; test the ground with the back of your hand for 5 seconds." },
  { cat: "care", text: "Small dogs generally live longer than giant breeds, often reaching 14–16+ years." },
  { cat: "care", text: "Fresh, clean water should always be available—dogs need about 1 ounce of water per pound of body weight daily." },
  { cat: "care", text: "Dental care matters: brushing a dog's teeth helps prevent gum disease and protects their heart and kidneys." },
  { cat: "care", text: "Positive reinforcement (treats and praise) is the most effective and humane way to train dogs." },
  { cat: "care", text: "Dogs can detect certain human health changes, including low blood sugar and oncoming seizures." },
  { cat: "care", text: "Annual vet checkups help catch hidden health issues early and keep vaccinations up to date." }
];

const factsGrid = document.getElementById("facts-grid");

function renderFacts(cat = "all") {
  const list = cat === "all" ? dogFacts : dogFacts.filter(f => f.cat === cat);
  factsGrid.innerHTML = list.map((f, i) => `
    <div class="fact-item">
      <span class="fact-num">#${i + 1}</span>
      <p>${f.text}</p>
    </div>
  `).join("");
}

document.querySelectorAll(".fact-filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".fact-filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderFacts(btn.dataset.cat);
  });
});

renderFacts();

/* ---------- 3. INTERACTIVE QUIZ ---------- */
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
  },
  {
    q: "Which breed is known for its unique blue-black tongue?",
    options: ["Beagle", "Chow Chow", "Poodle"],
    answer: 1
  },
  {
    q: "Which food is toxic to dogs?",
    options: ["Carrots", "Chocolate", "Plain cooked chicken"],
    answer: 1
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

/* ---------- 4. FLYING DOG (FLUFFY EDITION) GAME ---------- */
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

  ctx.fillStyle = "rgba(255,255,255,0.85)";
  const cloudX = (frame * 0.5) % (canvas.width + 120);
  drawCloud(canvas.width - cloudX + 40, 80);
  drawCloud((canvas.width - cloudX + 260) % (canvas.width + 120) - 60, 150);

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

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.ellipse(-8, 2 + Math.sin(frame * 0.35) * 3, 12, 7, -0.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#fff8eb";
  ctx.beginPath();
  ctx.arc(0, 0, dog.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#d9a05b";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#c27d38";
  ctx.beginPath();
  ctx.ellipse(-8, -4, 7, 11, 0.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#1f2937";
  ctx.beginPath();
  ctx.arc(7, -5, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(16, 1, 3.2, 0, Math.PI * 2);
  ctx.fill();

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
    ctx.fillRect(p.x, 0, p.w, p.top);
    ctx.fillRect(p.x, p.top + p.gap, p.w, canvas.height - p.top - p.gap - 40);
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

drawBackground();
drawFluffyDog();
ctx.fillStyle = "#1f2937";
ctx.font = "bold 22px system-ui";
ctx.textAlign = "center";
ctx.fillText("Tap / Space to Fly!", canvas.width / 2, 180);

/* ---------- 5. VIDEO RECORDING (MediaRecorder) ---------- */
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

/* ---------- 6. WORLDWIDE LEADERBOARD ---------- */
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

/* ---------- 7. SOCIAL MEDIA SHARING ---------- */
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

// Navegación entre pantallas
function goToStep(stepNumber) {
  document.querySelectorAll(".screen").forEach((el) => {
    el.classList.remove("active");
  });
  const target = document.getElementById(`step-${stepNumber}`);
  if (target) {
    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

// Clic en el sobre
const envelopeBtn = document.getElementById("open-envelope-btn");
if (envelopeBtn) {
  envelopeBtn.addEventListener("click", () => goToStep(3));
}

// Control de música / vinilo
let isPlaying = false;
function toggleMusic() {
  const audio = document.getElementById("bg-music");
  const disc = document.getElementById("vinyl-disc");
  const arm = document.getElementById("tonearm");
  const icon = document.getElementById("play-icon");

  if (!isPlaying) {
    audio.play().catch(() => {});
    disc.classList.add("spinning");
    arm.classList.add("playing");
    icon.textContent = "❚❚";
    isPlaying = true;
  } else {
    audio.pause();
    disc.classList.remove("spinning");
    arm.classList.remove("playing");
    icon.textContent = "▶";
    isPlaying = false;
  }
}

// Celebración final + confeti/fuegos artificiales
function celebrate() {
  goToStep(6);
  launchConfetti();
}

// Estrellas de fondo animadas
(function initStars() {
  const canvas = document.getElementById("stars-canvas");
  const ctx = canvas.getContext("2d");
  let stars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createStars() {
    stars = [];
    const count = Math.floor((canvas.width * canvas.height) / 9000);
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.6 + 0.4,
        alpha: Math.random(),
        speed: Math.random() * 0.015 + 0.005,
        cross: Math.random() > 0.85,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach((s) => {
      s.alpha += s.speed;
      const opacity = 0.25 + Math.abs(Math.sin(s.alpha)) * 0.75;
      ctx.fillStyle = `rgba(255, 250, 235, ${opacity})`;
      if (s.cross) {
        ctx.fillRect(s.x - 4, s.y - 0.6, 8, 1.2);
        ctx.fillRect(s.x - 0.6, s.y - 4, 1.2, 8);
      } else {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", () => {
    resize();
    createStars();
  });
  resize();
  createStars();
  draw();
})();

// Confeti / destellos para la pantalla 6
function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#e5d5a7", "#f6f2e9", "#f0a9d0", "#c6b072", "#ffffff"];
  const particles = Array.from({ length: 140 }, () => ({
    x: canvas.width / 2 + (Math.random() - 0.5) * 260,
    y: canvas.height / 2 + (Math.random() - 0.5) * 140,
    vx: (Math.random() - 0.5) * 9,
    vy: (Math.random() - 0.7) * 10,
    size: Math.random() * 6 + 3,
    color: colors[Math.floor(Math.random() * colors.length)],
    life: 1,
  }));

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.14;
      p.life -= 0.008;
      if (p.life > 0) {
        alive = true;
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
    });
    ctx.globalAlpha = 1;
    if (alive) requestAnimationFrame(frame);
  }
  frame();
}

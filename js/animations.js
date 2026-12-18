/* ============================================
   CANVAS ANIMATIONS: SNOW, GOLD PARTICLES & WISH CONFETTI
   ============================================ */

(function () {
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const bgCanvas = document.getElementById("bg-canvas");
  const bgCtx = bgCanvas.getContext("2d");

  let width = 0;
  let height = 0;
  let flakes = [];

  function resizeCanvas() {
    width = bgCanvas.width = window.innerWidth;
    height = bgCanvas.height = window.innerHeight;
  }

  function initFlakes() {
    flakes = [];
    const count = prefersReduced ? 12 : Math.min(70, Math.floor(width / 18));
    for (let i = 0; i < count; i++) {
      const isGold = i % 5 === 0;
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: isGold ? Math.random() * 2.2 + 1 : Math.random() * 2.5 + 0.8,
        speedY: Math.random() * 0.7 + 0.25,
        speedX: Math.random() * 0.4 - 0.2,
        opacity: Math.random() * 0.55 + 0.25,
        isGold,
      });
    }
  }

  function drawBackground() {
    bgCtx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      bgCtx.beginPath();
      bgCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      bgCtx.fillStyle = f.isGold
        ? `rgba(214, 182, 117, ${f.opacity})`
        : `rgba(255, 253, 248, ${f.opacity})`;
      bgCtx.fill();

      f.y += f.speedY;
      f.x += f.speedX;
      if (f.y > height + 5) {
        f.y = -5;
        f.x = Math.random() * width;
      }
      if (f.x > width + 5) f.x = -5;
      if (f.x < -5) f.x = width + 5;
    }
    requestAnimationFrame(drawBackground);
  }

  resizeCanvas();
  initFlakes();
  drawBackground();
  window.addEventListener("resize", () => {
    resizeCanvas();
    initFlakes();
  });

  // --- Stage 4: Make a Wish Golden Stars & Confetti ---
  const wishCanvas = document.getElementById("wish-canvas");
  const wishCtx = wishCanvas.getContext("2d");
  let confetti = [];
  let wishAnimating = false;

  function resizeWishCanvas() {
    wishCanvas.width = window.innerWidth;
    wishCanvas.height = window.innerHeight;
  }

  resizeWishCanvas();
  window.addEventListener("resize", resizeWishCanvas);

  window.triggerWishCelebration = function () {
    const colors = ["#D6B675", "#ECD6A4", "#FFFDF8", "#641E2B"];
    const cx = wishCanvas.width / 2;
    const cy = wishCanvas.height / 2;

    for (let i = 0; i < 90; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 3;
      confetti.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        size: Math.random() * 5 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
        decay: Math.random() * 0.012 + 0.008,
      });
    }

    if (!wishAnimating) {
      wishAnimating = true;
      animateWish();
    }
  };

  function animateWish() {
    wishCtx.clearRect(0, 0, wishCanvas.width, wishCanvas.height);
    for (let i = confetti.length - 1; i >= 0; i--) {
      const p = confetti[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.14; // gentle gravity
      p.life -= p.decay;

      if (p.life <= 0) {
        confetti.splice(i, 1);
        continue;
      }

      wishCtx.save();
      wishCtx.globalAlpha = p.life;
      wishCtx.fillStyle = p.color;
      wishCtx.translate(p.x, p.y);
      wishCtx.rotate(p.life * 6);
      wishCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      wishCtx.restore();
    }

    if (confetti.length > 0) {
      requestAnimationFrame(animateWish);
    } else {
      wishAnimating = false;
      wishCtx.clearRect(0, 0, wishCanvas.width, wishCanvas.height);
    }
  }
})();

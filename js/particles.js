/* ═══════════════════════════════════════════════
   THE WEAVER — Ambient Particle System
   Floating golden thread-dust particles.
   Density and brightness respond to power level.
   Uses a canvas element injected into the DOM.
═══════════════════════════════════════════════ */

let canvas, ctx2d, particles = [], raf = null;
let resizeHandler = null;
let currentPower = 0;

const PARTICLE_COUNT = 55;

/* ─────────────────────────────────────────────
   PARTICLE CLASS
───────────────────────────────────────────── */
class Particle {
  constructor() {
    this.reset(true);
  }

  reset(randomY = false) {
    this.x     = Math.random() * canvas.width;
    this.y     = randomY ? Math.random() * canvas.height : canvas.height + 5;
    this.size  = Math.random() * 1.2 + 0.3;
    this.speedY = -(Math.random() * 0.3 + 0.08);
    this.speedX = (Math.random() - 0.5) * 0.15;
    this.life   = 0;
    this.maxLife = Math.random() * 400 + 200;

    // Gold to bone range
    const warm = Math.floor(Math.random() * 30);
    this.r = 180 + warm;
    this.g = 140 + warm;
    this.b = 60  + Math.floor(warm * 0.3);
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life++;

    // Drift
    this.speedX += (Math.random() - 0.5) * 0.02;
    this.speedX  = Math.max(-0.3, Math.min(0.3, this.speedX));

    if (this.y < -5 || this.life > this.maxLife) {
      this.reset(false);
    }
  }

  draw() {
    // Fade in and out over lifetime
    const progress = this.life / this.maxLife;
    const alpha = progress < 0.1
      ? progress / 0.1
      : progress > 0.8
        ? (1 - progress) / 0.2
        : 1;

    // Particles dim as world loses hope
    const powerDim = 1 - (currentPower / 100) * 0.7;

    ctx2d.beginPath();
    ctx2d.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx2d.fillStyle = `rgba(${this.r},${this.g},${this.b},${(alpha * powerDim * 0.55).toFixed(3)})`;
    ctx2d.fill();
  }
}

/* ─────────────────────────────────────────────
   INIT — create canvas, spawn particles
───────────────────────────────────────────── */
export function initParticles() {
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'ambient-canvas';
    document.body.appendChild(canvas);
  }

  ctx2d = canvas.getContext('2d');
  canvas.classList.remove('dimmed', 'void');
  resize();

  particles = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle());
  }

  if (!resizeHandler) {
    resizeHandler = resize;
    window.addEventListener('resize', resizeHandler);
  }
  startLoop();
}

/* ─────────────────────────────────────────────
   UPDATE POWER — called from main.js on stats-updated
───────────────────────────────────────────── */
export function setParticlePower(power) {
  currentPower = power;

  // At high power, canvas dims
  if (power > 70) {
    canvas.classList.add('void');
    canvas.classList.remove('dimmed');
  } else if (power > 40) {
    canvas.classList.add('dimmed');
    canvas.classList.remove('void');
  } else {
    canvas.classList.remove('dimmed', 'void');
  }
}

/* ─────────────────────────────────────────────
   ANIMATION LOOP
───────────────────────────────────────────── */
function startLoop() {
  function loop() {
    ctx2d.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);
}

export function stopParticles() {
  if (raf) cancelAnimationFrame(raf);
  raf = null;

  if (resizeHandler) {
    window.removeEventListener('resize', resizeHandler);
    resizeHandler = null;
  }

  if (canvas) {
    canvas.remove();
    canvas = null;
  }

  ctx2d = null;
  particles = [];
}

/* ─────────────────────────────────────────────
   RESIZE HANDLER
───────────────────────────────────────────── */
function resize() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}

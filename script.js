const canvas = document.getElementById("fx");
const ctx = canvas.getContext("2d");

let w = 0;
let h = 0;
let center = { x: 0, y: 0 };
let scale = 1;

function resize() {
  w = canvas.width = window.innerWidth * devicePixelRatio;
  h = canvas.height = window.innerHeight * devicePixelRatio;
  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.scale(devicePixelRatio, devicePixelRatio);
  w = window.innerWidth;
  h = window.innerHeight;
  center = { x: w * 0.5, y: h * 0.55 };
  scale = Math.min(w, h) * 0.018;
}
window.addEventListener("resize", resize);
resize();

const palette = [
  "#2b7bff",
  "#43a0ff",
  "#6bc7ff",
  "#8cd9ff",
  "#b5e7ff",
];

class Particle {
  constructor() {
    this.reset(true);
  }
  reset(spawnOnHeart) {
    this.life = 0;
    this.ttl = 2 + Math.random() * 2.5;
    this.size = 1 + Math.random() * 2.6;
    this.color = palette[(Math.random() * palette.length) | 0];
    this.alpha = 0;

    if (spawnOnHeart) {
      const t = Math.random() * Math.PI * 2;
      const p = heartPoint(t);
      this.x = center.x + p.x * scale;
      this.y = center.y - p.y * scale;
    } else {
      this.x = center.x;
      this.y = center.y + 120;
    }

    const angle = (Math.random() * Math.PI) - Math.PI * 0.5;
    const speed = 8 + Math.random() * 24;
    this.vx = Math.cos(angle) * speed * 0.1;
    this.vy = -speed * 0.08;
    this.drift = (Math.random() - 0.5) * 0.5;
  }
  update(dt) {
    this.life += dt;
    const t = this.life / this.ttl;
    if (t >= 1) {
      this.reset(true);
      return;
    }

    this.alpha = t < 0.2 ? t / 0.2 : 1 - Math.max(0, t - 0.6) / 0.4;
    this.vx += this.drift * dt;
    this.x += this.vx;
    this.y += this.vy;
    this.vy *= 0.98;
  }
  draw() {
    ctx.globalAlpha = this.alpha * 0.9;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function heartPoint(t) {
  // classic parametric heart curve
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  return { x, y };
}

const particles = [];
const particleCount = 1200;
for (let i = 0; i < particleCount; i++) particles.push(new Particle());

let last = performance.now();

function drawBaseGlow() {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const gradient = ctx.createRadialGradient(center.x, center.y + 140, 10, center.x, center.y + 140, 140);
  gradient.addColorStop(0, "rgba(80, 200, 255, 0.9)");
  gradient.addColorStop(0.3, "rgba(50, 140, 255, 0.35)");
  gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.ellipse(center.x, center.y + 140, 140, 40, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawHeartOutline() {
  ctx.save();
  ctx.strokeStyle = "rgba(110, 190, 255, 0.35)";
  ctx.lineWidth = 2;
  ctx.shadowColor = "rgba(100, 180, 255, 0.8)";
  ctx.shadowBlur = 12;
  ctx.beginPath();
  for (let t = 0; t <= Math.PI * 2 + 0.1; t += 0.05) {
    const p = heartPoint(t);
    const x = center.x + p.x * scale;
    const y = center.y - p.y * scale;
    if (t === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.restore();
}

function loop(now) {
  const dt = Math.min(0.033, (now - last) / 1000);
  last = now;

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "rgba(4, 6, 12, 0.25)";
  ctx.fillRect(0, 0, w, h);

  drawBaseGlow();
  drawHeartOutline();

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (const p of particles) {
    p.update(dt);
    p.draw();
  }
  ctx.restore();

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

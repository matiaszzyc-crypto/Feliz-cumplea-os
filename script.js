const candle = document.querySelector(".candle");
const message = document.querySelector(".message");
const happy = document.getElementById("happy");
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = 400;
canvas.height = 400;

// 🔥 Evento al hacer clic
document.querySelector(".container").addEventListener("click", () => {
  candle.classList.add("off");
  message.style.display = "none";

  startFireworks();

  // Detener fuegos y mostrar mensaje
  setTimeout(() => {
    stopFireworks();
    happy.style.display = "block";
  }, 4000);
});

// 🎇 Fuegos artificiales
let fireworks = [];
let animation;

class Firework {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height;
    this.targetY = Math.random() * (canvas.height / 2);
    this.color = "red";
    this.speed = Math.random() * 3 + 3;
    this.particles = [];
    this.exploded = false;
  }

  update() {
    if (!this.exploded) {
      this.y -= this.speed;
      if (this.y <= this.targetY) this.explode();
    } else {
      this.particles.forEach((p) => {
        p.x += Math.cos(p.angle) * p.speed;
        p.y += Math.sin(p.angle) * p.speed;
        p.life -= 2;
      });
    }
  }

  explode() {
    this.exploded = true;
    for (let i = 0; i < 30; i++) {
      this.particles.push({
        x: this.x,
        y: this.y,
        angle: Math.random() * Math.PI * 2,
        speed: Math.random() * 3 + 2,
        life: 100,
      });
    }
  }

  draw() {
    if (!this.exploded) {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      this.particles.forEach((p) => {
        ctx.fillStyle = `rgba(255,0,0,${p.life / 100})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  }
}

function startFireworks() {
  fireworks = [];
  for (let i = 0; i < 5; i++) fireworks.push(new Firework());
  animate();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  fireworks.forEach((fw) => {
    fw.update();
    fw.draw();
  });
  fireworks = fireworks.filter((fw) =>
    fw.exploded ? fw.particles.some((p) => p.life > 0) : true
  );
  animation = requestAnimationFrame(animate);
}

function stopFireworks() {
  cancelAnimationFrame(animation);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

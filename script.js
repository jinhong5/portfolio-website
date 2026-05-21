const canvas = document.querySelector("#signalCanvas");
const ctx = canvas.getContext("2d");

const colors = ["#0F766E", "#3154D4", "#E8553E", "#D89519"];
let nodes = [];
let animationFrame;

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const scale = window.devicePixelRatio || 1;
  canvas.width = rect.width * scale;
  canvas.height = rect.height * scale;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);

  nodes = Array.from({ length: 22 }, (_, index) => ({
    x: 50 + Math.random() * Math.max(rect.width - 100, 1),
    y: 70 + Math.random() * Math.max(rect.height - 140, 1),
    radius: 4 + Math.random() * 7,
    speed: 0.004 + Math.random() * 0.01,
    phase: Math.random() * Math.PI * 2,
    color: colors[index % colors.length],
  }));
}

function draw(timestamp = 0) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  ctx.clearRect(0, 0, width, height);

  ctx.lineWidth = 1;
  nodes.forEach((node, index) => {
    const x = node.x + Math.cos(timestamp * node.speed + node.phase) * 20;
    const y = node.y + Math.sin(timestamp * node.speed + node.phase) * 18;

    for (let next = index + 1; next < nodes.length; next += 1) {
      const other = nodes[next];
      const otherX = other.x + Math.cos(timestamp * other.speed + other.phase) * 20;
      const otherY = other.y + Math.sin(timestamp * other.speed + other.phase) * 18;
      const distance = Math.hypot(x - otherX, y - otherY);

      if (distance < 145) {
        ctx.strokeStyle = `rgba(17, 19, 24, ${0.18 - distance / 900})`;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(otherX, otherY);
        ctx.stroke();
      }
    }

    ctx.beginPath();
    ctx.fillStyle = node.color;
    ctx.arc(x, y, node.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.strokeStyle = `${node.color}33`;
    ctx.lineWidth = 8;
    ctx.arc(x, y, node.radius + 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 1;
  });

  animationFrame = requestAnimationFrame(draw);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
draw();

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    cancelAnimationFrame(animationFrame);
    return;
  }

  draw();
});

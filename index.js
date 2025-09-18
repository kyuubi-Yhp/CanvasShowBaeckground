let canvas = document.getElementById('canvas');
let ctx = canvas.getContext('2d');

let dots = [];
let dotsCount = 250;

// Устанавливаем размеры canvas на весь экран
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Инициализация точек
function start() {
  for (let i = 0; i < dotsCount; i++) {
    let radius = Math.random() * 3 + 2; // радиус от 2 до 5
    let speed = Math.random() * 1.5 + 0.5; // скорость падения
    let blur = Math.floor(Math.random() * 8); // размытие 0–7

    dots.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius,
      speed,
      blur
    });
  }
}

// Отрисовка точек
function draw() {
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let dot of dots) {
    ctx.beginPath();
    ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);

    // применяем размытие
    ctx.shadowColor = '#000';
    ctx.shadowBlur = dot.blur;

    ctx.fillStyle = '#000';
    ctx.fill();
    ctx.closePath();

    // движение вниз
    dot.y += dot.speed;

    // если точка ушла за нижний край — возвращаем наверх
    if (dot.y - dot.radius > canvas.height) {
      dot.y = -dot.radius;
      dot.x = Math.random() * canvas.width;
    }
  }

  requestAnimationFrame(draw);
}

start();
draw();

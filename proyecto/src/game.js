const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const message = document.getElementById("message");
const jumpBtn = document.getElementById("jumpBtn");
const restartBtn = document.getElementById("restartBtn");

let dino = {
  x: 50,
  y: 150,
  width: 30,
  height: 30,
  dy: 0,
  jumping: false,
};

let cactus = {
  x: 600,
  y: 160,
  width: 20,
  height: 40,
  speed: 6,
};

let gravity = 1;
let gameOver = false;

// ➤ DIBUJO DEL DINOSAURIO
function drawDino() {
  ctx.fillStyle = "#2f6";
  ctx.fillRect(dino.x, dino.y, dino.width, dino.height);
}

// ➤ DIBUJO DEL CACTUS
function drawCactus() {
  ctx.fillStyle = "#f44";
  ctx.fillRect(cactus.x, cactus.y, cactus.width, cactus.height);
}

// ➤ SALTO
function jump() {
  if (!dino.jumping && !gameOver) {
    dino.dy = -15;
    dino.jumping = true;
  }
}

// ➤ REINICIAR
function restartGame() {
  dino.y = 150;
  dino.dy = 0;
  dino.jumping = false;

  cactus.x = 600;
  cactus.speed = 6;

  gameOver = false;
  message.classList.add("hidden");
  restartBtn.classList.add("hidden");

  requestAnimationFrame(update);
}

document.addEventListener("keydown", (e) => {
  if (e.code === "Space") jump();
  if (e.code === "Enter" && gameOver) restartGame();
});

jumpBtn.addEventListener("click", jump);
restartBtn.addEventListener("click", restartGame);

// Reiniciar tocando en móvil
canvas.addEventListener("touchstart", () => {
  if (!gameOver) jump();
  else restartGame();
});

// ➤ LOOP PRINCIPAL
function update() {
  if (gameOver) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawDino();
  drawCactus();

  // Física del salto
  dino.y += dino.dy;
  dino.dy += gravity;

  if (dino.y >= 150) {
    dino.y = 150;
    dino.jumping = false;
  }

  // Movimiento del cactus
  cactus.x -= cactus.speed;

  if (cactus.x < -20) {
    cactus.x = 600;
    cactus.speed += 0.3; // dificultad
  }

  // Colisión
  if (
    dino.x < cactus.x + cactus.width &&
    dino.x + dino.width > cactus.x &&
    dino.y < cactus.y + cactus.height &&
    dino.y + dino.height > cactus.y
  ) {
    gameOver = true;
    message.classList.remove("hidden");
    restartBtn.classList.remove("hidden");
  }

  requestAnimationFrame(update);
}

// INICIAR
update();


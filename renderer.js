const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let SCORE = 0;

let paddleOffset = 20;
const speed = 5;
const paddleWidth = 10;
const paddleHeight = 80;

let playerX = paddleOffset;
let playerY = (canvas.height - paddleHeight) / 2;

let aiX = canvas.width - paddleOffset;
let aiY = playerY;

let ballWidth = 20;
let ballHeight = ballWidth;
let ballX = (canvas.width - ballWidth) / 2;
let ballY = (canvas.height - ballHeight) / 2;

let ballVX = 4;
let ballVY = 0;

document.addEventListener("keydown", (e) => {
  if (e.key == "ArrowUp" && playerY - speed >= 0) {
    playerY -= speed;
  } else if (
    e.key == "ArrowDown" &&
    playerY + speed + paddleHeight <= canvas.height
  ) {
    playerY += speed;
  }
});

function resetBall() {}
function moveBall() {
  ballX += ballVX;
  ballY += ballVY;
}

/* Collision detection: 
ball.leftX < paddle.rightX 
ball.rightX > paddle.leftX
ball.topY < paddle.bottomY
ball.bottomY > paddle.topY

*/
function paddleBallCollision(paddleX, paddleY) {
  return (
    ballX < paddleX + paddleWidth &&
    ballX + ballWidth > paddleX &&
    ballY < paddleY + paddleHeight &&
    ballY + ballHeight > paddleY
  );
}

function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  moveBall();

  if (paddleBallCollision(playerX, playerY)) {
    ballVX *= -1;
    ballX = playerX + paddleWidth;
  } else if (paddleBallCollision(aiX, aiY)) {
    ballVX *= -1;
    ballX = aiX - ballWidth;
  }
  ctx.fillStyle = "white";

  // Ball
  ctx.fillRect(ballX, ballY, ballWidth, ballHeight);

  // Player
  ctx.fillRect(playerX, playerY, paddleWidth, paddleHeight);

  // AI
  ctx.fillRect(aiX, aiY, paddleWidth, paddleHeight);

  requestAnimationFrame(loop);
}

loop();

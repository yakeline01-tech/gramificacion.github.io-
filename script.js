// --- Control de secciones ---
function startGame() {
  document.getElementById("intro").classList.remove("active");
  document.getElementById("game1").classList.add("active");
}

// --- Juego 1: Emparejar ---
let cards = [
  {id:1, text:"4"},
  {id:1, text:"✋✋✋✋"},
  {id:2, text:"2"},
  {id:2, text:"✌️"},
  {id:3, text:"3"},
  {id:3, text:"🤟"}, // 3 dedos
  {id:4, text:"5"},
  {id:4, text:"🖐️"}
];
cards.sort(() => 0.5 - Math.random());

let firstCard = null;
let matched = 0;

function renderCards() {
  let board = document.getElementById("card-board");
  board.innerHTML = "";
  cards.forEach((c, i) => {
    let div = document.createElement("div");
    div.className = "card";
    div.dataset.id = c.id;
    div.innerText = "?";
    div.onclick = () => flipCard(div, c);
    board.appendChild(div);
  });
}

function flipCard(div, card) {
  div.innerText = card.text;
  if (!firstCard) {
    firstCard = {div, card};
  } else {
    if (firstCard.card.id === card.id && firstCard.div !== div) {
      matched++;
      if (matched === cards.length/2) {
        document.getElementById("feedback1").innerText = "✅ ¡Bien hecho! Pasas al crucigrama.";
        setTimeout(() => {
          document.getElementById("game1").classList.remove("active");
          document.getElementById("game2").classList.add("active");
        }, 1500);
      }
    } else {
      setTimeout(() => {
        div.innerText = "?";
        firstCard.div.innerText = "?";
      }, 800);
    }
    firstCard = null;
  }
}
renderCards();

// --- Juego 2: Crucigrama ---
function checkCrucigrama() {
  let c1 = document.getElementById("c1").value;
  let c2 = document.getElementById("c2").value;
  let c3 = document.getElementById("c3").value;
  if (c1 === "4" && c2 === "2" && c3 === "4") {
    document.getElementById("feedback2").innerText = "✅ Correcto, pasas al laberinto.";
    setTimeout(() => {
      document.getElementById("game2").classList.remove("active");
      document.getElementById("game3").classList.add("active");
      initMaze();
    }, 1500);
  } else {
    document.getElementById("feedback2").innerText = "❌ Intenta otra vez.";
  }
}

// --- Juego 3: Laberinto ---
let ctx, player, goal;
let walls = [];

function initMaze() {
  let canvas = document.getElementById("maze");
  ctx = canvas.getContext("2d");
  player = {x:20, y:20, size:20};
  goal = {x:260, y:260, size:20};
  walls = [
    {x:60, y:0, w:20, h:200},
    {x:120, y:100, w:20, h:200},
    {x:200, y:0, w:20, h:200}
  ];
  drawMaze();
}

function drawMaze() {
  ctx.fillStyle = "#fff9c4";
  ctx.fillRect(0,0,300,300);
  ctx.fillStyle = "brown";
  walls.forEach(w => ctx.fillRect(w.x,w.y,w.w,w.h));
  ctx.fillStyle = "green";
  ctx.fillRect(goal.x, goal.y, goal.size, goal.size);
  ctx.fillStyle = "blue";
  ctx.fillRect(player.x, player.y, player.size, player.size);
}

document.addEventListener("keydown", (e) => {
  let dx=0, dy=0;
  if (e.key==="ArrowUp") dy=-20;
  if (e.key==="ArrowDown") dy=20;
  if (e.key==="ArrowLeft") dx=-20;
  if (e.key==="ArrowRight") dx=20;
  movePlayer(dx,dy);
});

function movePlayer(dx,dy) {
  let newX = player.x+dx, newY = player.y+dy;
  let temp = {x:newX, y:newY, size:player.size};
  if (!walls.some(w => collide(temp,w))) {
    player.x=newX; player.y=newY;
    drawMaze();
    if (player.x===goal.x && player.y===goal.y) {
      document.getElementById("feedback3").innerText="🎉 ¡Ganaste!";
      setTimeout(() => {
        document.getElementById("game3").classList.remove("active");
        document.getElementById("final").classList.add("active");
      },1500);
    }
  }
}

function collide(a,b){
  return a.x<b.x+b.w && a.x+a.size>b.x && a.y<b.y+b.h && a.y+a.size>b.y;
}

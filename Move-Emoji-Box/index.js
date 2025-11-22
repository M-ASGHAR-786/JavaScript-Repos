const mybox = document.getElementById("box");

const speed = 300;
let x = 0;
let y = 0;

const keys = {};


document.addEventListener("keydown", e => {
  if (e.key.startsWith("Arrow")) {
    e.preventDefault();
    keys[e.key] = true;
    mybox.style.backgroundColor = "yellow";
    mybox.textContent = "🥳";
    startLoop();
  }
});

document.addEventListener("keyup", e => {
  if (e.key.startsWith("Arrow")) {
    delete keys[e.key];
    if (Object.keys(keys).length === 0) {
      mybox.style.backgroundColor = "cyan";
      mybox.textContent = "😊";
    }
  }
});


let last = null;
let running = false;

function startLoop() {
  if (!running) {
    running = true;
    last = performance.now();
    requestAnimationFrame(loop);
  }
}

function loop(t) {
  const dt = (t - last) / 1000;
  last = t;


  let dx = 0, dy = 0;
  if (keys["ArrowLeft"])  dx -= 1;
  if (keys["ArrowRight"]) dx += 1;
  if (keys["ArrowUp"])    dy -= 1;
  if (keys["ArrowDown"])  dy += 1;


  if (dx !== 0 && dy !== 0) {
    const inv = 1 / Math.sqrt(2);
    dx *= inv;
    dy *= inv;
  }

  x += dx * speed * dt;
  y += dy * speed * dt;

 
  mybox.style.left = Math.round(x) + "px";
  mybox.style.top  = Math.round(y) + "px";


  if (Object.keys(keys).length > 0) {
    requestAnimationFrame(loop);
  } else {
    running = false;
  }
}

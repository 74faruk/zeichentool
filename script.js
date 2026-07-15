const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const colorSwatches = document.querySelectorAll(".color-swatch");
const customColor = document.getElementById("customColor");
const sizeSlider = document.getElementById("sizeSlider");
const sizeValue = document.getElementById("sizeValue");
const eraserBtn = document.getElementById("eraserBtn");
const clearBtn = document.getElementById("clearBtn");
const downloadBtn = document.getElementById("downloadBtn");

let currentColor = "#1c1c1c";
let currentSize = 4;
let erasing = false;
let drawing = false;
let lastX = 0;
let lastY = 0;

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;

  const snapshot = document.createElement("canvas");
  snapshot.width = canvas.width;
  snapshot.height = canvas.height;
  snapshot.getContext("2d").drawImage(canvas, 0, 0);

  canvas.width = rect.width * ratio;
  canvas.height = rect.height * ratio;
  ctx.scale(ratio, ratio);

  fillWhite();
  ctx.drawImage(snapshot, 0, 0, snapshot.width / ratio, snapshot.height / ratio);
}

function fillWhite() {
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.restore();
}

function getPos(e) {
  const rect = canvas.getBoundingClientRect();
  return { x: e.clientX - rect.left, y: e.clientY - rect.top };
}

function startDraw(e) {
  drawing = true;
  const pos = getPos(e);
  lastX = pos.x;
  lastY = pos.y;
}

function draw(e) {
  if (!drawing) return;
  const pos = getPos(e);

  ctx.beginPath();
  ctx.moveTo(lastX, lastY);
  ctx.lineTo(pos.x, pos.y);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = currentSize;
  ctx.strokeStyle = erasing ? "#ffffff" : currentColor;
  ctx.stroke();

  lastX = pos.x;
  lastY = pos.y;
}

function stopDraw() {
  drawing = false;
}

canvas.addEventListener("pointerdown", (e) => {
  canvas.setPointerCapture(e.pointerId);
  startDraw(e);
});
canvas.addEventListener("pointermove", draw);
canvas.addEventListener("pointerup", stopDraw);
canvas.addEventListener("pointerleave", stopDraw);

colorSwatches.forEach((swatch) =>
  swatch.addEventListener("click", () => {
    colorSwatches.forEach((s) => s.classList.remove("active"));
    swatch.classList.add("active");
    currentColor = swatch.dataset.color;
    customColor.value = currentColor;
    erasing = false;
    eraserBtn.classList.remove("active");
  })
);

customColor.addEventListener("input", () => {
  colorSwatches.forEach((s) => s.classList.remove("active"));
  currentColor = customColor.value;
  erasing = false;
  eraserBtn.classList.remove("active");
});

sizeSlider.addEventListener("input", () => {
  currentSize = Number(sizeSlider.value);
  sizeValue.textContent = currentSize;
});

eraserBtn.addEventListener("click", () => {
  erasing = !erasing;
  eraserBtn.classList.toggle("active", erasing);
});

clearBtn.addEventListener("click", () => {
  fillWhite();
});

downloadBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.href = canvas.toDataURL("image/png");
  link.download = "zeichnung.png";
  link.click();
});

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

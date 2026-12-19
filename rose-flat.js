const canvas = document.getElementById('rose');
const ctx = canvas.getContext('2d');
const W = 700, H = 720;
const pixelRatio = Math.min(3, Math.max(1.5, window.devicePixelRatio || 1));
canvas.width = W * pixelRatio;
canvas.height = H * pixelRatio;
ctx.scale(pixelRatio, pixelRatio);
const tau = Math.PI * 2;
let seed = 71;
function random() {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
}
function textAt(text, x, y, angle, color, size) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.font = `500 ${size}px "Segoe UI", Arial, sans-serif`;
  ctx.fillStyle = color;
  ctx.fillText(text, 0, 0);
  ctx.restore();
}
function petalPath(r, w) {
  const p = new Path2D();
  p.moveTo(0, 0);
  p.bezierCurveTo(-w * .55, -r * .12, -w * 1.12, -r * .49, -w * .91, -r * .76);
  p.bezierCurveTo(-w * .79, -r * .99, -w * .36, -r * 1.02, -w * .08, -r * .94);
  p.bezierCurveTo(w * .23, -r * 1.09, w * .80, -r * 1.01, w * .96, -r * .78);
  p.bezierCurveTo(w * 1.15, -r * .45, w * .53, -r * .10, 0, 0);
  p.closePath();
  return p;
}
function drawPetal(r, w, hue, brightness, offset) {
  const path = petalPath(r, w);
  ctx.save();
  const ground = ctx.createLinearGradient(0, 0, 0, -r);
  ground.addColorStop(0, '#290d22');
  ground.addColorStop(.65, '#42162e');
  ground.addColorStop(1, '#6a2949');
  ctx.fillStyle = ground;
  ctx.fill(path);
  ctx.clip(path);
  const size = 5.15;
  ctx.font = `500 ${size}px "Segoe UI", Arial, sans-serif`;
  ctx.textBaseline = 'alphabetic';
  for (let row = 0, y = -r * 1.08; y < 3; y += 5.0, row++) {
    const curve = r * .085;
    let x = -w * 1.18 + (row % 2) * 8;
    let index = (offset + row * 7) % translations.length;
    while (x < w * 1.18) {
      const label = translations[index].phrase + '  ·  ';
      const width = ctx.measureText(label).width;
      const middle = x + width / 2;
      const yy = y + curve * (middle / w) ** 2;
      const angle = Math.atan(2 * curve * middle / (w * w));
      const light = brightness + 8 * random() + 5 * Math.cos(y / r * Math.PI);
      textAt(label, x, yy, angle, `hsl(${hue} 73% ${light}%)`, size);
      x += width;
      index = (index + 1) % translations.length;
    }
  }
  ctx.restore();
  ctx.strokeStyle = `hsla(${hue}, 76%, 72%, .58)`;
  ctx.lineWidth = .8;
  ctx.stroke(path);
}
function drawStem() {
  const stem = new Path2D();
  stem.moveTo(345, 350);
  stem.bezierCurveTo(341, 470, 366, 552, 348, 671);
  stem.lineTo(355, 672);
  stem.bezierCurveTo(378, 548, 351, 457, 358, 350);
  stem.closePath();
  ctx.fillStyle = '#204b37';
  ctx.fill(stem);
  ctx.save();
  ctx.clip(stem);
  for (let y = 360; y < 680; y += 5) {
    textAt('Amany ♡', 340, y, 0, '#86ac83', 5);
    textAt('love ♡', 357, y, 0, '#6b946e', 5);
  }
  ctx.restore();
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(354, side < 0 ? 568 : 610);
    ctx.scale(side, 1);
    const leaf = new Path2D();
    leaf.moveTo(0, 0);
    leaf.bezierCurveTo(26, -52, 76, -69, 127, -65);
    leaf.bezierCurveTo(102, -22, 47, 0, 0, 0);
    ctx.fillStyle = '#183b2c';
    ctx.fill(leaf);
    ctx.save();
    ctx.clip(leaf);
    for (let y = -70; y < 5; y += 5) {
      textAt('i love u amany · i love u amany · i love u amany', 0, y, -.12, '#7b9b70', 5);
    }
    ctx.restore();
    ctx.strokeStyle = '#72906b';
    ctx.lineWidth = .8;
    ctx.stroke(leaf);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(65, -34, 127, -65);
    ctx.stroke();
    ctx.restore();
  }
}
drawStem();
ctx.save();
ctx.translate(350, 302);
ctx.scale(1, .96);
const rings = [
  { r: 239, w: 132, n: 7, phase: .12, hue: 328, light: 62 },
  { r: 185, w: 107, n: 6, phase: .58, hue: 331, light: 59 },
  { r: 137, w: 82, n: 5, phase: .18, hue: 334, light: 56 },
  { r: 92, w: 62, n: 4, phase: .74, hue: 337, light: 55 },
  { r: 53, w: 34, n: 3, phase: .25, hue: 339, light: 58 }
];
let number = 0;
for (const ring of rings) {
  for (let i = 0; i < ring.n; i++) {
    ctx.save();
    ctx.rotate(ring.phase + i * tau / ring.n);
    const variation = 1 + (random() - .5) * .09;
    drawPetal(ring.r * variation, ring.w, ring.hue, ring.light, number++ * 11);
    ctx.restore();
  }
}
ctx.restore();



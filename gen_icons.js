const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

function generateIcon(size, outPath) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, size, size);
  bg.addColorStop(0, '#050D1A');
  bg.addColorStop(1, '#0D2B55');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(0, 0, size, size, size * 0.18);
  ctx.fill();

  // Outer gold ring
  const r = size * 0.45;
  const cx = size / 2, cy = size / 2;
  ctx.strokeStyle = '#B8860B';
  ctx.lineWidth = size * 0.04;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  // Lightning bolt ⚡ centre
  const boltW = size * 0.28, boltH = size * 0.52;
  const bx = cx - boltW * 0.4, by = cy - boltH * 0.5;
  ctx.fillStyle = '#D4A017';
  ctx.beginPath();
  ctx.moveTo(bx + boltW * 0.6, by);
  ctx.lineTo(bx, by + boltH * 0.52);
  ctx.lineTo(bx + boltW * 0.42, by + boltH * 0.52);
  ctx.lineTo(bx + boltW * 0.14, by + boltH);
  ctx.lineTo(bx + boltW * 0.9, by + boltH * 0.46);
  ctx.lineTo(bx + boltW * 0.48, by + boltH * 0.46);
  ctx.closePath();
  ctx.fill();

  // Oil drop accent bottom
  ctx.fillStyle = '#CC6600';
  ctx.beginPath();
  ctx.arc(cx, cy + r * 0.72, size * 0.055, 0, Math.PI * 2);
  ctx.fill();

  const buf = canvas.toBuffer('image/png');
  fs.writeFileSync(outPath, buf);
  console.log(`Icon generated: ${outPath}`);
}

fs.mkdirSync(path.join(__dirname, 'assets'), { recursive: true });
generateIcon(192, path.join(__dirname, 'assets', 'icon-192.png'));
generateIcon(512, path.join(__dirname, 'assets', 'icon-512.png'));

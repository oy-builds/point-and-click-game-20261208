// character.js — Mina (the player character) and Old Tomas (the NPC).
// Both are drawn from canvas shapes with clear silhouettes: Mina's yellow
// sou'wester hat and red coat, Tomas's grey beard and leaning cane.

export function createMina() {
  return { x: 300, y: 505, targetX: 300, targetY: 505, stepPhase: 0, facing: 1 };
}

export function walkMinaTowardTarget(mina, speed) {
  const dx = mina.targetX - mina.x;
  const dy = mina.targetY - mina.y;
  const distance = Math.hypot(dx, dy);
  if (distance < 2) return true;
  mina.x += (dx / distance) * Math.min(speed, distance);
  mina.y += (dy / distance) * Math.min(speed, distance);
  mina.facing = dx >= 0 ? 1 : -1;
  mina.stepPhase += 0.25;
  return false;
}

export function drawMina(ctx, mina) {
  const bob = Math.sin(mina.stepPhase) * 2;
  const { x, y } = mina;
  // red coat body
  ctx.fillStyle = '#a33327';
  ctx.beginPath();
  ctx.moveTo(x - 16, y);
  ctx.lineTo(x - 10, y - 52 + bob);
  ctx.lineTo(x + 10, y - 52 + bob);
  ctx.lineTo(x + 16, y);
  ctx.closePath();
  ctx.fill();
  // head
  ctx.fillStyle = '#eec39a';
  ctx.beginPath(); ctx.arc(x, y - 62 + bob, 11, 0, Math.PI * 2); ctx.fill();
  // yellow sou'wester hat
  ctx.fillStyle = '#e8c33a';
  ctx.beginPath(); ctx.ellipse(x, y - 70 + bob, 17, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y - 72 + bob, 10, Math.PI, 0); ctx.fill();
  // boots, swinging with the walk cycle
  ctx.fillStyle = '#2c2118';
  const swing = Math.sin(mina.stepPhase) * 5;
  ctx.fillRect(x - 12 + swing, y, 9, 8);
  ctx.fillRect(x + 3 - swing, y, 9, 8);
}

export function drawTomas(ctx, x, y) {
  // stooped blue-grey coat
  ctx.fillStyle = '#4a5a6d';
  ctx.beginPath();
  ctx.moveTo(x - 15, y);
  ctx.lineTo(x - 8, y - 50);
  ctx.lineTo(x + 10, y - 48);
  ctx.lineTo(x + 15, y);
  ctx.closePath();
  ctx.fill();
  // head and grey beard
  ctx.fillStyle = '#e3b78d';
  ctx.beginPath(); ctx.arc(x, y - 59, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#cfd3d6';
  ctx.beginPath();
  ctx.moveTo(x - 9, y - 55);
  ctx.lineTo(x + 9, y - 55);
  ctx.lineTo(x, y - 32);
  ctx.closePath();
  ctx.fill();
  // flat cap
  ctx.fillStyle = '#37424e';
  ctx.beginPath(); ctx.ellipse(x, y - 68, 13, 5, 0, 0, Math.PI * 2); ctx.fill();
  // cane
  ctx.strokeStyle = '#7a5c33';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x + 16, y - 38); ctx.lineTo(x + 20, y); ctx.stroke();
  ctx.lineWidth = 1;
}

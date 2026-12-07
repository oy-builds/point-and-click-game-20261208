// scene-painting.js — paints Gullrock cliff at dusk: the lighthouse,
// the keeper's cottage, the sea chest, and the three usable hotspots.
// Every hotspot glows softly so it reads as usable at a glance.

export const HOTSPOTS = [
  { id: 'lamp-door', label: 'Lamp-Room Door', x: 690, y: 300, w: 74, h: 130, walkX: 700, walkY: 505 },
  { id: 'sea-chest', label: 'Sea Chest', x: 408, y: 452, w: 104, h: 52, walkX: 460, walkY: 520 },
  { id: 'old-tomas', label: 'Old Tomas', x: 128, y: 408, w: 56, h: 96, walkX: 205, walkY: 510 },
];

export function hotspotAt(x, y) {
  return HOTSPOTS.find((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) ?? null;
}

export function paintScene(ctx, story, hoverId, tick) {
  paintSkyAndSea(ctx);
  paintCliffAndPath(ctx);
  paintLighthouse(ctx, story);
  paintCottage(ctx);
  paintSeaChest(ctx, story);
  for (const hotspot of HOTSPOTS) paintHotspotGlow(ctx, hotspot, hoverId, tick);
  paintHotspotLabels(ctx, hoverId);
}

function paintSkyAndSea(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, 380);
  sky.addColorStop(0, '#2b3a63');
  sky.addColorStop(0.7, '#b8623c');
  sky.addColorStop(1, '#e09a4e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 960, 380);
  // low sun and its reflection path on the water
  ctx.fillStyle = '#f4c95d';
  ctx.beginPath(); ctx.arc(480, 372, 30, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#31517a';
  ctx.fillRect(0, 380, 960, 130);
  ctx.fillStyle = 'rgba(244,201,93,0.5)';
  for (let i = 0; i < 7; i++) ctx.fillRect(448 + (i % 3) * 10, 388 + i * 16, 58 - i * 5, 4);
  // gulls
  ctx.strokeStyle = '#1c2438';
  ctx.lineWidth = 2;
  for (const [gx, gy] of [[180, 90], [250, 64], [760, 110]]) {
    ctx.beginPath(); ctx.arc(gx - 8, gy, 8, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    ctx.beginPath(); ctx.arc(gx + 8, gy, 8, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
  }
  ctx.lineWidth = 1;
}

function paintCliffAndPath(ctx) {
  ctx.fillStyle = '#5d5244';
  ctx.beginPath();
  ctx.moveTo(0, 510);
  ctx.lineTo(240, 462); ctx.lineTo(560, 478); ctx.lineTo(830, 452);
  ctx.lineTo(960, 486); ctx.lineTo(960, 576); ctx.lineTo(0, 576);
  ctx.closePath(); ctx.fill();
  // winding path Mina walks on
  ctx.fillStyle = '#8a7a5e';
  ctx.beginPath();
  ctx.moveTo(120, 576); ctx.lineTo(430, 500); ctx.lineTo(690, 512); ctx.lineTo(742, 576);
  ctx.closePath(); ctx.fill();
  // grass tufts
  ctx.strokeStyle = '#4c6b35';
  ctx.lineWidth = 2;
  for (const gx of [60, 330, 560, 860, 920]) {
    ctx.beginPath(); ctx.moveTo(gx, 520); ctx.lineTo(gx - 4, 506); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(gx + 6, 520); ctx.lineTo(gx + 8, 505); ctx.stroke();
  }
  ctx.lineWidth = 1;
}

function paintLighthouse(ctx, story) {
  // tapered tower with red bands
  ctx.fillStyle = '#e8e2d2';
  ctx.beginPath();
  ctx.moveTo(668, 452); ctx.lineTo(682, 190); ctx.lineTo(748, 190); ctx.lineTo(764, 452);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#b3402f';
  ctx.fillRect(676, 268, 82, 34);
  ctx.fillRect(672, 368, 88, 34);
  // lamp room: dark until Mina fills the lamp, then a warm beam
  ctx.fillStyle = '#22293a';
  ctx.fillRect(678, 138, 76, 54);
  if (story.lampLit) {
    ctx.fillStyle = '#ffd873';
    ctx.fillRect(686, 146, 60, 38);
    ctx.fillStyle = 'rgba(255,216,115,0.35)';
    ctx.beginPath();
    ctx.moveTo(716, 165); ctx.lineTo(80, 300); ctx.lineTo(80, 380); ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(716, 165); ctx.lineTo(940, 240); ctx.lineTo(940, 330); ctx.closePath(); ctx.fill();
  } else {
    ctx.fillStyle = '#3c4a63';
    ctx.fillRect(686, 146, 60, 38);
  }
  ctx.fillStyle = '#22293a';
  ctx.beginPath(); ctx.moveTo(668, 140); ctx.lineTo(716, 108); ctx.lineTo(764, 140); ctx.closePath(); ctx.fill();
  // the lamp-room door (hotspot)
  ctx.fillStyle = '#6d4423';
  ctx.fillRect(690, 300, 74, 130);
  ctx.strokeStyle = '#c9a86a'; ctx.strokeRect(690, 300, 74, 130);
  ctx.fillStyle = '#d8b34a';
  ctx.beginPath(); ctx.arc(748, 368, 5, 0, Math.PI * 2); ctx.fill();
}

function paintCottage(ctx) {
  ctx.fillStyle = '#7d6a52';
  ctx.fillRect(60, 380, 210, 110);
  ctx.fillStyle = '#4c3423';
  ctx.beginPath();
  ctx.moveTo(44, 382); ctx.lineTo(165, 318); ctx.lineTo(286, 382); ctx.closePath(); ctx.fill();
  // warm window and cottage door
  ctx.fillStyle = '#ffd873';
  ctx.fillRect(88, 410, 42, 42);
  ctx.strokeStyle = '#4c3423'; ctx.strokeRect(88, 410, 42, 42);
  ctx.fillStyle = '#5d3d22';
  ctx.fillRect(196, 402, 48, 88);
  // chimney smoke
  ctx.fillStyle = 'rgba(230,230,230,0.55)';
  ctx.beginPath(); ctx.arc(238, 300, 12, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(252, 278, 17, 0, Math.PI * 2); ctx.fill();
}

function paintSeaChest(ctx, story) {
  ctx.fillStyle = '#6d4a26';
  ctx.fillRect(408, 452, 104, 52);
  ctx.fillStyle = '#7d5830';
  if (story.chestOpened) {
    ctx.save();
    ctx.translate(408, 452); ctx.rotate(-0.5);
    ctx.fillRect(0, -18, 104, 20);
    ctx.restore();
    // the oil can glints inside before Mina takes it
    ctx.fillStyle = '#9fb6c4';
    ctx.fillRect(452, 434, 18, 18);
  } else {
    ctx.fillRect(408, 452, 104, 18);
  }
  ctx.strokeStyle = '#3d2a14';
  ctx.strokeRect(408, 452, 104, 52);
  ctx.fillStyle = '#d8b34a';
  ctx.fillRect(452, 470, 16, 14);
}

function paintHotspotGlow(ctx, hotspot, hoverId, tick) {
  const pulse = 0.5 + 0.5 * Math.sin(tick / 28);
  ctx.strokeStyle = hotspot.id === hoverId ? 'rgba(255,216,115,0.95)' : `rgba(255,216,115,${0.25 + pulse * 0.25})`;
  ctx.lineWidth = hotspot.id === hoverId ? 3 : 2;
  ctx.setLineDash([7, 5]);
  ctx.strokeRect(hotspot.x - 4, hotspot.y - 4, hotspot.w + 8, hotspot.h + 8);
  ctx.setLineDash([]);
  ctx.lineWidth = 1;
}

function paintHotspotLabels(ctx, hoverId) {
  if (!hoverId) return;
  const hotspot = HOTSPOTS.find((h) => h.id === hoverId);
  ctx.fillStyle = 'rgba(16,22,35,0.85)';
  const label = hotspot.label;
  ctx.font = '16px Georgia, serif';
  const width = ctx.measureText(label).width + 20;
  ctx.fillRect(hotspot.x + hotspot.w / 2 - width / 2, hotspot.y - 34, width, 24);
  ctx.fillStyle = '#ffd873';
  ctx.textAlign = 'center';
  ctx.fillText(label, hotspot.x + hotspot.w / 2, hotspot.y - 17);
  ctx.textAlign = 'left';
}

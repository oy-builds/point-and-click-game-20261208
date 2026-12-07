// main.js — boots Lantern of the Tide Keeper: wires the canvas, the
// walk-to-a-hotspot loop, the cursor verb line and keyboard shortcuts.

import { createMina, drawMina, drawTomas, walkMinaTowardTarget } from './character.js';
import { createDialogue, drawDialogue, say, verbLine } from './dialogue.js';
import { createInventory, drawInventory, inventorySlotAt, selectItem, selectedItem } from './inventory.js';
import { useHotspot } from './puzzles.js';
import { HOTSPOTS, hotspotAt, paintScene } from './scene-painting.js';
import { OPENING_LINE, createStory } from './story.js';

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

const story = createStory();
const inventory = createInventory();
const dialogue = createDialogue(OPENING_LINE);
const mina = createMina();

let hoverId = null;
let pendingHotspot = null;
let tick = 0;

// Screenshot hooks: ?shot=chest or ?shot=ending poses the game for its
// maker's screenshots, exactly as a player could reach those moments.
const shot = new URLSearchParams(location.search).get('shot');
if (shot === 'chest') {
  story.talkedToTomas = true;
  story.chestOpened = true;
  inventory.items.push({ id: 'oil-can', name: 'Oil Can', colour: '#9fb6c4' });
  say(dialogue, 'Mina: The brass key turns! Inside: a full can of lamp oil.');
  mina.x = 470; mina.targetX = 470;
}
if (shot === 'ending') {
  story.talkedToTomas = true;
  story.chestOpened = true;
  story.lampLit = true;
  story.finished = true;
  inventory.items.push({ id: 'oil-can', name: 'Oil Can', colour: '#9fb6c4' });
  say(dialogue, 'Mina: Gullrock Light burns again! The mail boat will steer safe.');
  mina.x = 700; mina.targetX = 700;
}

canvas.addEventListener('mousemove', (event) => {
  const { x, y } = canvasPoint(event);
  const hotspot = hotspotAt(x, y);
  hoverId = hotspot ? hotspot.id : null;
  canvas.style.cursor = hotspot || inventorySlotAt(inventory, x, y) ? 'pointer' : 'default';
});

canvas.addEventListener('click', (event) => {
  const { x, y } = canvasPoint(event);
  const slotItem = inventorySlotAt(inventory, x, y);
  if (slotItem) {
    selectItem(inventory, slotItem.id);
    return;
  }
  const hotspot = hotspotAt(x, y);
  if (hotspot) {
    mina.targetX = hotspot.walkX;
    mina.targetY = hotspot.walkY;
    pendingHotspot = hotspot.id;
  } else if (y < 512) {
    mina.targetX = x;
    mina.targetY = Math.max(470, y);
    pendingHotspot = null;
  }
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') inventory.selectedId = null;
  const index = Number(event.key) - 1;
  if (index >= 0 && index < inventory.items.length) selectItem(inventory, inventory.items[index].id);
});

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * canvas.width,
    y: ((event.clientY - rect.top) / rect.height) * canvas.height,
  };
}

function frame() {
  tick += 1;
  const arrived = walkMinaTowardTarget(mina, 3.2);
  if (arrived && pendingHotspot) {
    useHotspot(story, inventory, dialogue, pendingHotspot);
    pendingHotspot = null;
  }
  paintScene(ctx, story, hoverId, tick);
  drawTomas(ctx, 156, 504);
  drawMina(ctx, mina);
  drawDialogue(ctx, dialogue);
  drawVerb(ctx);
  drawInventory(ctx, inventory);
  if (story.finished) drawEndingBanner(ctx);
  requestAnimationFrame(frame);
}

function drawVerb(ctx) {
  const hotspot = HOTSPOTS.find((h) => h.id === hoverId) ?? null;
  const text = verbLine(hotspot, selectedItem(inventory));
  if (!text) return;
  ctx.font = '15px Georgia, serif';
  ctx.fillStyle = 'rgba(13,17,28,0.8)';
  ctx.fillRect(12, 12, ctx.measureText(text).width + 18, 24);
  ctx.fillStyle = '#ffd873';
  ctx.fillText(text, 21, 29);
}

function drawEndingBanner(ctx) {
  ctx.fillStyle = 'rgba(13,17,28,0.75)';
  ctx.fillRect(280, 60, 400, 52);
  ctx.strokeStyle = '#ffd873';
  ctx.strokeRect(280, 60, 400, 52);
  ctx.fillStyle = '#ffd873';
  ctx.font = '24px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The Light Is Lit — The End', 480, 94);
  ctx.textAlign = 'left';
}

requestAnimationFrame(frame);

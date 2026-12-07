// inventory.js — Mina's canvas inventory strip: what she carries,
// which item is selected, and how each item is drawn in its slot.

export function createInventory() {
  return {
    items: [
      { id: 'brass-key', name: 'Brass Key', colour: '#d8b34a' },
      { id: 'tide-chart', name: 'Tide Chart', colour: '#e6ddc0' },
    ],
    selectedId: null,
  };
}

export function addItem(inventory, item) {
  if (!inventory.items.some((held) => held.id === item.id)) {
    inventory.items.push(item);
  }
}

export function selectItem(inventory, id) {
  inventory.selectedId = inventory.selectedId === id ? null : id;
}

export function selectedItem(inventory) {
  return inventory.items.find((held) => held.id === inventory.selectedId) ?? null;
}

// The strip occupies the bottom 64 pixels of the 960x640 canvas.
export function inventorySlotAt(inventory, x, y) {
  if (y < 576) return null;
  const index = Math.floor((x - 150) / 92);
  if (index < 0 || index >= inventory.items.length) return null;
  return inventory.items[index];
}

export function drawInventory(ctx, inventory) {
  ctx.fillStyle = '#241a12';
  ctx.fillRect(0, 576, 960, 64);
  ctx.strokeStyle = '#c9a86a';
  ctx.beginPath();
  ctx.moveTo(0, 576);
  ctx.lineTo(960, 576);
  ctx.stroke();
  ctx.fillStyle = '#e8e2cf';
  ctx.font = '15px Georgia, serif';
  ctx.fillText('Inventory:', 18, 614);
  inventory.items.forEach((item, i) => {
    const x = 150 + i * 92;
    const isSelected = item.id === inventory.selectedId;
    ctx.fillStyle = isSelected ? '#5a4322' : '#3a2d1c';
    ctx.fillRect(x, 584, 80, 48);
    ctx.strokeStyle = isSelected ? '#ffd873' : '#8a744e';
    ctx.lineWidth = isSelected ? 3 : 1;
    ctx.strokeRect(x, 584, 80, 48);
    drawItemIcon(ctx, item, x + 40, 602);
    ctx.fillStyle = '#e8e2cf';
    ctx.font = '10px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(item.name, x + 40, 626);
    ctx.textAlign = 'left';
    ctx.lineWidth = 1;
  });
}

function drawItemIcon(ctx, item, cx, cy) {
  ctx.strokeStyle = item.colour;
  ctx.fillStyle = item.colour;
  ctx.lineWidth = 2;
  if (item.id === 'brass-key') {
    ctx.beginPath(); ctx.arc(cx - 8, cy, 6, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 2, cy); ctx.lineTo(cx + 14, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 9, cy); ctx.lineTo(cx + 9, cy + 5); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 14, cy); ctx.lineTo(cx + 14, cy + 5); ctx.stroke();
  } else if (item.id === 'tide-chart') {
    ctx.fillRect(cx - 13, cy - 8, 26, 17);
    ctx.strokeStyle = '#3c5a78';
    ctx.beginPath(); ctx.moveTo(cx - 13, cy + 2); ctx.bezierCurveTo(cx - 5, cy - 5, cx + 5, cy + 7, cx + 13, cy); ctx.stroke();
  } else if (item.id === 'oil-can') {
    ctx.fillRect(cx - 8, cy - 9, 16, 18);
    ctx.beginPath(); ctx.moveTo(cx + 8, cy - 9); ctx.lineTo(cx + 15, cy - 14); ctx.lineTo(cx + 15, cy - 9); ctx.stroke();
  }
}

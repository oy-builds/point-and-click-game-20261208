// dialogue.js — the dialogue line shown under the scene, plus the
// verb line that tells the player what a click will do.

export function createDialogue(openingLine) {
  return { line: openingLine, speakerColour: '#ffd873' };
}

export function say(dialogue, line) {
  dialogue.line = line;
  dialogue.speakerColour = line.startsWith('Tomas:') ? '#a8c6e8' : '#ffd873';
}

export function drawDialogue(ctx, dialogue) {
  ctx.fillStyle = 'rgba(13,17,28,0.92)';
  ctx.fillRect(0, 512, 960, 64);
  ctx.strokeStyle = '#c9a86a';
  ctx.beginPath(); ctx.moveTo(0, 512); ctx.lineTo(960, 512); ctx.stroke();
  ctx.font = '19px Georgia, serif';
  ctx.fillStyle = dialogue.speakerColour;
  wrapLine(ctx, dialogue.line, 24, 538, 912);
}

function wrapLine(ctx, text, x, y, maxWidth) {
  const words = text.split(' ');
  let row = '';
  let rowY = y;
  for (const word of words) {
    const trial = row === '' ? word : `${row} ${word}`;
    if (ctx.measureText(trial).width > maxWidth && row !== '') {
      ctx.fillText(row, x, rowY);
      row = word;
      rowY += 22;
    } else {
      row = trial;
    }
  }
  if (row !== '') ctx.fillText(row, x, rowY);
}

export function verbLine(hoverHotspot, selected) {
  if (!hoverHotspot) return selected ? `Use ${selected.name} on…` : '';
  if (selected) return `Use ${selected.name} on ${hoverHotspot.label}`;
  if (hoverHotspot.id === 'old-tomas') return `Talk to ${hoverHotspot.label}`;
  return `Go to ${hoverHotspot.label}`;
}

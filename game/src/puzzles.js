// puzzles.js — what happens when Mina uses a hotspot, with or without
// a selected inventory item. The chain is story-driven, never random
// combining: Tomas names the chest, the brass key opens it, the oil
// can it holds fills the great lamp, and Tomas remembers each step.

import { addItem, selectedItem } from './inventory.js';
import { say } from './dialogue.js';
import { chestLine, doorLine, lampLine, tomasLine } from './story.js';

export function useHotspot(story, inventory, dialogue, hotspotId) {
  const held = selectedItem(inventory);
  if (hotspotId === 'old-tomas') {
    if (held && held.id === 'tide-chart') {
      say(dialogue, 'Tomas: Aye, the chart says the boat crosses at moonrise. Hurry, lass.');
      story.talkedToTomas = true;
      return;
    }
    say(dialogue, tomasLine(story));
    return;
  }
  if (hotspotId === 'sea-chest') {
    if (!story.chestOpened && held && held.id === 'brass-key') {
      story.chestOpened = true;
      addItem(inventory, { id: 'oil-can', name: 'Oil Can', colour: '#9fb6c4' });
      inventory.selectedId = null;
      say(dialogue, 'Mina: The brass key turns! Inside: a full can of lamp oil.');
      return;
    }
    if (!story.chestOpened && held && held.id !== 'brass-key') {
      say(dialogue, `Mina: The ${held.name.toLowerCase()} won't open this chest.`);
      return;
    }
    say(dialogue, chestLine(story));
    return;
  }
  if (hotspotId === 'lamp-door') {
    if (!story.lampLit && held && held.id === 'oil-can') {
      story.lampLit = true;
      story.finished = true;
      inventory.selectedId = null;
      say(dialogue, lampLine(story) + ' The mail boat will see Gullrock and steer safe.');
      return;
    }
    if (!story.lampLit && held && held.id !== 'oil-can') {
      say(dialogue, 'Mina: That does the great lamp no good. It drinks oil, nothing else.');
      return;
    }
    say(dialogue, story.lampLit ? lampLine(story) : doorLine(story));
  }
}

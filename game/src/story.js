// story.js — the plot state of Lantern of the Tide Keeper.
// Mina, the keeper's apprentice, must relight Gullrock Light before the
// mail boat crosses the reef. Old Tomas remembers everything she does.

export function createStory() {
  return {
    talkedToTomas: false,
    chestOpened: false,
    lampLit: false,
    tomasRemembersKey: false,
    finished: false,
  };
}

export const OPENING_LINE =
  'Mina: The mail boat comes at moonrise — and Gullrock Light is dark!';

export function tomasLine(story) {
  if (story.lampLit) {
    return 'Tomas: There she shines. Your grandfather would be proud, Mina.';
  }
  if (story.chestOpened) {
    story.tomasRemembersKey = true;
    return 'Tomas: You found my oil can in the sea chest! Fill the lamp, quick now.';
  }
  if (story.talkedToTomas) {
    return 'Tomas: Still dark, lass? The brass key fits the sea chest by the door.';
  }
  story.talkedToTomas = true;
  return 'Tomas: Fog took the lamp oil, Mina. My sea chest holds a full can — if you have the key.';
}

export function doorLine(story) {
  if (story.lampLit) return 'Mina: The lamp room is warm and bright again.';
  return 'Mina: The lamp-room door. The great lamp waits at the top of the stairs.';
}

export function chestLine(story) {
  if (story.chestOpened) return 'Mina: The old sea chest stands open and empty now.';
  return 'Mina: A salt-stained sea chest. Locked tight — a brass keyhole, though.';
}

export function lampLine(story) {
  if (story.lampLit) return 'Mina: Gullrock Light burns again!';
  return 'Mina: The great lamp — dry as a bone. It needs lamp oil before anything.';
}

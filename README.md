[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/oy-builds/point-and-click-game-20261208/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/oy-builds/point-and-click-game-20261208/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

# Lantern of the Tide Keeper — point-and-click-game-20261208

An original point-and-click adventure that plays offline in a desktop browser from the static files in `game/` (open `game/index.html`, no network request, mouse and keyboard).

Mina, the lighthouse keeper's apprentice on Gullrock Isle, must relight Gullrock Light before the mail boat crosses the reef at moonrise. The painted dusk scene shows Mina, three glowing usable hotspots (the Lamp-Room Door, the Sea Chest, and Old Tomas), a dialogue line, and an inventory strip that starts with two objects — a Brass Key and a Tide Chart. The puzzle chain is story-driven: Tomas (an NPC who remembers what Mina has done) names the chest, the brass key opens it to reveal a full oil can, and the oil fills the great lamp for the ending. Walk with the mouse, talk and use hotspots by clicking, select inventory items by clicking them or pressing 1–3, and press Esc to put an item back.

Source is split by job: `game/src/scene-painting.js` (the painted scene and hotspots), `character.js` (Mina and Tomas), `story.js` (plot state and lines), `puzzles.js` (the hotspot/item chain), `inventory.js` (the inventory strip), `dialogue.js` (dialogue and verb lines), and `main.js` (the game loop and input).

Hand in the entry with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` — `main.ts` (Node 22, standard library only) copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`. The three screenshots in `screenshots/` are renders of the game's own scenes: the opening, the opened sea chest, and the lit-lamp ending.

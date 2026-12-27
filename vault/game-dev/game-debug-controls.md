---
title: Every game needs debug controls
tags: [testing, tools]
last-edited: 2026-12-27
summary: A hidden in-game screen for changing values and jumping to any situation. Use when starting or testing any game.
---

## The idea
Build debug controls into the game: a hidden screen that can change it while it runs. Then testing something takes seconds. To check the night, you set the clock to night instead of waiting for it.

Add them early, and give each new feature its own sliders and buttons as you build it.

Always call them the **debug controls**, in every project: in the menu, the code and the file names.

## What to put in them
Only add what the game actually has.

- **Constants:** sliders for speed, gravity, jump height, damage, spawn rate
- **Player:** set health, refill, can't die, give items or money
- **Time:** pause, slow down, speed up, step one frame
- **World:** set the time of day, change the weather, jump to a level
- **Enemies:** spawn one, remove all, freeze them
- **Info:** FPS, player position, current state, hitboxes

## How to build it
1. Keep every tweakable number in one place, not scattered through the code.
2. Read the number from there each time it is used, so a change shows right away.
3. Open and close them with one key, like the backtick key. On mobile, use a small corner button.
4. Let each feature add its own sliders and buttons.
5. Add "Reset" to go back to the defaults, and "Copy values" to paste good numbers back into the code.
6. Leave them out of the version players get, unless cheats are part of the game.

```js
// All the numbers live here
export const tuning = { playerSpeed: 5, dayLength: 600 }

// The game reads them live, every frame
player.x += tuning.playerSpeed * deltaTime

// Each feature adds its own sliders and buttons
debug.slider("Player speed", tuning, "playerSpeed", 0, 20)
debug.slider("Time of day", world, "hour", 0, 24)
debug.button("Full health", () => player.setHealth(player.maxHealth))
```

`debug` here stands for the debug controls, whether you build them or use a library.

## Done when
- Any constant can be changed without restarting
- Any situation in the game can be reached in a few seconds
- Players can't open them in the released game

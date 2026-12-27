---
title: Every game needs debug controls
tags: [testing, tools]
last-edited: 2026-12-27
summary: Controls that change the game while it runs, so it's easy to test. Use when building, testing or publishing a game.
---

## What are debug controls?
A hidden pop-up or screen inside the game that lets you change things while playing. To test the night, you just set the time to night instead of waiting for it.

Always call them **debug controls**, in every project.

## What to put in them
Only add what the game has.

- **Constants:** change numbers like speed, gravity, jump height and damage
- **Player:** set health, refill it, turn off dying, give items or money
- **Time:** pause, slow down, speed up, move the day-night cycle
- **World:** jump to a level, change the weather
- **Enemies:** spawn one, freeze them, remove them all
- **Info:** show FPS (how smoothly the game runs), the player's position, and hitboxes (the areas that can hit or be hit)

## How to add them
1. Keep all the constants in one file, so they are easy to find and change. The game should read them from there each time, so a change shows right away.
2. Open and close the controls with one key, or a small button on mobile.
3. Use a pop-up if you want to see the change right away. Use a full screen if there are a lot of options.
4. When you add a new feature, add its controls too.
5. Add a reset button to go back to the normal values, and a copy button so you can save the good ones in your code.

## Example
The player feels too slow, so you want to try a higher speed.

```
Debug controls
  Player speed   [ 5 ]
  Time of day    [ night ]
  Health         [ refill ]
```

Change the speed from 5 to 10, and the player is faster right away. If it feels good, save 10 in the constants file.

## Remove them before publishing
**Important:** the final build (the version players get) must not have the debug controls. Hiding them is not enough, because players can still find them.

- Keep the debug code in its own folder.
- Load it only while developing, not in the final build.
- Make sure the game still works without it.
- Check the final build before you publish: the key and the button should do nothing.

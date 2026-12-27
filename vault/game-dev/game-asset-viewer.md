---
title: Every game needs an asset viewer
tags: [testing, tools, art]
last-edited: 2026-12-27
summary: A screen for looking at every model, animation, sprite and sound on its own. Use when a game has art or audio to check.
---

## The idea
Make a separate screen that shows each asset by itself, outside the game. You can spot a broken animation or a wrong size without playing until it appears.

Always call it the **asset viewer**, in every project: in the menu, the code and the file names.

## What to put in it
**For any game**
- A list of all assets, with search
- Next and previous
- A choice of background, so edges and dark parts are easy to see
- Play buttons for sounds and effects

**For 3D**
- Turn, zoom and move around the model
- Pick an animation, then play, pause, loop and change speed
- Wireframe, skeleton and hitbox on or off
- Light direction and brightness
- Something of known size beside it, to check scale

**For 2D**
- Zoom without blur for pixel art
- Play a sprite animation, loop it, change its speed, step through frames
- See the full sprite sheet with its frame lines
- Show the hitbox and the anchor point
- Tile an image, to check that its edges line up

## How to build it
1. Load assets with the same code the game uses. Otherwise something can look right here and wrong in the game.
2. Fill the list from the game's own asset list or folder, so new assets show up by themselves.
3. Start with the list, the view and the loop button. Add the rest when needed.
4. If an asset fails to load, show its name and the error, not a blank screen.

## Done when
- Every asset in the game can be found and viewed
- Every animation can be played and looped
- A new asset appears without changing the viewer

## Connected to
- [[game-debug-controls]]: open the viewer from a button in the debug controls

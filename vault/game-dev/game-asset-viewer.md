---
title: Every game needs an asset viewer
tags: [testing, tools, art]
last-edited: 2026-12-27
summary: A screen for looking at every model, animation, sprite and sound on its own, with its file info, removed from the final build. Use when a game has art or audio to check, or is about to be published.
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
- Turn, zoom and move around the model, with a button to reset the view
- Pick an animation, then play, pause, loop, change speed and drag along its timeline
- Turn these on or off: wireframe, skeleton, hitbox, bounding box, normals (which way each face points)
- See each texture on its own, and how it wraps on the model (UVs)
- Switch between detail levels (LODs), if the game uses them
- Light direction and brightness
- Something of known size beside it, to check scale

**For 2D**
- Zoom without blur for pixel art
- Play a sprite animation, loop it, change its speed, step through frames
- See the full sprite sheet with its frame lines
- Show the hitbox and the anchor point
- Tile an image, to check that its edges line up

## Asset info to show
Keep this in a panel beside the asset. Show only what applies.

- **Every asset:** name, file path, type, file size
- **3D model:** triangles, vertices, size in game units, materials, textures with their sizes, bones, detail levels
- **Animation:** name, length, frame rate, whether it loops
- **Image or sprite:** width and height, frame count, frame size, transparent or not
- **Sound:** length, sample rate, mono or stereo

Add a button to copy the file path. Highlight anything over the limits set for the project, like too many triangles or a huge texture.

## How to build it
1. Load assets with the same code the game uses. Otherwise something can look right here and wrong in the game.
2. Fill the list from the game's own asset list or folder, so new assets show up by themselves.
3. Start with the list, the view, the loop button, and the name and path. Add the rest when needed.
4. If an asset fails to load, show its name and the error, not a blank screen.

## Remove it before publishing
**Important:** the final build must not contain the asset viewer. Take it out the same way as the debug controls: see "Remove them before publishing" in [[game-debug-controls]].

Remove only the viewer and anything made just for it, like test backgrounds. The game still needs its own assets.

## Done when
- Every asset in the game can be found and viewed
- Every animation can be played and looped
- Each asset shows its name, path, size and main numbers
- A new asset appears without changing the viewer
- The final build has no asset viewer in it

## Connected to
- [[game-debug-controls]]: open the viewer from a button there, and remove both before publishing

---
title: Every game needs an asset viewer
tags: [testing, tools, art]
last-edited: 2026-12-27
summary: A screen for checking each model, animation, sprite and sound on its own. Use when a game has art or sound, or is about to be published.
---

## What is an asset viewer?
A separate screen that shows the game's assets one at a time. Assets are the models, animations, images and sounds. You can spot a broken animation without playing until it appears.

Always call it the **asset viewer**, in every project.

## What to put in it
Only add what the game has.

- **All assets:** a list with search, next and previous buttons, and a choice of background color
- **3D models:** turn, zoom and reset the view, change the light, and show the wireframe (the lines that make up the model) or the skeleton (the bones that move it)
- **2D sprites:** zoom in without blur, and see the full sprite sheet (all the frames in one image)
- **Animations:** play, pause, loop, change speed, and go one frame at a time
- **Sounds:** play and stop
- **Hitboxes:** show the areas that can hit or be hit

**Extras, only if you need them:** put something of known size beside a model to check its scale, view each texture on its own, switch between detail levels (simpler versions of a model for when it's far away), or repeat an image to check that its edges line up.

## Info to show
- **All assets:** name, type, file path (with a copy button) and file size
- **3D models:** size in the game, and number of triangles, points (vertices), materials, textures, bones and animations
- **2D sprites:** width, height, number of frames, and whether the background is see-through
- **Animations:** length, frames per second, and whether it loops
- **Sounds:** length, and mono or stereo

Highlight anything too big for the game, like a huge texture.

## How to add it
1. Start with the list, the view and the loop button. Add the rest when you need it.
2. Load the assets the same way the game does, so they look the same in both.
3. Fill the list automatically, so new assets show up by themselves.
4. If an asset is broken, show its name and the error.

## Remove it before publishing
**Important:** the final build must not have the asset viewer. Remove it the same way as the [[game-debug-controls|debug controls]]. Keep the assets themselves, because the game needs them.

## Connected to
- [[game-debug-controls]]: add a button in the debug controls that opens the asset viewer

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

- **All assets:** a list with search, and next and previous buttons
- **3D models:** turn and zoom, and show the wireframe (the lines that make up the model)
- **2D sprites:** zoom in, and see the full sprite sheet (all the frames in one image)
- **Animations:** play, pause, loop and change speed
- **Sounds:** play and stop

## Info to show
- **All assets:** name, file path and file size
- **3D models:** number of triangles, textures and animations
- **2D sprites:** width, height and number of frames
- **Animations and sounds:** length

## How to add it
1. Start with the list, the view and the loop button. Add the rest when you need it.
2. Load the assets the same way the game does, so they look the same in both.
3. Fill the list automatically, so new assets show up by themselves.
4. If an asset is broken, show its name and the error.

## Remove it before publishing
**Important:** the final build must not have the asset viewer. Remove it the same way as the [[game-debug-controls]]. Keep the assets themselves, because the game needs them.

## Connected to
- [[game-debug-controls]]: open the asset viewer from a button there

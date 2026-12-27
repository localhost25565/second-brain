---
title: Game animations
tags: [games, animation]
last-edited: 2026-12-27
summary: How to make character moves that look good and feel good to play. Use when making or checking any animation in a game.
---

## What is a game animation?
A game animation is a set of poses that play one after another, so a character looks like it's moving. It's like a flip book: each page is a little different, and flipping them fast makes it move.

## Why it's important
Animations tell the player what is happening. A good one makes a hit feel strong, and shows when an enemy is about to attack.

## The parts of a move
Most actions, like a punch or a jump, have three parts:

1. **Getting ready:** the arm pulls back. It tells the player what is coming.
2. **The action:** the punch lands. This is the fastest part.
3. **Going back:** the arm returns, and the character is ready again.

## How to do it
1. **Start with a reference.** Watch a video of the real move, or record yourself doing it.
2. **Make the main poses first.** Each one should be clear even as a black shape. Add the ones in between later.
3. **Get the timing right.** A heavy hit gets ready slowly, and a quick punch gets ready fast.
4. **Move the whole body.** A punch starts from the legs and hips, not only the arm. Hair and clothes follow a little later.
5. **Don't move everything at the same speed.** Start slow, speed up, then slow down.
6. **Make loops smooth.** For a walk or a run, the end should flow into the start, with no jump.

## Make it feel good to play
- **Player moves should react right away** when the button is pressed. Keep the getting-ready part short.
- **Enemy attacks need a longer warning,** so the player has time to react.
- **Match the hit to the picture.** The damage should happen when the punch lands, not before or after.
- **Blend between moves,** like from running to standing.

## Example
A heavy hammer swing by an enemy:

- **Getting ready:** it lifts the hammer slowly, and the player has time to move.
- **The action:** the hammer comes down very fast.
- **Going back:** the hammer is stuck for a moment, and the player can attack.

## How to check
1. Play it slowly, one frame at a time, from the front and the side.
2. Look for feet that slide, and arms that go through the body.
3. Play it in the real game, at normal speed and from the game's camera.

## Connected to
- [[game-asset-viewer]]: use the asset viewer to play game animations slowly, one frame at a time
- [[game-debug-controls]]: use the debug controls to slow down time and see hitboxes, and check that the damage happens when the hit lands
- [[reduce-motion]]: strong movement in a game, like the camera shaking on a hit, should follow the reduce motion setting

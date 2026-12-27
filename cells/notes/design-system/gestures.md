---
title: Gestures
tags: [ui, touch]
last-edited: 2026-12-27
summary: How to make swiping, dragging and other touch movements feel natural. Use when people can drag, swipe or hold something.
---

## What is a gesture?
A gesture is a movement that controls something, like a swipe, a drag or a pinch. A good one feels like moving a real object, like sliding a paper across a table.

## Why it's important
People notice right away when something doesn't follow their finger. It feels slow or broken, even if it works.

## Choose the right gesture
- **Use the ones people know:** tap to choose, swipe to scroll or close, drag to move, pinch to zoom.
- **Always give another way.** Some people can't swipe or don't know they can. Add a button too, like "Close" or "Delete".
- **Don't use the system's gestures** for something else, like a swipe from the edge of the phone.
- **Make a new gesture only when you really need it,** and show people how to do it.

## While the finger is down
1. **Follow the finger exactly,** from the place where they touched it.
2. **Wait for a small movement first,** so a tap doesn't become a drag.
3. **Resist at the end.** When there's nothing more, let it move only a little instead of stopping hard.
4. **Show what will happen,** like a trash icon that appears while they swipe.

## When they let go
1. **Keep the speed.** If they throw it fast, it should move fast.
2. **Look at the distance and the speed.** A short, quick swipe should close it too, not only a long one.
3. **If they didn't go far enough, go back quickly.**
4. **Let them catch it again** while it's still moving.
5. **Use the same direction.** If a panel came up from the bottom, swiping down should close it.

## Example
A panel that opens from the bottom:

- **Slow drag, only a little:** it goes back up
- **Slow drag, more than half:** it closes
- **Quick swipe down:** it closes, even if it's short
- **"Close" button:** it closes too

## How to check
Try it on a real phone, with your thumb. Swipe fast, slowly, and change your mind halfway.

## Connected to
- [[app-animations]]: when people let go, the movement should follow the rules in app animations
- [[keyboard-and-focus]]: everything a gesture does should work with a keyboard too
- [[undo-and-confirm]]: if a swipe deletes something, let people undo it

---
title: Animate things together
tags: [ui, animation]
last-edited: 2026-12-27
summary: How to make several things move as one. Use when more than one thing moves at the same time.
---

## What does it mean?
When many things move at once, they should look like one movement. It's like a dance group: one person leads, and nobody waits in line for a turn.

## Why it's important
If each item waits for the one before it, people have to wait too. If everything moves on its own, they don't know where to look.

## Give each thing a role
- **Lead:** the one thing people should notice. It moves first and the most. Have only one.
- **Support:** things that go with it, like a subtitle. They move a little, just after.
- **Decoration:** small extras. They only fade in, or do nothing.
- **Still:** everything else. Most things should be here.

## How to do it
1. **Remove first.** Ask which things don't need to move at all.
2. **Move the rest at the same time.** Use an order only when it means something, like cause and effect.
3. **If you use an order, overlap it.** The next one starts while the first is still moving. The whole thing should take less than about 0.3 seconds in an app. A welcome page can take longer.
4. **Let people use it right away.** A button should work as soon as they can see it.
5. **Close everything at once.** People have already decided to leave.
6. **Use directions that make sense.** If "Next" slides to the left, "Back" slides to the right.

## Example
Deleting an item from a list:

- **Not good:** the item fades out, there is a pause, then the other items move up.
- **Good:** the item fades out while the others move up. It feels like one step.

## Connected to
- [[app-animations]]: first use app animations to decide if each thing should move
- [[color-guides-attention]]: color and movement should lead people to the same thing

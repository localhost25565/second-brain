---
title: If vs switch
tags: [basics, flow-control]
last-edited: 2026-12-27
summary: When to use if and when to use switch. Use when code has to choose between different paths.
---

## When to use if
- There are only one or two choices.
- You check a range, like "is the score more than 50?"
- You check different things together, like "is the player alive and has a key?"

```
if health is 0
    show "Game over"
else if health < 20 and has potion
    show "Use your potion"
```

## When to use switch
- You check **one value** against many exact choices, usually three or more.

```
switch direction
    "up":     move up
    "down":   move down
    "left":   move left
    "right":  move right
    default:  stay still
```

## How to choose
- If you have a long list of `else if` checking one value for exact matches, change it to a switch.
- If both work, pick the one that is easier to read.

## Connected to
- [[variables]]: if and switch usually check the value of a variable

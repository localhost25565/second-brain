---
title: For vs while
tags: [basics, flow-control]
last-edited: 2026-12-27
summary: When to use a for loop and when to use a while loop. Use when code has to repeat something.
---

## When to use for
- You go through a list, one item at a time.
- You know how many times to repeat, like "do this 5 times".

```
for each enemy in enemies
    move the enemy
```

## When to use while
- You **don't know** how many times to repeat.
- You wait for something to happen, like the right answer.

```
while guess is wrong
    guess = ask "Pick a number"
```

## How to choose
- Ask "Do I know how many times?" If yes, use for. If no, use while.
- If both work, use for. It stops by itself, so it's harder to make a loop that never ends.

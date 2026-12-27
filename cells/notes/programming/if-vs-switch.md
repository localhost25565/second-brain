---
title: If vs switch
tags: [basics, flow-control]
last-edited: 2026-12-27
summary: When to use if and when to use switch. Use when code has to choose between different paths.
---

## What are if and switch?
Both let a program choose what to do next. This is called flow control.

- **If** asks a yes or no question. It's like a guard at a door: "Are you 18 or older?" Yes, go in. No, stay out.
- **Switch** looks at one value and picks the matching choice. It's like a vending machine: press 1 for water, 2 for juice, 3 for soda.

## When to use if
- There are only one or two choices.
- You check a range, like "is the score more than 50?"
- You check different things together, like "is the player alive and has a key?"

## When to use switch
- You check **one value** against many exact choices, usually three or more.
- Each choice does something different.

## Example
Use if, because it checks a range and more than one thing:

```
if health is 0
    show "Game over"
else if health is less than 20 and player has a potion
    show "Use your potion"
```

Use switch, because it checks one value with many exact choices:

```
switch direction
    "up":     move up
    "down":   move down
    "left":   move left
    "right":  move right
    default:  stay still
```

## Good to know
- Always add a default to a switch, for when nothing matches.
- In some languages, you must end each choice with `break`, or the next one runs too.
- If you have a long list of `else if` checking the same value, change it to a switch.
- Pick the one that is easier to read. The speed is almost the same in most programs.

## Connected to
- [[variables]]: if and switch usually check the value of a variable

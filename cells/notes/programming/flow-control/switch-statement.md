---
title: Switch statement
tags: [basics, flow-control]
last-edited: 2026-12-27
summary: What a switch statement is and why it matters.
---

## What is a switch statement?
A switch statement looks at one value and runs the code for the choice that matches. It's like a vending machine: you press a number, and you get the drink for that number.

## Why it's important
When one value has many possible choices, a switch keeps them in one clear list. It's easy to read, and easy to add a new choice.

## Example
```
switch button
    1:        give water
    2:        give juice
    3:        give soda
    default:  show "Pick another number"
```

- **switch:** the value to look at
- **1, 2, 3:** the choices, usually called cases
- **default:** what to do when nothing matches

## Good to know
- Add a default, so the program knows what to do with a value you didn't expect.
- In some languages, you must end each case with `break`. If you forget, the next case runs too.
- Some languages don't have switch, or use another name for it, like `match` or `when`.

## Connected to
- [[if-vs-switch]]: when to use if and when to use switch

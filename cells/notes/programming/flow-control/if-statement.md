---
title: If statement
tags: [basics, flow-control]
last-edited: 2026-12-27
summary: What an if statement is and why it matters.
---

## What is an if statement?
An if statement runs code only when something is true. It's like a guard at a door who asks, "Do you have a ticket?" If yes, you go in. If not, you stay out.

## Why it's important
Without it, a program does the same thing every time. With it, the program can make decisions, like showing "Game over" only when the health is 0.

## Example
```
if has ticket
    open the door
else if is on the guest list
    call the manager
else
    say "Please buy a ticket"
```

- **if:** the first question
- **else if:** another question, asked only when the one before is not true
- **else:** what to do when nothing above is true

## Good to know
- The program checks from top to bottom and runs only the first one that is true. So the order matters.
- You don't always need `else`. Leave it out if there is nothing to do.
- Avoid putting many ifs inside each other. It gets hard to read.

## Connected to
- [[if-vs-switch]]: when to use if and when to use switch

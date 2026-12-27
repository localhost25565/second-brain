---
title: Variables
tags: [basics]
last-edited: 2026-12-27
summary: What a variable is and why it matters, explained with labeled boxes. Use when learning, teaching or naming variables in any language.
---

## The idea
A variable is a box with a label on it. The label is the name, and what's inside is the value.

Say you have two boxes, one for toys and one for food:

```mermaid
flowchart LR
  toys["Box: toys"] --> robot["Inside: robot"]
  food["Box: food"] --> fruit["Inside: apple"]
```

When you want the apple, you don't open every box. You look for the label "food". Code does the same: it uses the name to get the value.

## Example
This isn't a real programming language, just the idea:

```
toys = "robot"
food = "apple"

show food        → apple

food = "bread"
show food        → bread
```

The label stayed the same, but what's inside changed. That's why it's called a variable: it can vary.

## Why it's important
- **It remembers:** the program can keep something now and use it later.
- **Change it once:** if a price is used in ten places, you change the variable, not all ten.
- **Easier to read:** `price * quantity` makes sense. `25*4` doesn't tell you what it means.
- **It can change:** a score or a player's health goes up and down while the program runs.

## Good to know
- Pick a label that says what's inside. `food` is clear, `x` or `box2` is not.
- Keep one kind of thing in each box. Don't put toys in the food box.
- Some boxes are locked: you set the value once and it can't change. That is called a constant.

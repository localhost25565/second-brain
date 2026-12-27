---
title: Naming conventions
tags: [basics, clean-code]
last-edited: 2026-12-27
summary: How to name things in code. Use when writing or reviewing code in any language.
---

## What are naming conventions?
Naming conventions are rules for how to name things in code. They're like labels in a kitchen: when every jar is labeled the same way, anyone can find the sugar.

## Which style to use
Most programming languages have their own usual style. The same name can be written as `playerHealth` in one language and `player_health` in another.

- **If it's required, follow it.** Sometimes the language needs names written a certain way for the code to work, or the project or team has a rule.
- **If the project already exists, keep its style.** Look at how things are named in the code, and name new things the same way, even if you like another style better. Don't rename the old code just to change the style.
- **If it's a new project and nothing is required, it's up to you.** You can use your own style. The language's usual style is a good choice, because other people will find your code easier to read.

Whichever you pick, try to use the same style in the whole project.

## How to pick a good name
These work in any language. Only the way you write them changes.

- **Say what it is:** `playerHealth`, not `ph` or `data2`.
- **Variables are things:** `score`, `userName`
- **Functions are actions:** `saveGame`, `sendEmail`
- **Yes or no values sound like a question:** `isAlive`, `hasKey`
- **Lists are plural:** `enemies`, `orders`

## Example
Hard to understand:

```
if a and k > 0
    do(d)
```

Easy to understand:

```
if isAlive and keyCount > 0
    openDoor(frontDoor)
```

## Good to know
- Use the same word for the same thing. Don't mix `user`, `client` and `member` if they mean the same.
- Avoid short forms, unless everyone knows them, like `id` or `url`.
- A longer clear name is better than a short confusing one.

## Connected to
- [[variables]]: a variable's name is like the label on a box, so make it clear
- [[functions]]: name functions as actions, like `saveGame`
- [[project-defaults]]: names in code should be in US English too

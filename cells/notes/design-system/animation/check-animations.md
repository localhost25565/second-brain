---
title: Check your animations
tags: [ui, animation, review]
last-edited: 2026-12-27
summary: How to find and fix animations that are slow, broken or not needed. Use when a project already has animations.
---

## What is an animation check?
It means looking at every animation a project already has, and deciding to keep it, make it smaller or remove it. It's like cleaning a closet: you take out what you don't use, then fix what you keep.

## Why it's important
Animations get added one by one. Each one looks fine alone, but together they can make the app feel slow.

## How to do it
1. **List every animation,** and where it is.
2. **Remove the ones that aren't needed.** Start here, so you don't fix something you will delete.
3. **Interrupt the ones you keep.** Close a menu while it's still opening, or press a button five times quickly.
4. **Watch for stutter** on a slower phone or computer.
5. **Look for missing ones.** If something suddenly appears or disappears and it's confusing, a short animation may help.

## Which ones to remove or make smaller
- **Remove:** animations on keyboard shortcuts, on things people do all day, and on numbers or charts people are reading.
- **Remove:** every section fading in as people scroll.
- **Make smaller:** a button that grows and lifts when the mouse is over it. A color change is enough.
- **Make shorter:** anything that makes people wait.
- **Keep:** the ones that show what changed or where something came from.

Before you remove one, check what depends on it. Sometimes an element stays hidden until its animation runs.

## Common problems and how to fix them
- **It jumps or starts again when interrupted:** continue from where it is now, not from the beginning.
- **Clicks do nothing until it ends:** don't block the button. The change happens on the click, and the animation only shows it.
- **The page can't be used right after closing something:** let clicks go through as soon as it starts closing.
- **It stutters:** move, scale or fade the thing. Changing its width, height or position in the layout is more work for the device.

## When an AI does it
Show me the list first, with what to keep, change and remove, and why. Wait for my OK before you change anything.

## Connected to
- [[app-animations]]: the check uses the rules in app animations to decide what stays

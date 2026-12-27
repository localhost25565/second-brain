---
title: Make a website feel good on a phone
tags: [web, mobile, ui]
last-edited: 2026-12-27
summary: Small fixes that make a website feel like a real phone app. Use when building a website that people open on a phone.
---

## What does it mean?
A website can work on a phone and still feel wrong, because buttons react late or the page jumps. A few small fixes make it feel like an app you installed.

## Common problems and how to fix them
- **The page zooms in when people tap a field:** make the text in fields at least 16 pixels. Don't turn off zoom, because some people need it.
- **A button stays highlighted after a tap:** phones have no mouse. Show hover effects only on devices that really have hover (`@media (hover: hover)`).
- **A tap feels late:** change the button's look as soon as the finger touches it (`:active`), not when it lifts.
- **A button at the bottom is hidden by the browser's bar:** use `dvh` for the height of a full screen, not `vh`.
- **The camera or the system bar covers something:** keep the content inside the safe area.
- **The page behind moves when people scroll a panel:** keep the scroll inside the panel (`overscroll-behavior: contain`).
- **Holding a button selects its text:** turn off text selection for buttons only. People should still be able to copy normal text, like an address.
- **The bar at the top has the wrong color:** set `theme-color` for light and dark mode.

If one of these isn't a problem in your project, you don't need its fix.

## How to check
1. **Use a real phone.** A small window on a computer doesn't show most of these problems.
2. Try both an iPhone and an Android phone if you can, and one that is a few years old.
3. Open the keyboard, scroll to both ends, and turn the phone sideways.

If an AI can't test on a real phone, it should say so and list what I need to try.

## Connected to
- [[responsive-layout]]: responsive layout makes a website fit a phone, and these fixes make it feel good there
- [[spacing]]: spacing explains the safe area and how big a button should be
- [[active-field-in-view]]: on a phone, the keyboard shouldn't cover the active field

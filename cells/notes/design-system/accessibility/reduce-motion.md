---
title: Reduce motion
tags: [accessibility, animation, apple]
last-edited: 2026-12-27
summary: Follow the user's setting for less animation. Use when adding any animation or movement to an app, website or game.
---

## What is reduce motion?
Reduce motion is a setting on a phone or computer that asks apps to show less movement. It's like asking a driver to go easy on the turns: you still get there, just without feeling sick.

When it's on, your app should follow it by itself. The user shouldn't have to turn it on again inside your app.

## Why it's important
Some people feel dizzy or sick, get headaches, or lose focus when things move a lot on the screen.

## What to do when it's on
- **Just for looks:** stop the animation. Example: a floating background.
- **Shows something useful:** keep the message, but swap the movement for a soft fade or a color change. Example: an item flying into the cart becomes a quick highlight on the cart.
- **Plays by itself:** stop it, or add a pause button. Example: a slideshow that moves on its own.

Don't remove every animation. Change the ones that can make people feel sick.

## Movement to watch out for
- Big zooms and spinning
- Parallax (the background moves at a different speed than the front)
- Things moving in many directions or at different speeds
- Movement that never stops

## Example
```
if the user turned on reduce motion
    fade the new page in
else
    slide the new page in
```

## Where to find the setting in code
- **Websites:** `prefers-reduced-motion` in CSS
- **iPhone, iPad and Mac (SwiftUI):** `accessibilityReduceMotion`

## Source
[Apple's reduced motion guide](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/reduced-motion-evaluation-criteria)

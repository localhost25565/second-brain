---
title: Spacing
tags: [ui, layout]
last-edited: 2026-12-27
summary: How much space to leave on a screen, and what to group together. Use when placing anything on a screen.
---

## What is spacing?
Spacing is the empty space around and between things on a screen. It's like the space between tables in a restaurant: too little feels crowded, and you bump into things.

## Why it's important
Good spacing makes a screen easy to read, shows what belongs together, and helps people tap the right thing.

## The main kinds of space
- **Margin:** the space between the content and the edge of the screen. Use the same margin on every screen, and the device's standard margin if it has one.
- **Safe area:** the part of the screen that nothing covers. The camera, rounded corners and system bars can hide what is outside it. Keep text and buttons inside. A background can go all the way to the edge.
- **Space between things:** small inside a group, and bigger between groups.

## What to group together
Put things in the same group when they:

- **Are about the same thing,** like a photo, its title and its price
- **Are used together,** like the email and password fields
- **Do a similar job,** like "Edit", "Copy" and "Share"

Keep things apart when mixing them could cause a mistake, like "Delete" and "Save".

To show a group, use space first. If that's not clear enough, put the group in a box or add a thin line.

## Space for buttons
Anything people tap should be at least the size of a fingertip, about 1 cm across. On a website, use **48 by 48 pixels** in CSS.

- **Small icons are fine,** as long as the area around them can be tapped too, and that area is 48 by 48.
- **Around a button with a visible shape:** leave about a quarter of that size, or 12 pixels.
- **Around a button that is only text or an icon:** leave about half of that size, or 24 pixels.

On other platforms, use their own unit for the same size.

## Example
A payment screen:

```
Name           } close together,
Email          } same group

               more space

Card number    } close together,
Expiry date    } same group

               more space

[  Pay now  ]  inside the safe area
```

## Good to know
- Line things up. People expect things that line up to be in the same group.
- Don't let lines of text get too wide on a big screen. They are harder to read.
- Use the same few sizes of space everywhere, so the app feels neat.

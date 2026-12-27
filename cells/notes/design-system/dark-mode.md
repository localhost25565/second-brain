---
title: Dark mode
tags: [ui, color]
last-edited: 2026-12-27
summary: How to make a dark version of an app that is easy to read. Use when choosing colors or building any screen.
---

## What is dark mode?
Dark mode is a version of the app with light text on a dark background. It's like dimming the lights in a room: everything is still there, just easier to look at when it's dark.

Most devices have a setting for it. Your app should follow that setting by itself.

## Why it's important
- It's more comfortable in a dark place.
- Many people keep it on all the time, and a bright white app feels broken to them.
- It can save battery on some screens.

## How to do it
1. **Follow the device setting.** If you also add a switch in the app, include a "Same as device" option and make it the default.
2. **Use dark gray, not pure black.** Bright text on pure black can look blurry and tire the eyes.
3. **Use soft white for text, not pure white.** It's easier to read for a long time.
4. **Use softer colors.** Strong colors that look good on white can be hard to read on dark gray, so pick a lighter, less strong version.
5. **Make things on top a bit lighter.** Shadows are hard to see in the dark, so use a lighter gray for cards and pop-ups.
6. **Name colors by their job.** Use names like `background`, `text` and `link`. Then you only change the values for dark mode, not every screen.

## Example
- **background:** white `#FFFFFF` in light mode, dark gray `#121212` in dark mode
- **card:** white `#FFFFFF` in light mode, lighter gray `#1E1E1E` in dark mode
- **text:** dark gray `#222222` in light mode, soft white `#E0E0E0` in dark mode
- **link:** blue `#0B5FCC` in light mode, light blue `#7CC4FF` in dark mode

## Check before you finish
- Text is easy to read in both modes. The contrast (the difference between the text and the background) should be at least 4.5 to 1.
- Logos, icons and images still show up on a dark background.
- Every screen works in both modes, including loading, empty, error and offline.

## Connected to
- [[reduce-motion]]: the same idea, follow what the person chose on their device
- [[screen-states]]: check each state in dark mode too

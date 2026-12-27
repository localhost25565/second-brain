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

## How to do it
1. **Follow the device setting.** Avoid adding a separate dark mode switch in the app. It's one more thing to set, and the app can look broken if it doesn't match the device.
2. **Use a dark background with brighter text and icons.** Don't just flip every color. Some need their own dark version.
3. **Make things on top a bit lighter.** The background is the darkest, and cards and pop-ups are a lighter gray, so they look closer.
4. **Name colors by their job.** Use names like `background`, `text` and `link`. Then you only change the values for dark mode, not every screen.
5. **Darken white images a little.** A picture with a white background can glow on a dark screen.

## Example
- **background:** white `#FFFFFF` in light mode, black `#000000` in dark mode
- **card:** white `#FFFFFF` in light mode, dark gray `#1C1C1E` in dark mode
- **text:** black `#000000` in light mode, white `#FFFFFF` in dark mode
- **link:** blue `#1E6EF4` in light mode, light blue `#5CB8FF` in dark mode

## Check before you finish
- Text is easy to read in both modes. The contrast (the difference between the text and the background) should be at least 4.5 to 1. Aim for 7 to 1, most of all for small text.
- Logos, icons and images show up in both modes. If one doesn't, make a separate version for dark mode.
- The app still looks right if the mode changes while it's open.
- Every screen works in both modes, including loading, empty, error and offline.

## Connected to
- [[reduce-motion]]: dark mode and reduce motion both follow what the person chose on their device
- [[screen-states]]: check every screen state in dark mode too

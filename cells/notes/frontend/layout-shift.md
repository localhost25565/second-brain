---
title: Layout shift
tags: [ui, layout, performance]
last-edited: 2026-12-27
summary: How to stop things on a screen from moving by themselves. Use when building or checking any screen.
---

## What is a layout shift?
A layout shift is when things on the screen move by themselves, because something new appeared or changed size. It's like someone moving your chair just as you sit down.

## Why it's important
People lose their place while reading, or tap the wrong thing. For example, they go to press "Cancel", an image loads above it, and they press "Pay" instead.

## What causes it and how to fix it
The main rule: **save the space before the content arrives.**

- **Images and videos:** give them a width and height, or a fixed shape like 16:9, so the space is ready before they load.
- **Data that loads late:** show gray shapes with the same size as the real content.
- **Ads, maps and other embedded content:** give them a box with a minimum height. If they load late, put them lower on the screen.
- **Banners and messages:** show them on top of the content, or keep a space for them. Don't push everything down.
- **New items in a list:** don't add them above what people are reading. Show a button like "3 new posts", and let them choose when to see them.
- **Fonts:** load the important ones early, and choose a backup font with a similar size, so the text doesn't move when the real font appears.
- **Animations:** move or scale the thing itself, without changing the space it takes up. Then nothing around it moves.

## Things that move after loading
- **A button that changes its text,** like "Save" to "Saving...": make it wide enough for the longest one.
- **An error message:** keep a space for it, so it doesn't push the button down.
- **Numbers that change,** like a timer or a price: use digits with the same width.
- **Something that turns bold** when people choose it: change its color instead, because bold text is wider.

## Example
An article with a photo at the top:

- **Before:** the text shows first. The photo loads, and the text jumps down while you're reading.
- **After:** an empty box holds the photo's place. The photo fills it, and the text stays where it is.

## How to check
1. Load the screen on a slow connection, and watch for anything that moves.
2. Scroll all the way down, because things that load later can move too.
3. Press the buttons and send a form with a mistake. Watch what moves.
4. Try it on a small screen too.
5. On a website, the browser's developer tools can show what moved. The score is called CLS (Cumulative Layout Shift), and 0.1 or less is good.

## Good to know
Moving is fine when people expect it, like when they tap to open a section. Make it happen right after the tap.

## Connected to
- [[screen-states]]: a good loading state saves the space for the content, so there is no layout shift
- [[responsive-layout]]: save space in a way that still fits every screen size, like a shape instead of a fixed width

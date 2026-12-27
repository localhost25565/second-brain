---
title: Test with difficult content
tags: [ui, testing]
last-edited: 2026-12-27
summary: Try a screen with long, short, missing and huge content. Use before saying any screen is finished.
---

## What does it mean?
It means trying a screen with the kind of content real people have, not only the perfect examples. It's like testing an umbrella in the rain, not only in the store.

## Why it's important
A design often looks good because the sample content is perfect: short names, nice photos and every field filled in. Real content is messy, and that is when things break.

## What to try
- **Long:** a very long name, email or title, with no spaces to break the line
- **Short:** a name with one or two letters
- **Missing:** no photo, no description, no last name
- **None:** an empty list, or a search with no results
- **Exactly one:** it should say "1 item", not "1 items"
- **A lot:** a list with 1,000 items, or a number like 1,284,000
- **Other languages:** letters like ñ and ł, emoji, longer words, and text that reads from right to left if the app supports it

Use content that could be real. A name with 5,000 letters doesn't prove much.

## How to do it
1. **List everything the screen shows,** like names, dates, photos and counts.
2. **Make a second set of sample content** with the difficult ones mixed in.
3. **Add a simple way to switch** between the normal and the difficult set while you build. Remove it before you publish.
4. **Check it on a narrow and a wide screen,** and with bigger text.
5. **Write down what broke, then decide how to fix it.** For example, should a long name go to the next line or be cut off?

## What to look for
- text that goes outside its box, or covers something else
- a button pushed off the screen
- a photo that is stretched or squeezed
- an empty space where something is missing, like a line with no last name. In a table, a dash is fine.

## Example
A list of team members looks fine with "Ana Cruz". With "Maria Alexandra Montgomery-Villanueva", the name pushes the "Remove" button off the screen. The fix: let the name use two lines, and keep the button's size.

## Connected to
- [[screen-states]]: difficult content tests the normal state, and screen states covers empty, loading, error and offline
- [[release-checklist]]: remove the difficult sample content and its switch before publishing

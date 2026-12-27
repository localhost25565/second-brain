---
title: Write less code
tags: [programming, simplicity]
last-edited: 2026-12-27
summary: How to solve a problem with the least new code. Use before writing or reviewing any code.
---

## What does it mean?
It means solving the whole problem with as little new code as possible. It's like packing for a trip: bring everything you need, but leave the "just in case" things at home.

## Why it's important
Every line has to be read, tested and fixed one day. Less code means fewer bugs, and it's easier to change later. AIs often build more than you asked for.

## How to do it
1. **Ask if it's needed.** Don't add features, options or settings nobody asked for.
2. **Look before you write.** Use the first one that works:
   - something the project already has
   - something built into the language or the platform
   - a library the project already uses
   - new code
3. **Make the smallest change that fully works.** Include everything it affects, like other code that uses it and its tests. Short is good, but it must still be easy to read.
4. **Fix a problem once, at its source.** If a date is wrong on five screens, fix the one function that makes the date, not all five screens.
5. **Say what you skipped,** and any risk I should know about.

## What to never cut
- security
- checking what people type or send
- handling errors, and protecting people's data
- accessibility
- tests for the parts that matter
- anything I asked for

## Example
**Task:** let people choose a date.

- **Too much:** add a date library, write a component around it, and add settings for colors and languages.
- **Enough:** use the date picker the project already has. If there isn't one, use the one built into the platform.
- **What to say:** "I used the built-in date picker. It looks a little different in each browser."

## When an AI does it
The implementer follows these steps before writing code. The reviewer reports code that isn't needed, and also anything important that was cut.

## Connected to
- [[built-in-web-features]]: on a website, checking for a built-in web feature first is one way to write less code
- [[ai-roles-and-models]]: the reviewer also checks that the implementer didn't write more code than needed

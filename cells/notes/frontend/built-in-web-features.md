---
title: Use built-in web features first
tags: [web, tools]
last-edited: 2026-12-27
summary: Use what the browser already has before adding a library. Use when building a website or choosing a web library.
---

## What are built-in web features?
Built-in features are things HTML, CSS and JavaScript can already do in the browser, without adding anything. New ones come out every year. It's like checking your toolbox before you go to the store: you may already have what you need.

## Why it's important
- The page loads faster, because there is less to download.
- There is less to update, and less that can break.
- Many built-in features already work with a keyboard and screen readers.

## How to choose
1. **Look for a built-in feature first.** Search for what you need, because there may be a new one you don't know yet.
2. **Check if browsers support it.** Baseline shows which features work in all the main browsers. Look it up on webstatus.dev first. If you can't find it there, use Can I Use, then MDN.
3. **Decide with this:**
   - **Widely available:** use it. All the main browsers have had it for about two and a half years or more.
   - **Newly available:** all the main browsers have it, but people with older ones may not. Use it if the page still works without it.
   - **Limited availability:** some main browsers don't have it yet. Don't depend on it.
4. **Use a library only when it's worth it,** like when the built-in feature can't do what you need, or would take a lot more code.

## Example
- **Pop-up window:** the `<dialog>` element, instead of a pop-up library
- **Section that opens and closes:** the `<details>` element, instead of an accordion library
- **Showing dates and money:** `Intl` in JavaScript, instead of a formatting library
- **Card that changes with its own size:** container queries in CSS, instead of a script

## Good to know
- Check the status each time. A feature that wasn't ready last year may be ready now.
- If a project already uses a library for something, keep using it for now. When you update the project, check if a built-in feature can replace it, and ask before you do.

## Connected to
- [[preferred-tools]]: on a website, check for a built-in web feature before adding any library, even one from preferred tools

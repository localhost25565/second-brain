---
title: Session handoff
tags: [ai, setup]
last-edited: 2026-12-27
summary: What to do when an AI session gets long, and how to continue the work in a new one. Use before compacting or starting a new session.
---

## What is a session handoff?
A handoff is a summary that lets a new session continue the work of an old one. It's like a nurse telling the next nurse about each patient before going home.

## Ask me first
A session can only hold so much. When it's getting full, or the task changes, stop and ask me what I want:

- **Compact:** stay in this session, and shorten what was said so far. Good when we're in the middle of something.
- **New session:** start clean with a handoff. Good when one part is done, or the session is confused by old details.

Say which one you suggest, and why. Ask early, before the tool compacts by itself.

## What to write in the handoff
Give it to me as one message that I can paste into the new session.

**Always include:**

- **Name:** a short, clear name for the new session, like "Fix login bug"
- **Goal:** what we want in the end
- **Next:** the very next step

**Add only if there is something to say:**

- **Rules:** if I asked for something to be done, or not done, a certain way
- **Done:** if a part is finished and works
- **Failed:** if we tried something that didn't work, and why
- **Problems:** if something is still broken or not sure
- **Decisions:** if we chose something, and why
- **Files:** if some files are important or changed
- **Use:** if some notes or skills will help with the next step

This is a guide, not a form to fill in. Don't add a part just to fill it, and don't make anything up. If something important doesn't fit here, add it anyway.

When compacting, keep these same things.

## Example
A small task, where nothing failed and nothing is broken:

```
Name:  Add forgot password
Goal:  a login page for the shop
Done:  the form works on phone and desktop
Rules: keep the button on
Use:   the Forms note
Next:  add the "Forgot password" link
```

## Good to know
- Don't copy what is already written down, like a plan, a commit or a file. Say where it is instead.
- The new session knows nothing, so don't write "as we said before".
- Be exact. Use real file names and the real error message.
- Say what you checked, and what you only think is true.
- Never put passwords or keys in it.
- In the new session, read the handoff and check the files before you continue.

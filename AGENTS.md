# Guide for AI

This folder holds the owner's notes. Treat them as how the owner likes things done.

## Before starting a task

1. Read `vault/index.md`. It has one line per note.
2. Open only the notes that fit the task. Don't read the whole vault.
3. Follow what they say. If a note doesn't suit the project, say so before going another way.
4. To find notes that point to the one you opened, search the vault for `[[its-file-name]]`.

## Saving a note

1. Check the index first. If a note on the same idea exists, update it instead.
2. Put the file in the topic folder that fits, or `vault/sandbox/` if unsure. Make a new topic folder only when nothing fits.
3. Keep it to one idea, in short, plain words.
4. Add its line to `vault/index.md`.

Use this format:

```markdown
---
title: Short, clear title
tags: [first-tag, second-tag]
last-edited: 2026-12-27
summary: What it says, and when it is useful. One line.
---

## The idea

## Connected to
- [[other-note]]: why the two are connected
```

- Name the file in lowercase with dashes, like `game-debug-controls.md`. Every file name must be unique across the vault.
- `last-edited` is the day the note was last changed. Set it to today whenever you change a note. If it is over a year old, check that tools and versions the note mentions are still current.
- Sections other than "Connected to" are up to you. Use what the idea needs.
- Don't invent the owner's experiences or opinions.

## Images and diagrams

- Add one only when it explains something better than words.
- For a flow, a structure or a simple chart, write a Mermaid diagram in a ` ```mermaid ` code block. It is text, so any AI can read it too.
- Put image files in `vault/images/` and link them from the note: `![What the image shows](../images/file-name.png)`. Describe the image well, because some AIs only see that text.

## Links

- Link only when reading one note would really help with the other. One to three links is normal, and none is fine.
- Write a link in one note only. The viewer shows it on the other note by itself, so never write backlinks.

## Leave alone

Don't change anything in `ui/` unless the owner asks for it.

## When the index gets long

Past about 100 notes, give each topic folder its own `index.md`, and make `vault/index.md` a list of topics.

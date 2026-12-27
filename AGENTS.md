# Guide for AI

This folder holds the owner's notes, in `cells/` (like brain cells). Treat them as how the owner likes things done.

## Before starting a task

1. Read `cells/index.md`. It has one line per note.
2. Open only the notes that fit the task. Don't read every note.
3. Follow what they say. If a note doesn't suit the project, say so before going another way.
4. To find notes that point to the one you opened, search `cells/` for `[[its-file-name`.

## Suggesting a note during a project

When you work on another project with the owner, watch for things worth keeping:

- the owner learned something new
- the owner made a decision, and why
- a hard problem was solved, and what fixed it
- the owner corrected you, or said how they like something done. Follow the note `learn-from-my-corrections.md`

Suggest it when the task is done, not in the middle. Say in one or two lines what you would save, and whether it is a new note or goes into an existing one.

- **Always ask first.** Save it only if the owner says yes. If they say no, don't suggest the same thing again.
- **Suggest only what is useful in other projects too.** Skip small or one-time things, and anything a note already says.
- **Keep private things out,** like passwords, keys and client details.

## Saving a note

1. Check the index first, and decide where it belongs:
   - **Add it to an existing note** if it's about the same idea, like a new tip or one more case. Example: the offline state went into the screen states note. Then read the whole note again: update anything that changed, and check that nothing repeats or disagrees. Follow "Updating a note" below.
   - **Make a new note** if it's a different idea, or if adding it would make the note long or mix two topics. Then connect the two notes.
   - If it could go either way, add it to the existing note. It can be split later.
2. Put the file in the topic folder in `cells/notes/` that fits, or `cells/notes/sandbox/` if unsure. Make a new topic folder only when nothing fits.
   - A topic can have subfolders, like `cells/notes/topic/subtopic/note.md`. Use one when several notes in a topic belong together, or when the owner asks. One level of subfolders is usually enough.
3. Keep it to one idea, in short, plain words.
4. Add its line to `cells/index.md`, under its topic. For a subfolder, put a `### subtopic` header under the topic.

Use this format:

```markdown
---
title: Short, clear title
tags: [first-tag, second-tag]
last-edited: 2026-12-27
summary: What the note is about, in one short sentence.
---

## What is it?

## Connected to
- [[other-note]]: why the two are connected
```

- Name the file in lowercase with dashes, like `game-debug-controls.md`. Every file name must be unique across `cells/`.
- `last-edited` is the day the note was last changed. Set it to today whenever you change a note. If it is over a year old, check that tools and versions the note mentions are still current.
- Don't invent the owner's experiences or opinions.

## Updating a note

When a note changes, update everything connected to it too, so nothing is left out of date.

1. **Its line in `cells/index.md`:** keep it the same as the note's summary.
2. **Notes that link to it:** search `cells/` for `[[its-file-name`, and fix anything that is no longer true.
3. **Notes it links to:** check that they still agree with it.
4. **Renamed something?** Search the whole folder for the old name, including this guide and `README.md`, and change it everywhere.

Change only what the update affects. If two notes disagree and it isn't clear which is right, ask the owner. At the end, tell the owner which other files changed.

## Keep it organized

Each time you add or change a note, look at the notes around it too:

- **Split** a note when it covers two ideas, or gets too long for one quick read (more than about 500 words). Give each idea its own note and connect them.
- **Combine** notes when they say mostly the same thing. Keep one, move the useful parts into it, and remove the other.
- **Move** a tip to the note where it fits best, and link to it. Say each thing in one place only.
- **Group** notes in a subfolder when three or more in a topic belong together.

Never lose information when you do this. Then follow "Updating a note" for every note you touched, and tell the owner what you split, combined or moved.

## Keep notes simple

The owner should understand a note in one quick read.

- **Summary:** one short sentence, like "What a variable is and why it matters." Don't describe how the note explains it. Add "Use when..." only to a how-to note that an AI should follow during a task.
- **Headers:** say exactly what the section holds, like "What is a variable?" or "Why it's important". Avoid vague ones like "The idea" or "Overview".
- **English:** write in US English, like "color", "center" and "organize".
- **Words:** short sentences and everyday words. Explain a technical term the first time it appears.
- **Example:** give one small, familiar example. A comparison to real life helps, but say what the thing really is first, then what it is like: "A variable is a name that holds a value. It's like a box with a label on it."
- **Length:** only the sections the note needs. For a basic topic, what it is, an example and why it matters are usually enough. For a how-to, keep only the main steps and put advanced options in one short "extras" line. When you simplify a note, use easier words before you remove information.
- **Design notes:** for how things work, follow Apple's latest Human Interface Guidelines only, for now. Check the current page before writing, and don't mix in advice from other design systems. For how things look, follow the note `give-a-design-its-own-look.md`. The owner also approved ideas from Vercel's Web Interface Guidelines, and one exception to Apple: in forms, keep the button on, and show what is missing after people press it. These were approved too: 48 by 48 pixels as the size to tap on a website, short animation times (about 0.3 seconds) as a suggestion, and the first field gets the focus when a form opens. If something else disagrees with Apple, follow Apple, or ask the owner. Still write the note so it works on any platform.
- **No sources:** don't add source links or a source section, because they can change. Naming a site the owner wants to use, like webstatus.dev, is fine. Still check that the facts are right before you write them.
- **Keep it general:** a note should work for any project: web, iOS, Android, Windows or games. Don't add sections or code for one platform, tool or programming language unless the owner asks for it. When you use a note in a project, look up how that platform does it.

`cells/notes/programming/variables.md` is a good example to copy.

## Images and diagrams

- Add one only when it explains something better than words.
- For a flow, a structure or a simple chart, write a Mermaid diagram in a ` ```mermaid ` code block. It is text, so any AI can read it too.
- Put image files in `cells/assets/` and link them from the note: `![What the image shows](../../assets/file-name.png)`. From a subfolder, use `../../../assets/`. Describe the image well, because some AIs only see that text.

## Links

- Next to each link, say clearly why the two notes are connected. The same words show on both notes in the viewer, so use the real names, not "this", "there" or "them".
- Link only when reading one note would really help with the other. One to three links is normal, and none is fine.
- Write a link in one note only. The viewer shows it on the other note by itself, so never write backlinks.

## Leave alone

Don't change anything in `cortex/` (the graph viewer) unless the owner asks for it.

## When the index gets long

Past about 100 notes, give each topic folder its own `index.md`, and make `cells/index.md` a list of topics.

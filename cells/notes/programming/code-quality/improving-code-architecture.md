---
title: Improving code architecture
tags: [programming, architecture, planning]
last-edited: 2026-12-27
summary: How to find messy parts of a project and improve them safely. Use when code gets hard to change, or when I ask to improve a project.
---

## What is code architecture?
Code architecture is how a project is split into parts, and how those parts work together. It's like the rooms in a house: everything is easier when each room has a clear purpose.

Improving it changes how the code is organized, not what the app does.

## Why it's important
Projects get messy as they grow. A good structure makes it easier to add features, find bugs and understand the code, for you and for an AI.

## Signs that a part needs work
- One small change means editing many files.
- You have to open many files to understand one thing.
- The same code is in more than one place.
- One file does many unrelated jobs.
- A part is hard to test.

## What good looks like
**Simple on the outside, hard work on the inside.** A part should be easy to use without knowing how it works. It's like a car: you use the pedals, and the engine does the rest.

For example, saving a note:

```mermaid
flowchart LR
  subgraph Before
    A[Screen] --> B[Check text]
    A --> C[Add date]
    A --> D[Write file]
  end
  subgraph After
    E[Screen] --> F[Save note]
    F --> G[Check, add date, write file]
  end
```

Before, every screen has to know all the steps. After, a screen only says "save note".

## How to do it
1. **Choose where to look.** Start with the parts that change often. If a messy part works and nobody touches it, leave it.
2. **List what could be better.** For each one, say what the problem is, what would change and how it helps. Show a simple before and after picture.
3. **Recommend one to start with,** and let me choose. Don't change any code yet.
4. **Check that there are tests** for that part. If not, add them first, so you know if something breaks.
5. **Change it in small steps,** and run the tests after each one.
6. **Keep it separate.** Don't add features or fix other things at the same time.

## When an AI does it
The implementer makes the list and waits for my choice. After the change, the reviewer checks that the app still works the same and that the code is really simpler.

If nothing needs to change, say so. Don't add extra parts for things the project might need one day.

## Connected to
- [[ai-setup]]: changing how a project is organized is a big change, so an AI should ask me first
- [[ai-roles-and-models]]: the implementer makes the change and the reviewer checks it
- [[writing-tests]]: tests show that the app still works the same after the change

---
title: Update checklist
tags: [maintenance, tools]
last-edited: 2026-12-27
summary: How to keep a project's libraries and tools up to date. Use when updating a project or coming back to an old one.
---

## Before you update
1. **Make sure the project works now.** Then if something breaks, you know the update did it.
2. **List what the project depends on:** the libraries, and the tool that runs it.

## What to update
1. **Remove libraries nobody uses.** Do this first, so there is less to update.
2. **Update the main tool,** the one that runs or builds the project. Read what is new in it. An AI must ask the user first, because this update can affect the whole project.
3. **Look for libraries you can replace.** New versions of the language, the tool or the platform (like a browser or a phone) often have new things built in. If one of them can now do the job of a library, use the built-in one.
4. **Update the libraries that are left.** Do big updates one at a time, because they can break things. Read what changed first. An AI must ask the user before a big one, but can do small ones without asking.

## After you update
- Test the project again.
- Save each big change as its own commit, so it's easy to go back.

## Good to know
- An AI must also ask the user before replacing a library. Say what it would be replaced with, and what gets better.
- Replace a library only if the built-in one does everything the project needs.
- Don't wait too long between updates. Many small updates are easier than one big one.
- Update sooner if a library has a security problem.

## Connected to
- [[built-in-web-features]]: when updating a website, check if a built-in web feature can replace a library
- [[semantic-versioning]]: the version number of a library tells you if an update can break something
- [[release-checklist]]: after updating a project, follow the release checklist before you publish it

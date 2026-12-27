---
title: Release checklist
tags: [publishing, testing]
last-edited: 2026-12-27
summary: What to do before publishing. Use when a project is about to be released or updated.
---

## Before you publish
1. **Remove what users don't need.** Take out anything that is only for development.
2. **Important: remove test data, placeholders and secrets.**
   - **Test data:** fake users, orders or anything you made only for testing.
   - **Placeholders:** temporary text, images or links, like "Your title here". Replace them with the real ones.
   - **Secrets:** things like passwords and private keys. If a secret was ever saved in version control, replace it with a new one, because it stays in the history.
3. **Test every screen state,** including offline.
4. **Check how it looks:** dark mode, bigger text and contrast.
5. **Bump the version number.** Use a proper version convention, which is a set of rules for which number to change and when.

## Connected to
- [[screen-states]]: the release checklist asks you to test every screen state
- [[dark-mode]]: the release checklist asks you to check dark mode and contrast

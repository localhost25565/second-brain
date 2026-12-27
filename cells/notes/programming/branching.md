---
title: Branching
tags: [version-control]
last-edited: 2026-12-27
summary: How to work on a change without breaking the main code. Use when starting a new feature or fix.
---

## What is a branch?
A branch is a separate copy of the project where you can make changes safely. It's like writing a draft on another paper: the original stays clean until the draft is ready.

The original is usually called `main`.

## Why it's important
- `main` always works, even while you're in the middle of something.
- You can work on many things at once without mixing them.
- If an idea doesn't work, you delete the branch and nothing is broken.

## How to do it
1. **Branch off the main branch.** Get the latest version of `main` first.
2. **Name it with the commit type,** then a short name: `type/short-name`.
3. **Work and commit there,** as many times as you need.
4. **Test it,** then merge it back into `main` when it's done. Merging means adding your changes to the original.
5. **Delete the branch.** You don't need it anymore.

## Example
Adding a login page:

```mermaid
gitGraph
  commit id: "app works"
  branch feat/login-page
  commit id: "add form"
  commit id: "add errors"
  checkout main
  merge feat/login-page
```

More names:

- `fix/broken-save-button`
- `docs/how-to-install`

## Good to know
- Use lowercase and dashes, with no spaces.
- Put one feature or fix in each branch.
- Keep it short. A branch that stays open for weeks is harder to merge.
- If the project already names branches another way, keep that way.

## Connected to
- [[conventional-commits]]: branch names start with the same types as conventional commits, like `feat` and `fix`

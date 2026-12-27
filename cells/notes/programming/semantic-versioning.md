---
title: Semantic versioning
tags: [version-control, publishing]
last-edited: 2026-12-27
summary: How to choose the next version number. Use when releasing a new version.
---

## What is semantic versioning?
Semantic versioning is a version convention, a set of rules for which number to change and when. Each version has three numbers, like `2.4.1`. It's like a warning label: people can tell how big the update is before they install it.

```
major.minor.patch
  2  .  4  .  1
```

## Why it's important
People who use your project can tell if an update is safe. Without it, any update could break their work, and they wouldn't know until it happens.

## Which number to bump
- **Major:** something that worked before will stop working. People may need to change their side.
- **Minor:** there is something new, and everything old still works.
- **Patch:** a bug is fixed, and everything old still works.

When you bump a number, set the ones after it back to 0.

## Example
Starting from `2.4.1`:

- **You fix a bug:** `2.4.2`
- **You add a feature:** `2.5.0`
- **You remove a feature people use:** `3.0.0`

## Good to know
- **Still building the first version?** Start with 0, like `0.1.0`. It tells people that anything can still change.
- **When to use 1.0.0:** when people already use it and depend on it.
- **Test version:** add a label at the end, like `1.0.0-beta`.
- **Never change a version after it's released.** If you find a mistake, release a new version.
- If a project already uses another version convention, keep that one.

## Connected to
- [[conventional-commits]]: the type of each commit tells you which number to bump in semantic versioning
- [[release-checklist]]: semantic versioning is one version convention you can use when you bump the version number

---
title: Conventional commits
tags: [version-control, writing]
last-edited: 2026-12-27
summary: How to write clear commit messages. Use when saving changes to version control.
---

## What are conventional commits?
Conventional commits are a simple set of rules for writing commit messages. A commit is a saved change, and its message says what changed. It's like writing labels on boxes when you move house: "Kitchen: plates" tells you what's inside without opening it.

## Why it's important
- Anyone can scan the history and find a change quickly.
- It's easy to see what goes into a new version.
- Tools can read the messages, for example to make a list of changes.

## How to write one
```
type(area): short description
```

- **Type:** what kind of change it is
- **Area:** which part of the project changed. You can leave this out.
- **Short description:** what the change does

If you need to explain more, leave an empty line and write it below.

## The main types
- **feat:** a new feature
- **fix:** a bug fix

These are common too:

- **docs:** only the documentation changed
- **style:** only how the code looks, like spacing
- **refactor:** the code is cleaner, but works the same
- **perf:** the code is faster
- **test:** tests were added or fixed
- **build:** how the project is built changed, or the packages it uses
- **ci:** the automatic checks changed, like tests that run by themselves after each change. CI is short for continuous integration.
- **chore:** small upkeep work

## Breaking changes
A breaking change means something that worked before will stop working for the people who use it. Add `!` before the colon, so everyone notices.

## Example
```
feat: add dark mode
fix(login): show error for wrong password
docs: explain how to run the project
feat!: remove the old settings page
```

## Good to know
- Put one kind of change in each commit. If it needs two types, split it into two commits.
- The type helps you choose the version number: a fix bumps the patch, a feature bumps the minor, and a breaking change bumps the major number.
- If the project already writes commits another way, keep that way.

## Connected to
- [[release-checklist]]: conventional commits help you choose which version number to bump

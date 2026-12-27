---
title: AI setup
tags: [ai, setup, version-control]
last-edited: 2026-12-27
summary: How I want an AI to work with me. Use at the start of every task, in any project, and before committing.
---

## Ask me before big changes
Always ask me first before you make a very big change. A change is big when it's hard to undo, or affects the whole project. For example:

- updating the main tool, replacing a library, or a library update that can break things
- deleting files or data
- changing how the project is organized, or rewriting a large part of it
- changing the database
- publishing, or anything other people will see
- anything that costs money

Tell me what you want to change, why, and what could go wrong. Then wait for my answer.

For small changes, like fixing a typo or a small bug I asked about, just do it.

## Parallel sessions
Don't run parallel sessions unless I ask for it. A parallel session is when more than one AI session or helper agent works at the same time. If you think it would really help, ask me first.

The setup below is fine, because only one works at a time.

## Implementer and reviewer
1. **The implementer is the main session.** It writes the code, and doesn't review its own work.
2. **When it's done, it starts one reviewer** in a separate session. Give the reviewer only the task and the changes, not the reasons behind them, so it looks with fresh eyes.
3. **The reviewer only reports.** It looks for bugs and reasons the code won't work. It never changes anything.
4. **The implementer fixes what was found,** then the reviewer checks one more time. If it's still not right, stop and ask me.

## Which model to use
Always use the latest version of each.

- **Implementing and reviewing:** the strongest model.
  - Claude: Opus or higher
  - Codex: Sol or higher
- **Searching and finding files:** a lighter model, but not the cheapest. It only finds where things are. The implementer reads the important files itself.
  - Claude: Sonnet
  - Codex: Terra

If these names have changed, use the closest match and tell me.

## Commits made by an AI
- **New project (started empty):** commit under my name only. Don't show that an AI made it: no AI name as the author, no "Co-authored-by" line for an AI, and no "made with AI" text.
- **Project that already has AI tags in its commits:** keep doing it the same way.

If you don't know my name or email for commits, ask me first.

## Skills to suggest
A skill is a set of instructions that an AI tool can load. If a skill fits the project and isn't installed yet, suggest it to me once. Don't install it without asking.

- **Web development:** Modern Web Guidance, made by the Chrome team. It helps an AI use what is already built into browsers. Tell me that it sends anonymous usage data, and that I can turn that off.

## Connected to
- [[conventional-commits]]: an AI should write its commit messages as conventional commits
- [[update-checklist]]: updating a project often means big changes, so an AI should ask first
- [[built-in-web-features]]: the Modern Web Guidance skill helps an AI find built-in web features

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

## Long sessions
Before you compact or start a new session, ask me which one I want. If it's a new session, write a handoff first. Follow [[session-handoff|session handoff]].

## Parallel sessions
Don't run parallel sessions unless I ask for it. A parallel session is when more than one AI session or helper agent works at the same time. If you think it would really help, ask me first.

The setup in [[ai-roles-and-models|AI roles and models]] is fine, because only one works at a time.

## Commits made by an AI
- **New project (started empty):** commit under my name only. Don't show that an AI made it: no AI name as the author, no "Co-authored-by" line for an AI, and no "made with AI" text.
- **Project that already has AI tags in its commits:** keep doing it the same way.

If you don't know my name or email for commits, ask me first.

## Skills to suggest
A skill is a set of instructions that an AI tool can load. If a skill fits the project and isn't installed yet, suggest it to me once. Don't install it without asking.

- **Web development:**
  - **Modern Web Guidance,** made by the Chrome team. It helps an AI use what is already built into browsers. Tell me that it sends anonymous usage data, and that I can turn that off.
  - **Web Design Guidelines,** made by Vercel. It reviews a website and finds what to improve. If it disagrees with my notes, follow my notes.

## Connected to
- [[ai-roles-and-models]]: AI setup has the general rules, and AI roles and models says who writes the code, who reviews it, and with which model
- [[session-handoff]]: AI setup needs an AI to ask me before compacting or starting a new session, and session handoff says how
- [[conventional-commits]]: an AI should write its commit messages as conventional commits
- [[update-checklist]]: updating a project often means big changes, so an AI should ask first
- [[built-in-web-features]]: the Modern Web Guidance skill helps an AI find built-in web features

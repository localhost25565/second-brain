---
title: Skills to suggest
tags: [ai, setup, tools]
last-edited: 2026-12-27
summary: Which skills an AI should suggest for each kind of project. Use when starting or joining a project.
---

## What is a skill?
A skill is a set of instructions that an AI tool can load. If a skill fits the project and isn't installed yet, suggest it to me once. Don't install it without asking. When you ask, also ask where I want it: only in this project, or globally (for all my projects). If a skill disagrees with my notes, follow my notes.

## For any project
- **find-skills,** made by Vercel. It helps an AI search for more skills that fit the project. When it finds one, tell me who made it, what it does and why it helps, then ask me before you install it. Anyone can publish a skill, so prefer well-known makers.

## Which skill for which project
- **Web development:**
  - **Modern Web Guidance,** made by the Chrome team. It helps an AI use what is already built into browsers. Tell me that it sends anonymous usage data, and that I can turn that off.
  - **Web Design Guidelines,** made by Vercel. It reviews a website and finds what to improve.
- **Project hosted on Vercel:**
  - **deploy-to-vercel,** made by Vercel. It puts the project online. Always ask me before you use it to publish, because other people can see it.
  - **React Best Practices,** made by Vercel, if the project uses React or Next.js. It helps an AI write React code that loads and runs fast.
- **Next.js project, on any host:**
  - **next-dev-loop,** made by Vercel. After each change, the AI opens the running page and checks that it really works. Tell me that it also needs a tool called agent-browser.
- **Web project that builds its own components (reusable parts, like buttons and menus):**
  - **building-components,** made by Vercel. It helps an AI make components that are easy to reuse and that everyone can use.
- **Many apps or packages in one repository (a monorepo), using Turborepo:**
  - **turborepo,** made by Vercel. It helps an AI set up the project and build only what changed.
- **Writing for people to read, like a README, website text or a blog post:**
  - **humanizer,** made by blader. It rewrites text that sounds like AI, so it reads more like me. Tell it to use only the facts I gave. For short app text, like buttons and messages, follow the UI writing note instead.

## Connected to
- [[built-in-web-features]]: the Modern Web Guidance skill helps an AI find built-in web features
- [[release-checklist]]: before using the deploy-to-vercel skill to publish, follow the release checklist
- [[ui-writing]]: use it for short app text, and the humanizer skill for longer writing

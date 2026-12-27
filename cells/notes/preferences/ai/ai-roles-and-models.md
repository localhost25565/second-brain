---
title: AI roles and models
tags: [ai, setup]
last-edited: 2026-12-27
summary: Who writes the code, who reviews it, and which AI model to use. Use before writing or reviewing code.
---

## Implementer and reviewer
1. **The implementer is the main session.** It writes the code and the tests, and doesn't review its own work.
2. **When it's done, it starts one reviewer** in a separate session. Give the reviewer only the task and the changes, not the reasons behind them, so it looks with fresh eyes.
3. **The reviewer runs the tests and checks two things:**
   - **Does it do what I asked?** Look for bugs, missing parts, extra things I didn't ask for, and code that isn't needed. Check that the tests cover what people really do.
   - **Does it follow the rules?** Compare it with the project's rules and my notes.
4. **The reviewer only reports.** It keeps the two answers separate, and never changes anything.
5. **The implementer fixes what was found,** then the reviewer checks one more time. If it's still not right, stop and ask me.

## Which model to use
Always use the latest version of each.

- **Implementing and reviewing:** the strongest model.
  - Claude: Opus or higher
  - Codex: Sol or higher
- **Searching and finding files:** a lighter model, but not the cheapest. It only finds where things are. The implementer reads the important files itself.
  - Claude: Sonnet
  - Codex: Terra

If these names have changed, use the closest match and tell me.

## Check the model before implementing
Before you start writing code, check which model this session uses. If it's a lighter one, like Sonnet or Terra, stop and ask me to switch to the strongest one, like Opus or Sol. Tell me how to switch if you know.

Wait until I switch, or until I say to continue with the current one.

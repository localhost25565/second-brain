---
title: Check a whole project
tags: [programming, review, planning]
last-edited: 2026-12-27
summary: How to find what to fix or improve in a whole project. Use when I ask to check a project, or when coming back to an old one.
---

## What is a project check?
It means looking at the whole project and making a list of what to fix, without changing anything yet. It's like a doctor's checkup: first find what is wrong, then decide what to treat.

## Why it's important
Small problems hide while you build new things. A list shows what matters most, so you don't spend time on the wrong fix.

## How to do it
1. **Learn the project first.** Read what it's for, how it's built and how it's tested. Don't change any code.
2. **Check each area:**
   - **Bugs:** things that don't work, or could break
   - **Security:** secrets in the code, or missing checks on what people send
   - **Speed:** slow screens or slow code
   - **Tests:** important parts with no test
   - **Messy code:** the same code in many places, or files that do too much
   - **Libraries:** old, unsafe or not used
   - **Instructions:** a missing or wrong README
3. **Show proof for each problem:** the file and line, how bad it is, and if the fix is small, medium or big.
4. **Check it again before you show it.** Some things are done on purpose. If you aren't sure, say so.
5. **Put the most useful fixes first,** and let me choose. A short list of real problems is better than a long one.
6. **Write a short plan** for each one I choose.
7. **Say what you didn't check.**

Never write a password or key in the list. Say only where it is, and that it needs to be replaced with a new one.

## What to write in a plan
A new session should be able to follow it without asking:

- **Why:** what is wrong, and why it matters
- **Where:** which files to change, and which ones to leave alone
- **Steps:** what to do, in order
- **Done when:** how to know it works, like a test that passes
- **Stop if:** when to stop and ask me

## Example
- **Problem:** the total is wrong with two of the same item
- **Where:** `cart.js`, line 42
- **How bad:** high, because people pay the wrong price
- **Fix:** small

## When an AI does it
Use one session, and check one area at a time. After I choose, the implementer fixes one thing at a time, and the reviewer checks it.

## Connected to
- [[improving-code-architecture]]: if the check finds messy code, follow improving code architecture to fix it
- [[update-checklist]]: if the check finds old libraries, follow the update checklist
- [[ai-roles-and-models]]: the implementer fixes what was chosen, and the reviewer checks it

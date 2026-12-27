---
title: Writing tests
tags: [programming, testing]
last-edited: 2026-12-27
summary: How to write tests that catch real problems. Use when adding a feature or fixing a bug.
---

## What is a test?
A test is code that checks if other code works. It's like checking a light switch: you flip it and see if the light turns on. You don't need to open the wall.

## Why it's important
You can change the code later and find out right away if something broke.

## How to do it
1. **Choose what to test first.** Start with what matters most, like signing in, saving or paying. You don't need to test everything.
2. **Test what people can do,** not how the code works inside. Then the test still works when you clean up the code.
3. **Write one test and make it pass,** then write the next one. Don't write all the tests at once.
4. **Check that the test can fail.** A test that always passes doesn't tell you anything.
5. **Write the answer you expect yourself.** Don't let the test calculate it the same way as the code, or both can be wrong together.
6. **Test when things go wrong too,** like a wrong password or an empty form.

## Example
For a cart with two items that cost $10 each:

- **Good test:** "the total is $20"
- **Weak test:** "the total is the price times the quantity". It copies the code, so it can copy the mistake too.
- **Weak test:** "the `addPrices` function was called". It breaks if you rename the function, even when the total is right.

## When an AI does it
1. **The implementer** writes the tests together with the code.
2. **The reviewer** runs them, and checks that they cover what people really do. It reports missing or weak tests, like "nothing tests a wrong password". It doesn't write them.
3. **The implementer** adds or fixes those tests.

## Connected to
- [[ai-roles-and-models]]: when an AI writes code, the implementer writes the tests and the reviewer checks them

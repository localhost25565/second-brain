---
title: Fixing bugs
tags: [programming, bugs, testing]
last-edited: 2026-12-27
summary: How to find the real cause of a bug before changing code. Use when something is broken, slow or acts strangely.
---

## What is a bug?
A bug is when the code does something it shouldn't. Fixing one is like fixing a leak: find where the water comes from before you start replacing pipes.

## Why it's important
If you guess the cause, you can change the wrong code. The bug stays, and now there may be a new one.

## How to do it
1. **Make it happen every time.** Find a quick way to see the bug again. If it only happens sometimes, find what makes it happen more often.
2. **Make it smaller.** Remove steps and data until only what causes the bug is left.
3. **List a few possible causes,** with the most likely one first.
4. **Test one cause at a time.** If you change many things at once, you won't know which one mattered.
5. **Fix the cause,** not only what you can see.
6. **Add a test for this bug.** The test should fail without the fix and pass with it, so you will know if the bug comes back.
7. **Try it again the first way.** Check that the bug is gone, and remove anything you added only to find it.

If you can't make the bug happen, don't guess. Say what you tried, and ask for more details, like a screenshot or the exact steps.

## Example
**Bug:** the total is wrong in the cart.

- **Make it happen:** add two of the same item. The total is wrong every time.
- **Possible causes:** the quantity is ignored, or the price is old.
- **Test:** one item gives the right total, and two items give the price of one. The quantity is ignored.
- **Fix:** multiply the price by the quantity, then add a test with two items.

## When an AI does it
1. **The implementer** finds the cause, fixes it and adds the test.
2. **The reviewer** runs the tests, and checks that the bug is gone and nothing else broke. It only reports.
3. **The implementer** fixes anything the reviewer found.

## Connected to
- [[writing-tests]]: every fixed bug should get a test, and writing tests says how to make a good one
- [[ai-roles-and-models]]: when an AI fixes a bug, the implementer fixes it and the reviewer checks it

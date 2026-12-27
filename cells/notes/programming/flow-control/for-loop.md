---
title: For loop
tags: [basics, flow-control]
last-edited: 2026-12-27
summary: What a for loop is and why it matters.
---

## What is a for loop?
A for loop repeats code once for each item in a list, or a set number of times. It's like a teacher checking attendance: call each name on the list, one by one, and stop at the end.

## Why it's important
Without it, you would write the same code again for every item. With it, you write the code once, and it works for 3 items or 3,000.

## Example
For each item in a list:

```
students = "Ana", "Ben", "Carl"

for each student in students
    say "Hello, " + student
```

A set number of times:

```
for count from 1 to 5
    show count
```

## Good to know
- In many languages, counting starts at 0, not 1. So the first item in a list is number 0.
- Don't add or remove items from a list while looping over it. Some items can be skipped.
- You can stop a loop early, usually with `break`.

## Connected to
- [[while-loop]]: the other kind of loop, for when you don't know how many times to repeat

---
title: While loop
tags: [basics, flow-control]
last-edited: 2026-12-27
summary: What a while loop is and why it matters.
---

## What is a while loop?
A while loop repeats code as long as something is true. It's like eating while you're still hungry: you check, take a bite, and check again. You stop when you're full.

## Why it's important
Sometimes you don't know how many times to repeat. A while loop keeps going until the job is done, like asking for a password until it's correct.

## Example
```
password = ask "Enter your password"

while password is wrong
    show "Try again"
    password = ask "Enter your password"

show "Welcome"
```

## Good to know
- Something inside the loop must change, so it can stop. If nothing changes, it runs forever and the program freezes. This is called an infinite loop.
- It checks before it starts. If the answer is already no, the code inside never runs.
- Add a limit when you can, like "stop after 5 tries".

## Connected to
- [[for-vs-while]]: when to use for and when to use while
- [[if-statement]]: both ask a yes or no question, but if runs once and while keeps repeating

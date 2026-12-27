---
title: Functions
tags: [basics]
last-edited: 2026-12-27
summary: What a function is and why it matters.
---

## What is a function?
A function is a named set of steps that you can run any time by using its name. It's like a juice blender: you put fruit in, it does the work, and juice comes out.

- **Input:** what you put in, like the fruit. In code, these are called parameters.
- **Steps:** the work it does inside.
- **Output:** what comes out, like the juice. In code, this is called the return value.

Some functions don't need an input, and some don't give anything back.

## Why it's important
- **Write once, use many times:** you don't copy the same code again and again.
- **Fix it once:** if there's a mistake, you fix it in one place.
- **Easier to read:** a good name tells you what the code does, without reading every step.

## Example
```
function add(a, b)
    return a + b

show add(2, 3)      → 5
show add(10, 5)     → 15
```

The steps are written once, but you can use them with any two numbers.

## Good to know
- Making a function doesn't run it. It runs only when you use its name, which is known as "calling" it.
- Give each function one job. If you need "and" to describe it, split it into two.
- Start the name with an action, like `add`, `save` or `sendEmail`.
- If you copy the same code a third time, make it a function.

## Connected to
- [[variables]]: the inputs of a function are variables that it uses while it runs

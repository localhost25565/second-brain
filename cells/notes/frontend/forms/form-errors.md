---
title: Form errors
tags: [ui, input, feedback]
last-edited: 2026-12-27
summary: Show form mistakes right away, next to the field. Use when building or checking any form.
---

## What are instant errors?
Instant errors show a mistake right after the person fills in a field, not after they press the button. It's like a friend checking your form while you write: "That number is missing a digit." You fix it and keep going.

## Why it's important
If all the errors show up at the end, people have to go back, find each one and remember what they typed. Fixing a mistake right away is faster and less annoying.

## When to show the error
- **After they finish the field:** for most fields, like a phone number or an email. Wait until they move to the next one, because an unfinished answer is not a mistake yet.
- **While they type:** when something can never be right, like letters in a phone number. Also for rules they need to follow, like the length of a new password.
- **When it's fixed:** remove the error right away, so they know it's correct.
- **When they press the button:** check everything one more time, and go to the first field that needs fixing.

## How to show it
- Put the message next to the field, not at the top of the page.
- Say how to fix it: "Use at least 8 characters", not "Invalid password".
- Don't use only red. Add an icon or text, because some people can't see the color.
- Keep what they typed. Never clear the field.

## Example
A phone number that should have 10 digits:

```
1. Still typing:     555 01
                     no error yet

2. Goes to the next field:
                     555 01
                     ! Enter all 10 digits

3. Goes back and fixes it:
                     555 010 1234
                     the error is gone
```

## Connected to
- [[forms]]: form errors are one part of making a good form
- [[ui-writing]]: how to write the messages in form errors

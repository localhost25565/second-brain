---
title: Forms
tags: [ui, input]
last-edited: 2026-12-27
summary: How to make a form that is quick and easy to fill in. Use when a screen asks people to type or choose something.
---

## What is a form?
A form is a part of the screen where people give information, like signing up or paying. It's like a paper form at a bank: the shorter and clearer it is, the faster you finish.

## Why it's important
Typing takes effort, and a confusing form makes people give up. A good form helps them finish without mistakes.

## How to do it
1. **Ask only for what you need.** If the app already knows something, don't ask for it again.
2. **Give every field a label.** A hint inside the field helps too, but it disappears when people start typing, so don't use only a hint.
3. **Let people choose instead of type.** Use a list or a date picker when you can.
4. **Fill in a good default,** like the person's country. Never do this for passwords.
5. **Show the right keyboard,** like numbers for a phone number.
6. **Hide passwords** while people type them.
7. **Check each answer early.** Show the problem right away, not after they send the whole form.

## Keep the active field in view
The active field is the one the person is typing in. Nothing should hide it.

- **When the keyboard opens:** on a phone, it can cover the lower half of the screen. Move the field above it, with its label and any error message. If the form has a button right below, keep that visible too.
- **In a long form:** when the person goes to the next field, scroll to it by itself.
- **When there's a mistake:** after they send the form, go to the first field that needs fixing.
- **Fixed bars and pop-ups:** make sure a bar at the top or bottom, or a list of suggestions, doesn't cover the field.

## How to show a mistake
Put the message next to the field, and say how to fix it.

- **Not clear:** "Invalid password"
- **Clear:** "Use at least 8 characters"

## Example
A sign-up form:

```
Email       [ name@example.com ]
Password    [ ******** ]
            Use at least 8 characters
Country     [ Your country  v ]

            [ Create account ]
```

## Good to know
- Check an email when the person moves to the next field, not on every letter.
- Make it clear which fields are required. You can keep the button off until they are filled in.
- Let people paste, most of all for passwords and codes.
- Stack the fields from top to bottom, in an order that makes sense.

## Connected to
- [[screen-states]]: when sending a form fails, show the error state and keep what the person typed
- [[responsive-layout]]: on a narrow screen, put the fields of a form in one column

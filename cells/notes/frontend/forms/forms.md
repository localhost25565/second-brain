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
4. **Fill in a good default,** like the person's country. The app should never do this for passwords.
5. **Show the right keyboard,** like numbers for a phone number.
6. **Hide passwords** while people type them.
7. **Show mistakes right away,** next to the field, not after they send the whole form.

## Send the form
- **Keep the button on.** Don't gray it out while some fields are still empty, because people won't know why it doesn't work. Let them press it, then show what is missing.
- **Turn it off while sending,** so the form isn't sent twice. Keep its label, and show that it's working.
- **Let Enter send a short form,** like a search box.
- **Warn about unsaved changes** before people leave the page.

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
- Make it clear which fields are required.
- Let the person's device or password manager fill in names, emails, addresses and passwords.
- Let people paste, most of all for passwords and codes.
- Stack the fields from top to bottom, in an order that makes sense.

## Connected to
- [[screen-states]]: when sending a form fails, show the error state and keep what the person typed
- [[responsive-layout]]: on a narrow screen, put the fields of a form in one column

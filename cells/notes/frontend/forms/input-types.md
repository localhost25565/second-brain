---
title: Use the right input type
tags: [web, html, input]
last-edited: 2026-12-27
summary: Choose the right input type and keyboard for each field. Use when building or reviewing any form on a website.
---

## What is an input type?
The input type tells the browser what kind of answer a field needs, like an email or a date. It's like giving someone the right tool: a spoon for soup, not a fork.

## Why it's important
- **The right keyboard opens on a phone,** like numbers for a phone number.
- **The browser can help,** like showing a calendar or checking an email.
- **Devices can fill it in,** so people type less.

## Examples of types
These are the common ones, not the full list. Check MDN for the rest.

**Typing**
- `text`: names and other short answers
- `email`: an email address
- `tel`: a phone number
- `url`: a web address
- `password`: a password, hidden while people type
- `search`: a search box
- `number`: an amount people can count, like 3 tickets

**Choosing**
- `checkbox`: yes or no, or choose many
- `radio`: choose only one, when there are a few choices
- `date`, `time`, `datetime-local`: a day or a time
- `range`: a slider, when the exact number doesn't matter
- `color`: a color
- `file`: a file or photo

For a long answer, use `<textarea>`. For one choice from a long list, use `<select>`.

## Choose the keyboard
`inputmode` changes only the keyboard on a phone. Use it when the type alone doesn't open the right one.

- `numeric`: only numbers, like a code
- `decimal`: numbers with a decimal point, like a price
- `tel`, `email`, `url`, `search`: the same keyboards as those types

`enterkeyhint` changes the label on the Enter key, like `next`, `search`, `send` or `done`.

## Help the device fill it in
Add `autocomplete`, like `name`, `email`, `tel`, `street-address`, `current-password`, `new-password` or `one-time-code`.

## Example
```html
<label for="email">Email</label>
<input id="email" type="email"
  autocomplete="email">

<label for="code">Code we sent you</label>
<input id="code" type="text"
  inputmode="numeric"
  autocomplete="one-time-code">
```

## Good to know
- **Don't use `number` for codes, card numbers or zip codes.** They aren't amounts. A zero at the start can get lost, and people can change the number by accident. Use `text` with `inputmode="numeric"`.
- **Some zip codes have letters** in other countries, so use the normal keyboard there.
- **Check the answer on the server too.** The type helps people, but it doesn't protect your app.
- **Test it on a real phone,** because keyboards look different on each one.

## Connected to
- [[forms]]: the right input type is one part of making a form quick to fill in
- [[semantic-html]]: an input type says what a field is for, the same way semantic HTML says what a tag is for

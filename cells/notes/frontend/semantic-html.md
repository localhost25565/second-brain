---
title: Use semantic HTML
tags: [web, html, accessibility]
last-edited: 2026-12-27
summary: Use the HTML tag that says what something is. Use when writing or reviewing any web page.
---

## What is semantic HTML?
Semantic HTML means using tags that say what something is, like `<button>` for a button, instead of a `<div>` for everything. It's like putting labels on boxes: you know what is inside without opening them.

## Why it's important
- **You get things for free.** A real button already works with the keyboard and screen readers (tools that read the screen out loud).
- **People can find their way.** Screen readers can jump to the menu, the main part or a title.
- **Search engines and AIs** understand the page better.
- **The code is easier to read.**

## Which tag to use
**Parts of the page**
- `<header>`: the top part, like the logo and menu
- `<nav>`: the main links
- `<main>`: the main content. Show only one on each page.
- `<section>`: a part of the page with its own title
- `<article>`: something that makes sense alone, like a blog post
- `<aside>`: extra content, like related links
- `<footer>`: the bottom part

**Things people use**
- `<button>`: does something, like save or open
- `<a>`: goes somewhere, like another page
- `<label>`: the name of a field in a form
- `<dialog>`: a pop-up

**Content**
- `<h1>` to `<h6>`: titles, from the biggest topic to the smallest
- `<ul>` and `<ol>`: lists, without or with numbers
- `<table>`: data in rows and columns, not for layout

## Example
**Not good:** it looks like a button, but it doesn't work with the keyboard.

```html
<div class="button" onclick="save()">Save</div>
```

**Good:**

```html
<button type="button" onclick="save()">Save</button>
```

## Good to know
- **Choose a tag for its meaning, not its look.** Use CSS to change how it looks.
- **Don't skip title levels.** After `<h2>` comes `<h3>`, not `<h4>`.
- **`<div>` and `<span>` are fine** when you only need a box for layout or style.
- **ARIA** is extra information for screen readers. Use it only when no HTML tag does the job.

## Connected to
- [[built-in-web-features]]: semantic HTML tags are built-in web features, so check them before adding a library
- [[keyboard-and-focus]]: real buttons, links and fields already work with the keyboard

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
HTML has a tag for most things. Before you use a `<div>` or `<span>`, look for one that fits. These are the useful ones, but there are more, so check the full list on MDN too.

**Parts of the page**
- `<header>`, `<footer>`: the top and bottom part
- `<nav>`: the main links
- `<main>`: the main content. Show only one on each page.
- `<search>`: the search box and filters
- `<section>`: a part of the page with its own title
- `<article>`: something that makes sense alone, like a blog post
- `<aside>`: extra content, like related links

**Things people use**
- `<button>`: does something, like save or open
- `<a>`: goes somewhere, like another page
- `<details>` and `<summary>`: a section that opens and closes
- `<dialog>`: a pop-up

**Forms**
- `<label>`: the name of a field
- `<fieldset>` and `<legend>`: a group of fields and its title
- `<select>`: choose from a list
- `<datalist>`: suggestions while people type
- `<output>`: a result that changes, like a total

**Showing a value**
- `<progress>`: how much is done, like an upload
- `<meter>`: an amount in a range, like storage used
- `<time>`: a date or time

**Text and content**
- `<h1>` to `<h6>`: titles, from the biggest topic to the smallest
- `<ul>`, `<ol>`: lists, without or with numbers
- `<dl>`: names with their details, like "Size: Large"
- `<table>`: data in rows and columns, not for layout. Use `<caption>` for its title and `<th>` for headers.
- `<figure>` and `<figcaption>`: an image and its caption
- `<blockquote>`: a quote
- `<strong>`: important. `<em>`: said with emphasis. `<mark>`: highlighted.
- `<del>` and `<ins>`: removed and added text
- `<code>`: code. `<kbd>`: a key to press.
- `<address>`: contact details

## Example
**Not good:** it looks like a button, but it doesn't work with the keyboard.

```html
<div class="button" onclick="save()">Save</div>
```

**Good:**

```html
<button type="button" onclick="save()">Save</button>
```

**Also good:** when the total changes, a screen reader can read the new one.

```html
<output>Total: $20</output>
```

## Good to know
- **Choose a tag for its meaning, not its look.** Use CSS to change how it looks.
- **Don't skip title levels.** After `<h2>` comes `<h3>`, not `<h4>`.
- **`<div>` and `<span>` are fine** when you only need a box for layout or style.
- **ARIA** is extra information for screen readers. Use it only when no HTML tag does the job.

## Connected to
- [[built-in-web-features]]: semantic HTML tags are built-in web features, so check them before adding a library
- [[keyboard-and-focus]]: real buttons, links and fields already work with the keyboard

---
title: Tables
tags: [ui, layout, data]
last-edited: 2026-12-27
summary: How to make a table that is easy to read and compare. Use when showing data in rows and columns.
---

## What is a table?
A table shows data in rows and columns. It's like a price list: you find the item on the left, then look across to see its price.

Use a table when people need to compare things. For a simple set of items, use a list. For mostly pictures, use a grid of images.

## Why it's important
People scan a table, they don't read every word. If the columns don't line up, comparing is slow and it's easy to read the wrong row.

## Right-align numbers
Line up numbers on the right, so the ones, tens and hundreds are under each other. Then the bigger number is easy to see.

```
Left (hard)     Right (easy)

$5.00                  $5.00
$1,250.00          $1,250.00
$80.50                $80.50
```

- **Use the same number of decimals** in the whole column: `5.00` and `80.50`, not `5` and `80.5`.
- **Use digits with the same width.** Many fonts have this option, called tabular numbers. Without it, a `1` can be thinner than an `8`, and the numbers don't line up.
- **Use the same unit** in the whole column, and put it in the header, like "Weight (kg)".
- **Align the header the same way** as the column below it.

Only do this for numbers people compare, like prices, amounts and totals. Phone numbers, order numbers and zip codes are more like names, so align them left.

## Everything else
- **Text:** align it left, and keep it short.
- **Headers:** use a short, clear name for each column, like "Price". Keep them in view when a long table scrolls.
- **First column:** put what people look for first, like the name.
- **Rows:** in a wide table, use a thin line or a light color on every other row, so people can follow it across.
- **Sorting:** let people press a header to sort, and press it again to reverse the order. Show which column is sorted, and in which direction.
- **Long text:** if it has to be cut off, give people a way to see all of it.
- **Empty cells:** show a dash, so it doesn't look like a mistake. Don't use 0 unless the value is really zero.

## On a small screen
Show only the most important columns, and let people open a row to see the rest. If they need to compare every column, let the table scroll sideways and keep the first column in place.

## Connected to
- [[screen-states]]: a table needs a loading, empty and error state too
- [[responsive-layout]]: a table with many columns needs another layout on a narrow screen

---
title: Screen states
tags: [ui, feedback]
last-edited: 2026-12-27
summary: Every screen that shows data needs a loading, empty, error and offline state. Use when designing or building any screen.
---

## What are screen states?
Screen states are the different ways one screen can look, depending on what is happening. It's like ordering at a restaurant: the waiter tells you if the food is coming, if it's sold out, or if something went wrong. A good screen does the same.

## Why it's important
Without them, people see a blank screen. They can't tell if it's still loading, if there's nothing there, or if it's broken.

## The states to design
- **Loading:** the data is on its way. Show a spinner, or gray shapes where the content will be.
- **Empty:** there is nothing to show yet. Say why, and give a button for what to do next.
- **Error:** something went wrong. Say what happened in plain words, and give a way to fix it, like "Try again".
- **Offline:** the internet is gone. Say so, keep showing the last saved data if there is any, and load again by itself when the internet is back.
- **Normal:** the data is there. This is the one most people design first.

## Example
A screen that shows your orders:

- **Loading:** gray boxes where the orders will be
- **Empty:** "You have no orders yet." with a "Start shopping" button
- **Error:** "We couldn't load your orders." with a "Try again" button
- **Offline:** the last saved orders, with a small banner: "You're offline. We'll update this when you're back."
- **Normal:** the list of orders

## Good to know
- Never show the empty message while it's still loading. People will think their data is gone.
- Don't cover the whole screen when the internet drops. Let people keep using what still works.
- Keep what the person typed when there's an error or the internet drops, so they don't have to type it again.
- Don't show error codes alone, like "Error 500". Most people don't know what they mean.

## Connected to
- [[reduce-motion]]: loading animations should follow this setting too

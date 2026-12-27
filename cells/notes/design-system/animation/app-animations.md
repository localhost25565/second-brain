---
title: App animations
tags: [ui, animation]
last-edited: 2026-12-27
summary: When to animate something in an app or website, and how to make it feel quick. Use before adding or changing any animation.
---

## What is an app animation?
An app animation is a small movement that shows what just happened, like a menu opening or a button being pressed. It's like a nod in a conversation: short, and it tells you the other person heard you.

## Why it's important
A good animation helps people follow what changed. A slow one, or too many, makes the app feel heavy.

## Ask first: should it move?
- **People do it all day,** like typing, switching tabs or using a keyboard shortcut: no animation, or almost none.
- **People do it sometimes,** like opening a pop-up: a short one is fine.
- **It happens rarely,** like finishing the setup: you can make it more fun.

Then say what the animation is for. If the only reason is "it looks cool", leave it out.

## How to do it
1. **Keep it short.** Under 0.3 seconds is a good start for most things. A big panel can take a little longer.
2. **React right away.** Show that a button is pressed as soon as people touch it.
3. **Start fast, then slow down.** It feels quicker than starting slowly.
4. **Show where it comes from.** A menu should open from its button, and close back into it.
5. **Let people interrupt it.** They should be able to close something while it's still opening. Never make them wait.
6. **Follow the finger.** When people drag something, it should move with them, with no delay.
7. **Move few things.** If a panel slides in, its content comes with it. Don't animate each item too.

## Example
A menu that opens from a button:

- **Too much:** it fades in for one second, then each item slides in one by one.
- **Good:** the whole menu grows quickly from the button. Pressing the button again closes it right away, even halfway.

## How to check
- Open and close it quickly, many times. It shouldn't jump or get stuck.
- Play it slowly to see what feels wrong.
- Try it on a real phone, and on an older one if you can.
- Look at it again the next day. If it's annoying by then, make it shorter or remove it.

## Connected to
- [[reduce-motion]]: every app animation needs a calmer version for people who turn on reduce motion
- [[layout-shift]]: an app animation shouldn't push the things around it
- [[game-animations]]: app animations should be short and quiet, and game animations have their own rules for characters

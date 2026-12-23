---
title: "Building a typing test with a clear finish"
description: "A small portfolio interaction taught me that a timer needs an unmistakable end state."
publishedAt: 2026-12-08
tags: [Frontend, Accessibility]
image: /writing/typing-test.png
imageAlt: "Monochrome pixel art of a typing test with a keyboard, countdown, and completion mark"
draft: true
---

I added a typing test to my portfolio as a small interaction anyone can try. The passage uses everyday language, and the test opens over the page so visitors can return to the portfolio without losing their place.

## Start when the person starts

The 30-second timer begins with the first character, not when the dialog opens. That gives someone time to read the prompt and get ready. While they type, the test compares each character with the passage and updates speed, accuracy, and time remaining.

The visible prompt highlights progress, but it is not the only way to read the text. The passage is also available to assistive technology, and the input has a label. On a phone, tapping the prompt brings up the device keyboard.

## Make the ending obvious

A countdown reaching zero is easy to miss, especially when someone is focused on typing. The test now stops input at 30 seconds and replaces the prompt with a result that says **TIME'S UP** and shows the final speed and accuracy. Finishing the entire passage produces a separate **PASSAGE COMPLETE** result.

Restart begins a fresh passage. Closing the test returns keyboard focus to the control that opened it. These details make the interaction feel complete without adding another page or a large game interface.

## Keep the implementation small

The overlay uses the browser's native `<dialog>` element. A short script handles the timer, character comparison, and result state. The on-screen keyboard is visual feedback; typing still happens through a regular textarea. That kept the feature within the portfolio's existing stack while making the end of each run clear.

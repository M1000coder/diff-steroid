# Diff Steroid

**Find the one changed word in two near-identical texts.**

> Proof: LCS diff by line or by word, added/deleted stats and a copyable unified-diff export.
> **Try it: open `index.html`, paste both versions, export the diff.**

## Problem
Compare two texts line by line or word by word, with stats and unified export. Developers often paste sensitive input into online tools or juggle cheat sheets.

## Result
An LCS diff engine for lines and words with added/deleted/unchanged stats, coloured output and copyable unified-diff export.

Everything runs locally in one autonomous `index.html` file — no network, no account, no tracking. Your input stays in your browser (local storage only) and can be exported/imported as JSON.

## Try
1. Open `index.html` in any modern browser (double-click works).
2. Click **Load sample** to see it work instantly.
3. Edit the fields — results update live. Export JSON to keep or share your setup.

Run the logic tests with Node:

```bash
node tests/test.js
```

---
id: dom-counter-step-02
title: Step 2 - Wire Click Increment
slug: step-02
type: workshop
order: 2
difficulty: intermediate
estimatedMinutes: 8
language: javascript
files:
  - index.html
  - script.js
---

## Description
Attach a `click` event listener to `#inc-btn` that increments `#count-value` by `1` each time it is clicked.

## Hints
- Parse `Number(display.textContent)` or store `let count = 0;`.
- Call `btn.addEventListener('click', ...)`.

## Seed
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <body>
    <span id="count-value">0</span>
    <button id="inc-btn" type="button">+1</button>
  </body>
</html>
```

```js title="script.js"
const display = document.querySelector('#count-value');
const btn = document.querySelector('#inc-btn');
let count = 0;
```

## Tests
- Clicking `#inc-btn` increments `#count-value` from `0` to `1`.
```js
const btn = document.querySelector('#inc-btn');
const display = document.querySelector('#count-value');
btn.click();
assert(display.textContent.trim() === '1', 'Clicking #inc-btn should update count to 1');
```

## Solution
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <body>
    <span id="count-value">0</span>
    <button id="inc-btn" type="button">+1</button>
  </body>
</html>
```

```js title="script.js"
const display = document.querySelector('#count-value');
const btn = document.querySelector('#inc-btn');
let count = 0;
btn.addEventListener('click', () => {
  count += 1;
  display.textContent = String(count);
});
```

---
id: dom-counter-step-01
title: Step 1 - Select the Counter Display
slug: step-01
type: workshop
order: 1
difficulty: beginner
estimatedMinutes: 5
language: javascript
files:
  - index.html
  - script.js
---

## Description
Select `#count-value` and set its `textContent` to `"1"` on load.

## Hints
- Use `document.querySelector('#count-value')`.

## Seed
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <body>
    <span id="count-value">0</span>
  </body>
</html>
```

```js title="script.js"
// Update #count-value to "1"
```

## Tests
- `#count-value` displays `"1"`.
```js
const el = document.querySelector('#count-value');
assert(el && el.textContent.trim() === '1', 'Set #count-value textContent to 1');
```

## Solution
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <body>
    <span id="count-value">0</span>
  </body>
</html>
```

```js title="script.js"
const el = document.querySelector('#count-value');
el.textContent = '1';
```

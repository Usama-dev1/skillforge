---
id: a11y-card-step-01
title: Step 1 - Add Landmark and Label
slug: step-01
type: workshop
order: 1
difficulty: beginner
estimatedMinutes: 8
language: html
files:
  - index.html
  - styles.css
---

## Description
Wrap the profile card inside a `<main>` landmark and add an accessible `aria-label="Follow user"` attribute to the `.follow-btn` button.

```diagram title="Focus Order Flow"
[ Tab ] -> <button class="follow-btn"> (focus-visible outline)
```

## User Stories
- Wrap the card inside `<main>`.
- Add `aria-label="Follow user"` on `button.follow-btn`.
- Keep a visible focus ring in `styles.css`.

## Hints
- Replace `<div class="card">` with `<main class="card">`.
- Add `aria-label="Follow user"` right on the `<button>` tag.

## Seed
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <body>
    <div class="card">
      <h1>Alex Rivera</h1>
      <button type="button" class="follow-btn">+</button>
    </div>
  </body>
</html>
```

```css title="styles.css"
.card {
  padding: 16px;
  font-family: sans-serif;
}
.follow-btn:focus-visible {
  outline: 2px solid #0d8bd9;
}
```

## Tests
- The page uses a `<main class="card">` landmark.
```js
assert(document.querySelector('main.card') !== null, 'Wrap the card in <main class="card">');
```
- The button has `aria-label="Follow user"`.
```js
const btn = document.querySelector('button.follow-btn');
assert(btn && btn.getAttribute('aria-label') === 'Follow user', 'Add aria-label="Follow user" to button.follow-btn');
```

## Solution
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <body>
    <main class="card">
      <h1>Alex Rivera</h1>
      <button type="button" class="follow-btn" aria-label="Follow user">+</button>
    </main>
  </body>
</html>
```

```css title="styles.css"
.card {
  padding: 16px;
  font-family: sans-serif;
}
.follow-btn:focus-visible {
  outline: 2px solid #0d8bd9;
}
```

---
id: css-flex-step-01
title: Step 1 - Enable Flex Container
slug: step-01
type: workshop
order: 1
difficulty: beginner
estimatedMinutes: 5
language: css
files:
  - index.html
  - styles.css
---

## Description
Turn `.nav-bar` into a flex container so its brand and links sit side by side.

```diagram title="Display Block vs Display Flex"
Block:   [ Brand ]
         [ Links ]

Flex:    [ Brand ]  [ Links ]
```

## Hints
- Add `display: flex;` inside `.nav-bar` in `styles.css`.

## Seed
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <body>
    <header class="nav-bar">
      <span class="brand">Learning Studio</span>
      <nav class="links">Courses</nav>
    </header>
  </body>
</html>
```

```css title="styles.css"
.nav-bar {
  padding: 12px;
}
```

## Tests
- `.nav-bar` should use `display: flex`.
```js
const bar = document.querySelector('.nav-bar');
assert(bar && getComputedStyle(bar).display === 'flex', 'Set display: flex on .nav-bar');
```

## Solution
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <body>
    <header class="nav-bar">
      <span class="brand">Learning Studio</span>
      <nav class="links">Courses</nav>
    </header>
  </body>
</html>
```

```css title="styles.css"
.nav-bar {
  display: flex;
  padding: 12px;
}
```

---
id: css-flex-step-02
title: Step 2 - Space Items Across Row
slug: step-02
type: workshop
order: 2
difficulty: beginner
estimatedMinutes: 5
language: css
files:
  - index.html
  - styles.css
---

## Description
Push `.brand` and `.links` to opposite sides and vertically center them inside `.nav-bar`.

## Hints
- Use `justify-content: space-between;` and `align-items: center;`.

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
  display: flex;
  padding: 12px;
}
```

## Tests
- `.nav-bar` uses `justify-content: space-between` and `align-items: center`.
```js
const s = getComputedStyle(document.querySelector('.nav-bar'));
assert(s.justifyContent === 'space-between', 'Add justify-content: space-between');
assert(s.alignItems === 'center', 'Add align-items: center');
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
  justify-content: space-between;
  align-items: center;
  padding: 12px;
}
```

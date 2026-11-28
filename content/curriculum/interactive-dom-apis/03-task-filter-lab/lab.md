---
id: dom-task-filter-lab
title: Dynamic Task Filter Lab
slug: lab
type: lab
order: 1
difficulty: intermediate
estimatedMinutes: 20
language: javascript
files:
  - index.html
  - script.js
---

## Description
Filter `.task-item` list items when a user types into `#search-box` by toggling the `hidden` property on non-matching items.

## User Stories
- Keep `<input id="search-box" />` and `<ul id="task-list">` with `.task-item` children.
- Listen for the `input` event on `#search-box`.
- Hide `.task-item` elements whose lowercase text does not include the trimmed lowercase query.

## Hints
- Loop over `document.querySelectorAll('.task-item')` and set `item.hidden = !matches`.

## Seed
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <body>
    <input id="search-box" placeholder="Filter tasks..." />
    <ul id="task-list">
      <li class="task-item">Learn HTML</li>
      <li class="task-item">Build CSS Grid</li>
      <li class="task-item">Practice JavaScript</li>
    </ul>
  </body>
</html>
```

```js title="script.js"
const input = document.querySelector('#search-box');
// Filter .task-item elements on 'input'
```

## Tests
- Typing `"css"` hides non-matching items and keeps `"Build CSS Grid"` visible.
```js
const box = document.querySelector('#search-box');
box.value = 'css';
box.dispatchEvent(new Event('input'));
const items = Array.from(document.querySelectorAll('.task-item'));
assert(items[0].hidden === true, 'Learn HTML should be hidden');
assert(items[1].hidden === false, 'Build CSS Grid should stay visible');
```

## Solution
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <body>
    <input id="search-box" placeholder="Filter tasks..." />
    <ul id="task-list">
      <li class="task-item">Learn HTML</li>
      <li class="task-item">Build CSS Grid</li>
      <li class="task-item">Practice JavaScript</li>
    </ul>
  </body>
</html>
```

```js title="script.js"
const input = document.querySelector('#search-box');
input.addEventListener('input', () => {
  const term = input.value.trim().toLowerCase();
  document.querySelectorAll('.task-item').forEach((item) => {
    item.hidden = !item.textContent.toLowerCase().includes(term);
  });
});
```

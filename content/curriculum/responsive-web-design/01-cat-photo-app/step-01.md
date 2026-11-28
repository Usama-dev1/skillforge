---
id: rwd-cat-step-01
title: Step 1 - Add a Main Heading
slug: step-01
type: workshop
order: 1
language: html
files:
  - index.html
---

## Description
HTML elements have opening tags like `<h1>` and closing tags like `</h1>`.
Add an `<h1>` element inside the `<body>` with the text `CatPhotoApp`.

## Hints
- Place `<h1>CatPhotoApp</h1>` inside `<body>...</body>`.
- Check spelling and capitalization: `CatPhotoApp`.

## Seed
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <body>
    <!-- Add your h1 element below -->
  </body>
</html>
```

## Tests
- Your page should have an `<h1>` element.
```js
assert(document.querySelector('h1') !== null, 'Create an h1 element');
```
- Your `<h1>` element should have the text `CatPhotoApp`.
```js
const h1 = document.querySelector('h1');
assert(h1 && h1.textContent.trim() === 'CatPhotoApp', 'Text must be CatPhotoApp');
```

## Solution
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <body>
    <h1>CatPhotoApp</h1>
  </body>
</html>
```

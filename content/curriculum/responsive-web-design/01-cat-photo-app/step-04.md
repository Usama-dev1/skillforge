---
id: rwd-cat-step-04
title: Step 4 - Add a Link
slug: step-04
type: workshop
order: 4
language: html
files:
  - index.html
---

## Description
The `a` element creates a link. Its `href` attribute holds the destination.
Add an `a` element that links to `https://freecatphotoapp.com` with the text `cat photos`.

## Hints
- Use `<a href="https://freecatphotoapp.com">cat photos</a>`.
- Place the link inside the paragraph or directly in the body.

## Seed
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <body>
    <h1>CatPhotoApp</h1>
    <p>Everyone loves cute cats online!</p>
    <img
      src="https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg"
      alt="A cute orange cat lying on its back."
    />
    <!-- Add your link below -->
  </body>
</html>
```

## Tests
- Your page should have an `<a>` element.
```js
assert(document.querySelector('a') !== null, 'Create an anchor element');
```
- The link should point to freecatphotoapp.com.
```js
const link = document.querySelector('a');
assert(link && link.getAttribute('href').includes('freecatphotoapp.com'), 'Link to freecatphotoapp.com');
```
- The link text should be `cat photos`.
```js
const link = document.querySelector('a');
assert(link && link.textContent.trim() === 'cat photos', 'Link text must be cat photos');
```

## Solution
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <body>
    <h1>CatPhotoApp</h1>
    <p>Everyone loves cute cats online!</p>
    <img
      src="https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg"
      alt="A cute orange cat lying on its back."
    />
    <a href="https://freecatphotoapp.com">cat photos</a>
  </body>
</html>
```

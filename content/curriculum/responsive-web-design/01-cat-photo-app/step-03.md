---
id: rwd-cat-step-03
title: Step 3 - Add an Image
slug: step-03
type: workshop
order: 3
language: html
files:
  - index.html
---

## Description
The `img` element displays an image. It is a void element, so it has no closing tag.
Add an `img` element with the `src` value
`https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg`
and an `alt` value of `A cute orange cat lying on its back.`.

## Hints
- Use `<img src="..." alt="..." />`.
- The `alt` attribute describes the image for screen readers.

## Seed
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <body>
    <h1>CatPhotoApp</h1>
    <p>Everyone loves cute cats online!</p>
    <!-- Add your image below -->
  </body>
</html>
```

## Tests
- Your page should have an `<img>` element.
```js
assert(document.querySelector('img') !== null, 'Create an img element');
```
- The image should use the relaxing cat source.
```js
const image = document.querySelector('img');
assert(image && image.getAttribute('src').includes('relaxing-cat.jpg'), 'Use the relaxing-cat.jpg source');
```
- The image should have descriptive alternative text.
```js
const image = document.querySelector('img');
assert(image && image.getAttribute('alt').length > 0, 'Add a non-empty alt attribute');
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
  </body>
</html>
```

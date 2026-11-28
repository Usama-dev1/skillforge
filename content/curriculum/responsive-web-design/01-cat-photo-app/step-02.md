---
id: rwd-cat-step-02
title: Step 2 - Add a Paragraph
slug: step-02
type: workshop
order: 2
language: html
files:
  - index.html
---

## Description
The `p` element creates a paragraph of text.
Below your `h1`, add a `p` element with the text `Everyone loves cute cats online!`.

## Hints
- Put the paragraph after the closing `</h1>` tag.
- The text must match exactly, including the exclamation mark.

## Seed
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <body>
    <h1>CatPhotoApp</h1>
    <!-- Add your paragraph below -->
  </body>
</html>
```

## Tests
- Your page should have a `<p>` element.
```js
assert(document.querySelector('p') !== null, 'Create a p element');
```
- Your paragraph should contain the expected text.
```js
const paragraph = document.querySelector('p');
assert(
  paragraph && paragraph.textContent.trim() === 'Everyone loves cute cats online!',
  'Paragraph text must be Everyone loves cute cats online!'
);
```

## Solution
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <body>
    <h1>CatPhotoApp</h1>
    <p>Everyone loves cute cats online!</p>
  </body>
</html>
```

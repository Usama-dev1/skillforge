---
id: rwd-recipe-page-lab
title: Build a Recipe Page
slug: lab
type: lab
order: 1
language: html
files:
  - index.html
  - styles.css
---

## Description
Create a small recipe card using semantic HTML and a separate CSS file.
The card should contain a heading and an ingredients list, and it should have a light background with padding.

## User Stories
- Add a `<main>` element with the class `recipe-card`.
- Inside the card, add an `<h1>` with the text `Fluffy Pancakes`.
- Add a `<ul>` with the class `ingredients` containing at least three `<li>` items.
- In `styles.css`, give `.recipe-card` a `#f5f6f7` background and `16px` padding.

## Hints
- Link the stylesheet in the HTML `<head>` if you want a live preview, but the tests also inject the CSS automatically.
- `padding: 16px;` and `background-color: #f5f6f7;` belong in the `.recipe-card` rule.

## Seed
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Fluffy Pancakes</title>
  </head>
  <body>
    <!-- Build your recipe card below -->
  </body>
</html>
```

```css title="styles.css"
/* Style your recipe card here */
```

## Tests
- The page should have a `main` element with the class `recipe-card`.
```js
assert(document.querySelector('main.recipe-card') !== null, 'Add a main element with class recipe-card');
```
- The card should contain an `h1` with the text `Fluffy Pancakes`.
```js
const heading = document.querySelector('main.recipe-card h1');
assert(heading && heading.textContent.trim() === 'Fluffy Pancakes', 'Add an h1 with the text Fluffy Pancakes');
```
- The ingredients list should contain at least three items.
```js
const items = document.querySelectorAll('ul.ingredients li');
assert(items.length >= 3, 'Add at least three ingredients');
```
- The card should have `16px` of padding.
```js
const card = document.querySelector('main.recipe-card');
assert(card && getComputedStyle(card).padding === '16px', 'Give .recipe-card 16px padding');
```
- The card should use the `#f5f6f7` background colour.
```js
const card = document.querySelector('main.recipe-card');
assert(
  card && getComputedStyle(card).backgroundColor === 'rgb(245, 246, 247)',
  'Set .recipe-card background to #f5f6f7'
);
```

## Solution
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Fluffy Pancakes</title>
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <main class="recipe-card">
      <h1>Fluffy Pancakes</h1>
      <ul class="ingredients">
        <li>Flour</li>
        <li>Milk</li>
        <li>Eggs</li>
      </ul>
    </main>
  </body>
</html>
```

```css title="styles.css"
.recipe-card {
  background-color: #f5f6f7;
  padding: 16px;
}
```

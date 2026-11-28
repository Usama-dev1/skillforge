---
id: js-pyramid-step-02
title: Step 2 - Build a Row Function
slug: step-02
type: workshop
order: 2
language: javascript
files:
  - script.js
---

## Description
Write a function named `padRow(rowNumber, rowCount)`.
It should return `rowCount - rowNumber` spaces followed by `rowNumber` copies of `character`.

## Hints
- `" ".repeat(n)` creates a string of `n` spaces.
- `character.repeat(n)` repeats the character.
- Return `" ".repeat(rowCount - rowNumber) + character.repeat(rowNumber)`.

## Seed
```js title="script.js"
const character = "*";
const count = 5;

function padRow(rowNumber, rowCount) {
  // Return the padded row here
}
```

## Tests
- `padRow` should be a function.
```js
assert(typeof padRow === 'function', 'Define a padRow function');
```
- `padRow(1, 4)` should return three spaces and one star.
```js
assert(padRow(1, 4) === '   *', 'padRow(1, 4) should return three spaces and a star');
```
- `padRow(2, 4)` should return two spaces and two stars.
```js
assert(padRow(2, 4) === '  **', 'padRow(2, 4) should return two spaces and two stars');
```

## Solution
```js title="script.js"
const character = "*";
const count = 5;

function padRow(rowNumber, rowCount) {
  return " ".repeat(rowCount - rowNumber) + character.repeat(rowNumber);
}
```

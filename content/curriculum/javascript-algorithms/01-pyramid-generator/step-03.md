---
id: js-pyramid-step-03
title: Step 3 - Generate the Rows
slug: step-03
type: workshop
order: 3
language: javascript
files:
  - script.js
---

## Description
Create an array named `rows`. Use a `for` loop to call `padRow` for every row
from `1` to `count`, pushing each result into `rows`.

## Hints
- Start with `const rows = [];`.
- Loop with `for (let i = 1; i <= count; i++)`.
- Push with `rows.push(padRow(i, count));`.

## Seed
```js title="script.js"
const character = "*";
const count = 5;

function padRow(rowNumber, rowCount) {
  return " ".repeat(rowCount - rowNumber) + character.repeat(rowNumber);
}

const rows = [];
// Fill rows with a loop
```

## Tests
- `rows` should be an array.
```js
assert(Array.isArray(rows), 'rows should be an array');
```
- `rows` should contain five rows.
```js
assert(rows.length === 5, 'rows should contain 5 rows');
```
- The first row should be four spaces and a star.
```js
assert(rows[0] === '    *', 'The first row should be four spaces and a star');
```

## Solution
```js title="script.js"
const character = "*";
const count = 5;

function padRow(rowNumber, rowCount) {
  return " ".repeat(rowCount - rowNumber) + character.repeat(rowNumber);
}

const rows = [];
for (let i = 1; i <= count; i++) {
  rows.push(padRow(i, count));
}
```

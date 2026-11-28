---
id: js-pyramid-step-04
title: Step 4 - Print the Pyramid
slug: step-04
type: workshop
order: 4
language: javascript
files:
  - script.js
---

## Description
Join the rows with a newline character and store the result in a variable named `result`.
Then print it with `console.log(result)`.

## Hints
- Use `rows.join("\n")`.
- Open the Console pane to see the printed pyramid.

## Seed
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

// Create the result and log it
```

## Tests
- `result` should be a string.
```js
assert(typeof result === 'string', 'result should be a string');
```
- `result` should contain five lines.
```js
assert(result.split('\n').length === 5, 'result should have five lines');
```
- The last line should be five stars.
```js
assert(result.split('\n')[4] === '*****', 'The last row should have five stars');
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

const result = rows.join("\n");
console.log(result);
```

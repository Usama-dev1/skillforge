---
id: js-pyramid-step-01
title: Step 1 - Declare Your Variables
slug: step-01
type: workshop
order: 1
language: javascript
files:
  - script.js
---

## Description
Start the pyramid by declaring two variables:
`character` set to the string `*`, and `count` set to the number `5`.

## Hints
- Use `const` when a value will not be reassigned.
- Strings need quotes; numbers do not.

## Seed
```js title="script.js"
// Declare your character and count below
```

## Tests
- `character` should be a string.
```js
assert(typeof character === 'string', 'Declare a character string');
```
- `count` should equal `5`.
```js
assert(count === 5, 'Set count to 5');
```

## Solution
```js title="script.js"
const character = "*";
const count = 5;
```

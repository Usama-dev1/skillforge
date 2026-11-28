---
id: js-logic-practice-drills
title: JavaScript Logic Practice Drills
slug: practice
type: practice
order: 1
difficulty: beginner
estimatedMinutes: 12
---

## Drill 1 - Predict Array Filter Output
kind: predict
language: javascript
What exact line does this snippet print to the console?

```js title="script.js"
const nums = [2, 5, 8, 11];
const big = nums.filter((n) => n > 5);
console.log(big.join("-"));
```

### Hints
- Only `8` and `11` are strictly greater than `5`.

### Expected Output
`8-11`

### Explanation
`filter((n) => n > 5)` returns `[8, 11]`, and `join("-")` produces `"8-11"`.

## Drill 2 - Predict Reduce Sum
kind: predict
language: javascript
What number does this code log?

```js title="script.js"
const scores = [10, 20, 30];
const total = scores.reduce((sum, n) => sum + n, 0);
console.log(total / scores.length);
```

### Hints
- Divide the sum `60` by `3`.

### Expected Output
`20`

### Explanation
The average of `10`, `20`, and `30` is `60 / 3 = 20`.

## Drill 3 - Write an Even Checker
kind: code
language: javascript
Define a function named `isEven(n)` that returns `true` when `n % 2 === 0` and `false` otherwise.

```js title="script.js"
function isEven(n) {
  // return boolean here
}
```

### Hints
- Return `n % 2 === 0`.

### Tests
- `isEven(4)` returns `true` and `isEven(7)` returns `false`.
```js
assert(typeof isEven === 'function', 'Define isEven function');
assert(isEven(4) === true && isEven(7) === false, 'Return true for even numbers and false for odd');
```

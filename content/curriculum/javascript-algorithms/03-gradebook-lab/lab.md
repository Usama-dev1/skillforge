---
id: js-gradebook-lab
title: Build a Gradebook App
slug: lab
type: lab
order: 1
language: javascript
files:
  - script.js
---

## Description
Build two small functions that a teacher could use to summarise test scores.

## User Stories
- Define `getAverage(scores)` that returns the numeric average of an array of scores.
- Return `0` when the array is empty.
- Define `getGrade(score)` that returns `"A"` for 90+, `"B"` for 80+, `"C"` for 70+, and `"F"` below 70.

## Hints
- `scores.reduce((sum, score) => sum + score, 0)` adds all scores.
- Use early returns in `getGrade` from highest to lowest.

## Seed
```js title="script.js"
function getAverage(scores) {
  // Return the average score
}

function getGrade(score) {
  // Return a letter grade
}
```

## Tests
- `getAverage([100, 80, 90])` should return `90`.
```js
assert(getAverage([100, 80, 90]) === 90, 'Expected average of [100, 80, 90] to be 90');
```
- `getAverage([])` should return `0`.
```js
assert(getAverage([]) === 0, 'Empty array should return 0');
```
- `getGrade(95)` should return `"A"`.
```js
assert(getGrade(95) === 'A', 'A score of 95 should be an A');
```
- `getGrade(72)` should return `"C"`.
```js
assert(getGrade(72) === 'C', 'A score of 72 should be a C');
```
- `getGrade(60)` should return `"F"`.
```js
assert(getGrade(60) === 'F', 'A score of 60 should be an F');
```

## Solution
```js title="script.js"
function getAverage(scores) {
  if (scores.length === 0) return 0;
  const total = scores.reduce((sum, score) => sum + score, 0);
  return total / scores.length;
}

function getGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  return "F";
}
```

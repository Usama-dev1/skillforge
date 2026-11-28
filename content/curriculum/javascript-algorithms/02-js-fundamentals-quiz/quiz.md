---
id: js-fundamentals-quiz
title: JavaScript Fundamentals Quiz
slug: quiz
type: quiz
order: 1
passingScore: 80
---

## Question 1
Which keyword declares a block-scoped variable that cannot be reassigned?

- [ ] `var`
- [x] `const`
- [ ] `let`
- [ ] `static`

### Explanation
`const` creates a block-scoped binding that cannot be reassigned. `let` is also block-scoped but can be reassigned.

## Question 2
What does `typeof "hello"` return?

- [ ] `text`
- [ ] `word`
- [x] `"string"`
- [ ] `String`

### Explanation
The `typeof` operator returns the string `"string"` for string values.

## Question 3
Which array method adds an item to the end of an array?

- [ ] `shift()`
- [ ] `pop()`
- [x] `push()`
- [ ] `slice()`

### Explanation
`push()` appends one or more items to the end and returns the new length. `pop()` removes the last item.

## Question 4
What is the value of `2 + "2"`?

```js
const answer = 2 + "2";
```

- [ ] `4`
- [ ] `22` (number)
- [x] `"22"` (string)
- [ ] `NaN`

### Explanation
When one operand is a string, JavaScript converts the other operand to a string and concatenates them.

## Question 5
Which operator checks both value and type?

- [ ] `==`
- [x] `===`
- [ ] `=`
- [ ] `!=`

### Explanation
`===` is the strict equality operator. It returns `true` only when both value and type match.

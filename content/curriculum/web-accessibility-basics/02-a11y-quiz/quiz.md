---
id: a11y-quick-quiz
title: Accessibility Quick Quiz
slug: quiz
type: quiz
order: 1
difficulty: beginner
estimatedMinutes: 5
passingScore: 70
---

## Question 1
Which attribute connects a `<label>` directly to an `<input id="email">`?

```html
<label ???="email">Email Address</label>
<input id="email" type="email" />
```

- [ ] `target`
- [x] `for`
- [ ] `name`
- [ ] `aria-id`

### Explanation
Matching `<label for="email">` with `<input id="email">` lets users click the label to focus the input and helps screen readers announce the field.

## Question 2
Which element should you use for a control that opens a dropdown menu on the same page?

```diagram title="Action vs Navigation"
Same-page action  -> <button type="button">
Navigate to URL   -> <a href="/page">
```

- [ ] `<a href="#">`
- [ ] `<div onclick="...">`
- [x] `<button type="button">`
- [ ] `<span>`

### Explanation
`<button>` comes with built-in keyboard activation (`Enter` and `Space`) and announces its button role automatically.

## Question 3
What is the minimum WCAG AA contrast ratio for normal body text?

- [ ] `2.0:1`
- [ ] `3.0:1`
- [x] `4.5:1`
- [ ] `10.0:1`

### Explanation
WCAG AA requires at least `4.5:1` contrast for normal text and `3.0:1` for large text and UI components.

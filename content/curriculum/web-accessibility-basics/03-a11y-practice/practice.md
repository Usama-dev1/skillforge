---
id: a11y-practice-drills
title: Accessibility Drills
slug: practice
type: practice
order: 1
difficulty: beginner
estimatedMinutes: 8
---

## Drill 1 - Add Skip Link
kind: code
language: html
Add an `<a href="#main-content" class="skip-link">Skip to content</a>` before `<main>`.

```html title="index.html"
<main id="main-content">
  <h1>Welcome</h1>
</main>
```

### Hints
- Place `<a href="#main-content" class="skip-link">Skip to content</a>` above `<main>`.

### Tests
- A `.skip-link` anchor points to `#main-content`.
```js
const link = document.querySelector('a.skip-link');
assert(link && link.getAttribute('href') === '#main-content', 'Add a.skip-link with href="#main-content"');
```

## Drill 2 - Predict Screen Reader Name
kind: predict
language: html
What text does this `<img src="chart.png" alt="Sales up 20%">` announce to a screen reader?

```html title="index.html"
<img src="chart.png" alt="Sales up 20%" />
```

### Hints
- Screen readers read the exact `alt` attribute value.

### Expected Output
`Sales up 20%`

### Explanation
The `alt` text replaces the image for assistive technologies and displays when an image fails to load.

---
id: rwd-html-practice-drills
title: HTML & CSS Practice Drills
slug: practice
type: practice
order: 1
difficulty: beginner
estimatedMinutes: 10
---

## Drill 1 - Semantic Heading Fix
kind: code
language: html
Replace the `<div>` with an `<h1>` containing the text `Hello Web`.

```html title="index.html"
<main>
  <div>Hello Web</div>
</main>
```

### Hints
- Swap `<div>` and `</div>` for `<h1>` and `</h1>`.

### Tests
- Page has an `<h1>` inside `<main>` reading `Hello Web`.
```js
const h1 = document.querySelector('main h1');
assert(h1 && h1.textContent.trim() === 'Hello Web', 'Use an h1 inside main');
```

## Drill 2 - Accessible Image Alt
kind: code
language: html
Add a non-empty `alt` attribute describing the cat photo.

```html title="index.html"
<img src="cat.jpg" />
```

### Hints
- Add `alt="A tabby cat"` inside the `<img>` tag.

### Tests
- The image has a non-empty `alt` attribute.
```js
const img = document.querySelector('img');
assert(img && img.getAttribute('alt') && img.getAttribute('alt').trim().length > 0, 'Add descriptive alt text');
```

## Drill 3 - CSS Specificity Prediction
kind: predict
language: css
If `<p id="intro" class="lead">` matches `p { color: gray }`, `.lead { color: blue }`, and `#intro { color: green }`, what color wins?

```css title="styles.css"
p { color: gray; }
.lead { color: blue; }
#intro { color: green; }
```

### Hints
- ID selectors (`100` pts) outweigh classes (`10` pts) and elements (`1` pt).

### Expected Output
`green`

### Explanation
An ID selector (`#intro`) has higher CSS specificity than both class and element selectors.

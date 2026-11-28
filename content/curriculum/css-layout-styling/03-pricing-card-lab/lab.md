---
id: css-pricing-card-lab
title: Build a Pricing Grid
slug: lab
type: lab
order: 1
difficulty: intermediate
estimatedMinutes: 20
language: css
files:
  - index.html
  - styles.css
---

## Description
Create a `.pricing-grid` container with two `.plan-card` articles using CSS Grid and `box-sizing: border-box`.

## User Stories
- Add a `<section class="pricing-grid">` containing two `<article class="plan-card">` elements.
- Give each `.plan-card` an `<h2>` title.
- In `styles.css`, set `display: grid;` and `gap: 16px;` on `.pricing-grid`.
- Give `.plan-card` `padding: 20px;` and `border-radius: 8px;`.

## Hints
- Set `display: grid;` and `gap: 16px;` on `.pricing-grid`.

## Seed
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <body>
    <!-- Build your pricing grid below -->
  </body>
</html>
```

```css title="styles.css"
/* Add grid and card styles */
```

## Tests
- `.pricing-grid` contains at least two `.plan-card` articles.
```js
const cards = document.querySelectorAll('section.pricing-grid article.plan-card');
assert(cards.length >= 2, 'Add at least two article.plan-card items inside section.pricing-grid');
```
- Each `.plan-card` contains an `<h2>` heading.
```js
const cards = Array.from(document.querySelectorAll('.plan-card'));
assert(cards.length >= 2 && cards.every((c) => c.querySelector('h2') !== null), 'Add an h2 in each plan-card');
```
- `.pricing-grid` uses CSS Grid with `16px` gap.
```js
const grid = document.querySelector('.pricing-grid');
const s = grid ? getComputedStyle(grid) : null;
assert(s && s.display === 'grid', 'Set display: grid on .pricing-grid');
assert(s && s.gap === '16px', 'Set gap: 16px on .pricing-grid');
```

## Solution
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <body>
    <section class="pricing-grid">
      <article class="plan-card"><h2>Starter</h2></article>
      <article class="plan-card"><h2>Pro</h2></article>
    </section>
  </body>
</html>
```

```css title="styles.css"
.pricing-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}
.plan-card {
  padding: 20px;
  border-radius: 8px;
}
```

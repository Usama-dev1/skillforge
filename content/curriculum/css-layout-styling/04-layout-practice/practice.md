---
id: css-layout-practice
title: CSS Layout Practice Drills
slug: practice
type: practice
order: 1
difficulty: intermediate
estimatedMinutes: 10
---

## Drill 1 - Center a Badge
kind: code
language: css
Use Flexbox to center text inside `.center-box`.

```css title="styles.css"
.center-box {
  display: flex;
  height: 100px;
}
```

### Hints
- Add `justify-content: center;` and `align-items: center;`.

### Tests
- `.center-box` centers along both axes.
```js
const el = document.querySelector('.center-box') || document.body.appendChild(Object.assign(document.createElement('div'), { className: 'center-box' }));
const s = getComputedStyle(el);
assert(s.justifyContent === 'center' && s.alignItems === 'center', 'Center horizontally and vertically');
```

## Drill 2 - Predict Box Width
kind: predict
language: css
With `box-sizing: border-box; width: 200px; padding: 20px; border: 5px solid black;`, what is the total rendered outer width in `px`?

```css title="styles.css"
.panel {
  box-sizing: border-box;
  width: 200px;
  padding: 20px;
  border: 5px solid black;
}
```

### Hints
- Under `border-box`, padding and border fit *inside* `width`.

### Expected Output
`200px`

### Explanation
With `box-sizing: border-box`, padding and border are included within the `200px` total width.

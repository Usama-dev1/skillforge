---
id: dom-practice
title: DOM & Event Practice Drills
slug: practice
type: practice
order: 1
difficulty: intermediate
estimatedMinutes: 10
---

## Drill 1 - Toggle an Active Class
kind: code
language: javascript
Add the CSS class `"active"` to `#pill` using `classList.add`.

```html title="index.html"
<span id="pill">Topic</span>
```

```js title="script.js"
const pill = document.querySelector('#pill');
```

### Hints
- Call `pill.classList.add('active')`.

### Tests
- `#pill` has class `active`.
```js
const pill = document.querySelector('#pill') || document.body.appendChild(Object.assign(document.createElement('span'), { id: 'pill' }));
assert(pill.classList.contains('active'), 'Add active class to #pill');
```

## Drill 2 - Predict Event Propagation
kind: predict
language: javascript
Clicking `<button>` inside `<div>` runs child listener logging `"btn"` then parent listener logging `"div"`. What single line prints if the child does NOT call `stopPropagation`?

```js title="script.js"
// Child logs "btn", parent logs "div" -> console joins with space: "btn div"
console.log("btn div");
```

### Hints
- Events bubble from the target (`btn`) upward to parent (`div`).

### Expected Output
`btn div`

### Explanation
By default DOM events bubble bottom-up from the innermost clicked target to parent ancestors.

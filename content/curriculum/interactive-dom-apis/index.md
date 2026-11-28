---
id: interactive-dom-apis
title: Interactive DOM & Web APIs
slug: interactive-dom-apis
order: 4
icon: zap
difficulty: intermediate
estimatedMinutes: 120
summary: Query the DOM, attach event listeners, and build interactive UI widgets cleanly.
---

## Overview
Connect HTML, CSS, and JavaScript to respond to user clicks, update state, and render filtered lists dynamically.

```diagram title="DOM Event Bubbling & Delegation" caption="Clicks on inner buttons bubble up to parent containers unless stopped."
  [ document ]
       ^
  [ <ul class="list"> ]   <-- Single delegated listener here
       ^
  [ <li><button>Delete</button></li> ]  <-- User clicks button
```

```chart title="DOM Interaction Lifecycle" type="steps"
Select Element | Use document.querySelector('#id') after DOM loads.
Listen for Event | Attach element.addEventListener('click', handler).
Update State | Mutate a clean JS variable or array, not raw DOM text.
Render UI | Sync textContent or DOM children from the updated state.
```

## Examples

### Event Listener Counter
```js
const btn = document.querySelector("#inc-btn");
let count = 0;
btn.addEventListener("click", () => {
  count += 1;
  btn.textContent = `Count: ${count}`;
});
```
> **Output:** Clicking `#inc-btn` increments `count` and updates the button label.
> **Why it works:** Keeping `count` in a variable avoids parsing numbers back out of DOM strings.

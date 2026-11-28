---
id: javascript-algorithms
title: JavaScript Algorithms and Data Structures
slug: javascript-algorithms
order: 2
icon: code
difficulty: beginner
estimatedMinutes: 100
summary: Learn core JavaScript variables, loops, functions, and problem-solving patterns.
---

## Overview
Build fluency in JavaScript variables, arrays, loops, and functions through algorithmic workshops, labs, quizzes, and output-prediction drills.

```diagram title="Function Call & Loop Flow" caption="Each loop iteration updates state until the exit condition is met."
[ Start ] -> [ Initialize let rows = [] ]
                    |
                    v
           < i <= count ? > --(No)--> [ Return rows.join('\n') ]
                    |
                  (Yes)
                    v
         [ Push padRow(i, count) ] -> [ i++ ] --+
                    ^                            |
                    +----------------------------+
```

```chart title="Variable Declarations Comparison" type="matrix"
Keyword | Reassignable | Scope | Best Default
const | No | Block | Yes (always start with const)
let | Yes | Block | When value must change (e.g., loop counters)
var | Yes | Function | Avoid in modern JavaScript
```

## Examples

### Building Strings with Array Methods
```js
const items = [1, 2, 3].map((n) => "#".repeat(n));
console.log(items.join(" | "));
```
> **Output:** `# | ## | ###`
> **Why it works:** `.map()` transforms each number without mutating the source array, and `.join()` combines strings cleanly.

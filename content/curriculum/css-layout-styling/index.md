---
id: css-layout-styling
title: CSS Layout & Modern Styling
slug: css-layout-styling
order: 3
icon: layout
difficulty: intermediate
estimatedMinutes: 110
summary: Master the CSS Box Model, Flexbox alignment, and responsive Grid layouts.
---

## Overview
Understand how browsers calculate dimensions and align elements across one-dimensional Flexbox rows and two-dimensional CSS Grids.

```diagram title="CSS Box Model & Flexbox Axes" caption="Flexbox aligns items along the main-axis (justify-content) and cross-axis (align-items)."
  +---- Margin -------------------------+
  |  +-- Border ---------------------+  |
  |  |  +-- Padding --------------+  |  |
  |  |  |   Flex Container         |  |  |
  |  |  |  [Item 1] -> [Item 2]    |  |  |  --> main-axis (row)
  |  |  +--------------------------+  |  |
  |  +--------------------------------+  |
  +--------------------------------------+
```

```chart title="CSS Selector Specificity Scale" type="bar" unit="pts"
Inline style attribute | 1000 | Overrides stylesheet rules
ID selector (#header) | 100 | Avoid for reusable components
Class / Attribute (.card) | 10 | Primary styling hook
Type selector (section) | 1 | Base element reset rules
```

## Examples

### Centered Flex Toolbar
```css
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}
```
> **Output:** Pushes logo and action buttons to opposite ends while vertically centering them.
> **Why it works:** `justify-content` spaces items horizontally along the row axis while `align-items: center` aligns them vertically.

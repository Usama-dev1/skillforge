---
id: web-accessibility-basics
title: Web Accessibility Basics
slug: web-accessibility-basics
order: 5
icon: shield
difficulty: beginner
estimatedMinutes: 45
summary: Build inclusive web interfaces with semantic landmarks, keyboard focus, and WCAG color contrast.
---

## Overview
Accessibility ensures everyone—including keyboard-only and screen-reader users—can navigate and use your site effortlessly.

```diagram title="Accessible Page Landmarks" caption="Screen readers jump directly between top-level landmarks."
+---------------------------------------+
| <header>  Site Logo + <nav> Links     |
+---------------------------------------+
| <main>    <h1> Page Title             |
|           <section> Primary Content   |
+---------------------------------------+
| <footer>  Copyright & Support Links   |
+---------------------------------------+
```

```chart title="WCAG AA Contrast Requirements" type="bar" unit=":1"
Normal Body Text | 4.5 | Minimum contrast for <18px text
Large Headings (24px+) | 3 | Minimum contrast for large bold headings
UI Borders & Icons | 3 | Minimum contrast for inputs and buttons
```

```chart title="Button vs Link Comparison" type="matrix"
Element | Keyboard Key | Best Use Case
<button> | Enter & Space | Triggers an action (submit, toggle, open modal)
<a href> | Enter only | Navigates to another page or section
```

## Examples

### Accessible Icon Button
```html
<button type="button" aria-label="Close modal">
  <span aria-hidden="true">×</span>
</button>
```
> **Output:** Screen readers announce "Close modal, button" instead of "times".
> **Why it works:** `aria-label` provides a clear accessible name while `aria-hidden="true"` hides the decorative symbol.

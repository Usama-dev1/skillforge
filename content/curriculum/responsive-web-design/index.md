---
id: responsive-web-design
title: Responsive Web Design
slug: responsive-web-design
order: 1
icon: laptop
difficulty: beginner
estimatedMinutes: 90
summary: Learn HTML and CSS by building responsive web pages step by step.
---

## Overview
Master semantic HTML structure, accessible media, and foundational CSS styling through guided workshops, labs, quizzes, and practice drills.

```diagram title="HTML Document DOM Tree" caption="Every HTML document forms a nested tree starting at <html>."
        <html>
       /      \
   <head>    <body>
     |       /    \
  <title>  <main>  <footer>
           /   \
        <h1>   <ul> -> <li>
```

```chart title="Semantic HTML Tag Usage" type="bar" unit="%"
Landmark tags (<main>, <nav>, <header>) | 95 | Essential for screen-reader navigation
Headings (<h1> to <h6>) | 90 | Creates clear document outline
Lists (<ul>, <ol>) | 80 | Groups related items cleanly
Generic <div> | 35 | Use only for layout wrappers
```

## Examples

### Semantic Article Card
```html
<main>
  <h1>Fluffy Pancakes</h1>
  <img src="pancakes.jpg" alt="Stack of warm pancakes" />
</main>
```
> **Output:** Displays a top-level heading and an accessible image inside `<main>`.
> **Why it works:** `<main>` marks the primary content and `alt` ensures screen readers describe the photo.

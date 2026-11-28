---
id: dom-events-quiz
title: DOM & Events Quiz
slug: quiz
type: quiz
order: 1
difficulty: intermediate
estimatedMinutes: 10
passingScore: 75
---

## Question 1
Why is `element.textContent` safer than `element.innerHTML` when displaying user-typed text?

- [ ] `textContent` runs inline `<script>` tags faster
- [x] `textContent` inserts plain text without parsing HTML tags, preventing XSS
- [ ] `innerHTML` is deprecated in modern browsers
- [ ] `textContent` automatically trims whitespace

### Explanation
`textContent` treats the string strictly as plain text, preventing malicious HTML/script injection.

## Question 2
What does `document.querySelectorAll('.item')` return?

- [ ] Only the first matching element
- [ ] A live `HTMLCollection`
- [x] A static `NodeList` of all matching elements
- [ ] A JSON string

### Explanation
`querySelectorAll` returns a static `NodeList` containing every element matching the CSS selector.

## Question 3
Which method stops a click event inside a modal card from triggering a backdrop click handler?

- [ ] `event.preventDefault()`
- [x] `event.stopPropagation()`
- [ ] `event.cancelBubble = false`
- [ ] `return null;`

### Explanation
`event.stopPropagation()` stops the event from bubbling up to ancestor elements.

## Question 4
What does `localStorage.setItem('theme', 'light')` store?

- [ ] A numeric boolean flag
- [x] A persistent UTF-16 key-value string pair in the browser
- [ ] A server-only HTTP cookie
- [ ] Temporary data cleared when the tab closes

### Explanation
`localStorage` persists string key-value pairs across browser reloads until cleared.

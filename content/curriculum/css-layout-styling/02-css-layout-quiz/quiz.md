---
id: css-layout-quiz
title: CSS Layout Quiz
slug: quiz
type: quiz
order: 1
difficulty: intermediate
estimatedMinutes: 10
passingScore: 75
---

## Question 1
Which `box-sizing` value makes `width` include both `padding` and `border`?

```css
* {
  box-sizing: ???;
}
```

- [ ] `content-box`
- [x] `border-box`
- [ ] `padding-box`
- [ ] `margin-box`

### Explanation
`border-box` includes content, padding, and border inside the declared `width`, preventing unexpected overflow.

## Question 2
In a row flex container, which property aligns items along the vertical cross-axis?

```diagram title="Row Flex Axes"
Main Axis  ---> justify-content
Cross Axis |    align-items
```

- [ ] `justify-content`
- [x] `align-items`
- [ ] `flex-wrap`
- [ ] `order`

### Explanation
With default `flex-direction: row`, `align-items` controls vertical alignment along the cross axis.

## Question 3
Which CSS Grid declaration creates three equal-width columns?

- [ ] `grid-columns: 3;`
- [ ] `display: flex 3;`
- [x] `grid-template-columns: repeat(3, 1fr);`
- [ ] `grid-auto-flow: 3;`

### Explanation
`1fr` splits available space proportionally, so `repeat(3, 1fr)` produces three equal columns.

## Question 4
What does `gap: 16px;` add inside a Grid or Flex container?

- [ ] Outer margin around the container
- [x] Consistent spacing only between adjacent child items
- [ ] Padding inside each child card
- [ ] A `16px` border

### Explanation
`gap` inserts spacing strictly between tracks/items without adding extra outer margin on edges.

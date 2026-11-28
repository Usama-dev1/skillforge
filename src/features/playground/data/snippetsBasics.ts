import type { PlaygroundSnippet } from "../types";

export const BASICS_AND_INTERMEDIATE_SNIPPETS: PlaygroundSnippet[] = [
  {
    id: "variables-scope",
    title: "Variables, Scope & Hoisting",
    category: "Basics",
    summary: "Compare let, const, block scope, and template literals.",
    code: `// let vs const & block scope
const appName = "SkillForge";
let score = 10;
{
  let score = 99; // block-scoped shadow
  console.info("Inside block:", score);
}
console.log(\`\${appName} outer score:\`, score);
`,
  },
  {
    id: "types-coercion",
    title: "Data Types & Strict Equality",
    category: "Basics",
    summary: "Primitives, typeof checks, and why === beats ==.",
    code: `// Primitives & strict equality
const values = [42, "42", true, null, undefined, Symbol("id")];
values.forEach((v) => console.log(String(v), "->", typeof v));
console.warn("Loose (42 == '42'):", 42 == "42");
console.info("Strict (42 === '42'):", 42 === "42");
`,
  },
  {
    id: "functions-arrows",
    title: "Functions, Defaults & Rest",
    category: "Basics",
    summary: "Arrow functions, default parameters, and rest args.",
    code: `// Arrow functions + rest parameters
const sumAll = (label = "Total", ...nums) => {
  const total = nums.reduce((a, b) => a + b, 0);
  return \`\${label}: \${total}\`;
};
console.log(sumAll("Points", 10, 25, 15));
console.log(sumAll(undefined, 3, 4));
`,
  },
  {
    id: "closures",
    title: "Closures & Private State",
    category: "Intermediate",
    summary: "Functions remember their lexical scope after returning.",
    code: `// Closure encapsulating private counter state
function createCounter(start = 0) {
  let count = start;
  return {
    inc: () => ++count,
    dec: () => --count,
    value: () => count,
  };
}
const counter = createCounter(5);
console.log("inc:", counter.inc(), "inc:", counter.inc());
console.info("Current private value:", counter.value());
`,
  },
  {
    id: "array-pipelines",
    title: "Array Pipelines (map/filter/reduce)",
    category: "Intermediate",
    summary: "Transform and aggregate data cleanly without mutations.",
    code: `// Declarative array pipeline
const lessons = [
  { title: "HTML", mins: 30, done: true },
  { title: "CSS Grid", mins: 45, done: true },
  { title: "Async JS", mins: 60, done: false },
];
const doneTitles = lessons.filter((l) => l.done).map((l) => l.title);
const totalMins = lessons.filter((l) => l.done).reduce((s, l) => s + l.mins, 0);
console.log("Completed:", doneTitles);
console.info("Total minutes:", totalMins);
`,
  },
  {
    id: "async-promises",
    title: "Promises & async/await",
    category: "Intermediate",
    summary: "Await asynchronous tasks and handle rejections safely.",
    code: `// Simulated async fetch with try/catch
const wait = (ms, data) => new Promise((res) => setTimeout(() => res(data), ms));

async function loadUser() {
  console.info("Loading profile...");
  try {
    const user = await wait(120, { name: "Ada", role: "Engineer" });
    console.log("Loaded:", user);
  } catch (err) {
    console.error("Failed:", err.message);
  }
}
loadUser();
`,
  },
  {
    id: "classes-prototypes",
    title: "ES6 Classes & Prototypes",
    category: "Intermediate",
    summary: "Inheritance, getters, and prototype chain lookup.",
    code: `// Class inheritance & prototype chain
class Vehicle {
  constructor(name) { this.name = name; }
  describe() { return \`Vehicle: \${this.name}\`; }
}
class ElectricCar extends Vehicle {
  constructor(name, rangeKm) { super(name); this.rangeKm = rangeKm; }
  describe() { return \`\${super.describe()} (\${this.rangeKm}km)\`; }
}
const ev = new ElectricCar("Bolt", 420);
console.log(ev.describe());
console.info("Inherits Vehicle?", ev instanceof Vehicle);
`,
  },
  {
    id: "error-handling",
    title: "Custom Errors & try/catch/finally",
    category: "Intermediate",
    summary: "Throw typed errors and guarantee cleanup in finally.",
    code: `// Custom Error subclass
class ValidationError extends Error {
  constructor(msg) { super(msg); this.name = "ValidationError"; }
}
function parseAge(input) {
  if (input < 0) throw new ValidationError("Age cannot be negative");
  return input;
}
try {
  parseAge(-5);
} catch (err) {
  console.error(err.name + ":", err.message);
} finally {
  console.info("Cleanup always runs in finally.");
}
`,
  },
];

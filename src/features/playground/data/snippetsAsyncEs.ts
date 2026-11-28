import type { PlaygroundSnippet } from "../types";

export const ASYNC_AND_ES_SNIPPETS: PlaygroundSnippet[] = [
  {
    id: "async-promises",
    title: "Promises & async/await",
    category: "Async & OOP",
    summary: "Await asynchronous work cleanly with try/catch error handling.",
    code: `const wait = (ms, data) => new Promise((res) => setTimeout(() => res(data), ms));
async function loadUser() {
  console.info("Fetching profile...");
  const user = await wait(80, { name: "Ada", role: "Engineer" });
  console.log("Loaded:", user);
}
loadUser();`,
  },
  {
    id: "classes-prototypes",
    title: "ES6 Classes & Prototypes",
    category: "Async & OOP",
    summary: "Inheritance, super(), and prototype chain checks.",
    code: `class Vehicle {
  constructor(name) { this.name = name; }
  describe() { return \`Vehicle: \${this.name}\`; }
}
class ElectricCar extends Vehicle {
  constructor(name, km) { super(name); this.km = km; }
  describe() { return \`\${super.describe()} (\${this.km}km)\`; }
}
const ev = new ElectricCar("Bolt", 420);
console.log(ev.describe(), "| instanceof Vehicle:", ev instanceof Vehicle);`,
  },
  {
    id: "error-handling",
    title: "Custom Errors & try/catch/finally",
    category: "Async & OOP",
    summary: "Throw custom Error subclasses and run guaranteed cleanup.",
    code: `class ValidationError extends Error {
  constructor(msg) { super(msg); this.name = "ValidationError"; }
}
try {
  throw new ValidationError("Email format is invalid");
} catch (err) {
  console.error(err.name + ":", err.message);
} finally {
  console.info("finally block always runs.");
}`,
  },
  {
    id: "es-optional-nullish",
    title: "Optional Chaining (?.) & Nullish (??)",
    category: "Modern ES",
    summary: "Read nested fields safely without breaking on 0 or empty string.",
    code: `const profile = { settings: { volume: 0 } };
console.log("City:", profile.address?.city ?? "Unknown");
console.warn("With || (buggy for 0):", profile.settings.volume || 50);
console.info("With ?? (keeps 0):", profile.settings.volume ?? 50);`,
  },
  {
    id: "es-promise-combinators",
    title: "Promise.allSettled & Promise.race",
    category: "Modern ES",
    summary: "Run parallel async tasks without losing partial results.",
    code: `async function run() {
  const results = await Promise.allSettled([
    Promise.resolve("API A: 200 OK"),
    Promise.reject(new Error("API B: 503")),
    new Promise((r) => setTimeout(() => r("API C: 200 OK"), 50)),
  ]);
  results.forEach((r, i) => console.log(\`Task \${i + 1}:\`, r.status, r.value ?? r.reason.message));
}
run();`,
  },
  {
    id: "es-map-set-clone",
    title: "Map, Set & structuredClone",
    category: "Modern ES",
    summary: "O(1) lookups, array deduplication, and true deep cloning.",
    code: `console.log("Unique tags:", [...new Set(["js", "dom", "js", "es2023"])]);
const orig = { user: { name: "Ali", scores: [10, 20] } };
const copy = structuredClone(orig);
copy.user.scores.push(99);
console.info("Original:", orig.user.scores, "| Clone:", copy.user.scores);`,
  },
  {
    id: "generators-iterators",
    title: "Generators & Lazy Iterators",
    category: "Modern ES",
    summary: "Pause and resume functions with yield for on-demand sequences.",
    code: `function* fibonacci() {
  let [a, b] = [0, 1];
  while (true) { yield a; [a, b] = [b, a + b]; }
}
const fib = fibonacci();
console.log("First 8 Fibonacci:", Array.from({ length: 8 }, () => fib.next().value));`,
  },
  {
    id: "proxy-reflect",
    title: "Proxy & Reflect Reactivity",
    category: "Modern ES",
    summary: "Intercept property writes like modern reactive frameworks.",
    code: `const state = new Proxy({ count: 0 }, {
  set(target, prop, value) {
    console.info(\`[reactive] \${String(prop)}: \${target[prop]} -> \${value}\`);
    return Reflect.set(target, prop, value);
  },
});
state.count = 1;
state.count = 2;`,
  },
  {
    id: "currying-composition",
    title: "Currying & Function Composition",
    category: "Modern ES",
    summary: "Compose small pure functions into readable pipelines.",
    code: `const pipe = (...fns) => (x) => fns.reduce((v, fn) => fn(v), x);
const multiply = (f) => (n) => n * f;
const add = (a) => (n) => n + a;
const total = pipe(multiply(1.1), add(5), Math.round);
console.log("Price with tax ($100):", total(100));`,
  },
];

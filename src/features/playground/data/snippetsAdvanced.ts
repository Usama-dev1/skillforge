import type { PlaygroundSnippet } from "../types";

export const ADVANCED_AND_ES_SNIPPETS: PlaygroundSnippet[] = [
  {
    id: "event-loop",
    title: "Event Loop: Microtasks vs Macrotasks",
    category: "Advanced",
    summary: "See exact execution order: Sync -> Promise -> setTimeout.",
    code: `// Watch the exact JavaScript Event Loop order!
console.log("1. Sync start");

setTimeout(() => console.warn("4. Macrotask (setTimeout 0ms)"), 0);

Promise.resolve()
  .then(() => console.info("3. Microtask (Promise.then)"));

console.log("2. Sync end");
`,
  },
  {
    id: "generators-iterators",
    title: "Generators & Lazy Iterators",
    category: "Advanced",
    summary: "Pause/resume functions with yield for infinite sequences.",
    code: `// Lazy Fibonacci generator (computes on demand)
function* fibonacci() {
  let [a, b] = [0, 1];
  while (true) {
    yield a;
    [a, b] = [b, a + b];
  }
}
const fib = fibonacci();
const first8 = Array.from({ length: 8 }, () => fib.next().value);
console.log("First 8 Fibonacci numbers:", first8);
`,
  },
  {
    id: "proxy-reflect",
    title: "Proxy & Reflect Reactivity",
    category: "Advanced",
    summary: "Intercept property reads/writes like Vue & reactive stores.",
    code: `// Reactive state with Proxy + Reflect
const state = new Proxy({ count: 0, user: "Sam" }, {
  set(target, prop, value) {
    console.info(\`[state change] \${String(prop)}: \${target[prop]} -> \${value}\`);
    return Reflect.set(target, prop, value);
  },
});
state.count = 1;
state.count = 2;
state.user = "Maya";
console.log("Final state:", state);
`,
  },
  {
    id: "currying-composition",
    title: "Currying & Function Composition",
    category: "Advanced",
    summary: "Build reusable pipelines from small pure functions.",
    code: `// Currying + pipe composition
const pipe = (...fns) => (x) => fns.reduce((v, fn) => fn(v), x);
const multiply = (factor) => (n) => n * factor;
const add = (amount) => (n) => n + amount;

const priceWithTax = pipe(multiply(1.1), add(5), Math.round);
console.log("Final price for $100:", priceWithTax(100));
`,
  },
  {
    id: "es-optional-nullish",
    title: "Optional Chaining & Nullish (??)",
    category: "Modern ES",
    summary: "Safely read deep nested fields without breaking on 0 or ''.",
    code: `// ?. and ?? vs ||
const profile = { settings: { volume: 0 } };
const city = profile.address?.city ?? "Unknown City";
console.log("City:", city);
console.warn("With || (buggy for 0):", profile.settings.volume || 50);
console.info("With ?? (preserves 0):", profile.settings.volume ?? 50);
`,
  },
  {
    id: "es-promise-combinators",
    title: "Promise.allSettled & Promise.race",
    category: "Modern ES",
    summary: "Run parallel async tasks without losing partial results.",
    code: `// Parallel tasks with allSettled
const fastOk = Promise.resolve("API A: 200 OK");
const failed = Promise.reject(new Error("API B: 503 Timeout"));
const slowOk = new Promise((r) => setTimeout(() => r("API C: 200 OK"), 80));

async function run() {
  const results = await Promise.allSettled([fastOk, failed, slowOk]);
  results.forEach((r, i) => console.log(\`Task \${i + 1}:\`, r.status, r.value ?? r.reason.message));
}
run();
`,
  },
  {
    id: "es-map-set-clone",
    title: "Map, Set & structuredClone",
    category: "Modern ES",
    summary: "Fast O(1) lookups, deduplication, and true deep cloning.",
    code: `// Deduplicate with Set + deep copy with structuredClone
const tags = ["js", "dom", "js", "es2023", "dom"];
console.log("Unique tags:", [...new Set(tags)]);

const original = { user: { name: "Ali", scores: [10, 20] } };
const copy = structuredClone(original);
copy.user.scores.push(99);
console.info("Original untouched:", original.user.scores);
console.log("Cloned copy:", copy.user.scores);
`,
  },
];

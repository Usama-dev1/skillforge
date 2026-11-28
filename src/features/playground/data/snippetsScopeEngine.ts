import type { PlaygroundSnippet } from "../types";

export const SCOPE_AND_ENGINE_SNIPPETS: PlaygroundSnippet[] = [
  {
    id: "scope-chain",
    title: "Lexical Scope & Scope Chain",
    category: "Scopes & IIFE",
    summary: "Inner functions look outward through global, function, and block scopes.",
    code: `const globalTag = "GLOBAL";
function outer() {
  const outerTag = "OUTER";
  function inner() {
    const innerTag = "INNER";
    console.log("Scope chain:", [innerTag, outerTag, globalTag].join(" -> "));
  }
  inner();
}
outer();`,
  },
  {
    id: "iife-pattern",
    title: "IIFE (Immediately Invoked Function)",
    category: "Scopes & IIFE",
    summary: "Run setup code once with isolated private variables.",
    code: `// IIFE keeps internal secrets off the global scope
const config = (() => {
  const secretSeed = 42;
  console.info("IIFE initializing module...");
  return { version: "1.0", token: \`sf-\${secretSeed * 2}\` };
})();
console.log("Exported config:", config);
console.warn("typeof secretSeed:", typeof secretSeed);`,
  },
  {
    id: "closures",
    title: "Closures & Private State",
    category: "Scopes & IIFE",
    summary: "Returned functions retain live access to their outer variables.",
    code: `function createCounter(start = 0) {
  let count = start;
  return { inc: () => ++count, dec: () => --count, value: () => count };
}
const counter = createCounter(5);
console.log("inc:", counter.inc(), "inc:", counter.inc());
console.info("Private value:", counter.value());`,
  },
  {
    id: "this-call-apply-bind",
    title: "this Binding (call, apply, bind)",
    category: "Scopes & IIFE",
    summary: "Control what 'this' points to across functions and callbacks.",
    code: `function greet(prefix, suffix) {
  return \`\${prefix} \${this.name}\${suffix}\`;
}
const dev = { name: "Usama" };
console.log("call:", greet.call(dev, "Hello,", "!"));
console.log("apply:", greet.apply(dev, ["Welcome,", " 🚀"]));
const bound = greet.bind(dev, "Hey,");
console.info("bind:", bound(" — ready to code?"));`,
  },
  {
    id: "call-stack",
    title: "Call Stack & Execution Context",
    category: "Event Loop",
    summary: "Trace LIFO (Last-In, First-Out) stack frames as functions call each other.",
    code: `function third() { console.info("  -> inside third() [top of stack]"); }
function second() {
  console.log(" -> push second()");
  third();
  console.log(" <- pop second()");
}
function first() {
  console.log("push first()");
  second();
  console.log("pop first()");
}
first();`,
  },
  {
    id: "browser-apis",
    title: "Browser APIs (Timers, URL, Crypto)",
    category: "Event Loop",
    summary: "Async timers and Web APIs run outside the JS Call Stack.",
    code: `const url = new URL("https://skillforge.dev/playground?track=js#console");
const bytes = crypto.getRandomValues(new Uint8Array(4));
console.log("URL parsed:", { host: url.host, track: url.searchParams.get("track") });
console.info("Crypto random bytes:", [...bytes]);
setTimeout(() => console.log("Web API timer callback returned to stack!"), 40);`,
  },
  {
    id: "microtask-queue",
    title: "Microtask Queue (Promises & queueMicrotask)",
    category: "Event Loop",
    summary: "Microtasks drain completely right after synchronous code finishes.",
    code: `console.log("1. Sync script");
queueMicrotask(() => console.info("2. queueMicrotask()"));
Promise.resolve().then(() => console.info("3. Promise.then()"));
console.log("1b. Still synchronous (runs before all microtasks)");`,
  },
  {
    id: "macrotask-queue",
    title: "Macrotask Queue (setTimeout & Timers)",
    category: "Event Loop",
    summary: "Macrotasks run one per Event Loop tick after microtasks clear.",
    code: `console.log("1. Sync start");
setTimeout(() => console.warn("3. Macrotask A (setTimeout 0ms)"), 0);
setTimeout(() => console.warn("4. Macrotask B (setTimeout 20ms)"), 20);
console.log("2. Sync end");`,
  },
  {
    id: "event-loop",
    title: "Full Event Loop (Sync -> Micro -> Macro)",
    category: "Event Loop",
    summary: "Watch Call Stack, Microtask Queue, and Macrotask Queue together.",
    code: `console.log("1. Call Stack (sync)");
setTimeout(() => console.warn("5. Macrotask Queue (setTimeout 0ms)"), 0);
Promise.resolve()
  .then(() => console.info("3. Microtask 1 (Promise.then)"))
  .then(() => console.info("4. Microtask 2 (chained .then)"));
console.log("2. Call Stack (sync end)");`,
  },
];

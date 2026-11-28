import type { PlaygroundSnippet } from "../types";

export const BROWSER_WORKERS_PERF_SNIPPETS: PlaygroundSnippet[] = [
  {
    id: "dom-manipulation",
    title: "DOM Creation & Querying",
    category: "DOM & APIs",
    summary: "Create elements, set attributes, and query the live sandbox DOM.",
    code: `// Build & query real DOM elements inside the sandbox
const list = document.createElement("ul");
["Learn DOM", "Master Events", "Ship Apps"].forEach((text, i) => {
  const li = document.createElement("li");
  li.dataset.index = String(i);
  li.textContent = text;
  list.appendChild(li);
});
document.body.appendChild(list);

const items = [...document.querySelectorAll("li")].map((el) => el.textContent);
console.log("Rendered DOM items:", items);
`,
  },
  {
    id: "dom-event-delegation",
    title: "Event Delegation Pattern",
    category: "DOM & APIs",
    summary: "Attach 1 listener on a parent instead of N listeners on children.",
    code: `// Single parent listener handling dynamically added buttons
const toolbar = document.createElement("div");
toolbar.innerHTML = '<button data-action="save">Save</button><button data-action="run">Run</button>';
document.body.appendChild(toolbar);

toolbar.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (btn) console.info("Delegated click action:", btn.dataset.action);
});
toolbar.querySelector('[data-action="save"]').click();
toolbar.querySelector('[data-action="run"]').click();
`,
  },
  {
    id: "abort-controller",
    title: "AbortController & Cancellation",
    category: "DOM & APIs",
    summary: "Cancel stale requests or timers cleanly with AbortSignal.",
    code: `// Cancel async work cleanly with AbortController
const controller = new AbortController();
controller.signal.addEventListener("abort", () => {
  console.warn("Request aborted! Reason:", controller.signal.reason);
});
setTimeout(() => controller.abort("User navigated away"), 50);
console.info("AbortSignal active:", !controller.signal.aborted);
`,
  },
  {
    id: "web-worker-blob",
    title: "Web Worker (Off-Thread Compute)",
    category: "Workers & Perf",
    summary: "Run heavy CPU math in a background thread via Blob Worker.",
    code: `// Inline Web Worker using Blob URL (keeps UI thread smooth)
const workerSrc = \`
  self.onmessage = (e) => {
    let sum = 0;
    for (let i = 1; i <= e.data; i++) sum += i;
    self.postMessage({ n: e.data, sum });
  };
\`;
try {
  const blob = new Blob([workerSrc], { type: "application/javascript" });
  const worker = new Worker(URL.createObjectURL(blob));
  worker.onmessage = (e) => {
    console.log("Worker result:", e.data);
    worker.terminate();
  };
  worker.postMessage(100000);
} catch (err) {
  console.warn("Worker blocked by sandbox policy:", err.message);
}
`,
  },
  {
    id: "message-channel",
    title: "MessageChannel Two-Way Ports",
    category: "Workers & Perf",
    summary: "Stream structured messages between two isolated ports.",
    code: `// MessageChannel (same messaging primitive used by Workers)
const channel = new MessageChannel();
channel.port1.onmessage = (e) => {
  console.info("Port 1 received:", e.data);
  channel.port1.postMessage({ reply: "Ack: " + e.data.task });
};
channel.port2.onmessage = (e) => console.log("Port 2 received:", e.data);
channel.port2.postMessage({ task: "resize-image", width: 800 });
`,
  },
  {
    id: "perf-memoization",
    title: "Memoization & Cache Hit Speedup",
    category: "Workers & Perf",
    summary: "Cache expensive pure function calls for instant repeat lookups.",
    code: `// Generic memoize helper + performance.now() timing
function memoize(fn) {
  const cache = new Map();
  return (arg) => {
    if (cache.has(arg)) return cache.get(arg);
    const result = fn(arg);
    cache.set(arg, result);
    return result;
  };
}
const slowSum = memoize((n) => {
  let s = 0;
  for (let i = 0; i < n; i++) s += i;
  return s;
});

const t1 = performance.now();
slowSum(2_000_000);
const coldMs = (performance.now() - t1).toFixed(2);
const t2 = performance.now();
slowSum(2_000_000);
const warmMs = (performance.now() - t2).toFixed(4);
console.log(\`Cold run: \${coldMs}ms | Cached hit: \${warmMs}ms\`);
`,
  },
  {
    id: "perf-debounce-bigo",
    title: "Debounce & O(n) Map Optimization",
    category: "Workers & Perf",
    summary: "Rate-limit rapid events and replace O(n^2) loops with a Map.",
    code: `// Debounce bursts + O(n) Two-Sum lookup
function debounce(fn, waitMs) {
  let timer;
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), waitMs); };
}
const onSearch = debounce((q) => console.info("Searching API for:", q), 60);
["r", "re", "rea", "react"].forEach(onSearch); // only "react" fires!

function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    if (seen.has(target - nums[i])) return [seen.get(target - nums[i]), i];
    seen.set(nums[i], i);
  }
}
console.log("O(n) Two-Sum [2,7,11,15] -> 9:", twoSum([2, 7, 11, 15], 9));
`,
  },
];

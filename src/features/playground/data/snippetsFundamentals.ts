import type { PlaygroundSnippet } from "../types";

export const FUNDAMENTALS_SNIPPETS: PlaygroundSnippet[] = [
  {
    id: "variables-scope",
    title: "Variables, let/const & Hoisting",
    category: "Basics",
    summary: "Compare let, const, block scope, and template literals.",
    code: `const appName = "SkillForge";
let score = 10;
{
  let score = 99; // block-scoped shadow
  console.info("Inside block:", score);
}
console.log(\`\${appName} outer score:\`, score);`,
  },
  {
    id: "types-coercion",
    title: "Data Types & Strict Equality",
    category: "Basics",
    summary: "Primitives, typeof checks, and why === beats ==.",
    code: `const values = [42, "42", true, null, undefined, Symbol("id")];
values.forEach((v) => console.log(String(v), "->", typeof v));
console.warn("Loose (42 == '42'):", 42 == "42");
console.info("Strict (42 === '42'):", 42 === "42");`,
  },
  {
    id: "string-manipulation",
    title: "String Manipulation & Methods",
    category: "Basics",
    summary: "trim, slice, split, replaceAll, includes, padStart & regex.",
    code: `const raw = "  hello, skillforge developers!  ";
const clean = raw.trim().replaceAll("skillforge", "SkillForge");
const words = clean.split(" ");
console.log("Cleaned:", clean);
console.info("Slice(0, 5):", clean.slice(0, 5), "| Includes 'dev':", clean.includes("dev"));
console.log("Words:", words, "| Padded ID:", "7".padStart(4, "0"));`,
  },
  {
    id: "loops-iteration",
    title: "Loops (for, while, for...of, for...in)",
    category: "Basics",
    summary: "Iterate arrays & objects cleanly with break and continue.",
    code: `const nums = [10, 20, 30, 40];
let total = 0;
for (const n of nums) {
  if (n === 20) continue; // skip 20
  total += n;
}
console.log("for...of sum (skipping 20):", total);
const user = { name: "Ada", level: 5 };
for (const key in user) console.info("for...in:", key, "=", user[key]);`,
  },
  {
    id: "functions-arrows",
    title: "Functions, Arrows & Defaults",
    category: "Basics",
    summary: "Arrow functions, default parameters, and rest arguments.",
    code: `const sumAll = (label = "Total", ...nums) => {
  const total = nums.reduce((a, b) => a + b, 0);
  return \`\${label}: \${total}\`;
};
console.log(sumAll("Points", 10, 25, 15));
console.log(sumAll(undefined, 3, 4));`,
  },
  {
    id: "array-methods",
    title: "Array Methods (slice, splice, find, some)",
    category: "Arrays & Objects",
    summary: "Search, check conditions, copy slices, and mutate safely.",
    code: `const tasks = ["HTML", "CSS", "JS", "DOM", "Node"];
console.log("slice(1, 3) (non-mutating):", tasks.slice(1, 3));
console.info("find length > 3:", tasks.find((t) => t.length > 3));
console.info("some === 'JS':", tasks.some((t) => t === "JS"), "| every string:", tasks.every((t) => typeof t === "string"));
const copy = [...tasks];
copy.splice(2, 1, "TypeScript");
console.log("After splice:", copy);`,
  },
  {
    id: "array-pipelines",
    title: "Array Pipelines (map, filter, reduce)",
    category: "Arrays & Objects",
    summary: "Transform and aggregate arrays declaratively without mutation.",
    code: `const lessons = [
  { title: "HTML", mins: 30, done: true },
  { title: "CSS Grid", mins: 45, done: true },
  { title: "Async JS", mins: 60, done: false },
];
const doneTitles = lessons.filter((l) => l.done).map((l) => l.title);
const totalMins = lessons.filter((l) => l.done).reduce((s, l) => s + l.mins, 0);
console.log("Completed:", doneTitles, "| Total mins:", totalMins);`,
  },
  {
    id: "object-methods",
    title: "Objects & Methods (keys, entries, freeze)",
    category: "Arrays & Objects",
    summary: "Inspect, merge, transform, and freeze objects.",
    code: `const course = { id: "js-1", title: "JavaScript", hours: 12 };
console.log("Keys:", Object.keys(course));
console.log("Entries:", Object.entries(course));
const merged = Object.assign({}, course, { level: "Beginner" });
const locked = Object.freeze({ role: "admin" });
console.info("Merged:", merged);
console.warn("Frozen?:", Object.isFrozen(locked));`,
  },
  {
    id: "destructuring-spread",
    title: "Destructuring, Spread & Rest",
    category: "Arrays & Objects",
    summary: "Unpack values cleanly and clone/merge arrays & objects.",
    code: `const [first, second, ...others] = ["React", "Next.js", "Node", "SQL"];
const profile = { name: "Sam", city: "Lahore", role: "Dev" };
const { name, ...restProfile } = profile;
const updated = { ...profile, role: "Senior Dev" };
console.log("Array:", { first, second, others });
console.info("Object:", { name, restProfile, updated });`,
  },
];

import type { PlaygroundSnippet } from "../types";

export const PLAYGROUND_SNIPPETS: PlaygroundSnippet[] = [
  {
    id: "basics",
    title: "Welcome & Basics",
    category: "Starter",
    code: `// Welcome to SkillForge JS Playground!
// Press Ctrl+Enter (or click Run) to execute your code.

const learner = "Developer";
const skills = ["HTML", "CSS", "JavaScript"];

console.log(\`Hello, \${learner}!\`);
console.info("Skills loaded:", skills);

const summary = skills.map((skill, i) => \`\${i + 1}. \${skill}\`);
console.log(summary.join("  |  "));
`,
  },
  {
    id: "arrays",
    title: "Array Pipelines",
    category: "Methods",
    code: `// Practice map, filter, and reduce
const courses = [
  { title: "HTML & CSS", minutes: 45, done: true },
  { title: "JavaScript", minutes: 90, done: true },
  { title: "DOM APIs", minutes: 60, done: false },
  { title: "Accessibility", minutes: 40, done: true },
];

const completed = courses.filter((c) => c.done);
const totalMinutes = completed.reduce((sum, c) => sum + c.minutes, 0);

console.log("Completed courses:", completed.map((c) => c.title));
console.info(\`Total study time: \${totalMinutes} minutes\`);
`,
  },
  {
    id: "objects",
    title: "Objects & Classes",
    category: "OOP",
    code: `// Practice ES6 Classes & Destructuring
class StudyTracker {
  constructor(goal = 3) {
    this.goal = goal;
    this.completed = [];
  }

  complete(task) {
    this.completed.push(task);
    return this;
  }

  status() {
    const pct = Math.min(100, Math.round((this.completed.length / this.goal) * 100));
    return { done: this.completed.length, goal: this.goal, progress: \`\${pct}%\` };
  }
}

const tracker = new StudyTracker(3).complete("Loops").complete("Closures");
console.log("Today's progress:", tracker.status());
`,
  },
  {
    id: "async",
    title: "Async & Promises",
    category: "Async",
    code: `// Practice async/await with simulated API calls
function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

async function loadLesson() {
  console.info("Fetching lesson...");
  const lesson = await delay(150, { id: "js-01", title: "Event Loop", xp: 50 });
  console.log("Loaded:", lesson);
}

loadLesson();
`,
  },
  {
    id: "algorithm",
    title: "Two-Sum Algorithm",
    category: "DSA",
    code: `// Classic O(n) Two-Sum using a Map
function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}

console.log("Indices for target 9:", twoSum([2, 7, 11, 15], 9));
console.log("Indices for target 6:", twoSum([3, 2, 4], 6));
`,
  },
];

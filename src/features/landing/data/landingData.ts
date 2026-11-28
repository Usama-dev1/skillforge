// Landing page data for the Learning Project homepage.
// Kept in one file so marketing copy, alumni profiles, and FAQ content
// can be edited without touching any component code.

export type HeroBullet = {
  id: string;
  text: string;
};

export type AlumniTestimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  imagePlaceholder: string;
};

export type CourseTrack = {
  id: string;
  title: string;
  slug: string;
  icon: string;
  summary: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const heroHeadline = "Learn to code — for free.";
export const heroSubtitle =
  "Build projects, earn skills, and learn at your own pace with workshops, labs, and quizzes.";
export const heroCtaLabel = "Get started (it's free)";
export const heroCtaHref = "/learn";

export const valueBullets: HeroBullet[] = [
  { id: "b1", text: "Learn by doing — build real projects, not just read theory." },
  { id: "b2", text: "Earn verified skills with workshops, labs, and quizzes." },
  { id: "b3", text: "100% free, forever — no hidden paywalls or subscription." },
];

export const companyLogos: string[] = [
  "Google",
  "Microsoft",
  "Amazon",
  "Meta",
  "Spotify",
  "IBM",
  "Netflix",
  "Airbnb",
];

export const alumniTestimonials: AlumniTestimonial[] = [
  {
    id: "t1",
    name: "Sarah L.",
    role: "Frontend Developer at Google",
    quote: "Learning Project gave me the confidence to land my first dev job in 6 months.",
    imagePlaceholder: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=faces",
  },
  {
    id: "t2",
    name: "Marcus T.",
    role: "Full-Stack Engineer at Stripe",
    quote: "The interactive labs taught me how to think like an engineer, not just copy code.",
    imagePlaceholder: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces",
  },
  {
    id: "t3",
    name: "Priya R.",
    role: "Data Scientist at Meta",
    quote: "I went from zero coding experience to a data science role using Learning Project's curriculum.",
    imagePlaceholder: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=faces",
  },
];

// These will be replaced by live data from content/curriculum/ in Phase 2.
export const courseTracks: CourseTrack[] = [
  {
    id: "responsive-web-design",
    title: "Responsive Web Design",
    slug: "responsive-web-design",
    icon: "laptop",
    summary: "Learn HTML and CSS by building responsive web pages step by step.",
  },
  {
    id: "javascript-algorithms",
    title: "JavaScript Algorithms and Data Structures",
    slug: "javascript-algorithms",
    icon: "code",
    summary: "Learn JavaScript fundamentals by writing functions, loops, and algorithms.",
  },
  {
    id: "css-layout-styling",
    title: "CSS Layout & Modern Styling",
    slug: "css-layout-styling",
    icon: "layout",
    summary: "Master the CSS Box Model, Flexbox alignment, and responsive Grid layouts.",
  },
  {
    id: "interactive-dom-apis",
    title: "Interactive DOM & Web APIs",
    slug: "interactive-dom-apis",
    icon: "zap",
    summary: "Query the DOM, attach event listeners, and build interactive UI widgets cleanly.",
  },
];

export const faqItems: FaqItem[] = [
  {
    id: "faq-1",
    question: "What is a Workshop?",
    answer: "A Workshop is a step-by-step guided build where you write real HTML, CSS, or JavaScript and see it run instantly in a sandboxed preview.",
  },
  {
    id: "faq-2",
    question: "What is a Lab?",
    answer: "A Lab is a hands-on project where you apply what you learned without step-by-step guidance — just requirements and tests to pass.",
  },
  {
    id: "faq-3",
    question: "What is a Quiz?",
    answer: "A Quiz is a multiple-choice assessment that tests your understanding of a concept. Answers are graded server-side with instant feedback.",
  },
  {
    id: "faq-4",
    question: "Is my progress saved?",
    answer: "Yes — sign up to sync your completed workshops, labs, and quizzes to your profile. Progress is stored securely and synced across devices.",
  },
  {
    id: "faq-5",
    question: "Are there certificates?",
    answer: "No — this app focuses on learning and skill-building. Certificates and claim buttons are intentionally excluded from the scope.",
  },
];
import Link from "next/link";

const curriculumLinks = [
  { href: "/learn", label: "Curriculum" },
  { href: "/learn#responsive-web-design", label: "Responsive Web Design" },
  { href: "/learn#javascript-algorithms", label: "JavaScript Algorithms" },
];

const accountLinks = [
  { href: "/profile", label: "Profile" },
  { href: "/settings", label: "Settings" },
  { href: "/login", label: "Sign in" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface-secondary">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <p className="text-lg font-black text-ink">Learning Project</p>
          <p className="mt-3 max-w-md text-sm text-ink-muted">
            Our mission: to help people learn to code for free. We accomplish this by creating
            interactive coding lessons, workshops, labs, and quizzes — all freely available.
          </p>
        </div>

        <nav aria-label="Curriculum links">
          <h2 className="text-sm font-bold uppercase tracking-wide text-ink">Curriculum</h2>
          <ul className="mt-3 space-y-2">
            {curriculumLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-ink-muted hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Account links">
          <h2 className="text-sm font-bold uppercase tracking-wide text-ink">Account</h2>
          <ul className="mt-3 space-y-2">
            {accountLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-ink-muted hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-line px-4 py-4 text-center text-xs text-ink-muted">
        Learning Project · Interactive Coding Curriculum
      </div>
    </footer>
  );
}

import Link from "next/link";
import { Code, Laptop } from "lucide-react";
import { getCurriculumTree } from "@/features/curriculum/services/markdownLoader";

const trackIcons: Record<string, typeof Laptop> = {
  laptop: Laptop,
  code: Code,
};

// WHY: Phase 2 serves homepage course tracks live from content/curriculum/ via
// the markdown loader instead of hardcoding them in landing data.
export function CourseTrackList() {
  const courses = getCurriculumTree();

  if (courses.length === 0) {
    return (
      <section className="fcc-section">
        <div className="fcc-container-narrow">
          <p className="text-center text-ink-muted">No courses are published yet.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="fcc-section">
      <div className="fcc-container-narrow">
        <header className="text-center mb-10">
          <h2 className="text-2xl font-black text-ink">
            Earn developer skills in our free curriculum:
          </h2>
        </header>

        <ul className="grid gap-4">
          {courses.map((course) => {
            const TrackIcon = trackIcons[course.icon] ?? Laptop;
            return (
              <li key={course.id}>
                <Link
                  href={`/learn#${course.slug}`}
                  className="fcc-card fcc-card-hover flex items-center gap-4 p-4 group"
                >
                  <TrackIcon
                    className="h-8 w-8 text-link group-hover:text-accent-blue transition-colors"
                    aria-hidden="true"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-ink group-hover:text-link transition-colors">
                      {course.title}
                    </h3>
                    <p className="mt-1 text-sm text-ink-muted">{course.summary}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="text-ink-muted group-hover:text-link transition-colors"
                  >
                    →
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
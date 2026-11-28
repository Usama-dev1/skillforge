import { alumniTestimonials } from "../data/landingData";

export function TestimonialsSection() {
  return (
    <section className="fcc-section bg-surface-secondary">
      <div className="fcc-container-narrow">
        <header className="text-center mb-10">
          <h2 className="text-2xl font-black text-ink">
            Here is what our alumni say about Learning Project:
          </h2>
        </header>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {alumniTestimonials.map((testimonial) => (
            <li
              key={testimonial.id}
              className="fcc-card p-6 flex flex-col items-center text-center"
            >
              <div
                className="w-20 h-20 rounded-full bg-surface-tertiary overflow-hidden"
                aria-hidden="true"
              >
                <img
                  src={testimonial.imagePlaceholder}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-4 flex flex-col items-center">
                <p className="font-bold text-ink">{testimonial.name}</p>
                <p className="text-sm text-ink-muted">{testimonial.role}</p>
              </div>
              <blockquote className="mt-4 text-sm text-ink-muted italic">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
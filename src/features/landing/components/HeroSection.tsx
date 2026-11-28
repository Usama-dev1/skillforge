import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";
import {
  companyLogos,
  heroCtaHref,
  heroCtaLabel,
  heroHeadline,
  heroSubtitle,
  valueBullets,
} from "../data/landingData";

export function HeroSection() {
  return (
    <section className="fcc-section text-center">
      <div className="fcc-container-narrow flex flex-col items-center gap-6">
        <h1 className="text-4xl font-black leading-tight text-ink sm:text-5xl lg:text-hero">
          {heroHeadline}
        </h1>
        <p className="max-w-2xl text-lg text-ink-muted">{heroSubtitle}</p>

        <ul className="flex flex-col gap-2 text-left text-ink-muted">
          {valueBullets.map((bullet) => (
            <li key={bullet.id} className="flex items-start gap-2">
              <span aria-hidden="true" className="mt-1 text-success">✓</span>
              <span>{bullet.text}</span>
            </li>
          ))}
        </ul>

        <Link href={heroCtaHref} className={buttonStyles("primary", "lg")}>
          {heroCtaLabel}
        </Link>

        <div className="mt-8 w-full border-t border-line pt-8">
          <p className="text-xs font-bold uppercase tracking-widest text-ink-muted">
            Trusted by developers at
          </p>
          <ul className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {companyLogos.map((logo) => (
              <li key={logo} className="text-sm font-bold text-ink-muted opacity-80">
                {logo}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
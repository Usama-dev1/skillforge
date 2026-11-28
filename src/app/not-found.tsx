import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-link">404</p>
      <h1 className="text-3xl font-black text-ink">We couldn&apos;t find that page</h1>
      <p className="text-ink-muted">The link may be broken, or the page may have moved.</p>
      <Link href="/" className={buttonStyles("primary", "md")}>
        Back to home
      </Link>
    </section>
  );
}

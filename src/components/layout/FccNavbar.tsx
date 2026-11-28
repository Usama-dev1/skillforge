import Link from "next/link";
import { MobileNav } from "./MobileNav";
import { NavMenu } from "./NavMenu";
import { NavSearch } from "./NavSearch";
import { NavUserMenu } from "./NavUserMenu";
import { ThemeToggle } from "./ThemeToggle";

export function FccNavbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface">
      <div className="mx-auto grid h-14 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-4">
        <div className="flex items-center gap-2">
          <MobileNav />
          <NavSearch />
        </div>

        <Link
          href="/"
          className="justify-self-center whitespace-nowrap text-lg font-black tracking-tight text-ink"
        >
          SkillForge
        </Link>

        <div className="flex items-center justify-end gap-2">
          <Link
            href="/playground"
            className="hidden items-center gap-1.5 rounded-lg border border-line bg-surface-secondary px-2.5 py-1.5 text-xs font-bold text-ink transition hover:border-gold hover:text-gold md:inline-flex"
          >
            <span className="rounded bg-warning/15 px-1 font-mono text-[10px] font-black text-warning">JS</span>
            Playground
          </Link>
          <ThemeToggle />
          <NavMenu />
          <NavUserMenu />
        </div>
      </div>
    </header>
  );
}

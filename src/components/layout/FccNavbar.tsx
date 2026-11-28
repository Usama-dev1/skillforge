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
          Learning Project
        </Link>

        <div className="flex items-center justify-end gap-2">
          <ThemeToggle />
          <NavMenu />
          <NavUserMenu />
        </div>
      </div>
    </header>
  );
}

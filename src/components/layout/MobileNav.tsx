"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useUiStore } from "@/store/uiStore";

const mobileLinks = [
  { href: "/learn", label: "Curriculum" },
  { href: "/playground", label: "JS Playground" },
  { href: "/tracker", label: "Tracker" },
  { href: "/profile", label: "Profile" },
  { href: "/settings", label: "Settings" },
  { href: "/login", label: "Sign in" },
];

export function MobileNav() {
  const mobileMenuOpen = useUiStore((state) => state.mobileMenuOpen);
  const setMobileMenuOpen = useUiStore((state) => state.setMobileMenuOpen);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={mobileMenuOpen}
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="rounded p-2 text-ink hover:bg-surface-tertiary focus-visible:outline-2 focus-visible:outline-link"
      >
        {mobileMenuOpen ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {mobileMenuOpen ? (
        <nav
          aria-label="Mobile menu"
          className="absolute left-0 right-0 top-full z-50 border-b border-line bg-surface-secondary p-2 shadow-lg"
        >
          {mobileLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded px-3 py-2 text-sm font-bold text-ink hover:bg-surface-tertiary focus-visible:outline-2 focus-visible:outline-link"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </div>
  );
}

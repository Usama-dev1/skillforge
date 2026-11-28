"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useUiStore } from "@/store/uiStore";

const menuLinks = [
  { href: "/learn", label: "Curriculum" },
  { href: "/playground", label: "JS Playground" },
  { href: "/tracker", label: "Tracker" },
  { href: "/profile", label: "Profile" },
  { href: "/settings", label: "Settings" },
];

export function NavMenu() {
  const menuOpen = useUiStore((state) => state.menuOpen);
  const setMenuOpen = useUiStore((state) => state.setMenuOpen);
  const containerRef = useRef<HTMLDivElement>(null);

  // WHY: close on outside click and Escape so the dropdown never traps focus or
  // stays open behind another page element.
  useEffect(() => {
    if (!menuOpen) return;

    function handlePointerDown(event: MouseEvent) {
      const target = event.target as Node;
      if (containerRef.current && !containerRef.current.contains(target)) setMenuOpen(false);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, setMenuOpen]);

  return (
    <div ref={containerRef} className="relative hidden md:block">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
        className="inline-flex items-center gap-1.5 rounded px-2 py-1.5 text-sm font-bold text-ink hover:bg-surface-tertiary focus-visible:outline-2 focus-visible:outline-link"
      >
        <Menu className="h-4 w-4" aria-hidden="true" />
        Menu
      </button>

      {menuOpen ? (
        <div
          role="menu"
          aria-label="Main menu"
          className="absolute right-0 z-50 mt-2 w-48 rounded border border-line bg-surface-secondary p-1 shadow-lg"
        >
          {menuLinks.map((link) => (
            <Link
              key={link.href}
              role="menuitem"
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded px-3 py-2 text-sm text-ink hover:bg-surface-tertiary focus-visible:outline-2 focus-visible:outline-link"
            >
              {link.label}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

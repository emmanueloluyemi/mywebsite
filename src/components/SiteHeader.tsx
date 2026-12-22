"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/inspiration", label: "Inspiration" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-navy text-paper border-b border-line-dark">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-orange focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
        <Link
          href="/"
          className="group flex items-center gap-3 text-paper focus-visible:outline-orange"
          aria-label="DIGIT STUDIO Home"
        >
          <span
            className="inline-block h-2.5 w-2.5 rounded-full bg-orange transition-transform duration-200 group-hover:scale-110"
            aria-hidden="true"
          />
          <span className="font-display text-lg font-medium tracking-tight sm:text-xl">
            DIGIT STUDIO
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:gap-8 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-medium transition-colors duration-200 ${
                  active
                    ? "text-orange"
                    : "text-paper/80 hover:text-paper"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-orange"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="rounded-full bg-orange px-5 py-2.5 text-sm font-semibold text-navy transition-colors duration-200 hover:bg-paper"
          >
            Contact
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-paper/25 text-paper transition-colors hover:border-orange hover:text-orange md:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-line-dark bg-navy px-6 py-6 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-line-dark">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block py-4 font-display text-2xl transition-colors ${
                      active ? "text-orange" : "text-paper hover:text-orange"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="pt-6">
            <Link href="/contact" className="pill-btn pill-btn-primary w-full">
              Contact
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

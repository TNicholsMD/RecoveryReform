import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Logo } from "./logo";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Who We Are", to: "/who-we-are" },
  { label: "Contact", to: "/contact" },
  { label: "Donate", to: "/donate" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Logo variant="dark" />

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-navy"
              activeProps={{ className: "text-navy" }}
            >
              {item.label}
            </Link>
          ))}
          <a
            href="mailto:recoveryreformpodcast@gmail.com"
            className="inline-flex items-center justify-center rounded-full border border-navy/20 px-5 py-2.5 text-sm font-semibold text-navy transition-all hover:bg-sand"
          >
            Get Support
          </a>
          <Link
            to="/donate"
            className="inline-flex items-center justify-center rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-navy-deep hover:shadow-lg hover:shadow-navy/20"
          >
            Donate
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-navy md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? (
              <path d="M18 6 6 18M6 6l12 12" />
            ) : (
              <>
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-navy/10 bg-background md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-md px-3 py-3 text-base font-medium text-foreground/80 transition-colors hover:bg-sand hover:text-navy"
                activeProps={{ className: "text-navy bg-sand" }}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="mailto:recoveryreformpodcast@gmail.com"
              className="inline-flex items-center justify-center rounded-full border border-navy/20 px-5 py-3 text-sm font-semibold text-navy"
              onClick={() => setOpen(false)}
            >
              Get Support
            </a>
            <Link
              to="/donate"
              className="inline-flex items-center justify-center rounded-full bg-navy px-5 py-3 text-sm font-semibold text-primary-foreground"
              onClick={() => setOpen(false)}
            >
              Donate
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

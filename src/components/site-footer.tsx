import { Link } from "@tanstack/react-router";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-white/80">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="[&_span]:text-white">
              <Logo variant="light" />
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
              A peer support community built on harm reduction, lived experience,
              and evidence-based care — meeting you exactly where you are.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link to="/" className="text-white/70 transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/who-we-are" className="text-white/70 transition-colors hover:text-white">
                  Who We Are
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/70 transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/donate" className="text-white/70 transition-colors hover:text-white">
                  Donate
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Our Promise
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              No judgement. No requirements. Just people who understand,
              meeting you where you are.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Recovery Reform. A registered non-profit.
          </p>
          <p className="italic">Recovery looks different here.</p>
        </div>
      </div>
    </footer>
  );
}

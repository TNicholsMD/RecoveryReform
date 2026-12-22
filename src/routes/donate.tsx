import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: "Donate — Recovery Reform" },
      {
        name: "description",
        content:
          "Support Recovery Reform, a registered non-profit peer support community. Secure online giving is coming soon — be notified when it launches, or reach out about other ways to give.",
      },
      { property: "og:title", content: "Donate — Recovery Reform" },
      {
        property: "og:description",
        content:
          "Support a non-profit peer support community built on harm reduction, lived experience, and evidence-based care.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DonatePage,
});

const presets = [25, 50, 100, 250] as const;

const impact = [
  {
    amount: "$25",
    title: "Connects one person",
    body: "Covers a one-on-one peer support session for someone reaching out for the first time.",
  },
  {
    amount: "$100",
    title: "Sustains a mentor",
    body: "Keeps a peer mentor available for a month of steady, judgement-free guidance.",
  },
  {
    amount: "$250",
    title: "Expands harm reduction",
    body: "Stocks harm reduction supplies and resources that meet people where they are today.",
  },
] as const;

function DonatePage() {
  const [amount, setAmount] = useState<number>(50);
  const [custom, setCustom] = useState<string>("");
  const [recurring, setRecurring] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  const gift = custom ? Number(custom) || 0 : amount;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div>
      {/* Hero */}
      <section className="hero-gradient relative overflow-hidden text-white">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white/80">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
            </span>
            Coming soon
          </span>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Secure online giving is on the way.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
            Recovery Reform is a registered non-profit. We're putting the
            finishing touches on secure, tax-deductible online giving. Share
            your email and we'll let you the moment it goes live — or reach out
            about giving today by mail or other arrangement.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#notify"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-white/90"
            >
              Notify me when giving launches
            </a>
            <a
              href="mailto:recoveryreformpodcast@gmail.com"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Give another way
            </a>
          </div>
        </div>
      </section>

      {/* Notify form + impact */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
            <div id="notify">
              {submitted ? (
                <div className="rounded-2xl border border-navy/10 bg-card p-8 shadow-sm sm:p-10">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-soft text-navy">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </div>
                  <h2 className="mt-6 font-display text-3xl font-bold text-navy">
                    You're on the list.
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-foreground/80">
                    We'll email{" "}
                    <strong className="text-navy">{email || "you"}</strong> the
                    moment secure online giving goes live. Thank you for
                    standing with this community.
                  </p>
                  <Link
                    to="/"
                    className="mt-8 inline-flex items-center justify-center rounded-full bg-navy px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-navy-deep"
                  >
                    Back to home
                  </Link>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl border border-navy/10 bg-card p-8 shadow-sm sm:p-10"
                >
                  <h2 className="font-display text-2xl font-bold text-navy">
                    Be notified when giving launches
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                    Tell us the gift you have in mind — we'll reach out as soon
                    as secure giving is live.
                  </p>

                  <div className="mt-7">
                    <div className="inline-flex rounded-full border border-navy/15 bg-sand p-1">
                      <button
                        type="button"
                        onClick={() => setRecurring(false)}
                        className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                          !recurring
                            ? "bg-navy text-primary-foreground"
                            : "text-foreground/70 hover:text-navy"
                        }`}
                      >
                        One-time
                      </button>
                      <button
                        type="button"
                        onClick={() => setRecurring(true)}
                        className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                          recurring
                            ? "bg-navy text-primary-foreground"
                            : "text-foreground/70 hover:text-navy"
                        }`}
                      >
                        Monthly
                      </button>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {presets.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => {
                          setAmount(p);
                          setCustom("");
                        }}
                        className={`rounded-xl border px-4 py-3 text-base font-semibold transition-colors ${
                          !custom && amount === p
                            ? "border-navy bg-navy text-primary-foreground"
                            : "border-navy/15 bg-background text-navy hover:border-navy/40"
                        }`}
                      >
                        ${p}
                      </button>
                    ))}
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="custom"
                      className="text-sm font-medium text-foreground/80"
                    >
                      Or enter a custom amount
                    </label>
                    <div className="relative mt-2">
                      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base font-semibold text-foreground/50">
                        $
                      </span>
                      <input
                        id="custom"
                        type="number"
                        min={1}
                        step={1}
                        inputMode="numeric"
                        value={custom}
                        onChange={(e) => setCustom(e.target.value)}
                        placeholder="Other amount"
                        className="w-full rounded-xl border border-navy/15 bg-background py-3 pl-9 pr-4 text-base text-navy placeholder:text-foreground/40 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30"
                      />
                    </div>
                  </div>

                  <div className="mt-8">
                    <label
                      htmlFor="email"
                      className="text-sm font-medium text-foreground/80"
                    >
                      Email address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-xl border border-navy/15 bg-background px-4 py-3 text-base text-navy placeholder:text-foreground/40 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={!email}
                    className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-navy px-6 py-4 text-base font-semibold text-primary-foreground transition-all hover:bg-navy-deep hover:shadow-lg hover:shadow-navy/20 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Notify me when giving launches
                  </button>
                  <p className="mt-4 text-center text-xs leading-relaxed text-foreground/55">
                    No payment is collected now. We'll only email you about the
                    launch of online giving.
                  </p>
                </form>
              )}
            </div>

            <aside className="lg:pt-2">
              <p className="text-sm font-semibold uppercase tracking-widest text-teal">
                Your impact
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold text-navy">
                Where your gift will go
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/75">
                As a non-profit, every dollar goes straight to the people and
                programs doing the work — not to overhead.
              </p>

              <div className="mt-8 space-y-4">
                {impact.map((i) => (
                  <div
                    key={i.amount}
                    className="flex gap-4 rounded-2xl border border-navy/10 bg-card p-6"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-white">
                      <span className="font-display text-sm font-bold">
                        {i.amount}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-navy">
                        {i.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-foreground/75">
                        {i.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl bg-teal-soft p-6">
                <h3 className="font-display text-base font-bold text-navy">
                  Want to give today?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy">
                  Mail a check, arrange a matching gift, or coordinate a stock
                  transfer — reach out and we'll make it easy.
                </p>
                <a
                  href="mailto:recoveryreformpodcast@gmail.com"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-teal"
                >
                  Contact us
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="hero-gradient text-white">
        <div className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-8">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Together, we meet people where they are.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/80">
            Your support makes a community possible. Thank you for being part
            of it.
          </p>
        </div>
      </section>
    </div>
  );
}

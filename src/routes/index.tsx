import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import heroAsset from "@/assets/hero-light.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Recovery Reform — Peer Support That Meets You Where You Are" },
      {
        name: "description",
        content:
          "Recovery Reform is a non-profit peer support community built on harm reduction, lived experience, and evidence-based addiction medicine care.",
      },
      {
        property: "og:title",
        content: "Recovery Reform — Peer Support That Meets You Where You Are",
      },
      {
        property: "og:description",
        content:
          "A non-profit peer support community built on harm reduction, lived experience, and evidence-based care.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const approach = [
  {
    title: "Peer Support",
    body: "Support led by people with lived experience — those who understand the road because they've walked it themselves.",
  },
  {
    title: "Harm Reduction",
    body: "We meet people where they are and focus on reducing risk and suffering today, not on demanding a single right path.",
  },
  {
    title: "Coaching & Mentorship",
    body: "Steady, human guidance that helps people navigate their own goals, at their own pace, without judgement.",
  },
  {
    title: "Evidence-Based Care",
    body: "Modern addiction medicine, including medication-assisted treatment, guided by a board certified physician.",
  },
] as const;

const values = [
  {
    title: "No judgement",
    body: "Whoever you are and wherever you are, you are welcome here — no prerequisites, no checklists.",
  },
  {
    title: "Lived experience",
    body: "The people supporting you have been there. That shared understanding changes everything.",
  },
  {
    title: "Many paths",
    body: "Recovery is not one-size-fits-all. We honor whatever honest path forward works for you.",
  },
  {
    title: "Sound medicine",
    body: "When clinical care is part of the picture, it's grounded in current, compassionate science.",
  },
] as const;

function Index() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-gradient relative overflow-hidden text-white">
        <img
          src={heroAsset.url}
          alt=""
          aria-hidden="true"
          width={1600}
          height={1008}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-navy-deep/30" />
        <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
          <p className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white/80">
            Non-profit · Peer support community
          </p>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.04] tracking-tight sm:text-6xl">
            Recovery looks different here.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            A peer support community built on harm reduction, lived
            experience, and evidence-based care — meeting you exactly where you
            are.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/who-we-are"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-white/90"
            >
              Who We Are
            </Link>
            <a
              href="mailto:hello@recoveryreform.org"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Get Support
            </a>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-8 sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal">
            Our Mission
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl">
            We believe recovery works best when lived experience and
            evidence-based care meet as equals.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-foreground/75">
            Founded by a peer support specialist and an addiction medicine
            physician, Recovery Reform exists for the people the old model left
            behind — those told there is only one path, and that if it
            doesn't fit, the problem is them.
          </p>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-teal">
              What We Do
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold text-navy sm:text-4xl">
              Support that holds the whole picture
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground/70">
              Four pillars hold up everything we offer — together they balance
              the human and the clinical.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {approach.map((a) => (
              <div
                key={a.title}
                className="rounded-2xl border border-navy/10 bg-card p-8 transition-shadow hover:shadow-md hover:shadow-navy/5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white">
                  <span className="font-display text-lg font-bold">
                    {approach.indexOf(a) + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-navy">
                  {a.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-foreground/75">
                  {a.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-teal">
              What We Believe
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold text-navy sm:text-4xl">
              The principles we don't compromise on
            </h2>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-navy/10 bg-navy/10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="bg-card p-8">
                <h3 className="font-display text-lg font-bold text-navy">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/75">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founders highlight */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-teal">
                Who We Are
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold text-navy sm:text-4xl">
                Founded by people who've been there
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-foreground/75">
                Recovery Reform was founded by McCauley Sexton, a peer support
                specialist and harm reduction expert, and Taylor Nichols, MD
                MS, a board certified addiction medicine physician — two
                people who believe recovery works best when lived experience
                and evidence-based care meet as equals.
              </p>
              <Link
                to="/who-we-are"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-teal"
              >
                Meet the team
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { name: "McCauley Sexton", role: "Executive Director", initials: "MS" },
                { name: "Taylor Nichols, MD MS", role: "Medical Director", initials: "TN" },
              ].map((f) => (
                <div
                  key={f.name}
                  className="rounded-2xl border border-navy/10 bg-card p-7 text-center"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-navy text-lg font-bold text-white">
                    {f.initials}
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-navy">
                    {f.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-teal">{f.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="hero-gradient text-white">
        <div className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-8">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            You don't have to do this alone.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/80">
            Reach out, ask questions, and find your place in a community that
            meets you where you are.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:hello@recoveryreform.org"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-white/90"
            >
              Contact us
            </a>
            <Link
              to="/who-we-are"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Learn about us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

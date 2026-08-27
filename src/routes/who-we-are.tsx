import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/who-we-are")({
  head: () => ({
    meta: [
      { title: "Who We Are — Recovery Reform" },
      {
        name: "description",
        content:
          "Recovery Reform is a non-profit peer support community founded by McCauley Sexton, Executive Director, and Taylor Nichols, MD MS, Medical Director.",
      },
      { property: "og:title", content: "Who We Are — Recovery Reform" },
      {
        property: "og:description",
        content:
          "A non-profit peer support community founded by people with lived experience and evidence-based medical care.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WhoWeArePage,
});

const founders = [
  {
    name: "McCauley Sexton",
    role: "Executive Director",
    tags: ["Peer Support Specialist", "Coach", "Mentor", "Harm Reduction Expert"],
    initials: "MS",
    bio: [
      "McCauley Sexton is a peer support specialist, coach, mentor, and harm reduction expert who founded Recovery Reform to build the kind of community he wished existed on his own path.",
      "As Executive Director, McCauley leads with lived experience — the conviction that recovery is not one-size-fits-all and that people deserve support without judgement, without prerequisites, and without being told there is only one right way forward.",
      "His approach centers harm reduction: meet people where they are, reduce the risks and harms they face today, and walk alongside them at whatever pace makes sense for their life. Mentorship and coaching are the connective tissue — practical, human, and steady.",
    ],
  },
  {
    name: "Taylor Nichols, MD MS",
    role: "Medical Director",
    tags: ["Board Certified Addiction Medicine", "Physician", "Evidence-Based Care"],
    initials: "TN",
    bio: [
      "Taylor Nichols, MD MS is a board certified addiction medicine physician and the Medical Director of Recovery Reform. He brings evidence-based medical care to a community too often shaped by stigma instead of science.",
      "Dr. Nichols ensures that the support Recovery Reform offers rests on sound medicine — from medication-assisted treatment to the full spectrum of modern, compassionate addiction care — while honoring that clinical tools only work when paired with trust and human connection.",
      "His role bridges the medical and the personal: helping peers understand their options, demystifying treatment, and advocating for care that treats the whole person, not just a diagnosis.",
    ],
  },
] as const;

function WhoWeArePage() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-gradient relative overflow-hidden text-white">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
          <p className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white/80">
            Who We Are
          </p>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Founded by people who've been there.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
            Recovery Reform was founded by a peer support specialist and an
            addiction medicine physician — two people who believe recovery
            works best when lived experience and evidence-based care meet as
            equals.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-cream">
        <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal">
            Our Story
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl">
            We started Recovery Reform because the old way leaves too many
            people behind.
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-foreground/80">
            <p>
              Too many people are told there is only one path to recovery — and
              that if it doesn't work for them, the problem is them. We
              disagree. Recovery is personal, and the support around it should
              be too.
            </p>
            <p>
              Recovery Reform is a non-profit peer support community built on
              harm reduction, lived experience, and modern addiction medicine.
              We meet people where they are, without judgement, without
              requirements, and without demanding they fit a mold.
            </p>
            <p>
              That only works because of who leads it: a peer support
              specialist who understands the road firsthand, and a physician
              who makes sure the care we point to is sound. Together, they hold
              the balance that defines us.
            </p>
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-teal">
              Leadership
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold text-navy sm:text-4xl">
              The people behind Recovery Reform
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground/70">
              Two founders, two perspectives, one shared commitment to meeting
              people where they are.
            </p>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {founders.map((f) => (
              <article
                key={f.name}
                className="flex flex-col rounded-2xl border border-navy/10 bg-card p-8 shadow-sm sm:p-10"
              >
                <div className="flex items-center gap-5">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-navy text-2xl font-bold text-white">
                    {f.initials}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-navy">
                      {f.name}
                    </h3>
                    <p className="mt-1 font-medium text-teal">{f.role}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {f.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-teal-soft px-3 py-1 text-xs font-medium text-navy"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-7 space-y-4 text-base leading-relaxed text-foreground/80">
                  {f.bio.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="hero-gradient text-white">
        <div className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-8">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            You don't have to do this alone.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/80">
            Recovery Reform exists to walk alongside people wherever they are
            on their journey. Reach out, ask questions, and find your place
            here.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:hello@recoveryreform.org"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-white/90"
            >
              Contact us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

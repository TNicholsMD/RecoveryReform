import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Recovery Reform" },
      {
        name: "description",
        content:
          "Reach Recovery Reform — send a message, find our office hours and location, and connect with peer support, harm reduction, and evidence-based care.",
      },
      { property: "og:title", content: "Contact — Recovery Reform" },
      {
        property: "og:description",
        content:
          "Send a message to Recovery Reform and find our office hours and location.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

type Status = "idle" | "sending" | "sent" | "error";

function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      subject: String(data.get("subject") || "").trim(),
      message: String(data.get("message") || "").trim(),
      // honeypot: must stay empty
      company: String(data.get("company") || "").trim(),
    };

    try {
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong. Please try again.");
      }
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <div>
      {/* Hero */}
      <section className="hero-gradient relative overflow-hidden text-white">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
          <p className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white/80">
            Contact
          </p>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Reach out. We meet you where you are.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
            Have a question, want to connect with peer support, or ready to
            talk? Send us a message and we'll get back to you.
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
            {/* Form */}
            <div>
              {status === "sent" ? (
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
                    Message sent.
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-foreground/80">
                    Thank you for reaching out. We read every message and will
                    get back to you as soon as we can.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-8 inline-flex items-center justify-center rounded-full bg-navy px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-navy-deep"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl border border-navy/10 bg-card p-8 shadow-sm sm:p-10"
                >
                  <h2 className="font-display text-2xl font-bold text-navy">
                    Send us a message
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                    We'll reply by email — usually within a couple of business
                    days.
                  </p>

                  <div className="mt-7 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="text-sm font-medium text-foreground/80">
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        maxLength={100}
                        className="mt-2 w-full rounded-xl border border-navy/15 bg-background px-4 py-3 text-base text-navy focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="text-sm font-medium text-foreground/80">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        maxLength={255}
                        className="mt-2 w-full rounded-xl border border-navy/15 bg-background px-4 py-3 text-base text-navy focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label htmlFor="subject" className="text-sm font-medium text-foreground/80">
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      maxLength={150}
                      className="mt-2 w-full rounded-xl border border-navy/15 bg-background px-4 py-3 text-base text-navy focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30"
                    />
                  </div>

                  <div className="mt-4">
                    <label htmlFor="message" className="text-sm font-medium text-foreground/80">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      maxLength={2000}
                      rows={5}
                      className="mt-2 w-full rounded-xl border border-navy/15 bg-background px-4 py-3 text-base text-navy focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30"
                    />
                  </div>

                  {/* Honeypot — hidden from humans, catches bots */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="company">Company</label>
                    <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
                  </div>

                  {status === "error" && (
                    <p className="mt-4 rounded-xl bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-navy px-6 py-4 text-base font-semibold text-primary-foreground transition-all hover:bg-navy-deep hover:shadow-lg hover:shadow-navy/20 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending…" : "Send message"}
                  </button>
                </form>
              )}
            </div>

            {/* Details */}
            <aside className="lg:pt-2">
              <p className="text-sm font-semibold uppercase tracking-widest text-teal">
                Reach us
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold text-navy">
                Office hours & location
              </h2>

              <div className="mt-8 space-y-5">
                <div className="rounded-2xl border border-navy/10 bg-card p-6">
                  <div className="flex items-center gap-3 text-navy">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>
                    <h3 className="font-display text-base font-bold text-navy">
                      Office hours
                    </h3>
                  </div>
                  <dl className="mt-4 space-y-2 text-sm text-foreground/80">
                    <div className="flex justify-between">
                      <dt>Monday – Friday</dt>
                      <dd className="font-medium text-navy">9:00 AM – 5:00 PM (PT)</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Saturday – Sunday</dt>
                      <dd className="font-medium text-navy">Closed</dd>
                    </div>
                  </dl>
                  <p className="mt-4 text-xs italic text-foreground/55">
                    Hours and location are placeholders for now — update them in
                    one place on this page.
                  </p>
                </div>

                <div className="rounded-2xl border border-navy/10 bg-card p-6">
                  <div className="flex items-center gap-3 text-navy">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <h3 className="font-display text-base font-bold text-navy">
                      Location
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                    123 Main Street, Suite 100<br />
                    City, ST 00000<br />
                    United States
                  </p>
                  <p className="mt-3 text-xs italic text-foreground/55">
                    Replace this address with your real location when ready.
                  </p>
                </div>

                <div className="rounded-2xl bg-teal-soft p-6">
                  <h3 className="font-display text-base font-bold text-navy">
                    Prefer email?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy">
                    Write to us directly and we'll respond as soon as we can.
                  </p>
                  <a
                    href="mailto:recoveryreformpodcast@gmail.com"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-teal"
                  >
                    recoveryreformpodcast@gmail.com
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("A valid email is required").max(255),
  subject: z.string().trim().min(1, "Subject is required").max(150),
  message: z.string().trim().min(1, "Message is required").max(2000),
  // honeypot — must be empty
  company: z.string().max(0, "Spam detected").optional().default(""),
});

export const Route = createFileRoute("/api/public/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let payload: unknown;
        try {
          payload = await request.json();
        } catch {
          return Response.json({ error: "Invalid request body." }, { status: 400 });
        }

        const parsed = contactSchema.safeParse(payload);
        if (!parsed.success) {
          return Response.json(
            { error: parsed.error.issues[0]?.message ?? "Invalid input." },
            { status: 400 }
          );
        }
        const { name, email, subject, message } = parsed.data;

        const apiKey = process.env["RESEND_API_KEY"];
        const toInbox =
          process.env["CONTACT_INBOX"] || "hello@recoveryreform.org";
        const fromAddress =
          process.env["RESEND_FROM"] || "Recovery Reform <onboarding@resend.dev>";

        if (!apiKey) {
          // No Resend key configured yet — surface a clear message.
          console.error("Contact form: RESEND_API_KEY is not configured.");
          return Response.json(
            {
              error:
                "Email delivery is not configured yet. Please email hello@recoveryreform.org directly while we finish setup.",
            },
            { status: 503 }
          );
        }

        const html = [
          `<div style="font-family:Inter, Arial, sans-serif; color:#08243C; max-width:560px; margin:0 auto;">`,
          `<h2 style="font-family:'Space Grotesk', Arial, sans-serif; margin:0 0 16px;">New message from ${escapeHtml(name)}</h2>`,
          `<p style="margin:0 0 8px;"><strong>From:</strong> ${escapeHtml(name)} <${escapeHtml(email)}></p>`,
          `<p style="margin:0 0 8px;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>`,
          `<hr style="border:none; border-top:1px solid #e5e7eb; margin:16px 0;" />`,
          `<p style="white-space:pre-wrap; line-height:1.6; margin:0;">${escapeHtml(message)}</p>`,
          `</div>`,
        ].join("");

        try {
          const res = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from: fromAddress,
              to: [toInbox],
              reply_to: email,
              subject: `[Recovery Reform contact] ${subject}`,
              html,
            }),
          });

          if (!res.ok) {
            const errorBody = await res.text();
            console.error(
              `Resend request failed [${res.status}]: ${errorBody}`
            );
            return Response.json(
              { error: "We couldn't send your message right now. Please try again later." },
              { status: 502 }
            );
          }
        } catch (err) {
          console.error("Contact form email send failed:", err);
          return Response.json(
            { error: "We couldn't send your message right now. Please try again later." },
            { status: 502 }
          );
        }

        return Response.json({ ok: true });
      },
    },
  },
});

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&")
    .replace(/</g, "<")
    .replace(/>/g, ">")
    .replace(/"/g, """)
    .replace(/'/g, "&#39;");
}

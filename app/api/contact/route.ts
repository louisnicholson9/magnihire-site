import { NextResponse } from "next/server";
import { Resend } from "resend";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_FIELD = 500;
const MAX_MESSAGE = 5000;

type Payload = {
  type?: string;
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  message?: string;
  /** Honeypot — real users never fill this. */
  website?: string;
};

export async function POST(request: Request) {
  let payload: Payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const type = payload.type === "candidate" ? "candidate" : "employer";
  const name = (payload.name ?? "").trim().slice(0, MAX_FIELD);
  const email = (payload.email ?? "").trim().slice(0, MAX_FIELD);
  const company = (payload.company ?? "").trim().slice(0, MAX_FIELD);
  const phone = (payload.phone ?? "").trim().slice(0, MAX_FIELD);
  const message = (payload.message ?? "").trim().slice(0, MAX_MESSAGE);
  const isEmp = type === "employer";

  // Honeypot tripped: pretend success, send nothing.
  if (payload.website) {
    return NextResponse.json({ ok: true });
  }

  const missing: string[] = [];
  if (!name) missing.push("name");
  if (!EMAIL_RE.test(email)) missing.push("a valid email");
  if (isEmp && !company) missing.push("company");
  if (!message) missing.push("a message");
  if (missing.length) {
    return NextResponse.json(
      { error: "Please provide " + missing.join(", ") + "." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set — contact form cannot send.");
    return NextResponse.json(
      {
        error:
          "The contact form is temporarily unavailable — please email louis@magnihire.com directly.",
      },
      { status: 500 }
    );
  }

  const subject = isEmp
    ? `Hiring Inquiry — ${company}`
    : `Career Conversation — ${name}`;

  const body = [
    `I am a: ${isEmp ? "Employer" : "Candidate"}`,
    `Name: ${name}`,
    `Email: ${email}`,
    company ? `Company: ${company}` : "",
    phone ? `Phone: ${phone}` : "",
    "",
    message,
  ]
    .filter((line) => line !== "")
    .join("\n");

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: process.env.CONTACT_FROM_EMAIL ?? "Magnihire Website <onboarding@resend.dev>",
    to: process.env.CONTACT_TO_EMAIL ?? "louis@magnihire.com",
    replyTo: email,
    subject,
    text: body,
  });

  if (error) {
    console.error("Resend error:", error);
    return NextResponse.json(
      {
        error:
          "We couldn't send your message — please email louis@magnihire.com directly.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}

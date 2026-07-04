"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";

type InquiryType = "employer" | "candidate";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputBase =
  "rounded-[5px] border-[1.5px] bg-[#FBFBFD] px-3.5 py-[13px] text-[15px] font-medium text-navy outline-none transition-colors duration-150 focus:border-navy focus:bg-white";

export default function ContactForm() {
  const searchParams = useSearchParams();
  const initialType: InquiryType =
    searchParams.get("type") === "candidate" ? "candidate" : "employer";

  const [type, setType] = useState<InquiryType>(initialType);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  // Honeypot — humans never see or fill this field
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isEmp = type === "employer";
  const emailValid = EMAIL_RE.test(email);
  const showErr = !!error;

  const fieldBorder = (invalid: boolean) =>
    showErr && invalid ? "border-brand" : "border-line-input";

  async function submit() {
    const missing: string[] = [];
    if (!name.trim()) missing.push("name");
    if (!emailValid) missing.push("a valid email");
    if (isEmp && !company.trim()) missing.push("company");
    if (!message.trim()) missing.push("a message");
    if (missing.length) {
      setError("Please provide " + missing.join(", ") + ".");
      return;
    }

    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          name,
          email,
          company,
          phone,
          message,
          website,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(
          data?.error ??
            "Something went wrong — please email louis@magnihire.com directly."
        );
      }
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error && err.message
          ? err.message
          : "Something went wrong — please email louis@magnihire.com directly."
      );
    } finally {
      setSending(false);
    }
  }

  function resetForm() {
    setSubmitted(false);
    setName("");
    setEmail("");
    setCompany("");
    setPhone("");
    setMessage("");
    setWebsite("");
    setError("");
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-4 py-6">
        <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[rgba(210,34,66,0.1)] font-heading text-[24px] font-bold text-brand">
          ✓
        </span>
        <h2 className="m-0 font-heading text-[26px] font-[650] text-navy">
          Message sent
        </h2>
        <p className="m-0 text-[15.5px] leading-[1.65] text-body-copy">
          Thanks — your message is on its way to{" "}
          <strong>louis@magnihire.com</strong>. We review every inquiry and
          respond within one business day. Need us sooner? Call{" "}
          <a
            href="tel:+13054247356"
            className="font-semibold text-brand no-underline"
          >
            (305) 424-7356
          </a>
          .
        </p>
        <button
          type="button"
          onClick={resetForm}
          className="cursor-pointer rounded border-[1.5px] border-[#C6CAD6] bg-transparent px-[22px] py-[11px] text-[14px] font-semibold text-navy transition-colors duration-150 hover:border-navy"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      noValidate
    >
      {/* I am a: selector */}
      <div className="flex flex-col gap-2">
        <span className="font-heading text-[13px] font-semibold uppercase tracking-[0.08em] text-navy">
          I am a…
        </span>
        <div className="grid grid-cols-2 gap-2.5">
          {(
            [
              ["employer", "Employer", "I'm looking to hire"],
              ["candidate", "Candidate", "I'm exploring roles"],
            ] as const
          ).map(([value, label, sub]) => {
            const active = type === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setType(value)}
                className={`cursor-pointer rounded-[5px] border-[1.5px] px-3 py-4 text-[15px] font-semibold transition-all duration-150 ${
                  active
                    ? "border-navy bg-navy text-white"
                    : "border-line-input bg-[#FBFBFD] text-body-copy"
                }`}
              >
                {label}
                <span className="mt-[3px] block text-[12.5px] font-normal opacity-75">
                  {sub}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-name"
            className="text-[13px] font-semibold text-navy"
          >
            Name *
          </label>
          <input
            id="contact-name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
            placeholder="Full name"
            className={`${inputBase} ${fieldBorder(!name.trim())}`}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-email"
            className="text-[13px] font-semibold text-navy"
          >
            Email *
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            placeholder="you@company.com"
            className={`${inputBase} ${fieldBorder(!emailValid)}`}
          />
        </div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-company"
            className="text-[13px] font-semibold text-navy"
          >
            Company {isEmp ? "*" : "(current, optional)"}
          </label>
          <input
            id="contact-company"
            value={company}
            onChange={(e) => {
              setCompany(e.target.value);
              setError("");
            }}
            placeholder="Company name"
            className={`${inputBase} ${
              isEmp ? fieldBorder(!company.trim()) : "border-line-input"
            }`}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-phone"
            className="text-[13px] font-semibold text-navy"
          >
            Phone
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(___) ___-____"
            className={`${inputBase} border-line-input`}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="contact-message"
          className="text-[13px] font-semibold text-navy"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setError("");
          }}
          rows={5}
          placeholder={
            isEmp
              ? "Tell us about the role you need to fill — title, project types, and timeline."
              : "Tell us briefly about your experience and what you’re looking for next."
          }
          className={`${inputBase} resize-y font-body ${fieldBorder(
            !message.trim()
          )}`}
        />
      </div>

      {/* Honeypot spam guard */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {showErr && (
        <p className="m-0 text-[14px] font-medium text-brand">{error}</p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="cursor-pointer rounded-[5px] border-none bg-brand px-8 py-4 text-[16px] font-bold text-white transition-colors duration-150 hover:bg-brand-dark disabled:cursor-default disabled:opacity-60"
      >
        {sending
          ? "Sending…"
          : isEmp
            ? "Send Hiring Inquiry"
            : "Speak With Magnihire"}
      </button>
      <p className="m-0 text-[13px] text-body-soft">
        Your message goes straight to louis@magnihire.com — we respond within
        one business day. All inquiries are confidential.
      </p>
    </form>
  );
}

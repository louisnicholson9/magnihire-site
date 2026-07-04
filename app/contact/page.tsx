import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/contact/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact | Magnihire Construction Recruitment",
  description:
    "Contact Magnihire — construction recruitment across the United States. Hire construction leadership or discuss your next career move confidentially.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-mist">
      {/* Nav */}
      <header className="sticky top-0 z-100 border-b border-line bg-white/96 backdrop-blur-[10px]">
        <div className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between gap-6 px-6">
          <Link href="/" className="flex items-center">
            <Image
              src="/assets/logo-lockup.png"
              alt="Magnihire"
              width={389}
              height={64}
              priority
              className="block h-[30px] w-auto"
            />
          </Link>
          <Link
            href="/"
            className="text-[14px] font-semibold text-navy transition-colors duration-150 hover:text-brand"
          >
            ← Back to Home
          </Link>
        </div>
      </header>

      {/* Header */}
      <section className="relative overflow-hidden bg-navy">
        <Image
          src="/assets/logo-mark.png"
          alt=""
          width={380}
          height={255}
          className="pointer-events-none absolute -right-[60px] -bottom-[90px] h-auto w-[380px] opacity-[0.07]"
        />
        <div className="relative mx-auto flex max-w-[1180px] flex-col gap-4 px-6 py-[clamp(56px,7vw,88px)]">
          <span className="font-heading text-[13px] font-semibold uppercase tracking-[0.16em] text-brand-soft">
            Contact Magnihire
          </span>
          <h1 className="m-0 max-w-[720px] font-heading text-[clamp(32px,4.4vw,52px)] font-bold leading-[1.08] tracking-[-0.02em] text-balance text-white">
            Start a conversation about your next hire — or your next move
          </h1>
          <p className="m-0 max-w-[620px] text-[17px] leading-[1.65] text-white/75">
            Every inquiry goes straight to our recruitment team. Employer
            searches and candidate conversations are both handled in strict
            confidence.
          </p>
        </div>
      </section>

      {/* Form + side info */}
      <main className="mx-auto grid max-w-[1180px] grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-start gap-10 px-6 py-[clamp(48px,6vw,80px)]">
        <div className="rounded-lg border border-line bg-white p-[clamp(28px,4vw,44px)] shadow-[0_12px_40px_rgba(10,15,44,0.06)]">
          <Suspense fallback={null}>
            <ContactForm />
          </Suspense>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-[18px] rounded-lg border border-line bg-white px-7 py-[30px]">
            <h2 className="m-0 font-heading text-[13px] font-semibold uppercase tracking-[0.14em] text-brand">
              Direct Contact
            </h2>
            <div className="flex flex-col gap-3.5">
              <a href={`mailto:${site.email}`} className="flex flex-col gap-0.5">
                <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-body-soft">
                  Email
                </span>
                <span className="text-[16px] font-semibold text-navy">
                  {site.email}
                </span>
              </a>
              <a href={site.phoneHref} className="flex flex-col gap-0.5">
                <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-body-soft">
                  Phone
                </span>
                <span className="text-[16px] font-semibold text-navy">
                  {site.phone}
                </span>
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener"
                className="flex flex-col gap-0.5"
              >
                <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-body-soft">
                  LinkedIn
                </span>
                <span className="text-[16px] font-semibold text-navy">
                  Magnihire ↗
                </span>
              </a>
              <div className="flex flex-col gap-0.5">
                <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-body-soft">
                  Office
                </span>
                <span className="text-[16px] font-semibold text-navy">
                  {site.location}
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 rounded-lg bg-navy px-7 py-[30px]">
            <h2 className="m-0 font-heading text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-soft">
              What happens next
            </h2>
            <p className="m-0 text-[14.5px] leading-[1.7] text-white/75">
              We review every inquiry and respond within one business day.
              Employer conversations start with your project pipeline and the
              seat you need to fill; candidate conversations start with your
              goals — and stay confidential.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-navy-deep">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 px-6 py-8">
          <div className="flex items-center gap-2.5">
            <Image
              src="/assets/logo-mark.png"
              alt="Magnihire"
              width={76}
              height={51}
              className="h-[22px] w-auto"
            />
            <span className="font-heading text-[17px] font-bold text-white">
              Magnihire
            </span>
          </div>
          <span className="text-[13px] text-white/40">
            © {new Date().getFullYear()} Magnihire · Fort Myers, FL
          </span>
        </div>
      </footer>
    </div>
  );
}

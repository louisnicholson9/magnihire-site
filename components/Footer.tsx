import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

const SITE_LINKS = [
  { href: "/#employers", label: "Employers" },
  { href: "/#candidates", label: "Candidates" },
  { href: "/#roles", label: "Roles" },
  { href: "/#about", label: "About" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-deep">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-10 px-6 pt-14 pb-8">
        <div className="flex flex-wrap justify-between gap-10">
          <div className="flex max-w-[380px] flex-col gap-4">
            <div className="flex items-center gap-3">
              <Image
                src="/assets/logo-mark.png"
                alt="Magnihire"
                width={76}
                height={51}
                className="h-7 w-auto"
              />
              <span className="font-heading text-[22px] font-bold tracking-[-0.01em] text-white">
                Magnihire
              </span>
            </div>
            <p className="m-0 text-[14px] leading-[1.65] text-white/55">
              Construction recruitment for commercial builders, developers, and
              civil firms across the United States. Discover Talent. Redefine
              Recruiting.
            </p>
          </div>
          <div className="flex flex-wrap gap-16">
            <div className="flex flex-col gap-3">
              <span className="font-heading text-[12px] font-semibold uppercase tracking-[0.14em] text-white/40">
                Site
              </span>
              {SITE_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[14px] font-medium text-white/75 transition-colors duration-150 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <Link
                href="/contact"
                className="text-[14px] font-medium text-white/75 transition-colors duration-150 hover:text-white"
              >
                Contact
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-heading text-[12px] font-semibold uppercase tracking-[0.14em] text-white/40">
                Get in Touch
              </span>
              <a
                href={`mailto:${site.email}`}
                className="text-[14px] font-medium text-white/75 transition-colors duration-150 hover:text-white"
              >
                {site.email}
              </a>
              <a
                href={site.phoneHref}
                className="text-[14px] font-medium text-white/75 transition-colors duration-150 hover:text-white"
              >
                {site.phone}
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener"
                className="text-[14px] font-medium text-white/75 transition-colors duration-150 hover:text-white"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-white/10 pt-6">
          <span className="text-[13px] text-white/40">
            © {new Date().getFullYear()} Magnihire. All rights reserved.
          </span>
          <span className="text-[13px] text-white/40">
            Fort Myers, FL · Recruiting nationwide
          </span>
        </div>
      </div>
    </footer>
  );
}

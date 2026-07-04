"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const LINKS = [
  { href: "#top", label: "Home" },
  { href: "#employers", label: "Employers" },
  { href: "#candidates", label: "Candidates" },
  { href: "#roles", label: "Roles" },
  { href: "#about", label: "About" },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-100 border-b border-line bg-white/96 backdrop-blur-[10px]">
      <div className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between gap-6 px-6">
        <a href="#top" className="flex items-center">
          <Image
            src="/assets/logo-lockup.png"
            alt="Magnihire"
            width={389}
            height={64}
            priority
            className="block h-[30px] w-auto"
          />
        </a>
        <nav className="flex items-center gap-8 max-[920px]:hidden">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] font-semibold text-navy transition-colors duration-150 hover:text-brand"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/contact"
            className="rounded bg-brand px-[22px] py-[11px] text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-brand-dark"
          >
            Contact
          </Link>
        </nav>
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="hidden h-11 w-11 cursor-pointer flex-col items-center justify-center gap-[5px] rounded border border-line bg-transparent max-[920px]:flex"
        >
          <span className="block h-0.5 w-[18px] bg-navy" />
          <span className="block h-0.5 w-[18px] bg-navy" />
          <span className="block h-0.5 w-[18px] bg-navy" />
        </button>
      </div>
      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-line bg-white px-6 pt-3 pb-5 min-[921px]:hidden">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="px-1 py-3 text-[16px] font-semibold text-navy"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/contact"
            className="mt-2 rounded bg-brand px-5 py-3.5 text-center text-[16px] font-semibold text-white"
          >
            Contact
          </Link>
        </nav>
      )}
    </header>
  );
}

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section id="top" className="scroll-mt-[72px]">
      <div className="relative overflow-hidden bg-navy-deep">
        {/* Blueprint grid, panning diagonally */}
        <div
          className="absolute inset-0 animate-[mh-gridpan_14s_linear_infinite]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        {/* Drifting glow orbs */}
        <div
          className="absolute -top-[220px] -right-[140px] h-[720px] w-[720px] animate-[mh-orb1_14s_ease-in-out_infinite] rounded-full blur-[60px]"
          style={{
            background:
              "radial-gradient(circle, rgba(210,34,66,0.5) 0%, rgba(210,34,66,0.16) 40%, transparent 70%)",
          }}
        />
        <div
          className="absolute top-[30%] right-[10%] h-[340px] w-[340px] animate-[mh-orb2_11s_ease-in-out_infinite] rounded-full blur-[50px]"
          style={{
            background:
              "radial-gradient(circle, rgba(248,33,75,0.35) 0%, transparent 65%)",
          }}
        />
        <div
          className="absolute -bottom-[260px] -left-[180px] h-[640px] w-[640px] animate-[mh-orb2_20s_ease-in-out_infinite] rounded-full blur-[60px]"
          style={{
            background:
              "radial-gradient(circle, rgba(46,64,150,0.45) 0%, rgba(46,64,150,0.14) 45%, transparent 70%)",
          }}
        />
        {/* Brand cover image, fading in from the top */}
        <div className="absolute inset-x-0 bottom-0 h-[52%]">
          <Image
            src="/assets/hero-cover.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-[0.22] saturate-50"
            style={{
              objectPosition: "center 65%",
              maskImage: "linear-gradient(180deg, transparent, #000 65%)",
              WebkitMaskImage: "linear-gradient(180deg, transparent, #000 65%)",
            }}
          />
        </div>
        <div className="relative mx-auto max-w-[1180px] px-6 pt-[clamp(96px,13vw,168px)] pb-[clamp(88px,11vw,144px)]">
          <div className="flex max-w-[820px] flex-col gap-7">
            <div className="flex items-center gap-3">
              <span className="mh-hero-line block h-[3px] w-9 bg-brand-bright" />
              <span className="font-heading text-[13px] font-semibold uppercase tracking-[0.16em] text-brand-soft">
                Discover Talent. Redefine Recruiting.
              </span>
            </div>
            <h1 className="m-0 animate-[mh-up_.8s_.1s_cubic-bezier(.2,.7,.2,1)_both] font-heading text-[clamp(38px,5.4vw,66px)] font-bold leading-[1.04] tracking-[-0.025em] text-balance text-white">
              Construction Recruitment Built for{" "}
              <span className="text-brand-bright">Growth-Driven</span> Companies
            </h1>
            <p className="m-0 max-w-[640px] animate-[mh-up_.8s_.25s_cubic-bezier(.2,.7,.2,1)_both] text-[clamp(17px,1.6vw,19px)] leading-[1.6] text-white/80">
              Magnihire connects commercial builders, developers, and
              construction leaders with the project-critical talent needed to
              deliver work on time, on budget, and at scale.
            </p>
            <div className="mt-1.5 flex animate-[mh-up_.8s_.4s_cubic-bezier(.2,.7,.2,1)_both] flex-wrap gap-3.5">
              <Link
                href="/contact?type=employer"
                className="rounded bg-brand px-8 py-4 text-[16px] font-bold text-white shadow-[0_8px_32px_rgba(210,34,66,0.35)] transition-[background-color,transform] duration-150 hover:-translate-y-px hover:bg-brand-bright"
              >
                Hire Talent
              </Link>
              <Link
                href="/contact?type=candidate"
                className="rounded border-[1.5px] border-white/35 px-8 py-4 text-[16px] font-bold text-white transition-[border-color,background-color] duration-150 hover:border-white hover:bg-white/8"
              >
                Submit Resume
              </Link>
            </div>
            <p className="m-0 mt-2.5 max-w-[560px] animate-[mh-up_.8s_.55s_cubic-bezier(.2,.7,.2,1)_both] text-[14px] leading-[1.6] text-white/55">
              Specializing in construction, real estate development, commercial
              building, and civil engineering recruitment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Eyebrow, H2 } from "@/components/ui";
import { site } from "@/data/site";

export default function ContactCta() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-[72px] overflow-hidden bg-[#160407]"
    >
      <Image
        src="/assets/hero-cover.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-85"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(115deg, rgba(18,3,7,0.95) 0%, rgba(64,9,22,0.88) 60%, rgba(110,14,33,0.75) 100%)",
        }}
      />
      <div className="relative mx-auto max-w-[1180px] px-6 py-[clamp(72px,9vw,112px)]">
        <Reveal className="mb-11 flex max-w-[680px] flex-col gap-3">
          <Eyebrow tone="soft">Contact</Eyebrow>
          <H2 dark balance={false}>
            Two ways to start a conversation
          </H2>
        </Reveal>
        <Reveal className="mb-10 grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
          <div className="flex flex-col gap-3.5 rounded-md border border-white/16 bg-white/6 px-[30px] py-[34px] backdrop-blur-[6px]">
            <h3 className="m-0 font-heading text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-soft">
              For Employers
            </h3>
            <p className="m-0 font-heading text-[22px] font-semibold leading-[1.35] text-balance text-white">
              Looking to hire construction leadership or project delivery
              talent?
            </p>
            <div className="mt-1.5">
              <Link
                href="/contact?type=employer"
                className="inline-block rounded bg-brand px-7 py-3.5 text-[15px] font-bold text-white transition-colors duration-150 hover:bg-brand-bright"
              >
                Hire Talent
              </Link>
            </div>
          </div>
          <div className="flex flex-col gap-3.5 rounded-md border border-white/16 bg-white/6 px-[30px] py-[34px] backdrop-blur-[6px]">
            <h3 className="m-0 font-heading text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-soft">
              For Candidates
            </h3>
            <p className="m-0 font-heading text-[22px] font-semibold leading-[1.35] text-balance text-white">
              Open to discussing your next career move?
            </p>
            <div className="mt-1.5">
              <Link
                href="/contact?type=candidate"
                className="inline-block rounded border-[1.5px] border-white/50 px-7 py-3.5 text-[15px] font-bold text-white transition-[border-color,background-color] duration-150 hover:border-white hover:bg-white/10"
              >
                Submit Resume
              </Link>
            </div>
          </div>
        </Reveal>
        <div className="flex flex-wrap gap-8">
          <a
            href={`mailto:${site.email}`}
            className="text-[15px] font-semibold text-white/85 transition-colors duration-150 hover:text-white"
          >
            {site.email}
          </a>
          <a
            href={site.phoneHref}
            className="text-[15px] font-semibold text-white/85 transition-colors duration-150 hover:text-white"
          >
            {site.phone}
          </a>
          <span className="text-[15px] font-medium text-white/55">
            {site.location}
          </span>
        </div>
      </div>
    </section>
  );
}

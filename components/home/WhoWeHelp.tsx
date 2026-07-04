import Image from "next/image";
import Reveal from "@/components/Reveal";
import { Eyebrow, H2 } from "@/components/ui";
import { clientTypes } from "@/data/site";

export default function WhoWeHelp() {
  return (
    <section id="employers" className="scroll-mt-[72px] bg-white">
      <div className="mx-auto max-w-[1180px] px-6 py-[clamp(72px,9vw,112px)]">
        <Reveal className="mb-14 flex max-w-[680px] flex-col gap-4">
          <Eyebrow>Who We Help</Eyebrow>
          <H2>Built for the companies that build America</H2>
          <p className="m-0 text-[17px] leading-[1.65] text-body-copy">
            Every search is relationship-led and scoped to your project
            pipeline — not a database dump of resumes.
          </p>
        </Reveal>
        <Reveal className="relative mb-6 overflow-hidden rounded-lg">
          <Image
            src="/images/who-we-help-banner.jpg"
            alt="Commercial construction site"
            width={1800}
            height={1200}
            sizes="(max-width: 1180px) 100vw, 1132px"
            className="block h-[280px] w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(10,15,44,0.45), transparent 60%)",
            }}
          />
        </Reveal>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-5">
          {clientTypes.map((ct) => (
            <div
              key={ct.name}
              className="flex flex-col gap-3 rounded-md border border-line bg-mist px-7 py-8 transition-[transform,box-shadow,border-color] duration-[180ms] hover:-translate-y-[3px] hover:border-brand hover:shadow-[0_16px_40px_rgba(10,15,44,0.08)]"
            >
              <span className="block h-[3px] w-7 bg-brand" />
              <h3 className="m-0 mt-1.5 font-heading text-[20px] font-semibold tracking-[-0.01em] text-navy">
                {ct.name}
              </h3>
              <p className="m-0 text-[15px] leading-[1.65] text-body-copy">
                {ct.copy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

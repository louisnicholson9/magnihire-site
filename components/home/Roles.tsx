import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Eyebrow, H2 } from "@/components/ui";
import { roleGroups } from "@/data/site";

export default function Roles() {
  return (
    <section
      id="roles"
      className="scroll-mt-[72px] border-y border-line bg-mist"
    >
      <div className="mx-auto max-w-[1180px] px-6 py-[clamp(72px,9vw,112px)]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] items-start gap-12">
          <Reveal className="sticky top-[104px] flex flex-col gap-4">
            <Eyebrow>Roles We Recruit</Eyebrow>
            <H2>
              Management, leadership, and project delivery — not temporary
              labor
            </H2>
            <p className="m-0 text-[17px] leading-[1.65] text-body-copy">
              Magnihire recruits the people accountable for schedule, budget,
              and quality. Every candidate is qualified against the specific
              project types they’ll be running.
            </p>
            <Link
              href="/contact?type=employer"
              className="mt-2 inline-flex items-center gap-2 text-[15px] font-bold text-brand transition-colors duration-150 hover:text-brand-dark"
            >
              Discuss a search →
            </Link>
            <div className="mt-4 overflow-hidden rounded-lg">
              <Image
                src="/images/roles-building.jpg"
                alt="Commercial building under construction"
                width={1200}
                height={675}
                sizes="(max-width: 920px) 100vw, 542px"
                className="block h-[220px] w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
            {roleGroups.map((rg) => (
              <div
                key={rg.group}
                className="flex flex-col gap-3.5 rounded-md border border-line bg-white px-6 py-[26px]"
              >
                <h3 className="m-0 border-b-2 border-brand pb-3 font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-navy">
                  {rg.group}
                </h3>
                <div className="flex flex-col gap-2.5">
                  {rg.roles.map((role) => (
                    <span
                      key={role}
                      className="text-[15px] leading-[1.4] font-medium text-ink-soft"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

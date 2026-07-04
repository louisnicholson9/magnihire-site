import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Eyebrow, H2 } from "@/components/ui";
import { candidateChips } from "@/data/site";

export default function CandidateServices() {
  return (
    <section
      id="candidates"
      className="relative scroll-mt-[72px] overflow-hidden bg-navy"
    >
      <div className="relative mx-auto grid max-w-[1180px] grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-center gap-12 px-6 py-[clamp(72px,9vw,112px)]">
        <Reveal className="flex flex-col gap-[18px]">
          <Eyebrow tone="soft">Candidate Services</Eyebrow>
          <H2 dark>Career Opportunities for Construction Professionals</H2>
          <p className="m-0 text-[17px] leading-[1.7] text-white/78">
            Magnihire works confidentially with experienced construction
            professionals nationwide. We’ll tell you honestly what the market
            holds for your background — and your resume never moves without
            your permission.
          </p>
          <div className="my-2 flex flex-wrap gap-6">
            {candidateChips.map((chip) => (
              <span
                key={chip}
                className="flex items-center gap-2 text-[14px] font-semibold text-white/85"
              >
                <span className="block h-1.5 w-1.5 rounded-full bg-brand-bright" />
                {chip}
              </span>
            ))}
          </div>
          <div>
            <Link
              href="/contact?type=candidate"
              className="inline-block rounded bg-brand px-8 py-4 text-[16px] font-bold text-white transition-colors duration-150 hover:bg-brand-bright"
            >
              Speak With Magnihire
            </Link>
          </div>
        </Reveal>
        <Reveal className="relative min-h-[340px] overflow-hidden rounded-lg shadow-[0_20px_56px_rgba(0,0,0,0.35)]">
          <Image
            src="/images/candidates-plans.jpg"
            alt="Construction professionals reviewing plans on site"
            fill
            sizes="(max-width: 920px) 100vw, 542px"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, transparent 40%, rgba(10,15,44,0.55))",
            }}
          />
        </Reveal>
      </div>
    </section>
  );
}

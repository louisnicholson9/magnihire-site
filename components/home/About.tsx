import Image from "next/image";
import Reveal from "@/components/Reveal";
import { Eyebrow, H2 } from "@/components/ui";
import { aboutPoints } from "@/data/site";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-[72px] border-t border-line bg-mist"
    >
      <div className="mx-auto grid max-w-[1180px] grid-cols-[repeat(auto-fit,minmax(300px,1fr))] items-start gap-12 px-6 py-[clamp(72px,9vw,112px)]">
        <Reveal className="flex flex-col gap-4">
          <Eyebrow>About Magnihire</Eyebrow>
          <H2>A specialist, not a staffing generalist</H2>
          <p className="m-0 text-[17px] leading-[1.7] text-body-copy">
            A specialist recruitment firm built exclusively around the U.S.
            construction market. Clients hire us when the seat is too important
            to get wrong; candidates trust us because every introduction is
            deliberate and confidential.
          </p>
          <div className="mt-2 overflow-hidden rounded-lg">
            <Image
              src="/images/about-meeting.jpg"
              alt="Recruitment team in a client meeting"
              width={1200}
              height={900}
              sizes="(max-width: 920px) 100vw, 542px"
              className="block h-[220px] w-full object-cover"
            />
          </div>
        </Reveal>
        <Reveal className="grid grid-cols-2 gap-3.5">
          {aboutPoints.map((point) => (
            <div
              key={point}
              className="flex flex-col gap-2 rounded-md border border-line bg-white px-5 py-[22px]"
            >
              <span className="block h-[3px] w-[22px] bg-brand" />
              <span className="font-heading text-[15px] font-semibold leading-[1.35] text-navy">
                {point}
              </span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

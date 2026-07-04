import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Eyebrow, H2 } from "@/components/ui";
import { employerServices } from "@/data/site";

export default function EmployerServices() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1180px] px-6 py-[clamp(72px,9vw,112px)]">
        <Reveal className="mb-14 flex max-w-[720px] flex-col gap-4">
          <Eyebrow>Employer Services</Eyebrow>
          <H2>Recruitment Support for Critical Construction Hires</H2>
          <p className="m-0 text-[17px] leading-[1.65] text-body-copy">
            A bad hire on a live project costs schedule, margin, and
            reputation. We reduce that risk — faster than an internal search,
            more rigorous than a job board.
          </p>
        </Reveal>
        <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-px overflow-hidden rounded-md border border-line bg-line">
          {employerServices.map((svc) => (
            <div
              key={svc.num}
              className="flex flex-col gap-2.5 bg-white px-7 py-[30px] transition-colors duration-150 hover:bg-[#FBF3F4]"
            >
              <span className="font-heading text-[13px] font-bold text-brand">
                {svc.num}
              </span>
              <h3 className="m-0 font-heading text-[19px] font-semibold tracking-[-0.01em] text-navy">
                {svc.name}
              </h3>
              <p className="m-0 text-[14.5px] leading-[1.6] text-body-copy">
                {svc.copy}
              </p>
            </div>
          ))}
          <div className="flex flex-col justify-between gap-4 bg-navy px-7 py-[30px]">
            <p className="m-0 font-heading text-[19px] font-semibold leading-[1.35] text-white">
              Need a critical seat filled this quarter?
            </p>
            <Link
              href="/contact?type=employer"
              className="rounded bg-brand px-6 py-[13px] text-center text-[15px] font-bold text-white transition-colors duration-150 hover:bg-brand-bright"
            >
              Start a Search
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

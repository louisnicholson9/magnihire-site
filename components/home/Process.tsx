import Reveal from "@/components/Reveal";
import { Eyebrow, H2 } from "@/components/ui";
import { candidateSteps, employerSteps } from "@/data/site";

type Step = { n: string; title: string; copy: string };

function StepRow({ step, dark }: { step: Step; dark: boolean }) {
  return (
    <div className="flex items-start gap-[18px]">
      <span
        className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded border font-heading text-[15px] font-bold ${
          dark
            ? "border-[rgba(248,33,75,0.35)] bg-[rgba(248,33,75,0.12)] text-brand-bright"
            : "border-[rgba(210,34,66,0.3)] bg-[rgba(210,34,66,0.08)] text-brand"
        }`}
      >
        {step.n}
      </span>
      <div className="flex flex-col gap-1 pt-1">
        <span
          className={`font-heading text-[16px] font-semibold ${
            dark ? "text-white" : "text-navy"
          }`}
        >
          {step.title}
        </span>
        <span
          className={`text-[14px] leading-[1.55] ${
            dark ? "text-white/65" : "text-body-copy"
          }`}
        >
          {step.copy}
        </span>
      </div>
    </div>
  );
}

export default function Process() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1180px] px-6 py-[clamp(72px,9vw,112px)]">
        <Reveal className="mb-14 flex max-w-[680px] flex-col gap-4">
          <Eyebrow>How We Work</Eyebrow>
          <H2 balance={false}>
            A four-step process, on both sides of the table
          </H2>
        </Reveal>
        <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-5">
          <div className="flex flex-col gap-6 rounded-md bg-navy px-8 py-9">
            <h3 className="m-0 font-heading text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-soft">
              For Employers
            </h3>
            {employerSteps.map((step) => (
              <StepRow key={step.n} step={step} dark />
            ))}
          </div>
          <div className="flex flex-col gap-6 rounded-md border border-line bg-mist px-8 py-9">
            <h3 className="m-0 font-heading text-[13px] font-semibold uppercase tracking-[0.14em] text-brand">
              For Candidates
            </h3>
            {candidateSteps.map((step) => (
              <StepRow key={step.n} step={step} dark={false} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

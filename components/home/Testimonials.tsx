import Reveal from "@/components/Reveal";
import { Eyebrow, H2 } from "@/components/ui";
import { showTestimonials, testimonials } from "@/data/site";

export default function Testimonials() {
  if (!showTestimonials) return null;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1180px] px-6 py-[clamp(72px,9vw,112px)]">
        <Reveal className="mb-12 flex max-w-[680px] flex-col gap-4">
          <Eyebrow>What Clients Say</Eyebrow>
          <H2 balance={false}>
            Trusted on searches that couldn’t afford to miss
          </H2>
        </Reveal>
        <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
          {testimonials.map((t) => (
            <figure
              key={t.who}
              className="m-0 flex flex-col justify-between gap-5 rounded-md border border-line bg-mist px-7 py-8"
            >
              <blockquote className="m-0 text-[16px] leading-[1.7] font-medium text-ink">
                “{t.quote}”
              </blockquote>
              <figcaption className="flex flex-col gap-0.5 border-t border-line pt-4">
                <span className="text-[14px] font-bold text-navy">{t.who}</span>
                <span className="text-[13px] font-medium text-body-soft">
                  {t.where}
                </span>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

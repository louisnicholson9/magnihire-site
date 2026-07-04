import Reveal from "@/components/Reveal";
import { Eyebrow, H2 } from "@/components/ui";
import { marketGroups } from "@/data/site";

export default function MarketFocus() {
  return (
    <section className="border-t border-line bg-mist">
      <div className="mx-auto max-w-[1180px] px-6 py-[clamp(72px,9vw,112px)]">
        <Reveal className="mb-12 flex max-w-[720px] flex-col gap-4">
          <Eyebrow>Market Focus</Eyebrow>
          <H2>Deep local roots. National reach.</H2>
          <p className="m-0 text-[17px] leading-[1.65] text-body-copy">
            Deepest in Southwest Florida and the Tampa Bay growth corridor —
            and placing across the U.S. as our clients grow.
          </p>
        </Reveal>
        <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
          {marketGroups.map((mg) => (
            <div
              key={mg.region}
              className="flex flex-col gap-4 rounded-md border border-line bg-white px-[26px] py-7"
            >
              <h3 className="m-0 border-b-2 border-brand pb-3 font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-navy">
                {mg.region}
              </h3>
              <div className="flex flex-wrap gap-2">
                {mg.cities.map((city) => (
                  <span
                    key={city}
                    className="rounded-full border border-line bg-mist px-[13px] py-[7px] text-[13.5px] font-medium text-ink-soft"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

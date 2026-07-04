import { marqueeItems } from "@/data/site";

function MarqueeHalf({ decorative = false }: { decorative?: boolean }) {
  return (
    <div
      aria-hidden={decorative || undefined}
      className="flex animate-[mh-marquee_32s_linear_infinite] items-center gap-8 pr-8"
    >
      {marqueeItems.map((item) => (
        <span
          key={item}
          className="flex items-center gap-8 text-[13px] font-medium whitespace-nowrap text-white/70"
        >
          <span className="block h-[5px] w-[5px] shrink-0 rotate-45 bg-brand-bright" />
          {item}
        </span>
      ))}
    </div>
  );
}

export default function TrustMarquee() {
  return (
    <section className="bg-navy">
      <div className="mx-auto flex max-w-[1180px] items-center gap-9 py-[22px] pl-6">
        <p className="m-0 shrink-0 font-heading text-[15px] font-semibold tracking-[0.01em] text-white">
          Trusted by leading construction firms
        </p>
        <div className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <div className="flex w-max">
            <MarqueeHalf />
            <MarqueeHalf decorative />
          </div>
        </div>
      </div>
    </section>
  );
}

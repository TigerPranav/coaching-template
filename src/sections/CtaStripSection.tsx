import { marqueeItems } from "../data/content";

export function CtaStripSection() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <section className="overflow-hidden bg-blue-600 py-4">
      <div className="marquee-track flex min-w-max gap-0 whitespace-nowrap text-sm font-semibold text-white/90">
        {items.map((item, index) => (
          <span key={`${item}-${index}`} className="inline-flex items-center gap-3 px-8">
            <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}

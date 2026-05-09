import { useEffect, useMemo, useState } from "react";
import { useInView } from "react-intersection-observer";

type CountUpTextProps = {
  value: number;
  durationMs?: number;
};

function formatInt(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

export function CountUpText({ value, durationMs = 1400 }: CountUpTextProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const [current, setCurrent] = useState(0);

  const target = useMemo(() => Math.max(0, Math.floor(value)), [value]);

  useEffect(() => {
    if (!inView) return;

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      setCurrent(Math.floor(eased * target));
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [durationMs, inView, target]);

  return (
    <span ref={ref} aria-label={`${target}`}>
      {formatInt(current)}
    </span>
  );
}


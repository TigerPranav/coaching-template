import { useState } from "react";
import { useCountdown } from "../../hooks/useCountdown";

export function CountdownBanner() {
  const [visible, setVisible] = useState(true);
  const { days, hours, minutes, seconds } = useCountdown(5.5 * 24 * 60 * 60 * 1000);

  if (!visible) return null;

  return (
    <div className="sticky top-0 z-50 flex flex-wrap items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-orange-500 px-3 py-3 text-center text-sm font-semibold text-white">
      <span>🔥 Admissions Open — Limited Seats Left! Scholarship Test Ends In:</span>
      <div className="flex items-center gap-2">
        <span className="rounded-md bg-white/20 px-2 py-1 font-extrabold">{days}d</span>
        <span className="rounded-md bg-white/20 px-2 py-1 font-extrabold">{hours}h</span>
        <span className="rounded-md bg-white/20 px-2 py-1 font-extrabold">{minutes}m</span>
        <span className="rounded-md bg-white/20 px-2 py-1 font-extrabold">{seconds}s</span>
      </div>
      <button
        type="button"
        onClick={() => setVisible(false)}
        className="ml-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-lg"
        aria-label="Close banner"
      >
        ×
      </button>
    </div>
  );
}

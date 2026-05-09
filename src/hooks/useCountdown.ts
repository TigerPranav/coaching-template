import { useEffect, useRef, useState } from "react";

type CountdownState = {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
};

const toPadded = (value: number) => String(Math.max(0, value)).padStart(2, "0");

export function useCountdown(durationMs: number) {
  const endTimeRef = useRef<number | null>(null);
  const [timeLeft, setTimeLeft] = useState<CountdownState>({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    endTimeRef.current = Date.now() + durationMs;
  }, [durationMs]);

  useEffect(() => {
    const update = () => {
      const endTime = endTimeRef.current ?? Date.now();
      const diff = Math.max(0, endTime - Date.now());
      const days = Math.floor(diff / 86_400_000);
      const hours = Math.floor((diff % 86_400_000) / 3_600_000);
      const minutes = Math.floor((diff % 3_600_000) / 60_000);
      const seconds = Math.floor((diff % 60_000) / 1_000);
      setTimeLeft({
        days: toPadded(days),
        hours: toPadded(hours),
        minutes: toPadded(minutes),
        seconds: toPadded(seconds),
      });
    };

    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return timeLeft;
}

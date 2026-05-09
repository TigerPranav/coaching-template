import { useEffect, useState } from "react";

export function LeadPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), 6000);
    return () => window.clearTimeout(timer);
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-content-center bg-black/50 p-5">
      <div className="relative w-full max-w-md rounded-3xl bg-white p-8 text-center">
        <button type="button" onClick={() => setOpen(false)} className="absolute right-4 top-4 grid h-8 w-8 place-content-center rounded-full bg-slate-100">
          ✕
        </button>
        <p className="text-5xl">🎓</p>
        <h3 className="mt-3 text-2xl font-extrabold text-slate-900">Free Demo Class!</h3>
        <p className="mt-2 text-sm leading-7 text-slate-500">
          Book your free demo class today. Limited seats available.
        </p>
        <a href="#enquiry" onClick={() => setOpen(false)} className="mt-5 block rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white">
          Book Free Demo Now
        </a>
      </div>
    </div>
  );
}

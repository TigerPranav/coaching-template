import { useCallback, useEffect, useState } from "react";

export function LeadPopup() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 6000);
    return () => window.clearTimeout(timer);
  }, []);

  const close = useCallback(() => {
    setVisible(false);
    window.setTimeout(() => setDismissed(true), 300);
  }, []);

  if (dismissed) return null;

  return (
    <div
      role="presentation"
      className={`fixed inset-0 z-[9500] grid place-content-center bg-black/50 p-5 transition-opacity duration-300 ${
        visible ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!visible}
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={`relative w-full max-w-md rounded-3xl bg-white p-10 text-center shadow-2xl transition-transform duration-300 ${
          visible ? "scale-100" : "scale-90"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={close}
          className="absolute right-4 top-4 grid h-8 w-8 place-content-center rounded-full bg-slate-100 text-base text-slate-700 hover:bg-slate-200"
          aria-label="Close"
        >
          ✕
        </button>
        <p className="text-[56px] leading-none">🎓</p>
        <h3 className="mt-4 text-2xl font-extrabold text-slate-900">Free Demo Class!</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          Book your free demo class today. Limited seats available for the June 2025 batch. Don&apos;t miss out!
        </p>
        <a
          href="#enquiry"
          onClick={close}
          className="btn-motion-lift btn-submit-solid mt-6 block rounded-xl bg-blue-600 px-4 py-3.5 text-base font-bold text-white hover:bg-blue-700"
        >
          📋 Book Free Demo Now
        </a>
        <button
          type="button"
          onClick={close}
          className="mt-2 w-full bg-transparent py-2 text-[13px] text-slate-500 hover:text-slate-800"
        >
          Maybe later
        </button>
      </div>
    </div>
  );
}

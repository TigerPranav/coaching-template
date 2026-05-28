import { useState } from "react";
import { FiMenu,  FiX } from "react-icons/fi";
// FiPhone,
import { siteConfig } from "../../config/siteConfig";
import { Container } from "../ui/Container";

function LogoIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[26px] w-[26px] fill-current" aria-hidden>
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed left-0 right-0 top-12 z-40">
      <Container>
        <div className="rounded-2xl border border-white/30 bg-white/95 px-4 py-3 shadow-lg backdrop-blur md:px-6">
          <div className="flex items-center justify-between gap-4">
            <a href="#home" className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-content-center rounded-xl bg-blue-600 text-white">
                <LogoIcon />
              </div>
              <div>
                <p className="text-sm font-extrabold text-slate-900 md:text-base">{siteConfig.coachingName}</p>
                <p className="text-[11px] uppercase tracking-[0.08em] text-slate-500">{siteConfig.location}</p>
              </div>
            </a>

            <div className="hidden items-center gap-8 md:flex">
              {siteConfig.navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="relative text-sm font-semibold text-slate-500 transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:rounded-sm after:bg-blue-600 after:transition-[width] after:duration-200 hover:text-blue-600 hover:after:w-full"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="hidden items-center gap-2 md:flex">
              {/* <a
                href={`tel:${siteConfig.phone}`}
                className="btn-motion-lift inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-900 hover:bg-blue-50 hover:text-blue-600"
              >
                <FiPhone aria-hidden /> {siteConfig.phone}
              </a> */}
              
              <a
                href="#enquiry"
                className="btn-motion-lift btn-primary-solid inline-flex rounded-full bg-blue-600 px-5 py-2 text-sm font-bold text-white hover:bg-blue-700"
              >
                Book Free Demo
              </a>
            </div>

            <button type="button" className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
              {open ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </Container>
      {open && (
        <div className="mx-auto mt-2 max-w-[1180px] px-5 md:hidden">
          <div className="space-y-0 rounded-2xl border bg-white p-2 shadow-xl">
            {siteConfig.navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block border-b border-slate-100 py-3.5 text-lg font-bold text-slate-800 first:pt-2"
              >
                {item.label}
              </a>
            ))}
            <a href="#enquiry" onClick={() => setOpen(false)} className="block border-b border-slate-100 py-3.5 text-lg font-bold text-slate-800">
              Enquiry
            </a>
            <div className="flex flex-col gap-3 p-3">
              {/* <a
                href={`tel:${siteConfig.phone}`}
                onClick={() => setOpen(false)}
                className="btn-motion-lift btn-primary-solid grid place-content-center rounded-full bg-blue-600 py-3 text-center text-sm font-bold text-white"
              >
                📞 Call Now
              </a> */}
              <a
                href="#enquiry"
                onClick={() => setOpen(false)}
                className="btn-motion-lift grid place-content-center rounded-full border-2 border-blue-600 py-3 text-center text-sm font-bold text-blue-600 hover:bg-blue-600 hover:text-white"
              >
                📋 Book Free Demo
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

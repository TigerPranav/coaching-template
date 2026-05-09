import { useState } from "react";
import { FiMenu, FiPhone, FiX } from "react-icons/fi";
import { siteConfig } from "../../config/siteConfig";
import { Container } from "../ui/Container";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed left-0 right-0 top-12 z-40">
      <Container>
        <div className="rounded-2xl border border-white/30 bg-white/95 px-4 py-3 shadow-lg backdrop-blur md:px-6">
          <div className="flex items-center justify-between gap-4">
            <a href="#home" className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-content-center rounded-xl bg-blue-600 text-xl text-white">
                🎓
              </div>
              <div>
                <p className="text-sm font-extrabold text-slate-900 md:text-base">{siteConfig.coachingName}</p>
                <p className="text-[11px] uppercase tracking-[0.08em] text-slate-500">{siteConfig.location}</p>
              </div>
            </a>

            <div className="hidden items-center gap-6 md:flex">
              {siteConfig.navLinks.map((item) => (
                <a key={item.href} href={item.href} className="text-sm font-semibold text-slate-600 transition hover:text-blue-600">
                  {item.label}
                </a>
              ))}
            </div>

            <div className="hidden items-center gap-2 md:flex">
              <a href={`tel:${siteConfig.phone}`} className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-900">
                <FiPhone /> {siteConfig.phone}
              </a>
              <a href="#enquiry" className="rounded-full bg-blue-600 px-5 py-2 text-sm font-bold text-white">
                Book Free Demo
              </a>
            </div>

            <button type="button" className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Open mobile menu">
              {open ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </Container>
      {open && (
        <div className="mx-auto mt-2 max-w-[1180px] px-5 md:hidden">
          <div className="space-y-2 rounded-2xl border bg-white p-4 shadow-xl">
            {siteConfig.navLinks.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="block border-b border-slate-100 py-3 text-lg font-bold text-slate-800">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

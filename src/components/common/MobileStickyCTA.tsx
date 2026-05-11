import { siteConfig } from "../../config/siteConfig";

export function MobileStickyCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-2 gap-2 border-t border-slate-200 bg-white p-3 md:hidden">
      <a href={`tel:${siteConfig.phone}`} className="rounded-xl bg-slate-100 px-2 py-3 text-center text-sm font-bold text-slate-900">
        Call
      </a>
      {/* <a href={`https://wa.me/${siteConfig.whatsappNumber}`} className="rounded-xl bg-emerald-500 px-2 py-3 text-center text-sm font-bold text-white">
        WhatsApp
      </a> */}
      <a href="#enquiry" className="rounded-xl bg-blue-600 px-2 py-3 text-center text-sm font-bold text-white">
        Enquire
      </a>
    </div>
  );
}

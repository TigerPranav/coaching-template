import { motion } from "framer-motion";
import { siteConfig } from "../../config/siteConfig";

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-24 right-5 z-40 hidden items-end gap-3 md:flex">
      <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">Chat with us</span>
      <motion.a
        href={`https://wa.me/${siteConfig.whatsappNumber}`}
        whileHover={{ scale: 1.08 }}
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 2.4 }}
        className="grid h-14 w-14 place-content-center rounded-full bg-emerald-500 text-2xl shadow-xl"
      >
        💬
      </motion.a>
    </div>
  );
}

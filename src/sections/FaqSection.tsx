import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "../components/ui/Container";
import { SectionHeading } from "../components/ui/SectionHeading";
import { faqItems } from "../data/content";

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(faqItems[0]?.id ?? "");

  return (
    <section id="faq" className="py-20">
      <Container>
        <SectionHeading
          centered
          badge="FAQ"
          title="Frequently Asked Questions"
          subtitle="Got questions? We've got answers. If you still need help, call or WhatsApp us."
        />

        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {faqItems.map((item) => {
            const open = item.id === openId;
            return (
              <div
                key={item.id}
                className={[
                  "overflow-hidden rounded-2xl border bg-white transition",
                  open ? "border-blue-600 shadow-lg shadow-blue-600/10" : "border-slate-200",
                ].join(" ")}
              >
                <button
                  type="button"
                  onClick={() => setOpenId((prev) => (prev === item.id ? "" : item.id))}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-sm font-extrabold text-slate-900 hover:text-blue-600"
                >
                  <span>{item.question}</span>
                  <span
                    className={[
                      "grid h-8 w-8 place-content-center rounded-full bg-slate-100 text-xs transition",
                      open ? "bg-blue-600 text-white rotate-180" : "",
                    ].join(" ")}
                  >
                    ▼
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: "easeOut" }}
                    >
                      <div className="px-6 pb-6 text-sm leading-7 text-slate-500">{item.answer}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}


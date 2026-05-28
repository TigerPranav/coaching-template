import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";
import { Container } from "../components/ui/Container";
import { Stagger } from "../components/animations/Stagger";
import { SectionHeading } from "../components/ui/SectionHeading";
import { siteConfig } from "../config/siteConfig";

const contactCards = [
  { id: "phone", icon: "📞", title: "Phone / Call Now", value: siteConfig.phone },
  // { id: "wa", icon: "💬", title: "WhatsApp Chat", value: `wa.me/${siteConfig.whatsappNumber}` },
  { id: "email", icon: "📧", title: "Email", value: siteConfig.email },
  { id: "addr", icon: "📍", title: "Address", value: `${siteConfig.coachingName}, ${siteConfig.address}` },
];

const socials = [
  { href: siteConfig.socialLinks.instagram, icon: "📸", label: "Instagram" },
  { href: siteConfig.socialLinks.facebook, icon: "👍", label: "Facebook" },
  { href: siteConfig.socialLinks.youtube, icon: "▶", label: "YouTube" },
  { href: siteConfig.socialLinks.telegram, icon: "📢", label: "Telegram" },
];

export function ContactSection() {
  return (
    <section id="contact" className="bg-slate-50 py-20">
      <Container>
        <SectionHeading
          centered
          badge="Contact Us"
          title="Get in Touch With Us"
          subtitle="Visit us, call us, or drop a message — we're always here to help you."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-12">
          <Stagger className="space-y-5">
            {contactCards.map((c) => (
              <motion.div
                key={c.id}
                variants={fadeUp}
                className="flex gap-4 rounded-[14px] border-[1.5px] border-slate-200 bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:border-blue-600 hover:shadow-[0_4px_24px_rgba(37,99,235,0.10)]"
              >
                <div className="grid h-[46px] w-[46px] flex-none place-content-center rounded-xl bg-blue-50 text-[22px]">
                  {c.icon}
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">{c.title}</div>
                  <div className="mt-1 text-sm text-slate-500">{c.value}</div>
                </div>
              </motion.div>
            ))}

            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-1">
              {/* <a
                href={`tel:${siteConfig.phone}`}
                className="btn-motion-lift btn-primary-solid inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-[13px] text-[15px] font-semibold text-white hover:bg-blue-700"
              >
                📞 Call Now
              </a> */}
              {/* WhatsApp — enable when client provides number
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}`}
                className="btn-motion-lift inline-flex items-center gap-2 rounded-full bg-[#25d366] px-7 py-[13px] text-[15px] font-semibold text-white hover:bg-[#1ebe5c]"
              >
                💬 WhatsApp
              </a> */}
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-1">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="btn-motion-lift grid h-[42px] w-[42px] place-content-center rounded-xl border-[1.5px] border-slate-200 bg-slate-50 text-lg transition-colors hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                >
                  {s.icon}
                </a>
              ))}
            </motion.div>
          </Stagger>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            <div className="flex min-h-[320px] flex-col items-center justify-center gap-4 rounded-[20px] border-[1.5px] border-slate-200 bg-gradient-to-br from-indigo-100 to-blue-50 p-10 text-center">
              <div className="text-6xl">🗺️</div>
              <p className="text-sm font-semibold text-slate-600">
                Google Maps — {siteConfig.coachingName}
                <br />
                <span className="text-xs font-medium text-slate-500">Near Kranti Chowk, Aurangabad</span>
              </p>
              <a
                href={siteConfig.mapLink}
                target="_blank"
                rel="noreferrer"
                className="btn-motion-lift btn-primary-solid inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-[13px] font-bold text-white hover:bg-blue-700"
              >
                📍 Get Directions
              </a>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

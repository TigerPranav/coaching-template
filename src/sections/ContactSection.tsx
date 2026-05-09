import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";
import { Container } from "../components/ui/Container";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Stagger } from "../components/animations/Stagger";
import { siteConfig } from "../config/siteConfig";

const contactCards = [
  { id: "phone", icon: "📞", title: "Phone / Call Now", value: siteConfig.phone },
  { id: "wa", icon: "💬", title: "WhatsApp Chat", value: `wa.me/${siteConfig.whatsappNumber}` },
  { id: "email", icon: "📧", title: "Email", value: siteConfig.email },
  { id: "addr", icon: "📍", title: "Address", value: `${siteConfig.coachingName}, ${siteConfig.address}` },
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

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <Stagger className="space-y-4">
            {contactCards.map((c) => (
              <motion.div
                key={c.id}
                variants={fadeUp}
                className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="grid h-12 w-12 flex-none place-content-center rounded-2xl bg-blue-50 text-2xl">
                  {c.icon}
                </div>
                <div>
                  <div className="text-sm font-extrabold text-slate-900">{c.title}</div>
                  <div className="mt-1 text-sm text-slate-500">{c.value}</div>
                </div>
              </motion.div>
            ))}

            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-2">
              <a href={`tel:${siteConfig.phone}`} className="rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white">
                Call Now
              </a>
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}`}
                className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold text-white"
              >
                WhatsApp
              </a>
            </motion.div>
          </Stagger>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            <div className="grid h-[340px] place-content-center rounded-3xl border border-slate-200 bg-gradient-to-br from-indigo-100 to-blue-50 p-10 text-center shadow-sm">
              <div className="text-6xl">🗺️</div>
              <p className="mt-4 text-sm font-semibold text-slate-600">
                Google Maps — {siteConfig.coachingName}
                <br />
                <span className="text-xs text-slate-500">{siteConfig.location}</span>
              </p>
              <a
                href={siteConfig.mapLink}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white"
              >
                Get Directions
              </a>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}


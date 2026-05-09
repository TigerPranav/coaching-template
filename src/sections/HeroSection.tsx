import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "../animations/variants";
import { CountUpText } from "../components/common/CountUpText";
import { siteConfig } from "../config/siteConfig";
import { Container } from "../components/ui/Container";

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-blue-700 pb-16 pt-36 text-white md:pt-44">
      <div className="pointer-events-none absolute -right-20 -top-20 h-[26rem] w-[26rem] rounded-full bg-violet-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">
            <motion.span variants={fadeUp} className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em]">
              Admissions Open 2025-26
            </motion.span>
            <motion.h1 variants={fadeUp} className="mt-5 text-4xl font-black leading-tight md:text-6xl">
              {siteConfig.tagline.split("Expert Guidance")[0]}
              <span className="text-amber-400">Expert Guidance</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-5 max-w-xl text-lg leading-8 text-blue-100">
              Aurangabad&apos;s trusted coaching institute for NEET, JEE, MPSC, UPSC and more.
              Join thousands of successful students.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
              <a href="#enquiry" className="rounded-full bg-white px-6 py-3 text-sm font-bold text-blue-700">
                Enquire Now
              </a>
              <a href={`https://wa.me/${siteConfig.whatsappNumber}`} className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold">
                WhatsApp Us
              </a>
              <a href="#courses" className="rounded-full border border-white/40 px-6 py-3 text-sm font-bold">
                Free Demo Class
              </a>
            </motion.div>
            <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
              {siteConfig.heroStats.map((stat) => (
                <div key={stat.label} className="rounded-xl border border-white/20 bg-white/10 p-4 text-center backdrop-blur">
                  <p className="text-2xl font-extrabold">
                    <CountUpText value={stat.value} durationMs={1600} />
                    {stat.suffix}
                  </p>
                  <p className="mt-1 text-xs text-blue-100">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur">
              <div className="grid h-56 place-content-center rounded-2xl border border-white/20 bg-white/5 text-7xl">🎓</div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {["AIR 47", "98% Success", "50+ Faculty", "12+ Courses"].map((item) => (
                  <div key={item} className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-bold">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

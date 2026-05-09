import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";
import { Container } from "../components/ui/Container";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Stagger } from "../components/animations/Stagger";
import { appFeatures } from "../data/content";
import { siteConfig } from "../config/siteConfig";

export function AppSection() {
  return (
    <section id="app" className="py-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              badge="Mobile App"
              title="Learn Anytime, Anywhere"
              subtitle="Our app puts your entire coaching experience in your pocket — classes, tests, notes and more."
            />
            <Stagger className="mt-7 grid gap-3 sm:grid-cols-2">
              {appFeatures.map((f) => (
                <motion.div key={f} variants={fadeUp} className="flex items-center gap-3 text-sm font-medium text-slate-600">
                  <span className="grid h-6 w-6 place-content-center rounded-full bg-blue-600 text-xs font-black text-white">
                    ✓
                  </span>
                  {f}
                </motion.div>
              ))}
            </Stagger>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={siteConfig.playStoreLink}
                className="inline-flex min-w-44 items-center gap-3 rounded-2xl bg-slate-900 px-5 py-4 text-white transition hover:-translate-y-0.5"
              >
                <span className="text-2xl">▶</span>
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.08em] text-white/70">Get it on</span>
                  <span className="block text-base font-extrabold">Google Play</span>
                </span>
              </a>
              <a
                href={siteConfig.appStoreLink}
                className="inline-flex min-w-44 items-center gap-3 rounded-2xl bg-slate-900 px-5 py-4 text-white transition hover:-translate-y-0.5"
              >
                <span className="text-2xl">🍎</span>
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.08em] text-white/70">Download on</span>
                  <span className="block text-base font-extrabold">App Store</span>
                </span>
              </a>
            </div>
          </div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-600 to-indigo-900 p-10 text-center shadow-xl">
              <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/10" />
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3.6, ease: "easeInOut" }}
                className="mx-auto grid h-80 w-44 place-content-center rounded-[1.75rem] border-2 border-white/20 bg-white/10 text-7xl"
              >
                📱
              </motion.div>
              <p className="mt-5 text-sm text-white/75">Learning App — Available Now</p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}


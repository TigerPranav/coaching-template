import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";
import { Container } from "../components/ui/Container";
import { Stagger } from "../components/animations/Stagger";
import { appFeatures } from "../data/content";
import { siteConfig } from "../config/siteConfig";

export function AppSection() {
  return (
    <section id="app" className="py-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">
              Mobile App
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 md:text-5xl">
              Learn Anytime,
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Anywhere</span>
            </h2>
            <p className="mt-3 max-w-xl text-base leading-7 text-slate-500 md:text-lg">
              Our app puts your entire coaching experience in your pocket — classes, tests, notes and more.
            </p>
            <Stagger className="mt-7 grid gap-3.5 sm:grid-cols-2">
              {appFeatures.map((f) => (
                <motion.div key={f} variants={fadeUp} className="flex items-center gap-3 text-sm font-medium text-slate-600">
                  <span className="grid h-6 w-6 shrink-0 place-content-center rounded-full bg-blue-600 text-xs font-black text-white">
                    ✓
                  </span>
                  {f}
                </motion.div>
              ))}
            </Stagger>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <a
                href={siteConfig.playStoreLink}
                className="btn-motion-lift inline-flex min-w-[160px] items-center gap-3 rounded-[14px] bg-slate-900 px-5 py-3 text-white transition-colors hover:bg-slate-800"
              >
                <span className="text-[26px]" aria-hidden>
                  ▶
                </span>
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.06em] text-white/70">Get it on</span>
                  <span className="block text-base font-extrabold">Google Play</span>
                </span>
              </a>
              <a
                href={siteConfig.appStoreLink}
                className="btn-motion-lift inline-flex min-w-[160px] items-center gap-3 rounded-[14px] bg-slate-900 px-5 py-3 text-white transition-colors hover:bg-slate-800"
              >
                <span className="text-[26px]" aria-hidden>
                  🍎
                </span>
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.06em] text-white/70">Download on</span>
                  <span className="block text-base font-extrabold">App Store</span>
                </span>
              </a>
            </div>
          </div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-600 to-indigo-900 p-8 text-center shadow-[0_12px_48px_rgba(37,99,235,0.16)]">
              <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-white/[0.08]" aria-hidden />
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="relative mx-auto grid h-[300px] w-40 place-content-center rounded-[28px] border-2 border-white/20 bg-white/10 text-7xl sm:w-44"
              >
                📱
              </motion.div>
              <p className="relative mt-5 text-sm text-white/70">BFA Learning App — Available Now</p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

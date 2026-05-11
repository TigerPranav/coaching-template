import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "../animations/variants";
import { CountUpText } from "../components/common/CountUpText";
import { siteConfig } from "../config/siteConfig";

const heroFloatCards = [
  { icon: "🏆", label: "Top Selections", val: "AIR 47" },
  { icon: "📈", label: "Success Rate", val: "98%" },
  { icon: "👨‍🏫", label: "Expert Faculty", val: "50+" },
  { icon: "📚", label: "Courses", val: "12+" },
];

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[linear-gradient(145deg,#0f172a_0%,#1e3a8a_50%,#1d4ed8_100%)] pb-20 pt-28 text-white sm:pt-32 md:pt-36"
    >
      {/* Animated bubble shapes (reference HTML .hero-bg-shape) */}
      <div
        className="pointer-events-none absolute -right-[100px] -top-[100px] h-[600px] w-[600px] rounded-full bg-[rgba(99,102,241,0.15)] motion-reduce:animate-none"
        style={{ animation: "hero-spin-slow 25s linear infinite" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-20 -left-20 h-[400px] w-[400px] rounded-full bg-[rgba(245,158,11,0.10)] motion-reduce:animate-none"
        style={{ animation: "hero-float 8s ease-in-out infinite" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-[35%] top-[38%] h-[200px] w-[200px] rounded-full bg-[rgba(16,185,129,0.12)] motion-reduce:animate-none"
        style={{ animation: "hero-float 6s ease-in-out infinite reverse" }}
        aria-hidden
      />

      <div className="relative z-[2] mx-auto w-full max-w-[1180px] px-5 md:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">
            <motion.div
              variants={fadeUp}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-[18px] py-2 text-[13px] font-semibold backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span
                  className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none"
                  style={{ animation: "hero-pulse-ring 2s ease-out infinite" }}
                />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Admissions Open 2025–26 — Limited Seats!
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-[clamp(2.25rem,5vw,3.875rem)] font-black leading-[1.08] tracking-tight"
            >
              Build Your Future
              <br />
              With <span className="text-amber-400">Expert Guidance</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-5 max-w-[480px] text-lg leading-[1.7] text-white/75">
              Aurangabad&apos;s most trusted coaching institute for NEET, JEE, MPSC, UPSC and more. Join thousands of
              successful students who cracked their dream exams.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-[14px]">
              <a
                href="#enquiry"
                className="btn-motion-lift btn-white-solid inline-flex items-center gap-2 rounded-full bg-white px-7 py-[13px] text-[15px] font-semibold text-blue-600"
              >
                📋 Enquire Now
              </a>
              {/* WhatsApp — re-enable with siteConfig.whatsappNumber when client is ready */}
              <a
                href="#demo"
                className="btn-motion-lift inline-flex items-center gap-2 rounded-full border-2 border-white/40 bg-transparent px-[26px] py-3 text-[15px] font-semibold text-white hover:border-transparent hover:bg-blue-600 hover:text-white"
              >
                🎬 Free Demo Class
              </a>
            </motion.div>

            <div className="mt-11 grid grid-cols-2 gap-4 md:grid-cols-4">
              {siteConfig.heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[14px] border border-white/16 bg-white/10 p-4 text-center backdrop-blur-md"
                >
                  <p className="text-[26px] font-extrabold leading-none text-white">
                    <CountUpText value={stat.value} durationMs={1600} />
                    {stat.suffix}
                  </p>
                  <p className="mt-0.5 text-xs leading-tight text-white/65">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="hidden lg:block"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-7 backdrop-blur-xl">
                <div
                  className="pointer-events-none absolute -left-[60%] -top-1/2 h-[200%] w-[60%] -skew-x-[20deg] bg-white/[0.06]"
                  aria-hidden
                />
                <div className="relative mb-5 grid min-h-[300px] place-content-center rounded-2xl border border-white/12 bg-gradient-to-br from-white/[0.08] to-white/[0.03] text-7xl md:text-8xl">
                  🎓
                </div>
                <div className="relative grid grid-cols-2 gap-3">
                  {heroFloatCards.map((card, i) => (
                    <div
                      key={card.label}
                      className={`rounded-[14px] border border-white/18 bg-white/10 px-4 py-3.5 backdrop-blur-md ${
                        i % 2 === 1 ? "animate-hero-float-delayed" : "animate-hero-float"
                      }`}
                    >
                      <div className="mb-1.5 text-[28px] leading-none">{card.icon}</div>
                      <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-white/65">{card.label}</div>
                      <div className="mt-1 text-xl font-extrabold text-white">{card.val}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="animate-hero-notification absolute -bottom-5 -left-5 z-[3] flex max-w-[280px] items-center gap-3 rounded-[14px] bg-white p-3 pr-4 shadow-[0_8px_32px_rgba(0,0,0,0.2)]">
                <div className="grid h-[38px] w-[38px] shrink-0 place-content-center rounded-[10px] bg-emerald-500 text-lg text-white">
                  ✅
                </div>
                <div>
                  <strong className="block text-[13px] font-bold text-slate-900">Rahul Sharma – NEET AIR 47</strong>
                  <span className="text-[11px] text-slate-500">Just selected! Batch 2024</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

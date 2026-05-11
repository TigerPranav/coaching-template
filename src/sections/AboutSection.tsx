import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "../animations/variants";
import { Container } from "../components/ui/Container";
import { aboutContent } from "../data/content";

export function AboutSection() {
  return (
    <section id="about" className="py-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="space-y-5"
          >
            <motion.div
              variants={fadeUp}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-100 p-10"
            >
              <div className="grid min-h-[280px] place-content-center text-7xl">{aboutContent.imageEmoji}</div>

              <div className="absolute bottom-5 right-5 rounded-2xl bg-white px-6 py-4 text-center shadow-xl">
                <div className="text-3xl font-black text-blue-600">{aboutContent.imageBadgeValue}</div>
                <div className="mt-1 text-xs font-semibold text-slate-500">{aboutContent.imageBadgeLabel}</div>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="grid gap-4 sm:grid-cols-2">
              {aboutContent.stats.map((s) => (
                <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="text-2xl font-black text-blue-600">{s.value}</div>
                  <div className="mt-1 text-sm text-slate-500">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <motion.span
              variants={fadeUp}
              className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-blue-600"
            >
              {aboutContent.badge}
            </motion.span>

            <motion.h2 variants={fadeUp} className="mt-4 text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl">
              Aurangabad&apos;s Most{" "}
              <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                Trusted Coaching
              </span>
            </motion.h2>

            <motion.p variants={fadeUp} className="mt-4 text-base leading-8 text-slate-500 md:text-lg">
              {aboutContent.subtitle}
            </motion.p>

            <motion.p variants={fadeUp} className="mt-6 text-sm leading-8 text-slate-500 md:text-base">
              “{aboutContent.founderQuote}” —{" "}
              <strong className="font-extrabold text-slate-900">{aboutContent.founderAttribution}</strong>
            </motion.p>

            <motion.ul variants={fadeUp} className="mt-6 space-y-3">
              {aboutContent.points.map((p) => (
                <li key={p} className="flex gap-3 border-b border-slate-200 pb-3 text-sm text-slate-500 md:text-base">
                  <span className="mt-0.5 grid h-6 w-6 flex-none place-content-center rounded-full bg-blue-600 text-xs font-black text-white">
                    ✓
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </motion.ul>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-[14px]">
              <a
                href="#courses"
                className="btn-motion-lift btn-primary-solid inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-[13px] text-[15px] font-semibold text-white hover:bg-blue-700"
              >
                View Courses
              </a>
              <a
                href="#enquiry"
                className="btn-motion-lift inline-flex items-center gap-2 rounded-full border-2 border-blue-600 px-[26px] py-3 text-[15px] font-semibold text-blue-600 hover:bg-blue-600 hover:text-white"
              >
                Book Free Demo
              </a>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}


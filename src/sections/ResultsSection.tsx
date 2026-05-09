import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";
import { Container } from "../components/ui/Container";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Stagger } from "../components/animations/Stagger";
import { CountUpText } from "../components/common/CountUpText";
import { resultStats, toppers } from "../data/content";

export function ResultsSection() {
  return (
    <section id="results" className="bg-slate-50 py-20">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            badge="Our Results"
            title="Student Success Stories"
            subtitle="Our students consistently rank among the best across competitive exams."
          />
          <a href="#enquiry" className="rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
            Join Next Batch →
          </a>
        </div>

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {toppers.map((t) => (
            <motion.article
              key={t.id}
              variants={fadeUp}
              className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white px-5 py-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-amber-500 to-blue-600" />
              <div className="mx-auto grid h-16 w-16 place-content-center rounded-full bg-gradient-to-br from-blue-600 to-violet-600 text-lg font-extrabold text-white shadow-md">
                {t.initials}
              </div>
              <h3 className="mt-4 text-sm font-extrabold text-slate-900">{t.name}</h3>
              <p className="mt-1 text-xs text-slate-500">{t.exam}</p>
              <span className="mt-3 inline-flex rounded-full bg-amber-500 px-3 py-1 text-[11px] font-extrabold text-white">
                {t.rank}
              </span>
            </motion.article>
          ))}
        </Stagger>

        <Stagger className="mt-12 grid gap-6 rounded-3xl bg-gradient-to-br from-blue-600 to-blue-700 p-7 text-white md:grid-cols-2 lg:grid-cols-4 md:p-10">
          {resultStats.map((s) => (
            <motion.div key={s.id} variants={fadeUp} className="text-center">
              <div className="text-4xl font-black leading-none md:text-5xl">
                <CountUpText value={s.value} durationMs={1400} />
                {s.suffix}
              </div>
              <div className="mt-2 text-sm text-white/80">{s.label}</div>
            </motion.div>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}


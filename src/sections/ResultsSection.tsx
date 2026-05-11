import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";
import { Container } from "../components/ui/Container";
import { Stagger } from "../components/animations/Stagger";
import { CountUpText } from "../components/common/CountUpText";
import { resultStats, toppers } from "../data/content";

export function ResultsSection() {
  return (
    <section id="results" className="bg-slate-50 py-20">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">
              Our Results
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 md:text-5xl">
              Student Success{" "}
              <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Stories</span>
            </h2>
            <p className="mt-3 max-w-xl text-base leading-7 text-slate-500 md:text-lg">
              Our students consistently rank among the best across competitive exams.
            </p>
          </div>
          <a
            href="#enquiry"
            className="btn-motion-lift btn-primary-solid inline-flex rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700"
          >
            Join Next Batch →
          </a>
        </div>

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {toppers.map((t) => (
            <motion.article
              key={t.id}
              variants={fadeUp}
              className="relative overflow-hidden rounded-2xl border-[1.5px] border-slate-200 bg-white px-5 py-6 text-center shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-amber-500 hover:shadow-[0_12px_48px_rgba(37,99,235,0.16)]"
            >
              <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-amber-500 to-blue-600" />
              <div className="mx-auto grid h-[70px] w-[70px] place-content-center rounded-full border-[3px] border-white bg-gradient-to-br from-blue-600 to-violet-600 text-lg font-extrabold text-white shadow-[0_4px_16px_rgba(37,99,235,0.25)]">
                {t.initials}
              </div>
              <h3 className="mt-3.5 text-base font-extrabold text-slate-900">{t.name}</h3>
              <p className="mt-1 text-[13px] text-slate-500">{t.exam}</p>
              <span className="mt-2.5 inline-block rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-white">
                {t.rank}
              </span>
            </motion.article>
          ))}
        </Stagger>

        <Stagger className="mt-12 grid gap-6 rounded-3xl bg-gradient-to-br from-blue-600 to-blue-800 p-7 text-white md:grid-cols-2 md:p-10 lg:grid-cols-4">
          {resultStats.map((s) => (
            <motion.div key={s.id} variants={fadeUp} className="text-center">
              <div className="text-[clamp(2rem,5vw,3.25rem)] font-black leading-none">
                <CountUpText value={s.value} durationMs={1400} />
                {s.suffix}
              </div>
              <div className="mt-1 text-sm text-white/80">{s.label}</div>
            </motion.div>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
